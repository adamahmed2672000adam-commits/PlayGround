const c=document.getElementById('game'),ctx=c.getContext('2d');
let W,H,started=false,paused=true,frame=0,last=0,keys={},score=0,time=0,jump=0;
const p={x:260,y:560,vx:0,vy:0,dir:1,step:0};
let stage=0, inRace=false, raceTime=0, flash=0;
const puzzles=[
 {x:620,y:520,label:'رمز الدائرة',q:'أي رمز يكمل التسلسل؟  ٢ — ٤ — ٦ — ؟',a:'8',opts:['6','8','10']},
 {x:960,y:430,label:'إشارة البرج',q:'ما قيمة الرمز؟  إذا كان الكود 7، والهدف 49، ما العملية؟',a:'x7',opts:['+7','x7','÷7']},
 {x:1270,y:520,label:'بوابة النهاية',q:'أكمل الكلمة: المـ...؟  N I G H T',a:'NIGHT',opts:['DARK','NIGHT','RUN']}
];
function resize(){const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;c.width=W*d;c.height=H*d;c.style.width=W+'px';c.style.height=H+'px';ctx.setTransform(d,0,0,d,0,0)}addEventListener('resize',resize);resize();
addEventListener('keydown',e=>{keys[e.key.toLower,0]=true;if(e.key.toLowerCase==='e')interact();if(e.key===' '){e.preventDefault();doJump()}});
addEventListener('keyup',e=>keys[e.key.toLower,0]=false);
function bind(el,k,down){el.addEventListener('pointerdown',e=>{e.prevent;e.preventDefault();keys[k]=true});el.addEventListener('pointerup',()=>keys[k]=false);el.addEventListener('pointercancel',()=>keys[k]=false)}
document.querySelectorAll('[data-key]').forEach(el=>bind(el,el.dataset.key,true));
document.getElementById('jump').onpointerdown=e=>{e.preventDefault();doJump()};document.getElementById('act').onpointerdown=e=>{e.preventDefault();interact()};
document.getElementById('start').onclick=()=>{document.getElementById('title').style.display='none';started=true;paused=false;last=performance.now();requestAnimationFrame(loop)};
function doJump(){if(started&&!paused&&jump<=0)jump=1}
function interact(){if(!started||paused)return;const z=puzzles[stage];if(z&&Math.abs(p.x-z.x)<75&&p.y>z.y-100){openPuzzle(z)}}
function openPuzzle(z){paused=true;const modal=document.getElementById('modal');document.getElementById('modalTitle').textContent=z.label;document.getElementById('modalText').textContent=z.q+'\n\nاختر الإجابة الصحيحة: '+z.opts.join('  •  ');modal.style.display='grid';const btn=document.getElementById('modalBtn');btn.textContent='عرض الإجابة: '+z.a;btn.onclick=()=>{modal.style.display='none';score+=500;document.getElementById('score').textContent=String(score).padStart(4,'0');document.getElementById('k'+stage).classList.add('on');startRace()}}
function startRace(){inRace=true;raceTime=12;stage++;paused=true;const modal=document.getElementById('modal');document.getElementById('modalTitle').textContent='سباق السرعة';document.getElementById('modalText').textContent='وصل إلى نقطة الوصول قبل نفاد الوقت!';document.getElementById('modalBtn').textContent='ابدأ السباق';document.getElementById('modalBtn').onclick=()=>{modal.style.display='none';paused=false;p.x=220;p.y=560;inRace=true;if(stage>=3)document.getElementById('missionText').textContent='اذهب إلى بوابة المدينة الأخيرة';else document.getElementById('missionText').textContent=puzzles[stage]? 'ابحث عن: '+puzzles[stage].label:'اخرج من المدينة'}}
function finish(){paused=true;const m=document.getElementById('modal');m.style.display='grid';document.getElementById('modalTitle').textContent='النصر — تم فتح الإشارات';document.getElementById('modalText').textContent='حليت الألغاز وفتحت مفاتيح المدينة. المدينة تنتمي لك الآن.';document.getElementById('modalBtn').textContent='العب من جديد';document.getElementById('modalBtn').onclick=()=>location.reload()}
function loop(now){if(!paused){let dt=Math.min((now-last)/16.67,2);last=now;frame+=dt;update(dt)}draw();if(started)requestAnimationFrame(loop)}
function update(dt){const sp=(keys.shift||keys.Shift)?7:4.2;if(keys.ArrowRight||keys.right||keys.d) p.vx=sp;if(keys.ArrowLeft||keys.left||keys.a) p.vx=-sp;if(!(keys.ArrowRight||keys.right||keys.d||(keys.ArrowLeft||keys.left||keys.a)))p.vx*=.72;p.x+=p.vx*dt;if(p.x<70)p.x=70;if(p.x>W+200)p.x=W+200;p.step+=Math.abs(p.vx)*dt;if(jump>0){jump-=.018*dt;if(jump<0)jump=0}if(p.jump>0)p.jump-=dt;if(inRace){raceTime-=.016*dt;if(raceTime<=0){raceTime=12;p.x=220;flash=1}const target=inRace?(stage>=3?1450: (stage===1?850:1150)):9999;if(p.x>target){inRace=false;score+=1000;document.getElementById('score').textContent=String(score).padStart(4,'0');if(stage>=3)finish();else startRaceSolved()}}time+=.016*dt;document.getElementById('timer').textContent=new Date(time*1000).toISOString().slice(14,19)}
function startRaceSolved(){paused=false;const z=puzzles[stage];document.getElementById('missionText').textContent=z?'ابحث عن: '+z.label:'أكمل المهمة';inRace=false}
function sky(){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#071224');g.addColorStop(.55,'#18233a');g.addColorStop(1,'#b04c2e');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.globalAlpha=.65;for(let i=0;i<30;i++){let x=(i*137-frame*.15)%(W+100)-50;ctx.fillStyle=i%3?'#ffd37a':'#ff7e45';ctx.fillRect(x,90+(i*53)%180,2,2)}ctx.globalAlpha=1}
function building(x,w,h,lights){ctx.fillStyle='#090f1b';ctx.fillRect(x,H-h,w,h);ctx.fillStyle='#111a28';ctx.fillRect(x+5,H-h+5,w-10,h-5);for(let yy=H-h+25;yy<H-30;yy+=28){for(let xx=x+12;xx<x+w-10;xx+=22){ctx.fillStyle=((xx+yy+lights)%7===0)?'#ffc45a':'#1e3a4f';ctx.fillRect(xx,yy,8,13)}}}
function draw(){sky();let base=H*.72;building(-80,170,H*.58,1);building(105,220,H*.7,4);building(345,190,H*.52,8);building(560,260,H*.64,3);building(840,180,H*.75,11);building(1040,230,H*.54,6);building(1290,260,H*.68,9);ctx.fillStyle='#10131a';ctx.fillRect(0,base,W,H-base);ctx.fillStyle='#1d242d';ctx.beginPath();ctx.moveTo(0,base+60);ctx.lineTo(W,base+20);ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.fill();ctx.strokeStyle='#ffbf18';ctx.globalAlpha=.25;ctx.setLineDash([30,28]);ctx.beginPath();ctx.moveTo(0,base+90);ctx.lineTo(W,base+50);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1;
// rain
ctx.strokeStyle='rgba(150,190,220,.18)';ctx.lineWidth=1;for(let i=0;i<55;i++){let rx=(i*83+frame*3)%(W+100)-50,ry=(i*47+frame*7)%H;ctx.beginPath();ctx.moveTo(rx,ry);ctx.lineTo(rx-8,ry+18);ctx.stroke()}
// puzzle markers and barrier
for(let i=0;i<puzzles.length;i++){let z=puzzles[i],active=i===stage;if(i<=stage){ctx.fillStyle=active?'#ffbf18':'#4f6c78';ctx.beginPath();ctx.arc(z.x-baseScroll(),z.y-10,18,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#fff';ctx.stroke();ctx.fillStyle='#07111f';ctx.font='bold 15px system-ui';ctx.textAlign='center';ctx.fillText(i+1,z.x-baseScroll(),z.y-5)}}
// car neon accent
ctx.fillStyle='#0b0d12';ctx.beginPath();ctx.moveTo(p.x-baseScroll()-55,p.y+35);ctx.lineTo(p.x-baseScroll()-38,p.y-8);ctx.lineTo(p.x-baseScroll()+35,p.y-8);ctx.lineTo(p.x-baseScroll()+60,p.y+35);ctx.fill();ctx.fillStyle='#ff3d4f';ctx.fillRect(p.x-baseScroll()-48,p.y+8,12,5);ctx.fillStyle='#79dcff';ctx.fillRect(p.x-baseScroll()+42,p.y+8,12,5);
// character
let sx=p.x-baseScroll(),sy=p.y-(jump>0?45*(Math.sin(jump*Math.PI)):0);ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(sx,sy+62,24,7,0,0,Math.PI*2);ctx.fill();ctx.fillStyle='#ffbf18';ctx.fillRect(sx-15,sy-10,30,38);ctx.fillStyle='#111a28';ctx.fillRect(sx-17,sy+28,11,34);ctx.fillRect(sx+6,sy+28,11,34);ctx.fillStyle='#d69b75';ctx.beginPath();ctx.arc(sx,sy-24,13,0,Math.PI*2);ctx.fill();ctx.fillStyle='#101018';ctx.fillRect(sx-14,sy-36,28,10);ctx.fillStyle='#ec294d';ctx.fillRect(sx-15,sy-8,30,7);ctx.fillStyle='#c8d7e8';ctx.fillRect(sx+p.dir*7-3,sy-20,5,3);
// race target
if(inRace){ctx.fillStyle='#ffbf18';ctx.font='900 20px system-ui';ctx.fillText('الهدف', (stage>=3?1450: (stage===1?850:1150))-baseScroll(),base-55)}
if(flash>0){ctx.fillStyle=`rgba(255,255,255,${flash})`;ctx.fillRect(0,0,W,H);flash-=.05}}
function baseScroll(){return Math.max(0,Math.min(p.x-W*.38,W>1400?1000:W))}
// keyboard correction: support names reliably
for(const k of ['toLowerCase','toLower']){}