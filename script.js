/* Ram Natrajhen — portfolio interactions */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const GREEN = '#4ade80', RED = '#fb7185', ACC = '#7cc0ff';

  const nav = $('#nav');
  addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 20), { passive: true });

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.1 });
  $$('.reveal').forEach(el => { if (reduce) el.classList.add('in'); else io.observe(el); });

  $$('#navlinks a').forEach(a => a.addEventListener('click', () => $('#navlinks').classList.remove('open')));

  if (reduce) return;

  // DEMO 1 — voice verdict (bright colours on the dark card)
  const vbars = $('#voice-bars');
  if (vbars) {
    for (let i = 0; i < 20; i++) { const b = document.createElement('i'); b.style.height = '20%'; vbars.appendChild(b); }
    const bars = $$('i', vbars);
    const meter = $('#voice-meter'), verdict = $('#voice-verdict'), driver = $('#voice-driver'), lat = $('#voice-lat');
    const states = [
      { human: true, score: 8, driver: 'physiological spectral variability' },
      { human: true, score: 14, driver: 'natural phase dispersion' },
      { human: false, score: 86, driver: 'cross-band energy convergence' },
      { human: false, score: 91, driver: 'harmonic phase constraint' },
      { human: true, score: 11, driver: 'organic onset trajectory' },
    ];
    let si = 0;
    setInterval(() => bars.forEach(b => b.style.height = (15 + Math.random() * 80) + '%'), 180);
    function cycle() {
      const s = states[si = (si + 1) % states.length];
      meter.style.width = s.score + '%';
      meter.style.background = s.human ? GREEN : RED;
      verdict.textContent = s.human ? '✓ HUMAN' : '✗ SYNTHETIC';
      verdict.style.color = s.human ? GREEN : RED;
      driver.textContent = s.driver;
      lat.textContent = (10 + Math.floor(Math.random() * 8)) + 'ms';
      bars.forEach(b => b.style.background = s.human ? GREEN : RED);
    }
    cycle(); setInterval(cycle, 2600);
  }

  // DEMO 2 — terminal interlock
  const termBody = $('#term-body');
  if (termBody) {
    const script = [
      { t: 500, html: '<span class="u">$ ls -la</span>' },
      { t: 700, html: '<span class="ok">✓ safe</span> · ran normally' },
      { t: 1400, html: '<br><span class="u">$ rm -rf ./build</span>' },
      { t: 900, html: 'humsana: fatigue <b style="color:#fb7185">78%</b> · uptime 8.2h' },
      { t: 700, html: '<span class="blk">⛔ INTERLOCK ENGAGED — blocked</span>' },
      { t: 1500, html: '<br><span class="u">OVERRIDE SAFETY PROTOCOL: prod hotfix</span>' },
      { t: 900, html: '<span class="ok">✓ override logged to audit.json</span>' },
    ];
    function run() {
      termBody.innerHTML = ''; let i = 0;
      (function next() {
        if (i >= script.length) { setTimeout(run, 2600); return; }
        const step = script[i++];
        setTimeout(() => {
          const line = document.createElement('div');
          line.innerHTML = step.html + ' <span class="cursor"></span>';
          $$('.cursor', termBody).forEach(c => c.remove());
          termBody.appendChild(line); termBody.scrollTop = termBody.scrollHeight; next();
        }, step.t);
      })();
    }
    run();
  }

  // DEMO 3 — SDK json ticker
  const jState = $('#j-state');
  if (jState) {
    const jConf = $('#j-conf'), jStress = $('#j-stress'), jReady = $('#j-ready'), jLat = $('#j-lat');
    const profiles = [
      { state: '"focused"', conf: .84, stress: .32, ready: .78 },
      { state: '"hesitant"', conf: .71, stress: .55, ready: .41 },
      { state: '"ready"', conf: .90, stress: .21, ready: .88 },
      { state: '"stressed"', conf: .77, stress: .74, ready: .29 },
    ];
    let pi = 0;
    const jit = v => Math.max(0, Math.min(1, v + (Math.random() - .5) * .04)).toFixed(2);
    function upd() {
      const p = profiles[pi = (pi + 1) % profiles.length];
      jState.textContent = p.state; jConf.textContent = jit(p.conf);
      jStress.textContent = jit(p.stress); jReady.textContent = jit(p.ready);
      jLat.textContent = (16 + Math.random() * 6).toFixed(1);
    }
    upd(); setInterval(upd, 2200);
  }

  // DEMO 4 — JourneyMile interview quotes
  const jmQuote = $('#jm-quote');
  if (jmQuote) {
    const jmN = $('#jm-n');
    const items = [
      ['#012', '"Too many options. I just froze."'],
      ['#037', '"I gave up planning and booked whatever."'],
      ['#089', '"Six hours in and still unsure."'],
      ['#124', '"I wish someone could just tell me what I should do."'],
      ['#171', '"Every blog said something different."'],
    ];
    let k = 0;
    function nextQ() {
      const [n, q] = items[k = (k + 1) % items.length];
      jmQuote.style.opacity = 0;
      setTimeout(() => { jmN.textContent = n; jmQuote.textContent = q; jmQuote.style.transition = 'opacity .4s'; jmQuote.style.opacity = 1; }, 300);
    }
    nextQ(); setInterval(nextQ, 2800);
  }
})();

// ======================================================
// ASK ABOUT MY WORK — scripted, navigates to the project
// ======================================================
const AI_KB = [
  { k: ['neurosymbolic', 'why neuro', 'explainab', 'black box', 'black-box'], go: 'case-voice',
    a: "Because regulated buyers can't ship a fraud verdict they can't explain. Black-box deepfake models fail compliance. So Voice combines auditable signal-processing physics with an ML layer &mdash; you can trace <em>why</em> it flagged a voice." },
  { k: ['voice', 'deepfake', 'audio', 'swan', 'pii', 'fraud'], go: 'case-voice',
    a: "Humsana Voice catches synthetic/deepfake voices (~15ms) and PII (~10ms) <b>live in a call</b>, no transcription. Neurosymbolic, so verdicts are explainable. It's open source." },
  { k: ['team', 'led', 'manage', 'squad', 'people'], go: 'work',
    a: "As a founder I've led small, cross-functional squads end to end &mdash; discovery, architecture, build, release &mdash; and managed distributed engineering + design teams on JourneyMile across many iterations. I lead by shipping, not hierarchy." },
  { k: ['discovery', 'interview', 'customer', 'research', 'journeymile', 'user'], go: 'case-jm',
    a: "This is my core muscle. On JourneyMile I ran <b>200+ user interviews</b> and let them reframe the whole product. Discovery is the job &mdash; the roadmap lives in the user's problem." },
  { k: ['agent', 'mcp', 'claude', 'cursor', 'interlock', 'safety'], go: 'case-dev',
    a: "Yes &mdash; I built an open-source <b>MCP server</b> (on npm) that gives Claude and Cursor real-time awareness of the developer's state and gates dangerous actions when they're fatigued. Seatbelts, not autopilot." },
  { k: ['thinkhumanly', 'kids', 'education', 'book', 'children', 'companion'], go: 'thinkhumanly',
    a: "ThinkHumanly is my current co-founding project: <b>screen-free books + a companion app</b> teaching kids critical thinking and AI literacy. Two titles published. AI worked behind the scenes as leverage, while the thinking it teaches stays human." },
  { k: ['philosophy', 'principle', 'how do you', 'approach', 'believe', 'value'], go: 'philosophy',
    a: "Six principles, but the one that's really me: <b>seatbelts, not autopilot</b>. Trust comes from restraint &mdash; the best AI knows when <em>not</em> to act." },
  { k: ['trust', 'theme', 'through-line', 'through line', 'thesis', 'about you', 'who are', 'who is', 'connect'], go: 'about',
    a: "One question connects everything I build: <b>how do we make AI that improves human life instead of threatening it?</b> JourneyMile eases decision paralysis, Voice makes communication trustworthy, the interlock helps prevent bad decisions, ThinkHumanly teaches judgement. Different products, same question." },
  { k: ['technical', 'code', 'engineer', 'stack', 'build yourself', 'hands'], go: 'built',
    a: "Hands-on. Python + JavaScript, LLM workflows, MCP, real-time systems, API design; Supabase, Vercel. I take products from discovery to release myself &mdash; all three Humsana systems were built end to end." },
  { k: ['hire', 'why you', 'fit', 'stand out', 'principal', 'product engineer', 'good at'], go: 'built',
    a: "I've shipped AI products from 0&rarr;1 to production, and this site walks through how each one actually got built. Founder-mode, customer-obsessed, AI-native, and happy to prototype independently. Have a look and judge for yourself." },
  { k: ['founder', 'startup', 'company', 'experience', 'background', 'career'], go: 'work',
    a: "Three-time founder, 9+ years shipping from zero: Humsana (AI systems), ThinkHumanly (education), JourneyMile (travel, idea&rarr;MVP). Plus AI strategy work with Barings and SCAFFOLD AI. LSE / UCL / Essex." },
  { k: ['energy', 'grid', ' ev', 'cleantech', 'domain'], go: 'about',
    a: "Domain is the fast part &mdash; my edge is taking ambiguous customer problems to shipped AI products quickly, working directly with users. I ramp on a space by building in it." },
  { k: ['contact', 'email', 'reach', 'hiring', 'talk', 'available'], go: null,
    a: "Easiest is <a href='mailto:ram.natrajhen@gmail.com'>Contact</a> or <a href='https://www.linkedin.com/in/ramnatrajhen' target='_blank'>LinkedIn</a>. Working globally, open to remote." },
];
const AI_FALLBACK = { go: 'work', a: "The short version: I build AI that improves human life instead of threatening it, across voice intelligence, AI safety, behavioural inference, and education. Try asking <b>why neurosymbolic?</b>, <b>have you led teams?</b>, or <b>tell me about customer discovery</b>." };
const AI_SUGG = ["Why neurosymbolic?", "Have you led teams?", "Customer discovery?", "Why should we hire you?", "What's the through-line?"];
const SECTION_NAMES = { 'case-voice': 'Voice AI', 'case-dev': 'the interlock', 'case-jm': 'JourneyMile', 'work': 'the projects', 'thinkhumanly': 'ThinkHumanly', 'philosophy': 'my philosophy', 'about': 'About', 'built': 'Selected work' };

let aiStarted = false;
function openAI() {
  document.getElementById('ai-panel').classList.add('open');
  document.getElementById('ai-fab').style.display = 'none';
  if (!aiStarted) {
    aiStarted = true;
    const sugg = document.getElementById('ai-sugg');
    AI_SUGG.forEach(q => { const b = document.createElement('button'); b.textContent = q; b.onclick = () => { document.getElementById('ai-text').value = q; askAI(); }; sugg.appendChild(b); });
    botSay({ a: "Hi &mdash; ask me anything about what Ram has built or how he works. I'll take you to the answer." });
  }
}
function closeAI() { document.getElementById('ai-panel').classList.remove('open'); document.getElementById('ai-fab').style.display = 'flex'; }
function bubble(cls, html) {
  const b = document.getElementById('ai-body');
  const m = document.createElement('div'); m.className = 'msg ' + cls; m.innerHTML = html;
  b.appendChild(m); b.scrollTop = b.scrollHeight; return m;
}
function botSay(entry) {
  const typing = bubble('bot', '<span class="cursor" style="background:#2f6feb"></span>');
  setTimeout(() => {
    let html = entry.a;
    if (entry.go && SECTION_NAMES[entry.go]) html += `<span class="goto" onclick="jumpTo('${entry.go}')">Show me &rarr; ${SECTION_NAMES[entry.go]}</span>`;
    typing.innerHTML = html;
    document.getElementById('ai-body').scrollTop = 1e9;
  }, 420 + Math.random() * 300);
}
function jumpTo(id) {
  closeAI();
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function askAI() {
  const input = document.getElementById('ai-text');
  const q = input.value.trim(); if (!q) return;
  input.value = '';
  bubble('user', q.replace(/</g, '&lt;'));
  const lq = ' ' + q.toLowerCase();
  const hit = AI_KB.find(e => e.k.some(k => lq.includes(k)));
  botSay(hit || AI_FALLBACK);
}
