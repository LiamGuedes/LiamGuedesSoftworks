/* Shared PT/EN switcher. Portuguese lives in the HTML; English lives here. */
(() => {
const EN = {
  icK:"Education project",
  skip:"Skip to content", navLabel:"Main", niOpen:"Open navigation", nav1:"Services", nav2:"Projects", nav6:"Education", pjP:"Websites and apps built with the same care, from the first sketch to launch.", pjPrev:"Previous project", pjNext:"Next project", soonL:"Coming soon", soonT:"Your project", soonP:"The next item in this carousel could be your website or app. Tell me your idea.", soonC:"Talk about my project", nav3:"Experience", nav4:"How I work", nav5:"Contact",
  avail:"Shall we talk?",
  lead:"I’m Willian Cunha, an iOS engineer with 9 years building banking apps used by millions of people. I bring the same quality, testing and accessibility to your project, from prototype to launch.",
  cta1:"Chat on WhatsApp", cta2:"See projects",
  f1:"years shipping to production", f2:"test coverage", f3:"accessibility from day one",
  prjT:"Projects", prjP:"A selection of work that is live. Work done inside companies stays out for confidentiality.",
  fK:"Business website, freelance client",
  fP:"A website for an interior architecture studio in São Paulo. It presents the portfolio with the same calm and care the studio brings to its work, and leads visitors into a conversation.",
  fL1:"Project portfolio with full-width photos", fL2:"A five-step process page, from briefing to handover", fL3:"Direct contact by WhatsApp and email",
  fCta:"Visit Atelier Mareh", newTab:"(external site)",
  oK:"Open source", oP:"An open guide for people preparing for iOS interviews: take-home challenges from real companies, study material, an interview kit and developers worth following.", oM1:"57 stars on GitHub",
  nT:"Yours could be next", nP:"Have an app, site or automation in mind? Tell me the idea and I’ll reply with a possible path, timeline and budget range.", nCta:"Talk about your project",
  expT:"Experience that goes into your project",
  expP:"From Itaú to Visa: reusable components, real tests, accessibility and AI in development. These numbers come from that work.",
  n1:"years of experience, since 2017", n2:"smaller: the iti app after the move to MVVM", n3:"of features delivered accessibly, following WCAG AA", n4:"test coverage, from Itaú to Visa", n5:"days between one shipped feature and the next, at Visa", n6:"faster with AI agents, at Domino’s", w1:"more conversion in flows optimized with A/B tests", w2:"less development time with reusable components", w3:"code coverage with unit and snapshot tests", w4:"bank apps using components I helped build",
  t0d:"2026 – now", t0t:"AI Engineer", t0p:"Full time, as an iOS developer on projects for global clients: Domino’s, Porto and Visa, with AI to speed up the work.", bubL:"Apps",
  t1t:"Tech Lead", t1p:"Technical leadership and mentoring on bank apps: reusable components, A/B testing, Objective-C to Swift migration and WCAG accessibility. Currency exchange, cards and loans.",
  t2p:"iOS apps in Swift for Globo, AngularJS dashboards and React Native performance. On Globoplay, a refactor of an internal sponsorship tool.",
  t3t:"iOS and Web Developer", t3p:"Six apps for different clients, web systems in JavaScript and Java and a hybrid Ionic app.",
  e1:"Graduate degree in Software Engineering and Architecture, 2023", e2:"Graduate degree in Leadership and Strategic Management, 2026", e3:"English B2 certificate, 2026", cert:"View certificate", eFa:"Technologist degree in Systems Analysis and Development, 2020", eEb:"UX Design Bootcamp, 2023", eduH:"Education",
  prcT:"How I work", prcP:"Choose how you want to work with me and see each step, one by one.",
  sCt:"Consultant", sCp:"For anyone with an idea who wants the finished product, from the first requirement to launch.",
  k1t:"Feature refinement", k1p:"I turn a loose idea into a clear requirement with acceptance criteria.", k1c1:"Requirements", k1d1:"the right questions before any code is written.", k1c2:"Criteria", k1d2:"what “done” means, in real cases.", k1c3:"Risks", k1d3:"doubts and dependencies raised early.", k1c4:"AI", k1d4:"an agent summarizes the context and flags gaps, and I check it.",
  k2t:"Architecture design", k2p:"I define the app architecture before coding and record the reasoning behind each decision.", k2c1:"Layers", k2d1:"MVVM and Clean Architecture, with independent modules.", k2c2:"Contracts", k2d2:"clear interfaces between layers and modules.", k2c3:"Decisions", k2d3:"alternatives compared and recorded in diagrams the team can look up.", k2c4:"AI", k2d4:"I use AI to propose and review architecture alternatives, and I validate each one.", 
  k3t:"Task breakdown", k3p:"I split the work into small, estimated deliveries in the right order.", k3c1:"Tasks", k3d1:"small and independent.", k3c2:"Order", k3d2:"what unblocks the rest comes first.", k3c3:"Estimates", k3d3:"realistic deadlines, with room for surprises.", k3c4:"AI", k3d4:"agents turn the spec into tasks ready for the board.",
  k4t:"Development", k4p:"Clean, tested code that is easy to review, at the team’s pace.", k4c1:"Code", k4d1:"Swift and SwiftUI, plus Objective-C to Swift migration in bank apps.", k4c2:"Pull requests", k4d2:"small and easy to review.", k4c3:"Skills", k4d3:"custom skills and agents that follow the project’s standards.", k4c4:"AI", k4d4:"I build and refactor up to 20x faster, always reviewed by me.",
  k5t:"Accessibility testing", k5p:"Every screen is checked so everyone can use it.", k5c1:"WCAG", k5d1:"AA criteria on screen and in code, as in the bank apps.", k5c2:"VoiceOver", k5d2:"screen reader and Dynamic Type.", k5c3:"Automation", k5d3:"accessibility tests in the pipeline.", k5c4:"AI", k5d4:"agents scan the screens for issues, and I confirm each one.",
  k6t:"Manual testing", k6p:"I walk the flows like a user, on the devices and versions that matter.", k6c1:"Flows", k6d1:"main path and edge cases.", k6c2:"Devices", k6d2:"screen sizes and iOS versions.", k6c3:"Reports", k6d3:"scripts and bugs written so the team can reproduce them.", k6c4:"AI", k6d4:"I generate scripts and test cases from the spec.",
  sWt:"Worker", sWp:"For companies that need a senior engineer inside the team. I use AI at every step, with custom skills and agents, to work up to 20x faster.",
  wsWay:"Way of working", wsPrev:"Previous step", wsNext:"Next step", wsPlay:"Play steps", wsPause:"Pause steps", wsOf:"Step {n} of {t}",
  p1t:"Initial conversation", p1p:"A free call to talk about the project and gather the requirements.", p1c1:"Requirements", p1d1:"what the product needs to do, and for whom.", p1c2:"Deadline", p1d2:"when you need it.", p1c3:"Packages", p1d3:"what each one includes and how much it costs.",
  p2t:"Proposal", p2p:"After analyzing the requirements, I deliver the package cost with each price listed separately.", p2c1:"Product", p2d1:"what will be built.", p2c2:"Service", p2d2:"my work on the project.", p2c3:"Third-party services", p2d3:"outside costs, such as app stores and servers.",
  p3t:"Design", p3p:"Together we choose how the product will look and behave.", p3c1:"References", p3d1:"products and styles you like.", p3c2:"Palettes", p3d2:"the colors of the brand and the interface.", p3c3:"Design system", p3d3:"the components and rules that keep everything consistent.", p3c4:"Branding", p3d4:"the identity your audience will recognize.",
  p4t:"Build", p4p:"You follow the project closely, from the first card to the last.", p4c1:"Kanban board", p4d1:"every feature of your product, in one place.", p4c2:"Exclusive chat", p4d2:"talk directly to me, with all the project artifacts at hand.", p4c3:"Real time", p4d3:"status and deadlines always in view.",
  p5t:"MVP", p5p:"I deliver the first version you can start using.", p5c1:"Essentials", p5d1:"the main features, already working.", p5c2:"Real use", p5d2:"what you learn by using it guides what comes next.",
  p6t:"Beta", p6p:"I present the entire product or service.", p6c1:"How to use it", p6d1:"I show you each part and how it works.", p6c2:"Live testing", p6d2:"you try everything before the launch.",
  p7t:"Launch", p7p:"The product goes live and becomes yours.", p7c1:"Release", p7d1:"the product available to your audience.", p7c2:"Code", p7d2:"handed over to you.", p7c3:"Support", p7d3:"30 days for adjustments.",
  ctT:"Tell me about your project", ctP:"A few lines are enough. I reply within one business day, in English or Portuguese.", ctCta:"Message me on WhatsApp",
  copy:"Copy", copied:"Copied", copiedMsg:"Copied to clipboard", foot:"All rights reserved. Developed by Willian Guedes.", ftHome:"Home", ftNav:"Quick links", ftSoc:"Social media",
  stackT:"Technologies", eduT:"Education",
  bH1:"Well-built code for apps, websites and AI.", bRun:"Run again", bCodeAvail:"Available for freelance", bPrev:"Preview",
  bPipe:"Every project goes through the same pipeline. Scroll to run it.",
  cH1a:"Apps.", cH1b:"Websites.", cH1c:"AI.", cSub:"Built to measure by a senior engineer who answers your messages himself.",
  cOpen:"Show details", cMail:"Write an email",
  dH1:"Your next product, from prototype to launch.", dTilt:"An iPhone app and a website, the two things I build most",
  aH1:"Building apps people love to use.", aSub:"An app, a website or even a spreadsheet: I turn your idea into a solution tailored to your business.",
  svLabel:"Services", bT:"From app to spreadsheet", bP:"iPhone, iPad, Mac, Apple Watch, websites, systems and AI, built by the same person from start to finish.",
  aCap1t:"Native iOS", aCap1p:"Swift and SwiftUI, with accessibility from the first screen.",
  aCap2t:"Web", aCap2p:"Fast, responsive websites that are easy to update.",
  aCap3t:"AI", aCap3p:"Automations and products with Claude, always with human review.",
  aAppsT:"Apps I have worked on", aAppsP:"Nine years building banking, insurance, food delivery and payments apps, used by millions of people in Brazil and abroad. Click an app to see what I did.",
  aAppsNote:"Brands belong to their owners. Work done as an engineer, with no confidential information.",
  aItiNote:"Itaú’s digital account", aMore:"Learn more",
  aCtT:"Let’s talk.", aProjT:"Real work, delivered",
  aHint:"Scroll down: the purple ring shows what a screen reader would announce. Accessibility is how I build.",
  aVoH:"heading", aVoL:"link", aVoB:"button", aVoI:"app icon", aVoG:"group",
  aSpeak:"Read aloud", aRotor:"Section rotor", aR0:"Home", aR1:"Apps",
  title:"LiamGuedes · Custom apps, websites and AI",
  desc:"Willian Cunha (LiamGuedes), senior iOS engineer with 9 years of experience. iOS and cross-platform apps, websites, AI automation and accessibility consulting, as a freelancer.",
  wa:"Hi Willian! I found your site and would like to talk about a project."
};
const PT = { wsPlay:"Reproduzir etapas", wsPause:"Pausar etapas", wsOf:"Etapa {n} de {t}", copied:"Copiado", copiedMsg:"Copiado para a área de transferência",
  title:document.title, desc:(document.querySelector('meta[name=description]')||{}).content||'',
  wa:"Olá, Willian! Vi seu site e quero conversar sobre um projeto." };
const txt=[...document.querySelectorAll('[data-i18n]')];
const att=[...document.querySelectorAll('[data-i18n-attr]')];
txt.forEach(e=>{ if(!(e.dataset.i18n in PT)) PT[e.dataset.i18n]=e.textContent; });
att.forEach(e=>e.dataset.i18nAttr.split(';').forEach(p=>{const[a,k]=p.split(':');if(!(k in PT))PT[k]=e.getAttribute(a)}));
const L = { cur:'pt', dict:()=>L.cur==='en'?EN:PT, t:k=>(L.cur==='en'?EN:PT)[k]??PT[k]??'' , listeners:[] };
function set(l){
  L.cur=l; const D=L.dict();
  document.documentElement.lang = l==='en'?'en-US':'pt-BR';
  txt.forEach(e=>{const v=D[e.dataset.i18n]; if(v!=null) e.textContent=v;});
  att.forEach(e=>e.dataset.i18nAttr.split(';').forEach(p=>{const[a,k]=p.split(':'); if(D[k]!=null) e.setAttribute(a,D[k]);}));
  document.title=D.title;
  const m=document.querySelector('meta[name=description]'); if(m) m.content=D.desc;
  document.querySelectorAll('a.wa').forEach(a=>a.href='https://wa.me/5511960621061?text='+encodeURIComponent(D.wa));
  document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed', String(b.dataset.lang===l)));
  try{localStorage.setItem('lang',l)}catch(e){}
  L.listeners.forEach(f=>f(l));
}
document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>set(b.dataset.lang)));
const live=document.getElementById('live');
document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{
  try{ await navigator.clipboard.writeText(b.dataset.copy); b.textContent=L.t('copied'); if(live) live.textContent=L.t('copiedMsg');
       setTimeout(()=>{b.textContent=L.t('copy')},1800);
  }catch(e){ const a=b.parentElement.querySelector('a'); if(a) a.focus(); }
}));
const y=document.getElementById('yr'); if(y) y.textContent=new Date().getFullYear();
L.set=set; L.on=f=>L.listeners.push(f);
window.LG=L;
let saved=null; try{saved=localStorage.getItem('lang')}catch(e){}
const q=new URLSearchParams(location.search).get('lang');
set(q==='en'||q==='pt'?q:saved||((navigator.language||'pt').toLowerCase().startsWith('pt')?'pt':'en'));
})();
