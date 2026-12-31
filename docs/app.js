
'use strict';
const fixedView=null;
const $=q=>document.querySelector(q);
const site=$('#site'), dock=$('#dock'), modal=$('#modal'), notice=$('#notice');
const media=['1','2','3','4','5','6'].map(n=>'media/'+n+'.webp');
const cv='Peace-Odufuwa-CV.pdf';
const variants=[
  {name:'Iris', desc:'An airy, lilac portfolio with a close look at clinical training.',colour:['#6642ca','#934383','#344bad'], tones:['Violet','Orchid','Indigo'], lead:'experience'},
  {name:'Journal',desc:'A photographic journal of placements in Kuje, Keffi and Jos.',colour:['#f1d38f','#b6edd7','#ffc2af'],tones:['Gold','Mint','Peach'],lead:'experience'},
  {name:'Helix',desc:'A midnight research showcase with a luminous DNA strand.',colour:['#72fbe3','#8fcfff','#c2acff'],tones:['Aqua','Ice','Lilac'],lead:'research'},
  {name:'Pulse',desc:'Bold typography and a quick guide to laboratory skills.',colour:['#c82521','#161619','#9d1853'],tones:['Scarlet','Ink','Berry'],lead:'skills'},
  {name:'Solstice',desc:'A warm introduction to Peace, her education and her goals.',colour:['#a33f1a','#743457','#684513'],tones:['Terracotta','Plum','Ochre'],lead:'about'},
  {name:'Blueprint',desc:'An illustrated notebook organised by topic.',colour:['#1f42b5','#14285d','#5c329c'],tones:['Cobalt','Navy','Iris'],lead:'skills'}
];
const roles=[
  {place:'Bingham University Teaching Hospital',city:'Jos',date:'March – April 2025',role:'Clinical intern',title:'Hospital rotations',text:'I helped prepare blood films, assisted with blood grouping and Rh typing, and performed routine clinical chemistry investigations under supervision.',extra:'In microbiology, I took part in specimen processing, culture and identification. I also assisted with urinalysis and parasitological examinations and followed laboratory safety and quality control procedures.'},
  {place:'Federal Medical Centre',city:'Keffi',date:'May – July 2023',role:'Clinical intern',title:'Specimens and patient safety',text:'I participated in blood sample collection and processing and assisted with malaria parasite detection and identification.',extra:'Across the diagnostic departments, I observed how laboratory staff applied quality assurance and infection prevention practices.'},
  {place:'Zolant Laboratory',city:'Kuje',date:'March 2023',role:'Volunteer intern',title:'First patient encounters',text:'I welcomed patients, helped with administrative tasks and kept the work area clean and organised.',extra:'I observed patient preparation and diagnostic imaging procedures. Working at reception gave me practice communicating directly with patients.'}
];
const skills=[
  ['Haematology','drop','Blood film preparation and interpretation, blood grouping and Rh typing.','During my Jos rotation, I helped prepare blood films and assisted with blood grouping and Rh typing.'],
  ['Medical microbiology','dish','Microbiological culture, staining and biochemical identification.','At Bingham University Teaching Hospital, I participated in specimen processing, culture and identification.'],
  ['Clinical chemistry','flask','Routine clinical chemistry investigations and biochemical analysis.','I performed routine investigations under supervision in Jos and studied lipid profiles in my final-year project.'],
  ['Histopathology','layers','Histological tissue processing and staining.','My degree included the preparation of tissue samples for microscopic examination.'],
  ['Parasitology and urinalysis','micro','Routine urinalysis and parasitological examinations.','In Keffi, I assisted with malaria parasite detection and identification. In Jos, I assisted with urinalysis and parasitology.'],
  ['Laboratory practice','shield','Specimen collection, processing and handling, quality control, laboratory safety and infection prevention.','My placements gave me experience with the steps that protect patients and staff as samples move through the laboratory.']
];
const studies=[
  {name:'Lipid profiles and dyslipidaemia',field:'Undergraduate research',headline:'How did lipid profile patterns and the prevalence of dyslipidaemia compare between 2024 and 2025?',body:'My final-year project was a retrospective study at Mararaba Medical Centre in Gurku. I compared lipid profiles across the two years and examined how frequently dyslipidaemia appeared in each year.',label:'Study site',value:'Mararaba Medical Centre, Gurku',note:'Retrospective study · 2024 and 2025',img:4},
  {name:'Vaccines and immune memory',field:'Final-year seminar',headline:'How do vaccines help the immune system recognise a pathogen it encounters again?',body:'For my 500-level seminar at Bingham University, I explored the relationship between vaccination and immune memory. I compared traditional vaccine approaches with mRNA technology.',label:'Seminar title',value:'Vaccines and immune memory — traditional approaches to mRNA technology',note:'Traditional approaches and mRNA technology',img:0}
];
const bio='I’m Peace Oluwasemilore Odufuwa. I graduated from Bingham University in Karu, Nasarawa State, with a Bachelor of Medical Laboratory Science.';
const aspiration='I’m seeking a clinical internship where I can work alongside experienced laboratory scientists and build on my training in diagnostic testing and quality control.';
const icons={
 download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',
 book:'<path d="M12 6C9 4 6 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14"/>',
 case:'<rect x="2" y="7" width="20" height="14" rx="3"/><path d="M8 7V5c0-1 1-2 2-2h4c1 0 2 1 2 2v2M2 11q10 6 20 0M12 13v3"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 cross:'<path d="M6 6l12 12M6 18 18 6"/>',
 expand:'<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/>',
 heart:'<path d="M20.8 5.7a5.5 5.5 0 0 0-7.7 0L12 6.9l-1.1-1.2A5.5 5.5 0 0 0 3.2 13L12 21l8.8-8a5.5 5.5 0 0 0 0-7.3Z"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
 tune:'<path d="M3 7h4m5 0h9M3 17h10m5 0h3"/><circle cx="9.5" cy="7" r="2.5"/><circle cx="15.5" cy="17" r="2.5"/>',
 menu:'<path d="M3 7h18M3 16h18"/>',
 flask:'<path d="M8 3h8m-6 0v7L4 19c-.6 1 0 2 1 2h14c1 0 1.6-1 1-2l-6-9V3M7 15h10"/>',
 drop:'<path d="M12 2C10 6 5 10 5 14a7 7 0 1 0 14 0c0-4-5-8-7-12ZM9 15q0 2 2 2.5"/>',
 dish:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="8" r="1.3"/><circle cx="8" cy="14" r="1.4"/><path d="m14 14 1 2m1-4h1M6 9h.1"/>',
 layers:'<path d="m2 7 10-5 10 5-10 5Zm0 5 10 5 10-5M2 17l10 5 10-5"/>',
 shield:'<path d="M12 2c-2 2-6 3-8 3v7q0 6 8 10 8-4 8-10V5q-5-1-8-3Zm-4 10 3 3 5-6"/>',
 micro:'<path d="M9 3h5v9H9zM8 3h7M3 21h18M10 14h3M4 17h9M14 7a7 7 0 0 1-1 14H8v-4"/>',
 person:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-1c0-7 16-7 16 0v1Z"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v10a1 1 0 0 0 1 1h1"/>',
 check:'<path d="m4 12 5 5L20 6"/>',
 pulse:'<path d="M1 12h6l3-9 4 18 3-9h6"/>',
 atom:'<ellipse cx="12" cy="12" rx="11" ry="4" transform="rotate(45 12 12)"/><ellipse cx="12" cy="12" rx="11" ry="4" transform="rotate(-45 12 12)"/><circle cx="12" cy="12" r="1"/>',
 sun:'<circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M1 12h2M21 12h2M4 4l2 2M18 18l2 2M4 20l2-2M18 6l2-2"/>'
};
function icon(key,s=20){return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[key]}</svg>`}
function flower(){
 return `<svg class="flower" viewBox="0 0 48 48" aria-hidden="true">${Array.from({length:6},(_,i)=>`<ellipse transform="rotate(${i*60} 24 24)" cx="24" cy="14" rx="7" ry="12.2" fill="none" stroke="currentColor" stroke-width="2.2"/>`).join('')}<circle cx="24" cy="24" r="3.6" fill="currentColor"/></svg>`;
}
const photo=(i,style='')=>`<img class="${style}" draggable="false" src="${media[i]}" alt="">`;
const linkCV=(label='Download CV')=>`<a aria-label="${label}" class="btn download" href="${cv}" download="Peace-Odufuwa-CV.pdf">${icon('download',18)}<span>${label}</span></a>`;
const btn=(id,label,key,cls='')=>`<a href="${linkTo(id)}" data-section="${id}" class="btn ${cls}">${key?icon(key,19):''}${label}</a>`;
function tool(act,key,label,cls='',s=21){return `<button class="tool ${cls}" aria-label="${label}" title="${label}" data-act="${act}">${icon(key,s)}</button>`}
const n2=n=>String(n+1).padStart(2,'0');
const slug=()=>variants[v].name.toLowerCase();

const home='https://johnbarsisa.github.io/peace-odufuwa-portfolio/?v=3';
const deviceDark=matchMedia('(prefers-color-scheme:dark)');
// Surfaces, text and primary colours are paired for light and dark presentation.
const palettes=[
 ['Amethyst',268,['#faf9ff','#f0edfb','#201738','#6642ca'],['#120f20','#211a34','#f7f2ff','#c3abff']],
 ['Evergreen',149,['#f6faf5','#e3efe6','#10392b','#206145'],['#0b312b','#123d35','#fff6df','#f1d38f']],
 ['Lagoon',178,['#f2fdfd','#d8f3f2','#092d37','#046469'],['#020e14','#071d23','#f3ffff','#72fbe3']],
 ['Crimson',357,['#ffffff','#f5f5f4','#161619','#c82521'],['#180e12','#2c1a21','#fff4ee','#ff8681']],
 ['Terracotta',23,['#fff5e8','#fae6d4','#452618','#a33f1a'],['#23140e','#3b251a','#ffefe0','#ffaf80']],
 ['Cobalt',229,['#f7faff','#e5efff','#142761','#1f42b5'],['#09142b','#12264b','#edf4ff','#95bcff']],
 ['Rose',326,['#fff5fa','#fae4f1','#42182f','#9e2d67'],['#21101d','#371b30','#fff2fa','#ff9bce']],
 ['Amber',45,['#fffbee','#f9edce','#372715','#835100'],['#211b10','#352c19','#fff8e4','#ffce67']],
 ['Graphite',0,['#fafafa','#eaeaea','#161616','#313131'],['#111214','#202022','#f7f7f7','#dedfe2']]
];
const heads=[['Cormorant','Corm,Georgia,serif'],['Lora','Lora,Georgia,serif'],['Space Grotesk','Space,Arial,sans-serif'],['Barlow Condensed','Barlow,Impact,sans-serif'],['Fraunces','Fraunces,Georgia,serif'],['DM Sans','DM,Arial,sans-serif'],['Caveat','Caveat,cursive'],['DM Mono','Mono,monospace']];
const bodies=[heads[5],heads[2],heads[1],['System','system-ui,sans-serif']];
const modes=['Light','Dark','Auto'], sizes=['Standard','Large','Larger'],shapes=['Original','Sharp','Soft','Pill'],spacing=['Compact','Regular','Airy'];
const initial=i=>({palette:i,mode:[1,2].includes(i)?1:0,heading:[0,1,2,3,4,2][i],body:i===2?1:0,size:0,shape:0,gap:1,still:0,custom:''});
const fields={palette:palettes.length,mode:3,heading:heads.length,body:bodies.length,size:3,shape:4,gap:3,still:2};
const hexOK=c=>typeof c==='string'&&/^#[0-9a-fA-F]{6}$/.test(c);
function clean(i,raw){
 const p=initial(i);
 for(const [key,n] of Object.entries(fields)){
  const val=raw?.[key];
  if(Number.isInteger(val)&&val>=0&&val<n)p[key]=val;
 }
 if(hexOK(raw?.custom))p.custom=raw.custom;
 return p;
}
let v=fixedView?.index??0,compact=false,preferences={favourites:[],theme:{}},popTimer,returnFocus;
let preview=null,tabIndex=0,revert=null,canSave=true;
const keyName='po-designs-2';
function restore(){
 if(fixedView){dock.hidden=true;document.documentElement.classList.add('standalone');return}
 try{
  const recent=JSON.parse(localStorage.getItem(keyName));
  const saved=recent||JSON.parse(localStorage.getItem('po-designs-1'));
  if(!saved)return;
  preferences.favourites=variants.map((_,i)=>i).filter(i=>saved.favourites?.includes(i));
  variants.forEach((x,i)=>{
   const old=saved.theme?.[i];
   if(recent)preferences.theme[i]=clean(i,old);
   else {
    const p=initial(i);
    if(old?.tone>0&&x.colour[old.tone])p.custom=x.colour[old.tone];
    if(old?.type===1)p.heading=i===0?1:0;
    if(old?.type===2)p.heading=i===2||i===5?5:2;
    p.still=+!!saved.still;preferences.theme[i]=p;
   }
  });
 }catch{canSave=false}
}
restore();
const pref=(i=v)=>clean(i,fixedView?.pref??(preview?.index===i?preview.style:preferences.theme[i]));
function persist(){
 if(fixedView)return;
 try{localStorage.setItem(keyName,JSON.stringify(preferences));canSave=true}catch{canSave=false}
}
const night=p=>p.mode===2?deviceDark.matches:p.mode===1;
const mix=(a,b,f)=>'#'+[1,3,5].map(k=>Math.round(parseInt(a.slice(k,k+2),16)*(1-f)+parseInt(b.slice(k,k+2),16)*f).toString(16).padStart(2,'0')).join('');
function luminance(hex){
 const c=[1,3,5].map(k=>parseInt(hex.slice(k,k+2),16)/255).map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4);
 return .2126*c[0]+.7152*c[1]+.0722*c[2];
}
function ratio(c,d){const a=luminance(c)+.05,b=luminance(d)+.05;return Math.max(a,b)/Math.min(a,b)}
function colours(p){
 const dark=night(p), selected=palettes[p.palette];
 if(!p.custom)return selected[dark?3:2];
 const base=dark?'#09090e':'#ffffff',toward=dark?'#ffffff':'#060610';
 const paper=mix(base,p.custom,dark?.085:.055),mist=mix(base,p.custom,dark?.18:.12),ink=mix(toward,p.custom,.13);
 let accent=p.custom;
 for(let t=1;t<=20&&Math.min(ratio(accent,mist),ratio(accent,paper))<4.6;t++)accent=mix(p.custom,toward,t*.05);
 return [paper,mist,ink,accent];
}
function hue(c){
 const [r,g,b]=[1,3,5].map(k=>parseInt(c.slice(k,k+2),16));
 const peak=Math.max(r,g,b),d=peak-Math.min(r,g,b);
 return d<10?null:((peak===r?(g-b)/d:peak===g?2+(b-r)/d:4+(r-g)/d)*60+360)%360;
}
function artFilter(p,i=v){
 const isDark=night(p);
 const target=p.custom?hue(p.custom):p.palette===8?null:palettes[p.palette][1];
 const shift=(target??0)-palettes[i][1];
 let filter=target===null?'grayscale(1)':`hue-rotate(${shift}deg)`;
 if(i===1||i===4)filter=target===null?'grayscale(1)':p.palette===i&&!p.custom?'none':'saturate(.85)';
 if(i===2&&!isDark)filter+=' invert(1) hue-rotate(180deg) saturate(1.5)';
 if(i===5&&isDark)filter+=' invert(1) hue-rotate(180deg) brightness(1.55)';
 if(i===0&&isDark)filter+=' brightness(.69) saturate(1.28)';
 if(i===3&&isDark)filter+=' brightness(.85)';
 return filter;
}
function styleVariant(){
 const p=pref(),root=document.documentElement;
 const [paper,mist,ink,accent]=colours(p);
 const on=ratio('#ffffff',accent)>=4.5?'#ffffff':'#080914';
 const set=(k,value)=>root.style.setProperty('--'+k,value);
 Object.entries({paper,mist,ink,accent,on,artwork:artFilter(p),display:heads[p.heading][1],body:bodies[p.body][1],weight:p.heading===3||p.heading===2&&[2,5].includes(v)?700:400,reading:[1,1.11,1.23][p.size],density:[.72,1,1.33][p.gap]}).forEach(([k,val])=>set(k,val));
 if(p.shape){set('r',['','0px','14px','999px'][p.shape]);set('card',['','0px','18px','32px'][p.shape])}
 else {root.style.removeProperty('--r');root.style.removeProperty('--card')}
 root.dataset.variant=slug();
 root.dataset.font=p.heading===initial(v).heading?'original':[0,1,4,6].includes(p.heading)?'serif':'sans';
 root.dataset.heading=p.heading;
 root.dataset.body=p.body;
 root.dataset.mode=night(p)?'dark':'light';
 root.dataset.size=p.size;
 root.dataset.palette=p.custom?'custom':p.palette;
 root.classList.toggle('still-mode',!!p.still);
 document.querySelector('meta[name=theme-color]').content=paper;
 const modeButton=dock.querySelector('[data-act="flip"]');
 if(modeButton){
  const title=night(p)?'Switch to light mode':'Switch to dark mode';
  modeButton.innerHTML=icon(night(p)?'sun':'moon',20);
  modeButton.title=title;modeButton.setAttribute('aria-label',title);
 }
 const thumb=dock.querySelector('.thumb[aria-pressed=true] img');
 if(thumb)thumb.style.filter=artFilter(p);
 dock.querySelectorAll('.thumb').forEach((el,i)=>{
  const local=pref(i);
  el.style.setProperty('--mini',artFilter(local,i));
  el.style.setProperty('--mini-paper',colours(local)[0]);
 });
}
const looksLikeOriginal=(i,p)=>JSON.stringify(initial(i))===JSON.stringify(p);
function encodeLook(p){
 return Object.keys(fields).map(k=>p[k]).join('')+p.custom.slice(1);
}
function decodeLook(i,code){
 if(!code||!/^[0-8][0-2][0-7][0-3][0-2][0-3][0-2][0-1](?:[0-9a-f]{6})?$/i.test(code))return null;
 const p=initial(i);
 Object.keys(fields).forEach((k,j)=>p[k]=Number(code[j]));
 if(code.length>8)p.custom='#'+code.slice(8);
 return p;
}
function linkTo(id='overview',share=false){
 const suffix=(!fixedView&&(share||preview?.index===v))?'?style='+encodeLook(pref()):'';
 return '#'+slug()+(id==='overview'?'':'/'+id)+suffix;
}
function publicLink(){return home+linkTo('overview',true)}
deviceDark.addEventListener?.('change',()=>{
 if(pref().mode!==2)return;
 styleVariant();
 if(modal.open&&modal.matches('.tuning'))paintEditor();
});


function notify(msg){notice.textContent=msg;notice.classList.add('on');clearTimeout(popTimer);popTimer=setTimeout(()=>notice.classList.remove('on'),2600)}
const sections={overview:'Overview',experience:'Experience',skills:'Skills',research:'Research',about:'About'};
function navigation(){
 const options=[['overview','about','experience','skills','research'],['overview','experience','research','skills','about'],['overview','research','skills','experience','about'],['overview','skills','experience','research','about'],['overview','about','experience','research','skills'],['overview','skills','research','experience','about']][v];
 const marks=[flower()+'Peace Odufuwa','<span class="monogram">PO</span> Clinical Journal',icon('atom',28)+'Peace Odufuwa',icon('pulse',37)+'PO',icon('sun',30)+'Peace Odufuwa',icon('book',28)+'Lab notebook'];
 return `<header><a href="#${slug()}" data-section="overview" class="wordmark" aria-label="Peace Odufuwa, home">${marks[v]}</a><nav aria-label="Main">${options.map((id)=>`<a href="${linkTo(id)}" data-section="${id}">${sections[id]}</a>`).join('')}</nav><div class="navend">${linkCV()}<button id="burger" data-act="menu" aria-expanded="false" aria-label="Open menu">${icon('menu',24)}</button></div></header>`;
}


function hero(){
 const primary=btn('experience','View experience','case');
 const secondary=btn('research','Explore research','book','ghost');
 const actions=(...links)=>`<div class="actions">${links.join('')}</div>`;
 const name='<h1>Peace <em>Odufuwa</em></h1>';
 const degree='Medical Laboratory Science';
 const label=t=>`<div class="label">${t}</div>`;
 const image=(i=v)=>`<div class="scene">${photo(i,'art')}</div>`;
 const parts=[
  `${image()}<div class="intro">${label(degree)}${name}<p>I’m a Bingham University graduate seeking a clinical internship after hospital rotations in Jos and Keffi.</p>${actions(primary,secondary)}</div><button class="hotspot" data-study="1" aria-label="Read about my seminar on immune memory"><span class="focusdot"></span><span class="stem"></span><span class="glass">${icon('plus',17)} Immune memory</span></button>`,
  `${image()}<div class="intro">${label('BMLS &nbsp; / &nbsp; Class of 2026')}${name}<p>My path into medical laboratory science began at a reception desk in Kuje and continued in the laboratories of Keffi and Jos.</p>${actions(btn('experience','Read my journal','book'),btn('about','My background',null,'ghost'))}</div><div class="phototag">Clinical training &nbsp; / &nbsp; 2023 – 2025</div>`,
  `${image()}<div class="intro">${label('Medical laboratory science &nbsp; / &nbsp; BMLS')}${name}<p>I studied lipid profiles in Gurku and explored how vaccines shape immune memory.</p>${actions(btn('research','Research archive','atom'),'<button class="btn ghost" data-study="0">'+icon('flask',19)+'Gurku study</button>')}</div>`,
  `<div class="intro">${label('Bingham University &nbsp; / &nbsp; BMLS 2026')}${name}</div>${image()}<div class="pulse-bottom"><div><b>${degree} graduate</b><p>Clinical training in Jos and Keffi. Seeking an internship in diagnostic laboratory practice.</p></div>${actions(btn('skills','Laboratory skills','micro'),btn('experience','Experience',null,'ghost'))}</div>`,
  `<div class="intro"><span class="hand">Hello, I’m</span>${name}<p>A medical laboratory science graduate from Bingham University. I’m looking for an internship where I can build on my hospital rotations and learn from experienced scientists.</p>${actions(btn('about','My story','person'),btn('experience','My training','book','ghost'))}</div><div class="still">${image()}<div class="seal"><svg viewBox="0 0 120 120" aria-hidden="true"><defs><path id="ring" d="M60 60m-45 0a45 45 0 1 1 90 0a45 45 0 1 1 -90 0"/></defs><text><textPath href="#ring" textLength="280">BINGHAM UNIVERSITY · BMLS · 2026 · </textPath></text></svg>${icon('sun',49)}</div></div>`,
  `<div class="intro">${label('BMLS &nbsp; / &nbsp; Bingham University')}${name}<p>My medical laboratory science notebook covers clinical placements, six areas of laboratory practice and two academic projects.</p><div class="note-index">${[['skills','Bench notes','micro'],['research','Research notes','book'],['experience','Placement notes','case']].map(([id,label,key])=>btn(id,label,key,'notelink')).join('')}</div></div><div class="sketch">${image()}<span>Clinical microscopy</span></div>`
 ];
 return `<section class="hero" id="overview"><div class="stage">${parts[v]}</div></section>`;
}
function experience(){
 const heading=['Clinical experience','The placement journal','Clinical rotations','Training history','My clinical journey','Placement notes'][v];
 const entry=(x,i)=>`<details ${i===0?'open':''}><summary><span><small>${x.date}</small><strong>${x.place}</strong><span>${x.role} · ${x.city}</span></span>${icon('plus',24)}</summary><div class="detail"><p>${x.text}</p><p>${x.extra}</p></div></details>`;
 const journal=v===1||v===4;
 const item=(r,i)=>`<article><small>${r.date}</small><h3>${r.title}</h3><b>${r.role} · ${r.place}, ${r.city}</b><p>${r.text}</p><p>${r.extra}</p></article>`;
 return `<section id="experience" class="block ${journal?'journal':'rotations'}"><div class="wrap"><div class="intro-col"><div class="label">Kuje · Keffi · Jos</div><h2>${heading}</h2>${photo(v===1?4:1,'clinical-img')}</div><div class="entries">${journal?[...roles].reverse().map(item).join(''):roles.map(entry).join('')}</div></div></section>`;
}
function showSkill(i){
 const [name,key,short,info]=skills[i];
 return `<div class="big-icon">${icon(key,52)}</div><h3>${name}</h3><p>${short}</p><p>${info}</p>`;
}
function lab(){
 const title=['Laboratory skills','At the bench','Lab disciplines','Laboratory skills','What I’ve practised','Bench notes'][v];
 const cards=v===3||v===4;
 return `<section class="block skills ${cards?'cardlab':''}" id="skills"><div class="wrap"><div class="label">Medical laboratory science</div><h2>${title}</h2><div class="lab">${cards?skills.map(([name,key,short,info],i)=>`<button class="labcard" data-topic="${i}"><span>${icon(key,34)}${icon('plus')}</span><strong>${name}</strong><span>${short}</span></button>`).join(''):`<div class="subjects">${skills.map(([name,key],i)=>`<button data-skill="${i}" aria-pressed="${i===0}">${icon(key,24)}${name}</button>`).join('')}</div><div class="subject" aria-live="polite">${showSkill(0)}</div>`}</div></div></section>`;
}
function research(){
 const heading=['Research & seminar','Academic work','Research archive','Research','My academic work','Research notes'][v];
 return `<section class="block research" id="research"><div class="wrap"><div class="label">Bingham University</div><h2>${heading}</h2><div class="papers">${studies.map((x,i)=>`<button class="paper" data-study="${i}"><span class="cover">${photo(x.img)}</span><span class="papertext"><small>${x.field}</small><strong>${x.name}</strong><span>${x.note}</span></span><span class="plus">${icon('plus',22)}</span></button>`).join('')}</div></div></section>`;
}
function about(){
 return `<section id="about" class="block about"><div class="wrap"><div><div class="label">About me</div><h2>${['Peace Oluwasemilore Odufuwa','An introduction','Profile','About Peace','From Kuje to Karu','Personal record'][v]}</h2><p>${v===0?'I studied Medical Laboratory Science at Bingham University in Karu, Nasarawa State.':bio}</p><p>${aspiration}</p>${linkCV('Download my CV')}</div><div class="profile-list"><article><small>2021 – 2026</small><h3>Bachelor of Medical Laboratory Science</h3><p>Bingham University, Karu</p></article><article><small>27 November 2026</small><h3>Professional induction</h3><p>Inducted into the Medical Laboratory Science profession.</p></article><article><small>Working with others</small><h3>Teamwork and communication</h3><p>My placements involved both welcoming patients and working with laboratory teams. Each setting called for attention to detail and adaptability.</p></article></div></div></section>`;
}
function content(){
 return [[experience,lab,research,about],[experience,research,lab,about],[research,lab,experience,about],[lab,experience,research,about],[about,experience,research,lab],[lab,research,experience,about]][v].map(make=>make()).join('');
}
function footer(){return `<footer><div class="wrap"><a data-section="overview" href="#${slug()}">Back to top</a><span>Peace Odufuwa · BMLS</span>${linkCV()}</div></footer>`}

function markNav(id){
 site.querySelectorAll('nav a').forEach(a=>a.dataset.section===id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
}
function draw(){
 styleVariant();
 site.innerHTML=navigation()+hero()+`<div id="work" tabindex="-1">${content()}</div>`+footer();
 document.title=`${variants[v].name} · Peace Odufuwa · Medical Laboratory Science`;
 markNav('overview');renderDock();
}


const fave=(i=v)=>preferences.favourites.includes(i);
function favButton(i=v){return tool('favourite'+i,'heart',(fave(i)?'Remove ':'Save ')+variants[i].name+(fave(i)?' from favourites':' to favourites'),fave(i)?'loved':'')}
function renderDock(){
 if(fixedView)return;
 dock.classList.toggle('collapsed',compact);
 if(compact){dock.innerHTML=`<button data-act="collapse" class="return">${icon('grid',17)} Designs</button>`;return}
 const options=variants.map(({name},i)=>`<button data-choice="${i}" title="${n2(i)} · ${name}" aria-label="Design ${i+1}, ${name}" aria-pressed="${i===v}" class="thumb thumb${i}" style="--mini:${artFilter(pref(i),i)};--mini-paper:${colours(pref(i))[0]}">${photo(i)}${fave(i)?'<span class="loved">'+icon('heart',14)+'</span>':''}</button>`).join('');
 dock.innerHTML=`<button class="collection" data-act="gallery" title="View all six designs" aria-label="View all six designs">${icon('grid',21)}<span><small><span class="desktag">Design </span>${n2(v)} / 06<span class="phonetag"> · ${variants[v].name}</span></small><b>${variants[v].name}</b></span></button><i></i><div class="choices">${options}</div><i></i><div class="tools">${favButton()}${tool('flip',night(pref())?'sun':'moon',night(pref())?'Switch to light mode':'Switch to dark mode','modeflip',20)}<button data-act="tune" class="tuneButton" aria-label="Personalise this design">${icon('tune',18)} <span>Personalise</span></button>${tool('collapse','expand','Hide design controls')}</div>`;
 styleVariant();
}
function openDialog(kind,html){
 if(!modal.open)returnFocus=document.activeElement;
 modal.className=kind;
 modal.innerHTML=tool('close','cross','Close','close',23)+html;
 if(!modal.open){modal.showModal();document.body.classList.add('locked')}else modal.querySelector('.close').focus({preventScroll:true});
 modal.scrollTop=0;
}
function gallery(){
 const short=variants.map((x,i)=>`<article class="option ${i===v?'selected':''}"><button data-choice="${i}"><span class="sample thumb${i}" style="--mini:${artFilter(pref(i),i)};--mini-paper:${colours(pref(i))[0]}">${photo(i)}${i===v?`<span class="viewing">${icon('check',16)} Viewing</span>`:''}</span><strong>${n2(i)} &nbsp; ${x.name}</strong><span>${x.desc}</span></button>${favButton(i)}</article>`).join('');
 openDialog('gallery',`<h2 id="modalTitle">Six portfolio designs</h2><p>Open a design to explore it. Save your favourites with the heart.</p><div class="samplegrid">${short}</div><div class="gallery-actions"><button class="dark" data-act="choice">${icon('copy',17)} Share my choice</button><button class="pale" data-act="tune">${icon('tune',17)} Personalise ${variants[v].name}</button><button class="pale" data-act="export">${icon('download',17)} Download ${variants[v].name}</button></div><p class="dlstatus" role="status"></p>`);
}

const pick=(key,value,label,body,cls='')=>`<button type="button" class="${cls}" aria-label="${label}" aria-pressed="${pref()[key]===value}" data-setting="${key}" data-val="${value}">${body}</button>`;
const strip=(key,opts,names=[])=>`<div class="segments cols${opts.length}">${opts.map((label,i)=>pick(key,i,label,(names[i]?icon(names[i],17):'')+label)).join('')}</div>`;
const tabs=['Colours','Fonts','Details'];
function controls(){
 if(tabIndex===0){
  const swatches=palettes.map(([label],i)=>pick('palette',i,label,`<span class="swatches"></span><span>${label}</span><b class="chosen">${icon('check',13)}</b>`,'palette')).join('');
  return `<div class="editline"><h3>Appearance</h3></div>${strip('mode',modes,['sun','moon','system'])}
  <div class="editline"><h3>Colour palette</h3><span class="currentColour"></span></div><div class="swatchgrid">${swatches}</div>
  <div class="customline"><label for="wheel"><span class="wheel-wrap"><input id="wheel" type="color" aria-label="Custom colour"></span>Custom colour</label><div class="hex"><span>#</span><input id="hexcode" type="text" aria-label="Six-digit hex colour" autocapitalize="characters" autocomplete="off" spellcheck="false" maxlength="7"></div></div>
  <p class="assist" id="contrastInfo"></p>`;
 }
 if(tabIndex===1){
  return `<div class="typeproof"><div>Peace <em>Odufuwa</em></div><p>Medical Laboratory Science</p></div>
  <div class="editline"><h3>Heading font</h3></div><div class="fontlist">${heads.map(([name,css],i)=>pick('heading',i,name,`<span style="font-family:${css};font-weight:${i===3?700:400}">Aa</span>${name}`)).join('')}</div>
  <div class="editline"><h3>Body font</h3></div><div class="fontlist bodies">${bodies.map(([name,css],i)=>pick('body',i,name+' for body text',`<span style="font-family:${css}">${name}</span>`)).join('')}</div>
  <div class="editline"><h3>Reading size</h3></div>${strip('size',sizes)}`;
 }
 return `<div class="editline"><h3>Button shape</h3></div><div class="corners">${shapes.map((name,i)=>pick('shape',i,name,`<span class="outline edge${i}"></span>${name}`)).join('')}</div>
 <div class="editline"><h3>Section spacing</h3></div>${strip('gap',spacing)}
 <div class="editline"><h3>Motion</h3></div>${strip('still',['Animated','Reduced'],['pulse','pause'])}
 <p class="assist">Your device’s reduced motion setting always takes priority.</p>
 <div class="editscope"><h3>Use this look throughout</h3><p>Match the colours, fonts and spacing on the other designs. Keep each layout and its artwork.</p><button data-act="all">${icon('layers',18)} Apply to all six</button></div>`;
}
function tuning(fresh=true){
 if(fresh){tabIndex=0;revert=null}
 openDialog('tuning',`<div class="studio"><div class="editorhead"><div><small>Design ${n2(v)} · ${variants[v].name}</small><h2 id="modalTitle">Personalise</h2></div><button data-act="shuffle" class="shuffle">${icon('dice',18)} Surprise me</button></div>
 <div class="tabstrip" role="group" aria-label="Personalisation sections">${tabs.map((label,i)=>`<button data-tab="${i}" aria-pressed="${i===tabIndex}">${icon(['palette','type','tune'][i],17)}${label}</button>`).join('')}</div>
 <div class="editbody" id="options">${controls()}</div>
 <div class="editfoot"><div class="savebar"><span id="saved" role="status"></span><button data-act="undo">Undo</button><button data-act="reset">${icon('reset',15)} Reset</button></div>
 <div class="endactions"><button data-act="choice">${icon('share',18)} Share look</button><button class="accept" data-act="close">${icon('check',18)} Done</button></div></div></div>`);
 paintEditor();
}
function paintEditor(status){
 const p=pref();
 if(!modal.open||!modal.matches('.tuning'))return;
 modal.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.tab===tabIndex));
 modal.querySelectorAll('[data-setting]').forEach(b=>{
  const k=b.dataset.setting,i=+b.dataset.val;
  b.setAttribute('aria-pressed',i===p[k]&&(k!=='palette'||!p.custom));
  if(k==='palette'){
   const [paper,mist,ink,accent]=colours({...p,custom:'',palette:i});
   b.querySelector('.swatches').style.background=`linear-gradient(100deg,${paper} 0% 24%,${mist} 24% 48%,${accent} 48% 75%,${ink} 75% 100%)`;
  }
 });
 if($('#wheel')){
  const c=p.custom||colours(p)[3];
  $('.currentColour').textContent=p.custom?'Custom':palettes[p.palette][0];
  $('#wheel').value=c;
  if(document.activeElement!==$('#hexcode'))$('#hexcode').value=c.slice(1).toUpperCase();
  $('.customline').classList.toggle('picked',!!p.custom);
  $('#contrastInfo').textContent=p.custom&&colours(p)[3].toLowerCase()!==p.custom.toLowerCase()?'Adjusted to '+colours(p)[3].toUpperCase()+' for readable text.':'Pick a colour or enter a six-digit hex code.';
 }
 $('#saved').textContent=status||(canSave?(preview?'Shared look':looksLikeOriginal(v,p)?'Original style':'Saved on this device'):'This session only');
 modal.querySelector('[data-act=undo]').hidden=!revert;
}
function backup(){revert={preferences:JSON.parse(JSON.stringify(preferences)),preview}}
function refreshStyle(message){
 styleVariant();persist();
 if(!fixedView&&location.hash.includes('?style=')){
  const oldSection=location.hash.split('?')[0].split('/')[1];
  try{history.replaceState(null,'',linkTo(sections[oldSection]?oldSection:'overview',true))}catch{}
 }
 paintEditor(canSave?message:'This session only');
}
function applyTheme(changes,keepUndo=false){
 if(!keepUndo)backup();
 preferences.theme[v]=clean(v,{...pref(),...changes});preview=null;
 refreshStyle();
}
function useAll(){
 backup();
 const style=pref();preview=null;
 variants.forEach((_,i)=>preferences.theme[i]={...style});
 refreshStyle('Applied to all six');
}
function undo(){
 if(!revert)return;
 ({preferences,preview}=revert);revert=null;refreshStyle('Undone');
}
function shuffle(){
 const p=pref(),one=arr=>arr[Math.floor(Math.random()*arr.length)];
 const pair=one([[0,0],[1,1],[2,0],[3,1],[4,0],[5,2],[6,0],[7,1]].filter(([h])=>h!==p.heading));
 applyTheme({palette:(p.palette+1+Math.floor(Math.random()*8))%9,custom:'',heading:pair[0],body:pair[1],shape:one([1,2,3])});
}
function choice(){
 const p=pref(),x=variants[v];
 const rest=preferences.favourites.filter(i=>i!==v).map(i=>`${n2(i)} ${variants[i].name}`);
 const mode=p.mode===2?'automatic mode':modes[p.mode].toLowerCase()+' mode';
 const message=`I like design ${n2(v)}, ${x.name}, in ${mode} with ${p.custom||palettes[p.palette][0]} colours. I chose ${heads[p.heading][0]} for headings and ${bodies[p.body][0]} for body text.${rest.length?' I also liked '+new Intl.ListFormat('en-GB').format(rest)+'.':''}\n\nHere’s my look ${publicLink()}`;
 openDialog('choicebox',`<h2 id="modalTitle">Share my look</h2><p>Anyone with this link can see your version of ${x.name}. Your favourites stay on this device unless you include them in the message.</p><div class="looklink"><input readonly aria-label="Link to this look" value="${publicLink()}"><button class="dark" data-act="copy-link">${icon('link',17)} Copy link</button></div><label for="message">Message to send</label><textarea id="message" aria-label="My design choice" rows="6">${message}</textarea><div class="gallery-actions"><button class="dark" data-act="copy">${icon('copy',17)} Copy message</button><button class="pale" data-act="gallery">All designs</button></div><p id="result" role="status"></p>`);
}
async function copyNote(justLink=false){
 const area=modal.querySelector(justLink?'.looklink input':'textarea');let copied=false;
 try{await navigator.clipboard.writeText(area.value);copied=true}catch{area.focus();area.select();try{copied=document.execCommand('copy')}catch{}}
 if($('#result'))$('#result').textContent=copied?(justLink?'Link copied.':'Message copied.'):'Select the text and use Copy on your device.';
}
const editorIcons={
 moon:'<path d="M20.7 14.2A9 9 0 0 1 9.8 3.3 9 9 0 1 0 20.7 14.2Z"/>',
 system:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8m-4-4v4"/>',
 dice:'<rect x="3" y="3" width="18" height="18" rx="4" transform="rotate(-10 12 12)"/><path d="M7.5 9h.1m4.4 3h.1m4.4 3h.1M15 7.5h.1m-6.1 9h.1" stroke-width="2.8"/>',
 type:'<path d="M3 7V4h13v3M9.5 4v16M6 20h7m0-8V10h9v2m-4.5-2v10M15 20h5"/>',
 palette:'<path d="M12 2a10 10 0 0 0 0 20 2.3 2.3 0 0 0 1.8-3.8c-1.6-2-.2-4 1.7-4H18a4 4 0 0 0 4-4C22 5.5 17 2 12 2Z"/><path d="M7 10h.1M11 6.5h.1M16 8h.1M6.5 15h.1" stroke-width="2.8"/>',
 pause:'<path d="M8 5v14m8-14v14" stroke-width="3"/>',
 reset:'<path d="M3 5v6h6M3 11a9 9 0 1 1 2 7"/>',
 link:'<path d="M10 13a5 5 0 0 0 7.5.4l3-3a5 5 0 0 0-7-7l-1.6 1.5M14 11a5 5 0 0 0-7.5-.4l-3 3a5 5 0 0 0 7 7l1.6-1.5"/>',
 share:'<circle cx="17.5" cy="5" r="3"/><circle cx="5" cy="12" r="3"/><circle cx="17.5" cy="19" r="3"/><path d="m7.6 10.6 7.3-4.2m-7.3 7 7.3 4.2"/>'
};
Object.assign(icons,editorIcons);
modal.addEventListener('input',e=>{
 const t=e.target;
 if(t.id==='wheel'){applyTheme({custom:t.value},t.dataset.started==='yes');t.dataset.started='yes'}
 if(t.id==='hexcode'){
  const c='#'+t.value.trim().replace(/^#/,'');
  t.setAttribute('aria-invalid',!hexOK(c));
  if(hexOK(c))applyTheme({custom:c.toLowerCase()});
  else $('#contrastInfo').textContent='Enter six characters using 0–9 and A–F.';
 }
});
modal.addEventListener('change',e=>{
 if(e.target.id==='wheel')delete e.target.dataset.started;
});
modal.addEventListener('focusout',e=>{
 if(e.target.id==='hexcode'){
  e.target.removeAttribute('aria-invalid');
  e.target.value=(pref().custom||colours(pref())[3]).slice(1).toUpperCase();paintEditor();
 }
});


function study(i){
 const item=studies[i];
 openDialog('study',`<div class="cover">${photo(item.img)}</div><div class="read"><small>${item.field}</small><h2 id="modalTitle">${item.name}</h2><h3>${item.headline}</h3><p>${item.body}</p><div class="fact"><small>${item.label}</small>${item.value}</div><button class="textbutton" data-study="${1-i}">${icon('book',18)} ${studies[1-i].name}</button></div>`);
}

function menu(state){
 $('header').classList.toggle('open',state);
 const el=$('#burger');el.setAttribute('aria-expanded',state);el.setAttribute('aria-label',state?'Close menu':'Open menu');el.innerHTML=icon(state?'cross':'menu',24);
}
function choose(i,remember=true){
 if(modal.open)modal.close();
 if(remember&&i!==v)preview=null;
 v=fixedView?.index??i;compact=false;draw();
 if(remember)setHash('overview');
 window.scrollTo({top:0,behavior:'instant'});
}
function setHash(id){
 const dest=linkTo(id);
 if(location.hash!==dest){try{history.pushState(null,'',dest)}catch{location.hash=dest}}
}
function go(id,animate=true){
 if(!Object.hasOwn(sections,id))return;
 menu(false);
 const el=document.getElementById(id);
 el.scrollIntoView({behavior:animate&&!pref().still&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'smooth':'instant'});
 markNav(id);
}
function route(){
 const [routePath,params]=location.hash.slice(1).split('?');
 const [token,sec]=routePath.toLowerCase().split('/');
 const i=variants.findIndex(x=>x.name.toLowerCase()===token);
 const look=!fixedView&&i>=0&&decodeLook(i,new URLSearchParams(params).get('style'));
 preview=look?{index:i,style:look}:null;
 choose(Math.max(0,i),false);
 const to=i===-1?token:sec;
 if(Object.hasOwn(sections,to)&&to!=='overview')requestAnimationFrame(()=>go(to,false));
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a');
 if(!b){
  if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}
  if(!e.target.closest('header')&&$('header.open'))menu(false);
  return;
 }
 const d=b.dataset,a=d.act,keys=e.detail===0;
 if(b.classList.contains('skip')){e.preventDefault();const first=$('#work section');setHash(first.id);go(first.id);$('#work').focus({preventScroll:true});return}
 if(d.section){e.preventDefault();setHash(d.section);go(d.section);return}
 if(d.choice!==undefined){choose(+d.choice);if(keys)dock.querySelector('[aria-pressed=true]')?.focus({preventScroll:true});return}
 if(d.study!==undefined){study(+d.study);return}
 if(d.topic!==undefined){openDialog('topic',`<div class="read">${showSkill(+d.topic).replace('<h3>','<h3 id="modalTitle">')}</div>`);return}
 if(d.skill!==undefined){
  document.querySelectorAll('[data-skill]').forEach(el=>el.setAttribute('aria-pressed',el===b));
  $('.subject').innerHTML=showSkill(+d.skill);
  if(matchMedia('(max-width:720px)').matches&&$('.subject').getBoundingClientRect().bottom>innerHeight-98)$('.subject').scrollIntoView({block:'center',behavior:pref().still?'instant':'smooth'});
  return;
 }
 if(d.tab!==undefined){
  tabIndex=+d.tab;
  $('#options').innerHTML=controls();$('#options').scrollTop=0;
  paintEditor();return;
 }
 if(d.setting){
  applyTheme({[d.setting]:+d.val,...(d.setting==='palette'?{custom:''}:{})});return;
 }
 if(!a)return;
 if(a.startsWith('favourite')){
  const i=Number(a.slice(-1));
  if(fave(i))preferences.favourites=preferences.favourites.filter(n=>n!==i);else preferences.favourites.push(i);
  persist();renderDock();
  if(modal.open){const y=modal.scrollTop;gallery();modal.scrollTop=y}
  else notify(variants[i].name+(fave(i)?' saved to favourites':' removed from favourites'));
  if(keys)(modal.open?modal:dock).querySelector(`[data-act="${a}"]`).focus({preventScroll:true});
  return;
 }
 switch(a){
  case 'gallery':gallery();break;
  case 'collapse':compact=!compact;renderDock();if(keys)dock.querySelector('button').focus();break;
  case 'close':modal.close();break;
  case 'tune':tuning();break;
  case 'flip':applyTheme({mode:night(pref())?0:1});break;
  case 'reset':applyTheme(initial(v));break;
  case 'shuffle':shuffle();break;
  case 'undo':undo();break;
  case 'all':useAll();break;
  case 'copy-link':copyNote(true);break;
  case 'choice':choice();break;
  case 'copy':copyNote();break;
  case 'export':downloadDesign(b);break;
  case 'menu':menu(!$('header.open'));break;
 }
});

modal.addEventListener('close',()=>{document.body.classList.remove('locked');if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true})});
document.addEventListener('keydown',e=>{
 if(modal.open||e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.key==='Escape'){if($('header.open'))menu(false);else if(compact){compact=false;renderDock()}}
 if(!fixedView&&e.key>='1'&&e.key<='6'&&e.key.length===1)choose(+e.key-1);
 if(dock.contains(e.target)&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();choose((v+(e.key==='ArrowLeft'?5:1))%6);dock.querySelector('[aria-pressed=true]').focus()}
});
let updating=false;
function scrollState(){
 const y=scrollY;const h=$('header');
 h.classList.toggle('scrolled',y>34);
 const active=[...site.querySelectorAll('section[id]')].filter(section=>section.getBoundingClientRect().top<=innerHeight*.31).pop();
 if(active)markNav(active.id);
 document.body.classList.toggle('reading',y>innerHeight*.52);
 updating=false;
}
window.addEventListener('scroll',()=>{if(!updating){requestAnimationFrame(scrollState);updating=true}},{passive:true});
window.addEventListener('hashchange',route);
if('scrollRestoration' in history)history.scrollRestoration='manual';
route();


// Allow horizontal gestures on the cover only. Keep vertical scrolling and browser edge gestures intact.
let swipe;
site.addEventListener('touchstart',e=>{
 swipe=null;
 if(fixedView || e.touches.length!==1 || compact || !e.target.closest('.stage') || e.target.closest('button,a'))return;
 const {clientX:x,clientY:y}=e.touches[0];
 if(x>30&&x<innerWidth-30)swipe={x,y};
},{passive:true});
site.addEventListener('touchend',e=>{
 if(!swipe||!e.changedTouches.length||modal.open)return;
 const dx=e.changedTouches[0].clientX-swipe.x,dy=e.changedTouches[0].clientY-swipe.y;
 swipe=null;
 if(Math.abs(dx)>80 && Math.abs(dx)>2.8*Math.abs(dy))choose((v+(dx>0?5:1))%6);
},{passive:true});


async function downloadDesign(button){
 const status=modal.querySelector('.dlstatus');
 const data={index:v,pref:pref()};
 const file='Peace-Odufuwa-'+variants[v].name+'.html';
 button.disabled=true;
 try{
  const template=document.getElementById('font-licences');
  let html;
  if(template){
   const source=document.documentElement.cloneNode(true);
   source.querySelector('#site').replaceChildren();
   source.querySelector('#dock').replaceChildren();
   source.querySelector('#modal').replaceChildren();
   source.querySelector('#modal').removeAttribute('open');
   source.querySelector('#notice').replaceChildren();
   source.querySelector('#notice').removeAttribute('class');
   source.querySelector('body').removeAttribute('class');
   html='<!doctype html>\n'+source.outerHTML;
  } else {
   const res=await fetch('Peace-Odufuwa-Portfolios.html?v=3',{cache:'no-cache'});
   if(!res.ok)throw new Error('Could not load portfolio');
   html=await res.text();
  }
  const token='const fixedView='+'null;';
  if(!html.includes(token))throw new Error('Unavailable');
  html=html.replace(token,'const fixedView='+JSON.stringify(data)+';');
  const blob=new Blob([html],{type:'text/html;charset=utf-8'});
  const a=document.createElement('a');a.download=file;a.href=URL.createObjectURL(blob);document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),60000);
  status.textContent='Open '+file+' in a browser to view the portfolio without design controls.';
 }catch{
  status.textContent='The download could not start. Please open the portfolio in a browser and try again.';
 }finally{button.disabled=false}
}

