"use strict";
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s, c) => (c || document).querySelector(s);
const $$ = (s, c) => [...(c || document).querySelectorAll(s)];
$("#year").textContent = new Date().getFullYear();

/* ---------- mobile menu ---------- */
const menuBtn = $("#menuBtn"), navLinks = $("#navLinks");
menuBtn.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
$$("a", navLinks).forEach(a => a.addEventListener("click", () => {
  navLinks.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false");
}));

/* ---------- scroll progress, parallax orbs, back-to-top ---------- */
const bar = $("#progressBar"), toTop = $("#toTop"), orbs = $$(".orb");
let ticking = false;
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
  toTop.classList.toggle("show", scrollY > 700);
  if (!reduced) orbs.forEach((o, i) => { o.style.transform = `translateY(${scrollY * (0.04 + i * 0.03)}px)`; });
  ticking = false;
}
addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();
toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }));

/* ---------- reveal with stagger ---------- */
const revealIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const sibs = $$(".reveal", e.target.parentElement).filter(el => !el.classList.contains("in"));
    e.target.style.transitionDelay = Math.min(sibs.indexOf(e.target) * 70, 350) + "ms";
    e.target.classList.add("in");
    revealIO.unobserve(e.target);
  });
}, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });
$$(".reveal").forEach(el => revealIO.observe(el));

/* ---------- active nav link ---------- */
const navMap = new Map($$("#navLinks a[href^='#']").map(a => [a.getAttribute("href").slice(1), a]));
const secIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting || !navMap.has(e.target.id)) return;
    navMap.forEach(a => a.classList.remove("active"));
    navMap.get(e.target.id).classList.add("active");
  });
}, { rootMargin: "-35% 0px -55% 0px" });
navMap.forEach((_, id) => { const s = document.getElementById(id); if (s) secIO.observe(s); });

/* ---------- animated counters ---------- */
const countIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, target = +el.dataset.count;
    countIO.unobserve(el);
    if (reduced) { el.textContent = target; return; }
    const t0 = performance.now(), dur = 1300;
    (function step(t) {
      const p = Math.min((t - t0) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  });
}, { threshold: 0.5 });
$$("[data-count]").forEach(el => countIO.observe(el));

/* ---------- card tilt / glow pointer ---------- */
if (!reduced && matchMedia("(hover:hover)").matches) {
  document.addEventListener("pointermove", e => {
    const card = e.target.closest(".tilt");
    $$(".tilt").forEach(c => { if (c !== card) c.style.transform = ""; });
    if (!card) return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    card.style.transform = `perspective(800px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-3px)`;
  }, { passive: true });
}

/* ---------- skills marquee ---------- */
const MARQUEE = ["KYC Verification","CDD / EDD","AML Monitoring","PEP Screening","Sanctions Screening",
  "Source of Funds","Payments Operations","Fraud & Risk","Safer Gambling","Case Narratives",
  "Zendesk","Jira","PAM / PTC","Microsoft Excel","Copilot & GenAI","90-Day Learning Journey"];
const track = $("#marqueeTrack");
const half = MARQUEE.map(s => `<span>${s}</span><b>◆</b>`).join("");
track.innerHTML = half + half;

/* ---------- core expertise ---------- */
const ICONS = {
  id: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="11" r="2"/><path d="M5.5 16c.6-1.4 1.7-2 3-2s2.4.6 3 2M14 9.5h4M14 13h4"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21M8 10.5h5M10.5 8v5"/>',
  shield: '<path d="M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
  card: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/>',
  alert: '<path d="M12 4 2.8 20h18.4z"/><path d="M12 10v4.5M12 17.4v.1"/>',
  heart: '<path d="M12 20s-7.5-4.6-9.3-9C1.4 7.6 3.4 4.5 6.7 4.5c2 0 3.9 1.1 5.3 3 1.4-1.9 3.3-3 5.3-3 3.3 0 5.3 3.1 4 6.5C19.5 15.4 12 20 12 20z"/>',
  doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
  scale: '<path d="M12 4v16M6 20h12M12 6H5m7 0h7M5 6l-2.5 6a3.6 3.6 0 0 0 5 0zM19 6l-2.5 6a3.6 3.6 0 0 0 5 0z"/>'
};
const EXPERTISE = [
  ["KYC & Customer Due Diligence","id","#38d6e8",["Identity & document verification","Customer profiling & risk rating","Onboarding and periodic review"]],
  ["Enhanced Due Diligence","search","#a78bfa",["Deeper review where risk is higher","Source of funds & affordability signals","Evidence that stands up to scrutiny"]],
  ["AML Monitoring & Screening","shield","#2fe0b8",["AML monitoring & alert review","PEP and sanctions screening","Escalation through internal channels"]],
  ["Payments Operations","card","#e8c476",["Deposit & withdrawal concerns","Payment investigations end to end","Clear customer payment resolution"]],
  ["Fraud & Risk Identification","alert","#fb8fb5",["Unusual behaviour indicators","Suspicious activity recognition","Findings documented for risk teams"]],
  ["Safer Gambling","heart","#2fe0b8",["Self-exclusion & deposit limits","Affordability reviews","Vulnerability-aware protection"]],
  ["Case Management & Documentation","doc","#38d6e8",["35–50 cases a day, SLA discipline","Clear narratives & accurate records","Audit-ready decision trails"]],
  ["Regulatory Compliance Mindset","scale","#e8c476",["Licensed iGaming obligations","Quality-first case handling","Protecting customers & the business"]]
];
$("#expertiseGrid").innerHTML = EXPERTISE.map(([t, ic, c, pts]) => `
  <article class="exp-card tilt reveal" style="--glow:${c}55;--icon:${c}">
    <div class="exp-icon"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[ic]}</svg></div>
    <h3>${t}</h3><ul>${pts.map(p => `<li>${p}</li>`).join("")}</ul>
  </article>`).join("");
$$("#expertiseGrid .reveal").forEach(el => revealIO.observe(el));

/* ---------- case studies (anonymised, illustrative) ---------- */
const CASES = [
  {theme:"KYC / EDD", risk:"High", cls:"risk-high", title:"Source of funds that didn't match the profile",
   summary:"A customer's deposit pattern grows well beyond what their stated occupation and income would suggest.",
   rows:[["Scenario","Deposits rise sharply over a short period, inconsistent with the customer profile on file."],
   ["Risk indicators","Volume vs. declared income mismatch; vague explanations; reluctance to provide documents."],
   ["Initial assessment","Treat as a source-of-funds question first, not an accusation — the gap may have a legitimate explanation."],
   ["Review approach","Compare activity against profile history, request proportionate evidence, and check screening results before deciding."],
   ["Decision considerations","Is the evidence credible, current and consistent? Does the remaining risk fit appetite?"],
   ["Escalation / resolution","Escalate with a clear narrative if evidence is missing or contradictory; document either way."],
   ["Key learning","Ask better questions early — most friction comes from unclear requests, not unwilling customers."]]},
  {theme:"Screening", risk:"Medium", cls:"risk-med", title:"PEP screening match: false positive or true match?",
   summary:"A name match against a politically exposed person list needs careful disambiguation before any action.",
   rows:[["Scenario","Screening returns a potential PEP match with partial identifiers."],
   ["Risk indicators","Name similarity; incomplete date-of-birth match; different geography."],
   ["Initial assessment","A match is a question, not a conclusion — most matches are false positives."],
   ["Review approach","Compare every available identifier methodically and record why each does or doesn't align."],
   ["Decision considerations","Can the match be discounted on evidence, or does uncertainty remain?"],
   ["Escalation / resolution","Discount with documented rationale, or escalate as a true/uncertain match for enhanced review."],
   ["Key learning","The decision that matters is the documented reasoning, not just the outcome."]]},
  {theme:"Payments", risk:"Medium", cls:"risk-med", title:"Withdrawal delayed by a payment-name mismatch",
   summary:"A withdrawal can't be released because the payment method name doesn't match the account holder.",
   rows:[["Scenario","Customer requests a withdrawal to a method in a different name and is frustrated by the delay."],
   ["Risk indicators","Third-party payment method; possible account misuse or money-mule pattern."],
   ["Initial assessment","Balance customer experience against a core control: funds should return to the verified owner."],
   ["Review approach","Verify ownership evidence, check account history for related patterns, explain the requirement plainly."],
   ["Decision considerations","Is there a legitimate explanation with evidence, or an unresolved third-party risk?"],
   ["Escalation / resolution","Release only to a verified method in the customer's name; escalate if misuse is suspected."],
   ["Key learning","Clear, empathetic explanation of 'why' prevents most payment disputes from escalating."]]},
  {theme:"Safer Gambling", risk:"High", cls:"risk-high", title:"Escalating deposits and signs of vulnerability",
   summary:"Deposit frequency and amounts climb after losses, with late-night sessions and limit-increase requests.",
   rows:[["Scenario","Behavioural markers suggest gambling may no longer be affordable or controlled."],
   ["Risk indicators","Chasing losses; rapid deposit escalation; requests to raise limits; distressed contacts."],
   ["Initial assessment","This is a customer-protection case first — affordability and wellbeing ahead of revenue."],
   ["Review approach","Review activity and interactions together, apply safer-gambling tools, and signpost support."],
   ["Decision considerations","Which intervention is proportionate: limits, cooling-off, affordability review, self-exclusion?"],
   ["Escalation / resolution","Apply protective measures and escalate to safer-gambling specialists where markers are strong."],
   ["Key learning","Early, respectful intervention protects the customer — and is simply the right thing to do."]]},
  {theme:"Fraud & Risk", risk:"High", cls:"risk-high", title:"Unusual account behaviour after a quiet period",
   summary:"A dormant account suddenly shows high-velocity activity inconsistent with its history.",
   rows:[["Scenario","Long-inactive account reactivates with rapid deposits and immediate withdrawal attempts."],
   ["Risk indicators","Velocity change; behaviour inconsistent with profile; possible account takeover or mule use."],
   ["Initial assessment","Signals need connecting into a story before concluding fraud, takeover or legitimate return."],
   ["Review approach","Reconstruct the timeline, verify identity through step-up checks, review payment instruments."],
   ["Decision considerations","Does the evidence support the customer's explanation, and is the account secure?"],
   ["Escalation / resolution","Restrict pending verification where risk is unresolved; escalate suspected fraud internally."],
   ["Key learning","Think beyond the alert — context turns isolated signals into a defensible assessment."]]},
  {theme:"Analyst Craft", risk:"Low", cls:"risk-low", title:"Writing a narrative another analyst can defend",
   summary:"A complex case must be documented so any reviewer can follow the decision without the original analyst.",
   rows:[["Scenario","Multiple alerts, documents and customer contacts need one coherent case record."],
   ["Risk indicators","Scattered evidence; unclear rationale; decisions recorded without the 'why'."],
   ["Initial assessment","If the narrative can't be defended, the decision effectively wasn't made."],
   ["Review approach","Structure: what happened, what it means, what was decided, and the evidence for each step."],
   ["Decision considerations","Would an independent reviewer reach the same conclusion from this record alone?"],
   ["Escalation / resolution","Record escalation rationale and outcome so the audit trail is complete end to end."],
   ["Key learning","Evidence doesn't make the decision — the analysis does. Write the analysis down."]]}
];
$("#caseGrid").innerHTML = CASES.map((c, i) => `
  <article class="case-card tilt reveal">
    <div class="case-top"><span class="risk-tag ${c.cls}">${c.risk} risk</span><span class="case-theme">${c.theme} · Illustrative</span></div>
    <h3>${c.title}</h3><p>${c.summary}</p>
    <button class="case-toggle" aria-expanded="false" aria-controls="case-${i}">Read the full thinking ↓</button>
    <div class="case-detail" id="case-${i}">
      ${c.rows.map(([k, v]) => `<div><b>${k}</b>${v}</div>`).join("")}
    </div>
  </article>`).join("");
$$("#caseGrid .reveal").forEach(el => revealIO.observe(el));
$$(".case-toggle").forEach(btn => btn.addEventListener("click", () => {
  const card = btn.closest(".case-card"), open = card.classList.toggle("open");
  btn.setAttribute("aria-expanded", String(open));
  btn.textContent = open ? "Hide the full thinking ↑" : "Read the full thinking ↓";
}));

/* ---------- 90-day library ---------- */
const CAT_COLORS = {
  "Foundations & Risk": "#38d6e8",
  "KYC/CDD/EDD & Customer Risk": "#e8c476",
  "Screening, PEPs & Sanctions": "#fb8fb5",
  "Money Laundering Typologies": "#a78bfa",
  "Fraud & Payments": "#f4a259",
  "Monitoring, Escalation & Analyst Craft": "#2fe0b8",
  "AI & Future": "#7dd3fc"
};
const LINKEDIN = "https://www.linkedin.com/in/katnam-vamshi-goud-394191314";
const DAY_LINKS = {
  90: "https://www.linkedin.com/feed/update/urn:li:activity:7517025916577959936/"
};
const grid = $("#journeyGrid"), chipsEl = $("#journeyChips"),
      searchEl = $("#journeySearch"), countEl = $("#journeyCount"), emptyEl = $("#journeyEmpty");
const categories = ["All", ...new Set(JOURNEY_DAYS.map(d => d.category))];
let activeCat = "All";
chipsEl.innerHTML = categories.map(c =>
  `<button class="chip${c === "All" ? " on" : ""}" data-cat="${c}">${c === "All" ? "All 90 days" : c}</button>`).join("");
const esc = s => s.replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
function renderLibrary() {
  const q = searchEl.value.trim().toLowerCase();
  const days = JOURNEY_DAYS.filter(d =>
    (activeCat === "All" || d.category === activeCat) &&
    (!q || `day ${d.day} ${d.title} ${d.category}`.toLowerCase().includes(q)));
  grid.innerHTML = days.map(d => `
    <a class="day-card" style="--cat:${CAT_COLORS[d.category] || "#38d6e8"}"
       href="${DAY_LINKS[d.day] || LINKEDIN}" target="_blank" rel="noopener"
       aria-label="Day ${d.day}: ${esc(d.title)} — view on LinkedIn">
      <div class="day-top"><span class="day-badge">DAY ${d.day}</span><span class="day-cat">${esc(d.category)}</span></div>
      <h3>${esc(d.title)}</h3>
    </a>`).join("");
  countEl.textContent = `${days.length} of 90 days`;
  emptyEl.hidden = days.length > 0;
}
chipsEl.addEventListener("click", e => {
  const btn = e.target.closest(".chip"); if (!btn) return;
  activeCat = btn.dataset.cat;
  $$(".chip", chipsEl).forEach(c => c.classList.toggle("on", c === btn));
  renderLibrary();
});
searchEl.addEventListener("input", renderLibrary);
renderLibrary();
