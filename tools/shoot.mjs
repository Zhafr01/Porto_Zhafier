#!/usr/bin/env node
import { createRequire } from "module";
import { execFileSync } from "child_process";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const OUT_DIR = path.join(ROOT_DIR, "assets", "covers");
fs.mkdirSync(OUT_DIR, { recursive: true });

let puppeteer;
try {
  puppeteer = require("/home/zhafier/Documents/AnimasiKoreo/node_modules/puppeteer-core");
} catch {
  puppeteer = require("/home/zhafier/Documents/AnimasiKoreo/node_modules/puppeteer");
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const TARGETS = [
  {
    key: "skorge",
    url: "https://skorge.vercel.app",
    async prepare(page) {
      // Wait for initial intro video / splash screen to finish or expose a skip button
      await sleep(7000);
      for (let attempt = 0; attempt < 3; attempt++) {
        const state = await page.evaluate(() => {
          const textLen = (document.body.innerText || "").trim().length;
          const videos = [...document.querySelectorAll("video")];
          const visibleSplashVideo = videos.some((v) => {
            const r = v.getBoundingClientRect();
            const cs = getComputedStyle(v);
            return cs.display !== "none" && cs.visibility !== "hidden" && parseFloat(cs.opacity) > 0.1 && r.width > 300 && r.height > 200;
          });
          // Look for skip / enter button inside overlays (not header login links)
          const btns = [...document.querySelectorAll("button, a, [role='button']")];
          let skipRect = null;
          for (const el of btns) {
            const txt = (el.innerText || "").trim();
            if (!/^(skip|lewati|enter|start|mulai|buka|continue|lanjut)/i.test(txt)) continue;
            const r = el.getBoundingClientRect();
            if (r.width > 0 && r.height > 0 && r.top > 80) {
              skipRect = { x: r.left + r.width / 2, y: r.top + r.height / 2, txt };
              break;
            }
          }
          // Try fast-forwarding splash videos if they are still playing
          for (const v of videos) {
            if (isFinite(v.duration) && v.duration > 0 && v.currentTime < v.duration - 0.1) {
              try {
                v.currentTime = v.duration;
                v.dispatchEvent(new Event("ended"));
              } catch {}
            }
          }
          return { textLen, visibleSplashVideo, skipRect };
        });

        console.log(`  [skorge check ${attempt + 1}] textLen=${state.textLen} splashVideo=${state.visibleSplashVideo}`);
        if (state.skipRect) {
          console.log(`  clicking "${state.skipRect.txt}"`);
          await page.mouse.click(state.skipRect.x, state.skipRect.y);
          await sleep(3000);
          continue;
        }
        if (state.textLen > 120 && !state.visibleSplashVideo) {
          await sleep(1500);
          break;
        }
        if (attempt === 1) {
          await page.mouse.click(640, 400);
        }
        await sleep(4500);
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      await sleep(1000);
    }
  },
  {
    key: "dragit",
    url: "https://drag-it-lilac.vercel.app",
    async prepare(page) {
      await sleep(7000);
      await page.evaluate(() => window.scrollTo(0, 0));
      await sleep(1000);
    }
  },
  {
    key: "ebatik",
    url: "https://zhafr01.github.io/WebBatik/",
    async prepare(page) {
      await sleep(2500);
      // Hero background video does not load in headless Chrome; navigate to the Galeri page for rich visual content
      const clickedGaleri = await page.evaluate(() => {
        const links = [...document.querySelectorAll("nav a, header a, a")];
        const gal = links.find((a) => /galeri/i.test(a.textContent || ""));
        if (gal) {
          gal.click();
          return true;
        }
        return false;
      });
      if (clickedGaleri) {
        await page.waitForNavigation({ waitUntil: "networkidle2", timeout: 15000 }).catch(() => {});
        await sleep(3000);
        await page.evaluate(() => window.scrollTo(0, 0));
        await sleep(800);
      }
    }
  },
  {
    key: "memories",
    url: "https://zhafr01.github.io/MemoriesofUMBBM/",
    async prepare(page) {
      await sleep(2500);
      await page.mouse.click(640, 400);
      // Wait for typewriter intro sequence to complete and real photo content to mount
      await page
        .waitForFunction(
          () => {
            const imgs = [...document.querySelectorAll("img")].filter((im) => {
              const r = im.getBoundingClientRect();
              return im.complete && im.naturalWidth > 100 && r.width > 80 && r.height > 80;
            });
            return imgs.length >= 2;
          },
          { timeout: 32000 }
        )
        .catch(() => {});
      await sleep(3000);
      await page.evaluate(() => window.scrollTo(0, 0));
      await sleep(800);
    }
  },
  {
    key: "pojok",
    url: "https://zhafr01.github.io/pojokbacatlogosari/",
    async prepare(page) {
      await sleep(6500);
      await page.evaluate(() => window.scrollTo(0, 0));
      await sleep(1000);
    }
  }
];

const ALL_EXTRAS = [
  { key: "photobooth", url: "https://zhafr01.github.io/Photobooth-PCKV/" },
  { key: "batu", url: "https://zhafr01.github.io/PortofolioIndustri/" },
  { key: "bpa", url: "https://zhafr01.github.io/recruitmentscreening/" },
  { key: "porto", url: "https://zhafr01.github.io/PortoUIUX/" },
  { key: "hmps", url: "https://zhafr01.github.io/hmps_mpi/" },
  { key: "ppdb", url: "https://zhafr01.github.io/PPDB-V2/" }
];

const cliArgs = process.argv.slice(2);
const includeAll = cliArgs.includes("--all");
const filterKeys = cliArgs.filter((a) => !a.startsWith("--"));

let queue = includeAll ? [...TARGETS, ...ALL_EXTRAS] : [...TARGETS];
if (filterKeys.length) {
  const pool = [...TARGETS, ...ALL_EXTRAS];
  queue = pool.filter((t) => filterKeys.includes(t.key));
}

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: [
    "--no-sandbox",
    "--disable-setuid-sandbox",
    "--autoplay-policy=no-user-gesture-required",
    "--disable-dev-shm-usage"
  ],
  defaultViewport: { width: 1280, height: 800 }
});

try {
  for (const target of queue) {
    console.log(`Capturing ${target.key} -> ${target.url}`);
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 800 });
    try {
      await page.goto(target.url, { waitUntil: "networkidle2", timeout: 45000 }).catch(async () => {
        console.log(`  networkidle2 timed out for ${target.key}, continuing with loaded DOM`);
        await sleep(3000);
      });

      if (target.prepare) {
        await target.prepare(page);
      } else {
        await sleep(6000);
        await page.evaluate(() => window.scrollTo(0, 0));
        await sleep(500);
      }

      const tmpPng = `/tmp/cover-${target.key}.png`;
      const outJpg = path.join(OUT_DIR, `${target.key}.jpg`);
      await page.screenshot({ path: tmpPng, fullPage: false });
      execFileSync("magick", [
        tmpPng,
        "-resize",
        "640x400^",
        "-gravity",
        "north",
        "-extent",
        "640x400",
        "-quality",
        "80",
        outJpg
      ]);
      fs.unlinkSync(tmpPng);
      console.log(`  saved ${outJpg}`);
    } catch (err) {
      console.error(`  failed ${target.key}:`, err.message);
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
}
