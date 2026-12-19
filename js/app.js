import {
  AFDELINGEN, ALGEMEEN, MENSEN, KIJKERS, DAGEN, DAGEN_LANG, VANDAAG, ROOSTER,
  BERICHTEN, TAKEN, VERZOEKEN, CHECKLISTS, STANDAARD_AF, MELDINGEN, HERKENNING,
  VERTALINGEN, WEEK, TALEN,
} from "./data.js?v=20261219b";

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
  woningen: "M3 10.5 12 3l9 7.5V21H3zM9 21v-6h6v6",
  strandhuisjes: "M12 3a9 9 0 0 1 9 9H3a9 9 0 0 1 9-9zM12 12v7a2 2 0 0 0 4 0",
};
const ic = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[n] || P.kanalen}"/></svg>`;

/* ---------------- toestand ---------------- */
const SLEUTEL = "paal17-team-demo-v1";
const kopie = (x) => JSON.parse(JSON.stringify(x));
const STANDAARD_ONGELEZEN = { algemeen: 1, management: 2, bediening: 2, keuken: 1, "bev-keuken": 1, "bev-algemeen": 1, facilitair: 2, woningen: 1, strandhuisjes: 1 };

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
const roosterVan = (id) => ROOSTER[id] || (S.extraMensen[id] && S.extraMensen[id].rooster) || [null, null, null, null, null, null, null];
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
  const actief = (id) => id === pagina || (id === "meer" && ["team", "checklists", "meldingen", "meer"].includes(pagina)) || (id === "kanalen" && pagina === "kanaal");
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
  const stand = checklistStand(m.afd);
  const collegasVandaag = Object.keys(alleMensen()).filter((id) => alleMensen()[id].afd === m.afd && id !== S.kijker && roosterVan(id)[VANDAAG]);

  let html = tour === null ? `<button class="kaart rondleiding-start" data-actie="tour-start"><span class="kanaal-icoon">${ic("rondleiding")}</span><span style="flex:1;text-align:left"><span class="vet" style="color:var(--donker)">Rondleiding</span><br><span class="klein">Zo werkt het, in tien korte stappen</span></span>${ic("terug").replace("<svg", '<svg style="width:18px;height:18px;transform:rotate(180deg)"')}</button>` : "";
  html += `
  <section class="welkom">
    <h1>${groet()}, ${esc(m.naam)}</h1>
    <p>${DAGEN_LANG[VANDAAG]} · ${dienst ? `Jouw dienst: <strong>${dienst}</strong>` : "Je bent vandaag vrij"}</p>
    <div class="weer" aria-label="Weer op het strand (voorbeeld)">
      <span>${ic("zon")} 21 graden, zon en wolken</span>
      <span>${ic("wind")} Wind ZW 4</span>
      <span>${ic("golf")} Zee 18 graden</span>
    </div>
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

  html += `
  <div class="grid-3 sectie">
    <a class="kaart cijfer" href="#/taken"><div class="getal">${isLeiding() ? openTaken(S.taken).length : mijn.length}</div><div class="uitleg">${isLeiding() ? "open taken" : "taken voor jou"}</div></a>
    <a class="kaart cijfer" href="#/kanalen"><div class="getal">${ongelezenTotaal()}</div><div class="uitleg">ongelezen</div></a>
    ${isLeiding()
      ? `<a class="kaart cijfer" href="#/rooster"><div class="getal">${S.verzoeken.filter((v) => v.status === "open").length}</div><div class="uitleg">verzoeken</div></a>`
      : `<a class="kaart cijfer" href="#/checklists"><div class="getal">${stand ? stand.pct + "%" : "0"}</div><div class="uitleg">checklist af</div></a>`}
  </div>`;

  if (isLeiding()) {
    const max = Math.max(...WEEK.perDag);
    const maxS = WEEK.storingen[0][1];
    html += `<section class="sectie"><div class="sectie-kop"><h2>Deze week</h2><span class="klein">voorbeeldcijfers</span></div>
      <div class="kaart">
        <div class="grid-3 week-cijfers">
          <div><div class="getal">${WEEK.takenAf}</div><div class="uitleg">taken afgerond</div><div class="trend">+${WEEK.takenAf - WEEK.takenAfVorige} op vorige week</div></div>
          <div><div class="getal">${WEEK.opgepaktMinuten}<small> min</small></div><div class="uitleg">tot een taak is opgepakt</div><div class="trend">was ${WEEK.opgepaktVorige} min</div></div>
          <div><div class="getal">${WEEK.mededelingGelezen}<small>%</small></div><div class="uitleg">leest mededelingen</div><div class="trend">binnen een uur</div></div>
        </div>
        <div class="staafjes" aria-label="Afgeronde taken per dag">${WEEK.perDag.map((n, i) => `<div class="staaf${i === VANDAAG ? " nu" : ""}"><span class="staaf-getal">${n}</span><span class="staaf-blok" style="height:${Math.round((n / max) * 56)}px"></span><span class="staaf-dag">${DAGEN[i]}</span></div>`).join("")}</div>
        <div class="vet" style="margin:16px 0 6px;color:var(--donker)">Meest gemeld</div>
        ${WEEK.storingen.map(([naam, n]) => `<div class="meest"><span>${naam}</span><span class="meest-balk"><span style="width:${Math.round((n / maxS) * 100)}%"></span></span><span class="klein">${n}x</span></div>`).join("")}
      </div></section>`;
    html += `<section class="sectie"><div class="sectie-kop"><h2>Per afdeling vandaag</h2><a href="#/taken">Alle taken</a></div><ul class="lijst">`;
    AFDELINGEN.filter((a) => a.id !== "management").forEach((a) => {
      const open = openTaken(S.taken.filter((t) => t.afd === a.id));
      const urg = open.filter((t) => t.urgent).length;
      const opDienst = Object.keys(alleMensen()).filter((id) => alleMensen()[id].afd === a.id && roosterVan(id)[VANDAAG]).length;
      html += `<li><a class="kaart kanaal-rij" href="#/kanaal/${a.id}">
        <span class="kanaal-icoon">${ic(a.id)}</span>
        <span class="kanaal-tekst"><span class="vet" style="color:var(--donker)">${a.naam}</span><br><span class="klein">${opDienst} op dienst · ${open.length} open ${open.length === 1 ? "taak" : "taken"}</span></span>
        ${urg ? `<span class="label urgent"><span class="stip"></span> ${urg} urgent</span>` : ""}
      </a></li>`;
    });
    html += `</ul></section>`;
  } else {
    html += `<section class="sectie"><div class="sectie-kop"><h2>Jouw taken</h2><a href="#/taken">Alles bekijken</a></div>`;
    html += mijn.length ? `<ul class="lijst">${mijn.slice(0, 3).map(taakKaart).join("")}</ul>` : `<div class="kaart leeg">Geen open taken. Lekker bezig.</div>`;
    html += `</section>`;
    if (stand) {
      html += `<section class="sectie"><div class="sectie-kop"><h2>Checklist ${esc(afdNaam(m.afd).toLowerCase())}</h2><a href="#/checklists">Openen</a></div>
        <a class="kaart" href="#/checklists" style="text-decoration:none"><div class="rij" style="justify-content:space-between"><span class="vet">${stand.af} van ${stand.tot} gedaan</span><span class="klein">${stand.pct}%</span></div><div class="voortgang"><span style="width:${stand.pct}%"></span></div></a></section>`;
    }
  }

  html += `<section class="sectie"><div class="sectie-kop"><h2>${isLeiding() ? "Leiding vandaag" : "Collega's vandaag"}</h2><a href="#/team">Team</a></div>
    <div class="kaart">${collegasVandaag.length ? collegasVandaag.map((id) => `<div class="rij" style="padding:6px 0"><span class="avatar klein">${voorletter(id)}</span><span style="flex:1"><span class="vet">${mens(id).naam}</span> <span class="klein">${mens(id).rol}</span></span><span class="klein">${roosterVan(id)[VANDAAG]}</span></div>`).join("") : `<span class="klein">Niemand anders van je afdeling werkt vandaag.</span>`}</div></section>`;
  return html;
}

function paginaKanalen() {
  const lijst = zichtbareKanalen().map((k) => {
    const berichten = S.berichten[k.id] || [];
    const laatste = berichten[berichten.length - 1];
    const ong = S.ongelezen[S.kijker]?.[k.id] || 0;
    const open = k.id === "algemeen" ? 0 : openTaken(S.taken.filter((t) => t.afd === k.id)).length;
    const urg = berichten.some((b) => b.urgent);
    return `<li><a class="kaart kanaal-rij" href="#/kanaal/${k.id}">
      <span class="kanaal-icoon">${ic(k.id)}</span>
      <span class="kanaal-tekst">
        <span class="rij" style="gap:8px"><span class="vet" style="color:var(--donker)">${k.naam}</span>${urg ? '<span class="stip" title="Urgent bericht"></span>' : ""}</span>
        <div class="voorbeeld">${laatste ? `${esc(mens(laatste.van).naam)}: ${esc(laatste.tekst ? tekstVoor(laatste) : "Foto")}` : k.uitleg}</div>
        <div class="klein">${open ? `${open} open ${open === 1 ? "taak" : "taken"}` : k.uitleg}</div>
      </span>
      ${ong ? `<span class="ongelezen" aria-label="${ong} ongelezen">${ong}</span>` : ""}
    </a></li>`;
  }).join("");
  return `
  <div class="pagina-kop"><h1>Kanalen</h1><p>${isLeiding() ? "Je ziet als leiding alle afdelingen." : `Je ziet ${esc(afdNaam(ik().afd))} en Algemeen. Andere afdelingen zijn afgeschermd.`}</p></div>
  <ul class="lijst">${lijst}</ul>`;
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
  if (b.mededeling) {
    voet = `<span class="klein">${ic("oog").replace("<svg", '<svg style="width:15px;height:15px;vertical-align:-3px"')} Gelezen door ${gelezenAantal(b)} van ${TOTAAL_TEAM}</span>${!isLeiding() && !heeftGelezen(b) ? `<button class="mini-knop" data-actie="gelezen" data-id="${b.id}">${ic("vink")} Gelezen</button>` : ""}`;
  } else if (taak) {
    voet = `<a class="mini-knop" href="#/taken" style="text-decoration:none">${ic("taken")} Taak · ${esc(mens(taak.wie).naam)} · ${statusNaam(taak.status)}</a>`;
  } else if (!(b.suggestie && !b.suggestieWeg) && collegaDenkt !== b.id) {
    voet = `<button class="mini-knop" data-actie="maak-taak" data-kanaal="${kanaal}" data-id="${b.id}">${ic("plus")} Maak taak</button>`;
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
    <div class="bericht-kop">${b.urgent ? '<span class="stip"></span>' : ""}<span class="naam">${esc(mens(b.van).naam)}</span><span class="klein">${b.tijd}</span>${b.urgent ? '<span class="label urgent">Urgent</span>' : ""}${b.mededeling ? '<span class="label">Mededeling</span>' : ""}</div>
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
    <div class="schrijf-rij"><label class="camera" title="Foto toevoegen">${ic("camera")}<span class="verborgen">Foto toevoegen</span><input type="file" accept="image/*" id="foto-invoer" data-kanaal="${id}"></label><input id="bericht-tekst" type="text" autocomplete="off" placeholder="Bericht in ${esc(afdNaam(id))}" aria-label="Bericht"><button class="verstuur" type="submit" aria-label="Versturen">${ic("verstuur")}</button></div>
    <label class="schrijf-opties"><input type="checkbox" id="bericht-urgent"> Markeer als urgent (iedereen krijgt een melding)</label>
  </div></form>`;
}

/* taken */
const statusNaam = (s) => ({ open: "Open", bezig: "Bezig", klaar: "Klaar" }[s]);
function taakKaart(t) {
  return `<li class="kaart taak ${t.status === "klaar" ? "is-klaar" : ""}">
    <button class="vink ${t.status}" data-actie="volgende-status" data-id="${t.id}" aria-label="Status wijzigen, nu ${statusNaam(t.status)}">${t.status === "klaar" ? ic("vink") : ""}</button>
    <div class="taak-tekst">
      <div class="taak-titel">${esc(t.titel)}</div>
      <div class="taak-meta">
        ${t.urgent ? '<span class="label urgent"><span class="stip"></span> Urgent</span>' : ""}
        <span class="label ${t.status}">${statusNaam(t.status)}</span>
        <span class="klein">${esc(mens(t.wie).naam)} · ${esc(afdNaam(t.afd))} · ${esc(t.deadline)}</span>
      </div>
      <div class="status-knoppen" role="group" aria-label="Status">${["open", "bezig", "klaar"].map((s) => `<button data-actie="zet-status" data-id="${t.id}" data-status="${s}" aria-pressed="${t.status === s}">${statusNaam(s)}</button>`).join("")}</div>
    </div>
  </li>`;
}
function takenGegroepeerd(lijst) {
  if (!lijst.length) return `<div class="kaart leeg">Nog geen taken.</div>`;
  return ["open", "bezig", "klaar"].map((s) => {
    const deel = lijst.filter((t) => t.status === s).sort((a, b) => b.urgent - a.urgent);
    if (!deel.length) return "";
    return `<div class="groep-kop">${statusNaam(s)} <span class="klein">${deel.length}</span></div><ul class="lijst">${deel.map(taakKaart).join("")}</ul>`;
  }).join("");
}
let takenFilter = "alle";
function paginaTaken() {
  if (isLeiding()) {
    const afds = AFDELINGEN.filter((a) => S.taken.some((t) => t.afd === a.id));
    const lijst = takenFilter === "alle" ? S.taken : S.taken.filter((t) => t.afd === takenFilter);
    return `<div class="pagina-kop"><h1>Alle taken</h1><p>${openTaken(S.taken).length} open, waarvan ${openTaken(S.taken).filter((t) => t.urgent).length} urgent. Tik op het rondje om de status te wijzigen.</p></div>
      <div class="chips" role="group" aria-label="Filter op afdeling"><button class="chip" data-actie="filter" data-afd="alle" aria-pressed="${takenFilter === "alle"}">Alle</button>${afds.map((a) => `<button class="chip" data-actie="filter" data-afd="${a.id}" aria-pressed="${takenFilter === a.id}">${a.naam}</button>`).join("")}</div>
      ${takenGegroepeerd(lijst)}
      <div style="margin-top:18px"><button class="knop breed" data-actie="nieuwe-taak" data-afd="${takenFilter === "alle" ? "facilitair" : takenFilter}">${ic("plus")} Nieuwe taak</button></div>`;
  }
  const mijn = mijnTaken();
  const afdeling = S.taken.filter((t) => t.afd === ik().afd && t.wie !== S.kijker);
  return `<div class="pagina-kop"><h1>Mijn taken</h1><p>Tik op het rondje: open, bezig, klaar.</p></div>
    ${takenGegroepeerd(mijn)}
    ${afdeling.length ? `<div class="sectie"><div class="sectie-kop"><h2>Ook in ${esc(afdNaam(ik().afd))}</h2></div><ul class="lijst">${afdeling.map(taakKaart).join("")}</ul></div>` : ""}`;
}

/* rooster */
let roosterAfd = "bediening";
function paginaRooster() {
  if (isLeiding()) {
    const open = S.verzoeken.filter((v) => v.status === "open");
    const klaar = S.verzoeken.filter((v) => v.status !== "open");
    const mensen = Object.keys(alleMensen()).filter((id) => alleMensen()[id].afd === roosterAfd);
    return `<div class="pagina-kop"><h1>Rooster</h1><p>Week 28 · 12 tot en met 18 juli</p></div>
      <section><div class="sectie-kop"><h2>Verzoeken${open.length ? ` (${open.length})` : ""}</h2></div>
      ${open.length ? `<ul class="lijst">${open.map((v) => `<li class="kaart"><div class="rij" style="justify-content:space-between;align-items:flex-start"><div><div class="vet" style="color:var(--donker)">${v.soort}: ${esc(mens(v.wie).naam)}</div><div class="klein">${esc(afdNaam(mens(v.wie).afd))} · ${DAGEN_LANG[v.dag]}</div></div><span class="label bezig">Wacht op jou</span></div><p style="margin:8px 0 12px">${esc(v.reden)}</p><div class="grid-2"><button class="knop" data-actie="verzoek" data-id="${v.id}" data-besluit="goedgekeurd">Goedkeuren</button><button class="knop licht" data-actie="verzoek" data-id="${v.id}" data-besluit="afgewezen">Afwijzen</button></div></li>`).join("")}</ul>` : `<div class="kaart leeg">Geen open verzoeken.</div>`}
      ${klaar.length ? `<div class="klein" style="margin-top:10px">${klaar.map((v) => `${esc(mens(v.wie).naam)}: ${v.soort.toLowerCase()} ${v.status}`).join(" · ")}</div>` : ""}
      </section>
      <section class="sectie"><div class="sectie-kop"><h2>Week per afdeling</h2></div>
      <div class="chips" role="group" aria-label="Kies afdeling">${AFDELINGEN.map((a) => `<button class="chip" data-actie="rooster-afd" data-afd="${a.id}" aria-pressed="${roosterAfd === a.id}">${a.naam}</button>`).join("")}</div>
      <div class="kaart tabel-wrap" style="margin-top:10px;padding:6px 12px"><table class="week-tabel"><thead><tr><th>Naam</th>${DAGEN.map((d, i) => `<th class="${i === VANDAAG ? "vandaag-kol" : ""}">${d}</th>`).join("")}</tr></thead><tbody>
      ${mensen.map((id) => `<tr><td>${mens(id).naam}</td>${roosterVan(id).map((d, i) => `<td class="${i === VANDAAG ? "vandaag-kol" : ""}">${d ? d.replace(" tot ", "<br>") : '<span class="klein">vrij</span>'}</td>`).join("")}</tr>`).join("")}
      </tbody></table></div></section>`;
  }
  const mijn = S.verzoeken.filter((v) => v.wie === S.kijker);
  return `<div class="pagina-kop"><h1>Mijn rooster</h1><p>Week 28 · 12 tot en met 18 juli</p></div>
    ${mijn.length ? `<div class="kaart" style="margin-bottom:14px"><div class="vet" style="margin-bottom:6px">Mijn verzoeken</div>${mijn.map((v) => `<div class="rij" style="justify-content:space-between;padding:4px 0"><span>${v.soort} · ${DAGEN_LANG[v.dag]}</span><span class="label ${v.status === "goedgekeurd" ? "klaar" : v.status === "afgewezen" ? "urgent" : "bezig"}">${v.status === "open" ? "Wacht op leiding" : v.status === "goedgekeurd" ? "Goedgekeurd" : "Afgewezen"}</span></div>`).join("")}</div>` : ""}
    <ul class="lijst">${roosterVan(S.kijker).map((d, i) => {
      const al = mijn.some((v) => v.dag === i && v.status === "open");
      return `<li class="kaart dienst ${i === VANDAAG ? "vandaag" : ""} ${d ? "" : "vrij"}">
        <div class="dienst-dag"><div class="d">${DAGEN[i]}</div><div class="n">${12 + i}</div></div>
        <div><div class="dienst-tijd">${d || "Vrij"}</div><div class="klein">${i === VANDAAG ? "Vandaag" : d ? esc(afdNaam(ik().afd)) : ""}</div></div>
        <div class="dienst-acties">${d && !al ? `<button class="mini-knop" data-actie="verzoek-maken" data-soort="Dienst ruilen" data-dag="${i}">${ic("ruilen")} Ruilen</button><button class="mini-knop" data-actie="verzoek-maken" data-soort="Vrij vragen" data-dag="${i}">Vrij</button>` : al ? '<span class="label bezig">Verzoek loopt</span>' : ""}</div>
      </li>`;
    }).join("")}</ul>`;
}

/* team */
function paginaTeam() {
  const groepen = AFDELINGEN.map((a) => {
    const ids = Object.keys(alleMensen()).filter((id) => alleMensen()[id].afd === a.id);
    const op = ids.filter((id) => roosterVan(id)[VANDAAG]);
    return `<div class="groep-kop">${a.naam} <span class="klein">${op.length} van ${ids.length} op dienst</span></div><div class="kaart">${ids.map((id) => {
      const d = roosterVan(id)[VANDAAG];
      return `<div class="rij" style="padding:7px 0"><span class="avatar">${voorletter(id)}</span><div style="flex:1;min-width:0"><div class="vet" style="color:var(--donker)">${mens(id).naam}</div><div class="klein">${mens(id).rol}${S.extraMensen[id] ? ` · tot ${esc(S.extraMensen[id].einde)}` : d ? ` · ${d}` : " · vrij"}</div></div>${S.extraMensen[id] ? '<span class="label bezig">Uitgenodigd</span>' : d ? '<span class="label klaar">Op dienst</span>' : ""}${id !== S.kijker ? `<button class="mini-knop" data-actie="dm" data-id="${id}" aria-label="Bericht aan ${mens(id).naam}">${ic("kanalen")}</button>` : ""}</div>`;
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
    <ul class="lijst">${lijst.length ? lijst.map((n) => `<li class="kaart push"><span class="push-icoon">17</span><div style="flex:1;min-width:0"><div class="rij" style="justify-content:space-between"><span class="vet" style="color:var(--donker)">${esc(afdNaam(n.kanaal))}</span><span class="klein">${n.tijd}</span></div><div>${n.soort === "urgent" ? '<span class="stip" style="margin-right:6px"></span>' : ""}${esc(n.tekst)}</div></div></li>`).join("") : `<li class="kaart leeg">Geen meldingen.</li>`}</ul>
    <section class="sectie"><div class="sectie-kop"><h2>Wanneer krijg ik een melding?</h2></div><div class="kaart">${zichtbareKanalen().map((k) => `<div class="rij" style="justify-content:space-between;padding:8px 0;flex-wrap:wrap"><span class="vet">${k.naam}</span><div class="keuze" role="group" aria-label="Meldingen voor ${k.naam}" style="min-width:250px">${[["alles", "Alles"], ["urgent", "Alleen urgent"], ["uit", "Uit"]].map(([w, n]) => `<button data-actie="instelling" data-kanaal="${k.id}" data-waarde="${w}" aria-pressed="${instelling(k.id) === w}">${n}</button>`).join("")}</div></div>`).join("")}</div></section>
    <section class="sectie"><div class="sectie-kop"><h2>Berichten lezen in</h2></div><div class="kaart"><div class="keuze" role="group" aria-label="Taal" style="grid-template-columns:1fr 1fr">${TALEN.map(([w, n]) => `<button data-actie="taal" data-waarde="${w}" aria-pressed="${taalVan() === w}">${n}</button>`).join("")}</div><p class="klein" style="margin:10px 0 0">De digitale collega vertaalt berichten van collega's. Handig voor seizoenskrachten die geen Nederlands spreken.</p></div></section>
    ${extraKaarten()}`;
}
function extraKaarten() {
  return `<section class="sectie"><div class="kaart"><div class="rij" style="align-items:flex-start"><span class="kanaal-icoon">${ic("telefoon")}</span><div><h3>Installeren op je telefoon</h3><p style="margin:6px 0 0">Dit is een webapp. Je hebt geen app store nodig. Open de link, kies <strong>Zet op beginscherm</strong> en Paal 17 staat tussen je andere apps.</p>${installKnop()}</div></div></div>
    <div class="kaart"><div class="rij" style="align-items:flex-start"><span class="kanaal-icoon">${ic("schild")}</span><div><h3>Werk en privé gescheiden</h3><p style="margin:6px 0 0">Je privénummer is voor collega's niet zichtbaar. Na je laatste dienst van het seizoen verdwijn je vanzelf uit de kanalen.</p></div></div></div></section>`;
}

function paginaMeer() {
  const item = (id, naam, uitleg) => `<li><a class="kaart kanaal-rij" href="#/${id}"><span class="kanaal-icoon">${ic(id)}</span><span class="kanaal-tekst"><span class="vet" style="color:var(--donker)">${naam}</span><div class="klein">${uitleg}</div></span></a></li>`;
  return `<div class="pagina-kop"><h1>Meer</h1></div><ul class="lijst">
    ${item("checklists", "Checklists", "Openen en sluiten per afdeling")}
    ${item("team", "Team", "Wie werkt er vandaag")}
    ${item("meldingen", "Meldingen en instellingen", "Wanneer je een melding krijgt")}
  </ul>
  <section class="sectie"><div class="sectie-kop"><h2>Stijl van de app</h2></div><div class="kaart">${stijlKeuze()}<p class="klein" style="margin:10px 0 0">Standaard is de rustige stijl van de meeste teamapps. Paal 17 gebruikt de kleuren en letters van jullie eigen huisstijl.</p></div></section>
  <section class="sectie"><button class="knop breed" data-actie="tour-start">${ic("rondleiding")} Start de rondleiding</button></section>
  <section class="sectie"><div class="kaart"><h3>Over deze demo</h3><p style="margin:6px 0 12px">Alle namen en gegevens zijn verzonnen. Wat je hier doet, blijft alleen op dit apparaat.</p><button class="knop licht breed" data-actie="opnieuw">${ic("opnieuw")} Demo opnieuw beginnen</button></div></section>
  <p class="klein" style="text-align:center;margin-top:24px">Paal 17 Team · een voorbeeld van AutomatischWerk<br>Versie 19 december, middag</p>`;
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
  ["sanne", "#/vandaag", "Overzicht voor de leiding", "Sanne ziet direct wat er speelt: per afdeling wie er werkt, open taken, wat urgent is en hoe de week loopt."],
  ["sanne", "#/kanalen", "Kanalen in plaats van WhatsApp-groepen", "Elke afdeling heeft een eigen kanaal. Werk en privé lopen niet meer door elkaar."],
  ["sanne", "#/kanaal/facilitair", "Van bericht naar taak", "Met één tik wordt een bericht een taak, met wie het doet en wanneer. De digitale collega stelt het zelf voor."],
  ["lisa", "#/kanalen", "Alleen je eigen afdeling", "Lisa van de bediening ziet alleen Bediening en Algemeen. Geen ruis van andere afdelingen."],
  ["marta", "#/kanaal/bediening", "Iedereen leest in zijn eigen taal", "Marta spreekt geen Nederlands. De digitale collega vertaalt de berichten voor haar naar het Engels."],
  ["lisa", "#/rooster", "Het rooster op zak", "Dienst ruilen of vrij vragen gaat in de app. Geen gebel en geen briefjes meer."],
  ["sanne", "#/rooster", "Goedkeuren met één tik", "De leiding ziet alle verzoeken op één plek en keurt ze direct goed of af."],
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
  S.kijker = kijker; kanaalTab = "berichten"; tekenKijker();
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
function verzoekVenster(soort, dag) {
  const collegas = Object.keys(alleMensen()).filter((id) => alleMensen()[id].afd === ik().afd && id !== S.kijker);
  openVenster(`<form data-form="verzoek" data-soort="${soort}" data-dag="${dag}">
    <div class="rij" style="justify-content:space-between"><h2>${soort}</h2><button type="button" class="terug" data-actie="sluit" aria-label="Sluiten">✕</button></div>
    <p class="klein" style="margin:4px 0 0">${DAGEN_LANG[dag]} · ${roosterVan(S.kijker)[dag]}</p>
    ${soort === "Dienst ruilen" ? `<div class="veld"><label for="v-met">Ruilen met</label><select id="v-met" name="met">${collegas.map((id) => `<option value="${id}">${mens(id).naam}${roosterVan(id)[dag] ? ` (werkt ${roosterVan(id)[dag]})` : " (is vrij)"}</option>`).join("")}</select></div>` : ""}
    <div class="veld"><label for="v-reden">Toelichting</label><textarea id="v-reden" name="reden" placeholder="${soort === "Vrij vragen" ? "Bijvoorbeeld: afspraak bij de huisarts" : "Bijvoorbeeld: ik ruil met mijn dienst van zondag"}"></textarea></div>
    <div class="venster-knoppen"><button type="button" class="knop licht" data-actie="sluit">Annuleren</button><button class="knop" type="submit">Versturen</button></div>
  </form>`);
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
    vandaag: paginaVandaag, kanalen: paginaKanalen, kanaal: () => paginaKanaal(id), taken: paginaTaken,
    rooster: paginaRooster, team: paginaTeam, checklists: () => paginaChecklists(id), meldingen: paginaMeldingen, meer: paginaMeer,
  };
  inhoud.innerHTML = tourBalk() + (paginas[pagina] || paginaVandaag)();
  tekenNav(pagina);
  document.title = `${{ vandaag: "Vandaag", kanalen: "Kanalen", kanaal: kanaalInfo(id)?.naam || "Kanaal", taken: "Taken", rooster: "Rooster", team: "Team", checklists: "Checklists", meldingen: "Meldingen", meer: "Meer" }[pagina] || "Vandaag"} · Paal 17 Team`;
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
    case "kanaal-tab": kanaalTab = d.tab; teken(); return;
    case "filter": takenFilter = d.afd; teken(); return;
    case "rooster-afd": roosterAfd = d.afd; teken(); return;
    case "zet-status": case "volgende-status": {
      const t = S.taken.find((x) => x.id === d.id);
      const volg = { open: "bezig", bezig: "klaar", klaar: "open" };
      t.status = d.actie === "zet-status" ? d.status : volg[t.status];
      if (t.status === "klaar") toast(`Klaar: ${t.titel}`);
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
      toast(`${mens(v.wie).naam} krijgt bericht: ${d.besluit}`); teken(); return;
    }
    case "verzoek-maken": verzoekVenster(d.soort, Number(d.dag)); return;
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
    S.kijker = e.target.value; kanaalTab = "berichten"; takenFilter = "alle";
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
  if (f.dataset.form === "verzoek") {
    const fd = new FormData(f);
    const met = fd.get("met");
    const reden = (fd.get("reden") || "").trim() || (met ? `Wil ruilen met ${mens(met).naam}.` : "Geen toelichting.");
    S.verzoeken.push({ id: nieuwId("v"), soort: f.dataset.soort, wie: S.kijker, dag: Number(f.dataset.dag), reden: met && !reden.includes(mens(met).naam) ? `${reden} (ruilen met ${mens(met).naam})` : reden, status: "open" });
    sluitVenster(); toast("Verzoek verstuurd naar de leiding"); teken(); return;
  }
});

document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !document.getElementById("venster").hidden) sluitVenster(); });
window.addEventListener("hashchange", () => { kanaalTab = "berichten"; teken(); });

zetStijl(huidigeStijl());
tekenKijker();
teken();
