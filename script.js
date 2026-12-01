const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-nav');
const themeButton = document.querySelector('#theme-toggle');
const themeLabel = themeButton.querySelector('.theme-label');
const themeIcon = themeButton.querySelector('.theme-icon');
const languageButton = document.querySelector('#language-toggle');
const bubuGameFrame = document.querySelector('#bubu-game-frame');
const bubuStopButton = document.querySelector('#bubu-stop-button');
const searchInput = document.querySelector('#project-search');
const contactForm = document.querySelector('#contact-form');
const filterButtons = [...document.querySelectorAll('.filter-chip')];
const projectCards = [...document.querySelectorAll('.project-card')];
const projectCount = document.querySelector('#project-count');
const emptyMessage = document.querySelector('#filter-empty');
const readingGuide = document.querySelector('.reading-guide');
const readingGuideTitle = document.querySelector('#reading-guide-title');
const readingGuideCount = document.querySelector('#reading-guide-count');
const readingGuideTrack = document.querySelector('.reading-guide-track');
const readingGuideFill = document.querySelector('#reading-guide-fill');
const screenshotDialog = document.querySelector('#screenshot-dialog');
const screenshotOpenButton = document.querySelector('.screenshot-open');
const screenshotPreview = document.querySelector('#screenshot-preview');
let activeLanguage = 'id';
let activeFilter = 'all';
let activeChapter = 0;

const chapters = [
  { id: 'home', idLabel: 'Beranda', enLabel: 'Home' },
  { id: 'tentang', idLabel: 'Tentang', enLabel: 'About' },
  { id: 'keahlian', idLabel: 'Keahlian', enLabel: 'Skills' },
  { id: 'karya', idLabel: 'Karya', enLabel: 'Work' },
  { id: 'perjalanan', idLabel: 'Perjalanan', enLabel: 'Journey' },
  { id: 'sertifikat', idLabel: 'Sertifikat', enLabel: 'Certificates' },
  { id: 'kontak', idLabel: 'Kontak', enLabel: 'Contact' }
];

function updateReadingGuide() {
  const chapter = chapters[activeChapter];
  readingGuideTitle.textContent = activeLanguage === 'en' ? chapter.enLabel : chapter.idLabel;
  readingGuideCount.textContent = `${String(activeChapter + 1).padStart(2, '0')} / ${String(chapters.length).padStart(2, '0')}`;
  readingGuide.setAttribute('aria-label', activeLanguage === 'en' ? 'Page reading progress' : 'Progres halaman');

  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const percent = scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0;
  readingGuideFill.style.width = `${percent}%`;
  readingGuideTrack.setAttribute('aria-valuenow', String(Math.round(percent)));
}

function setupScrollEffects() {
  if ('IntersectionObserver' in window) {
    const chapterObserver = new IntersectionObserver((entries) => {
      const current = entries.filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (current) {
        const next = chapters.findIndex((chapter) => chapter.id === current.target.id);
        if (next >= 0 && next !== activeChapter) {
          activeChapter = next;
          updateReadingGuide();
        }
      }
    }, { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.1, 0.3, 0.6] });
    chapters.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) chapterObserver.observe(section);
    });

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      const revealTargets = document.querySelectorAll('.hero .eyebrow, .hero h1, .hero-intro, .hero-actions, .about-top h2, .profile-frame, .about-body .lead, .about-body > p:not(.lead), .skill-group, .soft-skill-card, .projects-heading h2, .projects-aside-wrap, .project-stats, .project-card, .timeline-item, .education-note, .certificate-card, .certificate-guidance, .contact-intro h2, .contact-form, .contact-direct');
      revealTargets.forEach((target, index) => {
        target.classList.add('scroll-reveal');
        target.style.transitionDelay = `${(index % 4) * 100}ms`;
        revealObserver.observe(target);
      });
    }
  }
  updateReadingGuide();
}

const english = {
  'Lewati ke isi':'Skip to content','Buka menu':'Open menu','Tutup menu':'Close menu',
  'Beranda':'Home','Tentang':'About','Keahlian':'Skills','Karya':'Work','Perjalanan':'Journey','Sertifikat':'Certificates','Kontak':'Contact',
  'PORTOFOLIO DIGITAL · PPLG':'DIGITAL PORTFOLIO · PPLG','SISWA PPLG · PORTOFOLIO 2026':'PPLG STUDENT · PORTFOLIO 2026',
  'Belajar.':'Learn.','Mencoba.':'Try.','Menjadi.':'Become.','Saya belajar':'I learn','dengan membuat.':'by making.',
  'Merakit ide,':'I shape ideas,','satu karya':'one project','demi satu.':'at a time.',
  'Jelajahi karya':'Explore my work','Kenali saya':'Meet me','PORTOFOLIO PPLG / 2026':'PPLG PORTFOLIO / 2026','GULIR UNTUK MELIHAT':'SCROLL TO EXPLORE',
  'PORTOFOLIO · 2026':'PORTFOLIO · 2026','IDE → PROSES → HASIL':'IDEA → PROCESS → RESULT',
  '. Saya belajar membuat website dan game—mencoba, memperbaiki, lalu membagikan hasilnya di sini.':'. I learn to make websites and games—trying, improving, and sharing the results here.',
  'GAME EDUKASI · SCRATCH':'EDUCATIONAL GAME · SCRATCH',
  'Temani Bubu mengenali bentuk sambil bermain. Game terbaru bisa langsung dicoba di sini.':'Join Bubu in learning shapes through play. The latest version is ready to try here.',
  'USIA PEMAIN':'PLAYER AGE','JUMLAH BENTUK':'NUMBER OF SHAPES','1–5 tahun':'Ages 1–5','7 bentuk':'7 shapes','Cara bermain':'How to play','Seret setiap bentuk ke tempat yang sesuai.':'Drag each shape to its matching spot.',
  'COBA':'TRY','ULANGI':'AGAIN','KAFFY':'KAFFY','HTML · CSS · CURIOSITY':'HTML · CSS · CURIOSITY','BUBU / PLAY':'BUBU / PLAY','GAME 02':'GAME 02',
  'Halo, saya':'Hello, I’m','— siswa PPLG yang sedang mengenal dunia teknologi lewat ide, latihan, dan karya yang saya buat.':'— a PPLG student exploring technology through ideas, practice, and projects I create.',
  '. Saya sedang belajar membuat website dan game melalui latihan dan tugas praktik PPLG.':'. I’m learning to make websites and games through PPLG practice and school projects.',
  'LATIHAN WEB':'WEB PRACTICE','Ide kecil,':'Small ideas,','dibuat jadi karya.':'turned into projects.','01 / HALO':'01 / HELLO','Gulir untuk melihat karya':'Scroll to explore my work',
  'Lihat karya':'Explore my work','Sedikit tentang saya':'A little about me','Ilustrasi abstrak tentang proses merancang dan membuat':'An abstract illustration about designing and making',
  'IDE → COBA → ULANG':'IDEA → TRY → REPEAT','SEDANG':'ALWAYS','BERTUMBUH':'GROWING','RUANG EKSPERIMEN SAYA':'MY EXPERIMENT SPACE',
  '01 / PERKENALAN':'01 / INTRODUCTION','Gulir untuk mengenal lebih jauh':'Scroll to learn more','Lihat karya':'Explore my work','Sedikit tentang saya':'A little about me',
  'BUKAN SOAL TERLIHAT SEMPURNA':'IT’S NOT ABOUT LOOKING PERFECT','INI TENTANG TERUS BERPROSES':'IT’S ABOUT KEEPING AT IT','SESUAI KEMAMPUAN NYATA':'GROUNDED IN REAL SKILLS',
  '02 / TENTANG SAYA':'02 / ABOUT ME','Mulai dari':'It starts with','rasa ingin tahu.':'curiosity.','Tempat foto profil Kaffy':'Kaffy profile photo placeholder',
  'KAFFY / 01':'KAFFY / 01','GANTI DENGAN':'REPLACE WITH','FOTO PROFILMU':'YOUR PHOTO','DI BALIK KAFFY':'BEHIND KAFFY','01 — PPLG':'01 — PPLG',
  'Saya tertarik pada cara teknologi dibuat — dari baris kode pertama sampai sesuatu yang bisa dicoba orang lain.':'I’m curious about how technology is made — from the first line of code to something other people can try.',
  'Saat ini saya belajar di program keahlian':'I’m currently studying in the','Pengembangan Perangkat Lunak dan Gim (PPLG)':'Software and Game Development (PPLG) program',
  '. Portofolio ini menjadi tempat untuk menyimpan karya, menjelaskan prosesnya, dan melihat perkembangan saya dari waktu ke waktu.':'. This portfolio is a place to share my work, explain how I made it, and see how I grow over time.',
  'NAMA':'NAME','PROGRAM':'PROGRAM','MINAT':'INTERESTS','TUJUAN':'GOAL','Programming dan Software Development':'Programming and software development','Terus belajar lewat praktik':'Keep learning by making',
  'Foto belum ditambahkan. Kirim foto yang ingin dipakai, lalu slot ini bisa diganti dengan fotomu.':'No photo added yet. Choose a photo to replace this placeholder.',
  '03 / KEAHLIAN':'03 / SKILLS','Fondasi yang':'Foundations I’m','sedang saya asah.':'building.',
  'Keahlian berkembang lewat latihan. Berikut kemampuan dan tools yang sedang saya gunakan dalam belajar PPLG.':'Skills grow with practice. Here are the abilities and tools I use while studying PPLG.',
  'Keahlian teknis':'Technical skills','Tools dan bahasa':'Tools and languages','Keahlian nonteknis':'Soft skills',
  'Basic Programming':'Basic programming','Web Development':'Web development','Game Development':'Game development','Problem Solving':'Problem solving',
  'Dasar':'Beginner','Sedang dipelajari':'Currently learning','Baik':'Good','Visual Studio Code':'Visual Studio Code','Fedora Linux':'Fedora Linux','Windows 11':'Windows 11',
  'Creativity':'Creativity','Mengembangkan ide untuk proyek website dan game sederhana.':'Developing ideas for simple website and game projects.',
  'Adaptability':'Adaptability','Mempelajari dan mencoba software serta teknologi baru, seperti Fedora Linux.':'Learning and trying new software and technology, such as Fedora Linux.',
  'Independent Learning':'Independent learning','Belajar coding dan mengeksplorasi fitur komputer secara mandiri.':'Learning to code and exploring computer features independently.',
  'Responsibility':'Responsibility','Berusaha menyelesaikan tugas dan proyek sekolah dengan sungguh-sungguh.':'Working carefully to complete school assignments and projects.',
  'Perseverance':'Perseverance','Tetap mencoba memahami materi dan memperbaiki kesalahan ketika mengalami kesulitan.':'Keeping at it, understanding the material, and fixing mistakes when things get difficult.',
  'Tingkat kemampuan ditulis sesuai kondisimu saat ini, tanpa persentase yang dibuat-buat.':'Skill levels reflect where I am today, without made-up percentages.',
  '04 / PILIHAN KARYA':'04 / SELECTED WORK','Belajar paling terasa':'Learning feels real','saat membuat sesuatu.':'when I make something.',
  'Karya sekolah dan latihan yang membentuk cara saya berpikir.':'School projects and practice that shape how I think.','CARI KARYA':'SEARCH PROJECTS','Nama atau teknologi…':'Name or technology…',
  'Semua':'All','Web':'Web','Game':'Game','Tidak ada karya yang cocok. Coba kata kunci atau kategori lain.':'No matching work. Try another keyword or category.',
  'PROYEK SEKOLAH':'SCHOOL PROJECT','Website Agensi Game':'Game Agency Website','Landing page BrightPlay dengan daftar game, kalkulator harga, dan pengaturan tema.':'BrightPlay landing page with a game list, price calculator, and theme setting.',
  'Lihat detail proyek':'View project details','Apa yang ingin dibuat atau disampaikan?':'What did you want to build or communicate?','Isi sesuai yang benar-benar digunakan':'List only what you actually used',
  'Peran & fitur':'Role & features','Bagian yang kamu kerjakan dan fitur utama':'Your contribution and key features','Tantangan, solusi, hasil':'Challenges, solutions, results','Ceritakan prosesnya':'Describe your process','Pembelajaran':'What I learned','Apa yang kamu pelajari?':'What did you learn?',
  'Tautan repository belum diisi':'Repository link not added yet','Lihat repository proyek':'View project repository','GAME EDUKASI':'EDUCATIONAL GAME','Bubu — Cocokkan Bentuk':'Bubu — Match the Shapes',
  'KARYA':'PROJECTS','Ringkasan karya':'Project summary',
  'Game mencocokkan bentuk yang dibuat di Scratch. Tambahkan cara bermain, aturan, dan bagian yang kamu buat sendiri.':'A shape-matching game made in Scratch. Add how to play, the rules, and what you built.',
  'Siapa yang memainkan dan apa tujuannya?':'Who is it for, and what is its goal?','Jelaskan kontribusimu dan cara bermain':'Describe your contribution and how to play','Tautan proyek belum diisi':'Project link not added yet',
  'Yang perlu disiapkan':'What to include','Nama, gambar hasil, tujuan, teknologi, peranmu, fitur utama, tantangan, solusi, dan tautan jika tersedia.':'Name, screenshot, goal, technology, your role, key features, challenges, solutions, and a link if available.',
  'Ilustrasi untuk game Bubu masih sementara. Ganti dengan screenshot game asli sebelum dikumpulkan.':'The Bubu game illustration is temporary. Replace it with a real game screenshot before submission.',
  '05 / PERJALANAN':'05 / JOURNEY','Proses juga':'The process','punya cerita.':'has a story.','Isi hanya pengalaman yang benar-benar pernah kamu jalani.':'Include only experiences you have actually had.','Kegiatan dan proyek yang membentuk pengalaman belajar saya di PPLG.':'Activities and projects that have shaped my PPLG learning journey.',
  'JULI 2026 – SEKARANG':'JULY 2026 – PRESENT','Pembelajaran dan Praktik PPLG':'PPLG Learning and Practice',
  'Mempelajari dasar-dasar pemrograman, pengembangan website, pembuatan game, serta penggunaan berbagai perangkat lunak. Mengembangkan kemampuan melalui latihan dan tugas praktik di sekolah.':'Learning programming basics, website development, game creation, and different software. Building skills through practice and school assignments.',
  'Pembuatan Proyek Website dan Game':'Website and Game Projects','Mengerjakan proyek Website Agensi Game menggunakan HTML, CSS, dan JavaScript serta membuat game sederhana Bubu — Cocokkan Bentuk menggunakan Scratch. Mendapat pengalaman dalam proses perancangan, pembuatan, dan pengembangan proyek digital.':'Building the Game Agency Website with HTML, CSS, and JavaScript, and making Bubu — Match the Shapes in Scratch. Gaining experience designing, making, and developing digital projects.',
  'PENDIDIKAN':'EDUCATION','[Nama sekolah]':'[School name]','Program keahlian Pengembangan Perangkat Lunak dan Gim (PPLG) · [Tahun masuk–sekarang]':'Software and Game Development (PPLG) program · [Start year–present]','Program keahlian Pengembangan Perangkat Lunak dan Gim (PPLG) · 2026–sekarang':'Software and Game Development (PPLG) program · 2026–present',
  '06 / SERTIFIKAT & PENGHARGAAN':'06 / CERTIFICATES & AWARDS','Jejak belajar':'Learning','yang tersimpan.':'documented.','Tempat untuk menampilkan pelatihan, kursus, sertifikat, atau penghargaan yang relevan. Pastikan dokumen aman dibagikan.':'A place to show relevant training, courses, certificates, or awards. Make sure documents are safe to share.',
  'Pencapaian':'Achievements','menyusul nanti.':'to come.','Saat ini belum ada sertifikat atau penghargaan yang ditampilkan. Ruang ini tetap disiapkan untuk pencapaian berikutnya.':'There are no certificates or awards to show yet. This space is ready for future achievements.',
  'Saat ini belum ada sertifikat atau penghargaan yang ditampilkan. Bagian ini menjadi ruang untuk pencapaian berikutnya.':'There are no certificates or awards to show yet. This section is reserved for future achievements.',
  'PENCAPAIAN BERIKUTNYA':'NEXT ACHIEVEMENT','Ruang sertifikat Kaffy':'Kaffy certificate space','Belajar lewat praktik':'Learning through practice',
  'Proyek sekolah dan latihan turut menjadi bagian dari perkembangan belajar yang tercatat di portofolio ini.':'School projects and practice are part of the learning journey shown in this portfolio.','Sertifikat dan penghargaan akan tampil di sini saat tersedia.':'Certificates and awards will appear here when available.',
  'BELUM ADA':'NONE YET','SERTIFIKAT':'CERTIFICATE','RUANG DISIAPKAN':'SPACE RESERVED','Ruang sertifikat Kaffy':'Kaffy certificate space','Belum ada sertifikat atau penghargaan untuk ditampilkan.':'No certificates or awards to show yet.','Bagian ini bisa diperbarui nanti':'This section can be updated later',
  'Isi saat sudah ada':'Add one when available','Tambahkan nama sertifikat, penyelenggara, dan tahun. Kamu bisa menampilkan gambar atau tautan sertifikat.':'Add the certificate name, issuer, and year. You can show an image or link to the certificate.',
  'Pilih dokumen yang aman untuk dibagikan.':'Choose a document that is safe to share.',
  'TAMBAHKAN':'ADD','SERTIFIKAT':'CERTIFICATE','GAMBAR / PDF':'IMAGE / PDF','SLOT SIAP DIISI':'READY TO FILL','[Nama sertifikat atau pelatihan]':'[Certificate or training name]','[Penyelenggara]':'[Organizer]','[Tahun]':'[Year]','[Penyelenggara] · [Tahun]':'[Organizer] · [Year]',
  'Tambahkan gambar atau tautan setelah tersedia':'Add an image or link when available','Belum punya sertifikat?':'No certificates yet?','Bagian ini boleh tetap kosong sampai ada sertifikat atau penghargaan yang ingin kamu tampilkan. Jangan mencantumkan data pribadi yang tidak perlu.':'You can leave this section empty until you have a certificate or award to show. Avoid including unnecessary personal information.',
  'Jika punya lebih dari satu, duplikasikan kartu dan isi detail masing-masing.':'If you have more than one, duplicate the card and add each one.',
  '07 / KONTAK':'07 / CONTACT','Punya ide?':'Have an idea?','Sapa saya.':'Say hello.','Terbuka untuk berbagi karya, belajar bareng, dan ngobrol soal teknologi.':'Open to sharing projects, learning together, and talking about technology.',
  'Temukan saya di GitHub':'Find me on GitHub','Lihat GitHub':'Visit GitHub','Email:':'Email:','[isi jika ingin ditampilkan]':'[add if you want to share it]','Belajar sambil membuat, satu karya pada satu waktu.':'Learning by making, one project at a time.','Kembali ke atas':'Back to top',
  'KIRIM PESAN SINGKAT':'SEND A QUICK MESSAGE','Namamu':'Your name','(opsional)':'(optional)','Topik':'Subject','Pesan':'Message',
  'Lanjutkan ke Gmail':'Continue to Gmail','Pesan akan dibuka sebagai draf Gmail agar bisa kamu periksa sebelum dikirim.':'Your message opens as a Gmail draft so you can review it before sending.',
  'Buka draf Gmail':'Open Gmail draft','Pesan akan disiapkan sebagai draf Gmail. Silakan periksa kembali sebelum mengirim.':'Your message will be prepared as a Gmail draft. Please review it before sending.',
  'Untuk pertanyaan atau diskusi lebih lanjut:':'For inquiries or further discussion:','Hubungi melalui Gmail':'Contact me through Gmail','Ruang sertifikat Saya':'My certificate space',
  'Alamat email:':'Email address:','Kaffy · Hak cipta dilindungi':'Kaffy · All rights reserved',
  'GULIR / INDEKS':'SCROLL / INDEX','WEB / 03 · PREVIEW':'WEB / 03 · PREVIEW','Cuplikan tampilan portofolio digital.':'Preview of the digital portfolio.',
  'REPOSITORY PORTOFOLIO':'PORTFOLIO REPOSITORY','Repository portofolio Kaffy belum dipublikasikan.':'The Kaffy portfolio repository is not published yet.','BELUM TERSEDIA':'NOT AVAILABLE YET',
  'Tutup pratinjau':'Close preview','ESC / KEMBALI KE HALAMAN':'ESC / RETURN TO PAGE','Kembali ke website':'Back to portfolio',
  'PROYEK PERSONAL':'PERSONAL PROJECT','Portofolio Digital Kaffy':'Kaffy Digital Portfolio','Website satu halaman untuk memperkenalkan diri, menampilkan kemampuan dan karya, serta mendokumentasikan perjalanan belajar PPLG.':'A one-page website introducing me, showing my skills and projects, and documenting my PPLG learning journey.',
  'Latar belakang & tujuan':'Background & goal','Dibuat sebagai portofolio digital untuk tugas PPLG dan untuk menampilkan profil, keterampilan, karya, serta proses belajar.':'Created as a digital portfolio for a PPLG assignment to present my profile, skills, projects, and learning process.',
  'Kontribusi':'Contribution','Menentukan kebutuhan dan isi, menyediakan aset, memberi masukan, lalu meninjau hasil. Implementasi kode dilakukan dengan bantuan AI.':'I defined the needs and content, provided assets and feedback, and reviewed the result. AI assisted with implementing the code.',
  'Fitur':'Features','Desain responsif, mode terang/gelap, pilihan Bahasa Indonesia/English, pencarian dan filter, ringkasan jumlah proyek, progres scroll, animasi reveal, game Bubu, pratinjau screenshot, formulir Gmail, dan bagian sertifikat.':'Responsive design, light/dark mode, Indonesian/English switch, project search and filters, project totals, scroll progress, reveal animation, Bubu game, screenshot preview, Gmail form, and certificates section.',
  'Tantangan & solusi':'Challenge & solution','Menjaga agar banyak informasi tetap mudah dibaca. Solusinya dengan navigasi per bagian dan tata letak responsif.':'Keeping the information easy to scan. I addressed this with section navigation and a responsive layout.',
  'Hasil & pembelajaran':'Result & learning','Portofolio satu halaman yang menggabungkan profil, keahlian, proyek, pengalaman, dan sertifikat. Saya belajar menyusun isi serta meninjau tampilan dan fitur situs dengan bantuan AI.':'A one-page portfolio bringing together a profile, skills, projects, experience, and certificates. I learned to organize content and review a website’s layout and features with AI assistance.',
  'Lihat screenshot':'View screenshot','Ilustrasi untuk game Bubu masih sementara. Ganti dengan screenshot game asli sebelum dikumpulkan.':'The Bubu game illustration is temporary. Replace it with a real game screenshot before submission.',
  'Game dimuat saat tombol ditekan agar halaman tetap ringan.':'The game loads only after you press the button, keeping the page lightweight.',
  'Mainkan Bubu — Cocokkan Bentuk':'Play Bubu — Match the Shapes','Game tersedia di atas':'Game playable above'
};

const textRecords = [];
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (walker.nextNode()) {
  const node = walker.currentNode;
  if (node.nodeValue.trim()) textRecords.push({node, original: node.nodeValue});
}

function preserveSpace(original, replacement) {
  const leading = original.match(/^\s*/)?.[0] ?? '';
  const trailing = original.match(/\s*$/)?.[0] ?? '';
  return `${leading}${replacement}${trailing}`;
}

function refreshMenuLabel() {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  const idLabel = isOpen ? 'Tutup menu' : 'Buka menu';
  menuButton.setAttribute('aria-label', activeLanguage === 'en' ? (isOpen ? 'Close menu' : 'Open menu') : idLabel);
}

function setTheme(theme) {
  const isDark = theme === 'dark';
  document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
  document.querySelector('meta[name="theme-color"]').content = isDark ? '#202521' : '#f2f0e6';
  themeButton.setAttribute('aria-pressed', String(isDark));
  themeButton.setAttribute('aria-label', activeLanguage === 'en'
    ? (isDark ? 'Switch to light mode' : 'Switch to dark mode')
    : (isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'));
  themeLabel.textContent = activeLanguage === 'en'
    ? (isDark ? 'Light mode' : 'Dark mode')
    : (isDark ? 'Mode terang' : 'Mode gelap');
  themeIcon.textContent = isDark ? '☀' : '☾';
}

function updateProjects() {
  const query = searchInput.value.trim().toLocaleLowerCase(activeLanguage === 'en' ? 'en' : 'id');
  let visibleCount = 0;
  projectCards.forEach((card) => {
    const matchesCategory = activeFilter === 'all' || card.dataset.category === activeFilter;
    const searchableText = `${card.dataset.search} ${card.textContent}`.toLocaleLowerCase(activeLanguage === 'en' ? 'en' : 'id');
    const isVisible = matchesCategory && (!query || searchableText.includes(query));
    card.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  });

  emptyMessage.hidden = visibleCount !== 0;
  if (activeLanguage === 'en') {
    projectCount.textContent = query || activeFilter !== 'all'
      ? `${visibleCount} matching project${visibleCount === 1 ? '' : 's'}`
      : `Showing ${visibleCount} listed projects`;
  } else {
    projectCount.textContent = query || activeFilter !== 'all'
      ? `${visibleCount} karya cocok`
      : `Menampilkan ${visibleCount} karya yang sudah diisi`;
  }
}

function updateProjectStats() {
  const webCount = projectCards.filter((card) => card.dataset.category === 'web').length;
  const gameCount = projectCards.filter((card) => card.dataset.category === 'game').length;
  document.querySelector('#total-project-count').textContent = String(projectCards.length).padStart(2, '0');
  document.querySelector('#web-project-count').textContent = String(webCount).padStart(2, '0');
  document.querySelector('#game-project-count').textContent = String(gameCount).padStart(2, '0');
}

function setLanguage(language) {
  activeLanguage = language;
  for (const {node, original} of textRecords) {
    const key = original.trim();
    const replacement = language === 'en' ? english[key] : key;
    if (replacement) node.nodeValue = preserveSpace(original, replacement);
    else if (language === 'id') node.nodeValue = original;
  }

  document.documentElement.lang = language;
  document.title = language === 'en' ? 'Kaffy — Digital Portfolio' : 'Kaffy — Portofolio Digital';
  document.querySelector('meta[name="description"]').content = language === 'en'
    ? 'Kaffy digital portfolio — a learning journey and projects in PPLG.'
    : 'Portofolio digital Kaffy — perjalanan belajar dan karya di bidang PPLG.';
  document.querySelector('.wordmark').setAttribute('aria-label', language === 'en' ? 'Kaffy, back to home' : 'Kaffy, kembali ke beranda');
  document.querySelector('#site-nav').setAttribute('aria-label', language === 'en' ? 'Main navigation' : 'Navigasi utama');
  document.querySelector('.hero-art').setAttribute('aria-label', language === 'en' ? 'Illustration about the process of making websites and games' : 'Komposisi ilustrasi tentang proses membuat website dan game');
  document.querySelector('.profile-photo').alt = language === 'en' ? 'Portrait of Khalid' : 'Foto profil Khalid';
  document.querySelector('.project-screenshot').alt = language === 'en' ? 'Screenshot of the Game Agency website' : 'Screenshot Website Agensi Game';
  document.querySelector('.portfolio-screenshot').alt = language === 'en' ? 'Screenshot of the Kaffy digital portfolio' : 'Screenshot portofolio digital Kaffy';
  screenshotPreview.alt = language === 'en' ? 'Screenshot of the Kaffy digital portfolio' : 'Screenshot portofolio digital Kaffy';
  document.querySelector('.screenshot-close').setAttribute('aria-label', language === 'en' ? 'Close preview' : 'Tutup pratinjau');
  readingGuideTrack.setAttribute('aria-label', language === 'en' ? 'Page scroll progress' : 'Progres gulir halaman');
  bubuGameFrame.title = language === 'en' ? 'Bubu — Match the Shapes game' : 'Game Bubu — Cocokkan Bentuk';
  bubuStopButton.textContent = language === 'en' ? 'Restart' : 'Berhenti';
  bubuStopButton.setAttribute('aria-label', language === 'en' ? 'Stop and restart the Bubu game' : 'Berhentikan dan ulangi game Bubu');
  document.querySelector('.project-tools').setAttribute('aria-label', language === 'en' ? 'Search and filter projects' : 'Cari dan saring karya');
  document.querySelector('.project-filters').setAttribute('aria-label', language === 'en' ? 'Filter projects by category' : 'Saring karya berdasarkan kategori');
  document.querySelector('.project-stats').setAttribute('aria-label', language === 'en' ? 'Project summary' : 'Ringkasan karya');
  searchInput.placeholder = language === 'en' ? 'Name or technology…' : 'Nama atau teknologi…';
  document.querySelector('#sender-name').placeholder = language === 'en' ? 'Name' : 'Nama';
  document.querySelector('#message-subject').placeholder = language === 'en' ? 'Example: Discussion about a project' : 'Contoh: Diskusi mengenai proyek';
  document.querySelector('#message-body').placeholder = language === 'en' ? 'Write your message here…' : 'Tulis pesanmu di sini…';
  languageButton.dataset.current = language;
  languageButton.querySelector('.lang-option-id').classList.toggle('is-active', language === 'id');
  languageButton.querySelector('.lang-option-en').classList.toggle('is-active', language === 'en');
  languageButton.setAttribute('aria-label', language === 'en' ? 'Switch to Bahasa Indonesia' : 'Switch to English');
  languageButton.setAttribute('aria-pressed', String(language === 'en'));
  refreshMenuLabel();
  setTheme(document.documentElement.dataset.theme);
  updateProjects();
  updateReadingGuide();
}

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  navigation.classList.toggle('is-open', !isOpen);
  refreshMenuLabel();
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
    refreshMenuLabel();
  });
});

languageButton.addEventListener('click', () => {
  const nextLanguage = activeLanguage === 'id' ? 'en' : 'id';
  setLanguage(nextLanguage);
  try { localStorage.setItem('kaffy-language', nextLanguage); } catch { /* Keep the selected language for this page view. */ }
  menuButton.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('is-open');
  refreshMenuLabel();
});

themeButton.addEventListener('click', () => {
  const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(nextTheme);
  try { localStorage.setItem('kaffy-theme', nextTheme); } catch { /* Theme remains active for this page view. */ }
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle('is-active', isActive);
      item.setAttribute('aria-pressed', String(isActive));
    });
    updateProjects();
  });
});

searchInput.addEventListener('input', updateProjects);
contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const values = new FormData(contactForm);
  const sender = String(values.get('name') ?? '').trim();
  const subject = String(values.get('subject') ?? '').trim();
  const message = String(values.get('message') ?? '').trim();
  const body = sender ? `${message}\n\n— ${sender}` : message;
  const compose = new URL('https://mail.google.com/mail/');
  compose.searchParams.set('view', 'cm');
  compose.searchParams.set('fs', '1');
  compose.searchParams.set('to', 'khalid25mei@gmail.com');
  compose.searchParams.set('su', subject);
  compose.searchParams.set('body', body);
  window.open(compose.toString(), '_blank', 'noopener,noreferrer');
});

screenshotOpenButton.addEventListener('click', () => screenshotDialog.showModal());
bubuStopButton.addEventListener('click', () => {
  const gameUrl = new URL(bubuGameFrame.getAttribute('src'), document.baseURI);
  bubuGameFrame.src = gameUrl.href;
});
document.querySelector('.screenshot-close').addEventListener('click', () => screenshotDialog.close());
document.querySelector('.screenshot-return').addEventListener('click', () => screenshotDialog.close());
screenshotDialog.addEventListener('click', (event) => {
  if (event.target === screenshotDialog) screenshotDialog.close();
});

let guideFrame = 0;
window.addEventListener('scroll', () => {
  if (!guideFrame) {
    guideFrame = window.requestAnimationFrame(() => {
      updateReadingGuide();
      guideFrame = 0;
    });
  }
}, { passive: true });
window.addEventListener('resize', updateReadingGuide, { passive: true });
document.querySelector('#year').textContent = new Date().getFullYear();
updateProjectStats();
setTheme('light');
setLanguage('id');
setupScrollEffects();

try {
  if (localStorage.getItem('kaffy-theme') === 'dark') setTheme('dark');
  const savedLanguage = localStorage.getItem('kaffy-language');
  if (savedLanguage === 'en') setLanguage('en');
} catch {
  // The portfolio works without browser storage.
}
