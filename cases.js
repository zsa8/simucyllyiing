/**
 * RuangKomentar — Kumpulan Kasus Simulasi Anti-Cyberbullying
 * 4 kasus berbeda, masing-masing memiliki jalan cerita lurus dengan 5 titik keputusan.
 */

const CASES = [
  {
    id: "dzakiey-lomba",
    category: "Karya & Lomba",
    title: "Video Latihan Lomba Dzakiey",
    summary:
      "Dzakiey mengunggah video latihan presentasi lomba poster. Awalnya hanya ejekan suara, lalu berkembang menjadi fitnah, stiker meme, akun anonim, hingga niat mundur.",
    post: {
      author: "Dzakiey",
      initials: "DZ",
      handle: "@dzakiey.8b",
      time: "Baru saja • Komunitas Sekolah",
      badge: "Karya Siswa",
      text: "Latihan video presentasi buat lomba poster digital tingkat kota besok! Maaf masih agak kaku ngomong di depan kamera, semoga lancar ya teman-teman 🙏🎨",
      mediaIcon: "▶",
      mediaTitle: "Video Latihan Presentasi (00:45)",
      mediaSubtitle: "“Poster Digital: Jaga Ruang Aman di Internet”"
    },
    stages: [
      {
        id: 1,
        topic: "Tahap 1: Cemoohan Awal",
        questionTitle: "Ejekan pertama mulai muncul di kolom komentar",
        context:
          "Dzakiey baru saja mengunggah video latihan presentasinya. Belum lima menit, dua komentar mengejek penampilannya muncul dan mulai mendapat reaksi tawa.",
        teacherPrompt:
          "Pertanyaan untuk kelas: \"Apakah komentar seperti 'muka tegang' atau 'ngakak' termasuk candaan biasa atau sudah mengarah ke perundungan? Bagaimana perasaan Dzakiey saat membacanya?\"",
        stats: { likes: 14, comments: 3, moodLabel: "Suasana: Mulai Memanas", moodClass: "mood-warn" },
        comments: [
          {
            author: "Dika Pratama",
            initials: "DP",
            avatarClass: "avatar-bystander",
            text: "Semangat Jek! Desain posternya keren, tinggal latihan intonasi aja biar makin mantap 👍",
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
              "Pelaku merasa ejekannya diterima dan lucu. Dzakiey yang membaca komentar hanya melihat deretan tawa tanpa ada teman yang membela di momen kritis tersebut.",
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
              "Komentarmu membuat efek kerumunan (pile-on). Dua teman lain ikut menertawakan, dan Dzakiey langsung berhenti membalas komentar positif dari Dika.",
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
            title: "Bela Dzakiey dengan komentar positif",
            desc: "Menulis dukungan untuk karya Dzakiey dan mengingatkan agar komentar tetap sopan.",
            impactLabel: "Melindungi & Menenangkan",
            impactTone: "safe",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-student",
              text: "Wajar kok grogi saat latihan, aku aja belum tentu berani tampil. Tetap semangat Dzakiey, postermu pesannya bagus!",
              reactions: "❤️ 7"
            },
            consequence:
              "Komentarmu memecah dominasi ejekan. Beberapa siswa lain mulai berani menekan tombol suka pada dukunganmu, dan Dzakiey merasa tidak sendirian.",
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
              "Sikapmu: Melaporkan sejak awal mencegah pelaku merasa bebas bertindak. Akan lebih kuat lagi jika dibarengi dukungan singkat untuk Dzakiey."
          }
        ]
      },
      {
        id: 2,
        topic: "Tahap 2: Penyebaran Fitnah",
        questionTitle: "Utas makin panas: muncul gosip dan ajakan mengucilkan",
        context:
          "Beberapa menit kemudian, utas komentar tidak lagi hanya soal video. Akun lain mulai menyebar rumor tidak berdasar dan mengajak siswa lain menjauhi Dzakiey.",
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
              "Kebohongan yang tidak dibantah di kolom komentar sering dianggap sebagai fakta oleh pembaca lain. Dzakiey mulai mendapat tatapan curiga dari teman seangkatannya.",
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
              "Tuduhan palsu langsung menyebar ke kelas lain. Jumlah penonton melonjak tajam dan banyak yang ikut menghakimi Dzakiey tanpa tahu kebenarannya.",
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
            desc: "Menegaskan bahwa menuduh tanpa bukti itu tidak adil dan mendukung Dzakiey tetap berkarya.",
            impactLabel: "Melawan Fitnah dengan Fakta",
            impactTone: "safe",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-student",
              text: "Jangan asal nuduh tanpa bukti dong. Kemarin aku lihat sendiri Dzakiey bikin posternya dari nol di lab sekolah. Nggak adil ngajak musuhan begini.",
              reactions: "❤️ 9"
            },
            consequence:
              "Pembaca lain mulai ragu terhadap rumor yang disebar Aldi dan Nadia. Beberapa teman sekelas ikut mengonfirmasi bahwa Dzakiey memang mengerjakan karyanya sendiri.",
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
        questionTitle: "Pelaku membuat meme dari wajah Dzakiey dan mengancam menyebarkannya",
        context:
          "Situasi makin berbahaya. Tanpa izin, wajah Dzakiey di video di-screenshot menjadi stiker meme ejekan, disertai ancaman akan disebar ke grup angkatan dan diincar besok di sekolah.",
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
              text: "Tidak ada peringatan sama sekali. Stiker wajah Dzakiey mulai beredar di salah satu grup chat kelas.",
              reactions: "⚠️ Tersebar"
            },
            consequence:
              "Karena tidak ada yang menahan atau melapor, perundungan digital mulai merembet ke grup pesan instan dan berpotensi memicu perundungan langsung di sekolah besok pagi.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Outing & Cyber-Intimidation)",
            cyberbullyingReason:
              "Mengambil dan menyebarkan gambar seseorang untuk mempermalukan tanpa persetujuan serta menuliskan ancaman ('awas besok masuk kelas') adalah pelanggaran serius yang bisa melanggar hukum dan aturan sekolah.",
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
              "Permintaanmu mendorong Reno benar-benar menyebarkan stiker ejekan itu ke lebih banyak grup. Jejak digital wajah Dzakiey jadi sulit ditarik kembali.",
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
            title: "Tegur keras soal izin privasi & temani Dzakiey",
            desc: "Mengingatkan bahwa menyebar foto tanpa izin dan mengancam itu salah, lalu hubungi Dzakiey via DM.",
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
              "Nada tegasmu membuat sebagian penonton sadar batas antara bercanda dan ancaman. Di pesan pribadi, Dzakiey berterima kasih karena merasa masih ada teman yang peduli padanya.",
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
              "Guru BK segera mengetahui adanya ancaman yang menyasar Dzakiey besok di sekolah. Tindakan pencegahan dapat dilakukan sebelum perundungan fisik/verbal di kelas terjadi.",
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
        topic: "Tahap 4: Akun Anonim & Chat Pribadi",
        questionTitle: "Akun anonim ikut membocorkan tangkapan layar curhatan pribadi Dzakiey",
        context:
          "Tiba-tiba muncul akun anonim yang menyebar tangkapan layar pesan pribadi saat Dzakiey pernah bercerita soal rasa gugupnya, membuat publik ikut menertawakan sisi rentannya.",
        teacherPrompt:
          "Pertanyaan untuk kelas: \"Mengapa membocorkan chat pribadi orang lain ke ruang publik (outing) sangat melukai kepercayaan? Apa bahayanya saat pelaku bersembunyi di balik akun anonim?\"",
        stats: { likes: 17, comments: 14, moodLabel: "Suasana: Pelanggaran Privasi Berat", moodClass: "mood-hot" },
        comments: [
          {
            author: "Spill_Sekolah99",
            initials: "SS",
            avatarClass: "avatar-bully1",
            text: "Nih bukti chat dia dulu ngaku takut ngomong depan kelas 😂 katanya pantes juara? Cek aja sendiri tuh screenshotnya 👇",
            reactions: "😮 9 • 😂 6",
            isNew: true
          }
        ],
        choices: [
          {
            key: "diamkan",
            icon: "😶",
            label: "Diamkan",
            title: "Lihat saja tanpa berkomentar",
            desc: "Membaca isi screenshot curhatan itu lalu diam karena akunnya anonim.",
            impactLabel: "Pelanggaran Privasi Dibiarkan",
            impactTone: "neutral",
            outcomeComment: {
              author: "Situasi Utas (Kamu memilih diam)",
              initials: "•••",
              avatarClass: "avatar-bystander",
              text: "Tangkapan layar chat pribadi Dzakiey terus dibaca ratusan akun tanpa ada yang mengingatkan bahwa itu melanggar privasi.",
              reactions: "👀 +20 melihat"
            },
            consequence:
              "Dzakiey merasa dikhianati sekaligus malu karena pesan pribadinya menjadi bahan tontonan umum. Akun anonim merasa aman karena tidak ada perlawanan.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Outing & Anonimitas)",
            cyberbullyingReason:
              "Menyebarkan percakapan atau rahasia pribadi seseorang ke publik tanpa izin disebut outing. Pelaku sering memakai akun anonim agar merasa bebas menyakiti tanpa tanggung jawab.",
            attitudeLesson:
              "Sikapmu: Meski akun pelaku anonim, membiarkannya tetap membuat korban merasa tidak punya ruang aman."
          },
          {
            key: "nimbrung",
            icon: "😏",
            label: "Ikut Nimbrung",
            title: "Simpan & komentari isi chat pribadinya",
            desc: "Ikut mengomentari rasa gugup Dzakiey di chat pribadi yang dibocorkan itu.",
            impactLabel: "Memperdalam Rasa Malu Korban",
            impactTone: "danger",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-bully2",
              text: "Lah beneran segitunya ya chat-nya 😅 ketahuan banget deh.",
              reactions: "😂 5"
            },
            consequence:
              "Komentarmu membuat pembahasan chat pribadi makin ramai. Dzakiey kehilangan kepercayaan pada teman-temannya dan menutup diri.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Outing / Penyebaran Rahasia)",
            cyberbullyingReason:
              "Ikut mengonsumsi dan menertawakan bocoran chat pribadi orang lain memperparah dampak outing dan menghancurkan rasa percaya diri korban.",
            attitudeLesson:
              "Sikapmu: Chat pribadi adalah privasi. Ikut membahasnya di kolom komentar publik sama saja dengan ikut mempermalukan korban."
          },
          {
            key: "bela",
            icon: "🛡️",
            label: "Bela Korban",
            title: "Ingatkan bahwa menyebar chat pribadi itu melanggar privasi",
            desc: "Menulis tegas di komentar agar tidak menyebar tangkapan layar pribadi dan mengajak orang lain berhenti membacanya.",
            impactLabel: "Melindungi Privasi Korban",
            impactTone: "safe",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-student",
              text: "Menyebar chat pribadi tanpa izin itu melanggar privasi dan nggak etis! Siapa pun di balik akun anonim ini, tolong hapus sekarang.",
              reactions: "❤️ 11 • 👍 7"
            },
            consequence:
              "Banyak penonton tersadar bahwa akun anonim itu sudah melampaui batas. Beberapa siswa lain ikut meminta unggahan tersebut dihapus.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Outing)",
            cyberbullyingReason:
              "Outing—membocorkan komunikasi pribadi untuk mempermalukan korban di depan umum—adalah bentuk cyberbullying yang sangat serius dan bisa berdampak hukum.",
            attitudeLesson:
              "Sikapmu: Menegur pelanggaran privasi secara terbuka membuat masyarakat digital di kelas tidak mudah terpancing akun gosip anonim."
          },
          {
            key: "laporkan",
            icon: "🚩",
            label: "Laporkan",
            title: "Report akun anonim sebagai pelecehan & pelanggaran privasi",
            desc: "Melaporkan akun anonim ke platform agar ditangguhkan dan meneruskan bukti ke pihak sekolah.",
            impactLabel: "Memutus Jalur Akun Anonim",
            impactTone: "report",
            outcomeComment: {
              author: "Sistem Moderasi",
              initials: "⚙️",
              avatarClass: "avatar-system",
              text: "Akun @Spill_Sekolah99 dilaporkan atas pelanggaran privasi. Komentar disembunyikan sementara untuk peninjauan.",
              reactions: "🛡️ Komentar Disembunyikan"
            },
            consequence:
              "Komentar bocoran chat langsung disembunyikan oleh sistem moderasi. Penyebaran tangkapan layar pun terhenti sebelum makin luas.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Outing & Anonimitas)",
            cyberbullyingReason:
              "Akun anonim tidak kebal aturan. Melaporkan konten pelanggaran privasi membantu platform dan sekolah menindak penyalahgunaan ruang digital.",
            attitudeLesson:
              "Sikapmu: Melaporkan akun anonim adalah cara paling efektif karena berdebat panjang dengan akun palsu sering tidak membuahkan hasil."
          }
        ]
      },
      {
        id: 5,
        topic: "Tahap 5: Titik Kritis & Pemulihan",
        questionTitle: "Dzakiey muncul di kolom komentar dan berniat mundur dari lomba",
        context:
          "Tekanan beruntun membuat Dzakiey terpukul. Ia menulis komentar perpisahan dengan nada menyalahkan diri sendiri. Ini adalah momen penentuan akhir cerita.",
        teacherPrompt:
          "Pertanyaan untuk kelas: \"Perhatikan kalimat Dzakiey: ia jadi menyalahkan dirinya sendiri. Mengapa korban cyberbullying sering merasa malu dan ingin mundur? Apa yang paling ia butuhkan sekarang?\"",
        stats: { likes: 15, comments: 16, moodLabel: "Suasana: Kritis — Korban Tertekan", moodClass: "mood-hot" },
        comments: [
          {
            author: "Dzakiey Pratama",
            initials: "DP",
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
            desc: "Merasa kasihan dalam hati, tetapi memilih tidak mengirim pesan apa pun ke Dzakiey.",
            impactLabel: "Korban Mundur dalam Kesendirian",
            impactTone: "neutral",
            outcomeComment: {
              author: "Status Postingan",
              initials: "•••",
              avatarClass: "avatar-bystander",
              text: "10 menit kemudian, Dzakiey menghapus postingan video latihannya dan keluar dari grup persiapan lomba.",
              reactions: "Postingan dihapus"
            },
            consequence:
              "Dzakiey merasa seluruh kelas setuju dengan para perundung. Ia kehilangan kesempatan mengikuti lomba yang sudah ia persiapkan dengan kerja keras.",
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
            desc: "Menulis komentar yang seolah membenarkan keputusan Dzakiey untuk mundur.",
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
              "Dzakiey langsung menonaktifkan akunnya. Kalimat penutup yang menyakitkan itu memperkuat keyakinannya bahwa dirinya memang tidak pantas tampil.",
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
            title: "Kuatkan Dzakiey & ajak teman lain memberi dukungan",
            desc: "Meminta Dzakiey jangan hapus postingan, menegaskan ia tidak bersalah, dan tetap maju lomba.",
            impactLabel: "Memulihkan Kepercayaan Diri",
            impactTone: "safe",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-student",
              text: "Jangan mundur Jek! Kamu nggak salah apa-apa. Yang salah itu komentar jahatnya. Besok aku dan teman-teman dukung kamu pas lomba!",
              reactions: "❤️ 15"
            },
            consequence:
              "Komentar dukungan mulai membanjiri utas. Dzakiey mengurungkan niatnya menghapus karya dan membalas dengan ucapan terima kasih yang lega.",
            cyberbullyingTitle: "Bagaimana Dukungan Menghentikan Efek Cyberbullying?",
            cyberbullyingReason:
              "Penelitian literasi digital menunjukkan bahwa dukungan satu atau dua teman sebaya sudah cukup untuk menurunkan rasa terisolasi korban dan memutus dominasi pelaku.",
            attitudeLesson:
              "Sikapmu: Kehadiranmu sebagai teman yang membela mengembalikan keberanian Dzakiey untuk tetap berkarya."
          },
          {
            key: "laporkan",
            icon: "🚩",
            label: "Laporkan",
            title: "Hubungi Dzakiey secara pribadi & dampingi lapor ke Guru BK",
            desc: "Mengajak Dzakiey menyimpan semua bukti lalu mendampinginya melapor ke wali kelas/BK.",
            impactLabel: "Pemulihan & Penyelesaian Tuntas",
            impactTone: "report",
            outcomeComment: {
              author: "Tindak Lanjut Sekolah",
              initials: "⚙️",
              avatarClass: "avatar-system",
              text: "Kamu mendampingi Dzakiey menyerahkan bukti tangkapan layar ke Guru BK. Pelaku dipanggil untuk pembinaan dan postingan negatif diturunkan.",
              reactions: "🛡️ Kasus Ditangani"
            },
            consequence:
              "Masalah tidak berhenti sebagai drama media sosial. Guru BK memberikan pendampingan bagi Dzakiey dan pembinaan tegas bagi pelaku agar tidak terulang.",
            cyberbullyingTitle: "Mengapa Pendampingan & Pelaporan Itu Kunci?",
            cyberbullyingReason:
              "Korban cyberbullying sering takut melapor sendirian karena khawatir tidak dipercaya atau dianggap 'baper'. Pendampingan teman membuat korban berani mencari bantuan resmi.",
            attitudeLesson:
              "Sikapmu: Mendampingi teman melapor adalah bentuk solidaritas tertinggi yang menyelesaikan masalah hingga ke akarnya."
          }
        ]
      }
    ]
  },

  /* ========================================================================
   * KASUS 2: BODY SHAMING & AKUN MENFESS — FOTO PENTAS SENI NADIA
   * ======================================================================== */
  {
    id: "nadia-pensi",
    category: "Penampilan & Menfess",
    title: "Foto Gladi Pentas Seni Nadia",
    summary:
      "Nadia mengunggah foto latihan tari pentas seni. Komentar mulai menyerang fisik (body shaming), membandingkan dengan siswa lain, mengedit foto, hingga masuk akun menfess.",
    post: {
      author: "Nadia Kusuma",
      initials: "NK",
      handle: "@nadia.9a",
      time: "15 menit lalu • Feed Sekolah",
      badge: "Pentas Seni",
      text: "Gladi bersih tari tradisional buat acara Pentas Seni hari Sabtu nanti! Deg-degan banget tapi senang bisa tampil bareng tim ✨💃",
      mediaIcon: "🖼️",
      mediaTitle: "Foto Latihan Kostum Tari (1/3)",
      mediaSubtitle: "“Tim Tari Tradisional Kelas 9A”"
    },
    stages: [
      {
        id: 1,
        topic: "Tahap 1: Body Shaming",
        questionTitle: "Komentar yang mengejek bentuk tubuh muncul pertama kali",
        context:
          "Beberapa teman memuji kostum tari Nadia, namun muncul dua komentar yang fokus mengomentari berat badan dan bentuk tubuhnya dengan nada mengejek.",
        teacherPrompt:
          "Pertanyaan untuk kelas: \"Mengapa mengomentari fisik atau berat badan seseorang dengan embel-embel 'jujur aja' tetap termasuk body shaming dan cyberbullying?\"",
        stats: { likes: 22, comments: 4, moodLabel: "Suasana: Mulai Tidak Nyaman", moodClass: "mood-warn" },
        comments: [
          {
            author: "Tari_9A",
            initials: "T9",
            avatarClass: "avatar-bystander",
            text: "Keren banget kostumnya Nad! Semangat buat hari Sabtu 🙌",
            reactions: "❤️ 6",
            isNew: false
          },
          {
            author: "Bela_C",
            initials: "BC",
            avatarClass: "avatar-bully1",
            text: "Kostumnya sih bagus, tapi kayaknya kekecilan di kamu deh, lengannya kelihatan gede banget wkwk. Jujur aja ya 🤭",
            reactions: "😂 5",
            isNew: true
          },
          {
            author: "Vino_R",
            initials: "VR",
            avatarClass: "avatar-bully2",
            text: "Wkwk bener lagi, panggungnya muat nggak tuh? 😂",
            reactions: "😂 4",
            isNew: true
          }
        ],
        choices: [
          {
            key: "diamkan",
            icon: "😶",
            label: "Diamkan",
            title: "Diamkan karena dianggap komentar biasa",
            desc: "Merasa tidak perlu ikut campur karena Bela menulis 'jujur aja'.",
            impactLabel: "Body Shaming Dianggap Wajar",
            impactTone: "neutral",
            outcomeComment: {
              author: "Situasi Utas (Kamu memilih diam)",
              initials: "•••",
              avatarClass: "avatar-bystander",
              text: "Komentar ejekan fisik terus mendapat reaksi tawa. Nadia terlihat membalas singkat dengan emoji canggung lalu diam.",
              reactions: "😂 +6"
            },
            consequence:
              "Pelaku merasa komentar tentang fisik orang lain boleh dilakukan asal dibungkus candaan. Korban mulai merasa tidak percaya diri dengan tubuhnya sendiri.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Body Shaming)",
            cyberbullyingReason:
              "Body shaming adalah tindakan mengejek atau mengkritik bentuk tubuh seseorang di ruang publik digital. Kata 'jujur aja' atau emoji tertawa tidak menghapus sifat menyakitkan dan perundungannya.",
            attitudeLesson:
              "Sikapmu: Membiarkan body shaming membuat standar perundungan dianggap normal di lingkungan pertemanan."
          },
          {
            key: "nimbrung",
            icon: "😏",
            label: "Ikut Nimbrung",
            title: "Ikut berkomentar soal ukuran kostum",
            desc: "Menulis komentar ringan seperti 'Iya sih agak sempit keliatannya 😂'.",
            impactLabel: "Menambah Tekanan Citra Tubuh",
            impactTone: "danger",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-bully2",
              text: "Iya juga sih agak sempit keliatannya, kurang cocok wkwk 😂",
              reactions: "😂 4"
            },
            consequence:
              "Komentarmu membuat Nadia merasa seluruh orang yang melihat fotonya memperhatikan kekurangan fisiknya, bukan kerja keras latihannya.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Body Shaming Kolektif)",
            cyberbullyingReason:
              "Ketika beberapa orang mengomentari fisik seseorang bersamaan, dampaknya dapat memicu rasa malu ekstrem dan gangguan kepercayaan diri pada remaja.",
            attitudeLesson:
              "Sikapmu: Mengomentari fisik yang tidak bisa diubah dalam hitungan detik bukanlah saran yang membantu, melainkan ejekan."
          },
          {
            key: "bela",
            icon: "🛡️",
            label: "Bela Korban",
            title: "Puji bakat tarinya & hentikan komentar fisik",
            desc: "Menulis dukungan untuk penampilan Nadia dan mengingatkan agar tidak mengomentari fisik teman.",
            impactLabel: "Mengalihkan Fokus ke Apresiasi Positif",
            impactTone: "safe",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-student",
              text: "Yang penting gerakan tarinya kompak dan keren! Nggak perlu komenin fisik orang, kostumnya pas dan bagus kok di Nadia ❤️",
              reactions: "❤️ 10"
            },
            consequence:
              "Komentar positifmu langsung didukung teman satu timnya. Atmosfer kolom komentar kembali berfokus pada semangat pentas seni.",
            cyberbullyingTitle: "Kenapa Body Shaming Termasuk Cyberbullying?",
            cyberbullyingReason:
              "Menjadikan bentuk tubuh sebagai bahan tertawaan di media sosial termasuk pelecehan verbal (harassment) yang menyerang harga diri korban.",
            attitudeLesson:
              "Sikapmu: Menegur tanpa emosi sekaligus mengapresiasi usaha teman membantu menjaga ruang digital tetap sehat."
          },
          {
            key: "laporkan",
            icon: "🚩",
            label: "Laporkan",
            title: "Laporkan komentar body shaming ke fitur moderasi",
            desc: "Menandai komentar Bela dan Vino sebagai perundungan/pelecehan agar ditindak platform.",
            impactLabel: "Langkah Pencegahan Awal",
            impactTone: "report",
            outcomeComment: {
              author: "Sistem Moderasi",
              initials: "⚙️",
              avatarClass: "avatar-system",
              text: "Laporan pelecehan diterima. Komentar mengejek fisik masuk antrean peninjauan pembina OSIS/admin.",
              reactions: "🛡️ Terlapor"
            },
            consequence:
              "Jejak pelaporan tersimpan lebih awal, sehingga bila pelaku mengulanginya lagi, akun mereka dapat langsung dibatasi.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Body Shaming)",
            cyberbullyingReason:
              "Sebagian besar platform media sosial mengategorikan penghinaan bentuk tubuh sebagai pelecehan (harassment) yang melanggar pedoman komunitas.",
            attitudeLesson:
              "Sikapmu: Menggunakan tombol lapor sejak awal memberi sinyal bahwa perundungan fisik tidak ditoleransi."
          }
        ]
      },
      {
        id: 2,
        topic: "Tahap 2: Perbandingan Merendahkan",
        questionTitle: "Muncul komentar yang membanding-bandingkan & menyuruh ganti posisi",
        context:
          "Pelaku tidak berhenti. Kini muncul komentar yang membandingkan Nadia dengan siswi lain dan meminta panitia mengganti posisi Nadia di tim tari.",
        teacherPrompt:
          "Pertanyaan untuk kelas: \"Kenapa membandingkan seseorang dengan teman lain di depan umum untuk menjatuhkannya sangat menyakitkan dan merusak kekompakan?\"",
        stats: { likes: 23, comments: 7, moodLabel: "Suasana: Membandingkan & Merendahkan", moodClass: "mood-hot" },
        comments: [
          {
            author: "Bela_C",
            initials: "BC",
            avatarClass: "avatar-bully1",
            text: "Harusnya Clarissa aja yang di barisan depan, lebih enak dilihat daripada Nadia. Kasihan penontonnya nanti 😬",
            reactions: "👍 4 • 😂 3",
            isNew: true
          }
        ],
        choices: [
          {
            key: "diamkan",
            icon: "😶",
            label: "Diamkan",
            title: "Diamkan saja agar tidak ikut disindir Bela",
            desc: "Memilih tidak membalas komentar Bela meski merasa kalimatnya kasar.",
            impactLabel: "Nadia Merasa Tidak Layak Tampil",
            impactTone: "neutral",
            outcomeComment: {
              author: "Situasi Utas (Kamu memilih diam)",
              initials: "•••",
              avatarClass: "avatar-bystander",
              text: "Beberapa komentar baru ikut setuju membandingkan Nadia dan Clarissa, membuat suasana tim menjadi canggung.",
              reactions: "👀 Ramai dibahas"
            },
            consequence:
              "Nadia mulai meragukan kemampuannya sendiri dan merasa kehadirannya hanya menjadi beban tim tari.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Merendahkan Martabat / Denigration)",
            cyberbullyingReason:
              "Membandingkan penampilan fisik untuk menyudutkan seseorang ('kasihan penontonnya') adalah bentuk perundungan verbal yang merendahkan martabat dan memicu permusuhan antarteman.",
            attitudeLesson:
              "Sikapmu: Diam saat perbandingan tidak adil terjadi membiarkan pelaku mengadu domba dua siswa sekaligus."
          },
          {
            key: "nimbrung",
            icon: "😏",
            label: "Ikut Nimbrung",
            title: "Ikut menyebut nama teman lain sebagai perbandingan",
            desc: "Membalas komentar dengan ikut menilai siapa yang lebih cocok di depan.",
            impactLabel: "Memperkeruh & Mengadu Domba",
            impactTone: "danger",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-bully2",
              text: "Setuju sih, Clarissa emang lebih cocok di depan kayaknya 😅",
              reactions: "👍 3"
            },
            consequence:
              "Komentarmu membuat Clarissa ikut merasa tidak enak dan tim tari kelas 9A terpecah menjelang hari pementasan.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Denigration & Adu Domba)",
            cyberbullyingReason:
              "Ikut menilai kelayakan orang lain berdasarkan standar fisik di kolom komentar publik adalah perundungan sekaligus merusak solidaritas antarsiswa.",
            attitudeLesson:
              "Sikapmu: Posisi pentas ditentukan oleh latihan dan kerja keras bersama pelatih, bukan voting ejekan di kolom komentar."
          },
          {
            key: "bela",
            icon: "🛡️",
            label: "Bela Korban",
            title: "Tegaskan peran Nadia & tolak budaya membandingkan",
            desc: "Menjelaskan bahwa semua anggota tim terpilih karena latihan keras dan punya posisi masing-masing.",
            impactLabel: "Menguatkan Solidaritas Tim",
            impactTone: "safe",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-student",
              text: "Semua yang tampil dipilih pelatih karena kekompakan dan latihan berbulan-bulan, bukan buat dibanding-bandingin fisiknya. Semangat terus tim 9A!",
              reactions: "❤️ 12"
            },
            consequence:
              "Komentarmu menghentikan perdebatan perbandingan fisik. Clarissa pun ikut menyukai komentarmu sebagai tanda tidak setuju dengan ejekan Bela.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Denigration)",
            cyberbullyingReason:
              "Merendahkan hasil usaha seseorang lewat perbandingan yang menyakitkan di depan umum termasuk denigration (penjatuhan reputasi).",
            attitudeLesson:
              "Sikapmu: Membela teman tanpa menjatuhkan pihak lain menjaga keutuhan tim dan meredam adu domba."
          },
          {
            key: "laporkan",
            icon: "🚩",
            label: "Laporkan",
            title: "Simpan bukti komentar & sampaikan ke pembina seni/wali kelas",
            desc: "Mengambil tangkapan layar komentar merendahkan agar pembina pentas seni tahu situasinya.",
            impactLabel: "Perlindungan dari Pembina",
            impactTone: "report",
            outcomeComment: {
              author: "Catatan Pembina Pentas Seni",
              initials: "⚙️",
              avatarClass: "avatar-system",
              text: "Pembina seni menerima laporan tangkapan layar dan siap memberikan pengarahan etika berkomentar kepada siswa terkait.",
              reactions: "🛡️ Dicatat Pembina"
            },
            consequence:
              "Pembina pentas seni langsung memantau kolom komentar dan memastikan tidak ada tekanan terhadap penari sebelum tampil.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying?",
            cyberbullyingReason:
              "Ucapan yang merendahkan siswa di media sosial sekolah mengganggu kenyamanan kegiatan belajar dan ekstrakurikuler.",
            attitudeLesson:
              "Sikapmu: Melaporkan kepada guru/pembina kegiatan membuat suasana persiapan acara kembali kondusif."
          }
        ]
      },
      {
        id: 3,
        topic: "Tahap 3: Edit Foto Menghina",
        questionTitle: "Foto Nadia diedit dengan filter menghina dan ditandai ke banyak teman",
        context:
          "Vino mengambil foto latihan Nadia, menambahkan teks dan stiker editan yang mempermalukan, lalu menandai teman-teman sekelas untuk tertawa bersama.",
        teacherPrompt:
          "Pertanyaan untuk kelas: \"Apakah mengedit foto teman dengan filter lucu/menghina lalu mengunggahnya tanpa izin melanggar privasi dan termasuk cyberbullying?\"",
        stats: { likes: 24, comments: 11, moodLabel: "Suasana: Penyebaran Editan Foto", moodClass: "mood-hot" },
        comments: [
          {
            author: "Vino_R",
            initials: "VR",
            avatarClass: "avatar-bully2",
            text: "Gue tambahin filter maskot tuh di fotonya, lucu banget asli 🤣 @anak9a @geng_kantin liat nih!",
            reactions: "😂 8",
            isNew: true
          }
        ],
        choices: [
          {
            key: "diamkan",
            icon: "😶",
            label: "Diamkan",
            title: "Diamkan karena takut dibilang 'baper'",
            desc: "Melihat editan foto itu lewat notifikasi tag, lalu menutup layar.",
            impactLabel: "Editan Foto Terus Dibagikan",
            impactTone: "neutral",
            outcomeComment: {
              author: "Situasi Utas (Kamu memilih diam)",
              initials: "•••",
              avatarClass: "avatar-bystander",
              text: "Editan foto Nadia disimpan oleh beberapa akun dan mulai dijadikan foto profil candaan sementara.",
              reactions: "⚠️ Disimpan"
            },
            consequence:
              "Karena tak ada yang mengingatkan bahwa itu salah, gambar editan makin menyebar dan sulit dihapus dari perangkat banyak orang.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Manipulasi Gambar Tanpa Izin)",
            cyberbullyingReason:
              "Memodifikasi foto seseorang untuk dijadikan bahan tertawaan publik tanpa izin adalah pelanggaran privasi dan bentuk cyberbullying visual yang menyisakan jejak digital.",
            attitudeLesson:
              "Sikapmu: Menyebut korban atau pembela sebagai 'baper' sering dipakai pelaku untuk menutupi perilaku perundungan."
          },
          {
            key: "nimbrung",
            icon: "😏",
            label: "Ikut Nimbrung",
            title: "Ikut tertawa & mengulang lelucon 'maskot'",
            desc: "Membalas dengan menyebut panggilan ejekan baru dari editan foto tersebut.",
            impactLabel: "Menciptakan Julukan Ejekan",
            impactTone: "danger",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-bully2",
              text: "Wkwk cocok jadi maskot pentas seni nih 😂",
              reactions: "😂 5"
            },
            consequence:
              "Julukan 'maskot' mulai menempel pada Nadia. Di lorong sekolah pun ia berisiko dipanggil dengan julukan menyakitkan tersebut.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Name-Calling / Julukan Ejekan)",
            cyberbullyingReason:
              "Memberi julukan yang merendahkan fisik (name-calling) berdasarkan editan foto merupakan perundungan yang dampaknya terbawa langsung ke pergaulan sekolah.",
            attitudeLesson:
              "Sikapmu: Satu komentar yang mengulang julukan ejekan ikut melanggengkan luka psikologis korban."
          },
          {
            key: "bela",
            icon: "🛡️",
            label: "Bela Korban",
            title: "Minta editan dihapus & ingatkan soal izin foto",
            desc: "Menegur Vino agar segera menghapus editan karena melanggar privasi Nadia.",
            impactLabel: "Menjaga Batas Privasi Digital",
            impactTone: "safe",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-student",
              text: "Vin, hapus foto editan itu! Ngedit foto orang tanpa izin buat diketawain itu nggak lucu dan termasuk perundungan.",
              reactions: "❤️ 9 • 👍 6"
            },
            consequence:
              "Beberapa teman yang tadi ditandai langsung membatalkan reaksi tawa mereka dan ikut meminta Vino menghapus editan tersebut.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Pelanggaran Privasi)",
            cyberbullyingReason:
              "Setiap orang berhak atas penggunaan foto dan citra dirinya. Mengeditnya untuk menghina tanpa persetujuan termasuk pelecehan digital.",
            attitudeLesson:
              "Sikapmu: Ketegasan teman sebaya mengingatkan bahwa privasi digital harus dihormati."
          },
          {
            key: "laporkan",
            icon: "🚩",
            label: "Laporkan",
            title: "Laporkan unggahan editan sebagai konten melecehkan",
            desc: "Melaporkan komentar/gambar editan agar segera dihapus sistem dan simpan buktinya.",
            impactLabel: "Penghapusan Konten Merugikan",
            impactTone: "report",
            outcomeComment: {
              author: "Sistem Moderasi",
              initials: "⚙️",
              avatarClass: "avatar-system",
              text: "Konten gambar editan diturunkan oleh sistem karena melanggar aturan pelecehan & penyalahgunaan foto.",
              reactions: "🛡️ Gambar Dihapus"
            },
            consequence:
              "Gambar editan berhasil diturunkan sehingga tidak lagi dapat diunduh atau dibagikan ulang dari utas tersebut.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying?",
            cyberbullyingReason:
              "Mengubah dan menyebarkan foto pribadi orang lain dengan maksud mempermalukan melanggar kebijakan privasi dan aturan anti-perundungan.",
            attitudeLesson:
              "Sikapmu: Segera melaporkan konten visual yang menghina mencegah penyebaran jejak digital lebih jauh."
          }
        ]
      },
      {
        id: 4,
        topic: "Tahap 4: Akun Menfess Sekolah",
        questionTitle: "Masalah dibawa ke akun Menfess anonim sekolah",
        context:
          "Seseorang mengirim pesan anonim (menfess) ke akun gosip sekolah yang menyindir penampilan Nadia, sehingga siswa dari kelas dan angkatan lain ikut menonton.",
        teacherPrompt:
          "Pertanyaan untuk kelas: \"Apa bahayanya ketika konflik atau ejekan di satu kelas dilempar ke akun menfess sekolah yang dilihat ratusan siswa lain?\"",
        stats: { likes: 25, comments: 15, moodLabel: "Suasana: Viral di Akun Gosip", moodClass: "mood-hot" },
        comments: [
          {
            author: "Menfess_Sekolah",
            initials: "MF",
            avatarClass: "avatar-bully1",
            text: "[ANONIM] Liat deh postingan anak 9A yang mau pensi itu, kok pede banget ya padahal nggak cocok 🤐",
            reactions: "😮 12 • 😂 9",
            isNew: true
          }
        ],
        choices: [
          {
            key: "diamkan",
            icon: "😶",
            label: "Diamkan",
            title: "Hanya membaca menfess tanpa bertindak",
            desc: "Menganggap akun menfess memang tempat gosip bebas yang sulit dikendalikan.",
            impactLabel: "Gosip Meluas Satu Sekolah",
            impactTone: "neutral",
            outcomeComment: {
              author: "Situasi Utas (Kamu memilih diam)",
              initials: "•••",
              avatarClass: "avatar-bystander",
              text: "Kolom balasan menfess dibanjiri tebak-tebakan nama Nadia oleh siswa dari berbagai angkatan.",
              reactions: "👀 +35 melihat"
            },
            consequence:
              "Ratusan siswa lain yang bahkan tidak mengenal Nadia ikut menghakimi hanya berdasarkan kiriman anonim.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Publikasi Massal / Doxing Sosial)",
            cyberbullyingReason:
              "Menggunakan akun menfess untuk menyindir seseorang memicu perundungan massal oleh orang-orang asing (bahkan satu sekolah) tanpa verifikasi fakta.",
            attitudeLesson:
              "Sikapmu: Akun gosip sekolah tetap bisa dilaporkan dan ditegur jika kita tidak membiarkannya begitu saja."
          },
          {
            key: "nimbrung",
            icon: "😏",
            label: "Ikut Nimbrung",
            title: "Tulis inisial atau tag akun Nadia di balasan menfess",
            desc: "Membantu penonton lain menebak siapa orang yang dimaksud dalam menfess.",
            impactLabel: "Membuka Identitas Korban ke Publik",
            impactTone: "danger",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-bully1",
              text: "Ini maksudnya @nadia.9a ya? Cek aja postingan terbarunya 👀",
              reactions: "😮 11"
            },
            consequence:
              "Penonton dari seluruh angkatan langsung menyerbu akun pribadi Nadia dengan komentar negatif.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Dogpiling & Pengungkapan Identitas)",
            cyberbullyingReason:
              "Menyebut atau menandai akun korban di postingan gosip anonim memicu serangan keroyokan (dogpiling) yang membuat korban kebanjiran pesan jahat.",
            attitudeLesson:
              "Sikapmu: Membuka identitas korban di ruang gosip membuat pelaku anonim berhasil mencapai tujuannya."
          },
          {
            key: "bela",
            icon: "🛡️",
            label: "Bela Korban",
            title: "Kritik admin menfess & beri dukungan di akun Nadia",
            desc: "Mengingatkan admin menfess untuk tidak meloloskan kiriman perundungan, lalu memberi semangat ke Nadia.",
            impactLabel: "Menekan Penyebaran Gosip",
            impactTone: "safe",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-student",
              text: "Admin menfess harusnya filter kiriman yang menjatuhkan orang lain seperti ini! Stop sebar kebencian berkedok anonim.",
              reactions: "❤️ 14"
            },
            consequence:
              "Banyak siswa setuju bahwa akun menfess tidak boleh dijadikan alat bullying. Admin pun menghapus kiriman tersebut.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Penyalahgunaan Anonimitas)",
            cyberbullyingReason:
              "Menyerang fisik atau mental teman melalui platform anonim termasuk cyberbullying karena adanya ketidakseimbangan kekuatan: pelaku bersembunyi, korban terbuka.",
            attitudeLesson:
              "Sikapmu: Menuntut tanggung jawab pengelola akun komunitas adalah bentuk literasi digital yang dewasa."
          },
          {
            key: "laporkan",
            icon: "🚩",
            label: "Laporkan",
            title: "Report akun menfess & lapor ke kesiswaan/OSIS",
            desc: "Mengambil bukti kiriman menfess dan melaporkannya ke pembina OSIS/Guru BK.",
            impactLabel: "Penertiban Akun Gosip Sekolah",
            impactTone: "report",
            outcomeComment: {
              author: "Tindakan Kesiswaan",
              initials: "⚙️",
              avatarClass: "avatar-system",
              text: "Laporan menfess perundungan diterima oleh pembina kesiswaan. Akun menfess diminta menurunkan unggahan dan diberi peringatan.",
              reactions: "🛡️ Ditertibkan"
            },
            consequence:
              "Unggahan menfess segera diturunkan oleh pengelolanya dan pihak sekolah memperketat aturan penggunaan nama sekolah di akun anonim.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying?",
            cyberbullyingReason:
              "Menyebar sindiran yang merendahkan siswa di forum sekolah melanggar tata tertib sekolah dan etika bermedia sosial.",
            attitudeLesson:
              "Sikapmu: Melibatkan pihak sekolah membantu menertibkan akun anonim yang sering meresahkan banyak siswa."
          }
        ]
      },
      {
        id: 5,
        topic: "Tahap 5: Keputusan Akhir Nadia",
        questionTitle: "Nadia berniat keluar dari tim tari karena merasa tidak percaya diri",
        context:
          "Setelah diserang soal fisik, dibandingkan, diedit fotonya, dan masuk menfess, Nadia menulis pesan ingin mengundurkan diri dari Pentas Seni.",
        teacherPrompt:
          "Pertanyaan untuk kelas: \"Bagaimana cara kita membantu teman yang rasa percaya dirinya hancur akibat body shaming dan gosip di media sosial?\"",
        stats: { likes: 24, comments: 18, moodLabel: "Suasana: Kritis — Korban Ingin Mundur", moodClass: "mood-hot" },
        comments: [
          {
            author: "Nadia Kusuma",
            initials: "NK",
            avatarClass: "avatar-victim",
            text: "Kayaknya aku mundur aja dari tim tari 9A ya teman-teman... Maaf kalau penampilanku malah bikin malu kelas.",
            reactions: "😢 6",
            isNew: true
          }
        ],
        choices: [
          {
            key: "diamkan",
            icon: "😶",
            label: "Diamkan",
            title: "Diam saja dan biarkan tim mencari pengganti",
            desc: "Merasa sedih melihat Nadia mundur, tapi tidak melakukan tindakan apa pun.",
            impactLabel: "Korban Kehilangan Kesempatan",
            impactTone: "neutral",
            outcomeComment: {
              author: "Status Tim Tari",
              initials: "•••",
              avatarClass: "avatar-bystander",
              text: "Nadia keluar dari grup tim tari dan menolak tampil di acara sekolah.",
              reactions: "Mundur dari Pentas"
            },
            consequence:
              "Nadia kehilangan momen berharga masa sekolahnya dan membawa pulang rasa rendah diri akibat komentar jahat.",
            cyberbullyingTitle: "Dampak Akhir Cyberbullying: Trauma Citra Tubuh",
            cyberbullyingReason:
              "Body shaming yang dibiarkan membuat korban percaya bahwa dirinya hanya pantas bersembunyi dan tidak layak tampil di depan umum.",
            attitudeLesson:
              "Sikapmu: Kepedulian yang tidak disampaikan tidak dapat menolong teman yang sedang terpuruk."
          },
          {
            key: "nimbrung",
            icon: "😏",
            label: "Ikut Nimbrung",
            title: "Balas 'Bagus deh biar timnya lebih oke'",
            desc: "Menulis komentar menyetujui pengunduran diri Nadia.",
            impactLabel: "Kekerasan Verbal Berkelanjutan",
            impactTone: "danger",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-bully1",
              text: "Iya bagus deh kalau mundur, biar formasinya lebih oke.",
              reactions: "💔"
            },
            consequence:
              "Nadia langsung menghapus foto serta seluruh akun media sosialnya dan menangis di rumah.",
            cyberbullyingTitle: "Dampak Akhir Cyberbullying: Luka Emosional Berat",
            cyberbullyingReason:
              "Mengamini pengunduran diri korban setelah merundungnya adalah bentuk penolakan sosial yang sangat menyakitkan.",
            attitudeLesson:
              "Sikapmu: Tidak ada prestasi atau penampilan panggung yang sebanding dengan merusak kesehatan mental teman."
          },
          {
            key: "bela",
            icon: "🛡️",
            label: "Bela Korban",
            title: "Yakinkan Nadia bahwa tim membutuhkannya",
            desc: "Mengajak seluruh anggota tim 9A memberi dukungan agar Nadia tetap tampil percaya diri.",
            impactLabel: "Pemulihan Kepercayaan Diri",
            impactTone: "safe",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-student",
              text: "Jangan mundur Nad! Tim 9A nggak lengkap tanpa kamu. Gerakanmu keren banget dan kita semua bangga tampil bareng kamu Sabtu ini!",
              reactions: "❤️ 18"
            },
            consequence:
              "Anggota tim lainnya ikut membanjiri kolom komentar dengan dukungan. Nadia merasa dihargai dan kembali bersemangat latihan.",
            cyberbullyingTitle: "Kekuatan Dukungan Teman Sebaya",
            cyberbullyingReason:
              "Dukungan kolektif dari lingkungan terdekat mampu menetralkan suara negatif para perundung di media sosial.",
            attitudeLesson:
              "Sikapmu: Membantu korban melihat nilai dirinya adalah obat terbaik melawan body shaming."
          },
          {
            key: "laporkan",
            icon: "🚩",
            label: "Laporkan",
            title: "Temani Nadia melapor ke Guru BK & pembina pentas",
            desc: "Mengajak Nadia menyerahkan seluruh bukti komentar & menfess ke Guru BK untuk pemulihan.",
            impactLabel: "Penyelesaian Resmi & Aman",
            impactTone: "report",
            outcomeComment: {
              author: "Tindak Lanjut Sekolah",
              initials: "⚙️",
              avatarClass: "avatar-system",
              text: "Guru BK mendampingi Nadia serta memanggil pelaku body shaming dan admin menfess untuk pembinaan. Nadia tetap tampil di Pentas Seni.",
              reactions: "🛡️ Kasus Selesai"
            },
            consequence:
              "Pelaku mendapat pembinaan tentang bahaya body shaming, dan Nadia mendapat dukungan penuh dari sekolah untuk tampil percaya diri.",
            cyberbullyingTitle: "Mengapa Pendampingan Guru BK Penting?",
            cyberbullyingReason:
              "Penanganan oleh pihak sekolah memastikan pelaku bertanggung jawab atas perbuatannya dan korban memperoleh perlindungan psikologis.",
            attitudeLesson:
              "Sikapmu: Melapor bersama korban menciptakan lingkungan sekolah yang aman baik di dunia nyata maupun maya."
          }
        ]
      }
    ]
  },

  /* ========================================================================
   * KASUS 3: GAME & KOMUNITAS — DRAMA TURNAMEN E-SPORT FURQAN
   * ======================================================================== */
  {
    id: "furqan-esport",
    category: "Game & Komunitas",
    title: "Kekalahan Turnamen E-Sport Furqan",
    summary:
      "Furqan mengunggah permintaan maaf usai tim kelasnya kalah tipis di turnamen game sekolah. Komentar berubah menjadi makian kasar, pengucilan mabar, penyebaran data, dan akun parodi.",
    post: {
      author: "Furqan",
      initials: "F",
      handle: "@furqan.8c",
      time: "30 menit lalu • Grup Komunitas Game Sekolah",
      badge: "Turnamen Kelas",
      text: "GGWP buat pertandingan final tadi! Maaf banget teman-teman 8C di ronde terakhir aku kurang maksimal, jadi kalah tipis. Makasih buat dukungannya 🎮🙏",
      mediaIcon: "🏆",
      mediaTitle: "Cuplikan Skor Pertandingan (2 - 3)",
      mediaSubtitle: "“Lomba E-Sport Classmeeting Antar Kelas”"
    },
    stages: [
      {
        id: 1,
        topic: "Tahap 1: Caci Maki & Menyalahkan",
        questionTitle: "Komentar kasar menyalahkan Furqan sebagai 'beban tim'",
        context:
          "Meski Furqan sudah meminta maaf dengan sopan, beberapa siswa justru melampiaskan kekesalan dengan kata-kata kasar di kolom komentar.",
        teacherPrompt:
          "Pertanyaan untuk kelas: \"Apakah kalah dalam sebuah game atau lomba membuat seseorang pantas dimaki 'beban' atau 'tolol' di kolom komentar? Apa bedanya evaluasi main dengan perundungan?\"",
        stats: { likes: 12, comments: 4, moodLabel: "Suasana: Emosi & Menyalahkan", moodClass: "mood-warn" },
        comments: [
          {
            author: "Bagas_Pro",
            initials: "BP",
            avatarClass: "avatar-bully1",
            text: "GGWP apaan?! Lu tuh beban tim paling parah! Gara-gara lu doang kita kalah, main kok tolol banget sih 🤬",
            reactions: "😮 4 • 😂 3",
            isNew: true
          },
          {
            author: "Kevin_G",
            initials: "KG",
            avatarClass: "avatar-bully2",
            text: "Asli, mending pensiun aja dari game daripada bikin malu kelas!",
            reactions: "👍 3",
            isNew: true
          }
        ],
        choices: [
          {
            key: "diamkan",
            icon: "😶",
            label: "Diamkan",
            title: "Diamkan karena menganggap biasa di komunitas game",
            desc: "Mengira kata-kata kasar atau 'toxic' adalah hal normal setelah kalah bermain.",
            impactLabel: "Normalisasi Bahasa Kasar (Toxic)",
            impactTone: "neutral",
            outcomeComment: {
              author: "Situasi Utas (Kamu memilih diam)",
              initials: "•••",
              avatarClass: "avatar-bystander",
              text: "Tidak ada yang menegur kata kasar Bagas. Komentar menyalahkan terus bertambah dari akun lain.",
              reactions: "🤬 Makin kasar"
            },
            consequence:
              "Budaya 'toxic' dianggap wajar. Furqan terdiam melihat namanya disalahkan atas kekalahan satu tim.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Flaming / Makian Kasar)",
            cyberbullyingReason:
              "Menyerang seseorang dengan umpatan dan kata-kata kasar secara daring disebut flaming. Meskipun sering terjadi di komunitas game, umpatan yang menyasar pribadi tetap termasuk cyberbullying.",
            attitudeLesson:
              "Sikapmu: Hal yang sering terjadi di game belum tentu benar. Membiarkan 'toxic' merusak sportivitas dan menyakiti teman."
          },
          {
            key: "nimbrung",
            icon: "😏",
            label: "Ikut Nimbrung",
            title: "Ikut menyalahkan kesalahan Furqan",
            desc: "Menulis komentar 'Iya sih pas menit akhir blunder parah banget, kesel liatnya'.",
            impactLabel: "Mengeroyok Satu Pemain",
            impactTone: "danger",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-bully2",
              text: "Iya nih pas menit akhir blunder parah banget, bikin emosi aja 😤",
              reactions: "👍 5"
            },
            consequence:
              "Kemarahan seluruh penonton tertuju pada satu orang saja, padahal permainan dimainkan secara tim.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Scapegoating / Kambing Hitam)",
            cyberbullyingReason:
              "Menjadikan satu teman sebagai kambing hitam kekalahan tim dengan kata-kata merendahkan di depan umum termasuk pelecehan verbal.",
            attitudeLesson:
              "Sikapmu: Evaluasi permainan dilakukan secara internal dengan tenang, bukan menghakimi di kolom komentar publik."
          },
          {
            key: "bela",
            icon: "🛡️",
            label: "Bela Korban",
            title: "Ingatkan sportivitas tim & hentikan makian",
            desc: "Menegaskan bahwa menang dan kalah adalah tanggung jawab tim bersama, bukan satu orang.",
            impactLabel: "Menjaga Sportivitas",
            impactTone: "safe",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-student",
              text: "Namanya pertandingan tim, menang kalah bareng-bareng! Furqan udah berjuang sampai final, nggak usah pakai kata kasar gitu.",
              reactions: "❤️ 9"
            },
            consequence:
              "Beberapa anggota tim lainnya ikut menguatkan Furqan dan mengingatkan agar tetap menjunjung sportivitas classmeeting.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Flaming)",
            cyberbullyingReason:
              "Menggunakan kata-kata kasar dan menghina kecerdasan pemain di depan publik adalah flaming yang merusak mental korban.",
            attitudeLesson:
              "Sikapmu: Mengingatkan nilai sportivitas memutus kebiasaan menyalahkan satu orang."
          },
          {
            key: "laporkan",
            icon: "🚩",
            label: "Laporkan",
            title: "Laporkan komentar kasar ke admin grup & panitia lomba",
            desc: "Menandai komentar yang mengandung kata makian ke moderator komunitas sekolah.",
            impactLabel: "Penegakan Aturan Lomba",
            impactTone: "report",
            outcomeComment: {
              author: "Moderator Komunitas",
              initials: "⚙️",
              avatarClass: "avatar-system",
              text: "Komentar berkonten umpatan kasar dilaporkan kepada admin grup dan panitia classmeeting.",
              reactions: "🛡️ Terlapor"
            },
            consequence:
              "Panitia lomba mendapat sinyal adanya ucapan kasar yang melanggar aturan sportivitas peserta.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying?",
            cyberbullyingReason:
              "Umpatan kasar di ruang digital melanggar etika komunikasi dan ketentuan perilaku peserta turnamen sekolah.",
            attitudeLesson:
              "Sikapmu: Melaporkan perilaku toxic membantu membangun komunitas game sekolah yang lebih sehat."
          }
        ]
      },
      {
        id: 2,
        topic: "Tahap 2: Pengucilan dari Komunitas",
        questionTitle: "Ajakan memblokir Furqan dan melarangnya ikut bermain lagi",
        context:
          "Pelaku mulai mengajak siswa lain untuk mengeluarkan Furqan dari grup main bersama (mabar) dan melarangnya ikut kegiatan kelas.",
        teacherPrompt:
          "Pertanyaan untuk kelas: \"Bagaimana dampak pengucilan dari grup hobi atau pertemanan (exclusion) bagi seorang siswa di sekolah?\"",
        stats: { likes: 13, comments: 7, moodLabel: "Suasana: Pengucilan Komunitas", moodClass: "mood-hot" },
        comments: [
          {
            author: "Bagas_Pro",
            initials: "BP",
            avatarClass: "avatar-bully1",
            text: "Udah kick aja dia dari grup mabar 8C! Jangan pernah ajak dia main lagi atau masuk tim apa pun, skill nol.",
            reactions: "👍 5",
            isNew: true
          }
        ],
        choices: [
          {
            key: "diamkan",
            icon: "😶",
            label: "Diamkan",
            title: "Diamkan saja meski kamu juga ada di grup mabar",
            desc: "Memilih tidak membantah ajakan Bagas supaya posisimu di tim tetap aman.",
            impactLabel: "Furqan Dikeluarkan dari Grup",
            impactTone: "neutral",
            outcomeComment: {
              author: "Situasi Grup",
              initials: "•••",
              avatarClass: "avatar-bystander",
              text: "Tidak ada yang menolak ajakan Bagas. Furqan pun benar-benar dikeluarkan dari grup chat komunitas kelas.",
              reactions: "🚪 Dikeluarkan"
            },
            consequence:
              "Furqan kehilangan lingkaran pertemanan hobinya dan mulai merasa dijauhi saat jam istirahat.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Exclusion / Pengucilan)",
            cyberbullyingReason:
              "Mengajak orang lain mengeluarkan seseorang dari grup daring untuk menghukumnya secara sosial adalah bentuk exclusion (pengucilan).",
            attitudeLesson:
              "Sikapmu: Diam karena takut posisi sendiri membuat budaya main kuasa (intimidasi) semakin kuat."
          },
          {
            key: "nimbrung",
            icon: "😏",
            label: "Ikut Nimbrung",
            title: "Setuju untuk mengeluarkan Furqan dari grup",
            desc: "Membalas 'Iya kick aja sementara biar belajar dulu'.",
            impactLabel: "Ikut Mengucilkan Teman",
            impactTone: "danger",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-bully2",
              text: "Bener, keluarin aja dulu dari grup mabar.",
              reactions: "👍 4"
            },
            consequence:
              "Keputusan mengucilkan Furqan tampak mendapat persetujuan mayoritas, sehingga Furqan merasa benar-benar tidak diterima.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Exclusion)",
            cyberbullyingReason:
              "Menyingkirkan teman dari pergaulan kelas hanya karena hasil permainan melanggar prinsip pertemanan inklusif dan termasuk perundungan sosial.",
            attitudeLesson:
              "Sikapmu: Hobi dan game seharusnya mempererat pertemanan, bukan alasan untuk membuang teman."
          },
          {
            key: "bela",
            icon: "🛡️",
            label: "Bela Korban",
            title: "Tolak ajakan kick & ajak tetap bermain bersama",
            desc: "Menegaskan bahwa grup mabar terbuka untuk semua teman kelas, bukan tempat menghakimi skill.",
            impactLabel: "Menjaga Grup Tetap Inklusif",
            impactTone: "safe",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-student",
              text: "Jangan main kick-kick gitu dong, kita satu kelas! Kalah itu wajar, tetap seru-seruan bareng aja di grup.",
              reactions: "❤️ 10"
            },
            consequence:
              "Teman-teman lain sepakat untuk tidak mengeluarkan Furqan dan mengingatkan Bagas agar tidak berlebihan.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Exclusion)",
            cyberbullyingReason:
              "Menggunakan pengaruh di grup chat untuk memboikot seorang teman adalah pengucilan digital yang berdampak pada relasi sosial sehari-hari.",
            attitudeLesson:
              "Sikapmu: Menolak pengucilan menjaga agar tidak ada siswa yang terasing di kelasnya sendiri."
          },
          {
            key: "laporkan",
            icon: "🚩",
            label: "Laporkan",
            title: "Laporkan tindakan intimidasi grup ke ketua kelas & wali kelas",
            desc: "Menyampaikan ke ketua kelas dan guru pendamping bahwa ada ajakan pengucilan.",
            impactLabel: "Mediasi oleh Pengurus Kelas",
            impactTone: "report",
            outcomeComment: {
              author: "Tindakan Pengurus Kelas",
              initials: "⚙️",
              avatarClass: "avatar-system",
              text: "Ketua kelas dan wali kelas menerima laporan rencana pengucilan dan melarang pemboikotan anggota kelas.",
              reactions: "🛡️ Dicegah"
            },
            consequence:
              "Aksi mengeluarkan Furqan dibatalkan dan pengurus kelas menegaskan aturan anti-perundungan di semua grup kelas.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying?",
            cyberbullyingReason:
              "Pemboikotan teman di grup yang membawa nama kelas termasuk perundungan sosial yang perlu ditangani pengurus kelas atau guru.",
            attitudeLesson:
              "Sikapmu: Melibatkan ketua kelas atau wali kelas sangat efektif menghentikan pengucilan di grup sekolah."
          }
        ]
      },
      {
        id: 3,
        topic: "Tahap 3: Ajakan Serbu Akun (Brigading)",
        questionTitle: "Pelaku menyebar akun pribadi & mengajak siswa lain menyerang DM",
        context:
          "Bagas membagikan tangkapan layar profil akun pribadi Furqan beserta info kelasnya, lalu mengajak orang lain mengirim pesan teror ke DM Furqan.",
        teacherPrompt:
          "Pertanyaan untuk kelas: \"Mengapa mengajak orang lain beramai-ramai membanjiri DM seseorang (brigading/raid) sangat berbahaya bagi korban?\"",
        stats: { likes: 14, comments: 10, moodLabel: "Suasana: Ajakan Serangan Massal", moodClass: "mood-hot" },
        comments: [
          {
            author: "Kevin_G",
            initials: "KG",
            avatarClass: "avatar-bully2",
            text: "Nih akun pribadinya @furqan.muslim_09 kelas 9A! Serbu aja DM-nya rame-rame biar kapok nggak usah main lagi 🔥",
            reactions: "🔥 5 • 😮 4",
            isNew: true
          }
        ],
        choices: [
          {
            key: "diamkan",
            icon: "😶",
            label: "Diamkan",
            title: "Diamkan karena bukan akunmu yang disasar",
            desc: "Tidak ikut menyerang DM, tapi juga tidak menegur atau melaporkan ajakan itu.",
            impactLabel: "Kotak Masuk Korban Diserbu",
            impactTone: "neutral",
            outcomeComment: {
              author: "Situasi Utas (Kamu memilih diam)",
              initials: "•••",
              avatarClass: "avatar-bystander",
              text: "Puluhan pesan kasar mulai masuk ke DM Furqan dari akun-akun yang bahkan tidak ia kenal.",
              reactions: "📩 25+ DM Kasar"
            },
            consequence:
              "Furqan kewalahan menerima teror pesan tanpa henti di ponselnya sepanjang malam.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Cyberstalking & Brigading)",
            cyberbullyingReason:
              "Mengajak massa untuk menyerang akun pribadi korban (brigading) dan membocorkan identitas kelas/akunnya termasuk pelecehan terorganisir dan intimidasi serius.",
            attitudeLesson:
              "Sikapmu: Diam saat melihat ajakan serangan massal membuat korban menanggung teror sendirian."
          },
          {
            key: "nimbrung",
            icon: "😏",
            label: "Ikut Nimbrung",
            title: "Ikut mengirim pesan sindiran ke DM Furqan",
            desc: "Ikut mengirim stiker atau kata sindiran ke DM pribadi Furqan.",
            impactLabel: "Terlibat Teror Digital",
            impactTone: "danger",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-bully1",
              text: "Ikut kirim pesan ke DM: 'Makanya latihan dulu bro sebelum ikut lomba 😂'",
              reactions: "📩 Terkirim"
            },
            consequence:
              "Pesanmu menjadi bagian dari puluhan notifikasi menyakitkan yang membuat Furqan ketakutan membuka ponselnya.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Harassment Massal)",
            cyberbullyingReason:
              "Mengirim pesan mengejek ke ruang pribadi (DM) secara beramai-ramai menyebabkan rasa terancam dan cemas berat pada korban.",
            attitudeLesson:
              "Sikapmu: Menyerang langsung ruang pribadi seseorang di luar topik pertandingan adalah bentuk teror digital."
          },
          {
            key: "bela",
            icon: "🛡️",
            label: "Bela Korban",
            title: "Tegur ajakan serbu akun & sarankan Furqan batasi DM",
            desc: "Menolak ajakan brigading di komentar dan mengingatkan Furqan mengaktifkan privasi akun.",
            impactLabel: "Melindungi Ruang Pribadi Korban",
            impactTone: "safe",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-student",
              text: "Hentikan! Ngajak orang nyerbu DM pribadi itu perundungan berat, bukan urusan game lagi. Furqan, matiin dulu komentar & DM dari orang asing ya.",
              reactions: "❤️ 11"
            },
            consequence:
              "Beberapa pembaca mengurungkan niat mengirim DM, dan Furqan langsung membatasi pesan masuk atas saranmu.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Brigading & Doxing Ringan)",
            cyberbullyingReason:
              "Membagikan informasi target untuk diserang bersama-sama di internet termasuk pelanggaran serius terhadap keamanan digital.",
            attitudeLesson:
              "Sikapmu: Memberi tahu langkah teknis pengamanan akun (membatasi DM/blokir) sangat membantu korban secara langsung."
          },
          {
            key: "laporkan",
            icon: "🚩",
            label: "Laporkan",
            title: "Report komentar ajakan serbu & laporkan ke Guru BK",
            desc: "Segera melaporkan ajakan penyerangan akun ke platform dan pihak sekolah.",
            impactLabel: "Tindakan Pengamanan Cepat",
            impactTone: "report",
            outcomeComment: {
              author: "Sistem & Sekolah",
              initials: "⚙️",
              avatarClass: "avatar-system",
              text: "Komentar ajakan brigading dihapus oleh sistem karena melanggar aturan pelecehan terorganisir. Bukti diteruskan ke Guru BK.",
              reactions: "🛡️ Komentar Dihapus"
            },
            consequence:
              "Komentar Kevin dihapus sehingga akun Furqan berhenti diserbu penonton baru.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying?",
            cyberbullyingReason:
              "Ajakan menyerang atau mengganggu akun pribadi orang lain secara massal dilarang keras oleh platform media sosial maupun tata tertib sekolah.",
            attitudeLesson:
              "Sikapmu: Segera memutus link/ajakan serangan melindungi korban dari gelombang teror berikutnya."
          }
        ]
      },
      {
        id: 4,
        topic: "Tahap 4: Akun Parodi / Palsu",
        questionTitle: "Muncul akun palsu memakai foto Furqan untuk mengejeknya",
        context:
          "Seseorang membuat akun tiruan bernama @furqan_muslim dengan foto wajah Furqan dan menuliskan komentar-komentar memalukan seolah-olah itu dirinya.",
        teacherPrompt:
          "Pertanyaan untuk kelas: \"Kenapa membuat akun palsu/parodi dengan nama dan foto teman untuk memalukannya (impersonation) sangat berbahaya?\"",
        stats: { likes: 15, comments: 14, moodLabel: "Suasana: Peniruan Identitas (Impersonation)", moodClass: "mood-hot" },
        comments: [
          {
            author: "Furqan_Muslim",
            initials: "FM",
            avatarClass: "avatar-bully1",
            text: "Halo semuanya, aku emang noob banget nih nggak pantes main game lagi, tolong ajarin dong wkwk 🤡",
            reactions: "😂 8",
            isNew: true
          }
        ],
        choices: [
          {
            key: "diamkan",
            icon: "😶",
            label: "Diamkan",
            title: "Diamkan karena mengira itu cuma akun bercanda",
            desc: "Melihat akun palsu itu lalu tertawa kecil tanpa melaporkannya.",
            impactLabel: "Akun Palsu Terus Beroperasi",
            impactTone: "neutral",
            outcomeComment: {
              author: "Situasi Utas (Kamu memilih diam)",
              initials: "•••",
              avatarClass: "avatar-bystander",
              text: "Akun palsu mulai mengirim komentar aneh di postingan guru dan siswa lain memakai wajah Furqan.",
              reactions: "⚠️ Salah paham"
            },
            consequence:
              "Orang lain yang tidak tahu mengira komentar memalukan itu benar-benar ditulis oleh Furqan asli.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Impersonation / Peniruan Akun)",
            cyberbullyingReason:
              "Membuat akun palsu menggunakan identitas dan foto orang lain untuk merusak nama baiknya disebut impersonation. Ini melanggar hukum privasi dan pedoman platform.",
            attitudeLesson:
              "Sikapmu: Akun palsu sering disalahgunakan untuk memfitnah korban lebih jauh jika tidak segera dilaporkan."
          },
          {
            key: "nimbrung",
            icon: "😏",
            label: "Ikut Nimbrung",
            title: "Follow & balas komentar akun palsu itu",
            desc: "Ikut meramaikan kolom komentar akun palsu supaya terlihat lucu.",
            impactLabel: "Memperkuat Akun Peniru",
            impactTone: "danger",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-bully2",
              text: "Wkwk jujur banget bang akunnya 😂 auto follow!",
              reactions: "😂 4"
            },
            consequence:
              "Interaksimu membuat algoritma mempromosikan akun palsu tersebut ke lebih banyak teman sekolah.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Impersonation)",
            cyberbullyingReason:
              "Mendukung atau mem-follow akun penghinaan membuat pembuatnya terus memproduksi konten yang merendahkan martabat korban.",
            attitudeLesson:
              "Sikapmu: Jangan pernah memberi panggung (interaksi/follow) pada akun perundungan."
          },
          {
            key: "bela",
            icon: "🛡️",
            label: "Bela Korban",
            title: "Klarifikasi bahwa itu akun palsu & ajak orang jangan percaya",
            desc: "Mengingatkan di kolom komentar bahwa akun @Furqan_Beban adalah akun palsu peniru identitas.",
            impactLabel: "Meluruskan Identitas Korban",
            impactTone: "safe",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-student",
              text: "Hati-hati, ini AKUN PALSU yang nyamar pakai foto Dimas! Jangan di-follow atau dilayani, ayo bantu report bareng-bareng.",
              reactions: "❤️ 12"
            },
            consequence:
              "Teman-teman lain langsung tahu bahwa akun tersebut palsu dan berhenti menertawakannya.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Impersonation)",
            cyberbullyingReason:
              "Menggunakan identitas orang lain tanpa izin untuk mempermalukannya termasuk kejahatan siber ringan dan cyberbullying.",
            attitudeLesson:
              "Sikapmu: Mengajak teman tidak berinteraksi dan bersama-sama melapor efektif mematikan akun palsu."
          },
          {
            key: "laporkan",
            icon: "🚩",
            label: "Laporkan",
            title: "Laporkan akun tiruan (Impersonation) & beri bukti ke Furqan",
            desc: "Memilih kategori laporan 'Peniruan Identitas' pada platform agar akun segera diblokir.",
            impactLabel: "Penghapusan Akun Tiruan",
            impactTone: "report",
            outcomeComment: {
              author: "Sistem Keamanan Platform",
              initials: "⚙️",
              avatarClass: "avatar-system",
              text: "Akun tiruan @Furqan_Beban8C dinonaktifkan karena melanggar kebijakan peniruan identitas.",
              reactions: "🛡️ Akun Dibekukan"
            },
            consequence:
              "Akun palsu berhasil ditutup sebelum menyebar komentar fitnah ke tempat lain.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Impersonation)",
            cyberbullyingReason:
              "Setiap platform memiliki laporan khusus untuk akun tiruan karena sangat berbahaya bagi reputasi dan keamanan pengguna.",
            attitudeLesson:
              "Sikapmu: Menggunakan kategori laporan yang tepat mempercepat tindakan penghapusan akun palsu."
          }
        ]
      },
      {
        id: 5,
        topic: "Tahap 5: Titik Kritis & Pemulihan",
        questionTitle: "Furqan menyalahkan diri sendiri dan ingin menarik diri dari kelas",
        context:
          "Setelah dimaki, dikucilkan dari grup, diserbu DM, dan ditiru akun palsu, Furqan menulis komentar penutup penuh penyesalan dan berniat menjauhi teman-temannya.",
        teacherPrompt:
          "Pertanyaan untuk kelas: \"Apakah kekalahan di turnamen sekolah layak dibayar dengan rusaknya pertemanan? Bagaimana cara kita memperbaiki suasana kelas setelah kejadian ini?\"",
        stats: { likes: 13, comments: 17, moodLabel: "Suasana: Kritis — Korban Terpukul", moodClass: "mood-hot" },
        comments: [
          {
            author: "Furqan Mubarak",
            initials: "FM",
            avatarClass: "avatar-victim",
            text: "Sekali lagi maaf ya semuanya, mungkin aku memang nggak cocok gabung di kegiatan kelas 8C. Mulai besok aku nggak ikut kumpul-kumpul lagi...",
            reactions: "😢 5",
            isNew: true
          }
        ],
        choices: [
          {
            key: "diamkan",
            icon: "😶",
            label: "Diamkan",
            title: "Biarkan saja, nanti juga lupa sendiri",
            desc: "Berpikir masalah game akan mereda dengan sendirinya tanpa perlu bicara.",
            impactLabel: "Jarak Pertemanan Melebar",
            impactTone: "neutral",
            outcomeComment: {
              author: "Situasi Kelas",
              initials: "•••",
              avatarClass: "avatar-bystander",
              text: "Keesokan harinya di kelas, Furqan duduk menyendiri dan menolak diajak kerja kelompok.",
              reactions: "Menarik diri"
            },
            consequence:
              "Luka dari komentar tidak hilang begitu saja. Furqan merasa tidak lagi diterima di kelasnya sendiri.",
            cyberbullyingTitle: "Dampak Akhir Cyberbullying: Isolasi di Sekolah Nyata",
            cyberbullyingReason:
              "Perundungan yang berawal dari game sering berlanjut menjadi canggung dan terisolasi saat bertemu langsung di kelas.",
            attitudeLesson:
              "Sikapmu: Konflik tidak selesai dengan sendirinya jika korban belum mendapat dukungan pemulihan."
          },
          {
            key: "nimbrung",
            icon: "😏",
            label: "Ikut Nimbrung",
            title: "Balas 'Yaudah sih emang salah lu sendiri'",
            desc: "Tetap menyalahkan Furqan padahal ia sudah meminta maaf.",
            impactLabel: "Memutus Hubungan Pertemanan",
            impactTone: "danger",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-bully1",
              text: "Yaudah sih bagus kalau sadar diri, emang salah lu juga.",
              reactions: "💔"
            },
            consequence:
              "Furqan menutup seluruh akses komunikasinya dan orang tuanya akhirnya meminta pihak sekolah turun tangan karena anaknya enggan masuk kelas.",
            cyberbullyingTitle: "Dampak Akhir Cyberbullying: Penolakan Sosial & Stres",
            cyberbullyingReason:
              "Menolak permintaan maaf korban dengan kalimat menyalahkan memperdalam trauma dan merusak lingkungan belajar.",
            attitudeLesson:
              "Sikapmu: Empati jauh lebih penting daripada ego memenangkan sebuah permainan."
          },
          {
            key: "bela",
            icon: "🛡️",
            label: "Bela Korban",
            title: "Kuatkan Furqan & ajak tim meminta maaf atas komentar kasar",
            desc: "Menegaskan bahwa Furqan bagian penting dari 8C dan kalah menang hal biasa.",
            impactLabel: "Rekonsiliasi & Semangat Kelas",
            impactTone: "safe",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-student",
              text: "Nggak ada yang perlu minta maaf karena kalah lomba, Qan! Kamu tetap teman kita di 8C. Besok kumpul istirahat bareng lagi ya!",
              reactions: "❤️ 16"
            },
            consequence:
              "Teman-teman kelas ikut merangkul Furqan kembali. Suasana kelas mencair dan Furqan tidak jadi menarik diri.",
            cyberbullyingTitle: "Pemulihan Komunitas Setelah Cyberbullying",
            cyberbullyingReason:
              "Menerima kembali korban secara terbuka memutus efek pengucilan dan mengembalikan rasa aman di kelas.",
            attitudeLesson:
              "Sikapmu: Satu ajakan tulus membuat teman merasa tetap berharga di luar hasil pertandingan."
          },
          {
            key: "laporkan",
            icon: "🚩",
            label: "Laporkan",
            title: "Ajak Furqan bicara & laporkan seluruh bukti ke Wali Kelas/BK",
            desc: "Menyerahkan bukti makian, ajakan serbu DM, dan akun palsu ke guru agar ada pembinaan kelas.",
            impactLabel: "Pembinaan & Perdamaian Kelas",
            impactTone: "report",
            outcomeComment: {
              author: "Tindak Lanjut Wali Kelas & BK",
              initials: "⚙️",
              avatarClass: "avatar-system",
              text: "Wali kelas dan Guru BK mengadakan sesi mediasi kelas 8C tentang sportivitas dan etika digital. Pelaku meminta maaf kepada Furqan.",
              reactions: "🛡️ Masalah Diselesaikan"
            },
            consequence:
              "Kelas 8C mendapat pembinaan bersama sehingga tidak ada lagi saling menyalahkan atau teror digital di turnamen berikutnya.",
            cyberbullyingTitle: "Mengapa Mediasi Sekolah Penting?",
            cyberbullyingReason:
              "Ketika perundungan melibatkan banyak pihak (grup mabar, DM, akun palsu), mediasi guru membantu memulihkan keadilan bagi korban dan memberi efek jera bagi pelaku.",
            attitudeLesson:
              "Sikapmu: Melaporkan bukan untuk balas dendam, melainkan memulihkan keadilan dan keamanan kelas."
          }
        ]
      }
    ]
  },

  /* ========================================================================
   * KASUS 4: OPINI & DOXING — TULISAN KEBERSIHAN KANTIN SINTA
   * ======================================================================== */
  {
    id: "sinta-opini",
    category: "Opini & Privasi",
    title: "Opini Kebersihan Kantin Sinta",
    summary:
      "Sinta mengunggah ajakan mengurangi sampah plastik di kantin sekolah. Perbedaan pendapat berubah menjadi serangan pribadi, fitnah, boikot, dan penyebaran nomor WA tanpa izin.",
    post: {
      author: "Sinta Maharani",
      initials: "SM",
      handle: "@sinta.osis",
      time: "1 jam lalu • Forum Aspirasi Siswa",
      badge: "Opini Siswa",
      text: "Yuk biasakan bawa botol minum dan kotak makan sendiri ke kantin biar sampah plastik sekolah kita berkurang! Kecil dampaknya kalau sendiri, besar kalau bareng-bareng 🌱♻️",
      mediaIcon: "📄",
      mediaTitle: "Infografis: Kantin Bebas Sampah Plastik",
      mediaSubtitle: "“Kampanye Peduli Lingkungan Sekolah”"
    },
    stages: [
      {
        id: 1,
        topic: "Tahap 1: Sindiran 'Cari Muka'",
        questionTitle: "Ajakan baik disambut sindiran yang merendahkan niat Sinta",
        context:
          "Alih-alih berdiskusi soal ide pengurangan plastik, komentar pertama langsung menuduh Sinta sok pintar dan mencari perhatian guru.",
        teacherPrompt:
          "Pertanyaan untuk kelas: \"Bagaimana membedakan kritik terhadap ide/program dengan serangan yang menjatuhkan niat dan pribadi orang yang berpendapat?\"",
        stats: { likes: 19, comments: 4, moodLabel: "Suasana: Mulai Sinis", moodClass: "mood-warn" },
        comments: [
          {
            author: "Laras_9B",
            initials: "LB",
            avatarClass: "avatar-bystander",
            text: "Ide bagus nih, mulai minggu depan aku coba bawa tumbler ke sekolah 👍",
            reactions: "❤️ 5",
            isNew: false
          },
          {
            author: "Raka_P",
            initials: "RP",
            avatarClass: "avatar-bully1",
            text: "Halah sok peduli lingkungan segala, paling cuma cari muka sama guru biar nilai sikapnya bagus 🙄",
            reactions: "😂 4 • 👍 3",
            isNew: true
          }
        ],
        choices: [
          {
            key: "diamkan",
            icon: "😶",
            label: "Diamkan",
            title: "Diamkan saja karena menganggap beda pendapat itu biasa",
            desc: "Membaca sindiran Raka lalu melewatinya tanpa berkomentar.",
            impactLabel: "Ruang Diskusi Mulai Tidak Aman",
            impactTone: "neutral",
            outcomeComment: {
              author: "Situasi Utas (Kamu memilih diam)",
              initials: "•••",
              avatarClass: "avatar-bystander",
              text: "Komentar positif mulai berkurang karena siswa lain takut ikut disindir 'cari muka' jika mendukung Sinta.",
              reactions: "👀 Sepi dukungan"
            },
            consequence:
              "Siswa lain jadi ragu menyuarakan pendapat baik karena takut diserang secara sinis.",
            cyberbullyingTitle: "Kenapa Ini Mengarah ke Cyberbullying? (Ad Hominem / Meremehkan)",
            cyberbullyingReason:
              "Menyerang motif pribadi ('cari muka') alih-alih membahas isi gagasan membuat ruang diskusi menjadi beracun dan menekan kebebasan berpendapat siswa.",
            attitudeLesson:
              "Sikapmu: Jika komentar sinis mendominasi tanpa perimbangan, ide-ide positif di sekolah mudah padam."
          },
          {
            key: "nimbrung",
            icon: "😏",
            label: "Ikut Nimbrung",
            title: "Ikut menyindir Sinta 'sok aktivis'",
            desc: "Menulis komentar 'Iya nih ribet amat cuma beli jajan doang 😅'.",
            impactLabel: "Menyerang Inisiatif Positif",
            impactTone: "danger",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-bully2",
              text: "Iya ribet amat sih, sok aktivis banget padahal cuma jajan di kantin 😅",
              reactions: "😂 4"
            },
            consequence:
              "Sinta mulai diserang dari dua arah dan diskusi sehat tentang kebersihan kantin berubah menjadi ejekan pribadi.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Mocking / Cemoohan)",
            cyberbullyingReason:
              "Melabeli teman yang berpendapat positif sebagai 'sok' dan menjadikannya bahan tertawaan adalah bentuk pelecehan verbal di forum publik.",
            attitudeLesson:
              "Sikapmu: Tidak setuju dengan sebuah ide boleh disampaikan dengan sopan, tanpa mencemooh orangnya."
          },
          {
            key: "bela",
            icon: "🛡️",
            label: "Bela Korban",
            title: "Dukung ide Sinta & ajak diskusi secara sehat",
            desc: "Mengapresiasi pesan baik Sinta dan mengingatkan agar komentar fokus ke isi gagasan.",
            impactLabel: "Menjaga Diskusi Tetap Sehat",
            impactTone: "safe",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-student",
              text: "Idenya bermanfaat kok buat kebersihan sekolah kita. Kalau ada masukan soal pelaksanaannya, yuk bahas idenya aja tanpa nuduh cari muka!",
              reactions: "❤️ 9"
            },
            consequence:
              "Komentarmu mengembalikan arah diskusi ke topik kebersihan kantin dan mendorong siswa lain ikut berpendapat dengan sopan.",
            cyberbullyingTitle: "Etika Berpendapat vs Cyberbullying",
            cyberbullyingReason:
              "Kritik sehat membahas solusi dan kendala gagasan; cyberbullying menyerang karakter dan niat pribadi pembuat opini.",
            attitudeLesson:
              "Sikapmu: Membela ruang diskusi yang sehat melindungi hak setiap siswa untuk menyampaikan gagasan."
          },
          {
            key: "laporkan",
            icon: "🚩",
            label: "Laporkan",
            title: "Tandai komentar provokatif ke moderator forum sekolah",
            desc: "Melaporkan komentar yang menyerang pribadi agar moderator forum mengingatkan etika diskusi.",
            impactLabel: "Moderasi Forum Berjalan",
            impactTone: "report",
            outcomeComment: {
              author: "Moderator Forum Aspirasi",
              initials: "⚙️",
              avatarClass: "avatar-system",
              text: "Moderator menandai komentar Raka dan mengingatkan anggota forum agar berdiskusi tanpa menyerang pribadi.",
              reactions: "🛡️ Diingatkan"
            },
            consequence:
              "Forum aspirasi mendapat pengingat aturan diskusi sehingga suasana tetap tertib.",
            cyberbullyingTitle: "Kenapa Perlu Moderasi Komentar?",
            cyberbullyingReason:
              "Komentar provokatif yang menyerang pribadi di forum sekolah dapat memicu perundungan berantai jika dibiarkan.",
            attitudeLesson:
              "Sikapmu: Memanfaatkan moderator forum menjaga agar ruang aspirasi tetap aman bagi semua."
          }
        ]
      },
      {
        id: 2,
        topic: "Tahap 2: Fitnah Munafik",
        questionTitle: "Muncul tuduhan palsu untuk menjatuhkan kredibilitas Sinta",
        context:
          "Komentar makin panas: akun lain menuduh Sinta pernah membuang sampah sembarangan dan menyebutnya munafik.",
        teacherPrompt:
          "Pertanyaan untuk kelas: \"Mengapa menuduh seseorang 'munafik' dengan cerita bohong di kolom komentar sering dipakai untuk membungkam pendapatnya?\"",
        stats: { likes: 20, comments: 8, moodLabel: "Suasana: Fitnah & Serangan Pribadi", moodClass: "mood-hot" },
        comments: [
          {
            author: "Dina_S9",
            initials: "DS",
            avatarClass: "avatar-bully2",
            text: "Alah munafik banget, kemarin katanya dia sendiri buang bungkus es di taman belakang tuh! Jangan percaya pencitraannya 🤢",
            reactions: "😮 6 • 👍 4",
            isNew: true
          }
        ],
        choices: [
          {
            key: "diamkan",
            icon: "😶",
            label: "Diamkan",
            title: "Diamkan karena tidak tahu kejadian sebenarnya",
            desc: "Memilih tidak ikut campur karena tidak yakin apakah tuduhan Dina benar atau salah.",
            impactLabel: "Fitnah Dianggap Kebenaran",
            impactTone: "neutral",
            outcomeComment: {
              author: "Situasi Utas (Kamu memilih diam)",
              initials: "•••",
              avatarClass: "avatar-bystander",
              text: "Tuduhan 'munafik' mulai menyebar dan banyak pembaca langsung percaya tanpa meminta bukti.",
              reactions: "😡 +5"
            },
            consequence:
              "Reputasi Sinta tercoreng oleh cerita yang belum tentu benar, dan fokus kampanye lingkungan pun hilang.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Denigration / Fitnah)",
            cyberbullyingReason:
              "Melontarkan tuduhan memalukan tanpa bukti untuk merusak kepercayaan orang lain terhadap korban adalah pencemaran nama baik (denigration).",
            attitudeLesson:
              "Sikapmu: Meski tidak tahu faktanya, kamu tetap bisa mengingatkan agar tidak menyebar tuduhan tanpa bukti."
          },
          {
            key: "nimbrung",
            icon: "😏",
            label: "Ikut Nimbrung",
            title: "Ikut berkomentar 'Wah beneran nih? Parah sih'",
            desc: "Menanggapi gosip Dina seolah-olah tuduhan itu sudah pasti terjadi.",
            impactLabel: "Memperkuat Pencemaran Nama Baik",
            impactTone: "danger",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-bully2",
              text: "Wah seriusan nih? Parah banget kalau beneran munafik gitu 😬",
              reactions: "😮 5"
            },
            consequence:
              "Komentarmu membuat pembaca lain makin yakin bahwa Sinta berbohong, memperbesar gelombang hujatan.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Penyebaran Fitnah)",
            cyberbullyingReason:
              "Mempercayai dan mengulang tuduhan yang belum diverifikasi ikut menghancurkan nama baik teman di ruang digital.",
            attitudeLesson:
              "Sikapmu: Selalu cek fakta (tabayyun/verifikasi) sebelum bereaksi terhadap tuduhan di internet."
          },
          {
            key: "bela",
            icon: "🛡️",
            label: "Bela Korban",
            title: "Minta hentikan tuduhan tanpa bukti & fokus ke pesan baiknya",
            desc: "Mengingatkan agar tidak menyebar cerita yang belum tentu benar dan tetap menghargai Sinta.",
            impactLabel: "Menangkal Hoaks & Fitnah",
            impactTone: "safe",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-student",
              text: "Jangan nyebar tuduhan 'katanya-katanya' tanpa bukti dong, itu fitnah. Kalaupun ada salah, bisa ditegur baik-baik, bukan dipermalukan di sini.",
              reactions: "❤️ 11"
            },
            consequence:
              "Pembaca mulai sadar bahwa komentar Dina hanya bermodal 'katanya', sehingga fitnah berhenti meluas.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Denigration)",
            cyberbullyingReason:
              "Menggunakan kata 'katanya' untuk menjatuhkan reputasi orang lain di media sosial adalah pola umum penyebaran fitnah digital.",
            attitudeLesson:
              "Sikapmu: Menuntut kejelasan fakta mencegah fitnah menguasai kolom komentar."
          },
          {
            key: "laporkan",
            icon: "🚩",
            label: "Laporkan",
            title: "Simpan screenshot fitnah & laporkan ke pembina OSIS/moderator",
            desc: "Mengambil bukti komentar fitnah agar pembina dapat meluruskan situasi.",
            impactLabel: "Dokumentasi Bukti Fitnah",
            impactTone: "report",
            outcomeComment: {
              author: "Sistem & Pembina OSIS",
              initials: "⚙️",
              avatarClass: "avatar-system",
              text: "Komentar fitnah dicatat oleh pembina OSIS dan ditandai untuk klarifikasi.",
              reactions: "🛡️ Terdokumentasi"
            },
            consequence:
              "Pembina memiliki bukti lengkap jika tuduhan tersebut perlu diklarifikasi secara resmi.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying?",
            cyberbullyingReason:
              "Pencemaran nama baik secara terbuka termasuk pelanggaran etika digital dan aturan sekolah.",
            attitudeLesson:
              "Sikapmu: Bukti screenshot melindungi korban ketika pelaku mencoba mengelak."
          }
        ]
      },
      {
        id: 3,
        topic: "Tahap 3: Boikot & Intimidasi",
        questionTitle: "Pelaku mengajak siswa memboikot program dan mematikan ruang opini",
        context:
          "Raka dan Dina mengajak teman-teman seangkatan menyerbu postingan Sinta dengan komentar penolakan agar kolom komentarnya ditutup.",
        teacherPrompt:
          "Pertanyaan untuk kelas: \"Apa dampak jangka panjang jika siswa yang menyampaikan ide baik selalu dibungkam dengan serangan komentar massal?\"",
        stats: { likes: 21, comments: 12, moodLabel: "Suasana: Intimidasi & Boikot", moodClass: "mood-hot" },
        comments: [
          {
            author: "Raka_P",
            initials: "RP",
            avatarClass: "avatar-bully1",
            text: "Besok nggak usah ada yang dukung program dia! Ayo komen spam 'GAGAL' di sini sampai dia tutup akun sekalian 👎👎",
            reactions: "👎 6",
            isNew: true
          }
        ],
        choices: [
          {
            key: "diamkan",
            icon: "😶",
            label: "Diamkan",
            title: "Diamkan karena takut ikut diboikot teman",
            desc: "Melihat ajakan spam komentar tapi memilih mundur diam-diam.",
            impactLabel: "Intimidasi Berhasil Menekan Forum",
            impactTone: "neutral",
            outcomeComment: {
              author: "Situasi Utas (Kamu memilih diam)",
              initials: "•••",
              avatarClass: "avatar-bystander",
              text: "Komentar spam berisi kata-kata penolakan mulai membanjiri postingan Sinta.",
              reactions: "👎 +12 spam"
            },
            consequence:
              "Sinta merasa usahanya tidak dihargai sama sekali dan ketakutan melihat derasnya komentar negatif.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Harassment & Pembungkaman)",
            cyberbullyingReason:
              "Mengorganisir spam untuk memaksa seseorang menutup akun atau mundur dari kegiatan termasuk bentuk intimidasi daring.",
            attitudeLesson:
              "Sikapmu: Diam saat intimidasi terjadi membuat kelompok perundung merasa paling berkuasa."
          },
          {
            key: "nimbrung",
            icon: "😏",
            label: "Ikut Nimbrung",
            title: "Ikut mengirim komentar spam '👎'",
            desc: "Menulis komentar singkat ikut meramaikan spam penolakan.",
            impactLabel: "Bagian dari Spam Intimidasi",
            impactTone: "danger",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-bully2",
              text: "👎👎👎",
              reactions: "👎 3"
            },
            consequence:
              "Tindakanmu memperbesar serangan spam sehingga opini positif tenggelam seluruhnya.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Spamming / Trolling)",
            cyberbullyingReason:
              "Membanjiri kolom komentar dengan pesan ejekan atau penolakan berulang-ulang bertujuan menyakiti mental pemilik akun.",
            attitudeLesson:
              "Sikapmu: Satu emoji negatif dalam gelombang spam tetap menambah tekanan berat bagi korban."
          },
          {
            key: "bela",
            icon: "🛡️",
            label: "Bela Korban",
            title: "Tolak aksi spam & beri dukungan terbuka untuk Sinta",
            desc: "Menegur aksi spam sebagai sikap tidak dewasa dan tetap mendukung kampanye bersih.",
            impactLabel: "Melawan Pembungkaman",
            impactTone: "safe",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-student",
              text: "Ngajak spam sampai nyuruh tutup akun itu tindakan bullying, bukan diskusi! Aku tetap dukung program kantin bersih ini, semangat Sin!",
              reactions: "❤️ 13"
            },
            consequence:
              "Dukunganmu memicu siswa lain yang peduli lingkungan untuk ikut berkomentar positif dan menenggelamkan spam.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Intimidasi Digital)",
            cyberbullyingReason:
              "Memaksa seseorang bungkam melalui ancaman boikot dan spam massal bertentangan dengan nilai kebebasan berekspresi yang sehat.",
            attitudeLesson:
              "Sikapmu: Berani berbeda sikap dari gerombolan perundung memberi keberanian besar bagi korban."
          },
          {
            key: "laporkan",
            icon: "🚩",
            label: "Laporkan",
            title: "Laporkan ajakan spam ke sistem & pembina sekolah",
            desc: "Melaporkan komentar Raka atas dasar spam dan pelecehan terkoordinasi.",
            impactLabel: "Penghentian Aksi Spam",
            impactTone: "report",
            outcomeComment: {
              author: "Sistem Moderasi",
              initials: "⚙️",
              avatarClass: "avatar-system",
              text: "Komentar ajakan spam dihapus oleh sistem dan akun pengajak dibatasi sementara.",
              reactions: "🛡️ Spam Dicegah"
            },
            consequence:
              "Aksi spam berhasil dibendung oleh sistem sebelum ratusan komentar buruk masuk.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying?",
            cyberbullyingReason:
              "Platform melarang keras ajakan serangan spam (coordinated harassment) terhadap akun individu.",
            attitudeLesson:
              "Sikapmu: Melaporkan akun penggerak spam memutus rantai serangan dengan cepat."
          }
        ]
      },
      {
        id: 4,
        topic: "Tahap 4: Doxing Nomor Pribadi",
        questionTitle: "Nomor WhatsApp pribadi Sinta disebar di kolom komentar",
        context:
          "Keterlaluan! Seseorang menuliskan nomor WhatsApp pribadi Sinta serta foto lamanya di kolom komentar agar orang lain bisa menerornya secara langsung.",
        teacherPrompt:
          "Pertanyaan untuk kelas: \"Mengapa menyebar nomor HP, alamat, atau foto pribadi orang lain tanpa izin (doxing) termasuk pelanggaran berat yang harus segera dihentikan?\"",
        stats: { likes: 22, comments: 15, moodLabel: "Suasana: Bahaya Doxing!", moodClass: "mood-hot" },
        comments: [
          {
            author: "Akun_Bayangan",
            initials: "AB",
            avatarClass: "avatar-bully1",
            text: "Biar cepet nyampe protesnya, nih nomor WA dia: 0812-XXXX-XXXX plus foto jadulnya waktu SD, chat aja langsung! 😂",
            reactions: "😮 10",
            isNew: true
          }
        ],
        choices: [
          {
            key: "diamkan",
            icon: "😶",
            label: "Diamkan",
            title: "Diamkan karena tidak tahu siapa Akun_Bayangan",
            desc: "Melihat nomor HP disebar di kolom komentar tapi hanya melewatinya.",
            impactLabel: "Data Pribadi Terbuka untuk Teror",
            impactTone: "neutral",
            outcomeComment: {
              author: "Situasi Utas (Kamu memilih diam)",
              initials: "•••",
              avatarClass: "avatar-bystander",
              text: "Nomor WA Sinta disalin oleh beberapa akun tidak bertanggung jawab dan Sinta mulai mendapat panggilan tak dikenal.",
              reactions: "⚠️ Bahaya Privasi"
            },
            consequence:
              "Keamanan pribadi Sinta terancam karena nomor pribadinya bisa disalahgunakan siapa saja.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Doxing — Pelanggaran Berat)",
            cyberbullyingReason:
              "Doxing adalah menyebarkan informasi pribadi (nomor telepon, alamat rumah, foto pribadi) tanpa izin untuk mengganggu atau mengancam keselamatan korban. Ini termasuk pelanggaran serius.",
            attitudeLesson:
              "Sikapmu: Doxing adalah keadaan darurat digital. Mendiamkannya sangat membahayakan keselamatan korban."
          },
          {
            key: "nimbrung",
            icon: "😏",
            label: "Ikut Nimbrung",
            title: "Simpan nomornya atau ketawain foto lamanya",
            desc: "Menulis komentar menertawakan foto lama Sinta yang ikut disebar.",
            impactLabel: "Ikut Melanggar Privasi Berat",
            impactTone: "danger",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-bully1",
              text: "Wkwk foto waktu SD-nya beda banget 😂",
              reactions: "😂 4"
            },
            consequence:
              "Komentarmu menaikkan visibilitas unggahan doxing sehingga makin banyak orang melihat nomor WA pribadi Sinta.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Doxing & Outing)",
            cyberbullyingReason:
              "Berinteraksi positif pada komentar doxing memperluas penyebaran data pribadi korban ke publik.",
            attitudeLesson:
              "Sikapmu: Jangan pernah menertawakan atau ikut menyebarkan data dan foto pribadi orang lain."
          },
          {
            key: "bela",
            icon: "🛡️",
            label: "Bela Korban",
            title: "Peringatkan bahwa itu DOXING & langsung kabari Sinta",
            desc: "Menegur keras penyebar data di komentar dan segera menghubungi Sinta agar waspada.",
            impactLabel: "Peringatan Keamanan Cepat",
            impactTone: "safe",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-student",
              text: "STOP! Nyebar nomor HP dan foto pribadi tanpa izin itu DOXING dan melanggar hukum! Jangan ada yang simpan atau chat, ayo bantu report komentar ini!",
              reactions: "❤️ 15"
            },
            consequence:
              "Siswa lain tersadar akan bahaya hukum dari doxing dan beramai-ramai membantu menekan tombol lapor.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Doxing)",
            cyberbullyingReason:
              "Penyebaran data pribadi tanpa izin melanggar hak privasi warga negara dan dapat dikenai sanksi tegas sekolah maupun hukum.",
            attitudeLesson:
              "Sikapmu: Edukasi langsung tentang 'doxing' membuat teman-teman lain berhenti ikut-ikutan."
          },
          {
            key: "laporkan",
            icon: "🚩",
            label: "Laporkan",
            title: "Laporkan doxing segera agar komentar dihapus & lapor Guru BK",
            desc: "Memilih kategori 'Penyebaran Informasi Pribadi' dan langsung melapor ke guru/wali kelas.",
            impactLabel: "Penyelamatan Data Pribadi",
            impactTone: "report",
            outcomeComment: {
              author: "Sistem Keamanan & Sekolah",
              initials: "⚙️",
              avatarClass: "avatar-system",
              text: "Komentar berisi nomor telepon pribadi dihapus otomatis oleh sistem. Guru BK menelusuri pelaku penyebaran data.",
              reactions: "🛡️ Data Dihapus"
            },
            consequence:
              "Nomor pribadi Sinta langsung hilang dari kolom komentar publik dan pihak sekolah menindaklanjuti kasus pelanggaran privasi ini.",
            cyberbullyingTitle: "Kenapa Doxing Harus Segera Dilaporkan?",
            cyberbullyingReason:
              "Setiap detik data pribadi terpampang di publik meningkatkan risiko penipuan, teror telepon, dan ancaman keamanan fisik.",
            attitudeLesson:
              "Sikapmu: Laporan cepat untuk kasus doxing adalah langkah perlindungan paling krusial."
          }
        ]
      },
      {
        id: 5,
        topic: "Tahap 5: Titik Kritis & Pemulihan",
        questionTitle: "Sinta kewalahan melihat teror notifikasi & ingin mundur dari OSIS",
        context:
          "Akibat fitnah, spam, dan penyebaran nomor WA, Sinta merasa lelah secara mental dan menuliskan pesan ingin mundur dari kepengurusan serta menghapus akunnya.",
        teacherPrompt:
          "Pertanyaan untuk kelas: \"Apa pesan moral terpenting dari kasus Sinta tentang cara kita menyikapi perbedaan pendapat dan menjaga privasi teman di dunia maya?\"",
        stats: { likes: 21, comments: 18, moodLabel: "Suasana: Kritis — Korban Kelelahan Mental", moodClass: "mood-hot" },
        comments: [
          {
            author: "Sinta Maharani",
            initials: "SM",
            avatarClass: "avatar-victim",
            text: "Aku cuma pengen sekolah kita lebih bersih, nggak nyangka sampai nomor pribadiku disebar begini. Kayaknya aku nonaktifin akun dan mundur aja...",
            reactions: "😢 7",
            isNew: true
          }
        ],
        choices: [
          {
            key: "diamkan",
            icon: "😶",
            label: "Diamkan",
            title: "Biarkan Sinta mundur agar masalah cepat tenang",
            desc: "Berpikir mengalah adalah cara terbaik agar tidak dirundung lagi.",
            impactLabel: "Suara Positif Siswa Terbungkam",
            impactTone: "neutral",
            outcomeComment: {
              author: "Status Forum",
              initials: "•••",
              avatarClass: "avatar-bystander",
              text: "Sinta keluar dari kepengurusan dan siswa lain menjadi takut mengusulkan program baru.",
              reactions: "Akun dinonaktifkan"
            },
            consequence:
              "Sekolah kehilangan siswa aktif yang peduli lingkungan, dan para perundung merasa cara kasar mereka berhasil.",
            cyberbullyingTitle: "Dampak Akhir Cyberbullying: Efek Bungkam (Chilling Effect)",
            cyberbullyingReason:
              "Ketika pembawa ide positif dibiarkan mundur karena dirundung, siswa lain akan takut berpendapat dan berorganisasi.",
            attitudeLesson:
              "Sikapmu: Membiarkan korban mundur berarti membiarkan ketidakadilan menang."
          },
          {
            key: "nimbrung",
            icon: "😏",
            label: "Ikut Nimbrung",
            title: "Balas 'Bagus deh, emang terlalu lebay'",
            desc: "Mengomentari kelelahan Sinta dengan nada meremehkan.",
            impactLabel: "Menambah Beban Trauma",
            impactTone: "danger",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-bully1",
              text: "Lebay ah gitu doang mundur, emang nggak kuat mental aja.",
              reactions: "💔"
            },
            consequence:
              "Kalimat meremehkan setelah kasus doxing membuat Sinta mengalami stres berat dan trauma berorganisasi.",
            cyberbullyingTitle: "Dampak Akhir Cyberbullying: Meremehkan Dampak Psikologis",
            cyberbullyingReason:
              "Menyebut korban 'lebay' setelah privasinya dilanggar adalah bentuk kekerasan emosional lanjutan.",
            attitudeLesson:
              "Sikapmu: Setiap orang punya batas ketahanan mental; jangan pernah menguji atau meremehkan penderitaan korban."
          },
          {
            key: "bela",
            icon: "🛡️",
            label: "Bela Korban",
            title: "Beri dukungan penuh & yakinkan Sinta tetap bertahan",
            desc: "Menegaskan bahwa mayoritas siswa menghargai niat baiknya dan menolak pelaku doxing.",
            impactLabel: "Memulihkan Semangat Berkarya",
            impactTone: "safe",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-student",
              text: "Jangan mundur Sin! Niatmu baik banget buat sekolah. Kami semua di belakangmu dan nggak setuju sama pelaku doxing itu!",
              reactions: "❤️ 20"
            },
            consequence:
              "Banyak siswa dan pengurus OSIS ikut menyemangati Sinta. Ia merasa terlindungi dan mengurungkan niatnya mundur.",
            cyberbullyingTitle: "Solidaritas Melindungi Ruang Aspirasi",
            cyberbullyingReason:
              "Dukungan nyata dari komunitas sekolah memulihkan rasa aman korban sekaligus menunjukkan bahwa suara baik jauh lebih kuat.",
            attitudeLesson:
              "Sikapmu: Solidaritas teman adalah perisai terkuat melawan intimidasi digital."
          },
          {
            key: "laporkan",
            icon: "🚩",
            label: "Laporkan",
            title: "Dampingi Sinta melapor ke Pembina OSIS, BK & Orang Tua",
            desc: "Menyerahkan seluruh bukti fitnah, spam, dan doxing nomor HP agar ditindak tegas.",
            impactLabel: "Perlindungan Hukum & Sekolah",
            impactTone: "report",
            outcomeComment: {
              author: "Tindak Lanjut Resmi Sekolah",
              initials: "⚙️",
              avatarClass: "avatar-system",
              text: "Sekolah bersama orang tua menangani kasus doxing secara serius. Pelaku mendapat sanksi pembinaan tegas dan Sinta mendapat pendampingan.",
              reactions: "🛡️ Kasus Ditindak"
            },
            consequence:
              "Pelaku doxing dan intimidasi diproses secara resmi oleh sekolah, sementara Sinta mendapat rasa aman untuk kembali aktif.",
            cyberbullyingTitle: "Penanganan Kasus Privasi Berat",
            cyberbullyingReason:
              "Kasus penyebaran data pribadi tidak cukup hanya diselesaikan dengan hapus komentar, tetapi harus melibatkan sekolah dan orang tua.",
            attitudeLesson:
              "Sikapmu: Mendampingi teman melapor saat privasinya dilanggar adalah tindakan berani dan bertanggung jawab."
          }
        ]
      }
    ]
  },

  /* ========================================================================
   * KASUS 5: PELAKU PEMBUAT POSTINGAN — CHELSEA MEMBULLY ARIF (ALUR BERBEDA)
   * ======================================================================== */
  {
    id: "chelsea-arif",
    category: "Relasi Kuasa & Gaslighting",
    title: "Postingan 'Candaan' Chelsea terhadap Arif",
    summary:
      "Berbeda dari kasus sebelumnya, kali ini pelaku adalah pemilik postingan yang populer di kelas: Chelsea mengunggah foto candid Arif tanpa izin, membuat voting ejekan, lalu menuduh Arif 'baperan' saat meminta dihapus.",
    characterLabel: "Pelaku: Chelsea (@chelsea.9b) • Korban: Arif",
    victimName: "Arif",
    post: {
      author: "Chelsea Putri",
      initials: "CP",
      avatarClass: "avatar-bully1",
      handle: "@chelsea.9b",
      time: "10 menit lalu • Feed Populer Angkatan",
      badge: "Konten Viral",
      text: "Wkwk nemu momen langka di kelas 9B tadi! Muka Arif pas ketiduran sambil mangap di jam terakhir 😂 Jangan baper ya Rif, cuma seru-seruan kelas doang kok! ✌️✨",
      mediaIcon: "📸",
      mediaTitle: "Foto Candid Arif di Kelas (Tanpa Izin)",
      mediaSubtitle: "“Kompilasi Kocak Anak 9B — Part 4”"
    },
    stages: [
      {
        id: 1,
        topic: "Tahap 1: Candid Berkedok Candaan",
        questionTitle: "Chelsea memposting foto memalukan Arif sambil menulis 'jangan baper'",
        context:
          "Sebagai siswa populer dengan banyak pengikut, postingan Chelsea langsung ramai disukai. Banyak yang tertawa karena mengira itu cuma candaan biasa antarteman.",
        teacherPrompt:
          "Pertanyaan untuk kelas: \"Apakah berteman dan menulis 'jangan baper cuma bercanda' memberi hak kepada seseorang untuk mengunggah foto memalukan temannya tanpa izin?\"",
        stats: { likes: 38, comments: 5, moodLabel: "Suasana: Ramai Tertawa (Berisiko)", moodClass: "mood-warn" },
        comments: [
          {
            author: "Tiara_9B",
            initials: "T9",
            avatarClass: "avatar-bystander",
            text: "Wkwkwk Chels dapet aja momennya 😂😂",
            reactions: "😂 9",
            isNew: true
          },
          {
            author: "Gilang_S",
            initials: "GS",
            avatarClass: "avatar-bully2",
            text: "Asli ngakak banget mukanya Arif, jadiin stiker aja sekalian 🤣",
            reactions: "😂 6",
            isNew: true
          }
        ],
        choices: [
          {
            key: "diamkan",
            icon: "😶",
            label: "Diamkan",
            title: "Diamkan saja karena Chelsea anak populer di kelas",
            desc: "Merasa nggak enak menegur Chelsea karena postingannya sudah disukai puluhan orang.",
            impactLabel: "Popularitas Pelaku Menutupi Salah",
            impactTone: "neutral",
            outcomeComment: {
              author: "Situasi Utas (Kamu memilih diam)",
              initials: "•••",
              avatarClass: "avatar-bystander",
              text: "Likes postingan Chelsea naik menjadi 55+. Teman-teman lain makin merasa mengejek foto Arif adalah hal wajar.",
              reactions: "❤️ +17"
            },
            consequence:
              "Chelsea semakin percaya diri karena tidak ada yang menegurnya. Arif baru membuka HP dan kaget fotonya sudah dilihat puluhan siswa.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Candid Humiliation)",
            cyberbullyingReason:
              "Mengambil dan menyebarkan foto candid dalam posisi memalukan tanpa izin tetap merupakan cyberbullying, meskipun dilakukan oleh teman sekelas yang populer dan dibungkus kalimat 'jangan baper'.",
            attitudeLesson:
              "Sikapmu: Jumlah 'like' yang banyak tidak membuat sebuah pelanggaran privasi menjadi benar. Diam karena segan pada pelaku populer membiarkan korban menanggung malu."
          },
          {
            key: "nimbrung",
            icon: "😏",
            label: "Ikut Nimbrung",
            title: "Ikut tertawa & tag teman lain supaya makin ramai",
            desc: "Menulis komentar 'Wkwk kocak banget 😂' agar dianggap seru di circle Chelsea.",
            impactLabel: "Mendorong Eskalasi Konten",
            impactTone: "danger",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-bully2",
              text: "Wkwk kocak banget asli, nggak nyangka Arif bisa begitu 😂",
              reactions: "😂 5"
            },
            consequence:
              "Komentarmu membuat Chelsea merasa kontennya sukses menghibur. Ia berencana membuat lanjutan part berikutnya dengan foto Arif yang lain.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Pemicu Konten Perundungan)",
            cyberbullyingReason:
              "Memberi pujian atau tawa pada unggahan yang mempermalukan orang lain mendorong pelaku terus memproduksi konten perundungan demi validasi sosial.",
            attitudeLesson:
              "Sikapmu: Demi ikut terlihat asyik di depan teman populer, ikut menertawakan korban justru menjadikanmu pendukung aktif bullying."
          },
          {
            key: "bela",
            icon: "🛡️",
            label: "Bela Korban",
            title: "Ingatkan Chelsea baik-baik untuk minta izin dulu sebelum posting",
            desc: "Menulis komentar sopan bahwa foto orang tertidur sebaiknya tidak diunggah tanpa persetujuan Arif.",
            impactLabel: "Mengingatkan Batas Izin & Privasi",
            impactTone: "safe",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-student",
              text: "Chels, meskipun niatnya bercanda, kalau Arif belum kasih izin sebaiknya jangan di-post ke publik ya. Kasihan kalau dia malu.",
              reactions: "👍 8"
            },
            consequence:
              "Beberapa pengikut Chelsea yang tadinya ikut tertawa mulai berpikir ulang. Arif melihat bahwa masih ada teman yang memikirkan perasaannya.",
            cyberbullyingTitle: "Kenapa Postingan 'Candaan' Ini Termasuk Cyberbullying?",
            cyberbullyingReason:
              "Candaan yang sehat membuat kedua pihak tertawa. Jika hanya satu pihak yang tertawa sementara pihak lain dipermalukan tanpa izin, itu adalah perundungan.",
            attitudeLesson:
              "Sikapmu: Berani mengingatkan teman populer dengan sopan menunjukkan integritas dan empati yang tinggi."
          },
          {
            key: "laporkan",
            icon: "🚩",
            label: "Laporkan",
            title: "Laporkan postingan atas pelanggaran privasi tanpa izin",
            desc: "Menekan tombol lapor pada unggahan Chelsea agar ditinjau moderator komunitas.",
            impactLabel: "Peninjauan Konten Publik",
            impactTone: "report",
            outcomeComment: {
              author: "Sistem Moderasi",
              initials: "⚙️",
              avatarClass: "avatar-system",
              text: "Unggahan @chelsea.9b ditandai atas laporan privasi dan persetujuan foto.",
              reactions: "🛡️ Terlapor"
            },
            consequence:
              "Sistem mencatat laporan terhadap unggahan tersebut sehingga jangkauannya ke feed angkatan mulai dibatasi.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying?",
            cyberbullyingReason:
              "Mengunggah foto orang lain tanpa izin dengan tujuan menjadikannya bahan tertawaan publik melanggar privasi dan aturan komunitas sekolah.",
            attitudeLesson:
              "Sikapmu: Melaporkan langsung lebih aman jika kamu khawatir ditekan oleh circle pelaku, apalagi jika dibarengi dukungan pribadi ke Arif."
          }
        ]
      },
      {
        id: 2,
        topic: "Tahap 2: Voting Ejekan oleh Pelaku",
        questionTitle: "Chelsea membuat tantangan voting skor untuk menertawakan Arif",
        context:
          "Bukannya berhenti, Chelsea justru menulis komentar tersemat (pinned comment) berisi voting yang menjadikan Arif sebagai bahan lelucon seluruh angkatan.",
        teacherPrompt:
          "Pertanyaan untuk kelas: \"Mengapa mengajak banyak orang memberi nilai atau voting terhadap penampilan/wajah teman di komentar (rating) sangat merendahkan martabat manusia?\"",
        stats: { likes: 44, comments: 9, moodLabel: "Suasana: Objek Lelucon Massal", moodClass: "mood-hot" },
        comments: [
          {
            author: "Chelsea Putri",
            initials: "CP",
            avatarClass: "avatar-bully1",
            text: "📌 [PINNED] Yuk voting! Dari 1 sampai 10, seberapa cocok Arif jadi maskot tidur kelas 9B? Yang komen angka paling unik aku kasih mention! 😂👇",
            reactions: "😂 12 • 🔥 5",
            isNew: true
          }
        ],
        choices: [
          {
            key: "diamkan",
            icon: "😶",
            label: "Diamkan",
            title: "Diamkan saja, anggap sekadar permainan komentar",
            desc: "Tidak ikut memberi angka voting, tetapi membiarkan kolom komentar dipenuhi skor ejekan.",
            impactLabel: "Korban Dijadikan Objek Tontonan",
            impactTone: "neutral",
            outcomeComment: {
              author: "Situasi Utas (Kamu memilih diam)",
              initials: "•••",
              avatarClass: "avatar-bystander",
              text: "Puluhan siswa lain membanjiri komentar dengan angka '10/10' dan julukan 'Maskot Tidur' demi mendapat mention dari Chelsea.",
              reactions: "💬 +18 komentar"
            },
            consequence:
              "Popularitas Chelsea membuat puluhan siswa ikut-ikutan merundung Arif hanya demi pengakuan (mention).",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Objektifikasi & Penghinaan Publik)",
            cyberbullyingReason:
              "Menjadikan teman sebagai objek penilaian atau voting ejekan di depan umum merendahkan harga dirinya dan memobilisasi massa untuk ikut menghina.",
            attitudeLesson:
              "Sikapmu: Memanfaatkan popularitas untuk menggerakkan orang lain menertawakan satu siswa adalah penyalahgunaan pengaruh sosial."
          },
          {
            key: "nimbrung",
            icon: "😏",
            label: "Ikut Nimbrung",
            title: "Ikut menulis angka '10/10' demi dapat mention Chelsea",
            desc: "Membalas tantangan voting Chelsea dengan skor tinggi dan emoji tertawa.",
            impactLabel: "Ikut Mempermalukan demi Validasi",
            impactTone: "danger",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-bully2",
              text: "100/10 sih ini Chels fix juara bertahan 😂😂",
              reactions: "😂 7"
            },
            consequence:
              "Chelsea membalas komentarmu dengan tawa, sementara Arif merasa seluruh teman sekolah menilainya sebagai badut kelas.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Mob Bullying)",
            cyberbullyingReason:
              "Ikut berpartisipasi dalam tantangan yang mempermalukan seseorang membuat perundungan terasa seperti permainan yang menyenangkan bagi pelaku, namun menyakitkan bagi korban.",
            attitudeLesson:
              "Sikapmu: Tidak layak mengorbankan perasaan teman hanya demi mendapat perhatian atau mention dari akun populer."
          },
          {
            key: "bela",
            icon: "🛡️",
            label: "Bela Korban",
            title: "Tolak ikut voting & ingatkan Arif bukan bahan tontonan",
            desc: "Menegaskan di komentar bahwa teman bukan objek untuk dinilai atau ditertawakan ramai-ramai.",
            impactLabel: "Memecah Efek Ikut-ikutan",
            impactTone: "safe",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-student",
              text: "Nggak lucu ah bikin voting begini, teman kita bukan bahan hiburan buat dikasih nilai. Hentikan yuk!",
              reactions: "❤️ 11"
            },
            consequence:
              "Sebagian siswa yang hendak mengetik angka voting langsung mengurungkan niatnya dan mulai menyadari bahwa hal itu sudah kelewatan.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying?",
            cyberbullyingReason:
              "Mengubah teman menjadi bahan polling atau tantangan ejekan publik termasuk pelecehan sosial yang memicu efek domino.",
            attitudeLesson:
              "Sikapmu: Menolak ikut tren buruk di kolom komentar membantu menyadarkan siswa lain yang tadinya hanya ikut-ikutan."
          },
          {
            key: "laporkan",
            icon: "🚩",
            label: "Laporkan",
            title: "Screenshot pinned comment Chelsea & laporkan ke wali kelas",
            desc: "Menyimpan bukti bahwa Chelsea secara aktif mengajak siswa lain mengejek Arif.",
            impactLabel: "Bukti Keterlibatan Pelaku Utama",
            impactTone: "report",
            outcomeComment: {
              author: "Catatan Bukti & Moderasi",
              initials: "⚙️",
              avatarClass: "avatar-system",
              text: "Bukti tantangan voting ejekan tersimpan dan postingan dibatasi dari feed utama angkatan.",
              reactions: "🛡️ Bukti Tersimpan"
            },
            consequence:
              "Kini ada bukti kuat bahwa tindakan tersebut bukan ketidaksengajaan, melainkan ajakan terbuka untuk mempermalukan Arif.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying?",
            cyberbullyingReason:
              "Memobilisasi komentar ejekan terhadap seorang siswa merupakan pelanggaran serius terhadap tata tertib sekolah.",
            attitudeLesson:
              "Sikapmu: Menyimpan bukti komentar tersemat penting agar pelaku tidak bisa berkilah di kemudian hari."
          }
        ]
      },
      {
        id: 3,
        topic: "Tahap 3: Gaslighting Saat Korban Protes",
        questionTitle: "Arif meminta fotonya dihapus, tapi Chelsea membalikkan keadaan",
        context:
          "Arif akhirnya muncul dan meminta dengan sopan agar postingan dihapus. Alih-alih meminta maaf, Chelsea malah menyalahkan Arif karena dianggap 'baperan' dan 'merusak suasana'.",
        teacherPrompt:
          "Pertanyaan untuk kelas: \"Pernahkah kalian mendengar pelaku bullying berkata 'gitu aja baper'? Mengapa menyalahkan korban yang merasa tersakiti disebut gaslighting?\"",
        stats: { likes: 45, comments: 14, moodLabel: "Suasana: Gaslighting & Menyalahkan Korban", moodClass: "mood-hot" },
        comments: [
          {
            author: "Arif Hidayat",
            initials: "AH",
            avatarClass: "avatar-victim",
            text: "Chels tolong banget hapus fotonya ya, aku nggak nyaman dilihat satu angkatan begini 🙏",
            reactions: "👍 4",
            isNew: true
          },
          {
            author: "Chelsea Putri",
            initials: "CP",
            avatarClass: "avatar-bully1",
            text: "Dih gitu aja baperan amat sih Rif, kayak nggak pernah bercanda aja! Temen sendiri kok sensitif banget, ngerusak mood aja 🙄",
            reactions: "😂 8 • 👍 5",
            isNew: true
          }
        ],
        choices: [
          {
            key: "diamkan",
            icon: "😶",
            label: "Diamkan",
            title: "Diamkan karena takut dianggap ikut 'baperan' juga",
            desc: "Sebenarnya kasihan pada Arif, tetapi ragu berbicara setelah Chelsea bilang 'ngerusak mood'.",
            impactLabel: "Korban Meragukan Dirinya Sendiri",
            impactTone: "neutral",
            outcomeComment: {
              author: "Situasi Utas (Kamu memilih diam)",
              initials: "•••",
              avatarClass: "avatar-bystander",
              text: "Arif terlihat ragu membalas lagi karena takut semakin dicap sensitif dan tidak asyik oleh sekelas.",
              reactions: "😔 Terdiam"
            },
            consequence:
              "Arif mulai bertanya-tanya apakah dirinya memang terlalu sensitif, padahal hak privasinya jelas-jelas dilanggar.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Gaslighting & Victim Blaming)",
            cyberbullyingReason:
              "Gaslighting terjadi ketika pelaku memanipulasi korban agar merasa dirinyalah yang bersalah atau berlebihan ('baperan'), padahal pelaku yang melanggar batas.",
            attitudeLesson:
              "Sikapmu: Label 'baperan' adalah senjata pelaku agar korban dan penonton merasa bersalah saat membela diri."
          },
          {
            key: "nimbrung",
            icon: "😏",
            label: "Ikut Nimbrung",
            title: "Memihak Chelsea dengan bilang 'Santai aja kali Rif'",
            desc: "Membalas komentar Arif seolah-olah Arif memang terlalu sensitif.",
            impactLabel: "Menguatkan Gaslighting Pelaku",
            impactTone: "danger",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-bully2",
              text: "Santai aja kali Rif, cuma foto doang nggak usah dibawa serius amat 😅",
              reactions: "👍 6"
            },
            consequence:
              "Dukunganmu membuat Arif merasa suaranya tidak sah. Haknya atas foto dirinya sendiri terabaikan oleh tekanan kelompok.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Normalisasi Gaslighting)",
            cyberbullyingReason:
              "Menyuruh korban 'santai' ketika ia sudah menyatakan ketidaknyamanannya memaksa korban menerima perundungan secara diam.",
            attitudeLesson:
              "Sikapmu: Batas kenyamanan seseorang ditentukan oleh orang itu sendiri, bukan oleh pelaku atau penonton."
          },
          {
            key: "bela",
            icon: "🛡️",
            label: "Bela Korban",
            title: "Tegaskan bahwa meminta foto dihapus itu hak Arif, bukan baperan",
            desc: "Mendukung keberanian Arif bersuara dan meminta Chelsea menghormati penolakan Arif.",
            impactLabel: "Mematahkan Gaslighting",
            impactTone: "safe",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-student",
              text: "Minta fotonya dihapus saat nggak nyaman itu haknya Arif, bukan baperan! Kalau yang difoto udah nggak ketawa, berarti itu bukan candaan lagi Chels.",
              reactions: "❤️ 14 • 👍 9"
            },
            consequence:
              "Kalimatmu membuka mata banyak teman kelas. Beberapa yang tadinya memihak Chelsea mulai berbalik mendukung permintaan Arif.",
            cyberbullyingTitle: "Mengenali & Mematahkan Gaslighting",
            cyberbullyingReason:
              "Menolak dijadikan bahan tertawaan adalah hak dasar privasi. Menyebutnya 'baper' adalah taktik pengalihan kesalahan dari pelaku ke korban.",
            attitudeLesson:
              "Sikapmu: Mengucapkan aturan sederhana—'kalau korbannya nggak nyaman, itu bukan candaan'—langsung mematahkan argumen pelaku."
          },
          {
            key: "laporkan",
            icon: "🚩",
            label: "Laporkan",
            title: "Laporkan penolakan penghapusan foto ke Guru BK / admin sekolah",
            desc: "Menunjukkan bukti bahwa Arif sudah meminta baik-baik namun ditolak dan diejek balik oleh Chelsea.",
            impactLabel: "Penegakan Hak Privasi Korban",
            impactTone: "report",
            outcomeComment: {
              author: "Admin Komunitas Sekolah",
              initials: "⚙️",
              avatarClass: "avatar-system",
              text: "Permintaan penghapusan foto oleh pemilik wajah diverifikasi. Postingan masuk status peringatan penghapusan oleh admin.",
              reactions: "🛡️ Diproses Admin"
            },
            consequence:
              "Ketika korban sudah menyatakan keberatan secara eksplisit, admin sekolah dan Guru BK memiliki dasar kuat untuk mewajibkan penghapusan unggahan.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying?",
            cyberbullyingReason:
              "Tetap mempertahankan konten yang mempermalukan setelah subjek foto meminta dihapus menunjukkan niat merundung secara sadar.",
            attitudeLesson:
              "Sikapmu: Melaporkan penolakan pelaku mempercepat perlindungan hak privasi Arif."
          }
        ]
      },
      {
        id: 4,
        topic: "Tahap 4: Ancaman Pengucilan oleh Geng Pelaku",
        questionTitle: "Chelsea dan pengikutnya mengancam mengucilkan Arif dari kelompok kelas",
        context:
          "Merasa otoritasnya ditantang, Chelsea bersama temannya mengancam akan mendiamkan dan mengeluarkan Arif dari pergaulan kelas jika ia masih mempermasalahkan postingan tersebut.",
        teacherPrompt:
          "Pertanyaan untuk kelas: \"Apa yang membuat siswa sering takut menegur teman yang populer? Bagaimana dampak ancaman pengucilan seperti ini?\"",
        stats: { likes: 46, comments: 18, moodLabel: "Suasana: Tekanan & Ancaman Sosial", moodClass: "mood-hot" },
        comments: [
          {
            author: "Chelsea Putri",
            initials: "CP",
            avatarClass: "avatar-bully1",
            text: "Terserah deh, kalau masih ribet nyuruh hapus segala, besok nggak usah gabung acara kelas atau satu kelompok sama geng kita ya!",
            reactions: "👍 7",
            isNew: true
          },
          {
            author: "Gilang_S",
            initials: "GS",
            avatarClass: "avatar-bully2",
            text: "Betul, yang nggak asik mending minggir aja dari sirkel 9B.",
            reactions: "🔥 4",
            isNew: true
          }
        ],
        choices: [
          {
            key: "diamkan",
            icon: "😶",
            label: "Diamkan",
            title: "Diamkan karena takut ikut dimusuhi geng Chelsea",
            desc: "Khawatir jika membela Arif, kamu sendiri yang akan dikucilkan dari kerja kelompok besok.",
            impactLabel: "Kekuasaan Geng Mendominasi",
            impactTone: "neutral",
            outcomeComment: {
              author: "Situasi Kelas (Kamu memilih diam)",
              initials: "•••",
              avatarClass: "avatar-bystander",
              text: "Tidak ada yang berani menyanggah ancaman Chelsea. Arif makin tertekan memikirkan suasana kelas besok pagi.",
              reactions: "😰 Tertekan"
            },
            consequence:
              "Ancaman sosial membuat satu kelas bungkam. Chelsea merasa kekuasaannya di kelas berhasil membungkam protes.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Intimidasi & Exclusion)",
            cyberbullyingReason:
              "Menggunakan ancaman pengucilan kelompok untuk memaksa korban diam saat dirugikan adalah bentuk intimidasi sosial (relational bullying / exclusion).",
            attitudeLesson:
              "Sikapmu: Takut dimusuhi itu manusiawi, tetapi kamu tetap bisa mengambil jalur aman seperti melapor secara rahasia ke Guru BK atau menghubungi Arif lewat pesan pribadi."
          },
          {
            key: "nimbrung",
            icon: "😏",
            label: "Ikut Nimbrung",
            title: "Ikut menekan Arif supaya mengalah saja",
            desc: "Membalas komentar untuk menyuruh Arif diam agar tidak cari masalah dengan geng Chelsea.",
            impactLabel: "Melanggengkan Intimidasi Kelompok",
            impactTone: "danger",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-bully2",
              text: "Udah sih Rif ngalah aja, daripada besok ribet nggak punya kelompok.",
              reactions: "👍 4"
            },
            consequence:
              "Arif semakin terpojok karena merasa teman lain pun lebih memilih tunduk pada ancaman Chelsea daripada membela keadilan.",
            cyberbullyingTitle: "Kenapa Ini Termasuk Cyberbullying? (Menekan Korban Agar Bungkam)",
            cyberbullyingReason:
              "Membantu pelaku menekan korban agar menerima perlakuan buruk memperkuat ketidakseimbangan kuasa dalam perundungan.",
            attitudeLesson:
              "Sikapmu: Menyuruh korban mengalah bukanlah perdamaian, melainkan membiarkan pelaku terus semena-mena."
          },
          {
            key: "bela",
            icon: "🛡️",
            label: "Bela Korban",
            title: "Tolak ancaman pengucilan & ajak Arif satu kelompok denganmu",
            desc: "Menegaskan bahwa kelas 9B bukan milik satu geng saja dan menawarkan pertemanan terbuka untuk Arif.",
            impactLabel: "Menghancurkan Ancaman Pengucilan",
            impactTone: "safe",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-student",
              text: "Kelas 9B milik kita semua, bukan milik satu geng! Arif, besok kamu satu kelompok sama aku aja, nggak usah takut sama ancaman kayak gini.",
              reactions: "❤️ 17"
            },
            consequence:
              "Ancaman Chelsea seketika kehilangan kekuatannya. Beberapa siswa lain ikut berkomentar bersedia satu kelompok dengan Arif.",
            cyberbullyingTitle: "Melawan Relasi Kuasa dalam Cyberbullying",
            cyberbullyingReason:
              "Pelaku yang populer mengandalkan ketakutan akan pengucilan. Ketika teman lain berdiri bersama korban, kekuatan intimidasi itu runtuh.",
            attitudeLesson:
              "Sikapmu: Menawarkan ruang aman secara nyata ('satu kelompok sama aku') mematahkan ancaman pengucilan seketika."
          },
          {
            key: "laporkan",
            icon: "🚩",
            label: "Laporkan",
            title: "Laporkan ancaman pengucilan ke Wali Kelas 9B & Guru BK",
            desc: "Mengirimkan tangkapan layar ancaman boikot kelompok agar wali kelas melakukan intervensi.",
            impactLabel: "Perlindungan Struktural dari Guru",
            impactTone: "report",
            outcomeComment: {
              author: "Wali Kelas 9B & Guru BK",
              initials: "⚙️",
              avatarClass: "avatar-system",
              text: "Wali kelas mencatat ancaman pengucilan tersebut dan memastikan pembagian kelompok belajar diatur secara adil tanpa intimidasi.",
              reactions: "🛡️ Ditangani Guru"
            },
            consequence:
              "Chelsea tidak bisa lagi mengontrol pembagian kelompok atau mengancam Arif di luar aturan sekolah.",
            cyberbullyingTitle: "Kenapa Ancaman Pengucilan Perlu Dilaporkan?",
            cyberbullyingReason:
              "Intimidasi di media sosial yang mengancam hak belajar dan kerja kelompok di kelas merupakan masalah serius yang harus diketahui wali kelas.",
            attitudeLesson:
              "Sikapmu: Mengadu ke guru dalam kasus intimidasi bukanlah 'tukang mengadu', melainkan menjaga keadilan di kelas."
          }
        ]
      },
      {
        id: 5,
        topic: "Tahap 5: Pertanggungjawaban & Pemulihan",
        questionTitle: "Arif hampir mengalah & memilih keluar dari obrolan kelas",
        context:
          "Arif lelah menghadapi komentar dan ancaman dari Chelsea beserta pengikutnya. Ia menulis pesan akan mengalah dan keluar dari grup agar tidak ada keributan lagi.",
        teacherPrompt:
          "Pertanyaan untuk kelas: \"Jika kalian berada di posisi teman sekelas Chelsea dan Arif, apa pelajaran terbesar dari kasus ini—baik bagi yang pernah menjadi penonton, korban, maupun yang pernah 'sekadar bercanda' seperti Chelsea?\"",
        stats: { likes: 43, comments: 21, moodLabel: "Suasana: Titik Balik Keadilan", moodClass: "mood-hot" },
        comments: [
          {
            author: "Arif Hidayat",
            initials: "AH",
            avatarClass: "avatar-victim",
            text: "Yaudah deh kalau memang aku dianggap baperan dan ngerusak suasana. Biar fotonya tetap ada juga nggak apa-apa, aku keluar dari grup aja...",
            reactions: "😢 6",
            isNew: true
          }
        ],
        choices: [
          {
            key: "diamkan",
            icon: "😶",
            label: "Diamkan",
            title: "Biarkan Arif mengalah supaya kolom komentar tenang",
            desc: "Merasa lega karena keributan selesai, meski Arif mengalah dengan hati terluka.",
            impactLabel: "Keadilan Gagal Ditegakkan",
            impactTone: "neutral",
            outcomeComment: {
              author: "Status Utas",
              initials: "•••",
              avatarClass: "avatar-bystander",
              text: "Arif keluar dari forum kelas, sementara foto candid-nya tetap tertinggal di feed Chelsea sebagai bahan tawa.",
              reactions: "Arif keluar"
            },
            consequence:
              "Masalah tampak tenang di permukaan, tetapi Chelsea tidak pernah belajar batas bercanda dan Arif menanggung luka psikologis sendirian.",
            cyberbullyingTitle: "Dampak Akhir: Ketenangan Palsu (False Peace)",
            cyberbullyingReason:
              "Mengorbankan perasaan korban demi 'suasana tenang' tidak menyelesaikan perundungan, melainkan memberi contoh bahwa yang populer selalu menang.",
            attitudeLesson:
              "Sikapmu: Perdamaian sejati hadir dari keadilan dan penghapusan konten yang menyakiti, bukan dari korban yang terpaksa diam."
          },
          {
            key: "nimbrung",
            icon: "😏",
            label: "Ikut Nimbrung",
            title: "Balas 'Nah gitu kek dari tadi biar nggak drama'",
            desc: "Menutup obrolan dengan menyalahkan Arif karena dianggap membuat drama.",
            impactLabel: "Menutup Luka dengan Penyangkalan",
            impactTone: "danger",
            outcomeComment: {
              author: "Kamu (Siswa)",
              initials: "KM",
              avatarClass: "avatar-bully1",
              text: "Nah gitu kek dari tadi, jadi nggak usah drama panjang-panjang.",
              reactions: "💔"
            },
            consequence:
              "Arif kehilangan kepercayaan pada seluruh teman kelasnya dan merasa tidak ada gunanya membela diri saat disakiti.",
            cyberbullyingTitle: "Dampak Akhir Cyberbullying: Trauma & Ketidakpercayaan",
            cyberbullyingReason:
              "Menyebut pembelaan diri korban sebagai 'drama' membuat korban enggan mencari pertolongan di masa depan.",
            attitudeLesson:
              "Sikapmu: Menolak menyebut rasa sakit orang lain sebagai 'drama' adalah dasar dari empati."
          },
          {
            key: "bela",
            icon: "🛡️",
            label: "Bela Korban",
            title: "Minta Arif jangan keluar & desak Chelsea hapus postingan dengan hormat",
            desc: "Menyatukan suara teman-teman kelas agar Chelsea meminta maaf dan menurunkan foto tersebut.",
            impactLabel: "Kesadaran Kolektif Kelas",
            impactTone: "safe",
            outcomeComment: {
              author: "Kamu & Teman Kelas",
              initials: "KM",
              avatarClass: "avatar-student",
              text: "Jangan keluar Rif, kamu nggak salah! Chels, sebagai teman kita minta tolong dengan baik, hapus fotonya dan minta maaf ya. Bercanda ada batasnya.",
              reactions: "❤️ 21"
            },
            consequence:
              "Melihat mayoritas teman kelas bersikap adil, Chelsea akhirnya sadar bahwa 'candaannya' sudah kelewatan. Ia menghapus postingan dan meminta maaf kepada Arif.",
            cyberbullyingTitle: "Kekuatan Norma Positif Teman Sebaya",
            cyberbullyingReason:
              "Pelaku sering berhenti bukan karena dimarahi orang asing, melainkan ketika lingkungan terdekatnya kompak menegaskan bahwa perilaku itu tidak pantas.",
            attitudeLesson:
              "Sikapmu: Keberanian bersama membuat pelaku sadar kesalahan tanpa harus membalas dengan kebencian."
          },
          {
            key: "laporkan",
            icon: "🚩",
            label: "Laporkan",
            title: "Dampingi Arif temui Guru BK untuk mediasi & penghapusan konten",
            desc: "Menyerahkan seluruh bukti dari postingan awal hingga ancaman agar diselesaikan adil di sekolah.",
            impactLabel: "Pemulihan Adil & Pembinaan Pelaku",
            impactTone: "report",
            outcomeComment: {
              author: "Mediasi Resmi Sekolah",
              initials: "⚙️",
              avatarClass: "avatar-system",
              text: "Guru BK memediasi Chelsea dan Arif dengan bukti lengkap. Chelsea wajib menghapus unggahan, meminta maaf tulus, dan mendapat pembinaan etika digital.",
              reactions: "🛡️ Selesai Adil"
            },
            consequence:
              "Arif mendapatkan pemulihan nama baik dan rasa aman di kelas. Chelsea juga mendapatkan pembelajaran penting tentang batas privasi dan tanggung jawab sebagai siswa populer.",
            cyberbullyingTitle: "Pentingnya Akuntabilitas Pelaku",
            cyberbullyingReason:
              "Pembinaan sekolah memastikan pelaku memahami dampak tindakannya (postingan candid, voting, gaslighting, ancaman pengucilan) agar tidak terulang kepada siswa lain.",
            attitudeLesson:
              "Sikapmu: Mendampingi korban hingga tuntas memastikan keadilan berlaku untuk semua siswa, tanpa memandang siapa yang populer."
          }
        ]
      }
    ]
  }
];
