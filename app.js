/* Singgah interactive mockup — ETS corridor planner, wayfinding map, rain-safe swap,
   WhatsApp operator flow, stopover pass and post-visit review. Vanilla JS, no build step. */
(() => {
  const D = window.SINGGAH;
  const VOICE_LEN = "0:32";
  const AUTOPLAY_MS = 6500;
  const PARTY_MIN = 1;
  const PARTY_MAX = 4;

  const I = {
    back: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
    walk: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13" cy="4" r="1.5"/><path d="m7 21 3-6 2.5-2.5L15 15v6M9.5 11.5 12 9l3.5 1.5L18 9"/></svg>`,
    car: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9L18 10l-2-4H8L6 10l-2.5 1.1C2.7 11.3 2 12.1 2 13v3c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>`,
    rain: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14.9A7 7 0 1 1 15.7 8h1.8a4.5 4.5 0 0 1 2.5 8.2"/><path d="M16 14v6M8 14v6M12 16v6"/></svg>`,
    sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    spark: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>`,
    mic: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3"/></svg>`,
    play: `<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>`,
    pause: `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>`,
    tag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2H2v10l9.3 9.3a2 2 0 0 0 2.8 0l6.2-6.2a2 2 0 0 0 0-2.8Z"/><circle cx="7" cy="7" r="1.5"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>`,
    swap: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 3 4 4-4 4M20 7H4M8 21l-4-4 4-4M4 17h16"/></svg>`,
    gift: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/></svg>`,
    star: `<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>`,
    home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    train: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="16" rx="2"/><path d="M4 11h16M12 3v8m-4 8-2 3m10-3 2 3M8 15h.01M16 15h.01"/></svg>`,
    signal: `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="2" y="14" width="3" height="6" rx="1"/><rect x="7" y="10" width="3" height="10" rx="1"/><rect x="12" y="6" width="3" height="14" rx="1"/><rect x="17" y="2" width="3" height="18" rx="1"/></svg>`,
    battery: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="18" height="10" rx="2"/><rect x="4" y="9" width="12" height="6" fill="currentColor" stroke="none"/><path d="M22 11v2"/></svg>`
  };

  const STEPS = [
    { who: "Visitor", title: "Depart JB Sentral by ETS" },
    { who: "Visitor", title: "Pick a stop that fits" },
    { who: "Visitor", title: "Station map & rain swap" },
    { who: "Operator", title: "30s voice note → listing" },
    { who: "Operator", title: "One-tap confirm on WhatsApp" },
    { who: "Visitor", title: "Confirmed pass & review" }
  ];

  // What each story step shows. Going to a step always resets these, so the demo is repeatable.
  const STEP_DEFAULTS = [
    { screen: "trip", rain: false, pane: "visitor", voice: true, ai: true, listing: true, request: false, confirmed: false },
    { screen: "corridor", rain: false, pane: "visitor", voice: true, ai: true, listing: true, request: false, confirmed: false },
    { screen: "plan", rain: true, pane: "visitor", voice: true, ai: true, listing: true, request: false, confirmed: false },
    { screen: "plan", rain: true, pane: "operator", voice: false, ai: false, listing: false, request: false, confirmed: false },
    { screen: "pass", rain: true, pane: "operator", voice: true, ai: true, listing: true, request: true, confirmed: false },
    { screen: "pass", rain: true, pane: "visitor", voice: true, ai: true, listing: true, request: true, confirmed: true }
  ];

  const REVIEW_TAGS = ["Friendly host", "Easy walk from station", "Worth stopping", "Great for families"];

  const state = {
    step: 0,
    town: D.trip.to,
    party: D.trip.party,
    stopLength: "3-4h",
    interests: new Set(["craft", "food"]),
    rainMode: false,
    focusedOp: null,
    showMap: true,
    playingVoice: false,
    voiceSent: true,
    aiDraftReady: true,
    listingPublished: true,
    requestSent: false,
    operatorConfirmed: false,
    reviewRating: 5,
    reviewTags: new Set(["Friendly host", "Easy walk from station"]),
    reviewText: "",
    reviewSubmitted: false,
    mobilePane: "visitor",
    autoplay: false
  };

  let autoTimer = null;
  let lastVisitorKey = null;

  const $steps = document.getElementById("steps");
  const $stepCount = document.getElementById("stepCount");
  const $prev = document.getElementById("prevStep");
  const $next = document.getElementById("nextStep");
  const $auto = document.getElementById("autoPlay");
  const $visitor = document.getElementById("visitor");
  const $operator = document.getElementById("operator");

  /* ---------- data helpers ---------- */
  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  const stationFor = (town) => D.stations.find(s => s.name === town);
  const stopLength = () => D.stopLengths.find(l => l.id === state.stopLength) || D.stopLengths[1];
  const fitsWindow = (st) => st.stopMin >= stopLength().min && st.stopMin <= stopLength().max;
  const planFor = (town) => {
    const plan = D.plansByTown[town];
    return state.rainMode ? plan.rain : plan.sunny;
  };
  const townOps = (town) => [...new Set([...D.plansByTown[town].sunny, ...D.plansByTown[town].rain].map(s => s.op))];
  const leadOp = (town) => D.operators[planFor(town)[0].op];
  const matchTags = (st) => st.tags.filter(t => state.interests.has(t));
  const townScore = (st) => matchTags(st).length * 2 + (fitsWindow(st) ? 3 : 0) + (st.best ? 1 : 0);
  const partyTotal = (items) => items.reduce((sum, x) => sum + D.operators[x.op].price, 0) * state.party;
  const interestLabel = (id) => (D.interests.find(i => i.id === id) || { label: id }).label;
  const visitorName = () => state.party > 1 ? `${D.trip.traveller} + ${state.party - 1}` : D.trip.traveller;

  function statusbar(time = "08:20") {
    return `<div class="statusbar"><span>${time}</span><span class="sb-icons">${I.signal}${I.battery}</span></div>`;
  }

  /* Deterministic decorative pass code (visual only, not a real ticket). */
  function passCode(seed) {
    let h = 2166136261;
    for (const c of seed) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
    const rnd = () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return (h >>> 0) / 4294967296; };
    const N = 21;
    const inFinder = (x, y) => (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12);
    let cells = "";
    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        if (!inFinder(x, y) && rnd() > 0.52) cells += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
      }
    }
    const finder = (x, y) => `<rect x="${x}" y="${y}" width="7" height="7"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" class="q-light"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3"/>`;
    return `<svg class="pass-code" viewBox="0 0 ${N} ${N}" shape-rendering="crispEdges" role="img" aria-label="Pass code (illustrative)">${cells}${finder(0, 0)}${finder(N - 7, 0)}${finder(0, N - 7)}</svg>`;
  }

  /* ---------- story rail ---------- */
  function renderSteps() {
    $steps.innerHTML = STEPS.map((s, i) => {
      const cls = i === state.step ? "is-active" : (i < state.step ? "is-done" : "");
      return `
        <li>
          <button type="button" class="step-btn ${cls}" data-step="${i}" aria-current="${i === state.step ? "step" : "false"}">
            <span class="step-dot">${i < state.step ? I.check : i + 1}</span>
            <span><span class="step-who">${s.who}</span><span class="step-title">${s.title}</span></span>
          </button>
        </li>`;
    }).join("");

    $stepCount.textContent = `${state.step + 1} / ${STEPS.length}`;
    $prev.disabled = state.step === 0;
    $next.textContent = state.step === STEPS.length - 1 ? "Restart" : "Next step";
    $auto.textContent = state.autoplay ? "❚❚ Pause" : "▶ Auto-play";
    $auto.setAttribute("aria-pressed", String(state.autoplay));

    document.querySelectorAll(".tab").forEach(btn => {
      const active = btn.dataset.pane === state.mobilePane;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll(".device-col").forEach(col => {
      col.classList.toggle("is-hidden-mobile", col.dataset.pane !== state.mobilePane);
    });
  }

  /* ---------- wayfinding map ---------- */
  function renderMap(town, items) {
    const L = D.mapLayouts[town];
    const ex = L.exit.x, ey = L.exit.y;
    const focused = state.focusedOp ? D.operators[state.focusedOp] : null;

    const roads = L.roads.map(r => `<path d="${r.d}" class="m-road"/>`).join("");
    const shade = L.shaded.map(d => `<path d="${d}" class="m-shade"/>`).join("");
    const water = L.water ? `<path d="${L.water}" class="m-water"/>` : "";
    const marks = L.landmarks.map(l => `<text x="${l.x}" y="${l.y}" class="m-lm">${l.text}</text>`).join("");

    const routes = items.map(slot => {
      const op = D.operators[slot.op];
      const { x, y } = op.map;
      const on = state.focusedOp === slot.op ? " is-on" : "";
      if (op.access.mode === "walk") {
        return `<path d="M${ex} ${ey} H${x} V${y}" class="m-walk${on}"/>`;
      }
      const mx = (ex + x) / 2, my = Math.min(ey, y) - 36;
      return `<path d="M${ex} ${ey} Q${mx} ${my} ${x} ${y}" class="m-car${on}"/>`;
    }).join("");

    const pins = items.map((slot, idx) => {
      const op = D.operators[slot.op];
      const { x, y } = op.map;
      const on = state.focusedOp === slot.op;
      return `
        <g class="map-pin${on ? " is-on" : ""}" data-pin="${slot.op}" role="button" tabindex="0" aria-label="${idx + 1}. ${op.name}, ${op.access.text}">
          <circle cx="${x}" cy="${y}" r="${on ? 14 : 12}" class="pin-bg"/>
          <text x="${x}" y="${y + 4}" class="pin-txt">${idx + 1}</text>
        </g>`;
    }).join("");

    const station = `
      <g class="m-station">
        <rect x="2" y="${ey - 22}" width="34" height="44" rx="8"/>
        <text x="19" y="${ey + 4}">ETS</text>
      </g>
      <circle cx="${ex}" cy="${ey}" r="4.5" class="m-gate"/>
      <text x="${ex + 8}" y="${ey - 9}" class="m-gate-lbl">${L.exit.label}</text>`;

    const north = `
      <g class="m-north" transform="translate(308 176)">
        <circle r="13"/>
        <path d="M0 -8 L5 6 L0 3 L-5 6Z"/>
        <text y="-17">N</text>
      </g>`;

    const caption = focused
      ? `<b>${focused.name}</b> · ${focused.access.text} (${focused.access.dist}) — ${focused.access.note}`
      : `Tap a numbered pin to see the walk or Grab route from the ${town} station gate.`;

    return `
      <div class="map-box">
        <div class="map-bar">
          <span>${town} station · last-mile map</span>
          <button type="button" class="map-toggle" id="toggleMap" aria-expanded="${state.showMap}">${state.showMap ? "Hide map" : "Show map"}</button>
        </div>
        ${state.showMap ? `
          <svg class="map-svg" viewBox="0 0 330 200" role="img" aria-label="Walking and e-hailing map from the ${town} station">
            <rect width="330" height="200" class="m-ground"/>
            ${water}
            ${roads}
            ${shade}
            ${marks}
            ${routes}
            ${station}
            ${pins}
            ${north}
          </svg>
          <div class="map-legend" aria-hidden="true">
            <span><i class="lg lg-walk"></i>Shaded walk</span>
            <span><i class="lg lg-car"></i>E-hail / Grab</span>
            <span><i class="lg lg-gate"></i>Station gate</span>
            <span class="scale"><i></i>≈100 m</span>
          </div>
          <div class="map-caption">${caption}</div>` : ""}
      </div>`;
  }

  /* ---------- visitor app ---------- */
  function setVisitor(html, key) {
    const animate = key !== lastVisitorKey;
    lastVisitorKey = key;
    $visitor.innerHTML = `<div class="screen-inner${animate ? " enter" : ""}">${html}</div>`;
  }

  function renderTrip() {
    const fitCount = D.stations.filter(s => s.served && s.name !== D.trip.from && fitsWindow(s)).length;
    const tripHtml = `
      <div class="v-topbar">${statusbar("08:20")}</div>
      <div class="scroll">
        <div class="v-hero">
          <img src="img/platform.jpg" alt="KTM Class 93 ETS electric train at a Malaysian railway station" />
          <div class="v-hero-text">
            <h2>Stop in Johor, not just pass through</h2>
            <p>Start from JB Sentral. Pick a town on your ETS line, then plan a stopover that gets you back on time.</p>
          </div>
        </div>
        <div class="edge" aria-hidden="true"></div>
        <div class="v-body">
          <div>
            <h3 class="v-section-title">Your ETS trip</h3>
            <p class="v-hint">Departing ${D.trip.from} at ${D.trip.dep} · ${D.trip.date}</p>
          </div>
          <div class="ticket">
            <div class="ticket-row">
              <div class="ticket-st">${D.trip.from}<small>${D.trip.dep} · ${D.trip.train}</small></div>
              <div class="ticket-mid">${I.train}<span>northbound</span></div>
              <div class="ticket-st right">
                <label class="sr-only" for="destSelect">Where are you heading?</label>
                <select class="dest-select" id="destSelect">
                  ${D.trip.destinations.map(d => `<option value="${d}" ${d === state.town ? "selected" : ""}>${d}</option>`).join("")}
                </select>
                <small>Johor ETS line</small>
              </div>
            </div>
            <div class="ticket-foot">
              <span class="party">Travellers
                <span class="stepper" role="group" aria-label="Number of travellers">
                  <button type="button" data-party="-1" aria-label="Remove a traveller" ${state.party <= PARTY_MIN ? "disabled" : ""}>−</button>
                  <b aria-live="polite">${state.party}</b>
                  <button type="button" data-party="1" aria-label="Add a traveller" ${state.party >= PARTY_MAX ? "disabled" : ""}>+</button>
                </span>
              </span>
              <span>${fitCount} town${fitCount === 1 ? "" : "s"} fit your window</span>
            </div>
          </div>

          <div>
            <h3 class="v-section-title">How long can you stop?</h3>
            <div class="stop-length" role="group" aria-label="Stopover length">
              ${D.stopLengths.map(l => `<button type="button" class="seg" data-len="${l.id}" aria-pressed="${state.stopLength === l.id}">${l.label}</button>`).join("")}
            </div>
          </div>

          <div>
            <h3 class="v-section-title">What sounds good?</h3>
            <div class="chips">
              ${D.interests.map(it => `<button type="button" class="chip" data-interest="${it.id}" aria-pressed="${state.interests.has(it.id)}">${state.interests.has(it.id) ? I.check : ""}${it.label}</button>`).join("")}
            </div>
          </div>

          <button type="button" class="btn btn-ink btn-block" id="findStops">Find stopovers along my train</button>
          <p class="fine">Mockup. Operators, prices, hours and train times are illustrative.</p>
        </div>
      </div>`;
    setVisitor(tripHtml, "trip");
  }

  function renderCorridor() {
    const ranked = D.stations.filter(s => s.served && !s.origin).map(s => ({ s, score: townScore(s) }));
    const topScore = Math.max(...ranked.map(r => r.score));
    const topCount = ranked.filter(r => r.score === topScore).length;
    const L = stopLength();

    const rows = D.stations.map(st => {
      if (st.origin) {
        return `<div class="st is-terminus"><span class="st-node"></span><span class="st-name">${st.name} · departure (${D.trip.dep})</span></div>`;
      }
      if (!st.served) {
        return `<div class="st is-skip"><span class="st-node"></span><span class="st-name">${st.name} · express pass</span></div>`;
      }
      const hits = matchTags(st).map(interestLabel);
      const score = townScore(st);
      const isTop = score === topScore && topCount === 1;
      const isTied = score === topScore && topCount > 1;
      const fit = fitsWindow(st);
      const fitText = fit
        ? `Fits your ${L.label.toLowerCase()} window`
        : (st.stopMin < L.min ? `Shorter than your ${L.label.toLowerCase()} window` : `Longer than your ${L.label.toLowerCase()} window`);
      return `
        <div class="st ${isTop ? "is-best" : ""}">
          <span class="st-node"></span>
          <button type="button" class="st-card" data-town="${st.name}">
            <span class="best-tag${isTop || isTied ? "" : " is-quiet"}">${isTop ? "Top match · " : (isTied ? "Joint best · " : "")}${st.highlight}</span>
            <span class="st-name">${st.name}</span>
            <span class="st-stop">${st.stop}<small>until next train</small></span>
            <span class="st-meta">
              <span>${I.clock} ${st.arr} → ${st.next}</span>
              <span>${I.pin} ${townOps(st.name).length} local operators</span>
            </span>
            <span class="fit ${fit ? "is-fit" : "is-off"}">${fit ? I.check : ""}${fitText}</span>
            ${hits.length ? `<span class="hit">Matches ${hits.join(", ")}</span>` : `<span class="hit is-none">No interest match yet</span>`}
          </button>
        </div>`;
    }).join("");

    setVisitor(`
      ${statusbar("08:22")}
      <div class="v-head">
        <button type="button" class="icon-btn" id="backToTrip" aria-label="Back to trip">${I.back}</button>
        <div>
          <h2>Johor ETS corridor</h2>
          <p>${D.trip.from} → north · tap a town to plan</p>
        </div>
      </div>
      <div class="edge" aria-hidden="true"></div>
      <div class="scroll">
        <div class="corridor-intro">
          <span>${state.party} traveller${state.party > 1 ? "s" : ""} · ${L.label} · ${[...state.interests].map(interestLabel).join(", ") || "no interests picked"}</span>
          <button type="button" class="link-btn" id="editTrip">Edit</button>
        </div>
        <div class="line">${rows}</div>
      </div>`, "corridor");
  }

  function renderPlan() {
    const town = state.town;
    const st = stationFor(town);
    const wx = D.weatherByTown[town];
    const items = planFor(town);
    const total = partyTotal(items);
    const plan = D.plansByTown[town];
    const interests = matchTags(st).map(interestLabel);

    setVisitor(`
      ${statusbar("08:24")}
      <div class="v-head">
        <button type="button" class="icon-btn" id="backToCorridor" aria-label="Back to towns">${I.back}</button>
        <div>
          <h2>${town} · ${st.stop}</h2>
          <p>Arrive ${st.arr} · onward ETS ${st.nextTrain} at ${st.next}</p>
        </div>
      </div>
      <div class="scroll">
        ${interests.length ? `<div class="interest-line">${interests.map(i => `<span>${I.check}${i}</span>`).join("")}</div>` : ""}
        <div class="wx">
          ${state.rainMode ? I.rain : I.sun}
          <div>
            <b>${wx.now} · ${wx.summary}</b>
            <span>${wx.chance}% rain chance · MET Malaysia forecast (illustrative)</span>
          </div>
          <div class="wx-toggle">
            <span>Indoor rain-safe plan</span>
            <button type="button" class="switch" id="rainSwitch" role="switch" aria-checked="${state.rainMode}" aria-label="Indoor rain-safe plan"></button>
          </div>
        </div>

        ${state.rainMode ? `
          <div class="swap-note">
            ${I.swap}
            <span>Swapped outdoor <b>${wx.swapOut}</b> for indoor <b>${wx.swapIn}</b> near the ${town} station.</span>
          </div>` : ""}

        ${renderMap(town, items)}

        <div class="tl">
          <div class="tl-rail" aria-hidden="true"></div>
          <div class="tl-item tl-train">
            <div class="tl-time">${st.arr}</div>
            <div class="tl-content"><b>Step off at ${town} station</b><span>${plan.exitNote}</span></div>
          </div>
          ${items.map((slot, idx) => {
            const op = D.operators[slot.op];
            const swapped = state.rainMode && idx === 1;
            const focused = state.focusedOp === slot.op;
            return `
              <div class="tl-item tl-move">
                <div class="tl-time"></div>
                <div class="tl-content">${op.access.mode === "walk" ? I.walk : I.car} ${op.access.text} (${op.access.dist})</div>
              </div>
              <div class="tl-item">
                <div class="tl-time">${slot.start}</div>
                <div class="tl-content">
                  <article class="exp${swapped ? " is-swapped" : ""}${focused ? " is-focused" : ""}" data-pin="${slot.op}">
                    <img src="${op.img}" alt="" />
                    <div class="exp-body">
                      <div class="exp-title">${idx + 1}. ${op.title}</div>
                      <div class="exp-by">${op.name} · ${op.mins} min · RM${op.price}/pax</div>
                      <div class="exp-meta">
                        <span class="tag ${op.indoor ? "tag-indoor" : "tag-out"}">${op.indoor ? "Indoor" : "Outdoor"}</span>
                        ${swapped ? `<span class="tag tag-new">Rain swap</span>` : ""}
                        <span class="tag tag-perk">${I.gift} ${op.perk}</span>
                      </div>
                    </div>
                  </article>
                </div>
              </div>`;
          }).join("")}
          <div class="tl-item tl-move">
            <div class="tl-time"></div>
            <div class="tl-content">${I.walk} 5 min walk back to ${town} station</div>
          </div>
          <div class="tl-item tl-train">
            <div class="tl-time">${st.next}</div>
            <div class="tl-content"><b>Board ${st.nextTrain}</b><span>15-min buffer built in · smooth connection</span></div>
          </div>
        </div>
      </div>
      <div class="sticky-cta">
        <div class="cta-sum">
          <span>${items.length} local operators · ${state.party} visitor${state.party > 1 ? "s" : ""}</span>
          <b>RM${total} paid on site</b>
        </div>
        <button type="button" class="btn btn-ink btn-block" id="sendRequest">Request slots via WhatsApp</button>
      </div>`, `plan-${state.step}-${town}`);
  }

  function renderPass() {
    const town = state.town;
    const st = stationFor(town);
    const items = planFor(town);
    const confirmed = state.operatorConfirmed;
    const total = partyTotal(items);
    const lead = leadOp(town);

    setVisitor(`
      ${statusbar(confirmed ? "13:15" : "08:26")}
      <div class="v-head">
        <button type="button" class="icon-btn" id="backToPlan" aria-label="Back to plan">${I.back}</button>
        <div>
          <h2>${confirmed ? "Stopover confirmed" : "Waiting for the host"}</h2>
          <p>${confirmed ? `All ${items.length} stops confirmed on WhatsApp` : `${lead.owner} will reply on WhatsApp`}</p>
        </div>
      </div>
      <div class="scroll">
        <div class="pass">
          <div class="pass-top">
            <div><b>${town} Stopover</b><span>${D.trip.date} · ${visitorName()}</span></div>
            <span class="tag ${confirmed ? "tag-ok" : "tag-wait"}">${confirmed ? `${I.check} Confirmed` : `<span class="spinner"></span> Pending`}</span>
          </div>
          <div class="edge" aria-hidden="true"></div>
          <div class="pass-body">
            <div class="pass-legs">
              <div class="leg">Leg 1<b>${D.trip.dep} – ${st.arr}</b>${D.trip.from} → ${town}</div>
              <div class="leg is-stop">Stopover<b>${st.stop}</b>${items.length} visits</div>
              <div class="leg">Leg 2<b>${st.next} – ${st.endArr}</b>Onward ETS</div>
            </div>
            <div class="pass-qr">${passCode(`SGH-${town}-${state.party}-${D.trip.train}`)}<small>Show at the station gate</small></div>
          </div>
        </div>

        <div class="v-body">
          <h3 class="v-section-title">Stop confirmations</h3>
        </div>
        <div class="status-list">
          ${items.map((slot, idx) => {
            const op = D.operators[slot.op];
            const ok = idx > 0 || confirmed;
            return `
              <div class="status-row">
                <img src="${op.img}" alt="" />
                <div><b>${op.name}</b><span>${slot.start} – ${slot.end} · ${op.access.text}</span></div>
                <span class="tag ${ok ? "tag-ok" : "tag-wait"}">${ok ? `${I.check} Confirmed` : `<span class="spinner"></span> Waiting`}</span>
              </div>`;
          }).join("")}
        </div>

        <div class="v-body">
          <div class="impact">
            ${I.shield}
            <div><b>RM${total} goes directly to ${items.length} local hosts</b>0% platform commission · pay in person on arrival.</div>
          </div>
        </div>

        ${confirmed ? renderReview(town, items) : ""}
      </div>`, `pass-${state.step}-${town}`);
  }

  function renderReview(town, items) {
    return `
      <div class="review-card">
        <div class="review-head"><b>How was your ${town} stopover?</b><span>Help the next visitor</span></div>
        ${state.reviewSubmitted ? `
          <div class="review-done">
            ${I.check}
            <div><b>Thank you, ${D.trip.traveller}!</b> Your ${state.reviewRating}-star review is live for future ETS travellers to see ${D.operators[items[0].op].name}.</div>
          </div>` : `
          <div class="stars" role="radiogroup" aria-label="Star rating">
            ${[1, 2, 3, 4, 5].map(n => `<button type="button" class="star-btn${n <= state.reviewRating ? " is-on" : ""}" data-star="${n}" role="radio" aria-checked="${n === state.reviewRating}" aria-label="${n} star${n > 1 ? "s" : ""}">${I.star}</button>`).join("")}
          </div>
          <div class="review-tags">
            ${REVIEW_TAGS.map(tag => `<button type="button" class="r-chip" data-rtag="${tag}" aria-pressed="${state.reviewTags.has(tag)}">${tag}</button>`).join("")}
          </div>
          <textarea class="review-input" id="reviewText" rows="2" placeholder="What was the walk like? Anything the next visitor should know?">${state.reviewText}</textarea>
          <button type="button" class="btn btn-signal btn-block" id="submitReview">Submit review</button>`}
      </div>
      <div class="home-actions">
        <button type="button" class="btn btn-ink btn-block" id="goHome">${I.home} Back to home · plan another stop</button>
      </div>`;
  }

  function renderVisitor() {
    if (state.step === 0) return renderTrip();
    if (state.step === 1) return renderCorridor();
    if (state.step <= 3) return renderPlan();
    return renderPass();
  }

  /* ---------- operator WhatsApp ---------- */
  function renderOperator() {
    const bars = [10, 18, 12, 22, 16, 24, 14, 20, 12, 18, 24, 15, 10, 20, 16, 12, 22, 14, 18, 11, 16, 9];
    const waveHtml = bars.map((h, i) => `<i style="height:${h}px;animation-delay:${(i % 5) * 0.12}s"></i>`).join("");
    const st = stationFor(state.town);
    const lead = leadOp(state.town);
    const items = planFor(state.town);
    const voice = lead.voice || { bm: lead.desc, en: lead.desc };

    let messages = `
      <div class="wa-day">Today</div>
      <div class="msg in">
        <small class="lbl">Singgah Partner Bot</small>
        Salam ${lead.owner}! Want ETS visitors to find ${lead.name}? Send a 30-sec voice note in BM or English — tell us what you offer, hours, and price.
        <span class="msg-time">08:18</span>
      </div>`;

    if (state.voiceSent) {
      messages += `
        <div class="msg out">
          <div class="voice${state.playingVoice ? " is-playing" : ""}">
            <button type="button" class="voice-play" id="toggleVoice" aria-label="${state.playingVoice ? "Pause" : "Play"} voice note">${state.playingVoice ? I.pause : I.play}</button>
            <div class="wave" aria-hidden="true">${waveHtml}</div>
            <span class="voice-len">${VOICE_LEN}</span>
          </div>
          <i class="bm">“${voice.bm}”</i>
          <span class="msg-time">08:19 <span class="ticks">✓✓</span></span>
        </div>`;
    }

    if (state.voiceSent && !state.aiDraftReady) {
      messages += `
        <div class="msg in">
          <small class="lbl">Translating voice note with AI…</small>
          <span class="typing"><i></i><i></i><i></i></span>
        </div>`;
    }

    if (state.aiDraftReady) {
      messages += `
        <div class="msg in listing">
          <img src="${lead.img}" alt="" />
          <div class="listing-body">
            <span class="ai">${I.spark} AI-generated English listing</span>
            <div class="listing-title">${lead.title} — ${lead.name}</div>
            <div class="listing-desc">${lead.desc}</div>
            <div class="listing-facts">
              <span>${I.clock} ${lead.mins} min</span>
              <span>${I.tag} RM${lead.price} / pax</span>
              <span>${I.walk} ${lead.access.text}</span>
              <span>${I.gift} ${lead.perk}</span>
            </div>
            <span class="msg-time">08:20</span>
          </div>
        </div>`;

      if (!state.listingPublished) {
        messages += `
          <div class="wa-actions">
            <button type="button" class="wa-btn primary" id="publishListing">${I.check} Approve &amp; publish listing</button>
          </div>`;
      } else {
        messages += `
          <div class="msg out">Approved — publish it!<span class="msg-time">08:20 <span class="ticks">✓✓</span></span></div>
          <div class="msg in">Your listing is live on Singgah for ETS visitors stopping at ${st.name}.<span class="msg-time">08:20</span></div>`;
      }
    }

    if (state.requestSent) {
      const firstSlot = items[0];
      const earn = lead.price * state.party;
      messages += `
        <div class="msg in">
          <small class="lbl">New ETS stopover request</small>
          <b>${visitorName()}</b> arriving on ${D.trip.train} from ${D.trip.from}.<br/>
          Slot: <b>${D.trip.date}, ${firstSlot.start} – ${firstSlot.end}</b><br/>
          Est. income: <b>RM${earn}</b> (paid on site).<br/>
          Can you host them?
          <span class="msg-time">08:25</span>
        </div>`;

      if (!state.operatorConfirmed) {
        messages += `
          <div class="wa-actions">
            <button type="button" class="wa-btn primary" id="confirmVisit">${I.check} Confirm slot (${firstSlot.start})</button>
            <button type="button" class="wa-btn" disabled>Suggest another time</button>
          </div>`;
      } else {
        messages += `
          <div class="msg out">Confirmed — see you at ${firstSlot.start}!<span class="msg-time">08:26 <span class="ticks">✓✓</span></span></div>
          <div class="msg in">Done! The stopover pass is now <b>Confirmed</b>. We'll remind you 30 mins before the train arrives.<span class="msg-time">08:26</span></div>
          <div class="earn">
            <div><b>1</b><span>Today's stops</span></div>
            <div><b>RM${earn}</b><span>Confirmed</span></div>
            <div><b>0%</b><span>Fee</span></div>
          </div>`;
      }
    }

    const micBar = !state.voiceSent
      ? `<div class="wa-input">
           <span class="rec-hint">Tap the mic to send ${lead.owner}'s 30s voice note →</span>
           <button type="button" class="wa-mic is-recording" id="sendVoice" aria-label="Send sample voice note">${I.mic}</button>
         </div>`
      : `<div class="wa-input">
           <div class="wa-field">Message Singgah Partner Bot</div>
           <button type="button" class="wa-mic" id="replayVoice" aria-label="Replay the voice note demo">${I.mic}</button>
         </div>`;

    $operator.innerHTML = `
      ${statusbar(state.operatorConfirmed ? "08:26" : "08:25")}
      <div class="wa-head">
        <div class="wa-avatar">${I.train}</div>
        <div class="wa-title"><b>Singgah Partner Bot</b><span>Zero-app onboarding · mockup</span></div>
      </div>
      <div class="wa-chat" id="waChat">${messages}</div>
      ${micBar}`;

    document.getElementById("operatorLabel").textContent = `Operator · ${lead.owner}, ${st.name} (WhatsApp)`;
    const chat = document.getElementById("waChat");
    if (chat) chat.scrollTop = chat.scrollHeight;
  }

  /* ---------- story navigation ---------- */
  function goTo(idx) {
    state.step = clamp(idx, 0, STEPS.length - 1);
    const d = STEP_DEFAULTS[state.step];
    state.rainMode = d.rain;
    state.focusedOp = null;
    state.mobilePane = d.pane;
    state.voiceSent = d.voice;
    state.aiDraftReady = d.ai;
    state.listingPublished = d.listing;
    state.requestSent = d.request;
    state.operatorConfirmed = d.confirmed;
    if (state.step === 0) state.reviewSubmitted = false;
    render();
  }

  function setAutoplay(on) {
    state.autoplay = on;
    clearInterval(autoTimer);
    if (on) autoTimer = setInterval(() => goTo((state.step + 1) % STEPS.length), AUTOPLAY_MS);
    renderSteps();
  }

  function manualGoTo(idx) {
    if (state.autoplay) setAutoplay(false);
    goTo(idx);
  }

  function render() {
    renderSteps();
    renderVisitor();
    renderOperator();
  }

  /* ---------- events ---------- */
  document.addEventListener("change", e => {
    if (e.target.id === "destSelect") {
      state.town = e.target.value;
      state.focusedOp = null;
      render();
    }
  });

  function toggleSet(set, value) {
    set.has(value) ? set.delete(value) : set.add(value);
  }

  document.addEventListener("click", e => {
    const t = e.target;
    const hit = sel => t.closest(sel);

    const stepBtn = hit("[data-step]");
    if (stepBtn) return manualGoTo(Number(stepBtn.dataset.step));
    if (hit("#prevStep")) return manualGoTo(state.step - 1);
    if (hit("#nextStep")) return manualGoTo(state.step === STEPS.length - 1 ? 0 : state.step + 1);
    if (hit("#autoPlay")) return setAutoplay(!state.autoplay);

    const tab = hit(".tab");
    if (tab) { state.mobilePane = tab.dataset.pane; return render(); }

    const partyBtn = hit("[data-party]");
    if (partyBtn) {
      state.party = clamp(state.party + Number(partyBtn.dataset.party), PARTY_MIN, PARTY_MAX);
      return render();
    }

    const seg = hit("[data-len]");
    if (seg) { state.stopLength = seg.dataset.len; return render(); }

    const chip = hit("[data-interest]");
    if (chip) { toggleSet(state.interests, chip.dataset.interest); return render(); }

    if (hit("#findStops")) return manualGoTo(1);
    if (hit("#editTrip") || hit("#backToTrip")) return manualGoTo(0);
    if (hit("#goHome")) return manualGoTo(0);
    if (hit("#backToCorridor")) return manualGoTo(1);
    if (hit("#backToPlan")) return manualGoTo(2);

    const townCard = hit("[data-town]");
    if (townCard) {
      state.town = townCard.dataset.town;
      state.focusedOp = null;
      goTo(2);
      state.rainMode = false;
      return render();
    }

    if (hit("#toggleMap")) { state.showMap = !state.showMap; return render(); }

    const pin = hit("[data-pin]");
    if (pin) {
      const id = pin.dataset.pin;
      state.focusedOp = state.focusedOp === id ? null : id;
      return render();
    }

    if (hit("#rainSwitch")) {
      state.rainMode = !state.rainMode;
      state.focusedOp = null;
      return render();
    }

    if (hit("#sendRequest")) return manualGoTo(4);

    if (hit("#sendVoice")) {
      state.voiceSent = true;
      state.aiDraftReady = false;
      render();
      setTimeout(() => { state.aiDraftReady = true; render(); }, 850);
      return;
    }

    if (hit("#replayVoice")) return manualGoTo(3);

    if (hit("#toggleVoice")) {
      state.playingVoice = !state.playingVoice;
      render();
      if (state.playingVoice) {
        setTimeout(() => { state.playingVoice = false; renderOperator(); }, 2600);
      }
      return;
    }

    if (hit("#publishListing")) { state.listingPublished = true; return renderOperator(); }
    if (hit("#confirmVisit")) return manualGoTo(5);

    const star = hit("[data-star]");
    if (star) {
      keepReviewText();
      state.reviewRating = Number(star.dataset.star);
      return render();
    }

    const rtag = hit("[data-rtag]");
    if (rtag) {
      keepReviewText();
      toggleSet(state.reviewTags, rtag.dataset.rtag);
      return render();
    }

    if (hit("#submitReview")) {
      keepReviewText();
      state.reviewSubmitted = true;
      return render();
    }
  });

  function keepReviewText() {
    const ta = document.getElementById("reviewText");
    if (ta) state.reviewText = ta.value;
  }

  document.addEventListener("keydown", e => {
    const t = e.target;
    if (t.tagName === "TEXTAREA" || t.tagName === "INPUT" || t.tagName === "SELECT") return;
    if (e.key === "ArrowRight") return manualGoTo(state.step + 1);
    if (e.key === "ArrowLeft") return manualGoTo(state.step - 1);
    if ((e.key === "Enter" || e.key === " ") && t.matches && t.matches("[data-pin]")) {
      e.preventDefault();
      t.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    }
  });

  goTo(0);
})();
