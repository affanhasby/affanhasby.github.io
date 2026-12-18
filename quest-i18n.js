/* Profile copy: supplied CV + existing portfolio for Telkom Indonesia and MEDIARūMU. */
window.QuestI18n={current:'en',setLang(l){this.current=l;},t(key){const d=this[this.current]||this.id;return key.split('.').reduce((o,k)=>o?o[k]:undefined,d)||key;},id:{
  "title": {
    "name": "Affan’s Career District",
    "subtitle": "Perbaiki. Rilis. Kenalan.",
    "badge": "PETUALANGAN INTERAKTIF",
    "desc": "Jelajahi kawasan perkantoran Affan Hasby. Temui rekan kerja, dengar cerita orang di jalan, dan bantu robot kurir kembali bekerja.",
    "start": "MULAI PETUALANGAN",
    "howto": "CARA BERMAIN",
    "resume": "RESUME 1 MENIT",
    "version": "v1.0",
    "legend_move": "Gerak: WASD / Arrow / Joystick",
    "legend_talk": "Tekan E untuk berinteraksi",
    "legend_quest": "Selesaikan 6 misi yang ada",
    "splash": [
      "Tangkap bugnya!",
      "Gotta catch ’em all!",
      "Built with ❤️",
      "Yuk main!"
    ]
  },
  "greeter": {"name": "Affan", "role": "Software Quality Assurance", "text": "Hai, aku Affan, Software Quality Assurance. Tim developer baru menaikkan build baru ke environment development di kota kecilku. Mau bantu aku mengeceknya sebelum rilis ke production, atau langsung baca resume-ku?", "play": "Bantu Affan", "playSub": "Main · ±3 menit", "resume": "Lihat resume", "resumeSub": "English · 1 menit", "howto": "Cara bermain"},
  "hud": {
    "zone": "AREA",
    "talk": "Ngobrol",
    "title": "AFFAN QUEST"
  },
  "mission": {
    "role": "Software Quality Assurance",
    "deploy": "Menaikkan build baru <b>v5.0.0</b> ke environment <b>development</b>…",
    "alert": "⚠ BUG DI DEVELOPMENT",
    "down": "Build baru ini bikin env development berantakan. Harus dicek dulu sebelum naik ke production.",
    "prodDeploy": "Deploy <b>v5.0.0</b> ke <b>production</b>…",
    "prodLive": "✓ v5.0.0 LIVE DI PRODUCTION",
    "coach": {
      "move": "untuk jalan",
      "moveTouch": "Geser joystick untuk jalan",
      "act": "untuk berinteraksi",
      "actTouch": "Tap E untuk berinteraksi"
    },
    "prompt": {
      "ai": "Nyalakan AI Agents",
      "fix": "Jalankan test",
      "regress": "Jalankan regression",
      "running": "Menjalankan test…",
      "deploy": "Deploy ke production",
      "talk": "Ngobrol dengan Affan"
    },
    "status": {
      "env": "DEV · v5.0.0 · ",
      "bugs": "{n}/{total} bug diperbaiki",
      "ready": "DEV semua hijau · siap rilis",
      "live": "v5.0.0 LIVE di production"
    },
    "say": {
      "move": "Coba jalan dulu, terus ikuti aku.",
      "follow": "Mantap! Ikuti aku ke konsol <b>AI Agents</b>.",
      "pressAi": "Ini sistem AI-ku. Nyalakan!",
      "scan": "AI agent-ku menjelajahi aplikasi di env development dan menulis test sendiri. Mereka menemukan <b>6 bug</b>, semuanya di tempat aku pernah berkarya.",
      "firstBug": "Bug pertama: <b>{company}</b>. Ikuti aku, berdiri di lingkaran merah, lalu jalankan test.",
      "nextBug": "Bug berikutnya: <b>{company}</b>. Ikuti aku!",
      "regress": "Keenam bug beres! Sebelum naik ke production, jalankan <b>regression</b> lengkap: Playwright untuk web, Appium untuk mobile.",
      "toDeploy": "Regression <b>100% hijau</b>. Saatnya <b>deploy ke production</b>! Ikuti aku ke gedung Production.",
      "bye": "Makasih sudah ngobrol! Aku tunggu di sini, ya. Kalau mau ngobrol lagi, dekati aku dan tekan <b>E</b>.",
      "free": "Makasih sudah membantu! Silakan jalan-jalan, aku temani. Mau ngobrol? Dekati aku dan tekan <b>E</b>, atau klik <b>Ngobrol</b> di atas."
    },
    "report": {
      "title": "Test Run · v5.0.0 · DEV",
      "ai": "Nyalakan AI Agents",
      "aiDone": "AI Agents: 6 bug ditemukan",
      "unknown": "Belum dipindai",
      "unscanned": "{n} lokasi belum dipindai",
      "regress": "Jalankan regression lengkap",
      "regressDone": "Regression: 100% hijau",
      "deploy": "Deploy ke production",
      "deployDone": "Production: v5.0.0 live"
    },
    "dialogUi": {
      "next": "Lanjut",
      "done": "Ayo lanjut",
      "skip": "Lewati",
      "hint": "untuk lanjut"
    },
    "dialog": {
      "intro": {
        "title": "Build v5.0.0",
        "sub": "Environment development",
        "pages": [
          "Hai! Aku <b>Affan</b>, seorang <b>Software Quality Assurance</b>. Selamat datang di kota kecilku.",
          "Tim developer baru saja menaikkan build <b>v5.0.0</b> ke <b>environment development</b>. Lihat sendiri, kotanya langsung berantakan.",
          "Tugasku memastikan tidak ada bug yang lolos ke <b>production</b>. Kita cek build ini bareng, perbaiki bug-nya, dan kalau semua sudah hijau, baru kita rilis.",
          "Sambil jalan, aku ceritakan tempat-tempat aku pernah berkarya. Yuk, mulai!"
        ]
      },
      "stockbit": {
        "pages": [
          "Di <b>Stockbit</b> aku mulai sebagai <b>QA iOS</b> di Maret 2022, lalu naik jadi <b>Senior Software QA</b> dan memimpin <b>tim QA 7 orang</b> untuk Android, iOS, Web, dan Desktop. Aplikasinya sudah diunduh <b>7 juta+</b> kali.",
          "Stockbit rilis setiap minggu. Aku jadi <b>quality gate terakhir</b>: test planning, SIT, regression, UAT bareng tim bisnis, sampai cek production setelah rilis. Keputusan <b>go/no-go</b> ada di tanganku.",
          "Hasilnya <b>DDP sekitar 89%</b>: sebagian besar bug ketahuan sebelum sampai ke pengguna. Aku juga mengotomasi <b>~90% API contract</b> dengan Ruby, menjalankan load test, dan menguji OTP dari serangan brute-force.",
          "Aku menjaga kualitas fitur <b>in-app rating prompt</b> yang membantu rating App Store naik dari <b>3,5 ke 4,1</b>, dan memimpin testing migrasi push notification dari OneSignal ke Firebase, sehingga langganan berbayarnya bisa dihentikan.",
          "Di luar testing, aku sering menggantikan PM memimpin stand-up dan retro, mengusulkan debugging tools untuk tim QA, dan mewawancarai <b>15 kandidat QA</b> (2 diterima).",
          "Waktu masih pegang iOS, aku menuntaskan validasi fitur <b>bilingual</b> di seluruh Stockbit dalam <b>tiga bulan</b>, dan menyusun design system testing berbasis Figma."
        ]
      },
      "telkom-uni": {
        "pages": [
          "Di <b>Telkom University</b> aku menyelesaikan dua gelar: <b>S1 Ilmu Komputer</b> (2017–2021) dan <b>Master of Business Administration</b> (2023–2026).",
          "Aku lulus MBA dengan <b>IPK 4,00/4,00</b>. Tesisku membahas bagaimana budaya digital dan transparansi internal membantu perusahaan fintech tetap tangguh.",
          "Riset itu didanai hibah penelitian tesis magister <b>BIMA Kemendikbudristek</b> (2025), dan artikelnya sedang di tahap review akhir di jurnal <b>Scopus Q1</b>.",
          "Waktu S1 aku menerbitkan paper yang membandingkan kualitas komunikasi audio-video <b>WebRTC dan SIP</b> dengan PSNR. Ilmu komputer memberiku fondasi teknis, MBA mengajarkanku mengaitkan kualitas dengan bisnis."
        ]
      },
      "telkom-id": {
        "pages": [
          "Di <b>Telkom Indonesia</b> aku magang sebagai <b>Frontend Web Developer</b> dari Agustus 2020 sampai Januari 2021.",
          "Aku ikut membangun <b>VirtualPBX</b> dan <b>OASISLAB</b>: menerjemahkan requirement jadi antarmuka web dan menyelesaikannya tepat waktu. Aku juga mengusulkan konsep logo OASISLAB.",
          "Pengalaman membangun UI sendiri jadi bekalku saat menilai usability dan kualitas dari <b>sisi pengguna</b>."
        ]
      },
      "kb-bank": {
        "pages": [
          "Di <b>Bank KB Bukopin</b> aku jadi <b>IT Project Manager</b> dari November 2021 sampai Maret 2022.",
          "Project yang kupegang: Digital Banking Transformation, Website Redesign, <b>3D Secure untuk e-commerce</b>, Sanction Screening, dan Contactless Credit Solutions.",
          "Aku mengoordinasikan tim bisnis dan engineering: scope, timeline, dependency, risiko, governance, sampai progres delivery. Di sini aku belajar betapa mahalnya <b>satu bug</b> bagi bank."
        ]
      },
      "cxo": {
        "pages": [
          "Di <b>CXO – CT Corp</b> aku jadi <b>Product Manager Intern</b> dari Juni sampai Oktober 2021.",
          "Aku ikut di seluruh siklus produk: menentukan <b>prioritas</b>, mengawal implementasi, sampai <b>riset pasar</b> dan <b>competitor analysis</b>.",
          "Aku juga menjalankan <b>usability study</b> dan <b>user research</b>, lalu bersama tim lintas fungsi mengubah insight pelanggan dan bisnis jadi rekomendasi perbaikan produk.",
          "Dari sini aku terbiasa melihat produk dari kacamata pengguna, dan kebiasaan itu yang kubawa ke QA."
        ]
      },
      "mediarumu": {
        "pages": [
          "Di <b>MEDIARūMU</b> aku jadi <b>Project Manager</b> dari Maret sampai Agustus 2020, menghubungkan kebutuhan klien dengan eksekusi tim kreatif.",
          "Salah satu proyekku: rebranding media sosial <b>Roma Malkist</b>. Instagram-nya tumbuh dari sekitar <b>100 jadi 10.000 followers</b>.",
          "Dari sini aku belajar menjaga arah proyek, mengelola komunikasi, dan mengaitkan hasil kerja tim dengan tujuan bisnis. Ternyata kemampuan itu penting juga di QA."
        ]
      },
      "final": {
        "title": "Production",
        "sub": "v5.0.0 LIVE",
        "pages": [
          "🎉 <b>v5.0.0 sudah live di production!</b> Semua bug ketangkap di development, jadi pengguna tidak pernah melihatnya. Terima kasih sudah membantu!",
          "Gedung Production ini juga bab terbaruku. Sejak <b>November 2026</b> aku membangun QA function <b>dari nol</b> di sebuah perusahaan keuangan, termasuk tim QA 6 orang, standar testing, dan workflow-nya.",
          "Untuk web aku membangun automation dengan <b>Playwright, TypeScript, dan Gauge</b>: scenario-nya ditulis dalam bahasa bisnis, dan regression-nya jalan otomatis di GitHub Actions.",
          "Untuk Android aku memakai <b>Appium dan WebdriverIO</b> di device asli: login, PIN, cari saham, sampai order beli dan jual.",
          "<b>AI agent</b> menulis test baru dari aplikasi live, hasil run terkirim ke Telegram dan dashboard stakeholder, dan semuanya tercatat di sistem dokumentasi QA: Test Case Master, Test Run per rilis, dan Bug Production Log.",
          "Itu ceritaku. Mau lihat laporan lengkap dan CV-ku?"
        ]
      }
    },
    "sites": {
      "stockbit": {
        "title": "Stockbit",
        "role": "Senior Software QA · 2022–2026",
        "line": "Memimpin tim QA 7 orang di aplikasi dengan 7 juta+ unduhan.",
        "bug": "order beli terkirim dua kali"
      },
      "telkom-uni": {
        "title": "Telkom University",
        "role": "MBA, IPK 4.00 · S1 Ilmu Komputer",
        "line": "Tesis tentang budaya digital dan ketahanan fintech.",
        "bug": "IPK tampil NaN"
      },
      "telkom-id": {
        "title": "Telkom Indonesia",
        "role": "Magang Frontend Web Developer · 2020–2021",
        "line": "Membangun antarmuka web VirtualPBX dan OASISLAB.",
        "bug": "tombol login tidak bereaksi"
      },
      "kb-bank": {
        "title": "KB Bukopin",
        "role": "IT Project Manager · 2021–2022",
        "line": "Digital banking, 3D Secure, dan sanction screening.",
        "bug": "ATM terus mengeluarkan uang"
      },
      "cxo": {
        "title": "CXO – CT Corp",
        "role": "Product Manager Intern · Jun–Okt 2021",
        "line": "Riset pasar, competitor analysis, dan user research.",
        "bug": "tombol checkout menghilang"
      },
      "mediarumu": {
        "title": "MEDIARūMU",
        "role": "Project Manager · 2020",
        "line": "Menumbuhkan Instagram klien dari 100 ke 10.000 followers.",
        "bug": "logo tampil terbalik"
      }
    }
  },
  "info": {
    "label": "▸ Kios Informasi Kawasan",
    "summary": "Affan adalah <b>QA Lead</b> dengan <b>5 tahun</b> pengalaman QA di financial company. Ia membangun sistem QA yang menyatukan AI, automated test, dan dokumentasi, serta membangun QA function dan tim dari nol. Gelar <b>MBA</b>-nya membuat setiap release tetap selaras dengan kebutuhan bisnis dan pengguna.",
    "stats": {
      "containment": "Defect Containment",
      "coverage": "Automation Coverage",
      "savings": "Annual Savings",
      "years": "Years in Tech"
    },
    "contact": {
      "email": "Email",
      "linkedin": "LinkedIn",
      "origin": "Asal",
      "edu": "Pendidikan"
    },
    "contactBtn": "HUBUNGI AFFAN",
    "skillsTitle": "SKILLS",
    "skills": [["QA leadership", "QA strategy, test planning, go/no-go release decision, risk-based testing, coaching, hiring"], ["Testing", "SIT, UAT, regression, end-to-end, API, performance & load, production verification, root cause analysis"], ["Automation", "Playwright, Appium, WebdriverIO, Gauge, Maestro, TypeScript, Ruby (API), GitHub Actions"], ["Tools", "Postman, Charles Proxy, Chrome DevTools, Jira, Grafana, Firebase, Sentry, Figma, Claude Code (MCP)"], ["Domain", "Indonesian capital market (IDX), order management, financial data accuracy, Agile/Scrum"]],
    "education": "Master of Business Administration · Bachelor of Computer Science · Telkom University"
  },
},en:{
  "title": {
    "name": "Affan’s Career District",
    "subtitle": "Fix. Ship. Meet Affan.",
    "badge": "INTERACTIVE ADVENTURE",
    "desc": "Explore Affan Hasby's career map. Meet colleagues, hear stories from people on the street, and help delivery robots get back to work.",
    "start": "START ADVENTURE",
    "howto": "HOW TO PLAY",
    "resume": "1-MINUTE RESUME",
    "version": "v1.0",
    "legend_move": "Move: WASD / Arrows / Joystick",
    "legend_talk": "Press E to interact",
    "legend_quest": "Complete 6 quests",
    "splash": [
      "Catch them all!",
      "Gotta catch ’em all!",
      "Built with ❤️",
      "Let's play!"
    ]
  },
  "greeter": {"name": "Affan", "role": "Software Quality Assurance", "text": "Hi, I’m Affan, and I work in Software Quality Assurance. The developers just pushed a new build to the development environment in my little city. Want to help me test it before it ships to production, or read my resume right away?", "play": "Help Affan", "playSub": "Play · ~3 min", "resume": "View the resume", "resumeSub": "Read · 1 min", "howto": "How to play"},
  "hud": {
    "zone": "ZONE",
    "talk": "Chat",
    "title": "AFFAN QUEST"
  },
  "mission": {
    "role": "Software Quality Assurance",
    "deploy": "Deploying new build <b>v5.0.0</b> to the <b>development</b> environment…",
    "alert": "⚠ BUGS IN DEVELOPMENT",
    "down": "The new build broke the development environment. It has to be checked before it goes to production.",
    "prodDeploy": "Deploying <b>v5.0.0</b> to <b>production</b>…",
    "prodLive": "✓ v5.0.0 LIVE IN PRODUCTION",
    "coach": {
      "move": "to walk",
      "moveTouch": "Drag the joystick to walk",
      "act": "to interact",
      "actTouch": "Tap E to interact"
    },
    "prompt": {
      "ai": "Switch on AI Agents",
      "fix": "Run the tests",
      "regress": "Run regression",
      "running": "Running tests…",
      "deploy": "Deploy to production",
      "talk": "Chat with Affan"
    },
    "status": {
      "env": "DEV · v5.0.0 · ",
      "bugs": "{n}/{total} bugs fixed",
      "ready": "DEV all green · ready to ship",
      "live": "v5.0.0 LIVE in production"
    },
    "say": {
      "move": "Try walking first, then follow me.",
      "follow": "Nice! Follow me to the <b>AI Agents</b> console.",
      "pressAi": "This is my AI system. Switch it on!",
      "scan": "My AI agents explore the app in the development environment and write their own tests. They found <b>6 bugs</b>, all at places I’ve worked.",
      "firstBug": "First bug: <b>{company}</b>. Follow me, stand on the red ring and run the tests.",
      "nextBug": "Next bug: <b>{company}</b>. Follow me!",
      "regress": "All six bugs fixed! Before this goes to production, run the full <b>regression</b>: Playwright for web, Appium for mobile.",
      "toDeploy": "Regression is <b>100% green</b>. Time to <b>deploy to production</b>! Follow me to the Production building.",
      "bye": "Thanks for the chat! I’ll wait right here. Want to talk again? Walk up to me and press <b>E</b>.",
      "free": "Thanks for helping! Look around, I’ll tag along. Want to chat? Walk up to me and press <b>E</b>, or click <b>Chat</b> up top."
    },
    "report": {
      "title": "Test Run · v5.0.0 · DEV",
      "ai": "Switch on AI Agents",
      "aiDone": "AI Agents: 6 bugs found",
      "unknown": "Not scanned yet",
      "unscanned": "{n} sites not scanned yet",
      "regress": "Run the full regression",
      "regressDone": "Regression: 100% green",
      "deploy": "Deploy to production",
      "deployDone": "Production: v5.0.0 live"
    },
    "dialogUi": {
      "next": "Next",
      "done": "Let’s go",
      "skip": "Skip",
      "hint": "to continue"
    },
    "dialog": {
      "intro": {
        "title": "Build v5.0.0",
        "sub": "Development environment",
        "pages": [
          "Hi! I’m <b>Affan</b>, and I work in <b>Software Quality Assurance</b>. Welcome to my little city.",
          "The developers just pushed build <b>v5.0.0</b> to the <b>development environment</b>. See for yourself: the city broke right away.",
          "My job is to make sure no bug reaches <b>production</b>. Let’s test this build together, fix the bugs, and ship it once everything is green.",
          "On the way, I’ll tell you about the places I’ve worked. Let’s go!"
        ]
      },
      "stockbit": {
        "pages": [
          "At <b>Stockbit</b> I started as <b>iOS QA</b> in March 2022, then grew into <b>Senior Software QA</b>, leading a <b>7-person QA team</b> across Android, iOS, Web, and Desktop. The app has <b>7M+</b> installs.",
          "Stockbit shipped every week. I was the <b>last quality gate</b>: test planning, SIT, regression, UAT with the business teams, and production checks after release. The <b>go/no-go</b> call was mine.",
          "The result: <b>DDP around 89%</b>, so most bugs were caught before users saw them. I also automated <b>~90% of API contracts</b> in Ruby, ran load tests, and tested OTP against brute-force attacks.",
          "I owned quality for the <b>in-app rating prompt</b> that helped lift the App Store rating from <b>3.5 to 4.1</b>, and led testing of the OneSignal-to-Firebase push migration, which let the company drop a paid subscription.",
          "Beyond testing, I often stood in for the PM at stand-ups and retros, proposed debugging tools for QA, and interviewed <b>15 QA candidates</b> (2 hired).",
          "Back on iOS, I validated the <b>bilingual</b> rollout across all of Stockbit in <b>three months</b> and set up Figma-based design-system testing."
        ]
      },
      "telkom-uni": {
        "pages": [
          "At <b>Telkom University</b> I earned two degrees: a <b>Bachelor of Computer Science</b> (2017–2021) and a <b>Master of Business Administration</b> (2023–2026).",
          "I finished the MBA with a <b>4.00/4.00 GPA</b>. My thesis looked at how digital culture and internal transparency help a fintech company stay resilient.",
          "The research was funded by the <b>BIMA Kemendikbudristek</b> master’s thesis grant (2025), and the paper is in final review at a <b>Scopus Q1</b> journal.",
          "As an undergraduate I published a paper comparing <b>WebRTC and SIP</b> audio-video quality using PSNR. Computer Science gave me the technical base; the MBA taught me to tie quality to the business."
        ]
      },
      "telkom-id": {
        "pages": [
          "At <b>Telkom Indonesia</b> I interned as a <b>Frontend Web Developer</b> from August 2020 to January 2021.",
          "I helped build <b>VirtualPBX</b> and <b>OASISLAB</b>, turning requirements into web interfaces and delivering them on time. I also proposed the OASISLAB logo concept.",
          "Building UI myself taught me to judge usability and quality from the <b>user’s side</b>."
        ]
      },
      "kb-bank": {
        "pages": [
          "At <b>Bank KB Bukopin</b> I was an <b>IT Project Manager</b> from November 2021 to March 2022.",
          "My projects: Digital Banking Transformation, Website Redesign, <b>3D Secure for e-commerce</b>, Sanction Screening, and Contactless Credit Solutions.",
          "I coordinated business and engineering teams across scope, timelines, dependencies, risk, governance, and delivery. This is where I learned how costly <b>one bug</b> can be for a bank."
        ]
      },
      "cxo": {
        "pages": [
          "At <b>CXO – CT Corp</b> I was a <b>Product Manager Intern</b> from June to October 2021.",
          "I worked across the product lifecycle: setting <b>priorities</b>, following implementation, and running <b>market research</b> and <b>competitor analysis</b>.",
          "I also ran <b>usability studies</b> and <b>user research</b>, and worked with cross-functional teams to turn customer and business insights into product improvement recommendations.",
          "It taught me to look at a product through the user’s eyes, a habit I brought into QA."
        ]
      },
      "mediarumu": {
        "pages": [
          "At <b>MEDIARūMU</b> I was a <b>Project Manager</b> from March to August 2020, connecting client needs with the creative team’s work.",
          "One of my projects was the social-media rebrand for <b>Roma Malkist</b>. Its Instagram grew from about <b>100 to 10,000 followers</b>.",
          "It taught me to keep projects on track, manage communication, and tie the team’s output to business goals. Those skills matter in QA too."
        ]
      },
      "final": {
        "title": "Production",
        "sub": "v5.0.0 LIVE",
        "pages": [
          "🎉 <b>v5.0.0 is live in production!</b> Every bug was caught in development, so users never saw one. Thanks for your help!",
          "This Production building is also my newest chapter. Since <b>November 2026</b> I’ve been building a QA function <b>from scratch</b> at a financial company, including a 6-person QA team, testing standards, and the workflow.",
          "On web I built automation with <b>Playwright, TypeScript, and Gauge</b>: scenarios read like plain business language, and the regression runs automatically in GitHub Actions.",
          "On Android I use <b>Appium and WebdriverIO</b> on real phones: login, PIN, stock search, all the way to buy and sell orders.",
          "<b>AI agents</b> write new tests from the live app, runs report to Telegram and a stakeholder dashboard, and everything lands in the QA documentation system: Test Case Master, a Test Run per release, and the Bug Production Log.",
          "That’s my story. Want to see the full report and my CV?"
        ]
      }
    },
    "sites": {
      "stockbit": {
        "title": "Stockbit",
        "role": "Senior Software QA · 2022–2026",
        "line": "Led a 7-person QA team on an app with 7M+ installs.",
        "bug": "buy order sent twice"
      },
      "telkom-uni": {
        "title": "Telkom University",
        "role": "MBA, GPA 4.00 · B.Sc. Computer Science",
        "line": "Thesis on digital culture and resilience in fintech.",
        "bug": "GPA shows NaN"
      },
      "telkom-id": {
        "title": "Telkom Indonesia",
        "role": "Frontend Web Developer intern · 2020–2021",
        "line": "Built web interfaces for VirtualPBX and OASISLAB.",
        "bug": "login button does nothing"
      },
      "kb-bank": {
        "title": "KB Bukopin",
        "role": "IT Project Manager · 2021–2022",
        "line": "Digital banking, 3D Secure and sanction screening.",
        "bug": "ATM won’t stop paying out"
      },
      "cxo": {
        "title": "CXO – CT Corp",
        "role": "Product Manager Intern · Jun–Oct 2021",
        "line": "Market research, competitor analysis and user research.",
        "bug": "checkout button disappears"
      },
      "mediarumu": {
        "title": "MEDIARūMU",
        "role": "Project Manager · 2020",
        "line": "Grew a client’s Instagram from 100 to 10,000 followers.",
        "bug": "logo renders upside down"
      }
    }
  },
  "info": {
    "label": "▸ District Information Kiosk",
    "summary": "Affan is a <b>QA Lead</b> with <b>5 years</b> of QA in financial companies. He builds quality systems where AI, automated tests and documentation work as one, and built a QA function and team from scratch. His <b>MBA</b> keeps every release tied to what the business and its users need.",
    "stats": {
      "containment": "Defect Containment",
      "coverage": "Automation Coverage",
      "savings": "Annual Savings",
      "years": "Years in Tech"
    },
    "contact": {
      "email": "Email",
      "linkedin": "LinkedIn",
      "origin": "From",
      "edu": "Education"
    },
    "contactBtn": "CONTACT AFFAN",
    "skillsTitle": "SKILLS",
    "skills": [["QA leadership", "QA strategy, test planning, go/no-go release calls, risk-based testing, coaching, hiring"], ["Testing", "SIT, UAT, regression, end-to-end, API, performance & load, production verification, root cause analysis"], ["Automation", "Playwright, Appium, WebdriverIO, Gauge, Maestro, TypeScript, Ruby (API), GitHub Actions"], ["Tools", "Postman, Charles Proxy, Chrome DevTools, Jira, Grafana, Firebase, Sentry, Figma, Claude Code (MCP)"], ["Domain", "Indonesian capital market (IDX), stock order flows, financial data accuracy, Agile/Scrum"]],
    "education": "Master of Business Administration · Bachelor of Computer Science · Telkom University"
  },
}};
