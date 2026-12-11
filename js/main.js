/* DormEase case study page */
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const el=(tag,props={},...kids)=>{const n=document.createElement(tag);for(const k in props){k in n?n[k]=props[k]:n.setAttribute(k,props[k])}n.append(...kids);return n};
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* tab helper */
const tabs=(host,labels,onPick)=>{
  const bs=labels.map((l,i)=>{const b=el('button',{type:'button',role:'tab'},l);b.onclick=()=>pick(i);host.append(b);return b});
  const pick=i=>{bs.forEach((b,j)=>{b.setAttribute('aria-selected',String(i===j));b.tabIndex=i===j?0:-1});onPick(i)};
  host.addEventListener('keydown',e=>{const k=bs.indexOf(document.activeElement);if(k<0)return;let n=k;if(e.key==='ArrowRight')n=(k+1)%bs.length;else if(e.key==='ArrowLeft')n=(k-1+bs.length)%bs.length;else return;e.preventDefault();bs[n].focus();pick(n)});
  pick(0);
};

/* ===== data ===== */
const SHOTS={
  admin:{src:'images/dormease-admin.png',kind:'web',host:'srbdormease.com',alt:'DormEase admin dashboard with summary cards, payment overview and notifications.'},
  app:{src:'images/dormease-app.png',kind:'app',alt:'DormEase mobile app home screen with current bill, pending requests, emergency hotlines and quick actions.'}
};
const ROLES=[
 {name:'administrator',shot:'admin',feats:[
  ['Dashboard','Live totals for tenants, unpaid bills, maintenance and emergencies.'],
  ['Automated water billing','Enter meter readings once and charges are split per tenant.'],
  ['Tenant & room management','Occupancy, entry/exit logs and room assignments.'],
  ['Smart report triage','Reports are sorted by type and urgency automatically.'],
  ['Role-based access','Separate permissions for admin and front desk.']
 ]},
 {name:'front desk',shot:'admin',feats:[
  ['Tenant time in/out','Search by name or room to log movement.'],
  ['Visitor logs','Verify pre-registered guests and log walk-ins.'],
  ['Emergency reports','File incidents and use a built-in hotline directory.'],
  ['Announcements','View and filter notices by priority.']
 ]},
 {name:'tenant (mobile)',shot:'app',feats:[
  ['Voice or text reports','Report maintenance issues or emergencies by speaking or typing.'],
  ['Panic alert','One tap sends an alert with the tenant’s room to staff.'],
  ['Water bill & QR payment','See the bill breakdown and upload proof of payment.'],
  ['Visitor registration','Pre-register guests and track their approval.'],
  ['Documents & announcements','Request documents, download forms and read notices.']
 ]}
];
const ISO_C=['Functional Suitability','Usability','Reliability','Performance Efficiency','Maintainability','Security'];
const ISO=[
 {label:'web app',overall:3.79,vals:[3.67,3.75,3.74,3.85,3.79,3.93]},
 {label:'mobile app',overall:3.70,vals:[3.66,3.69,3.72,3.79,3.57,3.79]}
];

/* ===== screenshot + zoom ===== */
const zoom=$('#zoom');
$('#zoomClose').onclick=()=>zoom.close();
zoom.addEventListener('click',e=>{if(e.target===zoom)zoom.close()});
const frame=(s,label)=>{
  const f=el('div',{className:'frame '+s.kind});
  if(s.kind==='web')f.append(el('div',{className:'chrome'},el('i'),el('i'),el('i'),el('span',{className:'mono'},s.host)));
  f.append(el('img',{src:s.src,alt:s.alt,loading:'lazy',decoding:'async'}));
  const b=el('button',{type:'button',className:'shotbtn'},f);
  b.setAttribute('aria-label','Enlarge '+label+' screenshot');
  b.onclick=()=>{$('#zoomImg').src=s.src;$('#zoomImg').alt=s.alt;$('#zoomCap').textContent=label;zoom.showModal()};
  return b;
};

/* ===== features ===== */
tabs($('#roleTabs'),ROLES.map(r=>r.name),i=>{
  const r=ROLES[i];
  $('#exShot').replaceChildren(frame(SHOTS[r.shot],r.name),el('p',{className:'mono shotcap'},r.shot==='app'?'tenant mobile app':'web app · '+r.name+' view'));
  $('#feats').replaceChildren(...r.feats.map(([t,d],k)=>{
    const li=el('li',{},el('span',{className:'mono'},String(k+1).padStart(2,'0')),el('div',{},el('h4',{},t),el('p',{},d)));
    li.style.animationDelay=calm?'0s':(k*50)+'ms';return li;
  }));
});

/* ===== iso ===== */
function countTo(node,to,dec=0,suffix=''){
  if(calm){node.textContent=to.toFixed(dec)+suffix;return}
  const t0=performance.now(),dur=1100;
  const step=t=>{const p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);node.textContent=(to*e).toFixed(dec)+suffix;if(p<1)requestAnimationFrame(step)};
  requestAnimationFrame(step);
}
tabs($('#isoTabs'),ISO.map(x=>x.label),i=>{
  const x=ISO[i],max=Math.max(...x.vals);
  const sc=el('b',{},'0.00');
  $('#isoScore').replaceChildren(el('span',{className:'mono'},'overall score'),sc,el('span',{className:'mono'},'/ 4.00 · strongly agree'));
  countTo(sc,x.overall,2);
  $('#isoBars').replaceChildren(...x.vals.map((v,k)=>{
    const bar=el('i');requestAnimationFrame(()=>requestAnimationFrame(()=>bar.style.width=(v/4*100)+'%'));
    const top=v===max;
    return el('div',{className:'ibar'+(top?' highest':'')},el('span',{className:'in'},ISO_C[k],...(top?[el('em',{className:'mono'},'highest')]:[])),el('div',{className:'track'},el('u',{}),bar),el('b',{},v.toFixed(2)));
  }));
});

/* ===== counters, reveal, scroll ===== */
const kpiIO=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const b=e.target;countTo(b,+b.dataset.count,+(b.dataset.dec||0),b.dataset.suffix||'');kpiIO.unobserve(b)}),{threshold:.6});
$$('[data-count]').forEach(b=>kpiIO.observe(b));
const rvIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');rvIO.unobserve(e.target)}}),{threshold:.12});
$$('.rv').forEach(n=>rvIO.observe(n));

const navA=$$('nav ul a'),secs=navA.map(a=>$(a.getAttribute('href')));
const onScroll=()=>{
  const h=document.documentElement;
  $('.bar').style.setProperty('--sp',String(scrollY/Math.max(1,h.scrollHeight-innerHeight)));
  let cur=-1;secs.forEach((s,i)=>{if(s&&s.getBoundingClientRect().top<innerHeight*.4)cur=i});
  navA.forEach((a,i)=>a.classList.toggle('on',i===cur));
};
addEventListener('scroll',onScroll,{passive:true});onScroll();