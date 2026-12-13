/* Singgah mockup data — ETS corridor from JB Sentral northbound to Johor towns.
   Everything here is ILLUSTRATIVE: operators, owners, prices, hours, voice notes and
   train timings are fictional (challenge rule: no real people's data, no partner claims).
   Map coordinates are in a 330 × 200 unit grid per town. */
window.SINGGAH = {
  trip: {
    traveller: "Aisyah",
    party: 2,
    from: "JB Sentral",
    to: "Kluang",
    destinations: ["Kluang", "Segamat", "Labis", "Kulai"],
    date: "Sat, 13 Dec",
    train: "ETS 9422",
    dep: "08:30",
    arr: "10:55"
  },

  interests: [
    { id: "craft", label: "Crafts & making" },
    { id: "food", label: "Local food" },
    { id: "nature", label: "Farms & nature" },
    { id: "heritage", label: "Heritage" },
    { id: "kids", label: "Good for kids" }
  ],

  stopLengths: [
    { id: "2-3h", label: "2–3 hrs", min: 120, max: 180 },
    { id: "3-4h", label: "3–4 hrs", min: 180, max: 240 },
    { id: "half", label: "Half day", min: 200, max: 600 }
  ],

  // Northbound from JB Sentral. stopMin = minutes between arrival and the next ETS departure.
  stations: [
    { name: "JB Sentral", served: true, origin: true },
    { name: "Kempas Baru", served: false },
    { name: "Kulai", arr: "08:58", next: "11:10", nextTrain: "ETS 9424", endArr: "12:55", stop: "2h 12m", stopMin: 132, tags: ["food", "kids", "nature"], served: true, highlight: "Quick family stopover" },
    { name: "Layang-Layang", served: false },
    { name: "Rengam", served: false },
    { name: "Kluang", arr: "09:40", next: "13:20", nextTrain: "ETS 9426", endArr: "14:35", stop: "3h 40m", stopMin: 220, tags: ["craft", "food", "nature"], served: true, best: true, highlight: "Best match for crafts & food" },
    { name: "Paloh", served: false },
    { name: "Bekok", served: false },
    { name: "Labis", arr: "10:25", next: "12:35", nextTrain: "ETS 9426", endArr: "13:15", stop: "2h 10m", stopMin: 130, tags: ["nature", "craft"], served: true, highlight: "Eco-trail & pasar kuih" },
    { name: "Segamat", arr: "10:55", next: "13:40", nextTrain: "ETS 9428", endArr: "15:50", stop: "2h 45m", stopMin: 165, tags: ["heritage", "food"], served: true, highlight: "Heritage & kopi trail" }
  ],

  weatherByTown: {
    Kluang:  { now: "31°", summary: "Thunderstorm likely 11 am – 2 pm", chance: 70, swapOut: "Pineapple farm walk", swapIn: "Hand-drawn batik class" },
    Kulai:   { now: "31°", summary: "Light showers around 10:30 am", chance: 55, swapOut: "Pineapple farm tasting", swapIn: "Traditional kuih class" },
    Labis:   { now: "30°", summary: "Afternoon rain expected", chance: 65, swapOut: "Belumut forest trail", swapIn: "Village batik workshop" },
    Segamat: { now: "32°", summary: "Passing shower around 12:00 pm", chance: 60, swapOut: "Riverfront heritage walk", swapIn: "Kuda Kepang studio demo" }
  },

  /* Wayfinding layers per town (Doaa's last-mile design):
     exit  = station gate where visitors step off the platform
     roads = town streets (drawn light grey)
     shaded = covered / tree-lined five-foot ways (drawn green)
     water = optional river path
     landmarks = small labels that help people orient themselves */
  mapLayouts: {
    Kluang: {
      exit: { x: 40, y: 100, label: "Gate A · Station" },
      roads: [
        { d: "M0 60 H330", name: "Jalan Stesen" },
        { d: "M0 150 H330", name: "Jalan Pasar" },
        { d: "M200 0 V200", name: "Jalan Besar" }
      ],
      shaded: ["M40 100 H200 V60 H330", "M200 150 H250"],
      water: null,
      landmarks: [
        { x: 268, y: 20, text: "Pasar Kluang" },
        { x: 82, y: 176, text: "Bus bay" }
      ]
    },
    Kulai: {
      exit: { x: 40, y: 100, label: "Gate B · Station" },
      roads: [
        { d: "M0 44 H330", name: "Jalan Raya" },
        { d: "M0 128 H330", name: "Jalan Kampung" },
        { d: "M150 0 V200", name: "Jalan Bandar" }
      ],
      shaded: ["M40 100 H150 V44", "M150 128 H300"],
      water: null,
      landmarks: [
        { x: 236, y: 20, text: "Masjid" },
        { x: 230, y: 180, text: "Pasar malam" }
      ]
    },
    Labis: {
      exit: { x: 40, y: 100, label: "Station North exit" },
      roads: [
        { d: "M0 44 H330", name: "Main street" },
        { d: "M0 98 H330" },
        { d: "M236 0 V200", name: "Jalan Kedai" }
      ],
      shaded: ["M40 100 H150 V44 H236"],
      water: "M0 170 C 90 150 170 186 330 160",
      landmarks: [
        { x: 150, y: 24, text: "Pekan Labis" },
        { x: 60, y: 182, text: "Sungai Labis" }
      ]
    },
    Segamat: {
      exit: { x: 40, y: 100, label: "Walkway · Sentral" },
      roads: [
        { d: "M0 70 H330", name: "Jalan Genuang" },
        { d: "M0 140 H330", name: "Jalan Pasar" },
        { d: "M124 0 V200", name: "Jalan Kampung Baru" }
      ],
      shaded: ["M40 100 H124 V140", "M124 70 H288 V104"],
      water: "M0 22 C 110 10 200 34 330 18",
      landmarks: [
        { x: 214, y: 186, text: "Sungai Segamat" },
        { x: 230, y: 56, text: "Dataran" }
      ]
    }
  },

  operators: {
    /* ---------- Kluang ---------- */
    kopi: {
      name: "Kopi Pak Ali",
      owner: "Pak Ali",
      title: "Charcoal kopi roasting demo",
      img: "img/kopi.jpg",
      mins: 45, price: 15, indoor: true,
      perk: "Free 100g roast pack",
      access: { mode: "walk", text: "8 min walk", dist: "650 m", note: "Shaded five-foot way along Jalan Stesen" },
      hours: "Tue–Sun, 9 am – 5 pm",
      map: { x: 120, y: 60 },
      desc: "Watch traditional charcoal wok coffee roasting in an old Kluang shophouse, with fresh tasting.",
      voice: {
        bm: "Saya Ali. Saya bakar kopi cara lama, guna kuali besar dan arang, dekat stesen Kluang — jalan kaki lapan minit. Boleh tunjuk cara bakar kopi, lebih kurang 45 minit, lima belas ringgit seorang. Buka Selasa sampai Ahad, pukul 9 pagi hingga 5 petang.",
        en: "I'm Ali. I roast coffee the old way, in a big wok over charcoal, near Kluang station — an 8-minute walk. I can show how it's roasted, about 45 minutes, RM15 per person. Open Tuesday to Sunday, 9 am to 5 pm."
      }
    },
    batik: {
      name: "Rumah Batik Mak Teh",
      owner: "Mak Teh",
      title: "Hand-drawn batik class",
      img: "img/batik.jpg",
      mins: 90, price: 45, indoor: true,
      perk: "Take home your painted cloth",
      access: { mode: "car", text: "4 min by e-hailing", dist: "1.4 km", note: "RM6 Grab from Station North exit" },
      hours: "Daily, 10 am – 6 pm",
      map: { x: 250, y: 40 },
      desc: "Paint your own cloth with wax and dye in a shaded Kluang studio."
    },
    farm: {
      name: "Ladang Nanas Sri Lalang",
      owner: "Encik Rahim",
      title: "Pineapple farm walk & tasting",
      img: "img/farm.jpg",
      mins: 60, price: 20, indoor: false,
      perk: "Fresh pineapple juice included",
      access: { mode: "car", text: "15 min by e-hailing", dist: "9 km", note: "RM14 Grab · easy return pickup" },
      hours: "Daily, 8 am – 4 pm",
      map: { x: 290, y: 150 },
      desc: "Walk the pineapple rows and taste fruit picked that morning."
    },
    kuih: {
      name: "Dapur Kak Yah",
      owner: "Kak Yah",
      title: "Kuih-making mini class",
      img: "img/kuih.jpg",
      mins: 40, price: 25, indoor: true,
      perk: "Box of 6 handmade kuih",
      access: { mode: "walk", text: "5 min walk", dist: "400 m", note: "Covered walkway past the pasar bridge" },
      hours: "Thu–Sun, 11 am – 4 pm",
      map: { x: 170, y: 150 },
      desc: "Make three kinds of kuih in a family kitchen, then take home a box of six."
    },

    /* ---------- Kulai ---------- */
    kulaiFarm: {
      name: "Ladang Nanas Bukit Kulai",
      owner: "Encik Sudin",
      title: "Pineapple farm walk & tasting",
      img: "img/farm.jpg",
      mins: 60, price: 20, indoor: false,
      perk: "Fresh pineapple juice included",
      access: { mode: "car", text: "15 min by e-hailing", dist: "8 km", note: "RM13 Grab · pickup arranged at Gate B" },
      hours: "Daily, 8 am – 4 pm",
      map: { x: 276, y: 96 },
      desc: "A family pineapple plot with a shaded tea stop under a rain tree.",
      voice: {
        bm: "Saya Sudin. Saya ada ladang nanas kecil dekat Kulai. Naik Grab dari stesen, lima belas minit. Boleh tunjuk cara tanam dan rasa nanas terus dari kebun, enam puluh minit, dua puluh ringgit seorang. Buka setiap hari, lapan pagi hingga empat petang.",
        en: "I'm Sudin. I run a small pineapple plot near Kulai, 15 minutes by Grab from the station. I can show planting and tasting straight from the field, 60 minutes, RM20 per person. Open daily, 8 am to 4 pm."
      }
    },
    kulaiKopi: {
      name: "Kopi Tiam Kak Mah",
      owner: "Kak Mah",
      title: "Kopi tiam breakfast & kaya making",
      img: "img/kopi.jpg",
      mins: 40, price: 12, indoor: true,
      perk: "Kaya jar to take home",
      access: { mode: "walk", text: "6 min walk", dist: "480 m", note: "Exit Gate A, shophouse row on Jalan Raya" },
      hours: "Daily, 7 am – 2 pm",
      map: { x: 116, y: 44 },
      desc: "Learn how kaya is stirred over slow heat, then sit down to kopi-O and toast at a real Kulai kopi tiam.",
      voice: {
        bm: "Saya Kak Mah. Saya buat kaya dan roti bakar di kedai kopi tepi jalan Kulai. Jalan kaki enam minit dari stesen. Boleh tengok cara kacau kaya dan minum kopi-O, empat puluh minit, dua belas ringgit seorang. Buka setiap hari, tujuh pagi sampai dua petang.",
        en: "I'm Kak Mah. I make kaya and toast at a roadside kopi tiam in Kulai, a 6-minute walk from the station. You can watch the kaya being stirred and have kopi-O, 40 minutes, RM12 per person. Open daily, 7 am to 2 pm."
      }
    },
    kulaiKuih: {
      name: "Dapur Mak Sofiah",
      owner: "Mak Sofiah",
      title: "Traditional kuih class",
      img: "img/kuih.jpg",
      mins: 50, price: 25, indoor: true,
      perk: "Box of 6 kuih to take home",
      access: { mode: "walk", text: "7 min walk", dist: "560 m", note: "Covered walkway past the bus bay" },
      hours: "Thu–Sun, 10 am – 4 pm",
      map: { x: 150, y: 150 },
      desc: "Roll, steam and fill traditional kuih with real gula melaka in a home kitchen."
    },

    /* ---------- Labis ---------- */
    nature: {
      name: "Jejak Rimba Belumut",
      owner: "Abang Zaki",
      title: "Guided forest & stream eco-walk",
      img: "img/nature.jpg",
      mins: 60, price: 25, indoor: false,
      perk: "Herbal tea at trailhead",
      access: { mode: "car", text: "12 min by e-hailing", dist: "6.5 km", note: "RM12 Grab from station bay" },
      hours: "Daily, 8:30 am – 4 pm",
      map: { x: 266, y: 118 },
      desc: "Guided forest and stream eco-walk with herbal tea at the trailhead.",
      voice: {
        bm: "Saya Zaki. Saya bawa jalan kaki hutan dan sungai di Belumut, dekat Labis, naik Grab dua belas minit dari stesen. Satu jam, dua puluh lima ringgit seorang, dapat teh herba di pintu masuk. Buka setiap hari, lapan setengah pagi hingga empat petang.",
        en: "I'm Zaki. I guide forest and stream walks at Belumut, about 12 minutes by Grab from Labis station. One hour, RM25 per person, herbal tea at the trailhead. Open daily, 8:30 am to 4 pm."
      }
    },
    labisKuih: {
      name: "Dapur Mak Cik Limah",
      owner: "Mak Cik Limah",
      title: "Pasar kuih mini class",
      img: "img/kuih.jpg",
      mins: 40, price: 20, indoor: true,
      perk: "Pasar kuih bag to take home",
      access: { mode: "walk", text: "3 min walk", dist: "240 m", note: "Main street beside the pasar, shaded five-foot way" },
      hours: "Daily, 10 am – 3 pm",
      map: { x: 150, y: 44 },
      desc: "A quick kuih class beside the Labis pasar, then tea with the stallholders.",
      voice: {
        bm: "Saya Limah. Saya jual kuih pasar dan ajar buat kuih kecil-kecilan depan pasar Labis. Tiga minit jalan kaki dari stesen. Empat puluh minit, dua puluh ringgit seorang. Buka setiap hari, sepuluh pagi sampai tiga petang.",
        en: "I'm Limah. I sell pasar kuih and teach small kuih classes beside the Labis market, 3 minutes from the station. 40 minutes, RM20 per person. Open daily, 10 am to 3 pm."
      }
    },
    labisBatik: {
      name: "Sanggar Batik Kak Ros",
      owner: "Kak Ros",
      title: "Village batik workshop",
      img: "img/batik.jpg",
      mins: 50, price: 40, indoor: true,
      perk: "Painted cloth to take home",
      access: { mode: "car", text: "4 min by e-hailing", dist: "1.2 km", note: "RM6 Grab from station bay" },
      hours: "Daily, 10 am – 5 pm",
      map: { x: 236, y: 120 },
      desc: "Block-print and paint your own cloth in an air-conditioned village studio."
    },

    /* ---------- Segamat ---------- */
    segKopi: {
      name: "Kopi Pasar Segamat",
      owner: "Pak Mat",
      title: "Cloth-filter kopi & market stories",
      img: "img/kopi.jpg",
      mins: 45, price: 15, indoor: true,
      perk: "Free kopi sachet pack",
      access: { mode: "walk", text: "5 min walk", dist: "380 m", note: "Exit Segamat Sentral walkway, shophouse by the pasar gate" },
      hours: "Tue–Sun, 8 am – 4 pm",
      map: { x: 124, y: 120 },
      desc: "Taste old-school cloth-filter kopi and hear the stories of Segamat's market trade.",
      voice: {
        bm: "Saya Mat. Saya buat kopi tapis kain dekat pasar Segamat, jalan kaki lima minit dari stesen. Boleh cuba kopi tapis dan dengar cerita pasar, empat puluh lima minit, lima belas ringgit seorang. Buka Selasa sampai Ahad, lapan pagi hingga empat petang.",
        en: "I'm Mat. I brew cloth-filter kopi at Segamat market, a 5-minute walk from the station. You can taste it and hear market stories, 45 minutes, RM15 per person. Open Tuesday to Sunday, 8 am to 4 pm."
      }
    },
    segRiver: {
      name: "Jelajah Sungai Segamat",
      owner: "Abang Hafiz",
      title: "Riverfront heritage walk & kampung stories",
      img: "img/nature.jpg",
      mins: 60, price: 20, indoor: false,
      perk: "Teh tarik at the riverside stall",
      access: { mode: "walk", text: "10 min walk", dist: "800 m", note: "Shaded riverside path from the Sentral walkway" },
      hours: "Daily, 8 am – 5 pm",
      map: { x: 214, y: 50 },
      desc: "A guided riverside walk past old shophouses, with tea at the jetty."
    },
    heritage: {
      name: "Sanggar Kuda Kepang Pak Din",
      owner: "Pak Din",
      title: "Kuda Kepang craft & rhythm demo",
      img: "img/heritage.jpg",
      mins: 55, price: 30, indoor: true,
      perk: "Try weaving rattan motif",
      access: { mode: "walk", text: "7 min walk", dist: "550 m", note: "Along Jalan Genuang heritage row" },
      hours: "Wed–Sun, 10 am – 5 pm",
      map: { x: 288, y: 104 },
      desc: "Watch a Kuda Kepang rhythm demo and weave a rattan motif in a studio."
    }
  },

  plansByTown: {
    Kluang: {
      exitNote: "Exit towards Jalan Stesen · bag lockers at concourse",
      sunny: [
        { op: "kopi", start: "09:50", end: "10:35" },
        { op: "farm", start: "10:55", end: "11:55" },
        { op: "kuih", start: "12:20", end: "13:00" }
      ],
      rain: [
        { op: "kopi", start: "09:50", end: "10:35" },
        { op: "batik", start: "10:45", end: "12:15" },
        { op: "kuih", start: "12:25", end: "13:05" }
      ]
    },
    Kulai: {
      exitNote: "Exit towards Jalan Raya Kulai · e-hailing pickup at Gate B",
      sunny: [
        { op: "kulaiFarm", start: "09:15", end: "10:15" },
        { op: "kulaiKopi", start: "10:25", end: "11:05" }
      ],
      rain: [
        { op: "kulaiKopi", start: "09:15", end: "09:55" },
        { op: "kulaiKuih", start: "10:05", end: "10:55" }
      ]
    },
    Labis: {
      exitNote: "Step out to Pekan Labis main street · 2 min to cafés",
      sunny: [
        { op: "nature", start: "10:40", end: "11:40" },
        { op: "labisKuih", start: "11:50", end: "12:20" }
      ],
      rain: [
        { op: "labisKuih", start: "10:40", end: "11:20" },
        { op: "labisBatik", start: "11:30", end: "12:20" }
      ]
    },
    Segamat: {
      exitNote: "Exit via Segamat Sentral walkway · shaded taxi bay",
      sunny: [
        { op: "segKopi", start: "11:10", end: "11:55" },
        { op: "segRiver", start: "12:10", end: "13:10" }
      ],
      rain: [
        { op: "segKopi", start: "11:10", end: "11:55" },
        { op: "heritage", start: "12:10", end: "13:05" }
      ]
    }
  }
};
