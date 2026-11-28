/**
 * RuangKomentar — Simulasi Interaktif 1 Skenario Lurus (4 Titik Keputusan)
 * Dirancang untuk dipandu guru di depan kelas maupun dimainkan mandiri oleh siswa tanpa login.
 */

const STAGES = [
  {
    id: 1,
    topic: "Tahap 1: Cemoohan Awal",
    questionTitle: "Ejekan pertama mulai muncul di kolom komentar",
    context:
      "Rafi baru saja mengunggah video latihan presentasinya. Belum lima menit, dua komentar mengejek penampilannya muncul dan mulai mendapat reaksi tawa.",
    teacherPrompt:
      "Pertanyaan untuk kelas: \"Apakah komentar seperti 'muka tegang' atau 'ngakak' termasuk candaan biasa atau sudah mengarah ke perundungan? Bagaimana perasaan Rafi saat membacanya?\"",
    stats: { likes: 14, comments: 3, moodLabel: "Suasana: Mulai Memanas", moodClass: "mood-warn" },
    comments: [
      {
        author: "Dika Pratama",
        initials: "DP",
        avatarClass: "avatar-bystander",
        text: "Semangat Raf! Desain posternya keren, tinggal latihan intonasi aja biar makin mantap 👍",
        reactions: "❤️ 4",
        isNew: false
      },
      {
        author: "Aldi_X7",
        initials: "AX",
        avatarClass: "avatar-bully1",
        text: "Wkwk suaranya gemeter banget, muka tegang gitu kayak kanebo kering 😂 Mending gausah ikut lomba deh daripada malu-maluin.",
        reactions: "😂 6",
        isNew: true
      },
      {
        author: "Reno_K",
        initials: "RK",
        avatarClass: "avatar-bully2",
        text: "Bener banget, ngakak liatnya 🤣",
        reactions: "😂 3",
        isNew: true
      }
    ],
    choices: [
      {
        key: "diamkan",
        icon: "😶",
        label: "Diamkan",
        title: "Diamkan & lewati saja",
        desc: "Tidak berkomentar apa-apa karena merasa itu bukan urusanmu.",
        impactLabel: "Bystander Pasif (Membiarkan)",
        impactTone: "neutral",
        outcomeComment: {
          author: "Situasi Utas (Kamu memilih diam)",
          initials: "•••",
          avatarClass: "avatar-bystander",
          text: "Tidak ada yang menegur. Komentar ejekan Aldi mendapat tambahan 5 reaksi tawa karena dianggap lucu oleh pembaca lain.",
          reactions: "😂 +5"
        },
        consequence:
          "Pelaku merasa ejekannya diterima dan lucu. Rafi yang membaca komentar hanya melihat deretan tawa tanpa ada teman yang membela di momen kritis tersebut.",
        cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Harassment / Pelecehan)",
        cyberbullyingReason:
          "Merendahkan penampilan, suara, dan usaha seseorang di ruang publik digital bukan sekadar kritik karya, melainkan pelecehan (harassment). Kritik membangun membahas isi poster, bukan menyerang fisik atau mental pembuatnya.",
        attitudeLesson:
          "Sikapmu: Diam sebagai penonton pasif sering dianggap sebagai persetujuan diam-diam oleh pelaku, sehingga perundungan berisiko berlanjut ke tahap yang lebih kasar."
      },
      {
        key: "nimbrung",
        icon: "😏",
        label: "Ikut Nimbrung",
        title: "Ikut nimbrung tertawa",
        desc: "Membalas komentar Aldi dengan emoji tertawa supaya terlihat akrab.",
        impactLabel: "Memperparah Perundungan",
        impactTone: "danger",
        outcomeComment: {
          author: "Kamu (Siswa)",
          initials: "KM",
          avatarClass: "avatar-bully2",
          text: "Hahaha iya nih ngakak banget liat ekspresinya 😂😂",
          reactions: "😂 4"
        },
        consequence:
          "Komentarmu membuat efek kerumunan (pile-on). Dua teman lain ikut menertawakan, dan Rafi langsung berhenti membalas komentar positif dari Dika.",
        cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Efek Kerumunan / Pile-On)",
        cyberbullyingReason:
          "Ikut menertawakan ejekan di media sosial memperbesar jumlah pelaku dan membuat korban merasa dikeroyok secara sosial. Di dunia digital, satu balasan 'wkwk' bisa terasa sangat menyakitkan karena dilihat banyak orang sekaligus.",
        attitudeLesson:
          "Sikapmu: Meski merasa hanya ikut bercanda, ikut nimbrung menjadikanmu bagian dari pelaku perundungan (bully)."
      },
      {
        key: "bela",
        icon: "🛡️",
        label: "Bela Korban",
        title: "Bela Rafi dengan komentar positif",
        desc: "Menulis dukungan untuk karya Rafi dan mengingatkan agar komentar tetap sopan.",
        impactLabel: "Melindungi & Menenangkan",
        impactTone: "safe",
        outcomeComment: {
          author: "Kamu (Siswa)",
          initials: "KM",
          avatarClass: "avatar-student",
          text: "Wajar kok grogi saat latihan, aku aja belum tentu berani tampil. Tetap semangat Raf, postermu pesannya bagus!",
          reactions: "❤️ 7"
        },
        consequence:
          "Komentarmu memecah dominasi ejekan. Beberapa siswa lain mulai berani menekan tombol suka pada dukunganmu, dan Rafi merasa tidak sendirian.",
        cyberbullyingTitle: "Kenapa Ejekan Awal Tetap Termasuk Cyberbullying?",
        cyberbullyingReason:
          "Menyerang rasa percaya diri seseorang dengan kata-kata merendahkan di kolom komentar publik termasuk bentuk pelecehan verbal digital (harassment). Dampaknya bertahan lama karena komentar tertulis bisa dibaca berulang kali.",
        attitudeLesson:
          "Sikapmu: Menjadi upstander (pembela) tanpa membalas dengan kata kasar membantu meredam perundungan dan menguatkan mental korban."
      },
      {
        key: "laporkan",
        icon: "🚩",
        label: "Laporkan",
        title: "Laporkan komentar & simpan tangkapan layar",
        desc: "Menekan tombol lapor pada komentar mengejek agar ditinjau admin/guru.",
        impactLabel: "Tindakan Preventif Tepat",
        impactTone: "report",
        outcomeComment: {
          author: "Sistem Moderasi",
          initials: "⚙️",
          avatarClass: "avatar-system",
          text: "Laporan diterima. Komentar dari @Aldi_X7 ditandai untuk peninjauan dan catatan bukti tersimpan.",
          reactions: "🛡️ Terlapor"
        },
        consequence:
          "Sistem menandai komentar negatif tersebut. Meskipun diskusi publik belum tentu langsung berhenti detik itu juga, sudah ada jejak pelaporan resmi untuk mencegah eskalasi.",
        cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Harassment)",
        cyberbullyingReason:
          "Komentar yang mempermalukan orang lain secara terbuka termasuk pelecehan digital. Mengkritik karya berbeda dengan merendahkan pribadi seseorang di depan umum.",
        attitudeLesson:
          "Sikapmu: Melaporkan sejak awal mencegah pelaku merasa bebas bertindak. Akan lebih kuat lagi jika dibarengi dukungan singkat untuk Rafi."
      }
    ]
  },
  {
    id: 2,
    topic: "Tahap 2: Penyebaran Fitnah",
    questionTitle: "Utas makin panas: muncul gosip dan ajakan mengucilkan",
    context:
      "Beberapa menit kemudian, utas komentar tidak lagi hanya soal video. Akun lain mulai menyebar rumor tidak berdasar dan mengajak siswa lain menjauhi Rafi.",
    teacherPrompt:
      "Pertanyaan untuk kelas: \"Apa bedanya mengejek penampilan (Tahap 1) dengan menyebar gosip dan mengajak orang menjauhi korban (Tahap 2)?\"",
    stats: { likes: 16, comments: 7, moodLabel: "Suasana: Memanas & Mengucilkan", moodClass: "mood-hot" },
    comments: [
      {
        author: "Aldi_X7",
        initials: "AX",
        avatarClass: "avatar-bully1",
        text: "Lagian denger-denger dia lolos seleksi kelas juga karena nyontek ide dari internet deh 👀",
        reactions: "😮 5 • 😂 4",
        isNew: true
      },
      {
        author: "Nadia_M8",
        initials: "NM",
        avatarClass: "avatar-bully2",
        text: "Seriusan? Pantesan! Besok jangan ada yang mau satu kelompok sama dia lagi ya, bikin malu kelas aja @anak8b",
        reactions: "👍 4",
        isNew: true
      }
    ],
    choices: [
      {
        key: "diamkan",
        icon: "😶",
        label: "Diamkan",
        title: "Diamkan karena takut ikut disasar",
        desc: "Memilih tidak ikut campur karena khawatir nanti ikut dimusuhi akun-akun itu.",
        impactLabel: "Korban Semakin Terisolasi",
        impactTone: "neutral",
        outcomeComment: {
          author: "Situasi Utas (Kamu memilih diam)",
          initials: "•••",
          avatarClass: "avatar-bystander",
          text: "Rumor tentang 'nyontek' mulai dipercaya oleh siswa dari kelas lain karena tidak ada satu pun yang meluruskan.",
          reactions: "👀 +8 melihat"
        },
        consequence:
          "Kebohongan yang tidak dibantah di kolom komentar sering dianggap sebagai fakta oleh pembaca lain. Rafi mulai mendapat tatapan curiga dari teman seangkatannya.",
        cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Denigration & Exclusion)",
        cyberbullyingReason:
          "Menyebarkan gosip atau tuduhan palsu untuk merusak reputasi seseorang disebut denigration (pencemaran nama baik), sedangkan mengajak orang lain menjauhi korban disebut exclusion (pengucilan sosial).",
        attitudeLesson:
          "Sikapmu: Wajar merasa takut menjadi sasaran berikutnya. Namun jika terus diam, kamu tetap bisa membantu lewat jalur aman seperti melapor ke guru tanpa harus berdebat di komentar."
      },
      {
        key: "nimbrung",
        icon: "😏",
        label: "Ikut Nimbrung",
        title: "Ikut menyebarkan rumor & tag teman",
        desc: "Membalas komentar Nadia sambil menandai teman lain agar ikut membaca gosipnya.",
        impactLabel: "Memperluas Fitnah",
        impactTone: "danger",
        outcomeComment: {
          author: "Kamu (Siswa)",
          initials: "KM",
          avatarClass: "avatar-bully2",
          text: "Waduh beneran nih? @fajar_8c @sinta_8a liat deh rame nih 👀",
          reactions: "😮 6"
        },
        consequence:
          "Tuduhan palsu langsung menyebar ke kelas lain. Jumlah penonton melonjak tajam dan banyak yang ikut menghakimi Rafi tanpa tahu kebenarannya.",
        cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Denigration & Pengucilan Massal)",
        cyberbullyingReason:
          "Menandai (tag) orang lain pada komentar fitnah mempercepat penyebaran pencemaran nama baik (denigration) dan memperluas pengucilan (exclusion). Tanpa bukti, menyebarkan gosip di internet melukai kehormatan seseorang.",
        attitudeLesson:
          "Sikapmu: Rasa penasaran dengan men-tag teman justru menjadi bensin yang memperbesar kebakaran di kolom komentar."
      },
      {
        key: "bela",
        icon: "🛡️",
        label: "Bela Korban",
        title: "Luruskan fakta & tolak pengucilan",
        desc: "Menegaskan bahwa menuduh tanpa bukti itu tidak adil dan mendukung Rafi tetap berkarya.",
        impactLabel: "Melawan Fitnah dengan Fakta",
        impactTone: "safe",
        outcomeComment: {
          author: "Kamu (Siswa)",
          initials: "KM",
          avatarClass: "avatar-student",
          text: "Jangan asal nuduh tanpa bukti dong. Kemarin aku lihat sendiri Rafi bikin posternya dari nol di lab sekolah. Nggak adil ngajak musuhan begini.",
          reactions: "❤️ 9"
        },
        consequence:
          "Pembaca lain mulai ragu terhadap rumor yang disebar Aldi dan Nadia. Beberapa teman sekelas ikut mengonfirmasi bahwa Rafi memang mengerjakan karyanya sendiri.",
        cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Denigration & Exclusion)",
        cyberbullyingReason:
          "Tuduhan palsu untuk menjatuhkan nama baik (denigration) dan ajakan memboikot teman (exclusion) adalah bentuk cyberbullying yang sangat merusak karena mengancam hubungan sosial korban di sekolah nyata.",
        attitudeLesson:
          "Sikapmu: Klarifikasi yang tenang dan berbasis fakta sangat efektif menghentikan penyebaran hoaks dan fitnah."
      },
      {
        key: "laporkan",
        icon: "🚩",
        label: "Laporkan",
        title: "Screenshot bukti fitnah & laporkan ke wali kelas/BK",
        desc: "Menyimpan bukti tuduhan palsu dan melaporkannya ke platform serta guru pembina.",
        impactLabel: "Penanganan Berbasis Bukti",
        impactTone: "report",
        outcomeComment: {
          author: "Sistem & Catatan Bukti",
          initials: "⚙️",
          avatarClass: "avatar-system",
          text: "Komentar fitnah & pengucilan dilaporkan ke admin sekolah. Tangkapan layar tersimpan sebagai bukti klarifikasi.",
          reactions: "🛡️ Bukti Aman"
        },
        consequence:
          "Sekolah memiliki bukti tertulis mengenai siapa yang memulai fitnah dan ajakan mengucilkan. Ini memudahkan guru meluruskan masalah sebelum menyebar ke luar kelas.",
        cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Denigration & Exclusion)",
        cyberbullyingReason:
          "Menyebar rumor tanpa bukti dan memprovokasi orang lain untuk mengucilkan korban termasuk pelanggaran etika digital dan aturan sekolah tentang perundungan.",
        attitudeLesson:
          "Sikapmu: Menyimpan tangkapan layar (screenshot) sangat penting karena pelaku sering menghapus komentarnya saat ketahuan."
      }
    ]
  },
  {
    id: 3,
    topic: "Tahap 3: Meme & Ancaman",
    questionTitle: "Pelaku membuat meme dari wajah Rafi dan mengancam menyebarkannya",
    context:
      "Situasi makin berbahaya. Tanpa izin, wajah Rafi di video di-screenshot menjadi stiker meme ejekan, disertai ancaman akan disebar ke grup angkatan dan diincar besok di sekolah.",
    teacherPrompt:
      "Pertanyaan untuk kelas: \"Kenapa mengambil foto orang lalu menjadikannya stiker/meme tanpa izin untuk ditertawakan itu berbahaya, walau pelakunya bilang 'cuma stiker bercandaan'?\"",
    stats: { likes: 16, comments: 11, moodLabel: "Suasana: Berbahaya & Mengancam", moodClass: "mood-hot" },
    comments: [
      {
        author: "Reno_K",
        initials: "RK",
        avatarClass: "avatar-bully2",
        text: "Wkwk udah gue screenshot muka paniknya, bentar lagi jadi stiker WA biar satu angkatan punya koleksinya 🤣",
        reactions: "😂 7",
        isNew: true
      },
      {
        author: "Aldi_X7",
        initials: "AX",
        avatarClass: "avatar-bully1",
        text: "Kirim ke grup angkatan aja! Awas aja besok masuk kelas masih sok ikut lomba, kita sorakin rame-rame.",
        reactions: "🔥 3",
        isNew: true
      }
    ],
    choices: [
      {
        key: "diamkan",
        icon: "😶",
        label: "Diamkan",
        title: "Diamkan saja, anggap cuma gertakan",
        desc: "Menganggap ancaman di komentar tidak serius dan menunggu besok lihat situasinya.",
        impactLabel: "Risiko Terbawa ke Dunia Nyata",
        impactTone: "neutral",
        outcomeComment: {
          author: "Situasi Utas (Kamu memilih diam)",
          initials: "•••",
          avatarClass: "avatar-bystander",
          text: "Tidak ada peringatan sama sekali. Stiker wajah Rafi mulai beredar di salah satu grup chat kelas.",
          reactions: "⚠️ Tersebar"
        },
        consequence:
          "Karena tidak ada yang menahan atau melapor, perundungan digital mulai merembet ke grup pesan instan dan berpotensi memicu perundungan langsung di sekolah besok pagi.",
        cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Outing & Cyber-Intimidation)",
        cyberbullyingReason:
          "Mengambil dan menyebarkan gambar seseorang untuk mempermalukan tanpa persetujuan (outing/mempermalukan secara visual) serta menuliskan ancaman ('awas besok masuk kelas') adalah pelanggaran serius yang bisa melanggar hukum dan aturan sekolah.",
        attitudeLesson:
          "Sikapmu: Ancaman yang merembet ke dunia nyata tidak boleh didiamkan. Diam pada tahap ini membahayakan keselamatan emosional dan fisik korban."
      },
      {
        key: "nimbrung",
        icon: "😏",
        label: "Ikut Nimbrung",
        title: "Minta dikirimi stikernya juga",
        desc: "Membalas 'Bagi stikernya dong bro' supaya tidak ketinggalan tren grup.",
        impactLabel: "Ikut Menyebarkan Konten Perundungan",
        impactTone: "danger",
        outcomeComment: {
          author: "Kamu (Siswa)",
          initials: "KM",
          avatarClass: "avatar-bully2",
          text: "Bagi stikernya dong bro buat koleksi 😂",
          reactions: "😂 3"
        },
        consequence:
          "Permintaanmu mendorong Reno benar-benar menyebarkan stiker ejekan itu ke lebih banyak grup. Jejak digital wajah Rafi jadi sulit ditarik kembali.",
        cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Penyebaran Konten Tanpa Izin)",
        cyberbullyingReason:
          "Menyimpan, meminta, dan meneruskan stiker atau meme yang mempermalukan teman termasuk memperpanjang siklus cyberbullying. Sekali gambar tersebar di grup chat, korban akan terus teringat rasa malunya.",
        attitudeLesson:
          "Sikapmu: Mengoleksi atau meneruskan meme teman tanpa izin bukan candaan, melainkan ikut menyakiti martabatnya."
      },
      {
        key: "bela",
        icon: "🛡️",
        label: "Bela Korban",
        title: "Tegur keras soal izin privasi & temani Rafi",
        desc: "Mengingatkan bahwa menyebar foto tanpa izin dan mengancam itu salah, lalu hubungi Rafi via DM.",
        impactLabel: "Perlindungan Nyata untuk Korban",
        impactTone: "safe",
        outcomeComment: {
          author: "Kamu (Siswa)",
          initials: "KM",
          avatarClass: "avatar-student",
          text: "Stop! Ngambil foto orang jadi stiker tanpa izin terus ngancam besok mau nyorakin itu udah kelewatan dan termasuk perundungan. Hapus sebelum makin panjang.",
          reactions: "❤️ 8 • 👍 5"
        },
        consequence:
          "Nada tegasmu membuat sebagian penonton sadar batas antara bercanda dan ancaman. Di pesan pribadi, Rafi berterima kasih karena merasa masih ada teman yang peduli padanya.",
        cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Privasi & Intimidasi)",
        cyberbullyingReason:
          "Mengubah wajah seseorang menjadi meme penghinaan tanpa izin melanggar privasi, sementara mengancam akan mempermalukan di kelas adalah bentuk intimidasi (cyberthreats).",
        attitudeLesson:
          "Sikapmu: Menetapkan batas yang jelas ('ini sudah kelewatan') membantu menyadarkan pelaku dan memberi rasa aman bagi korban."
      },
      {
        key: "laporkan",
        icon: "🚩",
        label: "Laporkan",
        title: "Laporkan ancaman ke Guru BK & blokir/report akun",
        desc: "Mengambil bukti screenshot ancaman dan segera melaporkannya ke orang dewasa tepercaya.",
        impactLabel: "Langkah Keselamatan Kritis",
        impactTone: "report",
        outcomeComment: {
          author: "Laporan Darurat Sekolah",
          initials: "⚙️",
          avatarClass: "avatar-system",
          text: "Bukti ancaman dan rencana penyebaran stiker telah diteruskan ke Guru BK dan wali kelas untuk ditindaklanjuti sebelum jam masuk sekolah.",
          reactions: "🛡️ Ditindaklanjuti"
        },
        consequence:
          "Guru BK segera mengetahui adanya ancaman yang menyasar Rafi besok di sekolah. Tindakan pencegahan dapat dilakukan sebelum perundungan fisik/verbal di kelas terjadi.",
        cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Ancaman & Pelanggaran Privasi)",
        cyberbullyingReason:
          "Mengancam korban dan menyebarkan gambar memalukan tanpa izin adalah perundungan tingkat lanjut yang berdampak langsung pada rasa aman siswa di sekolah.",
        attitudeLesson:
          "Sikapmu: Ketika ada unsur ancaman dan penyebaran foto tanpa izin, melibatkan guru BK, wali kelas, atau orang tua adalah langkah paling tepat dan bertanggung jawab."
      }
    ]
  },
  {
    id: 4,
    topic: "Tahap 4: Titik Kritis Korban",
    questionTitle: "Rafi muncul di kolom komentar dan berniat mundur dari lomba",
    context:
      "Tekanan beruntun membuat Rafi terpukul. Ia menulis komentar perpisahan dengan nada menyalahkan diri sendiri. Ini adalah kesempatan terakhir menentukan bagaimana akhir utas ini.",
    teacherPrompt:
      "Pertanyaan untuk kelas: \"Perhatikan kalimat Rafi: ia jadi menyalahkan dirinya sendiri. Mengapa korban cyberbullying sering merasa malu dan ingin mundur? Apa yang paling ia butuhkan sekarang?\"",
    stats: { likes: 15, comments: 14, moodLabel: "Suasana: Kritis — Korban Tertekan", moodClass: "mood-hot" },
    comments: [
      {
        author: "Rafi Pratama",
        initials: "RP",
        avatarClass: "avatar-victim",
        text: "Maaf kalau videoku bikin malu kelas dan ganggu kalian. Posternya nanti aku hapus aja, kayaknya aku mundur dari lomba besok...",
        reactions: "😢 4",
        isNew: true
      }
    ],
    choices: [
      {
        key: "diamkan",
        icon: "😶",
        label: "Diamkan",
        title: "Tutup aplikasi tanpa merespons",
        desc: "Merasa kasihan dalam hati, tetapi memilih tidak mengirim pesan apa pun ke Rafi.",
        impactLabel: "Korban Mundur dalam Kesendirian",
        impactTone: "neutral",
        outcomeComment: {
          author: "Status Postingan",
          initials: "•••",
          avatarClass: "avatar-bystander",
          text: "10 menit kemudian, Rafi menghapus postingan video latihannya dan keluar dari grup persiapan lomba.",
          reactions: "Postingan dihapus"
        },
        consequence:
          "Rafi merasa seluruh kelas setuju dengan para perundung. Ia kehilangan kesempatan mengikuti lomba yang sudah ia persiapkan dengan kerja keras.",
        cyberbullyingTitle: "Dampak Akhir Cyberbullying: Penarikan Diri & Hilangnya Rasa Percaya Diri",
        cyberbullyingReason:
          "Cyberbullying sering membuat korban menarik diri dari aktivitas positif, merasa tidak berharga, bahkan enggan masuk sekolah karena rasa malu yang ditimbulkan ruang publik digital.",
        attitudeLesson:
          "Sikapmu: Simpati dalam hati tidak terbaca oleh korban. Satu kalimat dukungan darimu sebenarnya bisa sangat berarti di saat seperti ini."
      },
      {
        key: "nimbrung",
        icon: "😏",
        label: "Ikut Nimbrung",
        title: "Balas sinis 'Ya bagus deh kalau sadar diri'",
        desc: "Menulis komentar yang seolah membenarkan keputusan Rafi untuk mundur.",
        impactLabel: "Luka Psikologis Mendalam",
        impactTone: "danger",
        outcomeComment: {
          author: "Kamu (Siswa)",
          initials: "KM",
          avatarClass: "avatar-bully1",
          text: "Iya mending mundur aja daripada nanti kalah bikin malu sekolah.",
          reactions: "💔"
        },
        consequence:
          "Rafi langsung menonaktifkan akunnya. Kalimat penutup yang menyakitkan itu memperkuat keyakinannya bahwa dirinya memang tidak pantas tampil.",
        cyberbullyingTitle: "Dampak Akhir Cyberbullying: Trauma Sosial & Penurunan Mental",
        cyberbullyingReason:
          "Menyalahkan korban (victim blaming) saat ia sudah tertekan memperberat beban psikologisnya. Korban bisa mengalami kecemasan berkepanjangan dan takut bersosialisasi.",
        attitudeLesson:
          "Sikapmu: Kata-kata tajam saat seseorang sedang jatuh meninggalkan luka emosional yang jauh lebih dalam daripada yang terlihat di layar."
      },
      {
        key: "bela",
        icon: "🛡️",
        label: "Bela Korban",
        title: "Kuatkan Rafi & ajak teman lain memberi dukungan",
        desc: "Meminta Rafi jangan hapus postingan, menegaskan ia tidak bersalah, dan tetap maju lomba.",
        impactLabel: "Memulihkan Kepercayaan Diri",
        impactTone: "safe",
        outcomeComment: {
          author: "Kamu (Siswa)",
          initials: "KM",
          avatarClass: "avatar-student",
          text: "Jangan mundur Raf! Kamu nggak salah apa-apa. Yang salah itu komentar jahatnya. Besok aku dan teman-teman dukung kamu pas lomba!",
          reactions: "❤️ 15"
        },
        consequence:
          "Komentar dukungan mulai membanjiri utas. Rafi mengurungkan niatnya menghapus karya dan membalas dengan ucapan terima kasih yang lega.",
        cyberbullyingTitle: "Bagaimana Dukungan Menghentikan Efek Cyberbullying?",
        cyberbullyingReason:
          "Penelitian literasi digital menunjukkan bahwa dukungan satu atau dua teman sebaya sudah cukup untuk menurunkan rasa terisolasi korban dan memutus dominasi pelaku.",
        attitudeLesson:
          "Sikapmu: Kehadiranmu sebagai teman yang membela mengembalikan keberanian Rafi untuk tetap berkarya."
      },
      {
        key: "laporkan",
        icon: "🚩",
        label: "Laporkan",
        title: "Hubungi Rafi secara pribadi & dampingi lapor ke Guru BK",
        desc: "Mengajak Rafi menyimpan semua bukti lalu mendampinginya melapor ke wali kelas/BK.",
        impactLabel: "Pemulihan & Penyelesaian Tuntas",
        impactTone: "report",
        outcomeComment: {
          author: "Tindak Lanjut Sekolah",
          initials: "⚙️",
          avatarClass: "avatar-system",
          text: "Kamu mendampingi Rafi menyerahkan bukti tangkapan layar ke Guru BK. Pelaku dipanggil untuk pembinaan dan postingan negatif diturunkan.",
          reactions: "🛡️ Kasus Ditangani"
        },
        consequence:
          "Masalah tidak berhenti sebagai drama media sosial. Guru BK memberikan pendampingan bagi Rafi dan pembinaan tegas bagi pelaku agar tidak terulang.",
        cyberbullyingTitle: "Mengapa Pendampingan & Pelaporan Itu Kunci?",
        cyberbullyingReason:
          "Korban cyberbullying sering takut melapor sendirian karena khawatir tidak dipercaya atau dianggap 'baper'. Pendampingan teman membuat korban berani mencari bantuan resmi.",
        attitudeLesson:
          "Sikapmu: Mendampingi teman melapor adalah bentuk solidaritas tertinggi yang menyelesaikan masalah hingga ke akarnya."
      }
    ]
  }
];

const ATTITUDE_SUMMARY_META = {
  diamkan: { label: "Diamkan", chipClass: "chip-neutral", protective: false },
  nimbrung: { label: "Ikut Nimbrung", chipClass: "chip-danger", protective: false },
  bela: { label: "Bela Korban", chipClass: "chip-safe", protective: true },
  laporkan: { label: "Laporkan", chipClass: "chip-report", protective: true }
};

const state = {
  currentStageIndex: 0,
  teacherMode: false,
  projectorMode: false,
  // Menyimpan pilihan pertama siswa di tiap tahap agar refleksi akhir tetap akurat meski guru/siswa mencoba pilihan lain
  recordedChoices: {},
  activeChoice: null
};

// DOM References
const el = {
  introScreen: document.getElementById("introScreen"),
  scenarioScreen: document.getElementById("scenarioScreen"),
  summaryScreen: document.getElementById("summaryScreen"),
  progressWrap: document.getElementById("progressWrap"),
  progressText: document.getElementById("progressText"),
  stageTopicText: document.getElementById("stageTopicText"),
  progressSteps: document.getElementById("progressSteps"),

  btnStart: document.getElementById("btnStart"),
  btnTeacherMode: document.getElementById("btnTeacherMode"),
  btnProjectorMode: document.getElementById("btnProjectorMode"),
  btnRestartTop: document.getElementById("btnRestartTop"),
  btnPlayAgain: document.getElementById("btnPlayAgain"),

  likeCount: document.getElementById("likeCount"),
  commentCount: document.getElementById("commentCount"),
  moodBadge: document.getElementById("moodBadge"),
  commentList: document.getElementById("commentList"),

  teacherBox: document.getElementById("teacherBox"),
  teacherPromptText: document.getElementById("teacherPromptText"),

  choicePanel: document.getElementById("choicePanel"),
  checkpointLabel: document.getElementById("checkpointLabel"),
  scenarioQuestionTitle: document.getElementById("scenarioQuestionTitle"),
  scenarioContext: document.getElementById("scenarioContext"),
  choicesList: document.getElementById("choicesList"),

  feedbackPanel: document.getElementById("feedbackPanel"),
  impactBadge: document.getElementById("impactBadge"),
  chosenLabel: document.getElementById("chosenLabel"),
  consequenceText: document.getElementById("consequenceText"),
  cyberbullyingTitle: document.getElementById("cyberbullyingTitle"),
  cyberbullyingReason: document.getElementById("cyberbullyingReason"),
  attitudeLesson: document.getElementById("attitudeLesson"),
  btnTryOther: document.getElementById("btnTryOther"),
  btnNextStage: document.getElementById("btnNextStage"),

  summaryHeadline: document.getElementById("summaryHeadline"),
  summarySubtitle: document.getElementById("summarySubtitle"),
  summaryStats: document.getElementById("summaryStats"),
  timelineList: document.getElementById("timelineList")
};

function init() {
  el.btnStart.addEventListener("click", startScenario);
  el.btnRestartTop.addEventListener("click", resetToIntro);
  el.btnPlayAgain.addEventListener("click", startScenario);

  el.btnTeacherMode.addEventListener("click", toggleTeacherMode);
  el.btnProjectorMode.addEventListener("click", toggleProjectorMode);

  el.btnTryOther.addEventListener("click", reopenChoicesForCurrentStage);
  el.btnNextStage.addEventListener("click", goToNextStage);
}

function toggleTeacherMode() {
  state.teacherMode = !state.teacherMode;
  el.btnTeacherMode.setAttribute("aria-pressed", String(state.teacherMode));
  el.teacherBox.classList.toggle("hidden", !state.teacherMode);
}

function toggleProjectorMode() {
  state.projectorMode = !state.projectorMode;
  el.btnProjectorMode.setAttribute("aria-pressed", String(state.projectorMode));
  document.body.classList.toggle("projector-mode", state.projectorMode);
}

function startScenario() {
  state.currentStageIndex = 0;
  state.recordedChoices = {};
  state.activeChoice = null;

  el.introScreen.classList.add("hidden");
  el.summaryScreen.classList.add("hidden");
  el.scenarioScreen.classList.remove("hidden");
  el.progressWrap.classList.remove("hidden");
  el.btnRestartTop.classList.remove("hidden");

  renderStage();
}

function resetToIntro() {
  state.currentStageIndex = 0;
  state.recordedChoices = {};
  state.activeChoice = null;

  el.scenarioScreen.classList.add("hidden");
  el.summaryScreen.classList.add("hidden");
  el.progressWrap.classList.add("hidden");
  el.btnRestartTop.classList.add("hidden");
  el.introScreen.classList.remove("hidden");
}

function renderProgress() {
  const idx = state.currentStageIndex;
  const stage = STAGES[idx];

  el.progressText.textContent = `Titik Keputusan ${idx + 1} dari ${STAGES.length}`;
  el.stageTopicText.textContent = stage.topic;
  el.progressSteps.setAttribute("aria-valuenow", String(idx + 1));

  const dots = el.progressSteps.querySelectorAll(".progress-dot");
  const lines = el.progressSteps.querySelectorAll(".progress-line");

  dots.forEach((dot, i) => {
    dot.classList.remove("active", "done");
    if (i < idx) dot.classList.add("done");
    else if (i === idx) dot.classList.add("active");
  });

  lines.forEach((line, i) => {
    line.classList.toggle("done", i < idx);
  });
}

function createCommentElement(comment, options = {}) {
  const { isOld = false, isOutcome = false, outcomeTone = "" } = options;
  const item = document.createElement("div");
  item.className = "comment-item";
  if (isOld) item.classList.add("is-old");
  if (comment.isNew) item.classList.add("is-new");
  if (isOutcome) {
    item.classList.add("is-outcome", `outcome-${outcomeTone}`);
  }

  const avatar = document.createElement("div");
  avatar.className = `avatar ${comment.avatarClass}`;
  avatar.setAttribute("aria-hidden", "true");
  avatar.textContent = comment.initials;

  const content = document.createElement("div");
  content.className = "comment-content";

  const meta = document.createElement("div");
  meta.className = "comment-meta";

  const author = document.createElement("span");
  author.className = "comment-author";
  author.textContent = comment.author;
  meta.appendChild(author);

  if (comment.isNew && !isOld) {
    const tag = document.createElement("span");
    tag.className = "comment-tag tag-new";
    tag.textContent = "Komentar Baru";
    meta.appendChild(tag);
  }

  if (isOutcome) {
    const tag = document.createElement("span");
    tag.className = "comment-tag tag-flagged";
    tag.textContent = "Akibat Pilihanmu";
    meta.appendChild(tag);
  }

  const text = document.createElement("p");
  text.className = "comment-text";
  text.textContent = comment.text;

  content.appendChild(meta);
  content.appendChild(text);

  if (comment.reactions) {
    const react = document.createElement("div");
    react.className = "comment-reactions";
    react.textContent = comment.reactions;
    content.appendChild(react);
  }

  item.appendChild(avatar);
  item.appendChild(content);
  return item;
}

function renderCommentThread(outcomeChoice = null) {
  el.commentList.innerHTML = "";
  const idx = state.currentStageIndex;

  // Tampilkan seluruh komentar dari tahap sebelumnya (meredupkan yang lama agar fokus ke momen saat ini)
  for (let s = 0; s <= idx; s++) {
    const stageData = STAGES[s];
    const isPastStage = s < idx;
    stageData.comments.forEach((c) => {
      el.commentList.appendChild(createCommentElement(c, { isOld: isPastStage }));
    });
  }

  // Jika user sudah memilih sikap di tahap ini, tampilkan dampak langsungnya di bawah utas
  if (outcomeChoice) {
    const outcomeEl = createCommentElement(outcomeChoice.outcomeComment, {
      isOutcome: true,
      outcomeTone: outcomeChoice.impactTone
    });
    el.commentList.appendChild(outcomeEl);
    outcomeEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

function renderStage() {
  const stage = STAGES[state.currentStageIndex];
  state.activeChoice = null;

  renderProgress();

  // Update stats & mood
  el.likeCount.textContent = String(stage.stats.likes);
  el.commentCount.textContent = String(stage.stats.comments);
  el.moodBadge.textContent = stage.stats.moodLabel;
  el.moodBadge.className = `mood-pill ${stage.stats.moodClass}`;

  // Teacher prompt
  el.teacherPromptText.textContent = stage.teacherPrompt;

  // Render thread without outcome yet
  renderCommentThread(null);

  // Render decision prompt
  el.checkpointLabel.textContent = `Titik Keputusan ${stage.id} dari ${STAGES.length}`;
  el.scenarioQuestionTitle.textContent = stage.questionTitle;
  el.scenarioContext.textContent = stage.context;

  el.choicesList.innerHTML = "";
  stage.choices.forEach((choice) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice-btn";
    btn.dataset.choiceKey = choice.key;

    const icon = document.createElement("span");
    icon.className = "choice-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = choice.icon;

    const body = document.createElement("div");
    body.className = "choice-body";

    const title = document.createElement("span");
    title.className = "choice-title";
    title.textContent = choice.title;

    const desc = document.createElement("span");
    desc.className = "choice-desc";
    desc.textContent = choice.desc;

    body.appendChild(title);
    body.appendChild(desc);
    btn.appendChild(icon);
    btn.appendChild(body);

    btn.addEventListener("click", () => handleSelectChoice(choice));
    el.choicesList.appendChild(btn);
  });

  el.choicePanel.classList.remove("hidden");
  el.feedbackPanel.classList.add("hidden");
}

function handleSelectChoice(choice) {
  const stage = STAGES[state.currentStageIndex];
  state.activeChoice = choice;

  // Catat pilihan pertama di tiap tahap untuk ringkasan akhir
  if (!state.recordedChoices[stage.id]) {
    state.recordedChoices[stage.id] = choice;
  }

  // Perbarui utas komentar dengan dampak pilihan
  renderCommentThread(choice);

  if (choice.impactTone === "safe" || choice.impactTone === "report") {
    el.moodBadge.textContent = "Suasana: Mulai Terkendali";
    el.moodBadge.className = "mood-pill mood-calm";
  } else {
    el.moodBadge.textContent = "Suasana: Makin Memanas";
    el.moodBadge.className = "mood-pill mood-hot";
  }

  // Isi panel umpan balik
  el.impactBadge.textContent = choice.impactLabel;
  el.impactBadge.className = `impact-badge impact-${choice.impactTone}`;
  el.chosenLabel.textContent = `Pilihanmu: ${choice.icon} ${choice.label}`;

  el.consequenceText.textContent = choice.consequence;
  el.cyberbullyingTitle.textContent = choice.cyberbullyingTitle;
  el.cyberbullyingReason.textContent = choice.cyberbullyingReason;
  el.attitudeLesson.textContent = choice.attitudeLesson;

  const isLastStage = state.currentStageIndex === STAGES.length - 1;
  el.btnNextStage.textContent = isLastStage
    ? "Lihat Ringkasan & Refleksi Kelas →"
    : `Lanjut ke Tahap ${state.currentStageIndex + 2} →`;

  el.choicePanel.classList.add("hidden");
  el.feedbackPanel.classList.remove("hidden");
}

function reopenChoicesForCurrentStage() {
  const stage = STAGES[state.currentStageIndex];
  el.moodBadge.textContent = stage.stats.moodLabel;
  el.moodBadge.className = `mood-pill ${stage.stats.moodClass}`;
  renderCommentThread(null);
  el.feedbackPanel.classList.add("hidden");
  el.choicePanel.classList.remove("hidden");
}

function goToNextStage() {
  if (state.currentStageIndex < STAGES.length - 1) {
    state.currentStageIndex += 1;
    renderStage();
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    renderSummary();
  }
}

function renderSummary() {
  el.scenarioScreen.classList.add("hidden");
  el.progressWrap.classList.add("hidden");
  el.summaryScreen.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });

  let protectiveCount = 0;
  let passiveCount = 0;
  let harmfulCount = 0;

  STAGES.forEach((stage) => {
    const picked = state.recordedChoices[stage.id];
    if (!picked) return;
    if (picked.key === "bela" || picked.key === "laporkan") protectiveCount += 1;
    else if (picked.key === "diamkan") passiveCount += 1;
    else harmfulCount += 1;
  });

  if (protectiveCount === STAGES.length) {
    el.summaryHeadline.textContent = "Pelindung Ruang Digital yang Sigap! 🛡️";
    el.summarySubtitle.textContent =
      "Di semua titik kritis, kamu memilih sikap aktif untuk membela korban dan melaporkan perundungan. Sikap seperti ini membantu memutus rantai cyberbullying di kelas.";
  } else if (protectiveCount >= 2) {
    el.summaryHeadline.textContent = "Sudah Peka, Masih Bisa Lebih Konsisten 💪";
    el.summarySubtitle.textContent =
      "Kamu beberapa kali mengambil langkah melindungi Rafi. Mari diskusikan bersama kelas apa yang membuat seseorang kadang ragu bertindak di momen lainnya.";
  } else {
    el.summaryHeadline.textContent = "Saatnya Refleksi Bersama Kelas 🔍";
    el.summarySubtitle.textContent =
      "Dari simulasi ini kita melihat betapa cepatnya ejekan kecil berubah jadi ancaman serius ketika dibiarkan atau ikut ditertawakan. Yuk, coba ulangi skenario untuk melihat bagaimana sikap aktif mengubah keadaan!";
  }

  el.summaryStats.innerHTML = `
    <div class="stat-card">
      <div class="stat-value">${protectiveCount}/${STAGES.length}</div>
      <div class="stat-label">Sikap Aktif Melindungi (Bela / Laporkan)</div>
    </div>
    <div class="stat-card">
      <div class="stat-value">${passiveCount}/${STAGES.length}</div>
      <div class="stat-label">Sikap Diam (Bystander Pasif)</div>
    </div>
    <div class="stat-card">
      <div class="stat-value">${harmfulCount}/${STAGES.length}</div>
      <div class="stat-label">Ikut Nimbrung (Memperparah)</div>
    </div>
  `;

  el.timelineList.innerHTML = "";
  STAGES.forEach((stage) => {
    const picked = state.recordedChoices[stage.id];
    const meta = ATTITUDE_SUMMARY_META[picked.key];

    const item = document.createElement("div");
    item.className = "timeline-item";

    const main = document.createElement("div");
    main.className = "timeline-item-main";

    const title = document.createElement("strong");
    title.textContent = `${stage.topic} — ${stage.questionTitle}`;

    const desc = document.createElement("span");
    desc.textContent = picked.attitudeLesson;

    main.appendChild(title);
    main.appendChild(desc);

    const chip = document.createElement("span");
    chip.className = `chip ${meta.chipClass}`;
    chip.textContent = `${picked.icon} ${meta.label}`;

    item.appendChild(main);
    item.appendChild(chip);
    el.timelineList.appendChild(item);
  });
}

init();
