if("scrollRestoration" in history)history.scrollRestoration="manual";
const PHOTO_SRC="";
const ABOUT_PHOTOS=["",""];
const RESUME_URL="images/Amilia Tanajura - Resume.pdf";
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const el=(tag,props={},...kids)=>{const n=document.createElement(tag);for(const k in props){k in n?n[k]=props[k]:n.setAttribute(k,props[k])}n.append(...kids);return n};
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(hover:hover)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const root=document.documentElement;
const toast=$('#toast');
const say=m=>{toast.textContent=m;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2400)};

const DEMO_NOTE="This is a demo site only. It has no functioning backend.";

const dormShots=[
  {kind:'web',src:'images/dormease-admin.png',label:'Dashboard',host:'srbdormease.com',alt:'DormEase admin page for managing the dormitory.'},
  {kind:'web',src:'images/dormease-web.png',label:'Announcements',host:'srbdormease.com',alt:'DormEase website home page for Sanctissimo Rosario Ladies Dormitory, with the headline "Your home away from home" and a photo of the dormitory entrance.'},
  {kind:'app',src:'images/dormease-app.png',label:'Mobile app',alt:'DormEase mobile app home screen showing a resident greeting, current bill, pending requests, emergency hotlines and quick actions for maintenance, emergency report, water bill and visitor registration.'}
];

const cfgShots=[
  {kind:'web',src:'images/cfg-web.png',label:'Website',host:'amiliadanielle.github.io/cfg-demo',alt:'Camp Flog Gnaw demo website home page showing event details and limited merch drops.'},
  {kind:'web',src:'images/cfg-web-2.png',label:'Tickets',host:'amiliadanielle.github.io/cfg-demo',alt:'Camp Flog Gnaw demo website preview showing event details.'},
  {kind:'web',src:'images/cfg-web-3.png',label:'Merch',host:'amiliadanielle.github.io/cfg-demo',alt:'Camp Flog Gnaw demo website merch page showing limited merch drops.'}
];

const breauxShots=[
  {kind:'web',src:'images/breaux-web.png',label:'Home',host:'amiliadanielle.github.io/breaux-records-demo',alt:'Breaux Records demo website home page showing best sellers and fresh vinyl drops.'},
  {kind:'web',src:'images/breaux-web-2.png',label:'Shop',host:'amiliadanielle.github.io/breaux-records-demo',alt:'Breaux Records demo website catalog with a search bar showing live suggestions.'},
  {kind:'web',src:'images/breaux-web-3.png',label:'Cart',host:'amiliadanielle.github.io/breaux-records-demo',alt:'Breaux Records demo website cart with a promo code field and checkout button.'}
];

const projects=[
 {name:'DormEase',role:'Web Developer',url:'https://github.com/9rzaaa/DormEase.git',site:'https://srbdormease.com',caseStudy:'dormease.html',text:'A web and mobile dormitory management system. It was built as our thesis project and as a functional system for Sanctissimo Rosario Ladies Dormitory in Sampaloc, Manila.',note:'',stack:[["Languages","PHP, JavaScript, HTML, CSS"],["Backend","Laravel 13"],["Database","MySQL (Railway)"],["Mobile","React Native with Expo"]]},
 {name:'Camp Flog Gnaw',role:'',url:'https://github.com/amiliadanielle/CI4-Camp-Flog-Gnaw/tree/development',site:'https://amiliadanielle.github.io/cfg-demo/',text:'A storefront and content hub inspired by the Camp Flog Gnaw festival, where fans can explore event details, browse limited merch drops, and sign up or log in to manage their account. The repository also includes an admin dashboard for managing booths, singers and tickets, with create, edit and delete actions backed by a MySQL database.',note:'This website is a demo site only. It is a front-end prototype with no functioning backend. The tools listed below are from the full repository, which includes the backend.',stack:[["Languages","PHP, JavaScript, HTML, CSS"],["Backend","CodeIgniter 4 (PHP 8.3)"],["Database","MySQL 8"],["Frontend","Tailwind CSS, Font Awesome, Google Fonts"],["Tooling","Docker, Nginx, Composer, PHPUnit"]]},
 {name:'Breaux Records',role:'',url:'https://github.com/amiliadanielle/breaux-records-demo.git',site:'https://amiliadanielle.github.io/breaux-records-demo/',text:'A demo vinyl record shop where visitors can browse best sellers and fresh drops, search with live suggestions, add records to a cart, apply a promo code and go through a simulated checkout. Sign up and log in work in the browser only.',note:DEMO_NOTE,stack:[["Languages","HTML, CSS, JavaScript"],["Backend","None (front-end prototype)"],["Storage","Browser localStorage"],["Hosting","GitHub Pages"]]}
];

const CREDLY_LINKS={
 'Cisco Certified Support Technician Cybersecurity (CCST Cybersecurity)': 'https://www.credly.com/badges/4bbdb0cd-96ff-48c6-944c-3862f9fe01ae',
 'Network Security Support Technician': 'https://www.credly.com/badges/d2257e3e-8a9e-4de5-89cd-376540f29941',
 'CyberOps Associate': 'https://www.credly.com/badges/3f267252-4922-4e68-abe5-83f5aeb97b48',
 'PMI Project Management Ready™': 'https://www.credly.com/badges/ffe7370b-dfc8-45c0-9fb0-8d16839252dc',
 'DevNet Associate': 'https://www.credly.com/badges/be93b346-b5a0-47a4-943b-e91abf5f6928',
 'Linux Essentials': 'https://www.credly.com/badges/99483ed9-96eb-4a2f-8583-4aa5a060c138',
 'CCNA: Enterprise Networking, Security, and Automation': 'https://www.credly.com/badges/4e7a5d16-1ccc-407f-8135-fdc5af8bbf42',
 'CCNA: Switching, Routing, and Wireless Essentials': 'https://www.credly.com/badges/6c7e2979-32d2-4b31-819c-68b02472edb0',
 'IT Specialist: Python': 'https://www.credly.com/badges/d4d65dca-fe05-4101-8e23-decf15722917',
 'Cisco Certified Support Technician Networking (CCST Networking)': 'https://www.credly.com/badges/fd991e00-8720-4ea9-ac3f-d24db2f5f9f1',
 'CCNA: Introduction to Networks': 'https://www.credly.com/badges/6c67747a-89b3-479d-bc51-23f75e287cfe'
};

const CERT_INFO={
 'Cisco Certified Support Technician Cybersecurity (CCST Cybersecurity)': ["Entry-level certification covering cybersecurity fundamentals.", ["Security principles", "Network security", "Endpoint security", "Risk management", "Incident handling"]],
 'Network Security Support Technician': ["Credential focused on supporting and protecting networks.", ["Network security", "Threats and vulnerabilities", "Access control", "Firewalls"]],
 'CyberOps Associate': ["Covers monitoring, detecting and responding to security threats in a security operations center.", ["Security monitoring", "Intrusion analysis", "Incident response"]],
 'PMI Project Management Ready™': ["Entry-level certification in project management fundamentals.", ["Project basics", "Predictive methods", "Agile", "Business analysis"]],
 'DevNet Associate': ["Covers software development and automation for networks and applications.", ["APIs", "Python", "Network automation", "Application security"]],
 'Linux Essentials': ["Covers the fundamentals of the Linux operating system and open source.", ["Command line", "File system", "Permissions", "Open source"]],
 'CCNA: Enterprise Networking, Security, and Automation': ["Third CCNA course, on enterprise network design, security and automation.", ["OSPF", "ACLs", "NAT", "WAN", "Automation"]],
 'CCNA: Switching, Routing, and Wireless Essentials': ["Second CCNA course, on switching, routing and wireless networks.", ["VLANs", "Inter-VLAN routing", "STP", "EtherChannel", "WLAN"]],
 'IT Specialist: Python': ["Certifies foundational Python programming skills.", ["Data types", "Control flow", "Functions", "Error handling"]],
 'Cisco Certified Support Technician Networking (CCST Networking)': ["Entry-level certification covering networking fundamentals.", ["Networking concepts", "IP addressing", "Cabling", "Troubleshooting"]],
 'CCNA: Introduction to Networks': ["First CCNA course, on the basics of how networks work.", ["OSI and TCP/IP", "Ethernet", "IPv4 and IPv6", "Subnetting"]]
};

const cert=(name,date,org='',expires='',id='',url='',about='',skills=[])=>({name,date,org,expires,id,url,about,skills});
const certs=[
 cert('Cisco Certified Support Technician Cybersecurity (CCST Cybersecurity)','November 27, 2026','Cisco'),
 cert('Network Security Support Technician','November 26, 2026'),
 cert('CyberOps Associate','November 25, 2026','Cisco'),
 cert('PMI Project Management Ready™','March 16, 2026','Project Management Institute (PMI)'),
 cert('DevNet Associate','March 16, 2026','Cisco'),
 cert('Linux Essentials','December 16, 2025'),
 cert('CCNA: Enterprise Networking, Security, and Automation','December 16, 2025','Cisco'),
 cert('CCNA: Switching, Routing, and Wireless Essentials','March 26, 2025','Cisco'),
 cert('IT Specialist: Python','February 12, 2025','Certiport'),
 cert('Cisco Certified Support Technician Networking (CCST Networking)','February 10, 2025','Cisco','Lifetime'),
 cert('CCNA: Introduction to Networks','November 21, 2024','Cisco')
];

/* ===== Loading page: number only, matched to the site ===== */
(()=>{
  const old=document.getElementById('pre');
  if(old)old.remove();

  const box=document.createElement('div');
  box.setAttribute('role','status');
  box.setAttribute('aria-label','Loading');
  /* uses your site's variables; covers the whole screen, including the nav (z 50) */
  box.style.cssText="position:fixed;inset:0;z-index:100;display:flex;align-items:center;justify-content:flex-start;padding:0 20px 0 max(20px,9vw);background:#F4F4F0;color:#0A0A09;font:400 clamp(4rem,10vw,9rem)/1 var(--sans);font-variant-numeric:tabular-nums;transition:transform 1.1s cubic-bezier(.77,0,.18,1)";
  const num=document.createElement('span'),pct=document.createElement('span'),wrap=document.createElement('div');
  num.textContent='00';
  pct.textContent='%';
  pct.style.cssText='font-size:.3em;margin-left:.2em';
  const label=document.createElement('div');
  label.textContent='loading...';
  label.style.cssText='font-size:11px;line-height:1;margin-bottom:28px;color:#6B6B66';
  wrap.append(label,num,pct);
  box.append(wrap);
  /* black layer behind the white one, so the slide-up is easy to see */
  const trail=document.createElement('div');
  trail.setAttribute('aria-hidden','true');
  trail.style.cssText="position:fixed;inset:0;z-index:100;background:#0A0A09;transition:transform 1.1s cubic-bezier(.77,0,.18,1) .22s";
  document.body.append(trail,box);

  const dur=calm?1:1600,t0=performance.now();
  (function tick(now){
    const k=Math.max(0,Math.min(1,(now-t0)/dur));
    num.textContent=String(Math.round(100*(1-Math.pow(1-k,2)))).padStart(2,'0');
    if(k<1)return requestAnimationFrame(tick);
    /* arriving with a hash (e.g. index.html#work from the case study): land on that section before the loader lifts */
    const target=location.hash.length>1&&document.querySelector(location.hash);
    if(target)target.scrollIntoView({behavior:'instant',block:'start'});
    setTimeout(()=>{
      [box,trail].forEach(n=>{
        n.style.transform='translateY(-101%)';
        n.style.pointerEvents='none';
      });
      setTimeout(()=>document.body.classList.add('go'),600); /* landing animates in as it is uncovered */
      setTimeout(()=>{box.remove();trail.remove()},1400);
    },250);
  })(t0);
})();

$$('[data-split]').forEach(h=>{
  const t=h.textContent;h.textContent='';
  t.split(' ').forEach(word=>{const w=el('span',{className:'w'});[...word].forEach(c=>w.append(el('span',{},c)));h.append(w)});
});
const hio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');hio.unobserve(e.target)}}),{threshold:.5});
$$('[data-split]').forEach(h=>hio.observe(h));

const fmt=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'Asia/Manila'});
const clock=()=>{const t=fmt.format(new Date());$('#clock').textContent=t;$('#clock2').textContent=t};
clock();setInterval(clock,15000);

function makeSlot(zone,key,mark,alt,built){
  const img=el('img',{alt,hidden:true});
  const pick=el('button',{type:'button',className:'btn sm'},'Add photo');
  const hint=el('span',{className:'hint mono'},'or drop an image here');
  const ph=el('div',{className:'ph'},el('b',{},mark),pick,hint);
  const change=el('button',{type:'button',className:'btn sm'},'Change');
  const remove=el('button',{type:'button',className:'btn sm'},'Remove');
  const tools=el('div',{className:'tools',hidden:true},change,remove);
  const file=el('input',{type:'file',accept:'image/*',hidden:true});
  zone.append(img,ph,tools,file);
  const show=src=>{img.hidden=!src;ph.hidden=!!src;tools.hidden=!src||!!built;if(src)img.src=src;else img.removeAttribute('src')};
  const fail=()=>{hint.textContent='That file didn’t open. Try a JPG or PNG.'};
  const load=f=>{
    if(!f)return;
    if(!f.type.startsWith('image/'))return fail();
    const rd=new FileReader();
    rd.onload=()=>{const i=new Image();i.onload=()=>{const k=Math.min(1,1100/Math.max(i.width,i.height)),c=el('canvas',{width:Math.round(i.width*k),height:Math.round(i.height*k)});c.getContext('2d').drawImage(i,0,0,c.width,c.height);const d=c.toDataURL('image/jpeg',.87);show(d);store.set(key,d)};i.onerror=fail;i.src=rd.result};
    rd.readAsDataURL(f);
  };
  pick.onclick=change.onclick=()=>file.click();
  file.onchange=()=>{load(file.files[0]);file.value=''};
  remove.onclick=()=>{store.del(key);show('')};
  if(!built){
    ['dragover','dragenter'].forEach(t=>zone.addEventListener(t,e=>{e.preventDefault();zone.classList.add('drag')}));
    zone.addEventListener('dragleave',()=>zone.classList.remove('drag'));
    zone.addEventListener('drop',e=>{e.preventDefault();zone.classList.remove('drag');load(e.dataTransfer.files[0])});
  }
  show(built||store.get(key));
}

const STRIP_PHOTO="images/photo-strip.jpg";
for(let i=0;i<12;i++)$('#reel').append(el('div',{},el('img',{src:STRIP_PHOTO,alt:''})));

(()=>{
  const c=document.createElement('canvas'),x=c.getContext('2d'),o=document.createElement('canvas'),ox=o.getContext('2d'),p=document.createElement('canvas'),pc=p.getContext('2d'),R=(a,b)=>a+Math.random()*(b-a);
  c.id='bgfx';c.setAttribute('aria-hidden','true');document.body.append(c);
  let w,h,tw,th,img,buf,pat,next=0,ph=0;
  p.width=8;p.height=1;
  [[.012,255],[.006,255],[0,0],[.012,0],[.016,0],[.01,0],[0,0],[.006,255]].forEach((k,i)=>{pc.fillStyle='rgba('+k[1]+','+k[1]+','+k[1]+','+k[0]+')';pc.fillRect(i,0,1,1)});
  function draw(){
    for(let i=0;i<buf.length;i++){const s=(Math.random()-.5)*2,v=s>0?255:0,a=Math.abs(s)*5|0;buf[i]=a<<24|v<<16|v<<8|v}
    ox.putImageData(img,0,0);
    x.clearRect(0,0,w,h);x.imageSmoothingEnabled=true;x.drawImage(o,0,0,w,h);
    if(Math.random()<.3)ph=R(0,8);
    x.save();x.globalAlpha=R(.6,1);x.translate(ph,0);x.fillStyle=pat;x.fillRect(-8,0,w+16,h);x.restore();
  }
  function size(){w=innerWidth;h=innerHeight;c.width=w;c.height=h;pat=x.createPattern(p,'repeat');tw=Math.ceil(w/6);th=Math.ceil(h/18);o.width=tw;o.height=th;img=ox.createImageData(tw,th);buf=new Uint32Array(img.data.buffer);draw()}
  new ResizeObserver(size).observe(document.documentElement);
  if(!calm)(function loop(t){if(buf&&!document.hidden&&t>next){next=t+R(60,350);draw()}requestAnimationFrame(loop)})(0);
})();

const worksEl=$('#works');

const shotBox=el('dialog',{className:'modal shotbox'});
const shotImg=el('img',{alt:''});
const shotCap=el('span',{className:'mono'});
const shotClose=el('button',{className:'xbtn',type:'button'},'×');
shotClose.setAttribute('aria-label','Close');
shotBox.append(el('div',{className:'mbar'},shotCap,shotClose),el('div',{className:'shotview'},shotImg));
document.body.append(shotBox);
shotClose.onclick=()=>shotBox.close();
shotBox.addEventListener('click',e=>{if(e.target===shotBox)shotBox.close()});
shotBox.addEventListener('close',()=>shotImg.removeAttribute('src'));
const openShot=s=>{shotImg.src=s.src;shotImg.alt=s.alt;shotCap.textContent=s.label;shotBox.showModal()};
const shotFig=s=>{
  const img=el('img',{src:s.src,alt:s.alt,loading:'lazy',decoding:'async'});
  const frame=el('div',{className:'frame '+s.kind});
  if(s.kind==='web')frame.append(el('div',{className:'chrome'},el('i'),el('i'),el('i'),el('span',{className:'mono'},s.host||'')));
  frame.append(img);
  const btn=el('button',{type:'button',className:'shotbtn',onclick:()=>openShot(s)},frame);
  btn.setAttribute('aria-label','Enlarge '+s.label+' screenshot');
  const fig=el('figure',{className:'shotfig '+s.kind},btn,el('figcaption',{className:'mono'},s.label));
  img.onerror=()=>{
    fig.hidden=true;
    const grid=fig.parentElement;
    if(grid&&[...grid.children].every(c=>c.hidden))grid.parentElement.hidden=true;
  };
  return fig;
};

/* ===== Selected works: first screenshot + details for every project ===== */
const projShots=[dormShots,cfgShots,breauxShots];

projects.forEach((p,i)=>{
  const list=projShots[i]||[];

  const stage=el('div',{className:'pshow'});
  const thumbs=el('div',{className:'pthumbs'});
  const show=k=>{
    stage.replaceChildren(shotFig(list[k]));
    [...thumbs.children].forEach((t,j)=>t.setAttribute('aria-pressed',String(j===k)));
  };
  if(list.length>1){
    list.forEach((s,k)=>thumbs.append(el('button',{type:'button',className:'pthumb',onclick:()=>show(k)},s.label.toLowerCase())));
  }
  if(list.length)show(0);
  const media=el('div',{className:'pmedia'},stage,...(list.length>1?[thumbs]:[]));

  const info=el('div',{className:'pinfo'},
    el('span',{className:'pnum mono'},String(i+1).padStart(3,'0')+(p.role?'  /  '+p.role.toLowerCase():'')),
    el('h3',{className:'pname'},p.name.toLowerCase()),
    el('p',{className:'ptext'},p.text),
    ...(p.note?[el('p',{className:'pnote mono'},'Note: '+p.note)]:[]),
    el('dl',{className:'stackinfo'},...p.stack.map(([k,v])=>el('div',{},el('dt',{className:'mono'},k.toLowerCase()),el('dd',{},v)))),
    el('div',{className:'row',style:'margin:0'},
      el('a',{className:'btn',href:p.url,target:'_blank',rel:'noopener'},'view repository ↗'),
      ...((p.site||'').trim()?[el('a',{className:'btn solid',href:p.site.trim(),target:'_blank',rel:'noopener'},'visit website ↗')]:[]),
      ...(p.caseStudy?[el('a',{className:'btn',href:p.caseStudy},'view case study →')]:[])
    )
  );

  worksEl.append(el('li',{className:'rv pcard'},media,info));
});

const iconKeys=['all','fe','be','lang','tools','office'];
const allItems=stack.flatMap(g=>g[2]);
const cats=[['All tools',allItems],...stack.map(([t,pr,it])=>[t,it])];
const showCat=k=>{
  $$('.cat').forEach((b,n)=>b.setAttribute('aria-selected',String(n===k)));
  $('#tiles').replaceChildren(...cats[k][1].map(([name,svg],n)=>{const mark=el('i');mark.innerHTML=svg;const t=el('div',{className:'tile'},mark,el('span',{},name));t.style.animationDelay=(n*28)+'ms';return t}));
};
cats.forEach(([title,items],k)=>{
  const ic=el('i');ic.innerHTML=catIcons[iconKeys[k]];
  const b=el('button',{className:'cat',type:'button',role:'tab'},ic,el('span',{},title),el('em',{},String(items.length)));
  b.onclick=()=>showCat(k);
  $('#cats').append(el('li',{},b));
});
showCat(0);

const credEl=$('#creds'),modal=$('#modal');
let current=0;
const yearOf=c=>c.date.slice(-4);
const sealText=org=>{
  if(!org)return '★';
  const p=org.match(/\(([^)]+)\)/);if(p)return p[1];
  return org.length<=6?org.toUpperCase():org.split(/\s+/).map(w=>w[0]).join('').slice(0,3).toUpperCase();
};
const shortName=n=>n.replace(/^Cisco Certified Support Technician /,'CCST ').replace(/^CCNA: /,'CCNA · ');
function fillCert(i){
  const T=(sel,v)=>{const n=$(sel);if(n)n.textContent=v;return n};
  const H=(sel,hide)=>{const n=$(sel);if(n)n.hidden=hide};
  current=(i+certs.length)%certs.length;
  const c=certs[current];
  T('#mCount',String(current+1).padStart(2,'0')+' / '+String(certs.length).padStart(2,'0'));
  T('#mName',c.name);
  T('#mOrg',c.org||'Certification');
  T('#mSeal',sealText(c.org));
  T('#mYear',yearOf(c));
  const info=CERT_INFO[c.name]||['',[]],about=c.about||info[0];
  T('#mAbout',about);H('#mAbout',!about);
  const facts=[['Issued',c.date],['Expires',c.expires],['Credential ID',c.id]].filter(f=>f[1]);
  const fe=$('#mFacts');if(fe){fe.replaceChildren(...facts.map(([k,v])=>el('div',{},el('dt',{className:'mono'},k),el('dd',{},v))));fe.hidden=!facts.length}
  const skills=c.skills.length?c.skills:info[1];
  const se=$('#mSkills');if(se)se.replaceChildren(...skills.map(s=>el('span',{className:'pill mono'},s)));
  H('#mSkillsWrap',!skills.length);
  const v=$('#mVerify'),url=(CREDLY_LINKS[c.name]||c.url).trim(),ok=/^https:\/\//.test(url);
  if(v){
    if(ok){v.href=url;v.removeAttribute('aria-disabled');v.textContent='Verify with Credly ↗'}
    else{v.removeAttribute('href');v.setAttribute('aria-disabled','true');v.textContent='Credly link not added yet'}
  }
  const body=$('#mBody');if(body){body.classList.remove('swap');void body.offsetWidth;body.classList.add('swap')}
}
const drawCerts=yr=>{
  $$('.yr').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.y===yr)));
  credEl.replaceChildren();let n=0;
  certs.forEach((c,i)=>{
    if(yr!=='all'&&yearOf(c)!==yr)return;
    const b=el('button',{type:'button',onclick:()=>{fillCert(i);modal.showModal()}},el('span',{className:'n mono'},String(i+1).padStart(3,'0')),el('span',{className:'d mono'},c.date),el('span',{className:'nm'},c.name),el('span',{className:'mono'},'view ↗'));
    b.style.animationDelay=(n++*40)+'ms';b.setAttribute('aria-haspopup','dialog');
    credEl.append(el('li',{},b));
  });
};
['all',...new Set(certs.map(yearOf))].forEach(y=>{
  const cnt=y==='all'?certs.length:certs.filter(c=>yearOf(c)===y).length;
  const b=el('button',{type:'button',className:'yr',onclick:()=>drawCerts(y),title:cnt+' certifications'},y==='all'?'all':y);
  b.dataset.y=y;$('#yrs').append(b);
});
drawCerts('all');
$('#mClose').onclick=()=>modal.close();
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});

const resumeBtn=$('#resume'),resumeModal=$('#resumeModal'),rBody=$('#rBody');
function openResume(){
  const url=encodeURI(RESUME_URL.trim());
  const isImg=/\.(png|jpe?g|webp)$/i.test(url);
  rBody.replaceChildren(isImg
    ?el('img',{src:url,alt:'Amilia Tanajura - Resume'})
    :el('iframe',{src:url+'#toolbar=0&navpanes=0',title:'Amilia Tanajura - Resume'}));
  $('#rOpen').href=url;
  const dl=$('#rDownload');dl.href=url;dl.setAttribute('download','Amilia Tanajura - Resume'+(url.match(/\.[a-z0-9]+$/i)||[''])[0]);
  resumeModal.showModal();
}
if(resumeBtn&&resumeModal&&rBody){
  resumeBtn.addEventListener('click',openResume);
  const rc=$('#rClose');if(rc)rc.onclick=()=>resumeModal.close();
  resumeModal.addEventListener('click',e=>{if(e.target===resumeModal)resumeModal.close()});
  resumeModal.addEventListener('close',()=>rBody.replaceChildren());
  const navResume=$('#navResume');
  if(navResume)navResume.addEventListener('click',e=>{e.preventDefault();openResume()});
}
$$('.copy').forEach(b=>b.onclick=()=>{
  const t=b.previousElementSibling.textContent;
  const done=()=>{b.textContent='Copied';say('Copied to clipboard');setTimeout(()=>b.textContent='Copy',1600)};
  navigator.clipboard?navigator.clipboard.writeText(t).then(done,()=>say(t)):say(t);
});
const greet=$('#greet'),hello=['Hello.','Kumusta.','Hola.','Bonjour.'];
let gi=0;
setInterval(()=>{greet.style.opacity=0;setTimeout(()=>{gi=(gi+1)%hello.length;greet.textContent=hello[gi];greet.style.opacity=1},250)},2000);
greet.style.transition='opacity .25s';

const hero=$('.hero'),stick=$('#stick'),tl=$('#tl'),prints=$('#prints'),ch=$('#ch'),toTop=$('#toTop');
const through=n=>{const r=n.getBoundingClientRect();return clamp((innerHeight-r.top)/(innerHeight+r.height))};
const stps=$$('.stp'),navA=$$('nav ul a'),secs=$$('section[id]');
let queued=false;
function onScroll(){
  const max=root.scrollHeight-innerHeight,p=max>0?scrollY/max:0;
  root.style.setProperty('--sp',p.toFixed(4));
  root.style.setProperty('--hp',clamp(scrollY/(hero.offsetHeight*.85)).toFixed(3));
  document.body.classList.toggle('past',scrollY>hero.offsetHeight-80);
  document.body.classList.toggle('lite',$('#stack').getBoundingClientRect().top<innerHeight*.5);
  prints.style.setProperty('--p',through(prints).toFixed(3));
  const r=tl.getBoundingClientRect();
  tl.style.setProperty('--p',clamp((innerHeight*.7-r.top)/r.height).toFixed(3));
  stps.forEach(s=>s.classList.toggle('in',s.getBoundingClientRect().top<innerHeight*.72));
  const cr=ch.getBoundingClientRect(),q=clamp(1-(cr.top+cr.height/2)/innerHeight);
  ch.style.setProperty('--cs',(Math.max(0,1-q*1.7)*innerWidth*.07).toFixed(1));
  let cur='';secs.forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.4)cur=s.id});
  navA.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+cur));
  $('#hp').textContent=String(Math.round(p*100)).padStart(3,'0');
  $('#hs').textContent=cur||'top';
  toTop.classList.toggle('show',scrollY>700);
  queued=false;
}
addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(onScroll)}},{passive:true});
addEventListener('resize',onScroll);
onScroll();
toTop.onclick=()=>scrollTo({top:0,behavior:calm?'auto':'smooth'});

document.addEventListener('pointermove',e=>{
  if(!fine)return;
  const b=e.target.closest('.btn');
  if(b){const r=b.getBoundingClientRect();b.style.setProperty('--bx',((e.clientX-r.left-r.width/2)*.16)+'px');b.style.setProperty('--by',((e.clientY-r.top-r.height/2)*.28)+'px')}
  const t=e.target.closest('.tile');
  if(t&&!calm){const r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;t.style.transform='perspective(700px) rotateX('+(-y*12)+'deg) rotateY('+(x*14)+'deg) translateY(-4px)'}
});
document.addEventListener('pointerout',e=>{
  const b=e.target.closest&&e.target.closest('.btn');
  if(b&&!b.contains(e.relatedTarget)){b.style.removeProperty('--bx');b.style.removeProperty('--by')}
  const t=e.target.closest&&e.target.closest('.tile');
  if(t&&!t.contains(e.relatedTarget))t.style.transform='';
});

$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
  const id=a.getAttribute('href'),t=id.length>1&&$(id);if(!t)return;
  e.preventDefault();
  t.scrollIntoView({behavior:calm?'auto':'smooth',block:'start'});
  try{history.replaceState(null,'',id)}catch(x){}
}));
const rio=new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting)e.target.classList.add('seen');
  else if(e.boundingClientRect.top>0)e.target.classList.remove('seen');
}),{threshold:.12});
$$('.rv,.head,.yrs,.stackwrap,#creds,.cgrid,.big').forEach((n,i)=>{n.classList.add('rv');rio.observe(n)});
$$('.works li').forEach((n,i)=>n.style.transitionDelay=i*.08+'s');

const reel=$('#reel');
let boost=1,lastY=scrollY,spinning=false;
const reelAnim=()=>reel.getAnimations()[0];
function spin(){
  const a=reelAnim();
  if(!a){spinning=false;return}
  boost+=(1-boost)*.05;
  if(boost<1.02){boost=1;spinning=false}
  a.playbackRate=boost;
  if(spinning)requestAnimationFrame(spin);
}
addEventListener('scroll',()=>{
  if(calm)return;
  const d=Math.abs(scrollY-lastY);lastY=scrollY;
  boost=Math.min(6,Math.max(boost,1+d/12));
  const a=reelAnim();
  if(a)a.playbackRate=boost;
  if(!spinning){spinning=true;requestAnimationFrame(spin)}
},{passive:true});