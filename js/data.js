/* =========================================================
   PORTFOLYO İÇERİĞİ
   Yeni proje / makale / link eklemek için sadece bu dosyayı düzenle.
   Her metin alanı { tr: "...", en: "..." } şeklindedir.
   ========================================================= */
window.PORTFOLIO = {
  owner: {
    name: "Emir Bekar",
    handle: "Emiukob",
    email: "emir.bekar@bilgiedu.net",
    links: {
      youtube: "https://www.youtube.com/@emiukob",
      github: "https://github.com/emiukob?tab=repositories",
      curseforge: "https://www.curseforge.com/members/emiukob/projects",
      linkedin: "https://www.linkedin.com/in/emir-bekar-883410360"
    }
  },

  /* ---------- HARİTA BÖLGELERİ ----------
     rect: haritadaki tıklanabilir alan (% cinsinden: left, top, width, height)
     door: karakterin yürüyeceği son nokta (%)
     path: meydandan (fıskiye) kapıya giden ara noktalar (%)            */
  regions: [
    {
      id: "studyo", icon: "🎬", color: "#ff5d73",
      thumb: { bgPos: "34% 21%", bgSize: "450%" },
      rect: { left: 26, top: 7, width: 18, height: 30 },
      door: { x: 33.5, y: 33 },
      path: [{ x: 50, y: 47 }, { x: 43, y: 42 }, { x: 36, y: 39 }],
      title: { tr: "Kanal", en: "Channel" },
      subtitle: { tr: "Stüdyo", en: "Studio" }
    },
    {
      id: "kutuphane", icon: "📚", color: "#7cc4ff",
      thumb: { bgPos: "68.5% 20%", bgSize: "450%" },
      rect: { left: 56, top: 7, width: 22, height: 32 },
      door: { x: 67, y: 37 },
      path: [{ x: 51, y: 47 }, { x: 57, y: 43 }, { x: 64, y: 40 }],
      title: { tr: "Kütüphane", en: "Library" },
      subtitle: { tr: "Sertifika & Makale", en: "Certs & Articles" }
    },
    {
      id: "atolye", icon: "🔨", color: "#ffb347",
      thumb: { bgPos: "33% 63%", bgSize: "450%" },
      rect: { left: 24, top: 47, width: 17, height: 27 },
      door: { x: 31, y: 69 },
      path: [{ x: 49, y: 55 }, { x: 43.6, y: 59 }, { x: 40, y: 66 }, { x: 37, y: 70 }],
      title: { tr: "Projeler", en: "Projects" },
      subtitle: { tr: "Atölye", en: "Workshop" }
    },
    {
      id: "kamp", icon: "🔥", color: "#9cff7a",
      thumb: { bgPos: "71.5% 67%", bgSize: "450%" },
      rect: { left: 61, top: 52, width: 17, height: 25 },
      door: { x: 65, y: 70 },
      path: [{ x: 51, y: 55 }, { x: 57, y: 59 }, { x: 60, y: 66 }],
      title: { tr: "Hakkımda", en: "About Me" },
      subtitle: { tr: "Ben Emir", en: "I'm Emir" }
    }
  ],

  /* ---------- 🎬 STÜDYO ---------- */
  youtube: {
    subscribers: "12.000+",
    tagline: {
      tr: "Kendi dünyamı inşa edip toplulukla birlikte keşfediyorum.",
      en: "Building my own worlds and exploring them with the community."
    },
    // İstersen son videolarını ekle: { id: "YOUTUBE_VIDEO_ID", title: {tr, en} }
    // id verilirse kapak görseli otomatik çekilir.
    videos: [
      {
        id: "RJjGuy7exfE",
        isShort: true,
        title: {
          tr: "Little Boy",
          en: "Little Boy"
        },
        tag: "⚡ Shorts"
      },
      {
        id: "OcehEM7JuSM",
        isShort: true,
        title: {
          tr: "The Golem Every Village Needs",
          en: "The Golem Every Village Needs"
        },
        tag: "⚡ Shorts"
      },
      {
        id: "D9VGctjSDfM",
        isShort: true,
        title: {
          tr: "Minecraft Chicken Egg Starts a Domino Chain",
          en: "Minecraft Chicken Egg Starts a Domino Chain"
        },
        tag: "⚡ Shorts"
      }
    ]
  },

  /* ---------- 🔨 ATÖLYE ---------- */
  // category: "robotics" | "tool" | "game" | "mod"
  projects: [
    {
      name: "Build Hunt",
      icon: "🏗️",
      image: "assets/buildhunt.png",
      category: "game",
      launchingSoon: true,
      color: "#ffaa00",
      desc: {
        tr: "Bölümlerini yapay zekâ hattıyla ürettiğim mobil pixel art bulmaca oyunu. Bir LLM ajanı bölümleri çiziyor ve beam search her bölümün çözülebilir olduğunu garanti ediyor. PyTorch'la eğittiğim PPO ajanı her bölümü yaklaşık 1 saniyede 300 kez oynayıp zorluğunu ölçüyor; 67 bölüm bu ölçümle kolay, orta, zor ve boss eğrisine oturtuldu. Ajanın çizimleriyle eğittiğim Stable Diffusion LoRA'sı çevrimdışı yeni bölüm taslakları üretiyor. 5 bölümlük demo tarayıcıda oynanabilir.",
        en: "A mobile pixel art puzzle game whose levels come from an AI pipeline. An LLM agent draws each level and beam search guarantees it is solvable. A PPO agent I trained in PyTorch plays every level 300 times in about a second to measure its difficulty, which balanced 67 levels into an easy, medium, hard and boss curve. A Stable Diffusion LoRA trained on the agent's drawings drafts new levels offline. A 5-level demo is playable in the browser."
      },
      tags: ["Unity 6", "C#", "PyTorch", "PPO", "LLM Agent", "Stable Diffusion", "LoRA", "Beam Search"],
      links: {
        play: "games/build-hunt/",
        github: "https://github.com/emiukob/Build_Hunt"
      }
    },
    {
      name: "Adaptive Formation Control · Swarm Robots",
      icon: "🤖",
      image: "assets/ieee_adaptive_formation.png",
      category: "robotics",
      released: true,
      color: "#4fd8ff",
      desc: {
        tr: "4 özel ESP32 robotlu lider-takipçi sürü (IEEE ICHORA 2026 birinci yazar). Karar mantığı ağacı, üçgen–çizgi formasyon geçişi, bulanık mantıklı hız kontrolü, AprilTag konumlama, Kalman filtresi ve ESP-NOW haberleşmesi geliştirildi.",
        en: "Leader-follower swarm with 4 custom ESP32 robots (IEEE ICHORA 2026 first author). Built decision-tree logic, triangle-to-line formation switching, fuzzy-logic velocity control, AprilTag localization, Kalman filtering, and ESP-NOW communication."
      },
      tags: ["Python", "ESP32", "Fuzzy Logic", "AprilTag", "Kalman Filter", "ESP-NOW"],
      links: {
        github: "https://github.com/emiukob/Adaptive-Formation",
        youtube: "https://youtu.be/iFn0FmXGxuo",
        ieee: "https://ieeexplore.ieee.org/document/11537161"
      }
    },
    {
      name: "MARL Swarm Navigation",
      icon: "🧠",
      image: "assets/1780926969026.jfif",
      category: "robotics",
      released: true,
      color: "#7cc4ff",
      desc: {
        tr: "Robotların haberleşmeden, ortak bir politikayla engellerden kaçarak hedefe ulaştığı PPO tabanlı çok ajanlı pekiştirmeli öğrenme (MARL) sürü navigasyonu; simülasyon ortamı, ödül fonksiyonu, yazılım, testler ve analiz geliştirildi.",
        en: "PPO-based Multi-Agent Reinforcement Learning (MARL) swarm navigation where robots reach targets while avoiding obstacles under a shared policy without inter-agent communication; built simulation environment, reward shaping, software, testing, and analysis."
      },
      tags: ["PPO", "MARL", "Python", "Swarm Robotics", "RL"],
      links: {
        youtube: "https://youtu.be/MgqVK3rbWuk",
        ieee: "https://ieeexplore.ieee.org/document/11537199"
      }
    },
    {
      name: "Match 3D Mobile Game",
      icon: "🧩",
      image: "assets/match3dlogo.png",
      category: "game",
      wip: true,
      color: "#ff6b8b",
      desc: {
        tr: "Unity 6 ve Blender ile geliştirilen; sıfır GC bellek yönetimi, 3D fizik eşleşmesi ve meta-game (Daily Rewards, Lucky Spin, Store) döngülerine sahip hibrit-casual mobil oyunu.",
        en: "Production-ready hybrid-casual mobile game built in Unity 6 and Blender featuring zero-GC pooling, 3D physics matching, and meta-game retention loops."
      },
      tags: ["Unity 6", "C#", "Blender", "Mobile", "URP"],
      links: {
        github: "https://github.com/emiukob/Match3D",
        youtube: "https://youtube.com/shorts/lpJupVP5a8Y"
      }
    },
    {
      name: "AC-130 Gunship Sim",
      icon: "✈️",
      image: "assets/ac130logo.png?v=2",
      category: "game",
      wip: true,
      color: "#5087c7",
      desc: {
        tr: "Unity 6 ile geliştirilen; özel FLIR termal kamera shader'ı, dinamik arazi deformasyonu ve askeri HUD telemetrisi olan AC-130 yakın hava desteği simülasyonu.",
        en: "Close Air Support (AC-130) simulation game built in Unity 6 featuring custom FLIR thermal shaders, dynamic terrain destruction, and avionics HUD."
      },
      tags: ["Unity 6", "C#", "Shaders", "Physics"],
      links: {
        github: "https://github.com/emiukob/Gunship_Game_Unity_6",
        youtube: "https://www.youtube.com/shorts/JPgVjzYVN84"
      }
    },
    {
      name: "Forza Horizon 6 Mobile Cockpit",
      icon: "🏎️",
      image: "assets/horizon6.png",
      category: "tool",
      released: true,
      color: "#ff6a3d",
      desc: {
        tr: "Telefonu kablosuz 60Hz yarış göstergesine dönüştüren gerçek zamanlı Forza Horizon 6 UDP telemetri paneli.",
        en: "Real-time 60Hz UDP wireless mobile racing telemetry cockpit for Forza Horizon 6."
      },
      tags: ["Node.js", "UDP", "Mobile", "Realtime"],
      links: { github: "https://github.com/emiukob/Forza_Telemetry_Dashboard" }
    },
    {
      name: "LAN Drop",
      icon: "⚡",
      image: "assets/landroplogo.png",
      category: "tool",
      released: true,
      color: "#c0e06a",
      desc: {
        tr: "Yerel Wi-Fi ağı üzerinden bilgisayar ve mobil cihazlar arasında 8MB parça akışı ile sınırsız boyutta dosya aktaran sıfır kurulumlu Python & FastAPI aracı.",
        en: "Zero-config Python & FastAPI tool for bi-directional local Wi-Fi file streaming with 8MB chunking and unlimited file sizes."
      },
      tags: ["Python", "FastAPI", "Streaming", "Zero-Config"],
      links: { github: "https://github.com/emiukob/LAN_Drop-mobile_phone-" }
    },
    {
      name: "Hologram Projector",
      icon: "🧊",
      image: "assets/curseforgehologramblock.png",
      category: "mod",
      released: true,
      color: "#5ee0c0",
      desc: {
        tr: "Oyundaki herhangi bir eşya veya bloğun devasa, parıldayan ve dönen 3D hologramlarını yansıtan modern bilim-kurgu Minecraft modu.",
        en: "A modern sci-fi Minecraft utility mod capable of projecting giant, glowing, 3D rotating holograms of any item or block in the game."
      },
      tags: ["Java", "Minecraft", "3D Hologram", "Modding"],
      links: { curseforge: "https://www.curseforge.com/minecraft/mc-mods/hologram-block" }
    },
    {
      name: "Transformer Vehicles",
      icon: "🚗",
      image: "assets/transformervehicleslogo.png",
      category: "mod",
      released: true,
      color: "#ff8a2a",
      desc: {
        tr: "Araba, tekne ve uçak arasında mekanik dönüşüm animasyonlarıyla şekil değiştiren tek bir araç ekleyen GeckoLib tabanlı Fabric Minecraft modu.",
        en: "A GeckoLib-powered Fabric Minecraft mod adding one vehicle that transforms between a car, a boat and a flyer with full mechanical transformation animations."
      },
      tags: ["Java", "Fabric", "GeckoLib", "Vehicles"],
      links: { curseforge: "https://www.curseforge.com/minecraft/mc-mods/transformer-vehicles-by-emiukob" }
    },
    {
      name: "AC-130 Gunship",
      icon: "🛩️",
      image: "assets/ac130modlogo.png",
      category: "mod",
      released: true,
      color: "#63a4ff",
      desc: {
        tr: "Taktik telsizle yörüngedeki AC-130 gunship uçağını çağırıp termal (FLIR) kamera üzerinden havadan ateş desteği sağlamanızı sağlayan Minecraft modu.",
        en: "A Minecraft mod that lets you call in an orbiting AC-130 gunship with a tactical radio and rain fire from above through a thermal (FLIR) camera."
      },
      tags: ["Java", "Minecraft", "FLIR", "Modding"],
      links: { curseforge: "https://www.curseforge.com/minecraft/mc-mods/ac-130-gunship" }
    },
    {
      name: "Instant Camera",
      icon: "📷",
      image: "assets/instantcameralogo.png",
      category: "mod",
      released: true,
      color: "#f5c542",
      desc: {
        tr: "Minecraft dünyanızda anlık gerçek fotoğraflar çekip ölümsüzleştirmenizi sağlayan şipşak kamera modu.",
        en: "A Minecraft mod that lets you capture real in-game photos of your world with an instant camera."
      },
      tags: ["Java", "Minecraft", "Camera", "Modding"],
      links: { curseforge: "https://www.curseforge.com/minecraft/mc-mods/instant-camera" }
    },
    {
      name: "Chicken Gun",
      icon: "🐔",
      image: "assets/chickengunlogo.png",
      category: "mod",
      released: true,
      color: "#ff7b54",
      desc: {
        tr: "Gerçek bir tavuğu elinize alıp yumurta fırlatan bir silaha dönüştüren, tohumla yeniden doldurup istediğinizde geri bırakabildiğiniz eğlenceli Minecraft modu.",
        en: "A fun Minecraft mod where you pick up a real chicken and use it as an egg-firing gun—feed it seeds to reload and release it whenever you like."
      },
      tags: ["Java", "Minecraft", "Weapons", "Modding"],
      links: { curseforge: "https://www.curseforge.com/minecraft/mc-mods/chicken-gun" }
    },
    {
      name: "Water Gun",
      icon: "🔫",
      image: "assets/watergunlogo.png",
      category: "mod",
      released: true,
      color: "#38bdf8",
      desc: {
        tr: "Doldurulabilir 3D su tabancası ekleyen; yangın söndürme, lavı obsidyene çevirme, betonu sertleştirme ve ekinleri sulama özelliklerine sahip Minecraft modu.",
        en: "A refillable 3D water gun Minecraft mod spraying an arcing stream that puts out fires, turns lava into obsidian, hardens concrete, and waters crops."
      },
      tags: ["Java", "Minecraft", "3D Item", "Modding"],
      links: { curseforge: "https://www.curseforge.com/minecraft/mc-mods/water-gun-by-emiukob" }
    }
  ],

  /* ---------- 📚 KÜTÜPHANE (Sertifikalar & Makaleler) ---------- */
  certificates: [
    {
      title: {
        tr: "Basic Python Programming for Business Analytics",
        en: "Basic Python Programming for Business Analytics"
      },
      issuer: "Arizona State University",
      logo: "assets/1631309406468.jfif",
      color: "#8c1d40",
      tag: "Python / Data"
    },
    {
      title: {
        tr: "İHA 0/1 Sportif / Amatör Pilot Lisansı",
        en: "UAV 0/1 Sport / Amateur Pilot License"
      },
      issuer: {
        tr: "SHGM / Sivil Havacılık Genel Müdürlüğü",
        en: "SHGM / Turkish Directorate General of Civil Aviation"
      },
      logo: "assets/1631341069264.jfif",
      color: "#0066b3",
      tag: "Aviation / UAV"
    }
  ],

  articles: [
    {
      icon: "🤖",
      image: "assets/1780926969026.jfif",
      date: "IEEE · 2026",
      title: {
        tr: "Multi Agent Reinforcement Learning Based Swarm Navigation",
        en: "Multi Agent Reinforcement Learning Based Swarm Navigation"
      },
      desc: {
        tr: "Çoklu ajan pekiştirmeli öğrenme (MARL) tabanlı sürü robotik navigasyon sistemleri üzerine akademik bildiri.",
        en: "Academic paper on swarm robotic navigation systems based on multi-agent reinforcement learning (MARL)."
      },
      publisher: "IEEE Xplore · HORA Congress",
      tag: "MARL / AI / Robotics",
      url: "https://ieeexplore.ieee.org/document/11537199"
    },
    {
      icon: "🤖",
      image: "assets/ieee_adaptive_formation.png",
      date: "IEEE · 2026",
      title: {
        tr: "Adaptive Formation Control for Collaborative Swarm Robots",
        en: "Adaptive Formation Control for Collaborative Swarm Robots"
      },
      desc: {
        tr: "Dinamik ortamlarda ve dar koridorlarda işbirlikçi sürü robotları için lider-takipçi paradigması, üçgen-çizgi formasyon geçişi ve bulanık mantık (Fuzzy Logic) tabanlı adaptif ACC kontrol mimarisi.",
        en: "This paper proposes an adaptive formation control framework for collaborative swarm robots in dynamic environments and constrained corridors. Features leader-follower tracking, dynamic TRIANGLE-to-LINE formation switching via FSM, and a fuzzy-logic based ACC mechanism eliminating stop-and-go oscillations (validated in Webots)."
      },
      publisher: "IEEE Xplore · HORA Congress",
      tag: "Swarm Robotics / Fuzzy Logic / Webots",
      url: "https://ieeexplore.ieee.org/abstract/document/11537161"
    }
  ],

  /* ---------- 🔥 KAMP ATEŞİ ---------- */
  about: {
    bio: {
      tr: "Selam, ben Emir Bekar! Mekatronik Mühendisiyim; robotik, yapay zekâ ve yazılım geliştirmeye tutkuyla bağlı bir mühendis ve Emiukob olarak 12.000+ kişilik YouTube topluluğuna içerik üreten bir geliştiriciyim. IEEE'de yayımlanan Çoklu Ajan Pekiştirmeli Öğrenme (MARL) ve Sürü Robotik araştırmalarımın yanı sıra; Unity 6 ile simülasyon ve mobil oyunlar, Python/Node.js ile ağ ve telemetri araçları, Java ile popüler Minecraft modları geliştiriyorum. Mühendislik prensiplerini ve yaratıcı fikirleri çalışan ürünlere dönüştürmeyi seviyorum.",
      en: "Hi, I'm Emir Bekar! I'm a Mechatronics Engineer passionate about robotics, AI, and software development, as well as an indie developer and content creator behind the 12,000+ subscriber YouTube channel Emiukob. Alongside published academic research on Multi-Agent Reinforcement Learning (MARL) and Swarm Robotics in IEEE Xplore; I develop physics simulations and mobile games in Unity 6, high-performance networking & telemetry tools in Python/Node.js, and popular Minecraft mods in Java. I love transforming engineering principles and creative ideas into polished, functional software."
    },
    skills: [
      {
        icon: "🤖",
        color: "#4fd8ff",
        label: { tr: "Robotik & Kontrol", en: "Robotics & Control" },
        items: ["FANUC RoboGuide", "RoboDK", "Webots", "ESP32 / ESP-NOW", "OpenCV / AprilTag", "Fuzzy Logic", "Kalman Filter", "PPO / MARL", "MATLAB / ANSYS"]
      },
      {
        icon: "⚙️",
        color: "#9cff7a",
        label: { tr: "Otomasyon & CAD", en: "Automation & CAD" },
        items: ["Siemens TIA Portal", "PLC", "WinCC HMI", "SCADA", "Factory I/O", "Autodesk Inventor", "AutoCAD", "Revit"]
      },
      {
        icon: "💻",
        color: "#ffd76a",
        label: { tr: "Yazılım & Gömülü", en: "Software & Embedded" },
        items: ["Python", "C / C++", "C#", "Java (Fabric / GeckoLib)", "Dart / Flutter", "FastAPI", "Git"]
      },
      {
        icon: "🎮",
        color: "#ff6b8b",
        label: { tr: "Oyun & Simülasyon", en: "Game & Simulation" },
        items: ["Unity 6", "Blender", "URP / Shaders", "UDP Telemetry", "Pixel Art"]
      }
    ]
  }
};
