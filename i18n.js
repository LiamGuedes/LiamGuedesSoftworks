/* Shared PT/EN switcher. Portuguese lives in the HTML; English lives here. */
(() => {
const EN = {
  skip:"Skip to content", navLabel:"Main", niOpen:"Open navigation", nav1:"Services", nav2:"Projects", nav3:"Experience", nav4:"How I work", nav5:"Contact",
  avail:"I have room for new projects. Shall we talk?",
  lead:"I’m Willian Cunha, an iOS engineer with 8 years building banking apps used by millions of people. I bring the same quality, testing and accessibility to your project, from prototype to launch.",
  cta1:"Chat on WhatsApp", cta2:"See projects",
  f1:"years shipping to production", f2:"test coverage", f3:"accessibility from day one",
  svcT:"What I build for you",
  svcP:"For companies, studios and founders who need well-made software without the overhead of an agency. You talk directly to the person writing the code.",
  s1t:"Mobile apps", s1p:"Native iPhone and iPad apps in Swift and SwiftUI, or cross-platform with Flutter and React Native when that fits the budget better. App Store and Google Play release included.",
  s2t:"Websites and web apps", s2p:"Business sites, portfolios and web apps that are fast, responsive and easy to update, with SEO basics and a design shaped together with you.",
  s3t:"AI automation and products", s3p:"I automate repetitive work, plug AI models into your workflow and build AI-first products, using Claude and Claude Code to ship faster while keeping human review in the loop.",
  s4t:"Consulting and accessibility", s4p:"Architecture review, code review, automated testing and WCAG-based accessibility audits, for apps and sites everyone can use.",
  prjT:"Projects", prjP:"A selection of work that is live. Work done inside companies stays out for confidentiality.",
  fK:"Business website, freelance client",
  fP:"A website for an interior architecture studio in São Paulo. It presents the portfolio with the same calm and care the studio brings to its work, and leads visitors into a conversation.",
  fL1:"Project portfolio with full-width photos", fL2:"A five-step process page, from briefing to handover", fL3:"Direct contact by WhatsApp and email",
  fCta:"Visit Atelier Mareh", newTab:"(external site)",
  oK:"Open source", oP:"An open guide for people preparing for iOS interviews: take-home challenges from real companies, study material, an interview kit and developers worth following.", oM1:"56 stars on GitHub",
  nT:"Yours could be next", nP:"Have an app, site or automation in mind? Tell me the idea and I’ll reply with a possible path, timeline and budget range.", nCta:"Talk about your project",
  expT:"Experience that goes into your project",
  expP:"Seven years at Itaú Unibanco, from junior to tech lead, building components and journeys used across several of the bank’s apps. These numbers come from that work.",
  w1:"more conversion in flows optimized with A/B tests", w2:"less development time with reusable components", w3:"code coverage with unit and snapshot tests", w4:"bank apps using components I helped build",
  t0d:"2026 – now", t0t:"Senior iOS Engineer and freelancer", t0p:"Full-time senior iOS role, with freelance projects alongside it and dedicated time for each client.",
  t1t:"Tech Lead and iOS Engineer, junior to senior", t1p:"Technical leadership, mentoring, reusable components for several bank apps, A/B testing with Firebase and GA4, Objective-C to Swift migration and WCAG accessibility work. Currency exchange, credit cards, loans, renegotiation and payroll portability.",
  t2p:"Swift iOS apps for a major media group, AngularJS dashboards and React Native performance work.",
  t3t:"iOS and Web Developer", t3p:"Six apps delivered for different clients, plus web systems in JavaScript and Java and a hybrid Ionic app.",
  e1:"Graduate degree in Software Engineering", e2:"Graduate degree in Leadership and Strategic Management", e3:"English C1 and AI Fluency certificate",
  prcT:"How I work", prcP:"A simple process, with builds you can see and test from the first week.",
  p1t:"Conversation", p1p:"A free call to understand the problem, the audience and the deadline.",
  p2t:"Proposal", p2p:"Written scope, milestones, timeline and a fixed price.",
  p3t:"Build", p3p:"A testable build every week, with reviewed and tested code.",
  p4t:"Launch", p4p:"Release, code handover and 30 days of support for adjustments.",
  ctT:"Tell me about your project", ctP:"A few lines are enough. I reply within one business day, in English or Portuguese.", ctCta:"Message me on WhatsApp",
  copy:"Copy", copied:"Copied", copiedMsg:"Copied to clipboard", foot:"Hand-made site, no trackers.", stackT:"Technologies", eduT:"Education",
  bH1:"Well-built code for apps, websites and AI.", bRun:"Run again", bCodeAvail:"Available for freelance", bPrev:"Preview",
  bPipe:"Every project goes through the same pipeline. Scroll to run it.",
  cH1a:"Apps.", cH1b:"Websites.", cH1c:"AI.", cSub:"Built to measure by a senior engineer who answers your messages himself.",
  cOpen:"Show details", cMail:"Write an email",
  dH1:"Your next product, from prototype to launch.", dTilt:"An iPhone app and a website, the two things I build most",
  aH1:"Apps that people enjoy using.", aSub:"Hi, I'm Willian. For eight years I've been building iPhone apps used by millions of people, and now I also make websites and custom tools. You talk to me directly, from the first sketch to launch.",
  aCap1t:"Native iOS", aCap1p:"Swift and SwiftUI, with accessibility from the first screen.",
  aCap2t:"Web", aCap2p:"Fast, responsive websites that are easy to update.",
  aCap3t:"AI", aCap3p:"Automations and products with Claude, always with human review.",
  aStatement:"Eight years building apps used by millions of people. Reusable components, real tests and accessibility that now go into your project.",
  aAppsT:"Apps I have worked on", aAppsP:"Banking, insurance and food delivery apps used every day across Brazil.",
  aAppsNote:"Brands belong to their owners. Work done as an engineer, with no confidential information.",
  aItiNote:"Itaú’s digital account", aPrev:"Previous", aNext:"Next", aMore:"Learn more",
  aCtT:"Let’s talk.", aProjT:"Featured project",
  aHint:"Scroll down: the purple ring shows what a screen reader would announce. Accessibility is how I build.",
  aVoH:"heading", aVoL:"link", aVoB:"button", aVoI:"app icon", aVoG:"group",
  aSpeak:"Read aloud", aRotor:"Section rotor", aR0:"Home", aR1:"Apps",
  title:"LiamGuedes · Custom apps, websites and AI",
  desc:"Willian Cunha (LiamGuedes), senior iOS engineer with 8 years of experience. iOS and cross-platform apps, websites, AI automation and accessibility consulting, as a freelancer.",
  wa:"Hi Willian! I found your site and would like to talk about a project."
};
const PT = { copied:"Copiado", copiedMsg:"Copiado para a área de transferência",
  title:document.title, desc:(document.querySelector('meta[name=description]')||{}).content||'',
  wa:"Olá, Willian! Vi seu site e quero conversar sobre um projeto." };
const txt=[...document.querySelectorAll('[data-i18n]')];
const att=[...document.querySelectorAll('[data-i18n-attr]')];
txt.forEach(e=>{ if(!(e.dataset.i18n in PT)) PT[e.dataset.i18n]=e.textContent; });
att.forEach(e=>e.dataset.i18nAttr.split(';').forEach(p=>{const[a,k]=p.split(':');if(!(k in PT))PT[k]=e.getAttribute(a)}));
const L = { cur:'pt', dict:()=>L.cur==='en'?EN:PT, t:k=>(L.cur==='en'?EN:PT)[k]??PT[k]??'' , listeners:[] };
function set(l){
  L.cur=l; const D=L.dict();
  document.documentElement.lang = l==='en'?'en':'pt-BR';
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
