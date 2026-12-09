/* Profile copy: supplied CV + existing portfolio for Telkom Indonesia and MEDIARūMU. */
window.QuestI18n={current:'en',setLang(l){this.current=l;},t(key){const d=this[this.current]||this.id;return key.split('.').reduce((o,k)=>o?o[k]:undefined,d)||key;},id:{
  "title": {
    "name": "Affan’s Career District",
    "subtitle": "Explore. Talk. Discover.",
    "badge": "PETUALANGAN INTERAKTIF",
    "desc": "Jelajahi kawasan perkantoran Affan Hasby. Temui rekan kerja, dengar cerita orang di jalan, dan bantu robot kurir kembali bekerja.",
    "start": "MULAI PETUALANGAN",
    "howto": "CARA BERMAIN",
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
    "q7": "Temukan peluang baru dan lihat CV Affan",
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
      "text": "Affan punya <b>5+ tahun pengalaman</b> di fintech, digital banking, dan product delivery."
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
      "label": "EFISIENSI",
      "text": "Affan pernah memimpin <b>7 anggota tim QA</b> untuk Android, iOS, Web, dan Desktop."
    },
    "f6": {
      "label": "PRESTASI",
      "text": "Ia menjaga <b>test coverage di atas 90%</b> dan <b>DDP sekitar 89%</b> di Stockbit."
    },
    "f7": {
      "label": "SIDE PROJECT",
      "text": "Pernah grow Instagram Roma Malkist dari <b>100 ke 10,000 followers</b>."
    },
    "f8": {
      "label": "MENGAJAR",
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
      "intro": "Selamat datang di <b>Stockbit</b>. Mari kenali kontribusi Affan dalam product quality dan product delivery.",
      "choicePrompt": "Mau tau lebih soal Affan di sini lewat <b>mini-game</b> (tangkap bug!) atau langsung saya jelaskan?",
      "choiceGame": "🐛 Main mini-game",
      "choiceDirect": "💬 Langsung jelaskan",
      "facts": [
        "Di Stockbit, Affan berkembang dari <b>QA iOS</b> (Maret 2022–Januari 2023) menjadi <b>Senior Software QA</b> (Februari 2023–Juli 2026). Ia memimpin tim QA beranggotakan <b>7 orang</b> untuk Android, iOS, Web, dan Desktop.",
        "Tanggung jawabnya mencakup requirement review, test planning, regression testing, release validation, defect management, hingga production monitoring. Ia menjaga <b>DDP sekitar 89%</b> dan <b>test coverage di atas 90%</b>.",
        "Ia memperbaiki koordinasi lintas tim dan proses SDLC, memakai Sprint atau Kanban sesuai konteks delivery. Internal tools, dokumentasi terstruktur, dan workflow berbantuan automation membantu tim bekerja lebih konsisten.",
        "Kontribusinya pada product quality mendukung kenaikan rating App Store Stockbit dari <b>3,5 menjadi 4,1</b>. Ia juga mendukung migrasi OneSignal ke FCM yang menghasilkan penghematan biaya operasional.",
        "Saat menangani iOS, ia menuntaskan validation untuk fitur bilingual dalam <b>tiga bulan</b>, melakukan Design System testing dengan acuan Figma, dan menelusuri masalah integrasi Wormholy sampai melaporkannya ke repositori GitHub pihak ketiga."
      ],
      "outroWin": "Mantap! Kamu udah selangkah lebih dekat kenal Affan. 🎉",
      "outroSkip": "",
      "d": [
        "Selamat datang di <b>Stockbit</b>. Mari kenali kontribusi Affan dalam product quality dan product delivery.",
        "Di Stockbit, Affan berkembang dari <b>QA iOS</b> (Maret 2022–Januari 2023) menjadi <b>Senior Software QA</b> (Februari 2023–Juli 2026). Ia memimpin tim QA beranggotakan <b>7 orang</b> untuk Android, iOS, Web, dan Desktop.",
        "Tanggung jawabnya mencakup requirement review, test planning, regression testing, release validation, defect management, hingga production monitoring. Ia menjaga <b>DDP sekitar 89%</b> dan <b>test coverage di atas 90%</b>.",
        "Ia memperbaiki koordinasi lintas tim dan proses SDLC, memakai Sprint atau Kanban sesuai konteks delivery. Internal tools, dokumentasi terstruktur, dan workflow berbantuan automation membantu tim bekerja lebih konsisten.",
        "Kontribusinya pada product quality mendukung kenaikan rating App Store Stockbit dari <b>3,5 menjadi 4,1</b>. Ia juga mendukung migrasi OneSignal ke FCM yang menghasilkan penghematan biaya operasional.",
        "Saat menangani iOS, ia menuntaskan validation untuk fitur bilingual dalam <b>tiga bulan</b>, melakukan Design System testing dengan acuan Figma, dan menelusuri masalah integrasi Wormholy sampai melaporkannya ke repositori GitHub pihak ketiga."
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
      "role": "Bab Selanjutnya",
      "d": [
        "Gedung ini mewakili <b>bab selanjutnya</b> dalam perjalanan Affan. Ia sedang <b>terbuka untuk peluang baru</b>.",
        "Affan ingin membawa pengalamannya sebagai Software Quality Assurance, Product Manager, dan IT Project Manager ke tim yang baru. Kalau ingin mengenalnya lebih jauh, yuk lihat pengalaman dan pencapaiannya di CV berikut."
      ]
    }
  },
  "info": {
    "label": "▸ Kios Informasi Kawasan",
    "summary": "Affan memiliki <b>lebih dari 5 tahun pengalaman</b> sebagai <b>Software Quality Assurance</b>, <b>Product Manager</b>, dan <b>IT Project Manager</b>, termasuk di fintech dan digital banking. Ia terbiasa bekerja bersama tim Product, Developer, QA, dan stakeholder bisnis untuk memastikan aplikasi berjalan dengan baik dan sesuai user requirements. Dengan latar belakang Computer Science dan gelar <b>MBA</b>, Affan memadukan pemahaman teknis dan bisnis dalam menyelesaikan persoalan sehari-hari.",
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
    "tip5": "Psst… ada <b>5 bug tersembunyi</b> di kota ini. Bisa temukan dan laporkan semuanya?",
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
      "desc": "Kelima bug tersembunyi sudah dilaporkan. Insting tester sejati!"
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
    "texture": {
      "title": "Tekstur peti tidak termuat",
      "steps": [
        "Pergi ke trotoar di sebelah timur MEDIARūMU.",
        "Lihat peti di sana."
      ],
      "expected": "Peti tampil dengan tekstur kayu.",
      "actual": "Peti tampil kotak-kotak magenta dan hitam: teksturnya gagal dimuat.",
      "fixed": "Peti kembali tampil dengan tekstur kayu."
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
  },
  "minigame": {
    "title": "🐛 BUG HUNT",
    "subtitle": "Tangkap bug sebelum lolos ke production!",
    "caught": "Tangkap",
    "lives": "Nyawa",
    "hint": "Tap untuk tembak bug",
    "production": "PRODUCTION",
    "bugCaught": "BUG TERTANGKAP",
    "continueBtn": "Lanjut →",
    "winTitle": "Semua Bug Tertangkap!",
    "winText": "Kamu udah tau semua hal penting tentang Affan di Stockbit.",
    "winBtn": "Selesai",
    "loseTitle": "Game Over",
    "loseText": "Ada beberapa bug yang lolos. Mau coba lagi atau dengar sisanya langsung?",
    "retryBtn": "Coba lagi",
    "skipBtn": "Skip, dengar sisanya"
  }
},en:{
  "title": {
    "name": "Affan’s Career District",
    "subtitle": "Explore. Talk. Discover.",
    "badge": "INTERACTIVE ADVENTURE",
    "desc": "Explore Affan Hasby's career map. Meet colleagues, hear stories from people on the street, and help delivery robots get back to work.",
    "start": "START ADVENTURE",
    "howto": "HOW TO PLAY",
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
      "text": "Affan has <b>5+ years of experience</b> across fintech, digital banking, and product delivery."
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
      "label": "EFFICIENCY",
      "text": "Affan led a <b>7-member QA team</b> across Android, iOS, Web, and Desktop."
    },
    "f6": {
      "label": "ACHIEVEMENT",
      "text": "He maintained <b>test coverage above 90%</b> and <b>approximately 89% DDP</b> at Stockbit."
    },
    "f7": {
      "label": "SIDE PROJECT",
      "text": "Grew Roma Malkist Instagram from <b>100 to 10,000 followers</b>."
    },
    "f8": {
      "label": "MENTORING",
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
      "intro": "Welcome to <b>Stockbit</b>. Let’s explore Affan’s contribution to product quality and delivery.",
      "choicePrompt": "Wanna learn about Affan via a <b>mini-game</b> (catch bugs!) or just have me explain it?",
      "choiceGame": "🐛 Play mini-game",
      "choiceDirect": "💬 Just explain",
      "facts": [
        "At Stockbit, Affan progressed from <b>iOS QA</b> (March 2022–January 2023) to <b>Senior Software QA</b> (February 2023–July 2026). He led a <b>7-member QA team</b> across Android, iOS, Web, and Desktop.",
        "His ownership covered requirement review, test planning, regression, release validation, defect management, and production monitoring. He maintained <b>approximately 89% DDP</b> and <b>test coverage above 90%</b>.",
        "He improved cross-team coordination and the SDLC, applying Sprint or Kanban to fit the delivery context. Internal tools, structured documentation, and automation-assisted workflows helped improve consistency and reduce human error.",
        "He contributed to quality improvements that helped raise Stockbit’s App Store rating from <b>3.5 to 4.1</b>, and supported a OneSignal-to-FCM migration that delivered operational cost savings.",
        "On iOS, he completed bilingual feature validation within <b>three months</b>, developed a Figma-based Design System testing approach, and investigated a Wormholy integration issue through the third-party GitHub repository."
      ],
      "outroWin": "Nice! You're one step closer to knowing Affan. 🎉",
      "outroSkip": "",
      "d": [
        "Welcome to <b>Stockbit</b>. Let’s explore Affan’s contribution to product quality and delivery.",
        "At Stockbit, Affan progressed from <b>iOS QA</b> (March 2022–January 2023) to <b>Senior Software QA</b> (February 2023–July 2026). He led a <b>7-member QA team</b> across Android, iOS, Web, and Desktop.",
        "His ownership covered requirement review, test planning, regression, release validation, defect management, and production monitoring. He maintained <b>approximately 89% DDP</b> and <b>test coverage above 90%</b>.",
        "He improved cross-team coordination and the SDLC, applying Sprint or Kanban to fit the delivery context. Internal tools, structured documentation, and automation-assisted workflows helped improve consistency and reduce human error.",
        "He contributed to quality improvements that helped raise Stockbit’s App Store rating from <b>3.5 to 4.1</b>, and supported a OneSignal-to-FCM migration that delivered operational cost savings.",
        "On iOS, he completed bilingual feature validation within <b>three months</b>, developed a Figma-based Design System testing approach, and investigated a Wormholy integration issue through the third-party GitHub repository."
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
      "role": "The Next Chapter",
      "d": [
        "This building represents <b>Affan’s next chapter</b>. He is <b>open to new opportunities</b>.",
        "With experience in QA leadership, product and project delivery, backed by an MBA, Affan wants to help teams build reliable digital products. Take a look at his CV and achievements."
      ]
    }
  },
  "info": {
    "label": "▸ District Information Kiosk",
    "summary": "A Software Quality Assurance and product professional with <b>5+ years of experience</b> across fintech, digital banking, and product delivery. Connects business needs with Product, Engineering, and QA execution. An <b>MBA graduate</b> with a Computer Science background, focused on reliable products and disciplined delivery.",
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
    "tip5": "Psst… there are <b>5 hidden bugs</b> in this city. Can you find and report them all?",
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
      "desc": "All 5 hidden bugs reported. Spoken like a true tester!"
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
    "texture": {
      "title": "Crate texture failed to load",
      "steps": [
        "Walk to the pavement east of MEDIARūMU.",
        "Look at the crate."
      ],
      "expected": "The crate renders with its wood texture.",
      "actual": "The crate renders as a magenta-and-black checkerboard: its texture failed to load.",
      "fixed": "The crate renders with its wood texture again."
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
  },
  "minigame": {
    "title": "🐛 BUG HUNT",
    "subtitle": "Catch the bugs before they reach production!",
    "caught": "Caught",
    "lives": "Lives",
    "hint": "Tap to shoot the bugs",
    "production": "PRODUCTION",
    "bugCaught": "BUG CAUGHT",
    "continueBtn": "Continue →",
    "winTitle": "All Bugs Caught!",
    "winText": "You now know everything important about Affan at Stockbit.",
    "winBtn": "Done",
    "loseTitle": "Game Over",
    "loseText": "Some bugs slipped through. Want to retry or hear the rest directly?",
    "retryBtn": "Retry",
    "skipBtn": "Skip, just tell me"
  }
}};
