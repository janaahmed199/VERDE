const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const D={ar:{"nUp": "ارفع صورة", "nHm": "الرئيسية", "more": "اكتشف المزيد", "nAb": "من نحن", "nHw": "كيف يعمل", "nGd": "دليل القطن", "upT": "ارفع صورتك هنا", "upS": "اسحب الصورة وأفلتها هنا\nأو اضغط للاختيار", "upB": "اختر صورة", "abT": "عن المشروع - نظام VERDE", "abP": "نظام ذكي لتشخيص أمراض أوراق القطن وتقديم التوصيات الزراعية عبر 3 مراحل: الرؤية الحاسوبية (EfficientNet-B0) لتصنيف الأمراض، والنموذج البيئي (Fuzzy) لتقييم مخاطر الطقس، ونظام RAG لتقديم خطط العلاج والوقاية بالمصادر.", "tmT": "فريق العمل", "tmS": "طالبات كلية الحاسبات والمعلومات:", "tmL": "• دينا وبسملة وجني — الفرقة الرابعة (تخصص الذكاء الاصطناعي)\n• مريم — الفرقة الثالثة (تخصص الذكاء الاصطناعي)\n• سارة — الفرقة الثالثة (تخصص هندسة البرمجيات)", "hw": [["اختر الصورة", "صوّر ورقة القطن عن قرب في ضوء النهار، وتأكد أن الصورة واضحة."], ["ارفع الصورة", "اضغط على زر الرفع واختر الصورة من هاتفك أو من الملفات مباشرة."], ["احصل على نتيجة", "ستعرض لك المرض المحتمل ونسبة الثقة وطرق العلاج والوقاية."]], "gdT": "الظروف المناسبة لزراعة القطن", "soil": "التربة", "clim": "المناخ", "water": "المياه", "soilT": "التربة الطينية الرملية أو الطميية المتوازنة، العميقة وجيدة الصرف والتهوية.", "climT": "يحتاج القطن إلى مناخ دافئ إلى حار ومشمس مع فترة نمو طويلة خالية من الصقيع، وتتراوح درجات الحرارة المناسبة لنموه غالباً بين 15 و35 درجة مئوية.", "waterT": "يحتاج محصول القطن إلى إمداد مائي منتظم يبلغ إجماليه عادةً ما بين 400 و600 ملم خلال الموسم حسب المناخ ونوع التربة، مع الاعتماد على الري التكميلي أو الأساسي في المناطق قليلة الأمطار.", "sel": "تم اختيار العربية", "ana": "جاري التحليل…", "err": "تعذّر الاتصال بالموديل", "conf": "نسبة الثقة", "bad": "من فضلك اختر ملف صورة", "done": "صورتك بتتفتح دلوقتي 🌿", "mt": "الصورة جاهزة", "ok": "متابعة", "again": "اختر صورة أخرى", "prep": "جاري تجهيز حديقتك…"},en:{"nUp": "Upload", "nHm": "Home", "more": "Discover more", "nAb": "About Us", "nHw": "How It Works", "nGd": "Cotton Guide", "upT": "Upload Your Image", "upS": "Drag & drop your photo here\nor click to browse", "upB": "Choose Image", "abT": "About the Project – VERDE System", "abP": "A smart system for diagnosing cotton leaf diseases and giving farming recommendations in 3 stages: computer vision (EfficientNet-B0) to classify diseases, an environmental model (Fuzzy) to assess weather risk, and a RAG system that delivers treatment and prevention plans with sources.", "tmT": "The Team", "tmS": "Students of the Faculty of Computers and Information:", "tmL": "• Dina, Basmala & Jana — 4th year (Artificial Intelligence)\n• Mariam — 3rd year (Artificial Intelligence)\n• Sara — 3rd year (Software Engineering)", "hw": [["Choose a Photo", "Take a close-up photo of the cotton leaf in daylight and make sure the image is clear."], ["Upload the Photo", "Press the upload button and pick the photo from your phone or files directly."], ["Get a Result", "You will see the likely disease, the confidence level, and treatment and prevention methods."]], "gdT": "Ideal Conditions for Growing Cotton", "soil": "Soil", "clim": "Climate", "water": "Water", "soilT": "Balanced sandy-clay or loamy soil that is deep, well drained and well aerated.", "climT": "Cotton needs a warm to hot, sunny climate with a long frost-free growing season; suitable temperatures are generally between 15 and 35 °C.", "waterT": "Cotton needs a regular water supply, typically 400–600 mm over the season depending on climate and soil type, relying on supplementary or primary irrigation in low-rainfall areas.", "sel": "English selected", "ana": "Analyzing…", "err": "Could not reach the model", "conf": "Confidence", "bad": "Please choose an image file", "done": "Your image is blooming 🌿", "mt": "Image ready", "ok": "Continue", "again": "Choose another", "prep": "Preparing your garden…"}};let lang='en',cur='load';
const API_URL = '/api/predict'; // FastAPI serves this website and the API on the same domain
let picked=null;
const IM={lang:'images/02_lang.jpg',hero:'images/03_hero.jpg',up:'images/04_up.jpg',about:'images/05_about.jpg',how:'images/06_how.jpg',guide:'images/07_guide.jpg'};
const SECOND_LOADER=false;
const IC=['<svg viewBox="0 0 24 24"><path d="M4 8h3l1.5-2h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>','<svg viewBox="0 0 24 24"><path d="M12 16V5M7.5 9.5L12 5l4.5 4.5M5 19h14"/></svg>','<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'];
const NV='<nav class="nv"><a class="pill" data-p="up" data-i="nUp"></a><a data-p="hero" data-i="nHm"></a><a data-p="about" data-i="nAb"></a><a data-p="how" data-i="nHw"></a><a data-p="guide" data-i="nGd"></a></nav>';
$$('.ov[data-nav]').forEach(o=>o.insertAdjacentHTML('afterbegin',NV));
const lb0=$('#load .pic').style.backgroundImage;$$('#load .blur,#ld2 .blur,#ld2 .pic').forEach(e=>e.style.backgroundImage=lb0);
Object.entries(IM).forEach(([k,v])=>$$('#'+k+' .pic,#'+k+' .blur').forEach(e=>e.style.backgroundImage='url('+v+')'));
function render(){const d=D[lang];$$('[data-i]').forEach(e=>e.textContent=d[e.dataset.i]);const o=lang==='ar'?[0,1,2]:[2,1,0];
 $$('.hs').forEach((e,i)=>{const n=o[i],s=d.hw[n];e.querySelector('.ic').innerHTML=IC[n];e.querySelector('b').textContent=(lang==='en'?(n+1)+' · ':'')+s[0];e.querySelector('p').textContent=s[1]});
 $$('.gc').forEach(e=>{const k=e.dataset.k;e.querySelector('.gl').textContent=d[k];e.querySelector('h4').textContent=d[k];e.querySelector('.dt').textContent=d[k+'T']});
 $('#lgb').textContent=lang==='ar'?'EN':'ع';const od=lang==='ar'?['up','hero','about','how','guide']:['up','guide','how','about','hero'];$$('.nv').forEach(n=>od.forEach(k=>n.appendChild(n.querySelector('[data-p="'+k+'"]'))));$('#mt').textContent=d.mt;$('#bk').dataset.tip=lang==='ar'?'تغيير اللغة':'Change language';$('#ok').textContent=d.ok;$('#again').textContent=d.again}
function setLang(l){lang=l;document.documentElement.lang=l;document.body.lang=l;document.body.dir=l==='ar'?'rtl':'ltr';render()}
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t.h);t.h=setTimeout(()=>t.classList.remove('on'),2200)}
function show(id){cur=id;$$('.page').forEach(p=>p.classList.toggle('on',p.id===id));reg();$$('.nv a').forEach(a=>a.classList.toggle('act',a.dataset.p===id));$$('.gc').forEach(g=>g.classList.remove('open'));$('#lgb').style.display=['hero','up','about','how','guide'].includes(id)?'block':'none'}
function go2(){show('ld2');$('#l2m').textContent='';const b=$('#bar2');b.style.width='0';let v=0;const i=setInterval(()=>{v+=1.6+Math.random()*2.4;if(v>=100){v=100;clearInterval(i);setTimeout(()=>show('hero'),450)}b.style.width=v+'%'},50)}
setLang('en');
let pr=0,ready=false;
Promise.all([lb0.slice(5,-2),...Object.values(IM)].map(u=>{const i=new Image();i.src=u;return i.decode?i.decode().catch(()=>{}):0})).then(()=>ready=true);
const iv=setInterval(()=>{pr=Math.min(pr+(ready?6:1.4)+Math.random()*2,ready?100:90);$('#bar').style.width=pr+'%';$('#pct').textContent=Math.floor(pr)+'%';if(pr>=100){clearInterval(iv);setTimeout(()=>show('lang'),400)}},60);
$$('[data-go]').forEach(a=>a.onclick=()=>{setLang(a.dataset.go);toast(D[lang].sel);setTimeout(SECOND_LOADER?go2:()=>show('hero'),700)});
$$('[data-p]').forEach(a=>a.onclick=()=>show(a.dataset.p));$('#more').onclick=()=>show('how');$('#bk').onclick=()=>show('lang');
$$('.hot,.gc').forEach(h=>h.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();h.click()}});
$$('.gc').forEach(g=>g.onclick=()=>{const o=g.classList.contains('open');$$('.gc').forEach(x=>x.classList.remove('open'));if(!o)g.classList.add('open')});
$('#lgb').onclick=()=>{setLang(lang==='ar'?'en':'ar')};
const f=$('#file');$('#choose').onclick=e=>{e.stopPropagation();f.click()};$('#drop').onclick=()=>f.click();
function take(file){if(!file||!file.type.startsWith('image/')){toast(D[lang].bad);return}
 picked=file;const r=new FileReader();r.onload=()=>{$('#pv').src=r.result;$('#mn').textContent=file.name+' · '+(file.size/1024).toFixed(0)+' KB';$('#modal').classList.add('on')};r.readAsDataURL(file)}
f.onchange=()=>{take(f.files[0]);f.value=''};
['dragover','dragenter'].forEach(e=>addEventListener(e,ev=>{ev.preventDefault();$('#drop').classList.add('drag')}));
['dragleave','drop'].forEach(e=>addEventListener(e,ev=>{ev.preventDefault();$('#drop').classList.remove('drag')}));
addEventListener('drop',e=>{if(cur==='up')take(e.dataTransfer.files[0])});
$('#again').onclick=()=>{$('#modal').classList.remove('on');f.click()};
let mx=innerWidth/2,my=innerHeight/2;
addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY});
const cv=$('#p'),c=cv.getContext('2d');let W,H,SX,SY,SW,SH;
function reg(){SW=Math.min(W,H*16/9);SH=SW*9/16;SX=(W-SW)/2;SY=(H-SH)/2;document.documentElement.style.setProperty('--u',SW/100+'px')}
function rs(){W=cv.width=innerWidth;H=cv.height=innerHeight;reg()}rs();addEventListener('resize',rs);
function mk(b){const s=document.createElement('canvas');s.width=s.height=80;const x=s.getContext('2d');if(b)x.filter='blur('+b+'px)';x.translate(40,40);
 const g=x.createLinearGradient(-26,-8,26,10);g.addColorStop(0,'#fffef9');g.addColorStop(.6,'#f6efdf');g.addColorStop(1,'#e6dbc2');
 x.fillStyle=g;x.beginPath();x.moveTo(-26,0);x.bezierCurveTo(-20,-22,10,-24,26,-5);x.bezierCurveTo(28,7,10,19,-5,15);x.bezierCurveTo(-16,13,-24,8,-26,0);x.fill();
 x.strokeStyle='rgba(205,190,155,.45)';x.lineWidth=.8;x.stroke();x.strokeStyle='rgba(215,200,165,.35)';x.beginPath();x.moveTo(-22,0);x.quadraticCurveTo(0,-4,20,-2);x.stroke();return s}
const SP=[mk(2.6),mk(.8),mk(2.2)];
function np(r){const l=Math.random()<.45?0:Math.random()<.65?1:2;const sc=[.2+Math.random()*.12,.34+Math.random()*.16,.7+Math.random()*.35][l];return{l,sc,x:SX+Math.random()*SW,y:r?SY+Math.random()*SH:SY-30,vy:[.35,.6,.95][l]*(.8+Math.random()*.5),vx:0,ph:Math.random()*6,pf:.008+Math.random()*.014,tl:Math.random()*6,tf:.012+Math.random()*.02,rot:Math.random()*6,vr:(Math.random()-.5)*.012,a:[.55,.9,.8][l]}}
const P=Array.from({length:30},()=>np(true));
function loop(){c.clearRect(0,0,W,H);c.save();c.beginPath();c.rect(SX,SY,SW,SH);c.clip();
 P.forEach((p,i)=>{p.ph+=p.pf;p.tl+=p.tf;const dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy)||1;
  if(p.l>0&&d<140){const k=(140-d)/140;p.vx+=dx/d*k*.35;p.vy+=dy/d*k*.08}
  p.vx*=.97;p.x+=Math.sin(p.ph)*.6+p.vx+.18;p.y+=p.vy+Math.cos(p.tl)*.18;p.rot+=p.vr+Math.sin(p.ph)*.006+p.vx*.01;
  if(p.y>SY+SH+40||p.x>SX+SW+40||p.x<SX-60)P[i]=np(false);
  c.save();c.translate(p.x,p.y);c.rotate(p.rot);c.scale(1,.25+.75*Math.abs(Math.cos(p.tl)));c.globalAlpha=p.a;
  const z=80*p.sc;c.drawImage(SP[p.l],-z/2,-z/2,z,z);c.restore()});
 c.restore();requestAnimationFrame(loop)}loop();
/*verde-report-js*/
reg=function(){const r=W/H;let w,h;if(r>=1.3&&r<=2.5){w=W;h=H}else{w=Math.min(W,H*16/9);h=w*9/16}
 SW=w;SH=h;SX=(W-w)/2;SY=(H-h)/2;const R=document.documentElement.style;R.setProperty('--sw',w+'px');R.setProperty('--sh',h+'px');R.setProperty('--u',Math.min(w,h*16/9)/100+'px')};rs();
// ===== أسهم الصفحة الرئيسية + إخفاء الورق في صفحة التقرير =====
const AU='<svg class="arw" viewBox="0 0 24 24"><path d="M5 15l7-7 7 7"/></svg>',AD='<svg class="arw" viewBox="0 0 24 24"><path d="M5 9l7 7 7-7"/></svg>';
$('#bk').innerHTML=AU;$('#more').innerHTML=AD;
const _show=show;show=function(id){_show(id);$('#p').style.display=id==='rep'?'none':''};
// ===== صفحة التقرير: لابتوب = أفقي ، موبايل = طولي =====
let RW=1,RH=1;
const PD={ring:[140,346,184,184],diag:[455,315,575,200],about:[60,640,960,165],treat:[375,872,655,170],pill:[88,1228,194,38],t:[415,1126,170,38],h:[415,1177,170,38],r:[415,1226,170,38],wx:[615,1115,420,150],save:[782,38,153,52],home:[50,1335,227,52],print:[808,1335,224,52],src:[345,1338,400,46]};
const RL={
 land:{W:1672,H:941,fs:'1.05cqw',
  disease:{img:'images/report_land_disease.jpg',ring:[203,242,127,97],diag:[490,203,1100,130],about:[465,368,1125,88],treat:[430,488,1160,106],pill:[124,703,192,26],t:[470,640,240,30],h:[470,671,240,30],r:[470,702,240,30],wx:[750,630,540,98],srcl:[355,760,1230,60],save:[1230,18,155,50],home:[93,850,227,44],print:[1352,843,236,56]},
  healthy:{img:'images/report_land_healthy.jpg',about:[490,272,1090,230],srcl:[490,578,1090,190],save:[1248,33,152,52],home:[90,840,228,52],print:[1344,838,238,54]}},
 port:{W:1086,H:1448,fs:'2.1cqw',disease:{img:'images/report_port.jpg',...PD},healthy:{img:'images/report_port.jpg',...PD}}
};
const RT={ar:{lv:{High:'مرتفع',Medium:'متوسط',Low:'منخفض'},src:'المصادر',none:'غير متاح',okw:'الورقة سليمة، فلا يوجد خطر مرض مرتبط بالطقس الآن.',conf:'نسبة الثقة',srcT:'المصادر'},
 en:{lv:{High:'High',Medium:'Medium',Low:'Low'},src:'Sources',none:'n/a',okw:'The leaf is healthy, so there is no weather-related disease risk now.',conf:'Confidence',srcT:'Sources'}};
const esc=s=>String(s).replace(/[&<>"]/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[k]));
const ulist=a=>'<ul>'+(a||[]).map(i=>'<li>'+esc(i.text)+(i.cites||[]).map(n=>'<sup>['+n+']</sup>').join('')+'</li>').join('')+'</ul>';
const srcs=(j,sep)=>((j.sources||[]).length?(j.sources).map(s=>'['+s.n+'] '+(/^http/.test(s.url)?'<a href="'+esc(s.url)+'" target="_blank" rel="noopener">'+esc(s.title)+'</a>':esc(s.title))).join(sep):'—');
function rpos(e,b){Object.assign(e.style,{left:b[0]/RW*100+'%',top:b[1]/RH*100+'%',width:b[2]/RW*100+'%',height:b[3]/RH*100+'%'})}
function rfit(e,fs){let s=parseFloat(fs);e.style.fontSize=s+'cqw';while(e.scrollHeight>e.clientHeight+1&&s>.55){s-=.04;e.style.fontSize=s+'cqw'}}
function bi(j,l){return l==='ar'?j.disease_ar+' · '+j.disease_en:j.disease_en+' · '+j.disease_ar}
let rlast=null;
function showReport(j,l){rlast=[j,l];const P=innerHeight>innerWidth,CF=RL[P?'port':'land'],hl=j.layout==='healthy',L=CF[hl?'healthy':'disease'],T=RT[l],S=j.sections||{};
 RW=CF.W;RH=CF.H;const st=$('#r_stage');
 st.style.cssText='width:min(100vw,calc(100vh*'+RW+'/'+RH+'));aspect-ratio:'+RW+'/'+RH+';--fs:'+CF.fs+';background-image:url('+L.img+')';
 [['ring','r_ring'],['diag','r_diag'],['about','r_about'],['treat','r_treat'],['pill','r_pill'],['t','r_t'],['h','r_h'],['r','r_r'],['wx','r_wx'],['srcl','r_srcl'],['save','r_save'],['home','r_home'],['print','r_print'],['src','r_srcb']].forEach(([k,id])=>{const e=$('#'+id);if(L[k]){e.style.display='';rpos(e,L[k])}else e.style.display='none'});
 $$('#r_stage .b').forEach(e=>e.classList.toggle('rtl',l==='ar'&&!e.classList.contains('v')&&!e.classList.contains('c')));
 const p=Math.max(0,Math.min(100,Number(j.confidence)||0)),c=2*Math.PI*74,lvl=j.risk&&j.risk.level,sc=j.risk&&j.risk.score;
 $('#r_ring').innerHTML='<svg viewBox="0 0 184 184" width="100%" height="100%" preserveAspectRatio="none"><circle cx="92" cy="92" r="74" fill="#fcfaee" stroke="#d5e6b8" stroke-width="24"/><circle cx="92" cy="92" r="74" fill="none" stroke="#5f973a" stroke-width="18" stroke-linecap="round" stroke-dasharray="'+(c*p/100)+' '+c+'" transform="rotate(-90 92 92)"/><text x="92" y="101" text-anchor="middle" font-size="30" font-weight="700" fill="#2f5a2a">'+p.toFixed(0)+'%</text></svg>';
 const head='<h3 dir="auto">'+esc(bi(j,l))+'</h3>',conf='<div class="sub">'+T.conf+': '+p.toFixed(0)+'%</div>';
 if(hl&&!P){$('#r_about').innerHTML=head+conf+ulist(S.keep)}
 else{
  $('#r_diag').innerHTML=head+(!hl&&lvl&&T.lv[lvl]?'<div class="sub">'+esc(T.lv[lvl])+(sc!=null?' ('+sc+'/100)':'')+'</div>':'')+ulist(S.diagnosis);
  if(hl){const k=S.keep||[],m=Math.ceil(k.length/2);$('#r_about').innerHTML=ulist(k.slice(0,m));$('#r_treat').innerHTML=ulist(k.slice(m));$('#r_wx').innerHTML='<p>'+esc(T.okw)+'</p>';$('#r_pill').textContent='—'}
  else{$('#r_about').innerHTML=ulist(S.about);$('#r_treat').innerHTML=ulist(S.treatment);$('#r_wx').innerHTML=ulist(S.weather);$('#r_pill').textContent=lvl&&T.lv[lvl]?T.lv[lvl]:T.none}}
 const w=j.weather||{},f=(v,u)=>v==null?T.none:Number(v).toFixed(1)+u;
 $('#r_t').textContent=f(w.temperature,' °C');$('#r_h').textContent=f(w.humidity,' %');$('#r_r').textContent=f(w.rainfall,' mm');
 $('#r_srcl').innerHTML=srcs(j,' &nbsp;·&nbsp; ');
 $('#r_src').classList.remove('on');rpos($('#r_src'),[60,560,960,760]);$('#r_src').dir=l==='ar'?'rtl':'ltr';$('#r_src').innerHTML='<h3>'+T.srcT+'</h3>'+srcs(j,'<br>');
 requestAnimationFrame(()=>{['r_diag','r_about','r_treat','r_wx','r_srcl'].forEach(id=>{const e=$('#'+id);if(e.style.display!=='none')rfit(e,CF.fs)})})}
addEventListener('resize',()=>{if(cur==='rep'&&rlast)showReport(rlast[0],rlast[1])});
$('#r_srcb').onclick=()=>$('#r_src').classList.toggle('on');$('#r_src').onclick=()=>$('#r_src').classList.remove('on');
$('#r_print').onclick=()=>window.print();
$('#r_home').onclick=()=>show('hero');
function cl(n){const c=n.cloneNode(false);if(n.nodeType===1){const cs=getComputedStyle(n);c.setAttribute('style',[...cs].map(p=>p+':'+cs.getPropertyValue(p)).join(';'))}n.childNodes.forEach(k=>c.appendChild(cl(k)));return c}
function saveTxt(){const[j,l]=rlast,tx=[bi(j,l),RT[l].conf+': '+j.confidence+'%',''].concat(['diagnosis','about','treatment','weather','keep'].flatMap(k=>(j.sections[k]||[]).map(i=>'- '+i.text)));
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([tx.join('\n')],{type:'text/plain;charset=utf-8'}));a.download='verde-report.txt';a.click()}
$('#r_save').onclick=()=>{if(!rlast)return;try{const st=$('#r_stage'),w=st.clientWidth,h=st.clientHeight,k=cl(st);
 k.querySelectorAll('.rh,#r_src').forEach(e=>e.remove());k.style.cssText+=';position:relative;left:0;top:0;transform:none;width:'+w+'px;height:'+h+'px';
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'"><foreignObject width="100%" height="100%">'+new XMLSerializer().serializeToString(k)+'</foreignObject></svg>',im=new Image();
 im.onload=()=>{try{const cv2=document.createElement('canvas');cv2.width=w*2;cv2.height=h*2;const x=cv2.getContext('2d');x.scale(2,2);x.drawImage(im,0,0);
  cv2.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='verde-report.png';a.click()})}catch(e){saveTxt()}};
 im.onerror=saveTxt;im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)}catch(e){saveTxt()}};
$$('.rh').forEach(h=>h.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();h.click()}});
 
/*verde-handler*/
$('#ok').onclick=async()=>{const d=D[lang],ok=$('#ok');
 if(!API_URL||!picked||ok.dataset.done){$('#modal').classList.remove('on');ok.dataset.done='';render();if(!API_URL)toast(d.done);return}
 $('#mt').textContent=d.ana;ok.disabled=true;
 try{const fd=new FormData();fd.append('image',picked);fd.append('lang',lang);
  const r=await fetch(API_URL,{method:'POST',body:fd,credentials:'include'});
  if(!r.ok)throw new Error('HTTP '+r.status);
  const j=await r.json();
  if(j.layout==='disease'||j.layout==='healthy'){$('#modal').classList.remove('on');showReport(j,lang);show('rep')}
  else{$('#mt').textContent=bi(j,lang);const m=j.layout==='no_advice'?((j.sections.diagnosis||[])[0]||{}).text:j.message;$('#mn').textContent=m||'';ok.dataset.done=1}
 }catch(e){$('#mt').textContent=d.mt;toast(d.err)}
 ok.disabled=false};
