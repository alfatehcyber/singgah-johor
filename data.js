/* Singgah mockup data — real Wikimedia Commons CC photos; fictional operators & illustrative ETS times */
window.SINGGAH = {
  trip: {
    traveller: "Aisyah",
    party: 2,
    from: "KL Sentral",
    to: "JB Sentral",
    date: "Sat, 13 Dec",
    train: "ETS 9421",
    dep: "08:15",
    arr: "12:55"
  },

  interests: [
    { id: "craft", label: "Crafts & making" },
    { id: "food", label: "Local food" },
    { id: "nature", label: "Farms & nature" },
    { id: "heritage", label: "Heritage" },
    { id: "kids", label: "Good for kids" }
  ],

  stations: [
    { name: "Segamat", arr: "10:05", next: "12:50", nextTrain: "ETS 9423", jbArr: "14:40", stop: "2h 45m", count: 3, tags: ["heritage", "food"], served: true, highlight: "Heritage & kuih trail" },
    { name: "Labis", arr: "10:32", next: "12:37", nextTrain: "ETS 9423", jbArr: "14:40", stop: "2h 05m", count: 2, tags: ["nature", "craft"], served: true, highlight: "Eco-orchard & crafts" },
    { name: "Bekok", served: false },
    { name: "Paloh", served: false },
    { name: "Kluang", arr: "11:40", next: "15:20", nextTrain: "ETS 9425", jbArr: "16:35", stop: "3h 40m", count: 6, tags: ["craft", "food", "nature"], served: true, best: true, highlight: "Best match for crafts & food" },
    { name: "Rengam", served: false },
    { name: "Layang-Layang", served: false },
    { name: "Kulai", arr: "12:21", next: "14:31", nextTrain: "ETS 9425", jbArr: "15:05", stop: "2h 10m", count: 4, tags: ["food", "kids", "heritage"], served: true, highlight: "Quick family stopover" },
    { name: "Kempas Baru", served: false },
    { name: "JB Sentral", served: true, terminus: true }
  ],

  weatherByTown: {
    Kluang:  { now: "31°", summary: "Thunderstorm likely 1–4 pm", chance: 70, swapOut: "Pineapple farm walk", swapIn: "Hand-drawn batik class" },
    Segamat: { now: "32°", summary: "Passing shower around 11:30 am", chance: 60, swapOut: "Riverfront heritage walk", swapIn: "Kuda Kepang studio demo" },
    Labis:   { now: "30°", summary: "Afternoon rain expected", chance: 65, swapOut: "Belumut forest trail", swapIn: "Village batik workshop" },
    Kulai:   { now: "31°", summary: "Light showers 1–3 pm", chance: 55, swapOut: "Pineapple farm tasting", swapIn: "Traditional kuih class" }
  },

  operators: {
    kopi: {
      name: "Kopi Pak Ali",
      owner: "Pak Ali",
      title: "Charcoal kopi roasting demo",
      img: "img/kopi.jpg",
      mins: 45, price: 15, indoor: true,
      perk: "Free 100g roast pack",
      access: { mode: "walk", text: "8 min walk", dist: "650 m", note: "Turn left at Jalan Stesen, shaded five-foot way" },
      hours: "Tue–Sun, 9 am – 5 pm",
      map: { x: 118, y: 58 }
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
      map: { x: 248, y: 42 }
    },
    farm: {
      name: "Ladang Nanas Sri Lalang",
      owner: "Encik Rahim",
      title: "Pineapple farm walk & tasting",
      img: "img/farm.jpg",
      mins: 60, price: 20, indoor: false,
      perk: "Fresh Josapine juice included",
      access: { mode: "car", text: "15 min by e-hailing", dist: "9 km", note: "RM14 Grab · easy return pickup" },
      hours: "Daily, 8 am – 4 pm",
      map: { x: 278, y: 122 }
    },
    kuih: {
      name: "Dapur Kak Yah",
      owner: "Kak Yah",
      title: "Kuih-making mini class",
      img: "img/kuih.jpg",
      mins: 40, price: 25, indoor: true,
      perk: "Box of 6 handmade kuih",
      access: { mode: "walk", text: "5 min walk", dist: "400 m", note: "Cross pedestrian bridge from platform" },
      hours: "Thu–Sun, 11 am – 4 pm",
      map: { x: 162, y: 126 }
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
      map: { x: 140, y: 54 }
    },
    nature: {
      name: "Jejak Rimba Belumut",
      owner: "Abang Zaki",
      title: "Guided forest & stream eco-walk",
      img: "img/nature.jpg",
      mins: 60, price: 25, indoor: false,
      perk: "Herbal tea at trailhead",
      access: { mode: "car", text: "12 min by e-hailing", dist: "6.5 km", note: "RM12 Grab from station bay" },
      hours: "Daily, 8:30 am – 4 pm",
      map: { x: 266, y: 118 }
    }
  },

  plansByTown: {
    Kluang: {
      exitNote: "Exit towards Jalan Stesen · bag lockers at concourse",
      sunny: [
        { op: "kopi", start: "11:50", end: "12:35" },
        { op: "farm", start: "12:55", end: "13:55" },
        { op: "kuih", start: "14:20", end: "15:00" }
      ],
      rain: [
        { op: "kopi", start: "11:50", end: "12:35" },
        { op: "batik", start: "12:45", end: "14:15" },
        { op: "kuih", start: "14:25", end: "15:05" }
      ]
    },
    Segamat: {
      exitNote: "Exit via Segamat Sentral walkway · shaded taxi bay",
      sunny: [
        { op: "kopi", start: "10:15", end: "11:00" },
        { op: "nature", start: "11:15", end: "12:15" }
      ],
      rain: [
        { op: "kopi", start: "10:15", end: "11:00" },
        { op: "heritage", start: "11:15", end: "12:10" }
      ]
    },
    Labis: {
      exitNote: "Step out to Pekan Labis main street · 2 min to cafés",
      sunny: [
        { op: "nature", start: "10:45", end: "11:45" },
        { op: "kuih", start: "11:55", end: "12:25" }
      ],
      rain: [
        { op: "batik", start: "10:45", end: "12:15" }
      ]
    },
    Kulai: {
      exitNote: "Exit towards Jalan Raya Kulai · e-hailing pickup at Gate B",
      sunny: [
        { op: "farm", start: "12:35", end: "13:35" },
        { op: "kopi", start: "13:45", end: "14:15" }
      ],
      rain: [
        { op: "kuih", start: "12:35", end: "13:15" },
        { op: "heritage", start: "13:25", end: "14:15" }
      ]
    }
  },

  voiceNote: {
    length: "0:32",
    bm: "Saya Ali. Saya bakar kopi cara lama, guna kuali besar dan arang, dekat stesen Kluang — jalan kaki lapan minit. Boleh tunjuk cara bakar kopi, lebih kurang 45 minit, lima belas ringgit seorang. Buka Selasa sampai Ahad, pukul 9 pagi hingga 5 petang.",
    en: "I'm Ali. I roast coffee the old way, in a big wok over charcoal, near Kluang station — an 8-minute walk. I can show how it's roasted, about 45 minutes, RM15 per person. Open Tuesday to Sunday, 9 am to 5 pm."
  },

  photoCredits: [
    "ETS Train: Wikimedia Commons (CC BY-SA 4.0) — KTM ETS Class 93 Butterworth",
    "Kopitiam: Wikimedia Commons (CC BY-SA 4.0) — Kluang Hailam Toast kopitiam",
    "Batik: Wikimedia Commons (CC BY 2.0) — Drawing Malaysian Batik",
    "Pineapple farm: Wikimedia Commons (CC BY-SA 4.0) — Pineapple Plantation",
    "Kuih: Wikimedia Commons (CC BY-SA 4.0) — Nyonya Kuih in Different Colour",
    "Nature: Wikimedia Commons (CC BY-SA 4.0) — Waterfall in Belumut Mountain, Kluang",
    "Heritage: Wikimedia Commons (CC BY-SA 4.0) — Kuda Kepang Semanjung Johor"
  ]
};
