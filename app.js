{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],root=document.documentElement;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=s=>s.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
let L='ar',typed='';

/* ---- plates ---- */
const star='<path d="M0-3 .7-1 2.9-.9 1.1.4 1.8 2.4 0 1.2-1.8 2.4-1.1.4-2.9-.9-.7-1z" ';
const eu=`<svg viewBox="-20 -20 40 40" fill="#fc0" aria-hidden="true">${Array.from({length:12},(_,i)=>star+`transform="translate(${(15*Math.sin(i*Math.PI/6)).toFixed(1)} ${(-15*Math.cos(i*Math.PI/6)).toFixed(1)})"/>`).join('')}</svg>`;
const uk='<svg viewBox="0 0 60 36" aria-hidden="true"><path d="M0 0h60v36H0z" fill="#012169"/><path d="M0 0l60 36M60 0L0 36" stroke="#fff" stroke-width="7"/><path d="M0 0l60 36M60 0L0 36" stroke="#c8102e" stroke-width="3"/><path d="M30 0v36M0 18h60" stroke="#fff" stroke-width="12"/><path d="M30 0v36M0 18h60" stroke="#c8102e" stroke-width="7"/></svg>';
const digits=s=>s.replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
/* p: {t main text, n digits, w Egyptian letters, s strip pair, f frame text, r region} */
function plate(l,p){
  const t=esc(p.t),n=`style="--n:${Math.max([...p.t].length,6)}"`,tx=`<span class="tx" ${n}>${t}</span>`;
  if(l==='ar')return p.mail?`<span class="plate"><span class="strip"><span>للتعاون</span><span dir="ltr">Ads &amp; Collabs</span></span><span class="addr">${esc(p.mail)}</span></span>`
    :`<span class="plate"><span class="strip"><span>${p.s[0]}</span><span dir="ltr">${p.s[1]}</span></span><span class="nums${p.wide?' w':''}" style="--n:${Math.max([...p.w].length,3)}"><span>${[...digits(p.n)].map(c=>`<i>${esc(c)}</i>`).join('')}</span><span>${esc([...p.w].join(' '))}</span></span></span>`;
  const side=(x,r='')=>`<span class="eu${r}">${x}</span>`;
  const b={en:side(uk+'<b>UK</b>')+tx,es:side(eu+'<b>E</b>')+tx,it:side(eu+'<b>I</b>')+tx+side('<em>26</em><b>YH</b>',' r'),fr:side(eu+'<b>F</b>')+tx+side(`<em>YH</em><b>${p.r}</b>`,' r'),
    de:side(eu+'<b>D</b>')+(p.c?`<span class="tx" style="--n:${Math.max([...p.c,...p.d].length+3,9)}">${esc(p.c)}<span class="seal"><i></i><i></i></span>${esc(p.d)}</span>`:tx)+'<i class="flag"></i>',
    ru:tx+`<span class="reg"><b>${p.r}</b><span>RUS<i></i></span></span>`}[l];
  return `<span class="hold"><span class="pl ${l}">${b}</span><span class="frame">${esc(p.f)}</span></span>`;
}
/* D: his numbers and videos. A copy ships in the page; data.json, refreshed daily, replaces it. */
let D=JSON.parse($('#base').textContent);
const ACC=[['Instagram','إنستجرام','ig','إنس','IG','NST'],['TikTok','تيك توك','tt','تيك','TT','TKT'],['YouTube','يوتيوب','yt','يوت','YT','YTB'],['Facebook','فيسبوك','','فيس','FB','FBK']];
const short=n=>n<1e5?String(n):Math.floor(n/1000)+'K';
const accPlate=(l,[en,ar,s,w,k,k3],c=s&&short(D.foll[s]))=>plate(l,{f:en,s:[ar,en],n:c||'YH',w,r:k,c:k,d:c?`YH ${c}`:'YH',
  t:{ar:'',en:c?`${k} ${c}`:`${k} YH`,es:c?`${c.padStart(4,0)} ${k3}`:`YH ${k3}`,it:c?`${k} ${c} YH`:`${k} YH`,fr:c?`${k}-${c}-YH`:`${k}-YH`,ru:c?`У ${c} Н`:'УН',de:k}[l]});
const MAIL='carsbyheikal@gmail.com';
const mailPlate=l=>plate(l,{mail:MAIL,t:MAIL.toUpperCase(),f:'Ads & Collabs',r:'AD'});
function minePlate(l){
  const v=(typed||T[l].who).trim()||T[l].who,num=(v.match(/[\d٠-٩]/g)||[]).join('').slice(0,4),w=v.replace(/[\d٠-٩\s]/g,'');
  return plate(l,{f:'@usfheikal',s:['مصر','EGYPT'],n:num||'26',w:w||'يه',wide:true,r:l==='ru'?'26':'YH',t:v.toLocaleUpperCase(l),c:'YH',d:v.toLocaleUpperCase(l)});
}
const mounts=$$('.mount'),draw=(m,l)=>m.innerHTML=m.dataset.p==='mine'?minePlate(l):m.dataset.p==='mail'?mailPlate(l):accPlate(l,ACC[m.dataset.p]);
let timers=[];
function swap(l){
  timers.forEach(clearTimeout);timers=[];
  mounts.forEach((m,i)=>{
    if(calm){draw(m,l);return}
    const d=(i%4)*90;m.classList.remove('in');m.classList.remove('out');void m.offsetWidth;
    m.style.setProperty('--d',d+'ms');m.classList.add('out');
    timers.push(setTimeout(()=>{draw(m,l);m.style.setProperty('--d','0ms');m.classList.remove('out');m.classList.add('in')},560+d),setTimeout(()=>m.classList.remove('in'),1150+d));
  });
}

/* ---- languages ---- */
const unit={ar:' ألف',en:'K',es:' mil',it:' mila',fr:' k',ru:' тыс.',de:' Tsd.'},mega={ar:' مليون',en:'M',es:' M',it:' mln',fr:' M',ru:' млн',de:' Mio.'};
const whole=n=>(+n).toLocaleString(L==='ar'?'en':L);
const big=n=>{n=+n||0;if(n<1000)return whole(Math.round(n));const m=n>=1e6,s=String(Math.floor(n/(m?1e5:100))/10);return(L==='ar'||L==='en'?s:s.replace('.',','))+(m?mega:unit)[L]};
const day=(s,y)=>new Intl.DateTimeFormat(L==='ar'?'ar-EG-u-nu-latn':L==='en'?'en-GB':L,{day:'numeric',month:'long',...(y&&{year:'numeric'}),timeZone:'UTC'}).format(new Date(s+'T00:00Z'));
const sum=(i,y)=>(D.ig[i]||0)+(y&&D.yt[y]||0);
for(const e of $$('[data-t]'))T.ar[e.dataset.t]??=e.textContent;
const tr=k=>T[L][k]??T.en[k];
function say(e){const k=e.dataset.t;e.textContent=tr(k).replace('{i}',whole(D.foll[e.dataset.i])).replace('{n}',whole(D.ytVideos))}
/* data-n="stat:ig", "ig:<reel>", "yt:<short>" or "sum:<reel>:<short>" */
function tell(e){const[k,i,y]=e.dataset.n.split(':');e.textContent=k==='sum'?tr('views').replace('{a}',big(sum(i,y))):big(k==='stat'?D.stat[i]:D[k][i])}
function words(){$$('[data-t]').forEach(say);$$('[data-n]').forEach(tell);$('#asof').textContent=tr('asof').replace('{d}',day(D.updated,true)).replace(/\.\.$/,'.');stories()}

/* ---- video cards, built from D ---- */
const pic={};for(const c of $$('#wall .card'))pic[c.dataset.id]=c.querySelector('img').src;
let sort='',all=false;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const title=v=>v.c!=null?tr('c'+v.c):v.t[L]||v.t.en||v.t.ar;
function card(v,latest){
  const c=el('article','card'),a=el('a'),m=el('img'),k=el('div','lk'),u=`https://www.instagram.com/reel/${encodeURIComponent(v.id)}/`;
  a.href=u;m.src=pic[v.id]||v.img;m.alt=title(v);m.width=360;m.height=640;m.loading='lazy';a.append(m);
  if(latest&&Date.parse(D.updated)-Date.parse(v.date)<8*864e5)a.append(el('span','tag',tr('newb')));
  const link=(h,n,x)=>{const b=el('a');b.href=h;b.append(el('span','',tr(n)),' ',el('b','',big(x)));k.append(b)};
  link(u,'IG',D.ig[v.id]);if(v.yt)link('https://www.youtube.com/shorts/'+encodeURIComponent(v.yt),'YT',D.yt[v.yt]);
  c.append(a,el('h3','',title(v)),el('p','num',tr('views').replace('{a}',big(sum(v.id,v.yt)))+(latest?' · '+day(v.date):'')),k);return c;
}
function wall(){
  const by=[...D.vids].sort((a,b)=>(D.ig[b.id]||0)-(D.ig[a.id]||0)),f=by.filter(v=>!sort||v.kind===sort),n=all||sort?f.length:12;
  $('#wall').replaceChildren(...f.slice(0,n).map(v=>card(v)));$('#more').hidden=f.length<=n;
  $('#fresh').replaceChildren(...[...D.vids].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,4).map(v=>card(v,true)));
  watch?.();
}
/* ---- story ads, from D.stories: the video plays here, because a story leaves the app after a day ---- */
const vw=$('#viewer'),vid=vw.querySelector('video');
const was=s=>tr('stO').replace('{p}',tr(s.on==='tt'?'TK':'IG'));
function stories(){
  $$('.ad.st').forEach(e=>e.remove());
  $('.ads').prepend(...[...(D.stories||[])].sort((a,b)=>b.date.localeCompare(a.date)).map(s=>{
    const c=el('article','ad st'),r=el('button','ring'),m=el('img'),x=el('div'),h=el('h3'),k=el('div','lk'),w=el('button','see',tr('stW')),name=s.name[L]||s.name.en||s.name.ar;
    m.src=s.img;m.alt='';m.width=360;m.height=640;m.loading='lazy';r.setAttribute('aria-label',tr('stW')+': '+name);
    r.append(m,el('i','tri'));h.append(el('bdi','',name));k.append(w);
    for(const b of[r,w]){b.type='button';b.addEventListener('click',()=>play(s,name))}
    x.append(h,el('p','',s.t[L]||s.t.en||s.t.ar),el('p','num',was(s)+' · '+day(s.date).replace(/ /g,'\u00a0')),k);c.append(r,x);return c;
  }));
}
function play(s,name){
  if(eng)stopEng();
  vw.querySelector('b').textContent=name;vw.querySelector('small').textContent=was(s);vw.querySelector('button').setAttribute('aria-label',tr('stX'));
  vid.poster=s.img;vid.src=s.src;vw.showModal();vid.play().catch(()=>{});
}
vw.querySelector('button').addEventListener('click',()=>vw.close());
vw.addEventListener('click',e=>{if(e.target===vw)vw.close()});
vw.addEventListener('close',()=>{vid.pause();vid.removeAttribute('src');vid.load()});

let watch;
addEventListener('claude:export',e=>e.detail.setRows('#wall',D.vids.map(v=>({video:title(v),date:v.date,instagram:String(D.ig[v.id]||''),youtube:String(D.yt[v.yt]||''),link:`https://www.instagram.com/reel/${v.id}/`}))));

const code={ar:'EG',en:'UK',es:'E',it:'I',fr:'F',ru:'RUS',de:'D'};
function setLang(l,first){
  if(!T[l]||l===L&&!first)return;
  const same=l===L;L=l;root.lang=l;root.dir=l==='ar'?'rtl':'ltr';
  words();wall();
  if(first)mounts.forEach(m=>draw(m,l));
  if(!same){if(!first){swap(l);if(!calm){document.body.classList.remove('turn');void document.body.offsetWidth;document.body.classList.add('turn')}}
    if(!typed)$('#nm').value=T[l].who;
    dust();$('#after').textContent=cranked?T[l].after:''}
  $('#lang b').textContent=code[l];$('#lang').dataset.c=l;
  for(const b of $$('#lm button'))b.setAttribute('aria-pressed',b.dataset.l===l);
  document.title=l==='ar'?'يوسف هيكل | Youssef Heikal (usfheikal)':l==='ru'?'Юсеф Хейкал | Youssef Heikal (usfheikal)':'Youssef Heikal (usfheikal) | يوسف هيكل';
  if(!first)try{localStorage.setItem('yh-lang',l)}catch{}
  ride();
}
const menu=$('#lm'),lb=$('#lang');
const show=o=>{menu.hidden=!o;lb.setAttribute('aria-expanded',o)};
lb.addEventListener('click',()=>show(menu.hidden));
document.addEventListener('click',e=>{if(!e.target.closest('.pick'))show(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){show(false);lb.focus()}});
for(const b of $$('#lm button'))b.addEventListener('click',()=>{setLang(b.dataset.l);show(false);lb.focus({preventScroll:true});try{history.replaceState(null,'','#'+b.dataset.l)}catch{}});
addEventListener('hashchange',()=>setLang(location.hash.slice(1)));

/* ---- visitor's own plate ---- */
const nm=$('#nm');
nm.addEventListener('input',()=>{typed=nm.value;draw($('#mine'),L)});

/* ---- engine: a V8 made from firing pulses, no audio file ---- */
let ac,eng=null,rpm=0,v=0,busy=false,lastY=scrollY;
const audio=()=>{ac??=new(window.AudioContext||window.webkitAudioContext)();ac.resume();return ac};
let loopBuf;
function v8(){
  if(loopBuf)return loopBuf;
  const sr=ac.sampleRate,fire=.015,N=64,b=ac.createBuffer(1,Math.round(sr*fire*N),sr),x=b.getChannelData(0),amp=[1,.72,.95,1,.66,.9,.7,.84];
  for(let k=0;k<N;k++){const a=amp[k%8]*(.9+Math.random()*.2),at=Math.round((k*fire+(k%8===3?.0016:0))*sr);
    for(let i=0;i<sr*.05;i++){const s=i/sr;x[(at+i)%x.length]+=a*(Math.exp(-s*95)*Math.sin(2*Math.PI*78*s)+.35*Math.exp(-s*260)*(Math.random()*2-1))}}
  return loopBuf=b;
}
function starter(at,len,gain=.2){
  const o=ac.createOscillator(),m=ac.createOscillator(),g=ac.createGain(),mg=ac.createGain(),f=ac.createBiquadFilter(),out=ac.createGain();
  o.type='sawtooth';o.frequency.value=112;m.type='triangle';m.frequency.setValueAtTime(8.5,at);m.frequency.linearRampToValueAtTime(6,at+len);
  g.gain.value=.5;mg.gain.value=.5;f.type='bandpass';f.frequency.value=760;f.Q.value=.8;
  out.gain.setValueAtTime(0,at);out.gain.linearRampToValueAtTime(gain,at+.03);out.gain.setValueAtTime(gain,at+len-.06);out.gain.linearRampToValueAtTime(0,at+len);
  m.connect(mg).connect(g.gain);o.connect(f).connect(g).connect(out).connect(ac.destination);o.start(at);m.start(at);o.stop(at+len);m.stop(at+len);
}
const REV=[[0,0],[.7,250],[.95,2900],[1.7,1000],[2.3,950],[2.9,5200],[3.5,1700],[4.2,7100],[5.1,1500],[5.7,950],[7.2,900],[7.6,0]];
const at=s=>{for(let i=1;i<REV.length;i++)if(s<REV[i][0]){const[a,p]=REV[i-1],[b,q]=REV[i];return p+(q-p)*(s-a)/(b-a)}return 0};
function engine(){
  if(eng){stopEng();return}
  try{
    audio();const n=ac.createBufferSource(),g=ac.createGain(),f=ac.createBiquadFilter(),w=ac.createWaveShaper(),lo=ac.createBiquadFilter();
    n.buffer=v8();n.loop=true;w.curve=Float32Array.from({length:512},(_,i)=>Math.tanh((i/255.5-1)*2.6));f.type='lowpass';lo.type='lowshelf';lo.frequency.value=140;lo.gain.value=7;g.gain.value=0;
    n.connect(w).connect(f).connect(lo).connect(g).connect(ac.destination);n.start();starter(ac.currentTime,.72);eng={n,g,f};
  }catch{eng={}}
  eng.t0=performance.now();root.classList.add('on');$$('.start').forEach(b=>b.setAttribute('aria-pressed',true));kick();
}
function stopEng(){
  const e=eng;eng=null;rpm=0;if(e?.n){e.g.gain.setTargetAtTime(0,ac.currentTime,.05);e.n.stop(ac.currentTime+.4)}
  root.classList.remove('on');root.style.setProperty('--rv',0);$('header').style.translate='';$$('.start').forEach(b=>b.setAttribute('aria-pressed',false));
}
$$('.start,#dash').forEach(b=>b.addEventListener('click',engine));

/* ---- rev counter: scroll revs it, the gear is the section ---- */
$('#ticks').innerHTML=Array.from({length:9},(_,i)=>{const a=(-130+i*32.5)*Math.PI/180,s=Math.sin(a),c=-Math.cos(a);return`<path d="M${50+s*44} ${50+c*44}L${50+s*36} ${50+c*36}" stroke="${i>6?'#ff4a36':'#fff'}" stroke-width="3"/><text x="${50+s*27}" y="${50+c*27+3.4}" fill="${i>6?'#ff4a36':'#fff'}">${i}</text>`}).join('');
const needle=$('#needle'),head=$('header');
function kick(){if(!busy){busy=true;requestAnimationFrame(tick)}}
function tick(){
  if(eng){const s=(performance.now()-eng.t0)/1000;if(s>REV.at(-1)[0])stopEng();else{rpm=at(s);const r=Math.min(rpm/7000,1);root.style.setProperty('--rv',r.toFixed(3));
    if(eng.n){const now=ac.currentTime;eng.n.playbackRate.setTargetAtTime(Math.max(rpm,500)/1000,now,.03);eng.f.frequency.setTargetAtTime(420+rpm*.62,now,.03);eng.g.gain.setTargetAtTime(rpm<400?0:.3+.35*r,now,.04)}
    if(!calm)head.style.translate=`${(Math.random()-.5)*7*r}px ${(Math.random()-.5)*5*r}px`}}
  v*=.93;const k=Math.min(8,Math.max(rpm/1000,v));needle.style.transform=`rotate(${-130+k*32.5}deg)`;
  if(eng||v>.02)requestAnimationFrame(tick);else busy=false;
}
const secs=['accounts','jeddo','plate','work','contact'].map(i=>document.getElementById(i)),mini=$('#ride');
function ride(){
  const p=Math.min(1,Math.max(0,scrollY/Math.max(1,root.scrollHeight-innerHeight))),far=innerWidth-40;
  mini.style.transform=root.dir==='rtl'?`translateX(${-p*far}px)`:`translateX(${p*far}px) scaleX(-1)`;
  let g=0;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.5)g=i+1});$('#gear').textContent=g||'P';$('#dash').classList.toggle('up',scrollY>innerHeight*.7);
}
let q=false;
addEventListener('scroll',()=>{v=Math.min(7.4,v+Math.abs(scrollY-lastY)/70);lastY=scrollY;kick();if(!q){q=true;requestAnimationFrame(()=>{q=false;ride()})}},{passive:true});
addEventListener('resize',()=>{ride();dust()});

/* ---- the dusty car ---- */
const stage=$('#stage'),cv=$('#dustc');let clean=false,cranked=false,cells,size='';
function dust(){
  if(clean)return;const w=stage.clientWidth,h=stage.clientHeight,r=Math.min(devicePixelRatio||1,2);if(!w)return;
  cv.width=w*r;cv.height=h*r;const c=cv.getContext('2d');c.scale(r,r);cells=new Set();
  c.fillStyle='rgba(188,164,128,.86)';c.fillRect(0,0,w,h);
  for(let i=0;i<70;i++){const x=Math.random()*w,y=Math.random()*h,s=w*(.04+Math.random()*.12),g=c.createRadialGradient(x,y,0,x,y,s);g.addColorStop(0,i%2?'rgba(214,193,158,.35)':'rgba(133,110,78,.28)');g.addColorStop(1,'rgba(160,136,100,0)');c.fillStyle=g;c.fillRect(x-s,y-s,s*2,s*2)}
  for(let i=0;i<w*5;i++){c.fillStyle=i%3?'rgba(110,88,60,.35)':'rgba(236,220,190,.45)';c.fillRect(Math.random()*w,Math.random()*h,1.4,1.4)}
  c.save();c.globalCompositeOperation='destination-out';c.translate(w/2,h*.335);c.rotate(-.05);c.textAlign='center';c.textBaseline='middle';c.fillStyle='#000';
  const s=T[L].wash;c.font='800 100px Alexandria';const z=Math.min(w*.1,100*w*.4/c.measureText(s).width);c.font=`800 ${z}px Alexandria`;c.fillText(s,0,0);c.restore();
}
let prev=null;
function wipe(e){
  if(clean)return;const b=cv.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top,c=cv.getContext('2d'),R=b.width*.075;
  c.globalCompositeOperation='destination-out';c.lineCap='round';c.lineWidth=R*2;c.strokeStyle='rgba(0,0,0,.92)';c.beginPath();c.moveTo(...(prev||[x-.1,y]));c.lineTo(x,y);c.stroke();
  const[px,py]=prev||[x,y];for(let k=0;k<=4;k++){const mx=px+(x-px)*k/4,my=py+(y-py)*k/4;for(let i=0;i<16;i++)for(let j=0;j<11;j++)if(Math.hypot((i+.5)*b.width/16-mx,(j+.5)*b.height/11-my)<R*1.15)cells.add(i*11+j)}
  prev=[x,y];if(cells.size>16*11*.5)shine();
}
function shine(){if(clean)return;clean=true;stage.classList.add('clean');$('#all').hidden=true;$('#key').hidden=false}
cv.addEventListener('pointerdown',e=>{prev=null;wipe(e)});cv.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||e.buttons)wipe(e)});
for(const t of['pointerup','pointercancel','pointerleave'])cv.addEventListener(t,()=>prev=null);
$('#all').addEventListener('click',()=>{shine();$('#key').focus({preventScroll:true})});
$('#key').addEventListener('click',()=>{
  const k=$('#key');k.disabled=true;try{audio();starter(ac.currentTime+.05,.75,.24);starter(ac.currentTime+1.05,1.35,.24)}catch{}
  stage.classList.add('crank');setTimeout(()=>{stage.classList.remove('crank');k.disabled=false;cranked=true;$('#after').textContent=T[L].after},2500);
});

/* ---- things that move when they come into view ---- */
if(!calm&&'IntersectionObserver'in window){
  const seen=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){seen.unobserve(e.target);e.target.classList.add('vu');if(e.target.matches('.sum'))count()}},{threshold:.12});
  watch=()=>$$('.card:not(.vu),.done:not(.vu),.sum:not(.vu),.ad:not(.vu),.parts article:not(.vu)').forEach((e,i)=>{e.style.setProperty('--d',(i%4)*70+'ms');seen.observe(e)});
}
function count(){
  const t0=performance.now(),els=$$('.sum dd');
  (function f(){const p=Math.min(1,(performance.now()-t0)/1100),k=1-(1-p)**3;for(const e of els)e.textContent=big(D.stat[e.dataset.n.slice(5)]*k);if(p<1)requestAnimationFrame(f)})();
}

/* ---- filter and copy ---- */
const tabs=$$('.tabs button');
for(const t of tabs)t.addEventListener('click',()=>{for(const x of tabs)x.setAttribute('aria-pressed',x===t);sort=t.dataset.f;wall()});
$('#more').addEventListener('click',()=>{all=true;wall()});
const cp=$('#copy');
cp.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(MAIL);cp.textContent=T[L].copied}catch{getSelection().selectAllChildren($('#mail'));cp.textContent=T[L].sel}setTimeout(()=>say(cp),2500)});

/* ---- the visitor's country, read from the device's time zone: no permission, no tracking ---- */
const HERE={
ar:/^Africa\/(Cairo|Algiers|Tunis|Tripoli|Casablanca|El_Aaiun|Khartoum|Nouakchott|Djibouti)|^Asia\/(Riyadh|Dubai|Kuwait|Qatar|Bahrain|Muscat|Aden|Baghdad|Amman|Beirut|Damascus|Gaza|Hebron)/,
de:/^Europe\/(Berlin|Busingen|Vienna|Vaduz|Zurich)/,
fr:/^Europe\/(Paris|Monaco|Brussels|Luxembourg|Zurich)|^Africa\/(Dakar|Abidjan|Bamako|Ouagadougou|Niamey|Libreville|Brazzaville|Douala|Bangui|Conakry|Lome|Porto-Novo|Kinshasa|Lubumbashi)|^America\/(Martinique|Guadeloupe|Cayenne|Port-au-Prince)|^Indian\/(Reunion|Antananarivo|Mayotte)|^Pacific\/(Tahiti|Noumea)/,
it:/^Europe\/(Rome|Vatican|San_Marino|Zurich)/,
es:/^Europe\/Madrid|^Atlantic\/Canary|^Africa\/Ceuta|^America\/(Mexico_City|Tijuana|Monterrey|Cancun|Merida|Chihuahua|Ciudad_Juarez|Hermosillo|Mazatlan|Bogota|Lima|Santiago|Punta_Arenas|Argentina|Buenos_Aires|Cordoba|Caracas|La_Paz|Guayaquil|Asuncion|Montevideo|Panama|Costa_Rica|Guatemala|Managua|Tegucigalpa|El_Salvador|Havana|Santo_Domingo|Puerto_Rico)/,
ru:/^Europe\/(Moscow|Kaliningrad|Samara|Volgograd|Saratov|Ulyanovsk|Astrakhan|Kirov|Minsk)|^Asia\/(Yekaterinburg|Omsk|Novosibirsk|Novokuznetsk|Barnaul|Tomsk|Krasnoyarsk|Irkutsk|Chita|Yakutsk|Khandyga|Vladivostok|Ust-Nera|Magadan|Sakhalin|Srednekolymsk|Kamchatka|Anadyr)/};
function guess(){
  const z=Intl.DateTimeFormat().resolvedOptions().timeZone||'',mine=(navigator.languages||[navigator.language||'']).map(x=>x.slice(0,2)),here=Object.keys(HERE).filter(l=>HERE[l].test(z));
  return mine.find(l=>here.includes(l))||here[0]||mine.find(l=>T[l])||'en';
}

/* ---- start: link hash, then the visitor's own last choice, then the country ---- */
function boot(d){
  if(d?.name){typed=d.name;nm.value=d.name}
  let saved;try{saved=localStorage.getItem('yh-lang')}catch{}
  const h=location.hash.slice(1);
  setLang(T[h]?h:d?.lang||(T[saved]?saved:guess()),true);
  if(typed)draw($('#mine'),L);
  fetch('data.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(d=>{
    if(!d||!Array.isArray(d.vids)||d.updated<D.updated)return;const old=JSON.stringify(D.foll);D=d;words();wall();
    if(old!==JSON.stringify(D.foll))mounts.forEach(m=>/^\d$/.test(m.dataset.p)&&draw(m,L));
  }).catch(()=>{});
  dust();document.fonts?.load('800 40px Alexandria',T[L].wash).then(dust);
}
window.claude?.hot?.snapshot?.(()=>({name:typed,lang:L}));
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);
}
