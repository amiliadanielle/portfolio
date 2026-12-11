/* DormEase case study page */
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const el=(tag,props={},...kids)=>{const n=document.createElement(tag);for(const k in props){k in n?n[k]=props[k]:n.setAttribute(k,props[k])}n.append(...kids);return n};
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* tab helper: renders buttons into a tablist and calls onPick(i) */
const tabs=(host,labels,onPick,start=0)=>{
  const bs=labels.map((l,i)=>{const b=el('button',{type:'button',role:'tab'},l);b.onclick=()=>pick(i);host.append(b);return b});
  const pick=i=>{bs.forEach((b,j)=>{b.setAttribute('aria-selected',String(i===j));b.tabIndex=i===j?0:-1});onPick(i)};
  host.addEventListener('keydown',e=>{const k=bs.indexOf(document.activeElement);if(k<0)return;let n=k;if(e.key==='ArrowRight')n=(k+1)%bs.length;else if(e.key==='ArrowLeft')n=(k-1+bs.length)%bs.length;else return;e.preventDefault();bs[n].focus();pick(n)});
  pick(start);return pick;
};

/* ================= DATA (from Chapters IV–VI) ================= */
const SHOTS={
  admin:{src:'images/dormease-admin.png',kind:'web',host:'srbdormease.com',alt:'DormEase admin dashboard with quick summary cards, monthly payment overview and notifications.'},
  web:{src:'images/dormease-web.png',kind:'web',host:'srbdormease.com',alt:'DormEase public website home page for Sanctissimo Rosario Ladies Dormitory.'},
  app:{src:'images/dormease-app.png',kind:'app',alt:'DormEase mobile app home screen with current bill, pending requests, emergency hotlines and quick actions.'}
};

const ROLES=[
 {name:'administrator',shot:'admin',mods:[
  ['Login','Role-based entry: Admin gets every module, Front Desk only specific ones. Includes forgot password, and blocks unauthorized access.'],
  ['Dashboard','Quick summary of registered tenants, unpaid water bills, maintenance requests and emergency reports, plus a six-month billed vs unpaid payment overview and live notifications.'],
  ['Manage Tenants','Searchable, filterable tenant list with Temp Pass labels, reserved tenants, a real-time Entry/Exit log with export, and room management showing capacity and occupancy rate.'],
  ['Document Management','Three tabs: tenant-submitted forms, certificate and document requests, and downloadable forms (curfew, sleepover, renewal, turnover) that appear in the mobile app.'],
  ['Emergency Reports','Active, critical and resolved counts, a full incident table with filters, an Emergency Directory, keyword training, archive and export.'],
  ['Maintenance Requests','Requests by status, urgency, date and room, with keyword training (148 built-in English and Filipino rules) that sorts plumbing, electrical and carpentry issues.'],
  ['Water Billing','Floor submeters with consumption, amount owed and delinquent tenants. Log Water Consumption takes the Maynilad bill and submeter readings, then logs and distributes charges in one step.'],
  ['Visitor Logs','Expected and in-building visitors, arrival and exit times, purpose, visited tenant and staff, with archive and export.'],
  ['Announcements','Compose, attach files, set priority and schedule notices. Includes a priority breakdown and a scheduled queue.'],
  ['Contact Inquiries','Messages from the public website contact form, tracked as New, Read or Resolved.'],
  ['Manage Staff','Staff roles, shifts, duty status, an attendance log, archive and export.'],
  ['Settings','Per-event notification toggles, plus archive auto-clear with retention and warning periods for each module.']
 ]},
 {name:'front desk',shot:'admin',mods:[
  ['Login','Same secure portal. The staff member picks the Front Desk designation and gets a reduced navigation.'],
  ['Dashboard','Active tenants, occupied units, today’s visitors and active emergencies, a weekly visitor traffic chart and a notifications panel.'],
  ['Tenant Directory','Live counts of active tenants, occupied and vacant units, and who’s inside now. Quick Time In/Out search marks tenants in or out by name or room.'],
  ['Emergency Reports','Report an incident (with an optional panic alert) and get hotline suggestions for the emergency type. Includes a categorized Emergency Directory and a resolved archive.'],
  ['Visitor Logs','Add walk-in visitors, notify tenants, extend overnight visit expiry to the next shift, archive and export, replacing paper log books.'],
  ['Announcements','Active and this-week counts, filters and a priority pie chart.'],
  ['Settings & Profile','Six notification toggles, profile editing and a password change with complexity rules.']
 ]},
 {name:'tenant (mobile)',shot:'app',mods:[
  ['Welcome & Login','"Daily Dorm Living Made Simple." Tenants log in with an admin-issued Account ID and can choose to stay logged in.'],
  ['Home','Room, current water bill, pending requests, emergency hotlines, quick actions and unread announcements.'],
  ['Visitors','Pre-register visitors (name, contact, relationship, purpose, ID type) and follow their approval status.'],
  ['Water Billing','Current bill, carried-over balance and a transparent breakdown (floor usage, rate, room share, occupants). Pay with QR and upload proof of payment, e.g. via GCash.'],
  ['Emergency Report','One-tap Send Panic Alert with room info, emergency type, and a voice or typed description. Includes report history.'],
  ['Maintenance Request','Describe the issue by voice with live transcription, or by text, and attach a photo. History shows staff replies.'],
  ['Documents & Records','Download forms, submit filled forms, request documents and track each one’s status in My Records.'],
  ['Announcements','Search, sort, filter by time range, and use the All, Unread, Pinned and Archived tabs.'],
  ['Profile & Settings','Residence details, vacation/break status, notification and permission settings, and log out.']
 ]}
];

const R=['June 12, 2026','June 18, 2026','June 23, 2026'];
/* 1 = passed, 0 = failed, per round */
const FTEST=[
 ['Administrator · web',[['Login & Authentication',[0,1,1]],['Tenant and Room Management',[0,1,1]],['Announcements Management',[0,1,1]],['Billing and Payments',[0,1,1]],['Maintenance Requests',[0,1,1]],['Document Requests',[1,1,1]],['Emergency and Safety',[0,1,1]],['Visitor Registration',[0,1,1]],['Staff Management',[0,1,1]],['Archiving and Settings',[0,0,1]]]],
 ['Front Desk · web',[['Login & Authentication',[0,1,1]],['Tenant and Room Management',[1,1,1]],['Announcements Management',[0,0,1]],['Emergency and Safety',[0,1,1]],['Visitor Registration',[0,0,1]],['Settings and Profile Management',[1,1,1]]]],
 ['Tenant · mobile',[['Login & Authentication',[0,0,1]],['Tenant and Room Management',[0,0,1]],['Announcements Management',[0,0,1]],['Billing and Payments',[0,0,1]],['Maintenance Requests',[0,0,1]],['Document Requests',[0,1,1]],['Emergency and Safety',[0,0,1]],['Visitor Registration',[0,0,1]]]]
];

const UAT=[
 {label:'web · admin & front desk',who:'5 respondents (2 dormitory head/secretary, 3 front desk)',rows:[
  ['Login and Dashboard Overview','5/5',1.25],['Tenant and Staff Management','2/2',1.00],['Maintenance Requests Management','2/2',1.00],['Emergency Reports Monitoring','5/5',1.27],['Visitor Logs Management','5/5',1.25],['Water Billing Management','2/2',1.00],['Announcements Management','5/5',1.17],['Document Management','2/2',1.00]]},
 {label:'mobile · tenants',who:'47 respondents (actual and prospective residents)',rows:[
  ['Account Access and Onboarding','47/47',1.15],['Maintenance Request Submission','47/47',1.15],['Emergency Reporting','47/47',1.13],['Water Billing','47/47',1.10],['Visitor Registration','47/47',1.11],['Document Request and Records','47/47',1.13],['Announcements','47/47',1.11]]},
 {label:'technical experts',who:'7 experts on web, 5 of whom also tested mobile',rows:[
  ['Web · Authentication & Role-Based Access','7/7',1.14],['Web · NLP Classification Accuracy','7/7',1.26],['Web · Performance & Error Handling','7/7',1.14],['Mobile · Authentication & Role-Based Access','5/5',1.00],['Mobile · NLP Classification Accuracy','5/5',1.28],['Mobile · Performance & Error Handling','5/5',1.20]]}
];

const ISO_C=['Functional Suitability','Usability','Reliability','Performance Efficiency','Maintainability','Security'];
const ISO=[
 {label:'web application',overall:3.79,vals:[3.67,3.75,3.74,3.85,3.79,3.93],note:'Security scored highest (3.93): respondents were very satisfied with how the web app protects data. Functional Suitability was lowest (3.67), mostly because of the access-control gap found during testing, which was fixed before launch.'},
 {label:'mobile application',overall:3.70,vals:[3.66,3.69,3.72,3.79,3.57,3.79],note:'Performance Efficiency and Security tied for highest (3.79), so users saw the app as quick and safe. Maintainability (3.57) reflects only the technical experts’ architecture-level review, since tenants did not rate it. Functionality (3.66) reflects the access-control and NLP language-handling issues found in testing.'}
];

/* speech recognition: [English, Tagalog, Taglish] correct out of 10 */
const SR=[
 ['speaking speed',[['Slow',[10,10,10]],['Normal',[10,10,10]],['Fast',[10,9,8]],['Very fast',[10,9,7]]]],
 ['background noise',[['Quiet',[10,10,10]],['Light (hallway chatter)',[10,10,9]],['Moderate (several voices)',[10,9,8]],['Loud (alarm / shouting)',[10,9,7]]]]
];
const LANGS=['English','Tagalog','Taglish'];

const CLASS_ACC=[['Maintenance · category',48],['Maintenance · priority',46],['Emergency · type',46],['Emergency · priority',47]];

const OBJ=[
 ['Replace paper with a centralized digital platform','Announcements (with push notifications), visitor management, document requests and water billing all moved online across web and mobile. Functional Suitability was rated Strongly Agree on both platforms.'],
 ['Build a rule-based NLP system for typed and voice input','Text and voice reports go through Expo Speech Recognition and a keyword pipeline. Speech recognition reached 92.5% across 240 inputs. Classification scored 96% (maintenance category), 92% (emergency type), 92% (maintenance priority) and 94% (emergency priority), all above the 85% threshold.'],
 ['Automate water billing per floor submeter','Charges are computed from each floor’s submeter readings and allocated by room and occupancy. Tenants see their bill and history and pay via GCash or bank transfer with proof of payment. Rated Strongly Agree.'],
 ['Digitize administrative and document requests','Tenants download forms and submit requests in the app, and admins upload forms and process requests on the web, so nobody has to visit the office in person. Rated Strongly Agree by admin and tenant respondents.'],
 ['Improve safety with real-time emergency reporting','Voice or text reports with NLP type and priority detection, a panic button, and staff tools to view, update and resolve cases. Type and priority accuracy were 92% and 94%.'],
 ['Digital visitor registration for better security','Tenants pre-register guests and front desk staff verify them or log walk-ins, with live tracking of who’s inside. Respondents rated the UAT tasks Very Easy.'],
 ['Assess quality with ISO 25010','59 respondents (47 tenants, 5 admin and front desk, 7 technical experts) rated all six characteristics Strongly Agree. Web: 3.79. Mobile: 3.70.']
];

const RECS=[
 ['system',[
  ['NLP language support','Expand the Tagalog and Taglish keyword corpus and preprocessing. Consider a Filipino-friendly speech engine, especially for iOS, where default recognition is English-only.'],
  ['Billing and document fees','Cover internet, electricity deposits, fines and document processing fees in one billing module.'],
  ['Real-time messaging','Add built-in chat between tenants and staff, and on the public site for non-urgent questions.'],
  ['QR visitor recognition','Pre-registered guests get a QR code, scanned by a front desk companion app synced to the database.'],
  ['Self-service password reset','Send a reset link or code to the user’s email or phone number.'],
  ['Guardian SMS notifications','Admin-managed SMS alerts to parents or guardians of minor tenants for entry, exit and incidents.'],
  ['A&E building expansion','Manage a second building from the same administrative unit.']
 ]],
 ['future researchers',[
  ['Long-term study','Measure the impact on efficiency and tenant satisfaction after months of real use.'],
  ['Scalability','Test whether the system supports larger tenant communities.'],
  ['Machine-learning NLP','Move beyond rule-based classification for informal, multilingual text.'],
  ['Automated payment verification','Connect directly to payment systems.'],
  ['Broader evaluation','Use more quality models beyond ISO 25010 and include respondents from other dormitories.']
 ]],
 ['client use',[
  ['Orientation and training','Train the dormitory head, front desk staff and tenants before rollout.'],
  ['A system point person','Monitor performance, troubleshoot and oversee keyword training to keep NLP accurate.'],
  ['Routine data maintenance','Review tenant records, archived logs and billing entries regularly.'],
  ['Continuous feedback','Collect feedback from tenants and staff to find usability gaps.'],
  ['Adoption campaign','Introduce the mobile app to tenants from the day they arrive.'],
  ['Budget for upkeep','Plan for hosting renewals, maintenance and upgrades.'],
  ['Data privacy','Comply with the Data Privacy Act of 2012 (RA 10173).']
 ]]
];

/* ================= SHARED: screenshot frame + zoom ================= */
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

/* ================= SYSTEM EXPLORER ================= */
let role=0;
const showMod=k=>{
  const m=ROLES[role].mods[k];
  $$('#modList button').forEach((b,j)=>b.setAttribute('aria-selected',String(j===k)));
  const d=$('#modDetail');
  d.replaceChildren(el('span',{className:'mono'},String(k+1).padStart(2,'0')+' / '+String(ROLES[role].mods.length).padStart(2,'0')),el('h4',{},m[0]),el('p',{},m[1]));
  d.classList.remove('pop');void d.offsetWidth;d.classList.add('pop');
};
tabs($('#roleTabs'),ROLES.map(r=>r.name),i=>{
  role=i;const r=ROLES[i];
  $('#exShot').replaceChildren(frame(SHOTS[r.shot],r.name),el('p',{className:'mono shotcap'},r.shot==='app'?'tenant mobile app':'web app · '+r.name+' view'));
  $('#modList').replaceChildren(...r.mods.map((m,k)=>{const b=el('button',{type:'button',role:'option'},m[0]);b.onclick=()=>showMod(k);return el('li',{},b)}));
  showMod(0);
});

/* ================= WATER BILLING DEMO ================= */
const floors=[['2F',1200,1232,14],['3F',980,1015,16],['4F',1510,1538,12]];
const peso=n=>'₱'+n.toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2});
const billRows=$('#billRows');
floors.forEach((f,i)=>{
  const inp=(v,k)=>{const x=el('input',{type:'number',value:v,min:0});x.setAttribute('aria-label',f[0]+' '+['previous reading','current reading','tenants'][k]);x.oninput=()=>{floors[i][k+1]=+x.value||0;calcBill()};return x};
  billRows.append(el('tr',{},el('th',{scope:'row'},f[0]),el('td',{},inp(f[1],0)),el('td',{},inp(f[2],1)),el('td',{},inp(f[3],2)),el('td',{className:'o'}),el('td',{className:'o'}),el('td',{className:'o hi'})));
});
const calcBill=()=>{
  const m3=+$('#mM3').value||0,amt=+$('#mAmt').value||0,rate=m3?amt/m3:0;
  let tot=0;
  [...billRows.rows].forEach((tr,i)=>{
    const [,p,c,t]=floors[i],used=Math.max(0,c-p),bill=used*rate;tot+=used;
    const o=tr.querySelectorAll('.o');
    o[0].textContent=used.toLocaleString();o[1].textContent=peso(bill);o[2].textContent=t?peso(bill/t):'—';
  });
  $('#billRate').textContent=`rate = ${peso(amt)} ÷ ${m3} m³ = ${peso(rate)} per m³  ·  submeters total ${tot} m³`;
};
$('#mM3').oninput=$('#mAmt').oninput=calcBill;calcBill();

/* ================= NLP CLASSIFIER DEMO ================= */
const RULES={
 maintenance:{
  Plumbing:['leak','tulo','tumutulo','barado','clog','clogged','gripo','faucet','toilet','inidoro','cr','lababo','sink','drain','tubig','water','shower'],
  Electrical:['outlet','saksakan','kuryente','brownout','ilaw','light','bulb','spark','wire','switch','aircon','fan','electric'],
  Carpentry:['door','pinto','cabinet','kabinet','kama','bed','window','bintana','lock','kandado','table','mesa','chair','upuan','sira','broken']
 },
 emergency:{
  'Fire/Smoke':['sunog','fire','usok','smoke','nasusunog','burning'],
  Medical:['nahimatay','faint','fainted','dugo','bleeding','chest','hika','asthma','seizure','injured','sugat','nahulog'],
  Security:['magnanakaw','thief','intruder','stranger','break-in','nakapasok','suspicious'],
  'Electrical Hazard':['spark','kuryente','short','sparks','wire','shock','nakuryente'],
  'Flood/Water Leak':['baha','flood','flooding','pumapasok','tubig']
 }
};
const PRIO={Critical:['help','tulong','saklolo','emergency','sunog','fire','dugo','nahimatay','unconscious','panic'],High:['urgent','agad','now','ngayon','asap','bilis','madali','spark','sparks','baha','flood']};
const STOP=new Set('ang ng sa na yung yong ung the a an is are my our ko namin po pa may at in on of to and dito doon si mga nang lang kasi please pls si ni room kwarto rm'.split(' '));
const trained={maintenance:{},emergency:{}};
let mode='maintenance';
const SAMPLES={maintenance:['may tulo yung gripo sa CR','walang ilaw sa room 304','the door lock is broken','umaalog yung hagdan'],emergency:['tulong may sunog sa 3rd floor','nahimatay yung roommate ko','may stranger sa hallway ngayon','something smells weird']};

const pipeEls=$$('#pipe li');
const lightPipe=upTo=>pipeEls.forEach((p,i)=>{p.classList.toggle('on',i<=upTo);p.style.transitionDelay=calm?'0s':(i*.09)+'s'});

const classify=raw=>{
  const clean=raw.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}\s-]/gu,' ').replace(/\s+/g,' ').trim();
  const words=clean.split(' ').filter(Boolean);
  const rules=RULES[mode],tr=trained[mode],score={},hits=[];
  for(const [cat,kws] of Object.entries(rules))for(const w of words)if(kws.includes(w)){score[cat]=(score[cat]||0)+1;hits.push([w,cat,'built-in'])}
  for(const w of words)if(tr[w]&&!hits.some(h=>h[0]===w)){score[tr[w]]=(score[tr[w]]||0)+1;hits.push([w,tr[w],'trained'])}
  const best=Object.entries(score).sort((a,b)=>b[1]-a[1])[0];
  let prio='Normal';
  if(words.some(w=>PRIO.Critical.includes(w)))prio='Critical';else if(words.some(w=>PRIO.High.includes(w)))prio='High';
  if(mode==='emergency'&&prio==='Normal'&&best)prio='High';
  const unknown=words.filter(w=>!STOP.has(w)&&w.length>2&&!hits.some(h=>h[0]===w));
  return {clean,hits,cat:best?best[0]:'Unknown',prio:best?prio:'—',unknown};
};

const runClf=()=>{
  const v=$('#clfText').value.trim();
  if(!v){$('#clfText').focus();return}
  const r=classify(v),out=$('#clfOut');
  lightPipe(r.cat==='Unknown'?3:6);
  const hitList=r.hits.length?r.hits.map(([w,c,s])=>el('span',{className:'kw '+s},w+' → '+c)):[el('span',{className:'kw none'},'no keyword matched')];
  out.replaceChildren(
    el('div',{className:'step'},el('span',{className:'mono'},'preprocessed'),el('code',{},r.clean)),
    el('div',{className:'step'},el('span',{className:'mono'},'keywords'),el('div',{className:'kws'},...hitList)),
    el('div',{className:'result'},
      el('div',{},el('span',{className:'mono'},'category'),el('b',{className:r.cat==='Unknown'?'unk':''},r.cat)),
      el('div',{},el('span',{className:'mono'},'priority'),el('b',{className:'p-'+r.prio.toLowerCase()},r.prio)),
      el('div',{},el('span',{className:'mono'},'status'),el('b',{},r.cat==='Unknown'?'Pending (needs training)':'Stored & routed'))
    )
  );
  const tb=$('#trainBox');
  if(r.cat==='Unknown'&&r.unknown.length){
    tb.hidden=false;
    $('#trainWord').replaceChildren(...r.unknown.map(w=>el('option',{value:w},w)));
    $('#trainCat').replaceChildren(...Object.keys(RULES[mode]).map(c=>el('option',{value:c},c)));
  }else tb.hidden=!Object.keys(trained[mode]).length;
  renderTrained();
};
const renderTrained=()=>{
  const t=Object.entries(trained[mode]);
  $('#trainedList').replaceChildren(...t.map(([w,c])=>el('li',{},'trained: '+w+' → '+c)));
};
$('#trainGo').onclick=()=>{
  const w=$('#trainWord').value,c=$('#trainCat').value;if(!w)return;
  trained[mode][w]=c;runClf();
};
$('#clfGo').onclick=runClf;
$('#clfText').addEventListener('keydown',e=>{if(e.key==='Enter')runClf()});
const setSamples=()=>$('#clfSamples').replaceChildren(...SAMPLES[mode].map(s=>{const b=el('button',{type:'button',className:'chip'},s);b.onclick=()=>{$('#clfText').value=s;runClf()};return b}));
$$('.clf-mode button').forEach(b=>b.onclick=()=>{
  mode=b.dataset.mode;
  $$('.clf-mode button').forEach(x=>x.setAttribute('aria-checked',String(x===b)));
  $('#clfText').placeholder=SAMPLES[mode][0];
  $('#clfOut').replaceChildren();$('#trainBox').hidden=true;lightPipe(-1);setSamples();
});
setSamples();

/* ================= SPEECH RECOGNITION CHART ================= */
tabs($('#srTabs'),SR.map(s=>s[0]),i=>{
  const [,conds]=SR[i];
  $('#srChart').replaceChildren(...conds.map(([name,v])=>{
    const ov=v.reduce((a,b)=>a+b,0)/30*100;
    return el('div',{className:'sr-row'},
      el('div',{className:'sr-name'},el('b',{},name),el('span',{className:'mono'},'overall '+(Math.round(ov*100)/100)+'%')),
      el('div',{className:'sr-bars'},...v.map((c,k)=>{
        const bar=el('i');requestAnimationFrame(()=>requestAnimationFrame(()=>bar.style.width=c*10+'%'));
        return el('div',{className:'sr-bar l'+k},el('span',{className:'mono'},LANGS[k]),el('div',{className:'track'},bar),el('em',{},c*10+'%'))
      }))
    );
  }));
});

/* ================= CLASSIFICATION RINGS ================= */
$('#rings').append(...CLASS_ACC.map(([n,c])=>{
  const pct=c/50*100,C=2*Math.PI*44;
  const svg=`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" class="rt"/><circle cx="50" cy="50" r="44" class="rf" style="stroke-dasharray:${C};stroke-dashoffset:${C}" data-off="${C*(1-pct/100)}"/><line x1="50" y1="-2" x2="50" y2="14" class="th" transform="rotate(${90+.85*360} 50 50)"/></svg>`;
  const fig=el('figure',{className:'ring'});fig.innerHTML=svg;
  fig.append(el('b',{},pct+'%'),el('figcaption',{},el('span',{},n),el('span',{className:'mono'},c+' / 50 correct')));
  return fig;
}),el('p',{className:'mono ringkey'},'tick mark = 85% operational threshold'));

/* ================= FUNCTIONAL TESTING ROUNDS ================= */
tabs($('#roundTabs'),R.map((d,i)=>'round '+(i+1)+' · '+d.replace(', 2026','')),r=>{
  let pass=0,all=0;
  $('#ftest').replaceChildren(...FTEST.map(([grp,mods])=>{
    const p=mods.filter(m=>m[1][r]).length;pass+=p;all+=mods.length;
    return el('div',{className:'fgroup'},
      el('div',{className:'fhead'},el('h4',{},grp),el('span',{className:'mono'},p+'/'+mods.length+' passed')),
      el('ul',{},...mods.map(([n,res],k)=>{
        const ok=res[r];const li=el('li',{className:ok?'ok':'no'},el('span',{},n),el('em',{className:'mono'},ok?'passed':'failed'));
        li.style.animationDelay=calm?'0s':(k*35)+'ms';return li;
      }))
    );
  }));
  $('#roundSum').replaceChildren(el('b',{},pass+' / '+all),' modules passed · '+Math.round(pass/all*100)+'% success rate');
},0);

/* ================= UAT ================= */
tabs($('#uatTabs'),UAT.map(u=>u.label),i=>{
  const u=UAT[i];
  $('#uat').replaceChildren(el('p',{className:'mono who'},u.who),...u.rows.map(([n,done,d])=>{
    const bar=el('i');requestAnimationFrame(()=>requestAnimationFrame(()=>bar.style.width=((d-1)/3*100)+'%'));
    return el('div',{className:'urow'},el('span',{className:'un'},n),el('span',{className:'mono ud'},done+' completed'),el('div',{className:'track'},bar),el('b',{},d.toFixed(2)));
  }),el('div',{className:'scale mono'},el('span'),el('span'),el('div',{},el('span',{},'1 · very easy'),el('span',{},'4 · very difficult')),el('span')));
});

/* ================= ISO 25010 ================= */
tabs($('#isoTabs'),ISO.map(x=>x.label),i=>{
  const x=ISO[i],max=Math.max(...x.vals),min=Math.min(...x.vals);
  const sc=el('b',{},'0.00');
  $('#isoScore').replaceChildren(el('span',{className:'mono'},'overall composite mean'),sc,el('span',{className:'mono'},'/ 4.00 · strongly agree'));
  countTo(sc,x.overall,2);
  $('#isoBars').replaceChildren(...x.vals.map((v,k)=>{
    const bar=el('i');requestAnimationFrame(()=>requestAnimationFrame(()=>bar.style.width=(v/4*100)+'%'));
    const tag=v===max?'highest':v===min?'lowest':'';
    return el('div',{className:'ibar'+(tag?' '+tag:'')},el('span',{className:'in'},ISO_C[k],...(tag?[el('em',{className:'mono'},tag)]:[])),el('div',{className:'track'},el('u',{}),bar),el('b',{},v.toFixed(2)));
  }));
  $('#isoNote').textContent=x.note;
});

/* ================= OBJECTIVES ACCORDION ================= */
$('#objectives').append(...OBJ.map(([t,b],i)=>{
  const d=el('details',{className:'rv'});
  d.append(el('summary',{},el('span',{className:'mono'},'objective '+(i+1)),el('b',{},t),el('i',{'aria-hidden':'true'},'+')),el('p',{},b));
  return d;
}));

/* ================= RECOMMENDATIONS ================= */
tabs($('#recTabs'),RECS.map(r=>r[0]),i=>{
  $('#recs').replaceChildren(...RECS[i][1].map(([t,b],k)=>{const c=el('article',{},el('span',{className:'mono'},String(k+1).padStart(2,'0')),el('h4',{},t),el('p',{},b));c.style.animationDelay=calm?'0s':(k*45)+'ms';return c}));
});

/* ================= COUNTERS, REVEAL, SCROLL ================= */
function countTo(node,to,dec=0,suffix=''){
  if(calm){node.textContent=to.toFixed(dec)+suffix;return}
  const t0=performance.now(),dur=1100;
  const step=t=>{const p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);node.textContent=(to*e).toFixed(dec)+suffix;if(p<1)requestAnimationFrame(step)};
  requestAnimationFrame(step);
}
const kpiIO=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const b=e.target;countTo(b,+b.dataset.count,+(b.dataset.dec||0),b.dataset.suffix||'');kpiIO.unobserve(b)}),{threshold:.6});
$$('[data-count]').forEach(b=>kpiIO.observe(b));

const ringIO=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;$$('.rf',e.target).forEach(c=>c.style.strokeDashoffset=c.dataset.off);ringIO.unobserve(e.target)}),{threshold:.4});
ringIO.observe($('#rings'));

const rvIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');rvIO.unobserve(e.target)}}),{threshold:.12});
$$('.rv').forEach(n=>rvIO.observe(n));

const navA=$$('nav ul a'),secs=navA.map(a=>$(a.getAttribute('href')));
const onScroll=()=>{
  const h=document.documentElement;
  document.body.style.setProperty('--sp',String(scrollY/Math.max(1,h.scrollHeight-innerHeight)));
  $('.bar').style.setProperty('--sp',String(scrollY/Math.max(1,h.scrollHeight-innerHeight)));
  let cur=-1;secs.forEach((s,i)=>{if(s&&s.getBoundingClientRect().top<innerHeight*.4)cur=i});
  navA.forEach((a,i)=>a.classList.toggle('on',i===cur));
};
addEventListener('scroll',onScroll,{passive:true});onScroll();
