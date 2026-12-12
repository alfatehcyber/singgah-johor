/* Singgah interactive mockup — Multi-town Visitor App + Interactive Station Map + Live AI Voice-to-Listing Studio */
(() => {
  const D = window.SINGGAH;

  const I = {
    train: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="16" rx="2"/><path d="M4 11h16M12 3v8m-4 8-2 3m10-3 2 3M8 15h.01M16 15h.01"/></svg>`,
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
    signal: `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="2" y="14" width="3" height="6" rx="1"/><rect x="7" y="10" width="3" height="10" rx="1"/><rect x="12" y="6" width="3" height="14" rx="1"/><rect x="17" y="2" width="3" height="18" rx="1"/></svg>`,
    battery: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="18" height="10" rx="2"/><rect x="4" y="9" width="12" height="6" fill="currentColor" stroke="none"/><path d="M22 11v2"/></svg>`
  };

  const STEPS = [
    { who: "Visitor", title: "Enter ETS trip (KL → JB)" },
    { who: "Visitor", title: "Pick any Johor ETS town" },
    { who: "Visitor", title: "Station map & rain swap" },
    { who: "Operator", title: "30s voice note → AI listing" },
    { who: "Operator", title: "One-tap confirm on WhatsApp" },
    { who: "Both", title: "Confirmed stopover pass" }
  ];

  const state = {
    step: 0,
    visitorScreen: "trip",
    interests: new Set(["craft", "food"]),
    stopLength: "3-4h",
    selectedTown: "Kluang",
    rainMode: false,
    justSwapped: false,
    showMap: true,
    focusedOp: null,
    requestSent: false,
    // Operator WhatsApp state
    voiceSent: true,
    aiDraftReady: true,
    listingPublished: true,
    playingVoice: false,
    operatorConfirmed: false,
    customStudioOpen: false,
    customDraft: null,
    mobilePane: "visitor"
  };

  const $steps = document.getElementById("steps");
  const $stepCount = document.getElementById("stepCount");
  const $prev = document.getElementById("prevStep");
  const $next = document.getElementById("nextStep");
  const $visitor = document.getElementById("visitor");
  const $operator = document.getElementById("operator");
  const $briefModal = document.getElementById("briefModal");

  // Populate Wikimedia Commons credits in modal
  const $credits = document.getElementById("creditsList");
  if ($credits && D.photoCredits) {
    $credits.innerHTML = D.photoCredits.map(c => `<li>${c}</li>`).join("");
  }

  function statusbar(time = "09:42") {
    return `
      <div class="statusbar">
        <span>${time}</span>
        <span class="sb-icons">${I.signal}${I.battery}</span>
      </div>`;
  }

  function getStation(name) {
    return D.stations.find(s => s.name === name) || D.stations.find(s => s.name === "Kluang");
  }

  function getTownPlan(town, rain) {
    const plan = D.plansByTown[town] || D.plansByTown.Kluang;
    return rain ? plan.rain : plan.sunny;
  }

  // Lightweight live BM/EN parser for the interactive Shopkeeper AI studio
  function parseVoiceText(text) {
    const t = text.trim();
    const low = t.toLowerCase();
    const priceMatch = t.match(/rm\s?(\d+)/i) || t.match(/(\d+)\s?(ringgit|myr)/i);
    const walkMatch = t.match(/(\d+)\s?(min|minit)\s?(jalan|walk|dari|from)/i);
    const withoutWalk = walkMatch ? t.replace(walkMatch[0], " ") : t;
    const minMatch = withoutWalk.match(/(\d+)\s?(min|minit|jam|hour)/i);

    const price = priceMatch ? Number(priceMatch[1]) : 25;
    let mins = 45;
    if (minMatch) {
      const n = Number(minMatch[1]);
      mins = /jam|hour/i.test(minMatch[2]) ? n * 60 : n;
    }
    const access = walkMatch ? `${walkMatch[1]} min walk` : "6 min walk";

    let title = "Local craft & heritage experience";
    let img = "img/kopi.jpg";
    let perk = "Free local tasting sample";
    if (/batik|lukis|canting|kain/.test(low)) { title = "Hand-drawn batik workshop"; img = "img/batik.jpg"; perk = "Keep your painted batik"; }
    else if (/kuih|masak|lapis|onde|cook|kitchen/.test(low)) { title = "Traditional Malay kuih class"; img = "img/kuih.jpg"; perk = "Take-home kuih box"; }
    else if (/nanas|pineapple|farm|ladang|kebun/.test(low)) { title = "Johor farm walk & tasting"; img = "img/farm.jpg"; perk = "Fresh farm juice"; }
    else if (/kuda|kepang|budaya|heritage|muzium/.test(low)) { title = "Johor heritage craft demo"; img = "img/heritage.jpg"; perk = "Hands-on souvenir"; }
    else if (/kopi|coffee|roast|bakar/.test(low)) { title = "Traditional kopi roasting demo"; img = "img/kopi.jpg"; perk = "Free 100g roast pack"; }

    return {
      raw: t,
      title,
      img,
      mins,
      price,
      access,
      perk,
      desc: "AI-translated English listing created from your voice note — ready for ETS visitors."
    };
  }

  function applyStep(idx) {
    state.step = Math.max(0, Math.min(STEPS.length - 1, idx));
    state.justSwapped = false;
    state.focusedOp = null;

    if (state.step === 0) {
      state.visitorScreen = "trip";
      state.rainMode = false;
      state.requestSent = false;
      state.operatorConfirmed = false;
      state.voiceSent = true;
      state.aiDraftReady = true;
      state.listingPublished = true;
      state.customStudioOpen = false;
      state.mobilePane = "visitor";
    } else if (state.step === 1) {
      state.visitorScreen = "corridor";
      state.rainMode = false;
      state.requestSent = false;
      state.operatorConfirmed = false;
      state.mobilePane = "visitor";
    } else if (state.step === 2) {
      state.visitorScreen = "plan";
      state.rainMode = true;
      state.justSwapped = true;
      state.showMap = true;
      state.requestSent = false;
      state.operatorConfirmed = false;
      state.mobilePane = "visitor";
    } else if (state.step === 3) {
      state.visitorScreen = "plan";
      state.rainMode = true;
      state.requestSent = false;
      state.operatorConfirmed = false;
      state.voiceSent = false;
      state.aiDraftReady = false;
      state.listingPublished = false;
      state.customStudioOpen = false;
      state.customDraft = null;
      state.mobilePane = "operator";
    } else if (state.step === 4) {
      state.visitorScreen = "pass";
      state.rainMode = true;
      state.requestSent = true;
      state.voiceSent = true;
      state.aiDraftReady = true;
      state.listingPublished = true;
      state.operatorConfirmed = false;
      state.mobilePane = "operator";
    } else if (state.step === 5) {
      state.visitorScreen = "pass";
      state.rainMode = true;
      state.requestSent = true;
      state.voiceSent = true;
      state.aiDraftReady = true;
      state.listingPublished = true;
      state.operatorConfirmed = true;
      state.mobilePane = "visitor";
    }

    render();
  }

  function renderSteps() {
    $steps.innerHTML = STEPS.map((s, i) => {
      const cls = i === state.step ? "is-active" : (i < state.step ? "is-done" : "");
      return `
        <li>
          <button type="button" class="step-btn ${cls}" data-step="${i}" aria-current="${i === state.step ? "step" : "false"}">
            <span class="step-dot">${i < state.step ? I.check : i + 1}</span>
            <span>
              <span class="step-who">${s.who}</span>
              <span class="step-title">${s.title}</span>
            </span>
          </button>
        </li>`;
    }).join("");

    $stepCount.textContent = `${state.step + 1} / ${STEPS.length}`;
    $prev.disabled = state.step === 0;
    $next.textContent = state.step === STEPS.length - 1 ? "Restart" : "Next step";

    document.querySelectorAll(".tab").forEach(btn => {
      const active = btn.dataset.pane === state.mobilePane;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll(".device-col").forEach(col => {
      col.classList.toggle("is-hidden-mobile", col.dataset.pane !== state.mobilePane);
    });
  }

  /* ============ STATION WALKING MAP SVG ============ */
  function renderStationMap(town, items) {
    const sx = 46, sy = 84;
    const focused = state.focusedOp ? D.operators[state.focusedOp] : null;
    const paths = items.map((slot, idx) => {
      const op = D.operators[slot.op];
      const { x, y } = op.map;
      const isWalk = op.access.mode === "walk";
      const active = state.focusedOp === slot.op;
      return `
        <path d="M ${sx} ${sy} Q ${(sx + x) / 2} ${sy + (idx % 2 === 0 ? -24 : 24)} ${x} ${y}"
          fill="none" stroke="${active ? "#b9472a" : (isWalk ? "#1f7a50" : "#3d6e9e")}"
          stroke-width="${active ? 3 : 2}" stroke-dasharray="${isWalk ? "4 3" : "none"}" opacity=".9"/>`;
    }).join("");

    const pins = items.map((slot, idx) => {
      const op = D.operators[slot.op];
      const { x, y } = op.map;
      const active = state.focusedOp === slot.op;
      return `
        <g class="map-pin" data-pin="${slot.op}" role="button" tabindex="0" aria-label="${op.name}">
          <circle class="pin-bg" cx="${x}" cy="${y}" r="${active ? 15 : 13}" fill="${active ? "#b9472a" : "#13324f"}" stroke="#fff" stroke-width="2.5"/>
          <text x="${x}" y="${y + 4}" text-anchor="middle" fill="#fff" font-size="11" font-weight="700" font-family="Atkinson Hyperlegible, sans-serif">${idx + 1}</text>
        </g>`;
    }).join("");

    return `
      <div class="map-box">
        <div class="map-bar">
          <span>${town} Station · Last-mile map</span>
          <button type="button" class="map-toggle" id="toggleMap">${state.showMap ? "Hide map" : "Show map"}</button>
        </div>
        ${state.showMap ? `
          <svg class="map-svg" viewBox="0 0 330 158" aria-label="Station to operator walking map">
            <!-- Railway track -->
            <line x1="12" y1="0" x2="12" y2="158" stroke="#13324f" stroke-width="4" opacity=".2"/>
            <line x1="18" y1="0" x2="18" y2="158" stroke="#13324f" stroke-width="4" opacity=".2"/>
            <!-- Subtle town roads -->
            <path d="M 46 20 L 310 20 M 46 84 L 310 84 M 46 138 L 310 138 M 140 10 L 140 148 M 240 10 L 240 148" stroke="#d3dcd9" stroke-width="2" fill="none"/>
            ${paths}
            <!-- ETS Station node -->
            <rect x="26" y="68" width="40" height="32" rx="8" fill="#f0b429" stroke="#13324f" stroke-width="2.5"/>
            <text x="46" y="88" text-anchor="middle" fill="#13324f" font-size="11" font-weight="800" font-family="Bricolage Grotesque, sans-serif">ETS</text>
            ${pins}
          </svg>
          <div class="map-caption">
            ${focused
              ? `<b>${focused.name}</b> · ${focused.access.text} (${focused.access.dist}) — ${focused.access.note}`
              : `Tap a numbered pin to inspect walking / e-hailing last-mile notes from ${town} Station.`}
          </div>` : ""}
      </div>`;
  }

  /* ============ VISITOR APP ============ */
  function renderVisitor() {
    if (state.visitorScreen === "trip") {
      $visitor.innerHTML = `
        <div class="v-topbar">${statusbar("09:42")}</div>
        <div class="scroll view">
          <div class="v-hero">
            <img src="img/platform.jpg" alt="KTM Class 93 ETS electric train at a Malaysian railway station" />
            <div class="v-hero-text">
              <h2>Stop by a Johor town on your way</h2>
              <p>Turn your ETS ride into a 2–4 hour local visit — timed to your next train.</p>
            </div>
          </div>
          <div class="edge" aria-hidden="true"></div>
          <div class="v-body">
            <div>
              <h3 class="v-section-title">Your ETS ticket</h3>
              <p class="v-hint">We match real station stops along your route.</p>
            </div>
            <div class="ticket">
              <div class="ticket-row">
                <div class="ticket-st">${D.trip.from}<small>${D.trip.dep} · ${D.trip.date}</small></div>
                <div class="ticket-mid">${I.train}<span>${D.trip.train}</span></div>
                <div class="ticket-st right">${D.trip.to}<small>${D.trip.arr} direct</small></div>
              </div>
              <div class="ticket-foot">
                <span>Travellers: <b>${D.trip.traveller} + 1</b></span>
                <span>Johor stops: <b>4 towns</b></span>
              </div>
            </div>

            <div>
              <h3 class="v-section-title">How long can you stop?</h3>
              <div class="stop-length" role="group" aria-label="Stopover length">
                ${["2–3 hrs", "3–4 hrs", "Half day"].map(len => {
                  const key = len === "3–4 hrs" ? "3-4h" : len;
                  const on = state.stopLength === key;
                  return `<button type="button" class="seg" data-len="${key}" aria-pressed="${on}">${len}</button>`;
                }).join("")}
              </div>
            </div>

            <div>
              <h3 class="v-section-title">What sounds good?</h3>
              <div class="chips">
                ${D.interests.map(it => {
                  const on = state.interests.has(it.id);
                  return `<button type="button" class="chip" data-interest="${it.id}" aria-pressed="${on}">${on ? I.check : ""}${it.label}</button>`;
                }).join("")}
              </div>
            </div>

            <button type="button" class="btn btn-ink btn-block" id="findStops">Find stopovers along my train</button>
          </div>
        </div>`;
      return;
    }

    if (state.visitorScreen === "corridor") {
      $visitor.innerHTML = `
        ${statusbar("09:43")}
        <div class="v-head">
          <button type="button" class="icon-btn" id="backToTrip" aria-label="Back to trip">${I.back}</button>
          <div>
            <h2>Johor ETS corridor</h2>
            <p>${D.trip.from} → ${D.trip.to} · Tap any town to plan</p>
          </div>
        </div>
        <div class="edge" aria-hidden="true"></div>
        <div class="scroll view">
          <div class="line">
            ${D.stations.map(st => {
              if (!st.served) {
                return `<div class="st is-skip"><span class="st-node"></span><span class="st-name">${st.name} · express pass</span></div>`;
              }
              if (st.terminus) {
                return `<div class="st is-terminus"><span class="st-node"></span><span class="st-name">${st.name} · final destination</span></div>`;
              }
              return `
                <div class="st ${st.best ? "is-best" : ""}">
                  <span class="st-node"></span>
                  <button type="button" class="st-card" data-town="${st.name}">
                    <span class="best-tag">${st.highlight}</span>
                    <span class="st-name">${st.name}</span>
                    <span class="st-stop">${st.stop}<small>until next train</small></span>
                    <span class="st-meta">
                      <span>${I.clock} ${st.arr} → ${st.next}</span>
                      <span>${I.pin} ${st.count} local operators</span>
                    </span>
                  </button>
                </div>`;
            }).join("")}
          </div>
        </div>`;
      return;
    }

    const st = getStation(state.selectedTown);
    const wx = D.weatherByTown[st.name] || D.weatherByTown.Kluang;
    const townPlan = D.plansByTown[st.name] || D.plansByTown.Kluang;
    const items = getTownPlan(st.name, state.rainMode);
    const total = items.reduce((sum, x) => sum + D.operators[x.op].price, 0) * D.trip.party;

    if (state.visitorScreen === "plan") {
      $visitor.innerHTML = `
        ${statusbar("09:44")}
        <div class="v-head">
          <button type="button" class="icon-btn" id="backToCorridor" aria-label="Back to towns">${I.back}</button>
          <div>
            <h2>${st.name} · ${st.stop}</h2>
            <p>Arrive ${st.arr} · Next ETS to JB at ${st.next}</p>
          </div>
        </div>
        <div class="scroll view">
          <div class="wx">
            ${state.rainMode ? I.rain : I.sun}
            <div>
              <b>${wx.now} · ${wx.summary}</b>
              <span>${wx.chance}% rain chance · MET Malaysia forecast</span>
            </div>
            <div class="wx-toggle">
              <span>Indoor rain-safe plan</span>
              <button type="button" class="switch" id="rainSwitch" role="switch" aria-checked="${state.rainMode}" aria-label="Toggle indoor rain-safe plan"></button>
            </div>
          </div>

          ${state.rainMode ? `
            <div class="swap-note">
              ${I.swap}
              <span>Swapped outdoor <b>${wx.swapOut}</b> for indoor <b>${wx.swapIn}</b> near ${st.name} Station.</span>
            </div>` : ""}

          ${renderStationMap(st.name, items)}

          <div class="tl">
            <div class="tl-rail" aria-hidden="true"></div>
            <div class="tl-item tl-train">
              <div class="tl-time">${st.arr}</div>
              <div class="tl-content">
                <b>Step off at ${st.name} Station</b>
                <span>${townPlan.exitNote}</span>
              </div>
            </div>

            ${items.map((slot, idx) => {
              const op = D.operators[slot.op];
              const swapped = state.rainMode && idx === 1 && state.justSwapped;
              const isFocused = state.focusedOp === slot.op;
              return `
                <div class="tl-item tl-move">
                  <div class="tl-time"></div>
                  <div class="tl-content">${op.access.mode === "walk" ? I.walk : I.car} ${op.access.text} (${op.access.dist})</div>
                </div>
                <div class="tl-item">
                  <div class="tl-time">${slot.start}</div>
                  <div class="tl-content">
                    <article class="exp ${swapped ? "is-swapped" : ""} ${isFocused ? "is-focused" : ""}" data-pin="${slot.op}">
                      <img src="${op.img}" alt="${op.title}" />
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
              <div class="tl-content">${I.walk} 5 min walk back to ${st.name} Station</div>
            </div>
            <div class="tl-item tl-train">
              <div class="tl-time">${st.next}</div>
              <div class="tl-content">
                <b>Board ${st.nextTrain} to JB Sentral</b>
                <span>15-min buffer built in · arrives JB ${st.jbArr}</span>
              </div>
            </div>
          </div>
        </div>
        <div class="sticky-cta">
          <div class="cta-sum">
            <span>${items.length} local operators · ${D.trip.party} visitors</span>
            <b>RM${total} paid on site</b>
          </div>
          <button type="button" class="btn btn-ink btn-block" id="sendRequest">Request slots via WhatsApp</button>
        </div>`;
      return;
    }

    // Pass screen
    const confirmed = state.operatorConfirmed;
    $visitor.innerHTML = `
      ${statusbar(confirmed ? "09:46" : "09:45")}
      <div class="v-head">
        <button type="button" class="icon-btn" id="backToPlan" aria-label="Back to plan">${I.back}</button>
        <div>
          <h2>${confirmed ? "Stopover confirmed" : "Checking with operators"}</h2>
          <p>${confirmed ? `All ${items.length} operators confirmed on WhatsApp` : "Waiting for Pak Ali's 1-tap reply →"}</p>
        </div>
      </div>
      <div class="scroll view">
        <div class="pass">
          <div class="pass-top">
            <div>
              <b>${st.name} Stopover</b>
              <span>${D.trip.date} · ${D.trip.traveller} + 1</span>
            </div>
            <span class="tag ${confirmed ? "tag-ok" : "tag-wait"}">
              ${confirmed ? `${I.check} Confirmed` : `<span class="spinner"></span> Pending`}
            </span>
          </div>
          <div class="edge" aria-hidden="true"></div>
          <div class="pass-legs">
            <div class="leg">Leg 1<b>${D.trip.dep} – ${st.arr}</b>KL → ${st.name}</div>
            <div class="leg is-stop">Stopover<b>${st.stop}</b>${items.length} local visits</div>
            <div class="leg">Leg 2<b>${st.next} – ${st.jbArr}</b>${st.name} → JB</div>
          </div>
        </div>

        <div class="v-body">
          <h3 class="v-section-title">Operator confirmations</h3>
        </div>
        <div class="status-list">
          ${items.map((slot, idx) => {
            const op = D.operators[slot.op];
            const isFirst = idx === 0;
            const ok = !isFirst || confirmed;
            return `
              <div class="status-row">
                <img src="${op.img}" alt="${op.name}" />
                <div>
                  <b>${op.name}</b>
                  <span>${slot.start} – ${slot.end} · ${op.access.text}</span>
                </div>
                <span class="tag ${ok ? "tag-ok" : "tag-wait"}">
                  ${ok ? `${I.check} Confirmed` : `<span class="spinner"></span> Waiting`}
                </span>
              </div>`;
          }).join("")}
        </div>

        <div class="v-body">
          <div class="impact">
            ${I.shield}
            <div>
              <b>RM${total} goes directly to ${items.length} small-town families</b>
              0% platform commission · Zero stored payment data · Pay on site.
            </div>
          </div>
        </div>
      </div>`;
  }

  /* ============ OPERATOR WHATSAPP ============ */
  function renderOperator() {
    const bars = [10,18,12,22,16,24,14,20,12,18,24,15,10,20,16,12,22,14,18,11,16,9];
    const waveHtml = bars.map((h, i) => `<i style="height:${h}px;animation-delay:${(i % 5) * 0.12}s"></i>`).join("");
    const st = getStation(state.selectedTown);

    let messages = `
      <div class="wa-day">Today</div>
      <div class="msg in">
        <small class="lbl">Singgah Partner Bot</small>
        Salam Pak Ali! Want ETS visitors to find your shop? Send a 30-sec voice note in BM or English — tell us what you offer, hours, and price.
        <span class="msg-time">09:38</span>
      </div>`;

    if (state.customStudioOpen && !state.voiceSent) {
      messages += `
        <div class="studio-box">
          <label for="customVoiceInput">Try your own BM or English voice-note transcript:</label>
          <textarea id="customVoiceInput" placeholder="e.g. Saya Mak Limah, buat kelas kuih lapis 5 minit jalan kaki dari stesen Kluang, 45 minit, RM20 seorang">Saya Mak Limah, buat kelas kuih tradisional 5 minit jalan kaki dari stesen Kluang, 45 minit, RM20 seorang.</textarea>
          <div class="studio-row">
            <button type="button" class="wa-btn primary" id="runCustomAi">${I.spark} Convert with AI</button>
            <button type="button" class="wa-btn" id="closeStudio">Cancel</button>
          </div>
        </div>`;
    }

    if (state.voiceSent) {
      const noteText = state.customDraft ? state.customDraft.raw : D.voiceNote.bm;
      messages += `
        <div class="msg out">
          <div class="voice ${state.playingVoice ? "is-playing" : ""}">
            <button type="button" class="voice-play" id="toggleVoice" aria-label="Play voice note">
              ${state.playingVoice ? I.pause : I.play}
            </button>
            <div class="wave" aria-hidden="true">${waveHtml}</div>
            <span class="voice-len">${D.voiceNote.length}</span>
          </div>
          <i class="bm">“${noteText}”</i>
          <span class="msg-time">09:39 <span class="ticks">✓✓</span></span>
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
      const c = state.customDraft;
      const op = D.operators.kopi;
      const title = c ? c.title : `${op.title} — ${op.name}`;
      const desc = c ? c.desc : "Watch traditional charcoal wok coffee roasting in an old Kluang shophouse, with fresh tasting.";
      const img = c ? c.img : op.img;
      const mins = c ? c.mins : op.mins;
      const price = c ? c.price : op.price;
      const access = c ? c.access : op.access.text;
      const perk = c ? c.perk : op.perk;

      messages += `
        <div class="msg in listing">
          <img src="${img}" alt="${title}" />
          <div class="listing-body">
            <span class="ai">${I.spark} AI-generated English listing</span>
            <div class="listing-title">${title}</div>
            <div class="listing-desc">${desc}</div>
            <div class="listing-facts">
              <span>${I.clock} ${mins} min</span>
              <span>${I.tag} RM${price} / pax</span>
              <span>${I.walk} ${access}</span>
              <span>${I.gift} ${perk}</span>
            </div>
            <span class="msg-time">09:40</span>
          </div>
        </div>`;

      if (!state.listingPublished) {
        messages += `
          <div class="wa-actions">
            <button type="button" class="wa-btn primary" id="publishListing">${I.check} Approve &amp; publish listing</button>
          </div>`;
      } else {
        messages += `
          <div class="msg out">
            Approved — publish it!
            <span class="msg-time">09:40 <span class="ticks">✓✓</span></span>
          </div>
          <div class="msg in">
            Your listing is live on Singgah for ETS visitors stopping at ${st.name}.
            <span class="msg-time">09:40</span>
          </div>`;
      }
    }

    if (state.requestSent) {
      const firstSlot = getTownPlan(st.name, state.rainMode)[0];
      const firstOp = D.operators[firstSlot.op];
      const earn = firstOp.price * D.trip.party;

      messages += `
        <div class="msg in">
          <small class="lbl">New ETS Stopover Request</small>
          <b>${D.trip.traveller} + 1 visitor</b> arriving on ${D.trip.train}.<br/>
          Slot: <b>${D.trip.date}, ${firstSlot.start} – ${firstSlot.end}</b><br/>
          Est. income: <b>RM${earn}</b> (paid on site).<br/>
          Can you host them?
          <span class="msg-time">09:45</span>
        </div>`;

      if (!state.operatorConfirmed) {
        messages += `
          <div class="wa-actions">
            <button type="button" class="wa-btn primary" id="confirmVisit">${I.check} Confirm slot (${firstSlot.start})</button>
            <button type="button" class="wa-btn" disabled>Suggest another time</button>
          </div>`;
      } else {
        messages += `
          <div class="msg out">
            Confirmed — see them at ${firstSlot.start}!
            <span class="msg-time">09:46 <span class="ticks">✓✓</span></span>
          </div>
          <div class="msg in">
            Done! Aisyah's stopover pass is now marked <b>Confirmed</b>. We'll send a reminder 30 mins before her train arrives.
            <span class="msg-time">09:46</span>
          </div>
          <div class="earn">
            <div><b>1</b><span>Today's stops</span></div>
            <div><b>RM${earn}</b><span>Confirmed</span></div>
            <div><b>0%</b><span>Fee</span></div>
          </div>`;
      }
    }

    const micBar = !state.voiceSent
      ? `<div class="wa-input">
           <button type="button" class="wa-btn" id="openStudio" style="flex:1;padding:9px 10px;font-size:13px;">Type custom BM/EN</button>
           <button type="button" class="wa-mic is-recording" id="sendVoice" aria-label="Send sample voice note">${I.mic}</button>
         </div>`
      : `<div class="wa-input">
           <div class="wa-field">Message Singgah Partner Bot</div>
           <button type="button" class="wa-mic" id="replayVoice" aria-label="Replay voice note demo">${I.mic}</button>
         </div>`;

    $operator.innerHTML = `
      ${statusbar(state.operatorConfirmed ? "09:46" : "09:45")}
      <div class="wa-head">
        <div class="wa-avatar">${I.train}</div>
        <div class="wa-title">
          <b>Singgah Partner Bot</b>
          <span>Verified · Zero-app onboarding</span>
        </div>
      </div>
      <div class="wa-chat" id="waChat">${messages}</div>
      ${micBar}`;

    const chat = document.getElementById("waChat");
    if (chat) chat.scrollTop = chat.scrollHeight;
  }

  function render() {
    renderSteps();
    renderVisitor();
    renderOperator();
  }

  /* ============ EVENTS ============ */
  document.addEventListener("click", e => {
    if (e.target.closest("#openBrief")) { $briefModal.hidden = false; return; }
    if (e.target.closest("#closeBrief") || e.target === $briefModal) { $briefModal.hidden = true; return; }

    const stepBtn = e.target.closest("[data-step]");
    if (stepBtn) return applyStep(Number(stepBtn.dataset.step));

    if (e.target.closest("#prevStep")) return applyStep(state.step - 1);
    if (e.target.closest("#nextStep")) return applyStep(state.step === STEPS.length - 1 ? 0 : state.step + 1);

    const tab = e.target.closest(".tab");
    if (tab) { state.mobilePane = tab.dataset.pane; return render(); }

    const seg = e.target.closest("[data-len]");
    if (seg) { state.stopLength = seg.dataset.len; return renderVisitor(); }

    const chip = e.target.closest("[data-interest]");
    if (chip) {
      const id = chip.dataset.interest;
      state.interests.has(id) ? state.interests.delete(id) : state.interests.add(id);
      return renderVisitor();
    }

    if (e.target.closest("#findStops")) return applyStep(1);
    if (e.target.closest("#backToTrip")) return applyStep(0);
    if (e.target.closest("#backToCorridor")) return applyStep(1);
    if (e.target.closest("#backToPlan")) { state.visitorScreen = "plan"; return render(); }

    const townCard = e.target.closest("[data-town]");
    if (townCard) {
      state.selectedTown = townCard.dataset.town;
      state.visitorScreen = "plan";
      state.step = 2;
      state.rainMode = false;
      state.focusedOp = null;
      return render();
    }

    if (e.target.closest("#toggleMap")) {
      state.showMap = !state.showMap;
      return renderVisitor();
    }

    const pin = e.target.closest("[data-pin]");
    if (pin) {
      const id = pin.dataset.pin;
      state.focusedOp = state.focusedOp === id ? null : id;
      return renderVisitor();
    }

    if (e.target.closest("#rainSwitch")) {
      state.rainMode = !state.rainMode;
      state.justSwapped = state.rainMode;
      state.focusedOp = null;
      if (state.rainMode && state.step < 2) state.step = 2;
      return render();
    }

    if (e.target.closest("#sendRequest")) return applyStep(4);

    if (e.target.closest("#openStudio")) {
      state.customStudioOpen = true;
      return renderOperator();
    }
    if (e.target.closest("#closeStudio")) {
      state.customStudioOpen = false;
      return renderOperator();
    }
    if (e.target.closest("#runCustomAi")) {
      const input = document.getElementById("customVoiceInput");
      const val = input ? input.value.trim() : "";
      if (!val) return;
      state.customDraft = parseVoiceText(val);
      state.customStudioOpen = false;
      state.voiceSent = true;
      state.aiDraftReady = false;
      renderOperator();
      setTimeout(() => { state.aiDraftReady = true; renderOperator(); }, 800);
      return;
    }

    if (e.target.closest("#sendVoice")) {
      state.customDraft = null;
      state.customStudioOpen = false;
      state.voiceSent = true;
      state.aiDraftReady = false;
      renderOperator();
      setTimeout(() => { state.aiDraftReady = true; renderOperator(); }, 850);
      return;
    }

    if (e.target.closest("#replayVoice")) return applyStep(3);

    if (e.target.closest("#toggleVoice")) {
      state.playingVoice = !state.playingVoice;
      renderOperator();
      if (state.playingVoice) {
        setTimeout(() => { state.playingVoice = false; renderOperator(); }, 2600);
      }
      return;
    }

    if (e.target.closest("#publishListing")) {
      state.listingPublished = true;
      renderOperator();
      return;
    }

    if (e.target.closest("#confirmVisit")) return applyStep(5);
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !$briefModal.hidden) { $briefModal.hidden = true; return; }
    if (e.target.tagName === "TEXTAREA" || e.target.tagName === "INPUT") return;
    if (e.key === "ArrowRight") applyStep(state.step + 1);
    if (e.key === "ArrowLeft") applyStep(state.step - 1);
  });

  applyStep(0);
})();
