window.CV_DATA = {
  profile: {
    name: "Muhammad Zhafier Ardine Yudhistira",
    shortName: "M. Zhafier",
    handle: "@Zhafr01",
    location: "Malang, East Java, Indonesia",
    email: "zhafil114@gmail.com",
    whatsapp: "https://wa.me/6287861497190",
    phoneDisplay: "+62 878-6149-7190",
    linkedin: "https://www.linkedin.com/in/zhafier-ardine/",
    github: "https://github.com/Zhafr01",
    cvPdf: "./assets/CV_Muhammad_Zhafier.pdf",
    photo: "./assets/photo.jpg"
  },

  stats: [
    { value: "3.85/4.00", label: "GPA @ Universitas Negeri Malang", accent: "sky" },
    { value: "20+", label: "Deployed Public Projects", accent: "mint" },
    { value: "2\u00d7", label: "IDEA-Fest Silver Medalist", accent: "sun" },
    { value: "24", label: "Public GitHub Repositories", accent: "lilac" }
  ],

  categories: [
    { id: "all", label: "All" },
    { id: "web", label: "Web Apps" },
    { id: "ai", label: "AI & Imaging" },
    { id: "games", label: "Graphics & Games" },
    { id: "uiux", label: "UI/UX" }
  ],

  projects: [
    {
      id: "skorge",
      keyword: "SKORGE",
      aliases: ["SKORGE", "CAREER", "AI", "LARAVEL"],
      title: "AI-Powered Career Learning Platform",
      year: "2026",
      dates: "Mar \u2013 May 2026",
      role: "CTO & Head of AI (team of 3)",
      cat: "web",
      featured: true,
      onBelt: true,
      cover: "./assets/covers/skorge.jpg",
      sleeveBg: "#2F5BFF",
      sleeveIcon: "\u26a1",
      liveUrl: "https://skorge.vercel.app",
      repoUrl: "https://github.com/Zhafr01/SKORGE",
      stack: [
        "Laravel 13", "PHP 8.4", "React 19", "Inertia.js", "TypeScript",
        "Tailwind CSS v4", "MySQL", "Sanctum", "Fortify", "Pest", "Docker", "Vercel"
      ],
      bullets: [
        "Led the technical architecture of a web platform that helps users find a career path and learn industry-relevant skills.",
        "Built AI onboarding, courses & quizzes, job-role career paths, certificates, a built-in CV builder, gamification (XP/levels), and an admin panel.",
        "Set up type-safe routing (Wayfinder), authentication (Fortify/Sanctum), automated tests with Pest, and wrote a full user/admin manual book."
      ]
    },
    {
      id: "dragit",
      keyword: "DRAGIT",
      aliases: ["DRAGIT", "SMK", "LMS", "DND"],
      title: "Interactive Drag-and-Drop Learning Platform for Vocational (SMK) Students",
      year: "2026",
      dates: "Mar \u2013 Nov 2026",
      role: "Full-Stack Developer",
      cat: "web",
      featured: true,
      onBelt: true,
      cover: "./assets/covers/dragit.jpg",
      sleeveBg: "#2F5BFF",
      sleeveFg: "#FBF7EE",
      sleeveIcon: "\ud83e\udde9",
      liveUrl: "https://drag-it-lilac.vercel.app",
      repoUrl: "https://github.com/Zhafr01/DragIT",
      stack: [
        "React", "Vite", "Tailwind CSS", "dnd-kit", "Framer Motion",
        "Mermaid", "Laravel API", "Docker", "Railway", "Vercel", "GitHub Actions"
      ],
      bullets: [
        "Built a gamified learning app for Computer Systems material with drag-and-drop exercises, chapters, quizzes, evaluations, and progress tracking.",
        "Used context-based state for auth, progress, and theme (dark mode), plus an admin page; documented the system with DFDs, an ERD, and flowcharts.",
        "Containerized the Laravel backend with Docker on Railway, deployed the frontend on Vercel, and added CI lint/test workflows."
      ]
    },
    {
      id: "photobooth",
      keyword: "PHOTOBOOTH",
      aliases: ["PHOTOBOOTH", "PCKV", "FILTERS", "FFT", "IMAGING"],
      title: "Photobooth PCKV \u2014 Web Photobooth with 20 Digital Image Processing Filters",
      year: "2026",
      dates: "Nov 2026",
      role: "Full-Stack & Image Processing Developer",
      cat: "ai",
      featured: true,
      onBelt: true,
      cover: "./assets/covers/photobooth.jpg",
      sleeveBg: "#FFD65C",
      sleeveIcon: "\ud83d\udcf8",
      liveUrl: "https://zhafr01.github.io/Photobooth-PCKV/",
      repoUrl: "https://github.com/Zhafr01/Photobooth-PCKV",
      stack: [
        "React", "TypeScript", "Tailwind CSS", "MediaPipe", "PeerJS",
        "Python FastAPI", "NumPy", "Pillow", "Hugging Face Spaces", "GitHub Actions"
      ],
      bullets: [
        "Implemented 20 filters from scratch based on Gonzalez & Woods: intensity transforms (log, gamma, negative), 2D-FFT frequency-domain filters (Gaussian/Butterworth low-pass, high-boost, homomorphic, notch-reject anti-moir\u00e9), morphology, and Otsu-based background replacement.",
        "Split the architecture into a React client (QR sharing, GIF export, peer-to-peer camera) and a FastAPI processing backend with automated CI/CD deployment."
      ]
    },
    {
      id: "solvesphere",
      keyword: "SOLVESPHERE",
      aliases: ["SOLVESPHERE", "COMMUNITY", "MULTITENANT"],
      title: "Multi-Tenant Community Problem-Solving Platform",
      year: "2025",
      dates: "Dec 2025",
      role: "Full-Stack Developer",
      cat: "web",
      featured: true,
      onBelt: true,
      cover: "./assets/covers/solvesphere.jpg",
      sleeveBg: "#6FE3C0",
      sleeveFg: "#14161C",
      sleeveIcon: "\ud83c\udf10",
      liveUrl: null,
      repoUrl: "https://github.com/Zhafr01/solvesphere",
      stack: ["Laravel", "React", "Inertia.js", "Tailwind CSS", "Axios", "MySQL"],
      bullets: [
        "Designed a multi-tenant system with a main portal and partner branch sites (/partners/:slug) that each keep their own news, forums, and reports.",
        "Set up role-based access for 3 roles (Super Admin, Partner Admin, User), real-time chat, and documented the full database schema."
      ]
    },
    {
      id: "stego",
      keyword: "STEGO",
      aliases: ["STEGO", "SECURESTEGO", "AES", "SECURITY", "CRYPTO"],
      title: "Secure Stego \u2014 Image Steganography with AES-128 Encryption",
      year: "2026",
      dates: "Nov 2026",
      role: "Security & Python Developer",
      cat: "ai",
      featured: true,
      onBelt: false,
      cover: null,
      sleeveBg: "#CDB9FF",
      sleeveFg: "#14161C",
      sleeveIcon: "\ud83d\udd10",
      liveUrl: null,
      repoUrl: "https://github.com/Zhafr01/SecureStego",
      stack: [
        "Python", "PyCryptodome", "NumPy", "Pillow",
        "scikit-image", "pandas", "Matplotlib", "Streamlit"
      ],
      bullets: [
        "Combined AES-128-CBC encryption (SHA-256 derived key, random IV) with LSB embedding in RGB PNG images, served through an interactive Streamlit app.",
        "Wrote an automated test pipeline over 10 payloads (10 B\u201390 KB) measuring MSE, PSNR, SSIM, BER, and entropy: 0% bit error and PSNR 51.4 dB / SSIM 0.999 at the largest payload."
      ]
    },
    {
      id: "batu",
      keyword: "BATU",
      aliases: ["BATU", "TOURISM", "WISATA", "INDUSTRI"],
      title: "Tourism Destination Monitoring Platform \u2014 Kota Batu",
      year: "2026",
      dates: "Sep \u2013 Nov 2026",
      role: "UI/UX & Frontend Developer",
      cat: "uiux",
      featured: true,
      onBelt: true,
      cover: "./assets/covers/batu.jpg",
      sleeveBg: "#6FE3C0",
      sleeveIcon: "\ud83c\udfd4\ufe0f",
      liveUrl: "https://zhafr01.github.io/PortofolioIndustri/",
      repoUrl: "https://github.com/Zhafr01/PortofolioIndustri",
      stack: [
        "React 19", "Vite", "Tailwind CSS", "Recharts",
        "React Router", "UX Research", "Dashboard Design"
      ],
      bullets: [
        "Designed and built a multi-role prototype (visitors, destination managers, government) with real-time visit dashboards, IoT ride-sensor status, emergency alerts, staff/ride management, and data-driven expansion insights."
      ]
    },
    {
      id: "bpa",
      keyword: "BPA",
      aliases: ["BPA", "GOVERNANCE", "CONTROLS", "COMPLIANCE"],
      title: "BPA & Continuous Controls Governance Dashboard",
      year: "2026",
      dates: "Sep 2026",
      role: "Frontend Developer",
      cat: "web",
      featured: true,
      onBelt: true,
      cover: "./assets/covers/bpa.jpg",
      sleeveBg: "#9CC3FF",
      sleeveIcon: "\ud83d\udcca",
      liveUrl: "https://zhafr01.github.io/recruitmentscreening/",
      repoUrl: "https://github.com/Zhafr01/recruitmentscreening",
      stack: ["React", "TypeScript", "Radix UI", "Zustand", "Recharts", "cmdk", "Tailwind CSS"],
      bullets: [
        "Built an enterprise-style dashboard for multi-tier approval workflows with SLA policies, scheduled and webhook automations, and a compliance control registry (ISO 27001, SOC 2, DPIA).",
        "Includes role-based dashboards and a keyboard command palette."
      ]
    },
    {
      id: "porto",
      keyword: "PORTO",
      aliases: ["PORTO", "SIXTH", "UIUX", "PORTFOLIO"],
      title: "Sixth Senses UI/UX Portfolio",
      year: "2026",
      dates: "2026",
      role: "Lead UI & Design System (UI/UX Group 6)",
      cat: "uiux",
      featured: false,
      onBelt: true,
      cover: "./assets/covers/porto.jpg",
      sleeveBg: "#14161C",
      sleeveFg: "#FBF7EE",
      sleeveIcon: "\u2728",
      liveUrl: "https://zhafr01.github.io/PortoUIUX/",
      repoUrl: "https://github.com/Zhafr01/PortoUIUX",
      stack: ["React", "Vite", "Framer Motion", "Design Systems"],
      bullets: [
        "Defined modular components, editorial type scale, and color tokens for the group's UI/UX portfolio with multi-device interactive previews."
      ]
    },
    {
      id: "koreo",
      keyword: "KOREO",
      aliases: ["KOREO", "AR", "MINDAR", "ELEKTRO"],
      title: "AR Koreo \u2014 Elektro Fans UM",
      year: "2026",
      dates: "2026",
      role: "Web AR Developer",
      cat: "ai",
      featured: false,
      onBelt: true,
      cover: "./assets/covers/koreo.jpg",
      sleeveBg: "#14161C",
      sleeveFg: "#FBF7EE",
      sleeveIcon: "\u26a1",
      liveUrl: "https://zhafr01.github.io/koreoelektrofans/",
      repoUrl: "https://github.com/Zhafr01/koreoelektrofans",
      stack: ["JavaScript", "MindAR", "Hand Tracking", "Puppeteer"],
      bullets: [
        "Web-based augmented reality experience using MindAR image tracking and hand tracking, complete with Puppeteer scripts that compile tracking targets."
      ]
    },
    {
      id: "pojok",
      keyword: "POJOK",
      aliases: ["POJOK", "LIBRARY", "TLOGOSARI", "KKN", "PWA"],
      title: "Pojok Baca Tlogosari \u2014 PWA Village Digital Library",
      year: "2026",
      dates: "2026",
      role: "Volunteer Developer (UM BBM Community Service)",
      cat: "web",
      featured: false,
      onBelt: true,
      cover: "./assets/covers/pojok.jpg",
      sleeveBg: "#FFD65C",
      sleeveFg: "#14161C",
      sleeveIcon: "\ud83d\udcda",
      liveUrl: "https://zhafr01.github.io/pojokbacatlogosari/",
      repoUrl: "https://github.com/Zhafr01/pojokbacatlogosari",
      stack: ["PWA", "JavaScript", "HTML", "CSS"],
      bullets: [
        "Built a progressive web app digital library for Tlogosari Village during UM's community-service programme, featuring a digital/physical catalog, book loan system, and admin panel."
      ]
    },
    {
      id: "memories",
      keyword: "MEMORIES",
      aliases: ["MEMORIES", "UMBBM", "KKN", "PHOTO"],
      title: "Memories of UMBBM \u2014 Community-Service Photo-Memory Site",
      year: "2026",
      dates: "2026",
      role: "Volunteer Developer (UM BBM)",
      cat: "web",
      featured: false,
      onBelt: false,
      cover: null,
      sleeveBg: "#FF9DBE",
      sleeveFg: "#14161C",
      sleeveIcon: "\ud83d\uddbc\ufe0f",
      liveUrl: "https://zhafr01.github.io/MemoriesofUMBBM/",
      repoUrl: "https://github.com/Zhafr01/MemoriesofUMBBM",
      stack: ["React", "Vite", "JavaScript"],
      bullets: [
        "Interactive React photo-memory website created to document the UM BBM community-service programme in Tlogosari Village."
      ]
    },
    {
      id: "lockdown",
      keyword: "LOCKDOWN",
      aliases: ["LOCKDOWN", "GAME", "GDEVELOP", "STEALTH"],
      title: "LOCKDOWN \u2014 2D Top-Down Stealth-Heist Game",
      year: "2026",
      dates: "2026",
      role: "Game Developer",
      cat: "games",
      featured: false,
      onBelt: false,
      cover: null,
      sleeveBg: "#FF9DBE",
      sleeveFg: "#14161C",
      sleeveIcon: "\ud83c\udfae",
      liveUrl: null,
      repoUrl: "https://github.com/Zhafr01/LOCKDOWN",
      stack: ["GDevelop 5", "Python", "Game Design Document"],
      bullets: [
        "2D top-down stealth-heist game built in GDevelop 5 featuring patrol guards, lasers, EMP/smoke items, and HP/XP systems, paired with a Game Design Document and Python validation tools."
      ]
    },
    {
      id: "opengl",
      keyword: "OPENGL",
      aliases: ["OPENGL", "GRAFKOM", "CPP", "3D", "SHADERS"],
      title: "OpenGL Computer Graphics \u2014 C++ 3D Renderer",
      year: "2026",
      dates: "2026",
      role: "Graphics Programmer",
      cat: "games",
      featured: false,
      onBelt: false,
      cover: null,
      sleeveBg: "#9CC3FF",
      sleeveFg: "#14161C",
      sleeveIcon: "\ud83e\uddca",
      liveUrl: null,
      repoUrl: "https://github.com/Zhafr01/grafkom",
      stack: ["C++", "OpenGL", "GLFW", "GLAD", "GLM", "Assimp", "Dear ImGui"],
      bullets: [
        "C++ 3D rendering engine featuring MVP transforms, Phong lighting with live parameter controls, Assimp 3D model loading, and an interactive Dear ImGui interface."
      ]
    },
    {
      id: "ebatik",
      keyword: "EBATIK",
      aliases: ["EBATIK", "BATIK", "IDEAFEST", "WEBBATIK"],
      title: "E-Batik Web \u2014 Interactive Batik Culture Preservation",
      year: "2025",
      dates: "Oct 2025",
      role: "Team Lead (Tim Hore) \u00b7 IDEA-Fest 2025 Silver Medal",
      cat: "web",
      featured: false,
      onBelt: true,
      cover: "./assets/covers/ebatik.jpg",
      sleeveBg: "#FFD65C",
      sleeveIcon: "\ud83e\uddf5",
      liveUrl: "https://zhafr01.github.io/WebBatik/",
      repoUrl: "https://github.com/Zhafr01/WebBatik",
      stack: ["HTML", "CSS", "JavaScript"],
      bullets: [
        "Led Team Tim Hore to win a Silver Medal at IDEA-Fest 2025 with an interactive website for preserving batik culture, featuring a motif gallery, a digital motif editor, and educational content."
      ]
    },
    {
      id: "hmps",
      keyword: "HMPS",
      aliases: ["HMPS", "MPI", "NEXTJS", "UINSATU"],
      title: "HMPS MPI UIN SATU \u2014 Official Student Association Site",
      year: "2026",
      dates: "2026",
      role: "Full-Stack Developer",
      cat: "web",
      featured: false,
      onBelt: false,
      cover: "./assets/covers/hmps.jpg",
      sleeveBg: "#FF9DBE",
      sleeveIcon: "\ud83c\udfdb\ufe0f",
      liveUrl: "https://zhafr01.github.io/hmps_mpi/",
      repoUrl: "https://github.com/Zhafr01/hmps_mpi",
      stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Framer Motion", "Supabase"],
      bullets: [
        "Official website for HMPS Manajemen Pendidikan Islam UIN SATU (Kabinet Astra Karsa 2026) built with Next.js, TypeScript, Tailwind CSS, and Framer Motion."
      ]
    },
    {
      id: "ppdb",
      keyword: "PPDB",
      aliases: ["PPDB", "ADMISSION", "SCHOOL"],
      title: "PPDB v2 \u2014 School Admission Portal",
      year: "2025",
      dates: "2025",
      role: "Web Developer",
      cat: "web",
      featured: false,
      onBelt: false,
      cover: "./assets/covers/ppdb.jpg",
      sleeveBg: "#9CC3FF",
      sleeveIcon: "\ud83c\udfeb",
      liveUrl: "https://zhafr01.github.io/PPDB-V2/",
      repoUrl: "https://github.com/Zhafr01/PPDB-V2",
      stack: ["HTML", "CSS", "JavaScript"],
      bullets: [
        "Web-based student admission portal (PPDB v2) covering admission tracks, school directory, schedules, selection results, and operator login."
      ]
    },
    {
      id: "pbo",
      keyword: "PBO",
      aliases: ["PBO", "OOP", "TKINTER", "ACTIVITY", "PYTHON"],
      title: "Activity Management App \u2014 Python Desktop OOP Project",
      year: "2025",
      dates: "2025",
      role: "Python Developer",
      cat: "other",
      featured: false,
      onBelt: false,
      cover: null,
      sleeveBg: "#6FE3C0",
      sleeveFg: "#14161C",
      sleeveIcon: "\ud83d\udc0d",
      liveUrl: null,
      repoUrl: "https://github.com/Zhafr01/TA-PBO",
      stack: ["Python", "Tkinter", "MySQL", "OOP"],
      bullets: [
        "Python Tkinter + MySQL desktop application (~1,400 LOC) structured around object-oriented programming principles for managing activities."
      ]
    }
  ],

  skills: [
    {
      group: "Languages",
      color: "sky",
      items: ["TypeScript", "JavaScript", "PHP", "Python", "C++", "SQL", "HTML", "CSS"]
    },
    {
      group: "Frontend",
      color: "mint",
      items: [
        "React 19", "Vite", "Tailwind CSS", "Framer Motion", "Radix UI / shadcn",
        "Zustand", "React Router", "Recharts", "dnd-kit", "Three.js / R3F", "PWA"
      ]
    },
    {
      group: "Backend & Data",
      color: "sun",
      items: ["Laravel 13", "Inertia.js", "Sanctum", "Fortify", "REST APIs", "FastAPI", "Streamlit", "MySQL"]
    },
    {
      group: "Imaging & Security",
      color: "lilac",
      items: [
        "NumPy", "Pillow", "scikit-image", "FFT Filtering", "Morphology & Segmentation",
        "MediaPipe", "MindAR", "AES Cryptography", "Steganography"
      ]
    },
    {
      group: "Graphics & Games",
      color: "pink",
      items: ["OpenGL", "GLFW", "GLM", "Assimp", "Dear ImGui", "GDevelop"]
    },
    {
      group: "DevOps & Tools",
      color: "sky",
      items: [
        "Git", "GitHub Actions", "GitHub Pages", "Vercel", "Railway", "Docker",
        "Hugging Face Spaces", "Pest / PHPUnit", "ESLint", "Oxlint", "Prettier"
      ]
    },
    {
      group: "Design",
      color: "mint",
      items: [
        "UI/UX Research", "User Personas", "Empathy Maps",
        "Information Architecture", "Design Systems", "Responsive Design"
      ]
    }
  ],

  journey: {
    awards: [
      {
        date: "Apr 2026",
        title: "Finalist \u2014 FESMARO 2026",
        meta: "HM Dept. TEI, FT UM",
        detail: "\"Synergizing Tech, Data, and Education for Sustainability\""
      },
      {
        date: "Oct 2025",
        title: "Silver Medal \u2014 IDEA-Fest 2025",
        meta: "Dept. TEI, FT UM \u00b7 Team: Tim Hore (E-Batik Web)",
        detail: "\"RISE to IMPACT: From Ideas to Real-World Change\""
      },
      {
        date: "Nov 2024",
        title: "Silver Medal \u2014 IDEA-Fest 2024",
        meta: "Dept. TEI, FT UM \u00b7 Team: Nextgen Pioneers",
        detail: "Techno-Science Festival"
      }
    ],
    leadership: [
      {
        date: "Mar \u2013 May 2026",
        title: "CTO & Head of AI \u2014 SKORGE",
        detail: "Led technical direction and full-stack architecture for a 3-person startup project team."
      },
      {
        date: "2026",
        title: "Lead UI & Design System \u2014 Sixth Senses (UI/UX Group 6)",
        detail: "Defined modular components, editorial type scale, and color tokens."
      },
      {
        date: "2026",
        title: "Community Service Developer (UM BBM) \u2014 Tlogosari Village",
        detail: "Built the Pojok Baca Tlogosari PWA digital library and the Memories of UMBBM photo site."
      },
      {
        date: "2025",
        title: "Team Lead \u2014 \"Tim Hore\" (E-Batik Web)",
        detail: "Led the team that built E-Batik Web, winning an IDEA-Fest 2025 Silver Medal."
      }
    ],
    education: [
      {
        date: "2024 \u2013 Present",
        school: "Universitas Negeri Malang (UM)",
        degree: "B.Ed. (S.Pd.), Informatics Engineering Education \u00b7 GPA 3.85 / 4.00",
        detail: "Dept. of Electrical Engineering & Informatics, Faculty of Engineering. Coursework: OOP, Computer Graphics, Digital Image Processing, UI/UX Design, Information Security, Web Development, Technopreneurship."
      },
      {
        date: "2021 \u2013 2024",
        school: "Madrasah Aliyah Negeri 2 Kota Kediri",
        degree: "Senior High School"
      },
      {
        date: "2019 \u2013 2021",
        school: "Madrasah Tsanawiyah Negeri 2 Kota Kediri",
        degree: "Junior High School"
      },
      {
        date: "2013 \u2013 2019",
        school: "Madrasah Ibtidaiyah Negeri 5 Nganjuk",
        degree: "Elementary School"
      }
    ],
    languages: [
      {
        name: "Indonesian",
        level: "Native"
      },
      {
        name: "English",
        level: "Advanced",
        detail: "UM Language Center English Proficiency Test: 540 (Aug 2024; Listening 59, Structure 45, Reading 58)"
      }
    ]
  }
};
