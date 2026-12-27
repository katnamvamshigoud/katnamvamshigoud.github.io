"use strict";
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
document.getElementById("year").textContent = new Date().getFullYear();

/* Mobile menu */
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
navLinks.addEventListener("click", (e) => {
  if (e.target.closest("a")) { navLinks.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
});

/* Scroll progress + parallax orbs */
const bar = document.getElementById("progressBar");
const orbs = document.querySelectorAll(".orb");
let ticking = false;
function onScroll() {
  const h = document.documentElement;
  const max = h.scrollHeight - h.clientHeight;
  bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
  if (!reduced) orbs.forEach((o, i) => { o.style.transform = `translateY(${h.scrollTop * (i ? -0.05 : 0.07)}px)`; });
  ticking = false;
}
window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

/* Reveal on scroll */
const revealIO = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("visible"); revealIO.unobserve(en.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => reduced ? el.classList.add("visible") : revealIO.observe(el));

/* Animated counters */
function animateCount(el) {
  const target = Number(el.dataset.count);
  if (reduced) { el.textContent = target; return; }
  const start = performance.now(), dur = 1300;
  (function step(now) {
    const p = Math.min((now - start) / dur, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  })(start);
}
const countIO = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { animateCount(en.target); countIO.unobserve(en.target); } });
}, { threshold: 0.6 });
document.querySelectorAll("[data-count]").forEach((el) => countIO.observe(el));

/* Card tilt (pointer devices only) */
if (!reduced && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  document.querySelectorAll(".tilt").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(800px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-3px)`;
    });
    card.addEventListener("pointerleave", () => { card.style.transform = ""; });
  });
}

/* Case studies — anonymised, illustrative */
const CASES = [
  { tag: "Affordability & Vulnerability", title: "When deposits stop matching the customer's profile",
    scenario: "A customer's deposit pattern rises sharply over a short period, with late-night sessions and repeated failed deposit attempts.",
    indicators: "Escalating amounts, chasing behaviour after losses, failed payments, and activity inconsistent with the known customer profile.",
    assessment: "Customer protection comes first: this may signal affordability stress or vulnerability, not simply higher engagement.",
    approach: "Review account history and interaction notes, check existing limits and previous safer-gambling contacts, and assess whether the pattern is new or long-standing.",
    decision: "Weigh proportionate options — a safer-gambling interaction, deposit-limit discussion, temporary restriction, or escalation — based on evidence, not assumption.",
    escalation: "Escalate to the safer-gambling / risk team with a clear narrative where indicators persist or the customer discloses harm.",
    learning: "Affordability is a pattern judgement: context and change over time matter more than any single transaction." },
  { tag: "Source of Funds", title: "Asking “where did this money come from?” — well",
    scenario: "Deposit levels reach a threshold where the source of funds needs to be understood before the account continues as normal.",
    indicators: "High cumulative deposits, funding methods that do not match the profile, or documents that do not explain the activity.",
    assessment: "The question is evidence quality: does the documentation actually explain the money being used?",
    approach: "Request proportionate evidence, compare it against deposit history and profile, and record what was seen, what it proved and what remained unclear.",
    decision: "Accept, request more, restrict pending evidence, or escalate — with the rationale documented so another analyst can follow it.",
    escalation: "Escalate where evidence is inconsistent, evasive or suggests third-party funding.",
    learning: "Source of funds is about this money, source of wealth about the bigger picture — confusing the two weakens the review." },
  { tag: "Unusual Deposit Behaviour", title: "Small, frequent, structured-looking deposits",
    scenario: "Multiple deposits just below a round threshold arrive in quick succession from changing payment methods.",
    indicators: "Structuring-like amounts, velocity changes, multiple instruments, and behaviour that avoids obvious review points.",
    assessment: "Consider innocent explanations first — budgeting, bank limits — before treating the pattern as deliberate.",
    approach: "Map timing, amounts and instruments against account history; check whether total exposure, not single deposits, changes the risk picture.",
    decision: "Monitor with a documented rationale, request information, or escalate for AML review depending on pattern strength.",
    escalation: "Escalate through internal AML channels where the pattern remains unexplained after review.",
    learning: "One transaction may look normal; the pattern tells the story — and context tells you how to read it." },
  { tag: "Self-Exclusion & Responsible Gambling", title: "A self-excluded customer tries to return early",
    scenario: "A customer who self-excluded contacts support asking to reopen the account before the exclusion period ends.",
    indicators: "Self-exclusion in force, possible attempts to circumvent controls, and signs of continued gambling harm.",
    assessment: "Self-exclusion is a protection the customer chose; it is not negotiable under pressure or persuasion.",
    approach: "Verify exclusion status and dates, respond empathetically, explain the position clearly, and signpost support organisations.",
    decision: "Keep the exclusion in place, document the interaction, and check for linked-account or circumvention risk.",
    escalation: "Escalate any circumvention attempt or vulnerability disclosure to the safer-gambling team immediately.",
    learning: "Firm process and human empathy belong together — the kindest answer can still be no." },
  { tag: "KYC Document Discrepancy", title: "The document does not quite match the account",
    scenario: "Identity documents submitted for verification show details that differ from the registered account information.",
    indicators: "Name or date-of-birth mismatch, expired or altered-looking documents, address evidence that does not align.",
    assessment: "Distinguish genuine life changes and clerical errors from identity risk before deciding.",
    approach: "Compare document, account and any prior verification records; request corrected or additional evidence where the gap is explainable.",
    decision: "Verify, request further evidence, restrict until resolved, or escalate where documents appear fraudulent.",
    escalation: "Escalate suspected document fraud to the risk/compliance team with copies and a clear discrepancy summary.",
    learning: "KYC is more than ID verification — it is whether the whole identity story holds together." },
  { tag: "Payment Risk & Escalation", title: "Third-party payments and a story that keeps changing",
    scenario: "Deposits arrive from a payment method in another person's name, and explanations shift between contacts.",
    indicators: "Third-party funding, inconsistent explanations, urgency to withdraw to a different method, reluctance to provide evidence.",
    assessment: "Third-party funding raises both fraud and money-laundering concerns and usually breaches account terms.",
    approach: "Pause and review the full payment trail, verify instrument ownership, and record each explanation given.",
    decision: "Restrict payment methods, return funds to source where required, or escalate — never let urgency override evidence.",
    escalation: "Escalate to payments risk / AML teams with the trail, timeline and inconsistencies documented.",
    learning: "Write the narrative as you go: a strong case record is what makes an escalation decision defensible." }
];
const caseList = document.getElementById("caseList");
CASES.forEach((c) => {
  const d = document.createElement("details"); d.className = "case";
  const rows = [["Business scenario", c.scenario], ["Risk indicators", c.indicators], ["Initial assessment", c.assessment],
    ["Review & investigation approach", c.approach], ["Decision-making considerations", c.decision],
    ["Escalation / resolution", c.escalation], ["Key professional learning", c.learning]]
    .map(([h, p]) => `<div><h4>${h}</h4><p>${p}</p></div>`).join("");
  d.innerHTML = `<summary><span><span class="case-tag">${c.tag} · Illustrative</span>${c.title}</span></summary><div class="case-body">${rows}</div>`;
  caseList.appendChild(d);
});

/* 90-Day library */
const grid = document.getElementById("journeyGrid");
const count = document.getElementById("journeyCount");
const empty = document.getElementById("journeyEmpty");
const search = document.getElementById("journeySearch");
const chipsWrap = document.getElementById("journeyChips");
const categories = ["All", ...new Set(JOURNEY_DAYS.map((d) => d.category))];
let activeCat = "All";
categories.forEach((cat) => {
  const b = document.createElement("button");
  b.className = "chip"; b.type = "button"; b.textContent = cat;
  b.setAttribute("aria-pressed", String(cat === "All"));
  b.addEventListener("click", () => {
    activeCat = cat;
    chipsWrap.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c.textContent === cat)));
    renderJourney();
  });
  chipsWrap.appendChild(b);
});
function renderJourney() {
  const q = search.value.trim().toLowerCase();
  const rows = JOURNEY_DAYS.filter((d) =>
    (activeCat === "All" || d.category === activeCat) &&
    (!q || `day ${d.day} ${d.title} ${d.category}`.toLowerCase().includes(q)));
  grid.innerHTML = rows.map((d) => `
    <article class="day">
      <span class="day-num">Day ${d.day} of 90</span>
      <h3>${d.title}</h3>
      <span class="day-cat">${d.category}</span>
      ${d.day === 90
        ? `<a href="https://www.linkedin.com/feed/update/urn:li:activity:7517025916577959936/" target="_blank" rel="noopener">View Day 90 on LinkedIn →</a>`
        : `<a href="https://www.linkedin.com/in/katnam-vamshi-goud-394191314" target="_blank" rel="noopener">View series on LinkedIn →</a>`}
    </article>`).join("");
  count.textContent = `Showing ${rows.length} of 90 days · 90 titles verified`;
  empty.hidden = rows.length > 0;
}
search.addEventListener("input", renderJourney);
renderJourney();
