/* ===== CONFIG: edit everything here. The code below needs no changes. ===== */
const CONFIG={
 site:{url:'https://gocportfolio.github.io/gn2027/',hashtag:'#GN2027',tagline:'To Have And To Hold',initials:'G & N',heroBride:'Gift',heroGroom:'Nnanna'},
 bride:{title:'Miss',given:'GIFT MATTHEW',surname:'Anosike',parents:'Daughter of the Late Mr & Mrs Ikegwu A. Matthew'},
 groom:{title:'Mr',given:'NNANNA TOCHUKWU',surname:'Orji',parents:'Son of the Late Mr Orji Nnanna & Mrs Comfort Orji'},
 date:{iso:'2027-01-03T10:00:00+01:00',hours:4,label:'Sunday, 3rd January 2027',timeLabel:'10:00 AM',city:'Arochukwu, Abia State'},
 venues:[
  {kind:'Ceremony',name:'White Wedding Ceremony',sub:'Presbyterian Church of Nigeria',addr:'Umuye Ihechiowa, Arochukwu L.G.A, Abia State',mapQuery:'Presbyterian Church of Nigeria, Umuye Ihechiowa, Arochukwu, Abia State, Nigeria',mapsUrl:''},
  {kind:'Reception',name:'Reception',sub:'Ebem Umuye',addr:'Ihechiowa, Arochukwu, Abia State',mapQuery:'Ebem Umuye, Ihechiowa, Arochukwu, Abia State, Nigeria',mapsUrl:''}],
 colours:[{n:'Emerald green',h:'#046A38'},{n:'Navy blue',h:'#000080'},{n:'Champagne gold',h:'#F7E7CE',metal:1},{n:'White',h:'#FFFFFF'}],
 contact:{phone:'08062193084',whatsapp:'2348062193084',person:'Our wedding coordinator'},
 father:{name:'MRS FELIX OGBONNA',role:''},
 vendors:[['Makeup Artist','Naritexglam'],['Website Developer','GOC | Brand Strategist']],
 gifts:{bank:'Zenith Bank',name:'Gift Anosike Matthew',number:'2199899069',message:'Your presence at our wedding is the greatest gift we could ask for. If you would like to bless us further, we would be truly grateful.'},
 story:{intro:'',closing:'The hello became conversation, the conversation became friendship, the friendship became love and the love brought us here.',
  moments:[{label:'How it began',title:'A simple hello',text:'Our story didn’t start with anything magical. It started with a simple hello on Facebook.',img:'igbo-green'},
   {label:'Where it began',title:'Just a conversation',text:'Just a conversation between two people who had no idea where it would lead.',img:'ankara'},
   {label:'The engagement',title:'We said yes',text:'The day we said yes to forever.',img:'embrace'}]},
 gallery:[['igbo-red',1000,1250,'Gift and Nnanna in traditional Igbo attire with coral beads'],['trad',771,1080,'The couple in emerald traditional attire'],['gown',914,1280,'Gift in a red gown beside Nnanna in a black tuxedo'],['ankara',991,1165,'The couple in matching Ankara prints'],['igbo-green',914,1280,'The couple in green and gold Igbo attire'],['embrace',1000,1252,'Nnanna holding Gift from behind']],
 toast:['Two hearts, one destiny.','To the love that began with a simple hello,','to the families who raised us,','and to the friends standing with us today,','may our love grow stronger','every passing day.'],
 faq:[{q:'Dress code',a:'Please use the colours of the day.',sw:1},{q:'Parking',a:'There is no parking space at the venues.'},{q:'Accommodation',a:'No accommodation is provided.'},{q:'Contact person',contact:1}],
 footer:{thanks:'Thank you for celebrating with us.'},
 share:'You are invited to celebrate the union of Gift & Nnanna. #GN2027',
 rsvp:{endpoint:''}
};
/* ===== APP CODE ===== */
(function(){
const C=CONFIG,$=s=>document.querySelector(s),q=new URLSearchParams(location.search),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const get=(o,p)=>p.split('.').reduce((a,k)=>a&&a[k],o);
document.querySelectorAll('[data-cfg]').forEach(e=>{e.textContent=get(C,e.dataset.cfg)||''});
const guest=(q.get('guest')||'').trim().slice(0,60),mk=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
if(!C.father.name)$('#father').hidden=true;else $('#father').hidden=false;
if(!C.father.role)$('#father .it').hidden=true;
if(guest){$('#dear').textContent='Dear '+guest;$('#guestline').textContent='Dear '+guest;$('#rn').value=guest}
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2200)}
/* swatches */
const swHTML=C.colours.map(c=>`<span class="sc"><i class="${c.metal?'metal':''}" style="background:${c.h}"></i>${esc(c.n)}</span>`).join('');
$('#sw1').innerHTML=swHTML;
/* venues */
const enc=encodeURIComponent;
$('#venueCards').innerHTML=C.venues.map(v=>{const o=v.mapsUrl||'https://www.google.com/maps/search/?api=1&query='+enc(v.mapQuery),d='https://www.google.com/maps/dir/?api=1&destination='+enc(v.mapQuery);
 return `<article class="paper vcard"><div class="inner"><p class="lbl dk">${esc(v.kind)}</p><h3 class="script gold-dk">${esc(v.name)}</h3><p class="cap">${esc(v.sub)}</p><p>${esc(v.addr)}</p><div class="btns"><a class="btn" href="${o}" target="_blank" rel="noopener">Open in Google Maps</a><a class="btn alt" href="${d}" target="_blank" rel="noopener">Get directions</a></div></div></article>`}).join('');
/* story, toast, vendors */
$('#tl').innerHTML=C.story.moments.map(m=>`<article class="mo"><img src="assets/${m.img}-sm.webp" width="560" height="700" alt="${esc(m.title)}" loading="lazy"><p class="lbl dk">${esc(m.label)}</p><h3 class="cap">${esc(m.title)}</h3><p>${esc(m.text)}</p></article>`).join('');
if(!C.story.intro)$('#story .it').hidden=true;
$('#toastLines').innerHTML=C.toast.map((t,i)=>`<p class="tl${i==C.toast.length-1?' last':''}">${esc(t)}</p>`).join('');
$('#vl').innerHTML=C.vendors.map(v=>`<li><span>${esc(v[0])}</span><b>${esc(v[1])}</b></li>`).join('');
/* gallery + lightbox */
$('#mas').innerHTML=C.gallery.map((g,i)=>`<button type="button" class="gi" data-i="${i}"><img src="assets/${g[0]}-sm.webp" width="${g[1]}" height="${g[2]}" alt="${esc(g[3])}" loading="lazy"></button>`).join('');
let li=0,lastF=null;const lb=$('#lb');
function show(i){li=(i+C.gallery.length)%C.gallery.length;const g=C.gallery[li];$('#lbi').src='assets/'+g[0]+'.webp';$('#lbi').alt=g[3];$('#lbt').textContent=(li+1)+' / '+C.gallery.length+' · '+g[3]}
function openLb(i){lastF=document.activeElement;lb.hidden=false;document.body.style.overflow='hidden';show(i);$('#lbc').focus()}
function closeLb(){lb.hidden=true;document.body.style.overflow='';lastF&&lastF.focus()}
$('#mas').onclick=e=>{const b=e.target.closest('.gi');if(b)openLb(+b.dataset.i)};
$('#lbc').onclick=closeLb;$('#lbp').onclick=()=>show(li-1);$('#lbn').onclick=()=>show(li+1);
document.addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')closeLb();else if(e.key==='ArrowLeft')show(li-1);else if(e.key==='ArrowRight')show(li+1);else if(e.key==='Tab'){const f=[...lb.querySelectorAll('button')],a=document.activeElement;if(e.shiftKey&&a===f[0]){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&a===f[f.length-1]){e.preventDefault();f[0].focus()}}});
let sx=null;lb.addEventListener('pointerdown',e=>{sx=e.clientX});lb.addEventListener('pointerup',e=>{if(sx!=null&&Math.abs(e.clientX-sx)>50)show(li+(e.clientX<sx?1:-1));sx=null});
/* FAQ */
const ph=C.contact.phone,diff=('234'+ph.replace(/^0/,''))!==C.contact.whatsapp;
$('#faqList').innerHTML=C.faq.map((f,i)=>{let a=f.contact?`${esc(C.contact.person)}: <a href="tel:${ph}">${ph}</a>${diff?` · WhatsApp ${C.contact.whatsapp}`:''}`:esc(f.a);if(f.sw)a+=`<div class="sw">${swHTML}</div>`;
 return `<div class="fq"><h3><button type="button" aria-expanded="false" aria-controls="fa${i}" id="fb${i}">${esc(f.q)}</button></h3><div class="fa" id="fa${i}" role="region" aria-labelledby="fb${i}"><div><p>${a}</p></div></div></div>`}).join('');
$('#faqList').onclick=e=>{const b=e.target.closest('button');if(!b)return;const open=b.getAttribute('aria-expanded')==='true';document.querySelectorAll('#faqList button').forEach(x=>{x.setAttribute('aria-expanded','false');x.closest('.fq').classList.remove('open')});if(!open){b.setAttribute('aria-expanded','true');b.closest('.fq').classList.add('open')}};
/* countdown + calendar */
const T=new Date(C.date.iso).getTime(),names=C.site.heroBride+' & '+C.site.heroGroom;
let ps=-1;function tick(){const x=Math.max(0,T-Date.now()),s=Math.floor(x/1e3);[['d',Math.floor(s/86400)],['h',Math.floor(s%86400/3600)],['m',Math.floor(s%3600/60)],['s',s%60]].forEach(([k,v])=>{const e=$('#cd-'+k);if(e.textContent!=v){e.textContent=v;if(k==='s'&&!RM){e.classList.remove('flip');void e.offsetWidth;e.classList.add('flip')}}});const done=Date.now()>=T;$('#cd').hidden=done;$('#married').hidden=!done}
tick();setInterval(tick,1e3);
const fmt=d=>d.toISOString().replace(/[-:]/g,'').replace(/\.\d+/,''),E=new Date(T+C.date.hours*36e5),v0=C.venues[0],loc=v0.sub+', '+v0.addr,desc='Wedding of '+names+' '+C.site.hashtag;
$('#gcal').href='https://calendar.google.com/calendar/render?action=TEMPLATE&text='+enc('Wedding of '+names)+'&dates='+fmt(new Date(T))+'/'+fmt(E)+'&details='+enc(desc)+'&location='+enc(loc);
$('#ics').onclick=()=>{const t=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//'+names+'//EN','BEGIN:VEVENT','UID:'+fmt(new Date(T))+'@gn2027','DTSTAMP:'+fmt(new Date()),'DTSTART:'+fmt(new Date(T)),'DTEND:'+fmt(E),'SUMMARY:Wedding of '+names,'DESCRIPTION:'+desc,'LOCATION:'+loc.replace(/,/g,'\\,'),'END:VEVENT','END:VCALENDAR'].join('\r\n'),a=mk('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/calendar'}));a.download='gift-nnanna-wedding.ics';document.body.appendChild(a);a.click();a.remove()};
/* RSVP */
$('#call').href='tel:'+ph;
const wa=m=>'https://wa.me/'+C.contact.whatsapp+'?text='+enc(m);
function waMsg(){return 'Hello, this is '+($('#rn').value||'[name]')+'. '+$('#ra').value+' to the wedding of '+names+', '+$('#rg').value+' guest(s).'}
$('#wa').onclick=function(){this.href=wa(waMsg())};$('#wa').href=wa(waMsg());
$('#rf').addEventListener('submit',async e=>{e.preventDefault();const f=e.target,n=$('#rn'),p=$('#rp');let ok=true;
 [[n,'#e-n',n.value.trim().length<2,'Please enter your name.'],[p,'#e-p',p.value.replace(/\D/g,'').length<7,'Please enter a valid phone number.']].forEach(([i,id,bad,m])=>{$(id).textContent=bad?m:'';i.setAttribute('aria-invalid',bad);if(bad)ok=false});
 if(!ok){(n.getAttribute('aria-invalid')==='true'?n:p).focus();return}
 if(f.website.value)return;const rs=$('#rs');
 if(!C.rsvp.endpoint){rs.textContent='Online RSVP is not switched on yet. Please use the WhatsApp or Call buttons below.';return}
 const b=f.querySelector('button');b.disabled=true;rs.textContent='Sending…';
 try{await fetch(C.rsvp.endpoint,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({name:n.value.trim(),phone:p.value.trim(),attending:f.attending.value,guests:f.guests.value,message:f.message.value.trim(),guest:guest})});
  f.innerHTML='<p class="ok"><svg viewBox="0 0 52 52" width="64" height="64"><circle cx="26" cy="26" r="24" fill="none" stroke="#9a7430" stroke-width="2"/><path d="M14 27l8 8 16-17" fill="none" stroke="#046A38" stroke-width="3" pathLength="1"/></svg><br>Thank you, your RSVP has been received.</p>'}
 catch(x){b.disabled=false;rs.textContent='Something went wrong. Please try again or use WhatsApp.'}});
/* gifts, share */
$('#copy').onclick=async()=>{const n=C.gifts.number;try{await navigator.clipboard.writeText(n)}catch(e){const t=mk('textarea');t.value=n;document.body.appendChild(t);t.select();try{document.execCommand('copy')}catch(x){}t.remove()}toast('Account number copied')};
$('#share').onclick=()=>window.open('https://wa.me/?text='+enc(C.share+' '+C.site.url),'_blank','noopener');
/* reveal */
const rv=document.querySelectorAll('.wrap>*,.paper,.hero-t');
if(!RM&&'IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.1});rv.forEach(e=>{e.classList.add('reveal');io.observe(e)})}
/* music */
const au=$('#music'),mb=$('#mute');let muted=store.get('gn_muted')==='1';
function mUI(){mb.textContent=muted?'✕':'♪';mb.setAttribute('aria-pressed',muted);mb.setAttribute('aria-label',muted?'Unmute music':'Mute music');mb.classList.toggle('off',muted)}
mUI();
function fadeIn(){if(muted)return;au.volume=0;au.play().then(()=>{let v=0;const t=setInterval(()=>{v=Math.min(.6,v+.03);au.volume=v;if(v>=.6)clearInterval(t)},120)}).catch(()=>{})}
mb.onclick=()=>{muted=!muted;store.set('gn_muted',muted?'1':'0');mUI();if(muted)au.pause();else{au.volume=.6;au.play().catch(()=>{})}};
/* intro */
const intro=$('#intro'),main=$('#main');let done=false;
function finish(){if(done)return;done=true;intro.remove();main.inert=false;document.body.style.overflow='';$('#top img').focus&&main.setAttribute('tabindex','-1');main.focus({preventScroll:true})}
if(q.has('nointro')){intro.remove()}else{
 main.inert=true;document.body.style.overflow='hidden';$('#seal').focus({preventScroll:true});
 $('#skip').onclick=()=>{fadeIn();if(RM)finish();else{intro.animate({opacity:[1,0]},{duration:400,fill:'forwards'}).onfinish=finish}};
 $('#seal').onclick=function(){this.disabled=true;fadeIn();if(RM){intro.animate({opacity:[1,0]},{duration:500,fill:'forwards'}).onfinish=finish;return}
  const A=(el,k,o)=>el.animate(k,Object.assign({fill:'forwards',easing:'ease-in-out'},o)),pc=$('#pc'),fl=$('#flap'),hs=this.querySelectorAll('.sh');
  A(this,[{transform:'translate(-50%,-50%) scale(1)'},{transform:'translate(-50%,-50%) scale(.9)'}],{duration:160});
  hs.forEach((h,i)=>A(h,[{transform:'none',opacity:1},{transform:`translate(${i?10:-10}px,${i?8:-8}px) rotate(${i?12:-12}deg)`,opacity:0}],{duration:520,delay:170}));
  for(let i=0;i<14;i++){const s=mk('i','sp'),a=i/14*6.28,r=60+Math.random()*50;s.style.cssText='left:50%;top:50%';this.parentNode.appendChild(s);A(s,[{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r}px) scale(0)`,opacity:0}],{duration:700,delay:170})}
  setTimeout(()=>{fl.style.zIndex=0;A(fl,[{transform:'rotateX(0)'},{transform:'rotateX(180deg)'}],{duration:700})},450);
  const w=pc.offsetWidth,h=pc.offsetHeight,up=-h*.62;
  setTimeout(()=>{pc.style.zIndex=1;A(pc,[{translate:'0 0'},{translate:'0 '+up+'px'}],{duration:800})},1050);
  setTimeout(()=>{const r=pc.getBoundingClientRect(),s=Math.min(innerWidth*.94/w,innerHeight*.8/h),dx=innerWidth/2-(r.left+r.width/2),dy=innerHeight/2-(r.top+r.height/2);pc.style.zIndex=9;
   A(pc,[{translate:'0 '+up+'px',scale:1},{translate:dx+'px '+(up+dy)+'px',scale:s}],{duration:900});
   A($('#env'),[{transform:'none'},{transform:'translateY(100vh)'}],{duration:800,delay:300})},1900);
  setTimeout(()=>{intro.animate({opacity:[1,0]},{duration:700,fill:'forwards'}).onfinish=finish},2800)}}
})();
