/* Profile copy: supplied CV + existing portfolio for Telkom Indonesia and MEDIARūMU. */
window.QuestI18n={current:'en',setLang(l){this.current=l;},t(key){const d=this[this.current]||this.id;return key.split('.').reduce((o,k)=>o?o[k]:undefined,d)||key;},id:{
  "title": {
    "name": "Affan’s Career District",
    "subtitle": "Explore. Talk. Discover.",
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
  "greeter": {"name": "Pemandu", "role": "Career District", "text": "Hai, selamat datang di <em>Career District</em> milik Affan! Mau kenalan sambil keliling kota, atau langsung lihat resume-nya?", "play": "Ajak aku keliling", "playSub": "Main · ±5 menit", "resume": "Lihat resume", "resumeSub": "English · 1 menit", "howto": "Cara bermain"},
  "hud": {
    "zone": "AREA",
    "title": "AFFAN QUEST"
  },
  "controls": {
    "move": "gerak",
    "talk": "interaksi",
    "close": "tutup"
  },
  "quests": {
    "title": "Misi",
    "q1": "Berkenalan dengan Head of QA Stockbit",
    "q2": "Kunjungi 3 gedung experience",
    "q3": "Perbaiki robot kurir yang bermasalah",
    "q4": "Kunjungi pusat informasi Affan",
    "q5": "Temukan portal kembali ke menu",
    "q6": "Dengarkan cerita dari 3 orang di jalan",
    "q7": "Temukan bab selanjutnya dan lihat CV Affan",
    "sideLabel": "SIDE QUEST",
    "defects": "Exploratory testing: temukan bug tersembunyi",
    "fixed": "{n} diperbaiki"
  },
  "hints": {
    "label": "PETUNJUK",
    "q1": "Pergi ke gedung <b>Stockbit</b>, temui Head of QA di sebelahnya.",
    "q2": "Kunjungi gedung experience lain dan ngobrol dengan orang di depannya.",
    "q3": "Cari robot dengan <b>tanda ERROR, asap, dan percikan listrik</b>. Dekati lalu tekan E untuk memperbaikinya.",
    "q4": "Kunjungi <b>kios informasi</b> di tengah plaza untuk mengenal Affan.",
    "q5": "Cari <b>portal bercahaya hijau</b> di pojok kiri-bawah peta.",
    "q6": "Cari orang dengan <b>balon percakapan</b> di trotoar. Tekan E dan dengarkan cerita mereka sampai selesai.",
    "q7": "Temui <b>pemandu di depan gedung konstruksi</b>. Dengarkan bab selanjutnya dan buka CV Affan."
  },
  "dialog": {
    "continue": "lanjut",
    "talk": "Bicara",
    "read": "Baca",
    "catch": "Perbaiki",
    "enter": "Masuk",
    "report": "Laporkan bug"
  },
  "facts": {
    "f1": {
      "label": "TAHUKAH KAMU?",
      "text": "Affan berasal dari <b>Boyolali, Jawa Tengah</b>."
    },
    "f2": {
      "label": "FAKTA",
      "text": "Affan sudah <b>5 tahun</b> menjaga kualitas aplikasi trading saham di regulated fintech."
    },
    "f3": {
      "label": "KARIR",
      "text": "Pernah jadi <b>Frontend Dev, PM</b>, dan <b>QA</b>."
    },
    "f4": {
      "label": "PERJALANAN",
      "text": "Pernah pivot dari <b>Frontend Dev → Project Manager → QA</b>. Setiap perpindahan bawa mindset baru."
    },
    "f5": {
      "label": "KEPEMIMPINAN",
      "text": "Affan pernah memimpin <b>7 orang tim QA</b> di Stockbit, dan sekarang membangun <b>tim QA 6 orang</b> dari nol."
    },
    "f6": {
      "label": "PRESTASI",
      "text": "Di Stockbit, ia menjaga <b>DDP sekitar 89%</b> dan mengotomasi <b>~90% API contract</b> dengan Ruby."
    },
    "f7": {
      "label": "SIDE PROJECT",
      "text": "Pernah grow Instagram Roma Malkist dari <b>100 ke 10,000 followers</b>."
    },
    "f8": {
      "label": "PENDIDIKAN",
      "text": "Affan sudah lulus <b>MBA dengan IPK 4,00/4,00</b> dari Telkom University."
    },
    "f9": {
      "label": "RISET",
      "text": "Sebagai <b>Product Manager Intern di CXO – CT Corp</b> (Juni–Oktober 2021), ia mendukung product prioritization, market research, usability, dan user research."
    }
  },
  "npcs": {
    "stockbit-lead": {
      "name": "Head of QA",
      "role": "Stockbit",
      "d": [
        "Selamat datang di <b>Stockbit</b>. Mari kenali kontribusi Affan dalam product quality dan product delivery.",
        "Di Stockbit, Affan mulai sebagai <b>QA iOS</b> (Maret 2022), lalu naik jadi <b>Senior Software QA (QA Lead)</b> sampai Juli 2026. Ia memimpin <b>7 orang tim QA</b> untuk Android, iOS, Web, dan Desktop, di salah satu aplikasi saham terbesar di Indonesia (<b>7 juta+ install</b>).",
        "Stockbit release setiap minggu. Affan jadi <b>quality gate terakhir</b>: test planning, SIT, regression, UAT bareng tim bisnis, sampai production verification setelah release. Keputusan <b>go/no-go</b> ada di tangannya.",
        "Hasilnya, <b>DDP sekitar 89%</b>: sebagian besar bug ketahuan sebelum sampai ke pengguna. Ia juga mengotomasi <b>~90% API contract</b> dengan Ruby, menjalankan load test, dan melakukan brute-force testing pada OTP.",
        "Ia menjaga kualitas fitur <b>in-app rating prompt</b>, yang membantu rating App Store naik dari <b>3,5 ke 4,1</b>. Ia juga memimpin testing migrasi push notification dari OneSignal ke Firebase, sehingga subscription berbayar itu bisa dihentikan.",
        "Di luar testing, ia sering menggantikan PM memimpin stand-up dan retro, mengusulkan debugging tools untuk tim QA, dan mewawancarai <b>15 kandidat QA</b> (2 diterima).",
        "Waktu masih pegang iOS, ia menuntaskan validasi fitur <b>bilingual</b> di seluruh Stockbit dalam <b>tiga bulan</b>, dan menyusun design system testing berbasis Figma."
      ]
    },
    "telkom-prof": {
      "name": "Pak Dosen",
      "role": "Telkom University",
      "d": [
        "Selamat datang di <b>Telkom University</b>. Affan sudah menyelesaikan <b>Bachelor of Computer Science</b> (2017–2021) dan <b>Master of Business Administration</b> (2023–2026).",
        "Ia lulus MBA dengan <b>IPK 4,00/4,00</b>. Risetnya membahas budaya digital, transparansi internal, dan ketahanan organisasi pada perusahaan fintech Indonesia.",
        "Latar Computer Science memberinya fondasi teknis; MBA memperluas perspektifnya tentang bisnis, organisasi, dan kepemimpinan. Keduanya relevan saat menyelaraskan product requirements dengan engineering delivery.",
        "Di jenjang sarjana, IPK-nya <b>3,40/4,00</b>. Publikasinya membandingkan kualitas komunikasi audio-video WebRTC dan SIP menggunakan PSNR."
      ]
    },
    "telkom-id-mgr": {
      "name": "Manager",
      "role": "Telkom Indonesia",
      "d": [
        "Di <b>Telkom Indonesia</b>, Affan magang sebagai <b>Frontend Web Developer</b> (Agustus 2020–Januari 2021).",
        "Ia berkontribusi pada <b>VirtualPBX</b> dan <b>OASISLAB</b>, mengimplementasikan requirements menjadi web interface dan menyelesaikan requirement sesuai waktu yang ditetapkan.",
        "Ia juga mengusulkan konsep logo OASISLAB. Pengalaman membangun web interface menjadi bekal saat mengevaluasi usability dan product quality dari sisi user."
      ]
    },
    "kb-pm": {
      "name": "Project Lead",
      "role": "Bank KB Bukopin",
      "d": [
        "Di <b>Bank KB Bukopin</b>, Affan bekerja sebagai <b>IT Project Manager</b> (November 2021–Maret 2022).",
        "Inisiatif yang ditanganinya mencakup Digital Banking Transformation, Website Redesign, <b>3D Secure untuk e-commerce</b>, Sanction Screening, dan Contactless Credit Solutions.",
        "Ia mengoordinasikan stakeholder bisnis dan tim Engineering terkait scope, timeline, dependencies, risk, governance, dan delivery progress. Pengalaman ini membentuk kebiasaannya melihat kualitas dalam konteks bisnis yang lebih luas."
      ]
    },
    "media-creative": {
      "name": "Creative Director",
      "role": "MEDIARūMU",
      "d": [
        "Di <b>MEDIARūMU</b>, Affan bekerja sebagai <b>Project Manager</b> (Maret–Agustus 2020), menyelaraskan client requirements dengan eksekusi tim Creative.",
        "Salah satu proyeknya adalah rebranding media sosial <b>Roma Malkist</b>, dengan pertumbuhan Instagram dari sekitar <b>100 menjadi 10.000 followers</b>.",
        "Pengalaman ini melatihnya menjaga arah proyek, mengelola komunikasi, dan menghubungkan hasil kerja tim dengan tujuan bisnis."
      ]
    },
    "bug": {
      "name": "R-01",
      "role": "Delivery Robot",
      "d": [
        "Diagnostik selesai! Ada bug pada sistem navigasi saya. Terima kasih sudah membantu saya kembali ke jalur.",
        "Dalam pekerjaannya, Affan menguji sistem supaya masalah seperti ini <b>terdeteksi sebelum dipakai pengguna</b>.",
        "Status: <b>normal</b>. Saya kembali ke Service Hub. Pengantaran berikutnya siap!"
      ]
    },
    "construction-guide": {
      "name": "Pemandu Proyek",
      "role": "Newest Chapter",
      "d": [
        "Gedung ini masih dibangun, cocok dengan bab terbaru Affan. Sejak <b>November 2026</b>, ia menjadi <b>QA Lead</b> di sebuah perusahaan keuangan dan membangun QA function <b>dari nol</b>.",
        "Ia membentuk <b>tim QA 6 orang</b>, menyusun testing standard dan workflow, lalu menjalankan SIT integrasi dengan trading engine baru BEI, <b>JATS Multi Matching Engine</b>.",
        "Untuk web, ia membangun test automation dengan <b>Playwright, TypeScript, dan Gauge</b>. Scenario-nya ditulis dalam bahasa bisnis, jadi rekan non-programmer pun bisa membaca dan menambahnya. <b>38 regression scenario</b> kini jalan otomatis di <b>GitHub Actions</b>.",
        "Untuk Android, ia memakai <b>Appium, WebdriverIO, dan TypeScript</b> di physical device: login, PIN, stock search, sampai order buy dan sell. Business rule bursa seperti tick size dan ARA/ARB juga diuji lewat unit test.",
        "Karena testing-nya menyentuh production app, ia memasang <b>security guardrail</b>: hanya akun dan device QA, data sensitif otomatis di-redact, dan test <b>tidak pernah</b> submit order atau transfer sungguhan.",
        "Ia juga membuat dashboard supaya tim bisa menjalankan test tanpa command line, dan memakai <b>AI (Claude Code + MCP)</b> untuk app exploration dan menyusun test case.",
        "Itu cerita singkatnya. Mau lihat ringkasan dan CV Affan?"
      ]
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
  "portal": {
    "msg": "Portal kembali ke menu utama",
    "press": "untuk masuk"
  },
  "howto": {
    "title": "Cara Bermain",
    "controls": "KONTROL",
    "tips": "TIPS",
    "move": "Gerak karakter dengan <b>WASD</b> atau <b>Arrow keys</b>.<br/>Mobile: pakai <b>joystick</b> di pojok kiri-bawah.",
    "talk": "Tekan <b>E</b> untuk berinteraksi dengan NPC, papan, atau objek.<br/>Mobile: tombol <b>E</b> di pojok kanan-bawah.",
    "quest": "Selesaikan 6 misi dan temukan kejutan di akhir perjalanan.",
    "tip1": "Ngobrol dengan setiap NPC untuk tau cerita karir Affan.",
    "tip2": "Ngobrol dengan orang yang punya <b>balon percakapan</b>. Selesaikan dialog untuk membuka fun fact.",
    "tip3": "Bantu <b>robot kurir yang bermasalah</b> di plaza. Lampunya berubah hijau setelah diperbaiki.",
    "tip4": "Baca profil di kios informasi. Gunakan zebra cross untuk menyeberang jalan.",
    "tip5": "Psst… ada <b>4 bug tersembunyi</b> di kota ini. Bisa temukan dan laporkan semuanya?",
    "cta": "Mulai Petualangan"
  },
  "defects": {
    "labels": {
      "steps": "Langkah reproduksi",
      "expected": "Seharusnya",
      "actual": "Kenyataannya",
      "reported": "REPORTED",
      "progress": "{n}/{total} bug ditemukan",
      "continue": "Lanjut testing",
      "fixing": "Teknisi sedang menuju lokasi. Bug ini akan diperbaiki dalam 5 menit.",
      "fixedToast": "{key} sudah diperbaiki",
      "severity": {
        "trivial": "Trivial",
        "minor": "Minor",
        "major": "Major",
        "critical": "Critical"
      }
    },
    "done": {
      "title": "Senior QA",
      "desc": "Keempat bug tersembunyi sudah dilaporkan. Insting tester sejati!"
    },
    "allFixed": {
      "title": "Zero Bugs",
      "desc": "Semua bug sudah diperbaiki. Siap rilis!"
    },
    "typo": {
      "title": "Typo di papan petunjuk plaza",
      "steps": [
        "Pergi ke papan petunjuk di sisi barat plaza.",
        "Baca tulisannya."
      ],
      "expected": "Tertulis \"Information Centre\".",
      "actual": "Tertulis \"Infromation Centre\". Huruf r dan o tertukar.",
      "fixed": "Papan sekarang bertuliskan \"Information Centre\"."
    },
    "clock": {
      "title": "Jam jalan menampilkan NaN:NaN",
      "steps": [
        "Pergi ke jam jalan dekat Telkom Indonesia.",
        "Lihat layarnya."
      ],
      "expected": "Jam menampilkan waktu saat ini.",
      "actual": "Jam menampilkan NaN:NaN. Sepertinya data waktunya undefined.",
      "fixed": "Jam jalan kembali menampilkan waktu yang benar."
    },
    "lamp": {
      "title": "Lampu jalan berkedip dan menyala di siang hari",
      "steps": [
        "Datang ke kawasan ini pada siang hari.",
        "Lihat lampu jalan di sebelah timur Telkom Indonesia."
      ],
      "expected": "Lampu mati saat siang dan menyala stabil saat malam.",
      "actual": "Lampu berkedip tidak teratur di jam berapa pun.",
      "fixed": "Lampu jalan kembali normal: mati saat siang, stabil saat malam."
    },
    "atm": {
      "title": "ATM menampilkan 500 Internal Server Error",
      "steps": [
        "Pergi ke ATM di sebelah KB Bukopin.",
        "Coba tarik tunai."
      ],
      "expected": "ATM mengeluarkan uang.",
      "actual": "Layar menampilkan 500 Internal Server Error. Uang tidak keluar. Sedih.",
      "fixed": "ATM kembali normal dan siap dipakai."
    }
  }
},en:{
  "title": {
    "name": "Affan’s Career District",
    "subtitle": "Explore. Talk. Discover.",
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
  "greeter": {"name": "Guide", "role": "Career District", "text": "Hi, welcome to Affan’s <em>Career District</em>! Want to get to know him by exploring the city, or read his resume right away?", "play": "Show me around", "playSub": "Play · ~5 min", "resume": "View the resume", "resumeSub": "Read · 1 min", "howto": "How to play"},
  "hud": {
    "zone": "ZONE",
    "title": "AFFAN QUEST"
  },
  "controls": {
    "move": "move",
    "talk": "interact",
    "close": "close"
  },
  "quests": {
    "title": "Quests",
    "q1": "Meet the Stockbit Head of QA",
    "q2": "Visit 3 experience buildings",
    "q3": "Repair a malfunctioning delivery robot",
    "q4": "Visit Affan’s information centre",
    "q5": "Find the portal back to the menu",
    "q6": "Hear stories from 3 people on the street",
    "q7": "Discover the next chapter and view Affan’s CV",
    "sideLabel": "SIDE QUEST",
    "defects": "Exploratory testing: find hidden bugs",
    "fixed": "{n} fixed"
  },
  "hints": {
    "label": "HINT",
    "q1": "Head to the <b>Stockbit</b> building and talk to the Head of QA beside it.",
    "q2": "Visit other experience buildings and talk to the people standing next to them.",
    "q3": "Find a robot with an <b>ERROR sign, smoke, and electrical sparks</b>. Approach and press E to repair it.",
    "q4": "Visit the <b>information kiosk</b> in the central plaza to get to know Affan.",
    "q5": "Look for the <b>glowing green portal</b> in the bottom-left of the map.",
    "q6": "Find people with <b>speech bubbles</b> on the sidewalks. Press E and finish their conversations.",
    "q7": "Meet the <b>guide in front of the construction site</b>. Discover the next chapter and view Affan’s CV."
  },
  "dialog": {
    "continue": "continue",
    "talk": "Talk",
    "read": "Read",
    "catch": "Repair",
    "enter": "Enter",
    "report": "Report bug"
  },
  "facts": {
    "f1": {
      "label": "DID YOU KNOW?",
      "text": "Affan is from <b>Boyolali, Central Java</b>."
    },
    "f2": {
      "label": "FACT",
      "text": "Affan has spent <b>5 years</b> keeping stock trading apps reliable in regulated fintech."
    },
    "f3": {
      "label": "CAREER",
      "text": "Has been a <b>Frontend Dev, PM</b>, and <b>QA</b>."
    },
    "f4": {
      "label": "JOURNEY",
      "text": "Pivoted from <b>Frontend Dev → Project Manager → QA</b>. Each shift brought a new mindset."
    },
    "f5": {
      "label": "LEADERSHIP",
      "text": "Affan led a <b>7-member QA team</b> at Stockbit, and is now building a <b>6-member QA team</b> from scratch."
    },
    "f6": {
      "label": "ACHIEVEMENT",
      "text": "At Stockbit he kept <b>DDP around 89%</b> and automated <b>~90% of API contracts</b> in Ruby."
    },
    "f7": {
      "label": "SIDE PROJECT",
      "text": "Grew Roma Malkist Instagram from <b>100 to 10,000 followers</b>."
    },
    "f8": {
      "label": "EDUCATION",
      "text": "Affan graduated with an <b>MBA and a 4.00/4.00 GPA</b> from Telkom University."
    },
    "f9": {
      "label": "RESEARCH",
      "text": "As a <b>Product Manager Intern at CXO – CT Corp</b> (June–October 2021), he supported prioritization, market research, usability studies, and user research."
    }
  },
  "npcs": {
    "stockbit-lead": {
      "name": "Head of QA",
      "role": "Stockbit",
      "d": [
        "Welcome to <b>Stockbit</b>. Let’s explore Affan’s contribution to product quality and delivery.",
        "At Stockbit, Affan started as <b>iOS QA</b> (March 2022) and grew into <b>Senior Software QA (QA Lead)</b> until July 2026. He led a <b>7-member QA team</b> across Android, iOS, Web, and Desktop, on one of Indonesia’s largest stock investing apps (<b>7M+ installs</b>).",
        "Stockbit shipped every week. Affan was the <b>last quality gate</b>: test planning, SIT, regression, UAT with business teams, and production checks after release. The <b>go/no-go</b> call was his.",
        "The result: <b>DDP around 89%</b>, so most bugs were caught before users ever saw them. He also automated <b>~90% of API contracts</b> in Ruby, ran load tests, and tested OTP against brute-force attacks.",
        "He assured the in-app rating prompt that helped lift the App Store rating from <b>3.5 to 4.1</b>, and led testing of the OneSignal-to-Firebase push migration, which let the team drop a paid subscription.",
        "Beyond testing, he often stood in for the PM at stand-ups and retros, proposed debugging tools for QA, and interviewed <b>15 QA candidates</b> (2 hired).",
        "Back on iOS, he validated the <b>bilingual</b> rollout across all of Stockbit in <b>three months</b> and set up Figma-based design-system testing."
      ]
    },
    "telkom-prof": {
      "name": "Professor",
      "role": "Telkom University",
      "d": [
        "Welcome to <b>Telkom University</b>. Affan has completed both a <b>Bachelor of Computer Science</b> (2017–2021) and a <b>Master of Business Administration</b> (2023–2026).",
        "He graduated from the MBA with a <b>4.00/4.00 GPA</b>. His research explored digital culture, internal transparency, and organizational resilience in an Indonesian fintech firm.",
        "Computer Science gave him a technical foundation; the MBA broadened his perspective on business, organizations, and leadership. That combination helps him connect product priorities with engineering delivery.",
        "His bachelor’s GPA was <b>3.40/4.00</b>. His publication compared WebRTC and SIP audio-video communication quality using PSNR."
      ]
    },
    "telkom-id-mgr": {
      "name": "Manager",
      "role": "Telkom Indonesia",
      "d": [
        "At <b>Telkom Indonesia</b>, Affan interned as a <b>Frontend Web Developer</b> from August 2020 to January 2021.",
        "He contributed to <b>VirtualPBX</b> and <b>OASISLAB</b>, translating requirements into web interfaces and delivering the agreed requirements on time.",
        "He also proposed the OASISLAB logo concept. Building interfaces gave him practical context for evaluating usability and quality from a user’s perspective."
      ]
    },
    "kb-pm": {
      "name": "Project Lead",
      "role": "Bank KB Bukopin",
      "d": [
        "At <b>Bank KB Bukopin</b>, Affan was an <b>IT Project Manager</b> from November 2021 to March 2022.",
        "His initiatives included Digital Banking Transformation, Website Redesign, <b>3D Secure for e-commerce</b>, Sanction Screening, and Contactless Credit Solutions.",
        "He coordinated business and technology stakeholders across scope, timelines, dependencies, risks, governance, and delivery progress. It shaped how he connects product quality to business context."
      ]
    },
    "media-creative": {
      "name": "Creative Director",
      "role": "MEDIARūMU",
      "d": [
        "At <b>MEDIARūMU</b>, Affan was a <b>Project Manager</b> from March to August 2020, connecting client needs with the creative team’s execution.",
        "One project was the social-media rebrand for <b>Roma Malkist</b>, with Instagram growth from around <b>100 to 10,000 followers</b>.",
        "This experience strengthened his ability to coordinate people, keep projects focused, and connect team output to business goals."
      ]
    },
    "bug": {
      "name": "R-01",
      "role": "Delivery Robot",
      "d": [
        "Diagnostics complete! My navigation system had a bug. Thanks for helping me get back on track.",
        "At work, Affan tests systems so issues like this are <b>caught before they reach users</b>.",
        "Status: <b>healthy</b>. Returning to the Service Hub. Ready for my next delivery!"
      ]
    },
    "construction-guide": {
      "name": "Project Guide",
      "role": "The Newest Chapter",
      "d": [
        "This building is still under construction, just like Affan’s newest chapter. Since <b>November 2026</b>, he has been a <b>QA Lead</b> at a financial company, building the QA function <b>from scratch</b>.",
        "He formed a <b>6-member QA team</b>, set testing standards and workflows, and ran SIT for the integration with IDX’s new trading engine, <b>JATS Multi Matching Engine</b>.",
        "On web, he built test automation with <b>Playwright, TypeScript, and Gauge</b>. Scenarios read like plain business language, so non-programmers can read and extend them. <b>38 regression scenarios</b> now run automatically in <b>GitHub Actions</b>.",
        "On Android, he uses <b>Appium, WebdriverIO, and TypeScript</b> on real phones: login, PIN, stock search, all the way to buy and sell orders. Exchange rules like tick size and ARA/ARB limits are tested in code too.",
        "Because the tests touch the production app, he built in guardrails: QA accounts and devices only, sensitive data redacted automatically, and tests <b>never</b> submit a real order or transfer.",
        "He also built a dashboard so the team can run tests without the command line, and uses <b>AI (Claude Code + MCP)</b> to explore the app and draft test cases.",
        "That’s the short story. Want to see Affan’s summary and CV?"
      ]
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
  "portal": {
    "msg": "Portal back to main menu",
    "press": "to enter"
  },
  "howto": {
    "title": "How to Play",
    "controls": "CONTROLS",
    "tips": "TIPS",
    "move": "Move your character with <b>WASD</b> or <b>Arrow keys</b>.<br/>Mobile: use the <b>joystick</b> at the bottom-left.",
    "talk": "Press <b>E</b> to interact with NPCs, signs, or objects.<br/>Mobile: <b>E</b> button at the bottom-right.",
    "quest": "Complete 6 quests and discover a surprise at the end of the journey.",
    "tip1": "Talk to every NPC to learn about Affan's career.",
    "tip2": "Talk to people with <b>speech bubbles</b>. Finish their conversations to discover fun facts.",
    "tip3": "Help <b>malfunctioning delivery robots</b> in the plaza. Their lights turn green after repair.",
    "tip4": "Visit the information kiosk for the full profile. Use the crosswalks to cross the streets.",
    "tip5": "Psst… there are <b>4 hidden bugs</b> in this city. Can you find and report them all?",
    "cta": "Start Adventure"
  },
  "defects": {
    "labels": {
      "steps": "Steps to reproduce",
      "expected": "Expected",
      "actual": "Actual",
      "reported": "REPORTED",
      "progress": "{n}/{total} bugs found",
      "continue": "Keep testing",
      "fixing": "A technician is on the way. This bug will be fixed in 5 minutes.",
      "fixedToast": "{key} fixed",
      "severity": {
        "trivial": "Trivial",
        "minor": "Minor",
        "major": "Major",
        "critical": "Critical"
      }
    },
    "done": {
      "title": "Senior QA",
      "desc": "All 4 hidden bugs reported. Spoken like a true tester!"
    },
    "allFixed": {
      "title": "Zero Bugs",
      "desc": "Every bug is fixed. Ready to ship!"
    },
    "typo": {
      "title": "Typo on the plaza signpost",
      "steps": [
        "Walk to the signpost on the west side of the plaza.",
        "Read the sign."
      ],
      "expected": "The sign reads \"Information Centre\".",
      "actual": "The sign reads \"Infromation Centre\". The r and o are swapped.",
      "fixed": "The sign now reads \"Information Centre\"."
    },
    "clock": {
      "title": "Street clock shows NaN:NaN",
      "steps": [
        "Walk to the street clock near Telkom Indonesia.",
        "Look at the display."
      ],
      "expected": "The clock shows the current time.",
      "actual": "The clock shows NaN:NaN. The time value looks undefined.",
      "fixed": "The street clock shows the correct time again."
    },
    "lamp": {
      "title": "Street lamp flickers and stays on in daylight",
      "steps": [
        "Visit the district during the day.",
        "Look at the street lamp east of Telkom Indonesia."
      ],
      "expected": "The lamp is off by day and steady at night.",
      "actual": "The lamp flickers irregularly at every hour.",
      "fixed": "The street lamp is back to normal: off by day, steady at night."
    },
    "atm": {
      "title": "ATM returns 500 Internal Server Error",
      "steps": [
        "Walk to the ATM beside KB Bukopin.",
        "Try to withdraw cash."
      ],
      "expected": "The ATM dispenses cash.",
      "actual": "The screen shows 500 Internal Server Error. No cash. Very sad.",
      "fixed": "The ATM is back online and ready to use."
    }
  }
}};
