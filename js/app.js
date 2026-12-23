import {
  AFDELINGEN, ALGEMEEN, MENSEN, KIJKERS, DAGEN, DAGEN_LANG, VANDAAG, ROOSTER,
  BERICHTEN, TAKEN, VERZOEKEN, CHECKLISTS, STANDAARD_AF, MELDINGEN, HERKENNING,
  VERTALINGEN, WEEK, TALEN, WEEKDAGEN, MAAND, LABELS, WEER,
} from "./data.js?v=20261220f";

/* ---------------- iconen ---------------- */
const P = {
  vandaag: "M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z",
  kanalen: "M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z",
  taken: "M10 6h10M10 12h10M10 18h10M3.5 6l1.5 1.5L7.5 5M3.5 12l1.5 1.5 2.5-2.5M3.5 18l1.5 1.5 2.5-2.5",
  rooster: "M4 6h16v15H4zM4 10h16M8 3v4M16 3v4M8 14h2M14 14h2M8 17h2",
  meer: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  team: "M16 20v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 20v-1a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
  meldingen: "M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0",
  checklists: "M9 3h6v3H9zM6 5H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-1M8 13l2.5 2.5L16 10",
  verstuur: "M22 2 11 13M22 2l-7 20-4-9-9-4z",
  terug: "M15 18l-6-6 6-6",
  plus: "M12 5v14M5 12h14",
  vink: "M20 6 9 17l-5-5",
  zon: "M12 3V2M12 22v-1M3 12H2M22 12h-1M5.6 5.6l-.7-.7M19.1 19.1l-.7-.7M5.6 18.4l-.7.7M19.1 4.9l-.7.7M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10",
  wind: "M3 8h11a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h8",
  golf: "M2 10c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 16c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2",
  schild: "M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6zM9 12l2 2 4-4",
  telefoon: "M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM11 18h2",
  collega: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z",
  ruilen: "M7 4 3 8l4 4M3 8h14M17 12l4 4-4 4M21 16H7",
  oog: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6",
  opnieuw: "M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5",
  camera: "M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8",
  taal: "M3 5h12M9 3v2M5 5c1 4 4 7 8 8M13 5c-1 4-4 7-8 8M14 21l4-9 4 9M15.5 18h5",
  rondleiding: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM10 8l6 4-6 4z",
  uitnodigen: "M16 21v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1M9 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M19 8v6M16 11h6",
  grafiek: "M4 20V10M10 20V4M16 20v-8M22 20H2",
  algemeen: "M3 11v2a1 1 0 0 0 1 1h2l6 4V6L6 10H4a1 1 0 0 0-1 1zM16 9a3 3 0 0 1 0 6M19 6a7 7 0 0 1 0 12",
  management: "M4 8h16v12H4zM9 8V5h6v3M4 13h16",
  bediening: "M7 3h10l-1 7a4 4 0 0 1-8 0zM12 14v7M8 21h8",
  keuken: "M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 3c-2 0-3 3-3 6s1 4 3 4v8",
  "bev-keuken": "M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10",
  "bev-algemeen": "M2 6h12v10H2zM14 9h4l3 3v4h-7M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4M17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4",
  facilitair: "M14 7a4 4 0 1 1 3 3l-9 9a2.1 2.1 0 0 1-3-3z",
  schoonmaak: "M9 3h5v4H9zM14 4l5-2M14 6l5 1M8 10h7l1 3v7a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-7zM11 7v3",
  woningen: "M3 10.5 12 3l9 7.5V21H3zM9 21v-6h6v6",
  strandhuisjes: "M12 3a9 9 0 0 1 9 9H3a9 9 0 0 1 9-9zM12 12v7a2 2 0 0 0 4 0",
};
const ic = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[n] || P.kanalen}"/></svg>`;

/* ---------------- toestand ---------------- */
const SLEUTEL = "paal17-team-demo-v3";
const kopie = (x) => JSON.parse(JSON.stringify(x));
const STANDAARD_ONGELEZEN = { algemeen: 1, management: 2, bediening: 2, keuken: 1, "bev-keuken": 1, "bev-algemeen": 1, facilitair: 2, schoonmaak: 1, woningen: 1, strandhuisjes: 1 };

function beginToestand() {
  const ongelezen = {};
  KIJKERS.forEach((k) => (ongelezen[k] = { ...STANDAARD_ONGELEZEN }));
  return {
    kijker: "sanne",
    berichten: kopie(BERICHTEN),
    taken: kopie(TAKEN),
    verzoeken: kopie(VERZOEKEN),
    afgevinkt: kopie(STANDAARD_AF),
    meldingen: kopie(MELDINGEN),
    ongelezen,
    gelezenDoor: {}, // berichtId -> [kijkers]
    instellingen: {}, // kijker -> {kanaal: "alles"|"urgent"|"uit"}
    taal: {}, // kijker -> "nl" | "en"
    fotos: {}, // berichtId -> verkleinde foto
    extraMensen: {}, // nieuw uitgenodigde collega's
    dienstWijz: {}, // id -> {dag: "09:00 tot 17:00" of "" (vrij)}: wijzigingen van de leiding in week 28
    teller: 100,
  };
}
let S;
try { S = { ...beginToestand(), ...(JSON.parse(localStorage.getItem(SLEUTEL)) || {}) }; } catch { S = beginToestand(); }
KIJKERS.forEach((k) => { if (!S.ongelezen[k]) S.ongelezen[k] = { ...STANDAARD_ONGELEZEN }; });
const bewaar = () => { try { localStorage.setItem(SLEUTEL, JSON.stringify(S)); } catch { /* privémodus */ } };

/* ---------------- hulp ---------------- */
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const alleMensen = () => ({ ...MENSEN, ...S.extraMensen });
const basisRooster = (id) => ROOSTER[id] || (S.extraMensen[id] && S.extraMensen[id].rooster) || [null, null, null, null, null, null, null];
const gewijzigd = (id, dag) => !!(S.dienstWijz && S.dienstWijz[id] && dag in S.dienstWijz[id]);
const roosterVan = (id) => basisRooster(id).map((d, i) => (gewijzigd(id, i) ? S.dienstWijz[id][i] || null : d));
function zetDienst(id, dag, tijd) { ((S.dienstWijz = S.dienstWijz || {})[id] = S.dienstWijz[id] || {})[dag] = tijd || ""; }
const taalVan = (id = S.kijker) => (S.taal && S.taal[id]) || alleMensen()[id]?.taal || "nl";
const mens = (id) => alleMensen()[id] || { naam: id, afd: "", rol: "" };
const ik = () => mens(S.kijker);
const isLeiding = () => ik().afd === "management";
const afdNaam = (id) => (id === "algemeen" ? "Algemeen" : (AFDELINGEN.find((a) => a.id === id) || {}).naam || id);
const kanaalInfo = (id) => (id === "algemeen" ? ALGEMEEN : AFDELINGEN.find((a) => a.id === id));
const zichtbareKanalen = () => (isLeiding() ? [ALGEMEEN, ...AFDELINGEN] : [ALGEMEEN, ...AFDELINGEN.filter((a) => a.id === ik().afd)]);
const magZien = (kanaal) => zichtbareKanalen().some((k) => k.id === kanaal);
const nu = () => { const d = new Date(); return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`; };
const nieuwId = (p) => `${p}${++S.teller}`;
const voorletter = (id) => mens(id).naam.slice(0, 1);
const TOTAAL_TEAM = 52;

function mijnTaken() { return S.taken.filter((t) => t.wie === S.kijker); }
function openTaken(lijst) { return lijst.filter((t) => t.status !== "klaar"); }
function ongelezenTotaal() { return zichtbareKanalen().reduce((s, k) => s + (S.ongelezen[S.kijker]?.[k.id] || 0), 0); }
function checklistStand(afd) {
  const lijst = CHECKLISTS[afd]; if (!lijst) return null;
  let tot = 0, af = 0;
  Object.entries(lijst).forEach(([naam, items]) => { tot += items.length; af += Object.keys(S.afgevinkt[`${afd}|${naam}`] || {}).length; });
  return { tot, af, pct: tot ? Math.round((af / tot) * 100) : 0 };
}
function gelezenAantal(b) { return (b.gelezen || 0) + (S.gelezenDoor[b.id] || []).length; }
function heeftGelezen(b) { return (S.gelezenDoor[b.id] || []).includes(S.kijker); }
function herken(tekst, kanaal = "") {
  const t = tekst.toLowerCase();
  for (const h of HERKENNING) {
    if (!h.woorden.some((w) => t.includes(w))) continue;
    // Iets dat op is in de keuken hoort bij de bevoorrading van de keuken
    if (h.afd === "bev-algemeen" && (kanaal === "keuken" || kanaal === "bev-keuken")) return "bev-keuken";
    return h.afd;
  }
  return null;
}
/* diensten over de hele maand: week 28 is het echte rooster, de andere weken volgen hetzelfde patroon een paar dagen verschoven */
const DAG_VANDAAG = MAAND.weekBegin + VANDAAG; // 14 juli
const weekdagVan = (d) => (d - 1 + MAAND.eersteWeekdag) % 7;
function dienstOp(id, d) {
  const w = weekdagVan(d);
  const k = Math.floor((d - MAAND.weekBegin) / 7);
  return k === 0 ? roosterVan(id)[w] : basisRooster(id)[(((w + 2 * k) % 7) + 7) % 7];
}
function urenVan(dienst) {
  if (!dienst) return 0;
  const [van, tot] = dienst.split(" tot ").map((t) => { const [u, m] = t.split(":").map(Number); return u + m / 60; });
  return (tot <= van ? tot + 24 : tot) - van;
}
const urenTekst = (u) => `${Math.round(u * 10) / 10}`.replace(".", ",");
const dagTekst = (d) => `${WEEKDAGEN[weekdagVan(d)]} ${d} ${MAAND.naam}`;
const kortDag = (d) => DAGEN[weekdagVan(d)];
function komendeDiensten(id, aantal) {
  const lijst = [];
  for (let d = DAG_VANDAAG + 1; d <= MAAND.dagen && lijst.length < aantal; d++) { const x = dienstOp(id, d); if (x) lijst.push([d, x]); }
  return lijst;
}
const begintOm = (dienst) => dienst.split(" tot ")[0];

function instelling(kanaal) { return (S.instellingen[S.kijker] || {})[kanaal] || "urgent"; }

/* ---------------- melding (toast) ---------------- */
let toastTimer;
function toast(tekst) {
  const el = document.getElementById("melding");
  el.innerHTML = `${ic("vink")}<span>${esc(tekst)}</span>`;
  el.classList.add("zichtbaar");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("zichtbaar"), 2600);
}

/* ---------------- navigatie ---------------- */
const NAV_ONDER = [["vandaag", "Vandaag"], ["kanalen", "Kanalen"], ["taken", "Taken"], ["rooster", "Rooster"], ["meer", "Meer"]];
const NAV_ZIJ = [["vandaag", "Vandaag"], ["kanalen", "Kanalen"], ["taken", "Taken"], ["rooster", "Rooster"], ["checklists", "Checklists"], ["team", "Team"], ["meldingen", "Meldingen"]];

function tellers() {
  const t = {};
  const ong = ongelezenTotaal(); if (ong) t.kanalen = [ong, false];
  const open = isLeiding() ? openTaken(S.taken).length : openTaken(mijnTaken()).length;
  if (open) t.taken = [open, false];
  if (isLeiding()) { const v = S.verzoeken.filter((x) => x.status === "open").length; if (v) t.rooster = [v, true]; }
  return t;
}
function tekenNav(pagina) {
  const t = tellers();
  const actief = (id) => id === pagina || (id === "meer" && ["team", "checklists", "meldingen", "meer", "week"].includes(pagina)) || (id === "kanalen" && pagina === "kanaal");
  const knop = (id, naam) => `<a class="nav-knop" href="#/${id}" ${actief(id) ? 'aria-current="page"' : ""}>${ic(id)}<span>${naam}</span>${t[id] ? `<span class="teller${t[id][1] ? " rood" : ""}">${t[id][0]}</span>` : ""}</a>`;
  document.getElementById("nav-onder").innerHTML = NAV_ONDER.map(([i, n]) => knop(i, n)).join("");
  document.getElementById("nav-zij").innerHTML = NAV_ZIJ.map(([i, n]) => knop(i, n)).join("");
}

/* ---------------- pagina's ---------------- */
// De demo speelt zich af op een zomerochtend
function groet() { return "Goedemorgen"; }

function paginaVandaag() {
  const m = ik();
  const dienst = roosterVan(S.kijker)[VANDAAG];
  const urgent = S.berichten.algemeen.filter((b) => b.mededeling && b.urgent);
  const mijn = openTaken(mijnTaken());

  let html = `
  <section class="welkom">
    ${tour === null ? `<button class="welkom-tour" data-actie="tour-start">${ic("rondleiding")} Rondleiding</button>` : ""}
    <h1>${groet()}, ${esc(m.naam)}</h1>
    <p>${DAGEN_LANG[VANDAAG]} · ${dienst ? `<strong>${dienst}</strong>` : "vandaag vrij"}</p>
    <div class="weer-regel" aria-label="Weer op het strand (voorbeeld)">
      <span class="wind">${ic("wind")} Wind ${WEER.wind}, stoten ${WEER.windstoten}</span>
      <span>${ic("zon")} ${WEER.temp} graden</span>
      <span>${ic("golf")} Zee ${WEER.zee}</span>
    </div>
    ${isLeiding() || ["bediening", "facilitair"].includes(m.afd) ? `<div class="weer-advies">${WEER.advies}</div>` : ""}
  </section>`;

  urgent.forEach((b) => {
    const gelezen = heeftGelezen(b);
    html += `
    <div class="kaart mededeling sectie">
      <div class="rij"><span class="label urgent"><span class="stip"></span> Belangrijk</span><span class="klein">${esc(mens(b.van).naam)} · ${b.tijd}</span></div>
      <p style="margin:10px 0 12px;font-weight:700;color:var(--donker)">${esc(tekstVoor(b))}</p>
      <div class="rij" style="justify-content:space-between;flex-wrap:wrap">
        <span class="klein">${ic("oog").replace("<svg", '<svg style="width:15px;height:15px;vertical-align:-3px"')} Gelezen door ${gelezenAantal(b)} van ${TOTAAL_TEAM}</span>
        ${isLeiding()
          ? `<button class="knop klein licht" data-actie="herinner">Herinner wie het nog niet las</button>`
          : gelezen ? `<span class="label klaar">${ic("vink").replace("<svg", '<svg style="width:13px;height:13px"')} Gelezen</span>` : `<button class="knop klein" data-actie="gelezen" data-id="${b.id}">Gelezen</button>`}
      </div>
    </div>`;
  });

  if (isLeiding()) {
    html += `
    <div class="grid-3 sectie">
      <a class="kaart cijfer" href="#/taken"><div class="getal">${openTaken(S.taken).length}</div><div class="uitleg">open taken</div></a>
      <a class="kaart cijfer" href="#/kanalen"><div class="getal">${ongelezenTotaal()}</div><div class="uitleg">ongelezen</div></a>
      <a class="kaart cijfer" href="#/rooster/verzoeken"><div class="getal">${S.verzoeken.filter((v) => v.status === "open").length}</div><div class="uitleg">verzoeken</div></a>
    </div>`;
    html += `<section class="sectie"><div class="sectie-kop"><h2>Per afdeling vandaag</h2><a href="#/week">Weekcijfers</a></div><ul class="rijen kaart">`;
    AFDELINGEN.filter((a) => a.id !== "management").forEach((a) => {
      const open = openTaken(S.taken.filter((t) => t.afd === a.id));
      const urg = open.filter((t) => t.urgent).length;
      const opDienst = Object.keys(alleMensen()).filter((id) => alleMensen()[id].afd === a.id && roosterVan(id)[VANDAAG]).length;
      html += `<li><a class="kanaal-rij" href="#/kanaal/${a.id}">
        <span class="kanaal-icoon">${ic(a.id)}</span>
        <span class="kanaal-tekst"><span class="vet" style="color:var(--donker)">${a.naam}</span><br><span class="klein">${opDienst} op dienst · ${open.length} open ${open.length === 1 ? "taak" : "taken"}</span></span>
        ${urg ? `<span class="label urgent"><span class="stip"></span> ${urg} urgent</span>` : ""}
      </a></li>`;
    });
    html += `</ul></section>`;
  } else {
    html += komendeKaart();
    html += `<section class="sectie"><div class="sectie-kop"><h2>Jouw taken</h2><a href="#/taken">Alles bekijken</a></div>`;
    html += mijn.length ? `<ul class="rijen kaart">${mijn.slice(0, 3).map((t) => taakKaart(t, true)).join("")}</ul>` : `<div class="kaart leeg">Geen open taken. Lekker bezig.</div>`;
    html += `</section>`;
  }
  return html;
}

function komendeKaart() {
  const lijst = komendeDiensten(S.kijker, 3);
  return `<section class="sectie"><div class="sectie-kop"><h2>Je komende diensten</h2></div>
    <div class="kaart komend">
      ${lijst.length ? lijst.map(([d, x]) => `<div class="komend-rij">
        <div class="dienst-dag"><div class="d">${kortDag(d)}</div><div class="n">${d}</div></div>
        <div style="flex:1;min-width:0"><div class="dienst-tijd">${x}</div><div class="klein">${esc(afdNaam(ik().afd))} · ${urenTekst(urenVan(x))} uur</div></div>
      </div>`).join("") : `<p class="klein" style="margin:4px 0 8px">Je bent nog niet ingeroosterd.</p>`}
      <a class="knop licht breed" href="#/rooster" style="margin-top:6px">${ic("rooster")} Bekijk je rooster</a>
    </div></section>`;
}

/* weekcijfers voor de leiding, op een eigen pagina zodat Vandaag rustig blijft */
function paginaWeek() {
  const max = Math.max(...WEEK.perDag);
  const maxS = WEEK.storingen[0][1];
  return `<div class="pagina-kop"><h1>Deze week</h1><p>Week 28 · voorbeeldcijfers</p></div>
    <div class="kaart">
      <div class="grid-3 week-cijfers">
        <div><div class="getal">${WEEK.takenAf}</div><div class="uitleg">taken afgerond</div><div class="trend">+${WEEK.takenAf - WEEK.takenAfVorige} op vorige week</div></div>
        <div><div class="getal">${WEEK.opgepaktMinuten}<small> min</small></div><div class="uitleg">tot een taak is opgepakt</div><div class="trend">was ${WEEK.opgepaktVorige} min</div></div>
        <div><div class="getal">${WEEK.mededelingGelezen}<small>%</small></div><div class="uitleg">leest mededelingen</div><div class="trend">binnen een uur</div></div>
      </div>
      <div class="staafjes" aria-label="Afgeronde taken per dag">${WEEK.perDag.map((n, i) => `<div class="staaf${i === VANDAAG ? " nu" : ""}"><span class="staaf-getal">${n}</span><span class="staaf-blok" style="height:${Math.round((n / max) * 56)}px"></span><span class="staaf-dag">${DAGEN[i]}</span></div>`).join("")}</div>
      <div class="vet" style="margin:16px 0 6px;color:var(--donker)">Meest gemeld</div>
      ${WEEK.storingen.map(([naam, n]) => `<div class="meest"><span>${naam}</span><span class="meest-balk"><span style="width:${Math.round((n / maxS) * 100)}%"></span></span><span class="klein">${n}x</span></div>`).join("")}
    </div>`;
}

function paginaKanalen() {
  const lijst = zichtbareKanalen().map((k) => {
    const berichten = S.berichten[k.id] || [];
    const laatste = berichten[berichten.length - 1];
    const ong = S.ongelezen[S.kijker]?.[k.id] || 0;
    const urg = berichten.some((b) => b.urgent);
    return `<li><a class="kanaal-rij" href="#/kanaal/${k.id}">
      <span class="kanaal-icoon">${ic(k.id)}</span>
      <span class="kanaal-tekst">
        <span class="rij" style="gap:8px"><span class="vet" style="color:var(--donker)">${k.naam}</span>${urg ? '<span class="stip" title="Urgent bericht"></span>' : ""}</span>
        <div class="voorbeeld">${laatste ? `${esc(mens(laatste.van).naam)}: ${esc(laatste.tekst ? tekstVoor(laatste) : "Foto")}` : k.uitleg}</div>
      </span>
      ${ong ? `<span class="ongelezen" aria-label="${ong} ongelezen">${ong}</span>` : ""}
    </a></li>`;
  }).join("");
  return `
  <div class="pagina-kop"><h1>Kanalen</h1><p>${isLeiding() ? "Je ziet als leiding alle afdelingen." : `Je ziet ${esc(afdNaam(ik().afd))} en Algemeen. Andere afdelingen zijn afgeschermd.`}</p></div>
  <ul class="rijen kaart">${lijst}</ul>`;
}

let kanaalTab = "berichten";
let collegaDenkt = null;
const toonOrigineel = new Set();

// Tekst zoals de kijker hem leest: in het Engels als dat zijn taal is en er een vertaling is
function tekstVoor(b) {
  if (taalVan() === "en" && b.van !== S.kijker && VERTALINGEN[b.id] && !toonOrigineel.has(b.id)) return VERTALINGEN[b.id];
  return b.tekst;
}
function tekstHtml(b) {
  const foto = S.fotos[b.id] ? `<img class="foto" src="${S.fotos[b.id]}" alt="Foto bij het bericht">` : "";
  const tekst = b.tekst ? `<div>${esc(tekstVoor(b))}</div>` : "";
  let vertaal = "";
  if (taalVan() === "en" && b.van !== S.kijker && VERTALINGEN[b.id]) {
    vertaal = toonOrigineel.has(b.id)
      ? `<button class="vertaal-link" data-actie="origineel" data-id="${b.id}">${ic("taal")} Show English translation</button>`
      : `<button class="vertaal-link" data-actie="origineel" data-id="${b.id}">${ic("taal")} Translated from Dutch · Show original</button>`;
  }
  return `${tekst}${foto}${vertaal}`;
}

function berichtHtml(b, kanaal) {
  const eigen = b.van === S.kijker;
  const taak = b.taak && S.taken.find((t) => t.id === b.taak);
  const klassen = ["bericht", eigen && !b.mededeling ? "eigen" : "", b.mededeling ? "mededeling-b" : "", b.urgent ? "urgent-b" : ""].join(" ");
  let voet = "";
  let taakLink = "";
  if (b.mededeling) {
    voet = `<span class="klein">${ic("oog").replace("<svg", '<svg style="width:15px;height:15px;vertical-align:-3px"')} Gelezen door ${gelezenAantal(b)} van ${TOTAAL_TEAM}</span>${!isLeiding() && !heeftGelezen(b) ? `<button class="mini-knop" data-actie="gelezen" data-id="${b.id}">${ic("vink")} Gelezen</button>` : ""}`;
  } else if (taak) {
    voet = `<a class="mini-knop" href="#/taken" style="text-decoration:none">${ic("taken")} Taak · ${esc(mens(taak.wie).naam)} · ${statusNaam(taak.status)}</a>`;
  } else if (!(b.suggestie && !b.suggestieWeg) && collegaDenkt !== b.id) {
    taakLink = `<button class="taak-link" data-actie="maak-taak" data-kanaal="${kanaal}" data-id="${b.id}">${ic("plus")} Taak</button>`;
  }
  let tip = "";
  if (collegaDenkt === b.id) {
    tip = `<div class="collega-tip"><span class="avatar collega">${ic("collega").replace("<svg", '<svg style="width:15px;height:15px"')}</span><span class="klein">Digitale collega denkt mee...</span></div>`;
  } else if (b.suggestie && !taak && !b.suggestieWeg) {
    const afd = b.suggestieAfd || herken(b.tekst, kanaal) || kanaal;
    tip = `<div class="collega-tip"><span class="avatar collega">${ic("collega").replace("<svg", '<svg style="width:15px;height:15px"')}</span>
      <div style="flex:1"><div><strong>Digitale collega:</strong> dit klinkt als een klus voor ${esc(afdNaam(afd))}. Zal ik er een taak van maken?</div>
      <div class="bericht-voet"><button class="mini-knop primair" data-actie="maak-taak" data-kanaal="${kanaal}" data-id="${b.id}" data-afd="${afd}">Ja, maak taak</button><button class="mini-knop" data-actie="tip-weg" data-kanaal="${kanaal}" data-id="${b.id}">Nee, dank je</button></div></div></div>`;
  }
  return `<div class="${klassen}">
    <div class="bericht-kop">${b.urgent ? '<span class="stip"></span>' : ""}<span class="naam">${esc(mens(b.van).naam)}</span><span class="klein">${b.tijd}</span>${b.urgent ? '<span class="label urgent">Urgent</span>' : ""}${b.mededeling ? '<span class="label">Mededeling</span>' : ""}${taakLink}</div>
    ${tekstHtml(b)}
    ${voet ? `<div class="bericht-voet">${voet}</div>` : ""}${tip}
  </div>`;
}

function paginaKanaal(id) {
  if (!magZien(id)) return `<div class="kaart leeg"><h2>Geen toegang</h2><p>Dit kanaal hoort bij een andere afdeling.</p><a class="knop" href="#/kanalen">Naar je kanalen</a></div>`;
  const k = kanaalInfo(id);
  if (S.ongelezen[S.kijker]) S.ongelezen[S.kijker][id] = 0;
  const kop = `<div class="chat-kop"><a class="terug" href="#/kanalen" aria-label="Terug naar kanalen">${ic("terug")}</a><span class="kanaal-icoon">${ic(id)}</span><div><h1 style="font-size:22px">${k.naam}</h1><div class="klein">${k.uitleg}</div></div></div>`;
  if (id === "algemeen") {
    const mag = isLeiding();
    return `${kop}<div class="berichten">${S.berichten[id].map((b) => berichtHtml(b, id)).join("")}</div>${schrijfBalk(id, mag)}`;
  }
  const taken = S.taken.filter((t) => t.afd === id);
  const tabs = `<div class="tabs" role="tablist"><button class="tab" role="tab" aria-selected="${kanaalTab === "berichten"}" data-actie="kanaal-tab" data-tab="berichten">Berichten</button><button class="tab" role="tab" aria-selected="${kanaalTab === "taken"}" data-actie="kanaal-tab" data-tab="taken">Taken (${openTaken(taken).length})</button></div>`;
  if (kanaalTab === "taken") {
    return `${kop}${tabs}${takenGegroepeerd(taken)}<div style="margin-top:16px"><button class="knop breed licht" data-actie="nieuwe-taak" data-afd="${id}">${ic("plus")} Nieuwe taak</button></div>`;
  }
  return `${kop}${tabs}<div class="berichten">${S.berichten[id].map((b) => berichtHtml(b, id)).join("")}</div>${schrijfBalk(id, true)}`;
}

function schrijfBalk(id, mag) {
  if (!mag) return `<div class="schrijf"><div class="schrijf-binnen alleen-lezen">Alleen de leiding plaatst berichten in Algemeen.</div></div>`;
  return `<form class="schrijf" data-form="bericht" data-kanaal="${id}"><div class="schrijf-binnen">
    <div class="schrijf-rij"><label class="camera" title="Foto toevoegen">${ic("camera")}<span class="verborgen">Foto toevoegen</span><input type="file" accept="image/*" id="foto-invoer" data-kanaal="${id}"></label><input id="bericht-tekst" type="text" autocomplete="off" placeholder="Typ een bericht" aria-label="Bericht in ${esc(afdNaam(id))}"><label class="urgent-knop" title="Urgent versturen">${ic("meldingen")}<span class="verborgen">Urgent versturen</span><input type="checkbox" id="bericht-urgent"></label><button class="verstuur" type="submit" aria-label="Versturen">${ic("verstuur")}</button></div>
    <div class="urgent-hint">Urgent: iedereen in dit kanaal krijgt een melding.</div>
  </div></form>`;
}

/* taken */
const statusNaam = (s) => ({ open: "Open", bezig: "Bezig", klaar: "Klaar" }[s]);
function taakMeta(t) {
  const delen = [];
  if (isLeiding()) delen.push(esc(mens(t.wie).naam), esc(afdNaam(t.afd)));
  else if (t.wie !== S.kijker) delen.push(esc(mens(t.wie).naam));
  delen.push(esc(t.deadline));
  return delen.join(" · ");
}
function taakKaart(t, toonStatus = false) {
  return `<li class="taak-rij ${t.status === "klaar" ? "is-klaar" : ""}">
    <button class="vink ${t.status}" data-actie="volgende-status" data-id="${t.id}" aria-label="Status wijzigen, nu ${statusNaam(t.status)}">${t.status === "klaar" ? ic("vink") : ""}</button>
    <button class="taak-open" data-actie="taak-open" data-id="${t.id}">
      <span class="taak-titel">${t.urgent && t.status !== "klaar" ? '<span class="stip"></span>' : ""}${esc(t.titel)}</span>
      <span class="taak-sub">${t.urgent && t.status !== "klaar" ? '<span class="urgent-woord">Urgent</span> · ' : ""}${toonStatus && t.status === "bezig" ? "Bezig · " : ""}${taakMeta(t)}</span>
    </button>
  </li>`;
}
function taakVensterDetail(id) {
  const t = S.taken.find((x) => x.id === id); if (!t) return;
  openVenster(`<div class="rij" style="justify-content:space-between;align-items:flex-start"><h2 style="flex:1">${esc(t.titel)}</h2><button type="button" class="terug" data-actie="sluit" aria-label="Sluiten">✕</button></div>
    <dl class="taak-detail">
      <div><dt>Wie</dt><dd>${esc(mens(t.wie).naam)}</dd></div>
      <div><dt>Afdeling</dt><dd>${esc(afdNaam(t.afd))}</dd></div>
      <div><dt>Wanneer</dt><dd>${esc(t.deadline)}</dd></div>
      ${t.urgent ? '<div><dt>Let op</dt><dd><span class="label urgent"><span class="stip"></span> Urgent</span></dd></div>' : ""}
    </dl>
    <div class="klein" style="margin-top:14px">Status</div>
    <div class="status-knoppen" role="group" aria-label="Status">${["open", "bezig", "klaar"].map((st) => `<button data-actie="zet-status" data-id="${t.id}" data-status="${st}" aria-pressed="${t.status === st}">${statusNaam(st)}</button>`).join("")}</div>
    ${magZien(t.kanaal) ? `<a class="knop licht breed" style="margin-top:14px" href="#/kanaal/${t.kanaal}" data-actie="sluit-link">${ic("kanalen")} Naar het kanaal ${esc(afdNaam(t.kanaal))}</a>` : ""}`);
}
function takenGegroepeerd(lijst) {
  if (!lijst.length) return `<div class="kaart leeg">Nog geen taken.</div>`;
  return ["open", "bezig", "klaar"].map((s) => {
    const deel = lijst.filter((t) => t.status === s).sort((a, b) => b.urgent - a.urgent);
    if (!deel.length) return "";
    return `<div class="groep-kop">${statusNaam(s)} <span class="klein">${deel.length}</span></div><ul class="rijen kaart">${deel.map((t) => taakKaart(t)).join("")}</ul>`;
  }).join("");
}
function paginaTaken(id) {
  if (isLeiding()) {
    const open = openTaken(S.taken);
    if (!id) {
      const rij = (href, icoon, naam, lijst) => {
        const o = openTaken(lijst), u = o.filter((t) => t.urgent).length;
        return `<li><a class="kanaal-rij" href="${href}"><span class="kanaal-icoon">${ic(icoon)}</span>
          <span class="kanaal-tekst"><span class="rij" style="gap:8px"><span class="vet" style="color:var(--donker)">${naam}</span>${u ? '<span class="stip" title="Urgent"></span>' : ""}</span>
          <div class="voorbeeld">${o.length ? `${o.length} open${u ? `, ${u} urgent` : ""}` : "Geen open taken"}</div></span>
          ${o.length ? `<span class="ongelezen${u ? " rood" : ""}">${o.length}</span>` : ""}</a></li>`;
      };
      return `<div class="pagina-kop"><h1>Taken</h1><p>${open.length} open, waarvan ${open.filter((t) => t.urgent).length} urgent.</p></div>
        <ul class="rijen kaart">${rij("#/taken/alle", "taken", "Alle taken", S.taken)}</ul>
        <ul class="rijen kaart" style="margin-top:12px">${AFDELINGEN.map((a) => rij(`#/taken/${a.id}`, a.id, a.naam, S.taken.filter((t) => t.afd === a.id))).join("")}</ul>
        <div style="margin-top:18px"><button class="knop breed" data-actie="nieuwe-taak" data-afd="facilitair">${ic("plus")} Nieuwe taak</button></div>`;
    }
    const alle = id === "alle";
    const lijst = alle ? S.taken : S.taken.filter((t) => t.afd === id);
    return `<div class="chat-kop"><a class="terug" href="#/taken" aria-label="Terug naar taken">${ic("terug")}</a>${alle ? "" : `<span class="kanaal-icoon">${ic(id)}</span>`}<div><h1 style="font-size:22px">${alle ? "Alle taken" : esc(afdNaam(id))}</h1><div class="klein">${openTaken(lijst).length} open · tik op het rondje om af te vinken</div></div></div>
      ${takenGegroepeerd(lijst)}
      <div style="margin-top:18px"><button class="knop breed" data-actie="nieuwe-taak" data-afd="${alle ? "facilitair" : id}">${ic("plus")} Nieuwe taak</button></div>`;
  }
  const mijn = mijnTaken();
  const afdeling = S.taken.filter((t) => t.afd === ik().afd && t.wie !== S.kijker);
  return `<div class="pagina-kop"><h1>Mijn taken</h1><p>Tik op het rondje om af te vinken.</p></div>
    ${takenGegroepeerd(mijn)}
    ${afdeling.length ? `<div class="sectie"><div class="sectie-kop"><h2>Ook in ${esc(afdNaam(ik().afd))}</h2></div><ul class="rijen kaart">${afdeling.map((t) => taakKaart(t, true)).join("")}</ul></div>` : ""}`;
}

/* rooster */
let roosterAfd = "bediening";
let roosterBlik = "week"; // eigen rooster: "week" | "maand"
let roosterDag = VANDAAG; // gekozen dag in het dagrooster van de leiding (0 tot 6)
let maandDag = DAG_VANDAAG; // gekozen dag in de maandkalender

const keuzeKnoppen = (opties, huidig, actie, label) => `<div class="keuze rooster-keuze" role="group" aria-label="${label}" style="grid-template-columns:repeat(${opties.length},1fr)">${opties.map(([w, n]) => `<button data-actie="${actie}" data-waarde="${w}" aria-pressed="${huidig === w}">${n}</button>`).join("")}</div>`;
const labelHtml = (id) => (LABELS[id] || []).map((l) => `<span class="label rooster-label">${l}</span>`).join("");

function verzoekenLeiding() {
  const open = S.verzoeken.filter((v) => v.status === "open");
  const klaar = S.verzoeken.filter((v) => v.status !== "open");
  return `<section>
    ${open.length ? `<ul class="lijst">${open.map((v) => `<li class="kaart"><div class="rij" style="justify-content:space-between;align-items:flex-start"><div><div class="vet" style="color:var(--donker)">${v.soort}: ${esc(mens(v.wie).naam)}</div><div class="klein">${esc(afdNaam(mens(v.wie).afd))} · ${DAGEN_LANG[v.dag]}</div></div><span class="label bezig">Wacht op jou</span></div><p style="margin:8px 0 12px">${esc(v.reden)}</p><div class="grid-2"><button class="knop" data-actie="verzoek" data-id="${v.id}" data-besluit="goedgekeurd">Goedkeuren</button><button class="knop licht" data-actie="verzoek" data-id="${v.id}" data-besluit="afgewezen">Afwijzen</button></div></li>`).join("")}</ul>` : `<div class="kaart leeg">Geen open verzoeken.</div>`}
    ${klaar.length ? `<div class="klein" style="margin-top:10px">${klaar.map((v) => `${esc(mens(v.wie).naam)}: ${v.soort.toLowerCase()} ${v.status}`).join(" · ")}</div>` : ""}
  </section>`;
}

/* dagrooster: per afdeling wie er werkt, op volgorde van begintijd */
function dagRooster() {
  const leeg = [];
  const blokken = AFDELINGEN.map((a) => {
    const op = Object.keys(alleMensen()).filter((id) => alleMensen()[id].afd === a.id && roosterVan(id)[roosterDag])
      .sort((x, y) => begintOm(roosterVan(x)[roosterDag]).localeCompare(begintOm(roosterVan(y)[roosterDag])));
    if (!op.length) { leeg.push(a); return ""; }
    return `<div class="kaart afd-blok">
      <div class="afd-kop"><span class="afd-icoon">${ic(a.id)}</span><span class="vet">${a.naam}</span><span class="klein" style="margin-left:auto">${op.length} op dienst</span><button class="dienst-plus" data-actie="dienst-nieuw" data-afd="${a.id}" aria-label="Dienst toevoegen bij ${a.naam}">${ic("plus")}</button></div>
      ${op.map((id) => { const x = roosterVan(id)[roosterDag]; return `<button class="afd-rij" data-actie="dienst-bewerk" data-id="${id}" data-dag="${roosterDag}"><span class="afd-tijd">${x}</span><span class="afd-naam"><span class="vet">${esc(mens(id).naam)}</span> <span class="klein">${esc(mens(id).rol)}</span></span><span class="afd-labels">${gewijzigd(id, roosterDag) ? '<span class="label rooster-label gewijzigd">Gewijzigd</span>' : ""}${labelHtml(id)}</span></button>`; }).join("")}
    </div>`;
  }).join("");
  return `<div class="chips dag-chips" role="group" aria-label="Kies dag">${DAGEN.map((d, i) => `<button class="chip" data-actie="rooster-dag" data-dag="${i}" aria-pressed="${roosterDag === i}">${d} ${MAAND.weekBegin + i}</button>`).join("")}</div>
    <div class="sectie-kop" style="margin-top:14px"><h2>${DAGEN_LANG[roosterDag]}</h2><span class="klein">${roosterDag === VANDAAG ? "Vandaag" : ""}</span></div>
    <p class="klein" style="margin:-4px 0 10px">Tik op een dienst om hem te wijzigen. BHV: bedrijfshulpverlener · Sleutel: opent of sluit af</p>
    ${blokken}
    ${leeg.length ? `<div class="kaart afd-blok"><div class="afd-kop"><span class="vet">Niemand ingeroosterd</span></div>${leeg.map((a) => `<div class="afd-rij leeg-rij"><span class="afd-icoon">${ic(a.id)}</span><span class="afd-naam">${a.naam}</span><button class="mini-knop" data-actie="dienst-nieuw" data-afd="${a.id}">${ic("plus")} Dienst</button></div>`).join("")}</div>` : ""}`;
}

function weekTabel() {
  const mensen = Object.keys(alleMensen()).filter((id) => alleMensen()[id].afd === roosterAfd);
  return `<div class="chips" role="group" aria-label="Kies afdeling">${AFDELINGEN.map((a) => `<button class="chip" data-actie="rooster-afd" data-afd="${a.id}" aria-pressed="${roosterAfd === a.id}">${a.naam}</button>`).join("")}</div>
    <div class="kaart tabel-wrap" style="margin-top:10px;padding:6px 12px"><table class="week-tabel"><thead><tr><th>Naam</th>${DAGEN.map((d, i) => `<th class="${i === VANDAAG ? "vandaag-kol" : ""}">${d}</th>`).join("")}</tr></thead><tbody>
    ${mensen.map((id) => `<tr><td>${mens(id).naam}</td>${roosterVan(id).map((d, i) => `<td class="${i === VANDAAG ? "vandaag-kol" : ""}"><button class="week-cel${gewijzigd(id, i) ? " gewijzigd" : ""}" data-actie="dienst-bewerk" data-id="${id}" data-dag="${i}" aria-label="${esc(mens(id).naam)}, ${DAGEN_LANG[i]}: ${d || "vrij"}">${d ? d.replace(" tot ", "<br>") : '<span class="klein">vrij</span>'}</button></td>`).join("")}</tr>`).join("")}
    </tbody></table></div>
    <p class="klein" style="margin:8px 2px 0">Tik op een vakje om een dienst te wijzigen of toe te voegen.</p>`;
}

/* eigen rooster: uren, week of maand */
function urenKaart() {
  let week = 0, maand = 0;
  for (let d = 1; d <= MAAND.dagen; d++) { const u = urenVan(dienstOp(S.kijker, d)); maand += u; if (d >= MAAND.weekBegin && d < MAAND.weekBegin + 7) week += u; }
  return `<div class="kaart uren-kaart"><div><div class="getal">${urenTekst(week)}</div><div class="uitleg">uur deze week</div></div><div><div class="getal">${urenTekst(maand)}</div><div class="uitleg">uur in ${MAAND.naam}</div></div></div>`;
}
const VERZOEK_VANAF = VANDAAG + 2; // een verzoek kan tot 2 dagen van tevoren
const loopt = (dag) => S.verzoeken.some((v) => v.wie === S.kijker && v.dag === dag && v.status === "open");
const looptLabel = (dag) => (loopt(dag) ? '<span class="label bezig" style="margin-left:auto">Verzoek loopt</span>' : "");
function mijnWeek() {
  return `<ul class="rijen kaart week-lijst">${roosterVan(S.kijker).map((d, i) => `<li class="dienst ${i === VANDAAG ? "nu" : ""} ${d ? "" : "vrij"}">
      <div class="dienst-dag"><span class="d">${DAGEN[i]}</span> <span class="n">${MAAND.weekBegin + i}</span></div>
      <div><div class="dienst-tijd">${d || "Vrij"}</div>${gewijzigd(S.kijker, i) ? '<div class="klein gewijzigd-tekst">gewijzigd door de leiding</div>' : ""}</div>
      ${looptLabel(i) || (i === VANDAAG ? '<span class="klein" style="margin-left:auto">Vandaag</span>' : "")}
    </li>`).join("")}</ul>`;
}
/* Vrij vragen en ruilen staat bewust onderaan en vraagt een paar stappen. */
function verzoekOnderaan(mijn) {
  if (isLeiding()) return "";
  return `${mijn.length ? `<div class="kaart mijn-verzoeken"><div class="vet">Mijn verzoeken</div>${mijn.map((v) => `<div class="rij"><span>${v.soort} · ${DAGEN[v.dag]} ${MAAND.weekBegin + v.dag} ${MAAND.naam}</span><span class="label ${v.status === "goedgekeurd" ? "klaar" : v.status === "afgewezen" ? "urgent" : "bezig"}">${v.status === "open" ? "Wacht op leiding" : v.status === "goedgekeurd" ? "Goedgekeurd" : "Afgewezen"}</span></div>`).join("")}</div>` : ""}
    <button class="niet-werken" data-actie="verzoek-start">Kun je echt niet werken?</button>`;
}
function mijnMaand() {
  const cellen = [];
  const voor = MAAND.eersteWeekdag; // dagen van juni in de eerste rij
  for (let i = 0; i < voor; i++) cellen.push(`<span class="kal-dag buiten">${30 - voor + 1 + i}</span>`);
  for (let d = 1; d <= MAAND.dagen; d++) {
    const x = dienstOp(S.kijker, d);
    const cls = ["kal-dag", x ? "werk" : "", d === DAG_VANDAAG ? "vandaag" : ""].join(" ");
    cellen.push(`<button class="${cls}" data-actie="maand-dag" data-dag="${d}" aria-pressed="${maandDag === d}" aria-label="${dagTekst(d)}${x ? `, dienst ${x}` : ", vrij"}">${d}</button>`);
  }
  let na = 1; while (cellen.length % 7) cellen.push(`<span class="kal-dag buiten">${na++}</span>`);
  const rijen = [];
  for (let r = 0; r < cellen.length / 7; r++) rijen.push(`<span class="kal-week">${MAAND.eersteWeek + r}</span>${cellen.slice(r * 7, r * 7 + 7).join("")}`);

  const x = dienstOp(S.kijker, maandDag);
  const inWeek = maandDag >= MAAND.weekBegin && maandDag < MAAND.weekBegin + 7;
  const mee = x ? Object.keys(alleMensen()).filter((id) => id !== S.kijker && alleMensen()[id].afd === ik().afd && dienstOp(id, maandDag) === x).map((id) => mens(id).naam) : [];
  return `<div class="kaart kalender">
      <div class="kal-titel">${MAAND.naam} ${MAAND.jaar}</div>
      <div class="kal-raster"><span class="kal-week kal-week-kop">wk</span>${DAGEN.map((d) => `<span class="kal-kop">${d}</span>`).join("")}${rijen.join("")}</div>
      <div class="kal-uitleg"><span class="kal-stip"></span> Je werkt <span class="kal-ring"></span> Vandaag</div>
    </div>
    <div class="kaart dag-detail">
      <div class="klein">${maandDag === DAG_VANDAAG ? "Vandaag · " : ""}${dagTekst(maandDag)}</div>
      ${x ? `<div class="dienst-tijd" style="font-size:18px;margin-top:4px">${x}</div><div class="klein">${esc(afdNaam(ik().afd))} · ${urenTekst(urenVan(x))} uur${mee.length ? ` · met ${mee.map(esc).join(", ")}` : ""}</div>` : `<div class="dienst-tijd" style="margin-top:4px;color:var(--zacht);font-weight:400">Vrij</div>`}
      ${inWeek && x && loopt(maandDag - MAAND.weekBegin) ? '<span class="label bezig" style="margin-top:8px">Verzoek loopt</span>' : ""}
    </div>`;
}
function mijnRooster() {
  const mijn = S.verzoeken.filter((v) => v.wie === S.kijker);
  const blik = roosterBlik === "maand" ? "maand" : "week";
  return `${keuzeKnoppen([["week", "Week"], ["maand", "Maand"]], blik, "rooster-blik", "Week of maand")}
    ${urenKaart()}
    ${blik === "maand" ? mijnMaand() : mijnWeek()}
    ${verzoekOnderaan(mijn)}`;
}

let leidingBlik = "dag"; // "dag" | "week" | "mijn"
function paginaRooster(id) {
  if (isLeiding()) {
    if (id === "verzoeken") {
      return `<div class="chat-kop"><a class="terug" href="#/rooster" aria-label="Terug naar het rooster">${ic("terug")}</a><div><h1 style="font-size:24px">Verzoeken</h1><div class="klein">Ruilen en vrij vragen</div></div></div>${verzoekenLeiding()}`;
    }
    const open = S.verzoeken.filter((v) => v.status === "open").length;
    const inhoud = leidingBlik === "week" ? weekTabel() : leidingBlik === "mijn" ? mijnRooster() : dagRooster();
    return `<div class="pagina-kop"><h1>Rooster</h1><p>Week 28 · 12 tot en met 18 juli</p></div>
      <a class="kaart verzoek-balk" href="#/rooster/verzoeken">${open ? `<span class="teller-vast">${open}</span><span class="vet" style="flex:1;color:var(--donker)">${open === 1 ? "verzoek wacht" : "verzoeken wachten"} op jou</span>` : `<span class="klein" style="flex:1">Geen open verzoeken</span>`}${ic("terug").replace("<svg", '<svg class="pijl"')}</a>
      ${keuzeKnoppen([["dag", "Per dag"], ["week", "Per week"], ["mijn", "Mijn rooster"]], leidingBlik, "leiding-blik", "Weergave rooster")}
      ${inhoud}`;
  }
  return `<div class="pagina-kop"><h1>Mijn rooster</h1><p>${roosterBlik === "maand" ? `${MAAND.naam} ${MAAND.jaar}` : "Week 28 · 12 tot en met 18 juli"}</p></div>${mijnRooster()}`;
}

/* team */
function paginaTeam() {
  const groepen = AFDELINGEN.map((a) => {
    const ids = Object.keys(alleMensen()).filter((id) => alleMensen()[id].afd === a.id);
    const op = ids.filter((id) => roosterVan(id)[VANDAAG]);
    return `<div class="groep-kop">${a.naam} <span class="klein">${op.length} van ${ids.length} op dienst</span></div><div class="kaart">${ids.map((id) => {
      const d = roosterVan(id)[VANDAAG];
      return `<div class="rij team-rij"><span class="avatar${d ? " op-dienst" : ""}" ${d ? 'title="Op dienst"' : ""}>${voorletter(id)}</span><div style="flex:1;min-width:0"><div class="vet" style="color:var(--donker)">${mens(id).naam} <span class="klein team-rol">${mens(id).rol}</span></div><div class="klein">${S.extraMensen[id] ? `Toegang tot ${esc(S.extraMensen[id].einde)}` : d ? `<span class="team-tijd">Op dienst ${d}</span>` : "Vrij"}</div></div>${S.extraMensen[id] ? '<span class="label bezig">Uitgenodigd</span>' : ""}${id !== S.kijker ? `<button class="mini-knop" data-actie="dm" data-id="${id}" aria-label="Bericht aan ${mens(id).naam}">${ic("kanalen")}</button>` : ""}</div>`;
    }).join("")}</div>`;
  }).join("");
  const knop = isLeiding() ? `<button class="knop breed" data-actie="uitnodigen" style="margin-bottom:6px">${ic("uitnodigen")} Nieuwe collega toevoegen</button><p class="klein" style="margin:0 0 4px;text-align:center">Seizoenskrachten krijgen een link. Na hun laatste werkdag stopt de toegang vanzelf.</p>` : "";
  return `<div class="pagina-kop"><h1>Team</h1><p>Wie werkt er vandaag. Je stuurt collega's een bericht in de app, zonder hun telefoonnummer te zien.</p></div>${knop}${groepen}`;
}

/* checklists */
function paginaChecklists(afd) {
  const eigen = ik().afd;
  if (!afd) afd = isLeiding() ? null : eigen;
  if (!afd) {
    return `<div class="pagina-kop"><h1>Checklists</h1><p>Openen en sluiten per afdeling. Je ziet direct wat er nog moet.</p></div><ul class="lijst">${Object.keys(CHECKLISTS).map((a) => {
      const s = checklistStand(a);
      return `<li><a class="kaart" href="#/checklists/${a}" style="text-decoration:none;display:block"><div class="rij"><span class="kanaal-icoon">${ic(a)}</span><div style="flex:1"><div class="rij" style="justify-content:space-between"><span class="vet" style="color:var(--donker)">${afdNaam(a)}</span><span class="klein">${s.af} van ${s.tot}</span></div><div class="voortgang"><span style="width:${s.pct}%"></span></div></div></div></a></li>`;
    }).join("")}</ul>`;
  }
  if (!isLeiding() && afd !== eigen) afd = eigen;
  const lijst = CHECKLISTS[afd];
  if (!lijst) return `<div class="pagina-kop"><h1>Checklists</h1></div><div class="kaart leeg">Voor ${esc(afdNaam(afd))} is nog geen checklist. De leiding kan er een maken.</div>`;
  const s = checklistStand(afd);
  return `${isLeiding() ? `<div class="chat-kop"><a class="terug" href="#/checklists" aria-label="Terug">${ic("terug")}</a><h1 style="font-size:24px">${afdNaam(afd)}</h1></div>` : `<div class="pagina-kop"><h1>Checklist ${esc(afdNaam(afd).toLowerCase())}</h1></div>`}
    <div class="kaart" style="margin-bottom:6px"><div class="rij" style="justify-content:space-between"><span class="vet">${s.af} van ${s.tot} gedaan</span><span class="klein">${s.pct}%</span></div><div class="voortgang"><span style="width:${s.pct}%"></span></div></div>
    ${Object.entries(lijst).map(([naam, items]) => {
      const af = S.afgevinkt[`${afd}|${naam}`] || {};
      return `<div class="groep-kop">${naam} <span class="klein">${Object.keys(af).length} van ${items.length}</span></div><div class="kaart" style="padding:4px 16px">${items.map((it, i) => `<button class="check ${af[i] ? "af" : ""}" data-actie="vink" data-afd="${afd}" data-lijst="${naam}" data-i="${i}" aria-pressed="${!!af[i]}"><span class="vink ${af[i] ? "klaar" : ""}">${af[i] ? ic("vink") : ""}</span><span style="flex:1"><span class="check-tekst">${esc(it)}</span>${af[i] ? `<br><span class="klein">${esc(af[i])}</span>` : ""}</span></button>`).join("")}</div>`;
    }).join("")}`;
}

/* meldingen */
function paginaMeldingen() {
  const lijst = S.meldingen.filter((n) => magZien(n.kanaal) && instelling(n.kanaal) !== "uit");
  return `<div class="pagina-kop"><h1>Meldingen</h1><p>Gewone berichten komen stil binnen, zodat het rustig blijft. Alleen urgente berichten en nieuwe taken geven een melding.</p></div>
    <ul class="lijst">${lijst.length ? lijst.map((n) => `<li class="kaart push"><span class="push-icoon"><img src="icons/logo.png?v=20261220b" alt=""></span><div style="flex:1;min-width:0"><div class="rij" style="justify-content:space-between"><span class="vet" style="color:var(--donker)">${esc(afdNaam(n.kanaal))}</span><span class="klein">${n.tijd}</span></div><div>${n.soort === "urgent" ? '<span class="stip" style="margin-right:6px"></span>' : ""}${esc(n.tekst)}</div></div></li>`).join("") : `<li class="kaart leeg">Geen meldingen.</li>`}</ul>
    <section class="sectie"><div class="sectie-kop"><h2>Wanneer krijg ik een melding?</h2></div><div class="kaart">${zichtbareKanalen().map((k) => `<div class="rij" style="justify-content:space-between;padding:8px 0;flex-wrap:wrap"><span class="vet">${k.naam}</span><div class="keuze" role="group" aria-label="Meldingen voor ${k.naam}" style="min-width:250px">${[["alles", "Alles"], ["urgent", "Alleen urgent"], ["uit", "Uit"]].map(([w, n]) => `<button data-actie="instelling" data-kanaal="${k.id}" data-waarde="${w}" aria-pressed="${instelling(k.id) === w}">${n}</button>`).join("")}</div></div>`).join("")}</div></section>
    <section class="sectie"><div class="sectie-kop"><h2>Berichten lezen in</h2></div><div class="kaart"><div class="keuze" role="group" aria-label="Taal" style="grid-template-columns:1fr 1fr">${TALEN.map(([w, n]) => `<button data-actie="taal" data-waarde="${w}" aria-pressed="${taalVan() === w}">${n}</button>`).join("")}</div><p class="klein" style="margin:10px 0 0">De digitale collega vertaalt berichten van collega's. Handig voor seizoenskrachten die geen Nederlands spreken.</p></div></section>
    ${extraKaarten()}`;
}
function extraKaarten() {
  return `<section class="sectie"><div class="kaart"><div class="rij" style="align-items:flex-start"><span class="kanaal-icoon">${ic("telefoon")}</span><div><h3>Installeren op je telefoon</h3><p style="margin:6px 0 0">Dit is een webapp. Je hebt geen app store nodig. Open de link, kies <strong>Zet op beginscherm</strong> en Paal 17 staat tussen je andere apps.</p>${installKnop()}</div></div></div>
    <div class="kaart"><div class="rij" style="align-items:flex-start"><span class="kanaal-icoon">${ic("schild")}</span><div><h3>Werk en privé gescheiden</h3><p style="margin:6px 0 0">Je privénummer is voor collega's niet zichtbaar. Na je laatste dienst van het seizoen verdwijn je vanzelf uit de kanalen.</p></div></div></div></section>`;
}

function paginaMeer() {
  const item = (id, naam, uitleg, icoon = id) => `<li><a class="kanaal-rij" href="#/${id}"><span class="kanaal-icoon">${ic(icoon)}</span><span class="kanaal-tekst"><span class="vet" style="color:var(--donker)">${naam}</span><div class="klein">${uitleg}</div></span></a></li>`;
  return `<div class="pagina-kop"><h1>Meer</h1></div><ul class="rijen kaart">
    ${isLeiding() ? item("week", "Weekcijfers", "Hoe de week loopt", "grafiek") : ""}
    ${item("checklists", "Checklists", "Openen en sluiten per afdeling")}
    ${item("team", "Team", "Wie werkt er vandaag")}
    ${item("meldingen", "Meldingen en instellingen", "Wanneer je een melding krijgt")}
  </ul>
  <section class="sectie"><div class="sectie-kop"><h2>Stijl van de app</h2></div><div class="kaart">${stijlKeuze()}<p class="klein" style="margin:10px 0 0">Standaard is de rustige stijl van de meeste teamapps. Paal 17 gebruikt de kleuren en letters van jullie eigen huisstijl.</p></div></section>
  <section class="sectie"><button class="knop breed" data-actie="tour-start">${ic("rondleiding")} Start de rondleiding</button></section>
  <section class="sectie"><div class="kaart"><h3>Over deze demo</h3><p style="margin:6px 0 12px">Alle namen en gegevens zijn verzonnen. Wat je hier doet, blijft alleen op dit apparaat.</p><button class="knop licht breed" data-actie="opnieuw">${ic("opnieuw")} Demo opnieuw beginnen</button></div></section>
  <p class="klein" style="text-align:center;margin-top:24px">Paal 17 Team · een voorbeeld van AutomatischWerk<br>Versie 23 december, compact</p>`;
}

/* ---------------- stijl van de app ---------------- */
const STIJLEN = [["standaard", "Standaard"], ["paal17", "Paal 17"]];
const huidigeStijl = () => document.documentElement.dataset.stijl || "standaard";
function stijlKeuze() {
  return `<div class="keuze" role="group" aria-label="Stijl van de app" style="grid-template-columns:1fr 1fr">${STIJLEN.map(([w, n]) => `<button data-actie="stijl" data-waarde="${w}" aria-pressed="${huidigeStijl() === w}">${n}</button>`).join("")}</div>`;
}
function zetStijl(w) {
  document.documentElement.dataset.stijl = w;
  try { localStorage.setItem("paal17-stijl", w); } catch {}
  const kleur = w === "paal17" ? "#FFF8F0" : "#FFFFFF";
  document.querySelector('meta[name="theme-color"]').setAttribute("content", kleur);
  tekenStijlZij();
}
function tekenStijlZij() {
  const plek = document.getElementById("zij-stijl");
  if (plek) plek.innerHTML = `<span class="klein">Stijl van de app</span>${stijlKeuze()}`;
}

/* ---------------- rondleiding ---------------- */
const TOUR = [
  ["sanne", "#/vandaag", "Overzicht voor de leiding", "Sanne ziet direct wat er speelt: wat urgent is, open taken en per afdeling wie er werkt. De weekcijfers staan een tik verder."],
  ["sanne", "#/kanalen", "Kanalen in plaats van WhatsApp-groepen", "Elke afdeling heeft een eigen kanaal. Werk en privé lopen niet meer door elkaar."],
  ["sanne", "#/kanaal/facilitair", "Van bericht naar taak", "Met één tik wordt een bericht een taak, met wie het doet en wanneer. De digitale collega stelt het zelf voor."],
  ["lisa", "#/kanalen", "Alleen je eigen afdeling", "Lisa van de bediening ziet alleen Bediening en Algemeen. Geen ruis van andere afdelingen."],
  ["marta", "#/kanaal/bediening", "Iedereen leest in zijn eigen taal", "Marta spreekt geen Nederlands. De digitale collega vertaalt de berichten voor haar naar het Engels."],
  ["lisa", "#/rooster", "Het rooster op zak", "Lisa ziet haar diensten per week of per maand, met haar uren. Vrij vragen of ruilen kan ook, maar bewust niet met één tik: eerst zelf een collega zoeken en uitleggen waarom."],
  ["sanne", "#/rooster", "Het rooster per dag", "Per afdeling wie er werkt en hoe laat. Tik op een dienst om hem te wijzigen, of voeg met het plusje een dienst toe."],
  ["sanne", "#/rooster/verzoeken", "Goedkeuren met één tik", "De leiding ziet alle verzoeken op één plek en keurt ze direct goed of af."],
  ["tom", "#/checklists", "Openen en sluiten", "Elke afdeling werkt een vaste checklist af. Bij elk vinkje staat wie en hoe laat."],
  ["sanne", "#/team", "Seizoenskrachten in een paar tellen", "Nieuwe collega's krijgen een link. Na hun laatste werkdag stopt de toegang vanzelf."],
  ["lisa", "#/meldingen", "Rustig voor iedereen", "Alleen urgente berichten en nieuwe taken geven een melding. Privénummers blijven privé."],
];
let tour = null;
function tourBalk() {
  if (tour === null) return "";
  const [, , titel, tekst] = TOUR[tour];
  const laatste = tour === TOUR.length - 1;
  return `<div class="tour" role="region" aria-label="Rondleiding">
    <div class="tour-kop"><span class="klein">Rondleiding ${tour + 1} van ${TOUR.length}</span><button class="tour-stop" data-actie="tour-stop" aria-label="Rondleiding stoppen">Stoppen</button></div>
    <div class="tour-titel">${titel}</div><p>${tekst}</p>
    <div class="tour-voortgang"><span style="width:${Math.round(((tour + 1) / TOUR.length) * 100)}%"></span></div>
    <div class="tour-knoppen"><button class="knop klein licht" data-actie="tour-vorige" ${tour === 0 ? "disabled" : ""}>Vorige</button><button class="knop klein" data-actie="${laatste ? "tour-stop" : "tour-volgende"}">${laatste ? "Klaar" : "Volgende"}</button></div>
  </div>`;
}
function gaNaarStap(i) {
  tour = i;
  const [kijker, hash] = TOUR[i];
  S.kijker = kijker; kanaalTab = "berichten"; roosterBlik = "week"; leidingBlik = "dag"; roosterDag = VANDAAG; maandDag = DAG_VANDAAG; tekenKijker();
  if (location.hash === hash) teken(); else location.hash = hash;
  window.scrollTo(0, 0);
}

/* ---------------- app installeren ---------------- */
let installVraag = null;
window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installVraag = e; if (route().pagina === "meldingen") teken(); });
const isGeinstalleerd = () => window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
function installKnop() {
  if (isGeinstalleerd()) return `<p class="klein" style="margin:10px 0 0">${ic("vink").replace("<svg", '<svg style="width:14px;height:14px;vertical-align:-2px"')} De app staat op je beginscherm.</p>`;
  if (installVraag) return `<button class="knop klein" style="margin-top:12px" data-actie="installeer">Installeer de app</button>`;
  return `<p class="klein" style="margin:10px 0 0">iPhone: tik op Delen en dan Zet op beginscherm. Android: menu en dan App installeren.</p>`;
}
if ("serviceWorker" in navigator) {
  // Komt er een nieuwe versie binnen terwijl de app open staat, dan één keer verversen
  const hadVersie = !!navigator.serviceWorker.controller;
  let ververst = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (hadVersie && !ververst) { ververst = true; location.reload(); } });
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").then((r) => r.update()).catch(() => {}));
}

/* ---------------- foto verkleinen ---------------- */
function verklein(bestand) {
  return new Promise((ok, fout) => {
    const lezer = new FileReader();
    lezer.onerror = fout;
    lezer.onload = () => {
      const img = new Image();
      img.onerror = fout;
      img.onload = () => {
        const schaal = Math.min(1, 900 / Math.max(img.width, img.height));
        const c = document.createElement("canvas");
        c.width = Math.round(img.width * schaal); c.height = Math.round(img.height * schaal);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        ok(c.toDataURL("image/jpeg", 0.72));
      };
      img.src = lezer.result;
    };
    lezer.readAsDataURL(bestand);
  });
}

/* ---------------- vensters ---------------- */
function openVenster(html) {
  const v = document.getElementById("venster");
  v.innerHTML = `<div class="venster-blok" role="dialog" aria-modal="true">${html}</div>`;
  v.hidden = false;
  const eerste = v.querySelector("input, select, textarea, button");
  if (eerste) eerste.focus();
}
function sluitVenster() { const v = document.getElementById("venster"); v.hidden = true; v.innerHTML = ""; }

function mensenOpties(afd, gekozen) {
  return Object.keys(alleMensen()).filter((id) => alleMensen()[id].afd === afd).map((id) => `<option value="${id}" ${id === gekozen ? "selected" : ""}>${mens(id).naam}</option>`).join("");
}
function taakVenster({ titel = "", afd = "facilitair", kanaal = "", bericht = "", urgent = false }) {
  const eersteMens = Object.keys(alleMensen()).find((id) => alleMensen()[id].afd === afd);
  openVenster(`<form data-form="taak" data-kanaal="${kanaal}" data-bericht="${bericht}">
    <div class="rij" style="justify-content:space-between"><h2>Maak taak</h2><button type="button" class="terug" data-actie="sluit" aria-label="Sluiten">✕</button></div>
    <p class="klein" style="margin:4px 0 0">Zet dit om in een taak met iemand die het doet en een deadline.</p>
    <div class="veld"><label for="t-titel">Wat moet er gebeuren?</label><input id="t-titel" name="titel" required value="${esc(titel)}"></div>
    <div class="grid-2">
      <div class="veld"><label for="t-afd">Afdeling</label><select id="t-afd" name="afd">${AFDELINGEN.map((a) => `<option value="${a.id}" ${a.id === afd ? "selected" : ""}>${a.naam}</option>`).join("")}</select></div>
      <div class="veld"><label for="t-wie">Wie doet het</label><select id="t-wie" name="wie">${mensenOpties(afd, eersteMens)}</select></div>
    </div>
    <div class="veld"><label for="t-deadline">Wanneer klaar</label><select id="t-deadline" name="deadline"><option>Vandaag</option><option>Morgen</option><option>Vrijdag</option><option>Deze week</option></select></div>
    <label class="schakel"><span><strong>Urgent</strong><br><span class="klein">Geeft direct een melding</span></span><input type="checkbox" name="urgent" ${urgent ? "checked" : ""}></label>
    <div class="venster-knoppen"><button type="button" class="knop licht" data-actie="sluit">Annuleren</button><button class="knop" type="submit">Opslaan</button></div>
  </form>`);
}
const vensterKop = (titel) => `<div class="rij" style="justify-content:space-between"><h2>${titel}</h2><button type="button" class="terug" data-actie="sluit" aria-label="Sluiten">✕</button></div>`;
/* stap 1: welke dienst, en ruilen of vrij */
function verzoekStart() {
  const kan = roosterVan(S.kijker).map((d, i) => [d, i]).filter(([d, i]) => d && i >= VERZOEK_VANAF && !loopt(i));
  if (!kan.length) {
    openVenster(`${vensterKop("Kun je niet werken?")}
      <p>Voor je diensten van deze week kan dit niet meer in de app. Bel de leiding.</p>
      <div class="venster-knoppen" style="grid-template-columns:1fr"><button class="knop licht" data-actie="sluit">Sluiten</button></div>`);
    return;
  }
  openVenster(`<form data-form="verzoek-keuze">${vensterKop("Kun je niet werken?")}
    <p class="venster-uitleg">Je team rekent op je. Zoek daarom eerst zelf een collega om mee te ruilen.</p>
    <div class="veld"><label for="v-dag">Welke dienst</label><select id="v-dag" name="dag">${kan.map(([d, i]) => `<option value="${i}">${DAGEN_LANG[i]}, ${d}</option>`).join("")}</select></div>
    <div class="veld"><label for="v-soort">Wat wil je</label><select id="v-soort" name="soort"><option>Dienst ruilen</option><option>Vrij vragen</option></select></div>
    <p class="klein" style="margin:12px 0 0">Kan tot 2 dagen van tevoren. Ben je ziek of is het korter dag? Bel de leiding.</p>
    <div class="venster-knoppen"><button type="button" class="knop licht" data-actie="sluit">Annuleren</button><button class="knop" type="submit">Verder</button></div>
  </form>`);
}
/* stap 2: afspraak of reden, daarna pas versturen */
const REDEN_MIN = 15;
function verzoekVenster(soort, dag) {
  const dienst = roosterVan(S.kijker)[dag];
  const ruil = soort === "Dienst ruilen";
  const collegas = Object.keys(alleMensen()).filter((id) => alleMensen()[id].afd === ik().afd && id !== S.kijker && roosterVan(id)[dag] !== dienst);
  openVenster(`<form data-form="verzoek" data-soort="${soort}" data-dag="${dag}">${vensterKop(soort)}
    <p class="klein" style="margin:4px 0 0">${DAGEN_LANG[dag]} · ${dienst}</p>
    ${ruil ? `<div class="veld"><label for="v-met">Met wie</label><select id="v-met" name="met"><option value="">Kies een collega</option>${collegas.map((id) => `<option value="${id}">${esc(mens(id).naam)}${roosterVan(id)[dag] ? ` (werkt ${roosterVan(id)[dag]})` : " (is vrij)"}</option>`).join("")}</select></div>` : ""}
    <div class="veld"><label for="v-reden">Waarom</label><textarea id="v-reden" name="reden" maxlength="300" placeholder="Leg kort uit waarom je niet kunt"></textarea></div>
    <label class="schakel"><span>${ruil ? "Mijn collega weet het en vindt het goed" : "Ik heb gevraagd of iemand kon ruilen, dat lukte niet"}</span><input type="checkbox" name="zeker"></label>
    <p class="klein" style="margin:12px 0 0">Je dienst blijft staan tot de leiding akkoord geeft.</p>
    <div class="venster-knoppen"><button type="button" class="knop licht" data-actie="verzoek-start">Terug</button><button class="knop" type="submit" disabled>Versturen</button></div>
    <p class="klein verzoek-mist" role="status"></p>
  </form>`);
  verzoekCheck(document.querySelector('form[data-form="verzoek"]'));
}
function verzoekMist(f) {
  const fd = new FormData(f);
  if (f.dataset.soort === "Dienst ruilen" && !fd.get("met")) return "Kies eerst een collega.";
  if ((fd.get("reden") || "").trim().length < REDEN_MIN) return "Schrijf in een korte zin waarom.";
  if (!fd.get("zeker")) return "Zet het vinkje aan als het klopt.";
  return "";
}
function verzoekCheck(f) {
  const mist = verzoekMist(f);
  f.querySelector('[type="submit"]').disabled = !!mist;
  f.querySelector(".verzoek-mist").textContent = mist;
}
document.addEventListener("input", (e) => { const f = e.target.closest && e.target.closest('form[data-form="verzoek"]'); if (f) verzoekCheck(f); });

const TIJDEN = Array.from({ length: 36 }, (_, i) => `${String(6 + Math.floor(i / 2)).padStart(2, "0")}:${i % 2 ? "30" : "00"}`);
const EIND_TIJDEN = [...TIJDEN.slice(2), "00:00"];
function dienstVenster({ id = null, dag, afd = null }) {
  const x = id ? roosterVan(id)[dag] : null;
  const [van, tot] = x ? x.split(" tot ") : ["10:00", "18:00"];
  const kandidaten = afd ? Object.keys(alleMensen()).filter((p) => alleMensen()[p].afd === afd) : [];
  const vrij = kandidaten.filter((p) => !roosterVan(p)[dag]);
  const keuzes = vrij.length ? vrij : kandidaten;
  openVenster(`<form data-form="dienst" data-dag="${dag}" ${id ? `data-id="${id}"` : ""}>
    <div class="rij" style="justify-content:space-between"><h2>${id ? (x ? "Dienst wijzigen" : "Dienst toevoegen") : `Dienst toevoegen`}</h2><button type="button" class="terug" data-actie="sluit" aria-label="Sluiten">✕</button></div>
    <p class="klein" style="margin:4px 0 0">${DAGEN_LANG[dag]}${id ? ` · ${esc(mens(id).naam)}, ${esc(afdNaam(mens(id).afd))}` : ` · ${esc(afdNaam(afd))}`}</p>
    ${id ? "" : `<div class="veld"><label for="d-wie">Wie</label><select id="d-wie" name="wie">${keuzes.map((p) => `<option value="${p}">${esc(mens(p).naam)}${roosterVan(p)[dag] ? ` (werkt al ${roosterVan(p)[dag]})` : ""}</option>`).join("")}</select></div>`}
    <div class="grid-2">
      <div class="veld"><label for="d-van">Begin</label><select id="d-van" name="van">${TIJDEN.map((t) => `<option ${t === van ? "selected" : ""}>${t}</option>`).join("")}</select></div>
      <div class="veld"><label for="d-tot">Einde</label><select id="d-tot" name="tot">${EIND_TIJDEN.map((t) => `<option ${t === tot ? "selected" : ""}>${t}</option>`).join("")}</select></div>
    </div>
    <p class="klein" style="margin:10px 0 0">${id ? esc(mens(id).naam) : "Je collega"} krijgt een melding van de wijziging.</p>
    <div class="venster-knoppen">${x ? `<button type="button" class="knop licht weg-knop" data-actie="dienst-weg" data-id="${id}" data-dag="${dag}">Weghalen</button>` : `<button type="button" class="knop licht" data-actie="sluit">Annuleren</button>`}<button class="knop" type="submit">Opslaan</button></div>
  </form>`);
}
function roosterMelding(id, dag, tekst) {
  S.meldingen.unshift({ id: nieuwId("n"), kanaal: mens(id).afd, tekst: `Rooster ${mens(id).naam}, ${DAGEN_LANG[dag].toLowerCase()}: ${tekst}`, tijd: nu(), soort: "rooster" });
}

function uitnodigVenster() {
  openVenster(`<form data-form="uitnodigen">
    <div class="rij" style="justify-content:space-between"><h2>Nieuwe collega</h2><button type="button" class="terug" data-actie="sluit" aria-label="Sluiten">✕</button></div>
    <p class="klein" style="margin:4px 0 0">Je collega krijgt een link en kiest zelf een wachtwoord. Een telefoonnummer is niet nodig.</p>
    <div class="veld"><label for="u-naam">Voornaam</label><input id="u-naam" name="naam" required autocomplete="off" placeholder="Bijvoorbeeld Jasper"></div>
    <div class="veld"><label for="u-afd">Afdeling</label><select id="u-afd" name="afd">${AFDELINGEN.filter((a) => a.id !== "management").map((a) => `<option value="${a.id}">${a.naam}</option>`).join("")}</select></div>
    <div class="veld"><label for="u-einde">Laatste werkdag</label><select id="u-einde" name="einde"><option>31 augustus</option><option selected>30 september</option><option>31 oktober</option><option>Geen einddatum</option></select></div>
    <div class="venster-knoppen"><button type="button" class="knop licht" data-actie="sluit">Annuleren</button><button class="knop" type="submit">Uitnodigen</button></div>
  </form>`);
}
function uitnodigKlaar(naam, afd, einde, code) {
  openVenster(`<div class="rij" style="justify-content:space-between"><h2>Uitnodiging klaar</h2><button type="button" class="terug" data-actie="sluit" aria-label="Sluiten">✕</button></div>
    <p style="margin:8px 0 0">${esc(naam)} komt in <strong>${esc(afdNaam(afd))}</strong> en ziet alleen dat kanaal en Algemeen.</p>
    <div class="uitnodig-code"><span class="klein">Persoonlijke code</span><span class="code">${code}</span></div>
    <p class="klein" style="margin:0">${einde === "Geen einddatum" ? "Toegang blijft tot je hem zelf stopt." : `Toegang stopt vanzelf na ${esc(einde)}.`} In de echte app stuur je hier een link mee.</p>
    <div class="venster-knoppen"><button class="knop licht" data-actie="deel" data-naam="${esc(naam)}" data-code="${code}">Delen</button><button class="knop" data-actie="sluit">Klaar</button></div>`);
}

/* ---------------- router ---------------- */
function route() {
  const delen = (location.hash.replace(/^#\/?/, "") || "vandaag").split("/");
  return { pagina: delen[0], id: delen[1] };
}
let vorigePagina = "";
function teken() {
  const { pagina, id } = route();
  const inhoud = document.getElementById("inhoud");
  const paginas = {
    vandaag: paginaVandaag, kanalen: paginaKanalen, kanaal: () => paginaKanaal(id), taken: () => paginaTaken(id),
    rooster: () => paginaRooster(id), week: paginaWeek, team: paginaTeam, checklists: () => paginaChecklists(id), meldingen: paginaMeldingen, meer: paginaMeer,
  };
  inhoud.innerHTML = tourBalk() + (paginas[pagina] || paginaVandaag)();
  tekenNav(pagina);
  document.title = `${{ vandaag: "Vandaag", kanalen: "Kanalen", kanaal: kanaalInfo(id)?.naam || "Kanaal", taken: "Taken", rooster: "Rooster", week: "Deze week", team: "Team", checklists: "Checklists", meldingen: "Meldingen", meer: "Meer" }[pagina] || "Vandaag"} · Paal 17 Team`;
  const sleutel = pagina + (id || "");
  if (sleutel !== vorigePagina) {
    if (pagina === "kanaal" && kanaalTab === "berichten") window.scrollTo(0, document.body.scrollHeight);
    else window.scrollTo(0, 0);
  }
  vorigePagina = sleutel;
  bewaar();
}

function tekenKijker() {
  const sel = document.getElementById("kijker");
  sel.innerHTML = KIJKERS.map((k) => `<option value="${k}" ${k === S.kijker ? "selected" : ""}>${mens(k).naam} · ${mens(k).afd === "management" ? "Leiding" : afdNaam(mens(k).afd)}</option>`).join("");
}

/* ---------------- acties ---------------- */
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-actie]");
  if (!el) { if (e.target.id === "venster") sluitVenster(); return; }
  const d = el.dataset;
  const zoekBericht = (kanaal, id) => (S.berichten[kanaal] || []).find((b) => b.id === id);
  switch (d.actie) {
    case "sluit": sluitVenster(); return;
    case "sluit-link": sluitVenster(); return; // de link zelf navigeert
    case "taak-open": taakVensterDetail(d.id); return;
    case "kanaal-tab": kanaalTab = d.tab; teken(); return;
    case "rooster-afd": roosterAfd = d.afd; teken(); return;
    case "rooster-blik": roosterBlik = d.waarde; teken(); return;
    case "leiding-blik": leidingBlik = d.waarde; teken(); return;
    case "rooster-dag": roosterDag = Number(d.dag); teken(); return;
    case "maand-dag": maandDag = Number(d.dag); teken(); return;
    case "zet-status": case "volgende-status": {
      const t = S.taken.find((x) => x.id === d.id);
      const volg = { open: "bezig", bezig: "klaar", klaar: "open" };
      t.status = d.actie === "zet-status" ? d.status : volg[t.status];
      if (t.status === "klaar") toast(`Klaar: ${t.titel}`);
      if (d.actie === "zet-status") sluitVenster();
      teken(); return;
    }
    case "maak-taak": {
      const b = zoekBericht(d.kanaal, d.id);
      const afd = d.afd || herken(b.tekst, d.kanaal) || (d.kanaal === "algemeen" ? "management" : d.kanaal);
      const titel = b.tekst.split(/[.!?]/)[0].slice(0, 70);
      taakVenster({ titel, afd, kanaal: d.kanaal, bericht: b.id, urgent: !!b.urgent });
      return;
    }
    case "nieuwe-taak": taakVenster({ afd: d.afd }); return;
    case "tip-weg": { const b = zoekBericht(d.kanaal, d.id); b.suggestieWeg = true; teken(); return; }
    case "gelezen": {
      (S.gelezenDoor[d.id] = S.gelezenDoor[d.id] || []).push(S.kijker);
      toast("Bedankt, de leiding ziet dat je het gelezen hebt");
      teken(); return;
    }
    case "herinner": toast("Herinnering gestuurd naar wie het nog niet las"); return;
    case "verzoek": {
      const v = S.verzoeken.find((x) => x.id === d.id); v.status = d.besluit;
      let aangepast = false;
      if (d.besluit === "goedgekeurd" && v.soort === "Vrij vragen" && roosterVan(v.wie)[v.dag]) { zetDienst(v.wie, v.dag, ""); aangepast = true; }
      if (d.besluit === "goedgekeurd" && v.soort === "Dienst ruilen" && v.met) {
        const a = roosterVan(v.wie)[v.dag], b = roosterVan(v.met)[v.dag];
        zetDienst(v.wie, v.dag, b); zetDienst(v.met, v.dag, a); aangepast = true;
      }
      toast(`${mens(v.wie).naam} krijgt bericht: ${d.besluit}${aangepast ? ". Het rooster is aangepast" : ""}`); teken(); return;
    }
    case "verzoek-start": verzoekStart(); return;
    case "dienst-bewerk": if (isLeiding()) dienstVenster({ id: d.id, dag: Number(d.dag) }); return;
    case "dienst-nieuw": dienstVenster({ dag: roosterDag, afd: d.afd }); return;
    case "dienst-weg": {
      const dag = Number(d.dag);
      zetDienst(d.id, dag, ""); roosterMelding(d.id, dag, "dienst vervalt");
      sluitVenster(); toast(`Dienst weggehaald. ${mens(d.id).naam} krijgt een melding`); teken(); return;
    }
    case "vink": {
      const sleutel = `${d.afd}|${d.lijst}`;
      const lijst = (S.afgevinkt[sleutel] = S.afgevinkt[sleutel] || {});
      if (lijst[d.i]) delete lijst[d.i]; else lijst[d.i] = `${ik().naam} ${nu()}`;
      const s = checklistStand(d.afd);
      if (s.af === s.tot) toast(`Checklist ${afdNaam(d.afd)} helemaal af`);
      teken(); return;
    }
    case "instelling": (S.instellingen[S.kijker] = S.instellingen[S.kijker] || {})[d.kanaal] = d.waarde; teken(); return;
    case "dm": toast(`Bericht aan ${mens(d.id).naam} gaat via de app, niet via je eigen nummer`); return;
    case "stijl": zetStijl(d.waarde); teken(); toast(d.waarde === "paal17" ? "Stijl Paal 17" : "Stijl Standaard"); return;
    case "origineel": if (toonOrigineel.has(d.id)) toonOrigineel.delete(d.id); else toonOrigineel.add(d.id); teken(); return;
    case "taal": S.taal[S.kijker] = d.waarde; tekenKijker(); teken(); toast(d.waarde === "en" ? "Berichten worden vertaald naar het Engels" : "Berichten in het Nederlands"); return;
    case "uitnodigen": uitnodigVenster(); return;
    case "deel": {
      const tekst = `Welkom bij Paal 17, ${d.naam}! Open de teamapp en gebruik code ${d.code}.`;
      if (navigator.share) navigator.share({ title: "Paal 17 Team", text: tekst }).catch(() => {});
      else if (navigator.clipboard) navigator.clipboard.writeText(tekst).then(() => toast("Uitnodiging gekopieerd"), () => toast("Kopiëren lukte niet"));
      return;
    }
    case "installeer": if (installVraag) { installVraag.prompt(); installVraag.userChoice.finally(() => { installVraag = null; teken(); }); } return;
    case "tour-start": gaNaarStap(0); return;
    case "tour-volgende": gaNaarStap(Math.min(tour + 1, TOUR.length - 1)); return;
    case "tour-vorige": gaNaarStap(Math.max(tour - 1, 0)); return;
    case "tour-stop": tour = null; S.kijker = "sanne"; tekenKijker(); if (location.hash === "#/vandaag") teken(); else location.hash = "#/vandaag"; toast("Rondleiding klaar. Klik zelf rond of kies een ander bij Bekijk als."); return;
    case "opnieuw": {
      if (!confirm("Alles terugzetten naar het begin van de demo?")) return;
      S = beginToestand(); tour = null; bewaar(); tekenKijker(); location.hash = "#/vandaag"; teken(); toast("Demo staat weer aan het begin"); return;
    }
  }
});

document.addEventListener("change", async (e) => {
  if (e.target.id === "foto-invoer" && e.target.files && e.target.files[0]) {
    const kanaal = e.target.dataset.kanaal;
    try {
      const data = await verklein(e.target.files[0]);
      const invoer = document.getElementById("bericht-tekst");
      const tekst = invoer ? invoer.value.trim() : "";
      const b = { id: nieuwId("b"), van: S.kijker, tekst, tijd: `wo ${nu()}`, urgent: false };
      S.fotos[b.id] = data;
      S.berichten[kanaal].push(b);
      const afd = tekst ? herken(tekst, kanaal) : null;
      if (afd) { b.suggestie = true; b.suggestieAfd = afd; }
      teken(); window.scrollTo(0, document.body.scrollHeight);
      toast("Foto verstuurd");
    } catch { toast("Deze foto kon niet worden geladen"); }
    return;
  }
  if (e.target.id === "kijker") {
    S.kijker = e.target.value; kanaalTab = "berichten";
    const { pagina, id } = route();
    if (pagina === "kanaal" && !magZien(id)) location.hash = "#/kanalen";
    teken(); toast(`Je kijkt nu als ${ik().naam}`);
  }
  if (e.target.id === "t-afd") {
    const wie = document.getElementById("t-wie");
    wie.innerHTML = mensenOpties(e.target.value, Object.keys(alleMensen()).find((id) => alleMensen()[id].afd === e.target.value));
  }
});

document.addEventListener("submit", (e) => {
  const f = e.target.closest("[data-form]");
  if (!f) return;
  e.preventDefault();
  if (f.dataset.form === "bericht") {
    const invoer = document.getElementById("bericht-tekst");
    const tekst = invoer.value.trim();
    if (!tekst) return;
    const kanaal = f.dataset.kanaal;
    const urgent = document.getElementById("bericht-urgent").checked;
    const b = { id: nieuwId("b"), van: S.kijker, tekst, tijd: `wo ${nu()}`, urgent, mededeling: kanaal === "algemeen" };
    if (kanaal === "algemeen") b.gelezen = 0;
    S.berichten[kanaal].push(b);
    if (urgent) S.meldingen.unshift({ id: nieuwId("n"), kanaal, tekst, tijd: nu(), soort: "urgent" });
    KIJKERS.filter((k) => k !== S.kijker).forEach((k) => { if (S.ongelezen[k]) S.ongelezen[k][kanaal] = (S.ongelezen[k][kanaal] || 0) + 1; });
    const afd = kanaal !== "algemeen" ? herken(tekst, kanaal) : null;
    if (afd) { collegaDenkt = b.id; setTimeout(() => { collegaDenkt = null; b.suggestie = true; b.suggestieAfd = afd; teken(); window.scrollTo(0, document.body.scrollHeight); }, 1100); }
    if (urgent) toast("Verstuurd met melding aan de afdeling");
    teken();
    const nieuw = document.getElementById("bericht-tekst"); if (nieuw) nieuw.focus();
    window.scrollTo(0, document.body.scrollHeight);
    return;
  }
  if (f.dataset.form === "taak") {
    const fd = new FormData(f);
    const t = { id: nieuwId("t"), titel: fd.get("titel").trim(), afd: fd.get("afd"), wie: fd.get("wie"), deadline: fd.get("deadline"), status: "open", urgent: fd.get("urgent") === "on", kanaal: f.dataset.kanaal || fd.get("afd") };
    S.taken.unshift(t);
    if (f.dataset.bericht) { const b = (S.berichten[f.dataset.kanaal] || []).find((x) => x.id === f.dataset.bericht); if (b) b.taak = t.id; }
    S.meldingen.unshift({ id: nieuwId("n"), kanaal: t.afd, tekst: `Nieuwe taak: ${t.titel}`, tijd: nu(), soort: "taak" });
    sluitVenster();
    toast(`Taak gemaakt voor ${afdNaam(t.afd)}. ${mens(t.wie).naam} krijgt een melding`);
    teken(); return;
  }
  if (f.dataset.form === "uitnodigen") {
    const fd = new FormData(f);
    const naam = fd.get("naam").trim(); if (!naam) return;
    const id = nieuwId("x");
    const code = Math.random().toString(36).slice(2, 6).toUpperCase();
    S.extraMensen[id] = { naam, afd: fd.get("afd"), rol: "Nieuw dit seizoen", einde: fd.get("einde"), rooster: [null, null, null, null, null, null, null] };
    uitnodigKlaar(naam, fd.get("afd"), fd.get("einde"), code);
    teken(); return;
  }
  if (f.dataset.form === "dienst") {
    const fd = new FormData(f);
    const id = f.dataset.id || fd.get("wie");
    const dag = Number(f.dataset.dag);
    if (fd.get("van") === fd.get("tot")) { toast("Begin en einde zijn gelijk"); return; }
    const tijd = `${fd.get("van")} tot ${fd.get("tot")}`;
    const was = roosterVan(id)[dag];
    zetDienst(id, dag, tijd); roosterMelding(id, dag, was ? `${was} wordt ${tijd}` : `nieuwe dienst ${tijd}`);
    sluitVenster(); toast(`Opgeslagen. ${mens(id).naam} krijgt een melding`); teken(); return;
  }
  if (f.dataset.form === "verzoek-keuze") {
    const fd = new FormData(f);
    verzoekVenster(fd.get("soort"), Number(fd.get("dag"))); return;
  }
  if (f.dataset.form === "verzoek") {
    if (verzoekMist(f)) { verzoekCheck(f); return; }
    const fd = new FormData(f);
    const met = fd.get("met");
    const reden = fd.get("reden").trim();
    S.verzoeken.push({ id: nieuwId("v"), soort: f.dataset.soort, wie: S.kijker, dag: Number(f.dataset.dag), ...(met ? { met } : {}), reden: met && !reden.includes(mens(met).naam) ? `${reden} (ruilen met ${mens(met).naam})` : reden, status: "open" });
    sluitVenster(); toast("Verzoek verstuurd naar de leiding"); teken(); return;
  }
});

document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !document.getElementById("venster").hidden) sluitVenster(); });
window.addEventListener("hashchange", () => { kanaalTab = "berichten"; teken(); });

zetStijl(huidigeStijl());
tekenKijker();
teken();
