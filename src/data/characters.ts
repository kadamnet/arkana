export type Element = "api" | "air" | "tanah" | "udara" | "ether";

export type CharacterProfile = {
  number: number;
  type: string;
  archetypeId: string;
  archetypeEn: string;
  taglineId: string;
  taglineEn: string;
  descriptionId: string;
  descriptionEn: string;
  strengthsId: [string, string, string];
  strengthsEn: [string, string, string];
  shadowId: [string, string];
  shadowEn: [string, string];
  relationshipId: string;
  relationshipEn: string;
  careerId: string;
  careerEn: string;
  growthId: string;
  growthEn: string;
  accent: string;
  element: Element;
  symbolDescriptionId: string;
  symbolDescriptionEn: string;
};

export const characters: Record<number, CharacterProfile> = {
  1: {
    number: 1,
    type: "Thinking Extrovert",
    archetypeId: "Sang Pemimpin Arsitek",
    archetypeEn: "The Architect Leader",
    taglineId: "Visi praktis yang membuka jalan.",
    taglineEn: "Practical vision that opens paths.",
    descriptionId:
      "Anda datang ke ruangan dengan arah yang sudah terbentuk. Bukan sekadar ide — Anda membawa kerangka: langkah pertama, titik kontrol, dan titik akhir. Kepemimpinan Anda lahir dari keinginan untuk memulai, bukan mengikuti.",
    descriptionEn:
      "You enter a room with direction already forming. Not mere ideas — you bring a framework: first step, checkpoint, and finish line. Your leadership comes from the urge to initiate, not to follow.",
    strengthsId: [
      "Memecah ambisi besar menjadi langkah yang bisa dijalankan hari ini",
      "Berani mengambil keputusan pertama saat orang lain masih menunggu sinyal",
      "Menjaga standar tanpa perlu dramatisasi — konsistensi adalah gaya Anda",
    ],
    strengthsEn: [
      "Breaking big ambitions into steps you can run today",
      "Taking the first decision while others wait for a signal",
      "Holding standards without drama — consistency is your style",
    ],
    shadowId: [
      "Cenderung mengabaikan ritme orang lain saat momentum sudah jalan",
      "Sulit melepaskan kontrol meski delegasi sudah jelas dibutuhkan",
    ],
    shadowEn: [
      "Tending to ignore others' pace once momentum is rolling",
      "Struggling to release control even when delegation is clearly needed",
    ],
    relationshipId:
      "Anda hadir sebagai partner yang membangun — rencana liburan, rumah, masa depan. Namun pasangan perlu ruang untuk menentukan irama sendiri; cinta Anda paling hangat ketika visi dibagi, bukan didikte.",
    relationshipEn:
      "You show up as a partner who builds — holidays, home, the future. Yet your partner needs room to set their own pace; your love is warmest when the vision is shared, not dictated.",
    careerId:
      "Karier Anda berkembang di ujung tombak: founder, product lead, direktur operasi, atau peran yang menuntut inisiasi. Anda unggul saat diberi mandat untuk membuka jalur baru, bukan hanya mengeksekusi playbook lama.",
    careerEn:
      "Your career thrives at the leading edge: founder, product lead, operations director, or roles demanding initiation. You excel when given a mandate to open new paths, not just execute old playbooks.",
    growthId: "Latih diri untuk bertanya 'siapa yang belum ikut?' sebelum langkah berikutnya.",
    growthEn: "Train yourself to ask 'who isn't included yet?' before the next move.",
    accent: "#c4a574",
    element: "api",
    symbolDescriptionId:
      "Tiga garis vertikal paralel dengan titik tunggal di puncak — monoline emas, simetri tegas, ruang negatif luas.",
    symbolDescriptionEn:
      "Three parallel vertical lines with a single point at the apex — gold monoline, strict symmetry, wide negative space.",
  },
  2: {
    number: 2,
    type: "Feeling Extrovert",
    archetypeId: "Sang Penjaga Harmoni",
    archetypeEn: "The Harmonizer",
    taglineId: "Menyatukan tanpa memaksakan.",
    taglineEn: "Uniting without forcing.",
    descriptionId:
      "Anda membaca dinamika kelompok sebelum kata-kata sempat diucapkan. Kehadiran Anda menenangkan — bukan karena Anda selalu setuju, tapi karena Anda tahu cara menemukan frekuensi bersama.",
    descriptionEn:
      "You read group dynamics before words are spoken. Your presence calms — not because you always agree, but because you know how to find a shared frequency.",
    strengthsId: [
      "Menjembatani perspektif yang tampak bertentangan dengan tenang",
      "Mengingat detail emosional kecil yang orang lain lupa",
      "Menciptakan ruang aman di mana orang berani jujur",
    ],
    strengthsEn: [
      "Bridging seemingly opposing views with calm",
      "Remembering small emotional details others forget",
      "Creating safe space where people dare to be honest",
    ],
    shadowId: [
      "Menahan kebutuhan sendiri demi menjaga damai",
      "Terlalu lama menunggu konflik 'reda sendiri'",
    ],
    shadowEn: [
      "Suppressing your own needs to keep the peace",
      "Waiting too long for conflict to 'resolve itself'",
    ],
    relationshipId:
      "Anda adalah pasangan yang mendengar dengan tubuh penuh — nada suara, jeda, gestur. Hubungan Anda berkembang saat ada reciprocity; ketika hanya Anda yang menyesuaikan, kelelahan emosional bisa terasa sunyi.",
    relationshipEn:
      "You are a partner who listens with your whole body — tone, pauses, gestures. Your relationship flourishes with reciprocity; when only you adjust, emotional fatigue can feel silent.",
    careerId:
      "Peran mediasi, people operations, community, atau konseling tim adalah habitat alami Anda. Anda unggul membangun kultur dan relasi stakeholder — bukan sekadar networking, tapi jaringan kepercayaan.",
    careerEn:
      "Mediation, people ops, community, or team counseling roles are your natural habitat. You excel at building culture and stakeholder relationships — not mere networking, but webs of trust.",
    growthId: "Ucapkan satu kebutuhan Anda sebelum menyelesaikan kebutuhan orang lain.",
    growthEn: "Voice one of your needs before resolving everyone else's.",
    accent: "#7eb8a2",
    element: "air",
    symbolDescriptionId:
      "Dua lengkung cermin horizontal yang saling memeluk — garis tipis hijau sage, lembut, tanpa sudut tajam.",
    symbolDescriptionEn:
      "Two horizontal mirror arcs embracing — thin sage-green lines, soft, no sharp corners.",
  },
  3: {
    number: 3,
    type: "Sensing Introvert",
    archetypeId: "Sang Pengamat Diam",
    archetypeEn: "The Quiet Observer",
    taglineId: "Detail kecil, wawasan besar.",
    taglineEn: "Small details, large insight.",
    descriptionId:
      "Anda lebih sering mengamati daripada berbicara — dan justru itulah kekuatan Anda. Dunia masuk melalui indra: tekstur, suara, ritme. Dari keheningan itu, Anda menyusun pemahaman yang presisi.",
    descriptionEn:
      "You observe more than you speak — and that is your strength. The world enters through the senses: texture, sound, rhythm. From that stillness, you assemble precise understanding.",
    strengthsId: [
      "Menangkap nuansa yang terlewat dalam percakapan ramai",
      "Menyimpan memori sensorik — tempat, aroma, suara — sebagai petunjuk",
      "Memberikan feedback yang spesifik, bukan generalisasi",
    ],
    strengthsEn: [
      "Catching nuances missed in loud conversation",
      "Storing sensory memory — place, scent, sound — as clues",
      "Giving feedback that is specific, not generic",
    ],
    shadowId: [
      "Menarik diri terlalu jauh saat overstimulated",
      "Menunda ekspresi hingga momen 'sempurna' yang jarang datang",
    ],
    shadowEn: [
      "Withdrawing too far when overstimulated",
      "Delaying expression until a 'perfect' moment that rarely comes",
    ],
    relationshipId:
      "Cinta Anda tumbuh dalam keintiman tenang — makan malam tanpa layar, jalan sore, keheningan yang nyaman. Pasangan perlu menghargai bahwa diam Anda bukan dingin; itu adalah cara Anda hadir penuh.",
    relationshipEn:
      "Your love grows in quiet intimacy — screenless dinners, evening walks, comfortable silence. Partners must honour that your quiet isn't cold; it's how you show up fully.",
    careerId:
      "Desain, riset lapangan, editing, arsitektur interior, atau analisis kualitatif cocok dengan cara kerja Anda. Anda memberikan kualitas lewat ketelitian, bukan volume output.",
    careerEn:
      "Design, field research, editing, interior architecture, or qualitative analysis suit your way of working. You deliver quality through precision, not output volume.",
    growthId: "Bagikan satu observasi mentah sebelum sempurna dirapikan.",
    growthEn: "Share one raw observation before it's perfectly polished.",
    accent: "#8a9eb5",
    element: "tanah",
    symbolDescriptionId:
      "Mata horizontal minimal dengan tiga titik di bawahnya — linework biru-abu, presisi geometris.",
    symbolDescriptionEn:
      "Minimal horizontal eye with three dots beneath — blue-grey linework, geometric precision.",
  },
  4: {
    number: 4,
    type: "Sensing Extrovert",
    archetypeId: "Sang Pelaku",
    archetypeEn: "The Doer",
    taglineId: "Rencana jadi gerakan nyata.",
    taglineEn: "Plans become real motion.",
    descriptionId:
      "Anda percaya pada bukti di lapangan. Ide yang tidak bisa dipegang, diukur, atau diselesaikan minggu ini kurang menarik bagi Anda. Energi Anda mengalir ke aksi — bukan teori panjang.",
    descriptionEn:
      "You trust evidence in the field. Ideas you can't hold, measure, or finish this week hold less appeal. Your energy flows into action — not long theory.",
    strengthsId: [
      "Menyelesaikan tugas dengan disiplin tanpa perlu validasi konstan",
      "Menerjemahkan abstraksi menjadi checklist yang jelas",
      "Menjadi andalan tim saat deadline mendekat",
    ],
    strengthsEn: [
      "Finishing tasks with discipline without constant validation",
      "Translating abstraction into clear checklists",
      "Becoming the team's anchor as deadlines close in",
    ],
    shadowId: [
      "Kaku saat rencana harus berubah mendadak",
      "Mengukur diri hanya dari produktivitas, bukan makna",
    ],
    shadowEn: [
      "Going rigid when plans must shift suddenly",
      "Measuring yourself only by productivity, not meaning",
    ],
    relationshipId:
      "Anda menunjukkan cinta lewat tindakan — memperbaiki, mengantar, hadir tepat waktu. Pasangan yang hanya mencari kata romantis mungkin perlu belajar membaca bahasa Anda: servis adalah cinta.",
    relationshipEn:
      "You show love through action — fixing, driving, showing up on time. Partners seeking only romantic words may need to learn your language: service is love.",
    careerId:
      "Operasi, engineering, project management, atau craftspeople paths adalah zona kuat Anda. Anda dihargai karena reliabilitas — orang tahu jika Anda bilang selesai Jumat, memang selesai Jumat.",
    careerEn:
      "Operations, engineering, project management, or craft paths are your strong zone. You're valued for reliability — people know if you say Friday, it's Friday.",
    growthId: "Sisihkan satu jam minggu ini untuk merenung tanpa target output.",
    growthEn: "Set aside one hour this week to reflect with no output target.",
    accent: "#b8734a",
    element: "tanah",
    symbolDescriptionId:
      "Empat sudut kotak terbuka dengan garis diagonal silang — terra cotta monoline, struktur tegas.",
    symbolDescriptionEn:
      "Four open square corners with diagonal cross — terra cotta monoline, firm structure.",
  },
  5: {
    number: 5,
    type: "Feeling Introvert",
    archetypeId: "Sang Penyelami Jiwa",
    archetypeEn: "The Deep Feeler",
    taglineId: "Kedalaman emosi yang jarang diungkap.",
    taglineEn: "Emotional depth rarely spoken aloud.",
    descriptionId:
      "Permukaan tenang, arus dalam. Anda merasakan dengan intensitas yang tidak selalu terlihat — dan justru itulah yang membuat hubungan dengan Anda terasa autentik bagi mereka yang sabar mendengar.",
    descriptionEn:
      "Calm surface, deep current. You feel with an intensity not always visible — and that's what makes bonds with you feel authentic to those patient enough to listen.",
    strengthsId: [
      "Empati yang menembus kata-kata ke inti perasaan",
      "Kreativitas yang lahir dari pengalaman emosional personal",
      "Kemampuan healing diri dan orang terdekat lewat kehadiran",
    ],
    strengthsEn: [
      "Empathy that cuts through words to the feeling core",
      "Creativity born from personal emotional experience",
      "Healing self and close ones through presence",
    ],
    shadowId: [
      "Menyimpan luka terlalu lama tanpa outlet",
      "Mengambil energi emosional orang lain sebagai beban sendiri",
    ],
    shadowEn: [
      "Holding wounds too long without outlet",
      "Taking others' emotional energy as your own burden",
    ],
    relationshipId:
      "Anda butuh kedekatan emosional yang gradual — trust dibangun perlahan, tapi once committed, Anda all-in. Pasangan yang terburu-buru atau dangkal akan merasa Anda 'jauh', padahal Anda sedang mengamati.",
    relationshipEn:
      "You need emotional closeness that builds gradually — trust grows slowly, but once committed, you're all-in. Partners who rush or stay shallow may feel you are 'distant' when you're observing.",
    careerId:
      "Seni, penulisan, terapi, UX research emosional, atau peran kreatif dengan makna personal. Anda unggul saat pekerjaan menyentuh manusia, bukan hanya metrik.",
    careerEn:
      "Art, writing, therapy, emotional UX research, or creative roles with personal meaning. You excel when work touches humans, not just metrics.",
    growthId: "Tulis satu hal yang sulit diucapkan — untuk diri sendiri dulu.",
    growthEn: "Write one thing that's hard to say — for yourself first.",
    accent: "#9b7ba8",
    element: "air",
    symbolDescriptionId:
      "Spiral inward dengan satu titik cahaya di pusat — violet dusty, garis kontinu halus.",
    symbolDescriptionEn:
      "Inward spiral with a single point of light at centre — dusty violet, soft continuous line.",
  },
  6: {
    number: 6,
    type: "Intuiting Extrovert",
    archetypeId: "Sang Visioner Sosial",
    archetypeEn: "The Vision Connector",
    taglineId: "Masa depan yang menghubungkan orang.",
    taglineEn: "A future that connects people.",
    descriptionId:
      "Anda melihat kemungkinan yang belum ada — dan langsung membayangkan siapa yang perlu duduk di meja yang sama. Intuisi Anda sosial: bukan hanya ide, tapi ekosistem manusia di sekitarnya.",
    descriptionEn:
      "You see possibilities that don't exist yet — and immediately imagine who needs to sit at the same table. Your intuition is social: not just ideas, but the human ecosystem around them.",
    strengthsId: [
      "Menyatukan orang dengan visi yang memotivasi",
      "Membaca tren sebelum menjadi mainstream",
      "Menjadi magnet ide di komunitas atau tim",
    ],
    strengthsEn: [
      "Uniting people with motivating vision",
      "Reading trends before they go mainstream",
      "Being an idea magnet in community or team",
    ],
    shadowId: [
      "Terlalu banyak proyek sekaligus karena setiap visi terasa penting",
      "Frustrasi saat orang tidak secepat Anda melihat potensi",
    ],
    shadowEn: [
      "Too many projects at once because every vision feels vital",
      "Frustration when others don't see potential as fast as you do",
    ],
    relationshipId:
      "Anda membawa pasangan ke dalam dunia ide — rencana besar, mimpi bersama, jaringan pertemanan yang luas. Pastikan ada ruang untuk keintiman kecil, bukan hanya panggung bersama.",
    relationshipEn:
      "You bring your partner into a world of ideas — big plans, shared dreams, wide friendship networks. Ensure room for small intimacy, not just shared stage.",
    careerId:
      "Community building, brand strategy, social entrepreneurship, atau innovation lead. Anda unggul membangun gerakan — bukan hanya produk, tapi narasi yang menggerakkan orang.",
    careerEn:
      "Community building, brand strategy, social entrepreneurship, or innovation lead. You excel at building movements — not just products, but narratives that move people.",
    growthId: "Selesaikan satu visi sepenuhnya sebelum membuka yang berikutnya.",
    growthEn: "Finish one vision fully before opening the next.",
    accent: "#d4a853",
    element: "udara",
    symbolDescriptionId:
      "Enam titik hexagonal dengan garis radiasi ke luar — amber tipis, pola jaring sosial abstrak.",
    symbolDescriptionEn:
      "Hexagonal six dots with radiating lines outward — thin amber, abstract social network pattern.",
  },
  7: {
    number: 7,
    type: "Intuiting Introvert",
    archetypeId: "Sang Analis Mistik",
    archetypeEn: "The Mystic Analyst",
    taglineId: "Logika yang berbisik ke intuisi.",
    taglineEn: "Logic that whispers to intuition.",
    descriptionId:
      "Anda mengajukan pertanyaan yang tidak nyaman — bukan untuk provokasi, tapi karena kebenaran yang dangkal terasa haus. Analisis dan mistisisme berjalan berdampingan dalam cara Anda memahami dunia.",
    descriptionEn:
      "You ask uncomfortable questions — not to provoke, but because shallow truth feels thirsty. Analysis and mysticism walk side by side in how you understand the world.",
    strengthsId: [
      "Menembus permukaan informasi ke pola tersembunyi",
      "Kombinasi riset mendalam dengan gut feeling yang terasah",
      "Memberikan perspektif yang mengubah cara orang berpikir",
    ],
    strengthsEn: [
      "Cutting through information surface to hidden patterns",
      "Combining deep research with honed gut feeling",
      "Offering perspectives that shift how people think",
    ],
    shadowId: [
      "Isolasi intelektual — sulit merasa 'cocok' dengan kebanyakan orang",
      "Overthinking hingga keputusan tertunda tanpa batas",
    ],
    shadowEn: [
      "Intellectual isolation — hard to feel you 'fit' with most people",
      "Overthinking until decisions delay without end",
    ],
    relationshipId:
      "Anda butuh pasangan yang menghargai kedalaman — percakapan filosofis, ruang introspeksi, dan kejujuran intelektual. Small talk berlebihan melelahkan; koneksi otak dan jiwa adalah foreplay Anda.",
    relationshipEn:
      "You need a partner who values depth — philosophical talk, introspective space, intellectual honesty. Excess small talk drains you; mind-and-soul connection is your foreplay.",
    careerId:
      "Riset, data science dengan nuansa humaniora, filosofi terapan, strategy consulting, atau spiritual-tech. Anda dihargai sebagai thinker yang tidak takut bertanya 'mengapa sebenarnya?'",
    careerEn:
      "Research, data science with humanities nuance, applied philosophy, strategy consulting, or spiritual-tech. You're valued as a thinker unafraid to ask 'why, really?'",
    growthId: "Ambil satu keputusan kecil hari ini tanpa analisis tambahan.",
    growthEn: "Make one small decision today without extra analysis.",
    accent: "#6b8cae",
    element: "ether",
    symbolDescriptionId:
      "Segitiga dengan lingkaran di dalam dan garis vertikal — steel blue monoline, simbol alkimia modern.",
    symbolDescriptionEn:
      "Triangle with inner circle and vertical line — steel blue monoline, modern alchemical symbol.",
  },
  8: {
    number: 8,
    type: "Thinking Extrovert",
    archetypeId: "Sang Strategis Kuasa",
    archetypeEn: "The Power Strategist",
    taglineId: "Authority yang dibangun, bukan diwarisi.",
    taglineEn: "Authority built, not inherited.",
    descriptionId:
      "Berbeda dari pemimpin yang membuka jalan, Anda menguasai medan yang sudah ada — mengoptimalkan, menskalakan, mengamankan posisi. Strategi Anda panjang: langkah tiga tahun dari sekarang sudah terbayang.",
    descriptionEn:
      "Unlike the leader who opens paths, you master existing terrain — optimising, scaling, securing position. Your strategy is long: the move three years from now is already imagined.",
    strengthsId: [
      "Membaca dinamika kekuatan dalam organisasi atau negosiasi",
      "Mengalokasikan resource dengan efisiensi tinggi",
      "Membangun reputasi sebagai figure yang bisa diandalkan",
    ],
    strengthsEn: [
      "Reading power dynamics in organisations or negotiation",
      "Allocating resources with high efficiency",
      "Building reputation as a figure who can be relied on",
    ],
    shadowId: [
      "Workaholic — mengukur nilai diri dari pencapaian material",
      "Kesulitan menunjukkan kerentanan di balik persona kuat",
    ],
    shadowEn: [
      "Workaholic — measuring self-worth from material achievement",
      "Difficulty showing vulnerability behind a strong persona",
    ],
    relationshipId:
      "Anda membawa stabilitas dan ambisi ke dalam hubungan — pasangan merasa aman secara finansial dan strategis. Namun intimacy butuh waktu di mana Anda tidak sedang 'on' sebagai strategis.",
    relationshipEn:
      "You bring stability and ambition to relationships — partners feel financially and strategically safe. Yet intimacy needs time when you're not 'on' as the strategist.",
    careerId:
      "Executive, finance, legal strategy, M&A, atau entrepreneurship scale-up. Anda unggul di arena di mana leverage, timing, dan resource allocation menentukan kemenangan.",
    careerEn:
      "Executive, finance, legal strategy, M&A, or scale-up entrepreneurship. You excel in arenas where leverage, timing, and resource allocation decide victory.",
    growthId: "Luangkan satu momen minggu ini tanpa agenda produktif sama sekali.",
    growthEn: "Allow one moment this week with no productive agenda at all.",
    accent: "#a89070",
    element: "api",
    symbolDescriptionId:
      "Infinity symbol vertikal dengan garis horizontal di tengah — bronze monoline, simbol keseimbangan kekuatan.",
    symbolDescriptionEn:
      "Vertical infinity symbol with horizontal line at centre — bronze monoline, power balance symbol.",
  },
  9: {
    number: 9,
    type: "Insting",
    archetypeId: "Sang Penjaga Naluri",
    archetypeEn: "The Instinct Guardian",
    taglineId: "Radar emosional yang tajam.",
    taglineEn: "A sharp emotional radar.",
    descriptionId:
      "Angka 9 membawa radar emosional yang tajam. Anda merasakan ruangan sebelum membacanya — bukan melalui analisis, tapi melalui frekuensi yang sulit dijelaskan. Naluri Anda adalah kompas yang jarang salah arah.",
    descriptionEn:
      "Number 9 carries a sharp emotional radar. You feel a room before reading it — not through analysis, but through a frequency that's hard to explain. Your instinct is a compass that rarely points wrong.",
    strengthsId: [
      "Membaca niat tersembunyi di balik kata-kata sopan",
      "Menjadi penengah alami saat emosi tim memuncak",
      "Mengambil keputusan cepat saat data belum lengkap tapi 'terasa benar'",
    ],
    strengthsEn: [
      "Reading hidden intent behind polite words",
      "Being a natural mediator when team emotions peak",
      "Making fast decisions when data is incomplete but 'feels right'",
    ],
    shadowId: [
      "Mengorbankan batas diri karena terlalu peka terhadap orang lain",
      "Sulit menjelaskan keputusan intuitif kepada pihak yang butuh bukti",
    ],
    shadowEn: [
      "Sacrificing boundaries from being too attuned to others",
      "Struggling to explain intuitive decisions to those needing proof",
    ],
    relationshipId:
      "Anda merasakan pasangan — mood, jarak, ketidakjujuran kecil — sebelum mereka sadar sendiri. Cinta Anda dalam bentuk perhatian halus; pasangan yang hanya melihat grand gesture mungkin melewatkan bahasa Anda.",
    relationshipEn:
      "You sense your partner — mood, distance, small dishonesty — before they do. Your love is subtle attention; partners who only see grand gestures may miss your language.",
    careerId:
      "HR empatik, crisis management, creative direction, healing arts, atau peran yang menuntut people sense. Anda unggul saat keputusan perlu human judgment, bukan spreadsheet saja.",
    careerEn:
      "Empathetic HR, crisis management, creative direction, healing arts, or roles demanding people sense. You excel when decisions need human judgment, not spreadsheets alone.",
    growthId: "Catat satu keputusan intuitif yang terbukti benar — jadi bukti untuk diri sendiri.",
    growthEn: "Note one intuitive decision that proved right — evidence for yourself.",
    accent: "#8b7355",
    element: "ether",
    symbolDescriptionId:
      "Sembilan titik dalam grid 3×3 dengan satu titik terang di tengah — earth brown linework, pola radar abstrak.",
    symbolDescriptionEn:
      "Nine dots in a 3×3 grid with one bright centre dot — earth brown linework, abstract radar pattern.",
  },
};

export function getCharacter(number: number): CharacterProfile {
  const character = characters[number];
  if (!character) {
    throw new Error(`Character ${number} not found`);
  }
  return character;
}

export const elementLabels: Record<Element, { id: string; en: string }> = {
  api: { id: "Api", en: "Fire" },
  air: { id: "Air", en: "Water" },
  tanah: { id: "Tanah", en: "Earth" },
  udara: { id: "Udara", en: "Air" },
  ether: { id: "Ether", en: "Ether" },
};
