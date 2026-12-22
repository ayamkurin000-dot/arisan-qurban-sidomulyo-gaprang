// Tampilan futuristik halaman ta'jil: bulan 3D berputar, kartu timbul, petir menyambar.
(()=>{
const css=document.createElement('style');
css.textContent=`
body{background:radial-gradient(120% 500px at 50% 0,#14265c,#040713 70%) no-repeat #040713!important;color:#e8f6ff}
h1,h2{color:#8fe9ff!important;text-shadow:0 0 12px #00b7ff}
#isi{perspective:none}
article.regu,article.regu.utama{position:relative;overflow:hidden;border:1.5px solid hsl(var(--w) 100% 65%)!important;border-radius:18px!important;margin-bottom:18px!important;padding:14px 12px!important;color:#eef9ff!important;opacity:1!important;outline:0!important;
background:linear-gradient(145deg,hsl(var(--w) 60% 20%),#0a1026 55%,hsl(var(--w) 70% 11%))!important;transform:perspective(900px) rotateX(5deg);
box-shadow:0 1px 0 #ffffff55 inset,0 -10px 20px #0008 inset,0 7px 0 hsl(var(--w) 70% 20%),0 16px 24px #000c,0 0 14px hsl(var(--w) 100% 55%/.45);transition:box-shadow .12s,filter .12s}
article.regu.sambar{filter:brightness(1.35);box-shadow:0 0 0 1px #dff6ff inset,0 0 34px #38bdf8 inset,0 7px 0 hsl(var(--w) 70% 25%),0 0 30px #38bdf8,0 0 60px hsl(var(--w) 100% 60%/.6)}
.regu .nama{background:#ffffff14!important;border:1px solid #ffffff33;box-shadow:0 3px 8px #0006}
.regu .waktu{color:#a9dcff!important}
.regu .badan{position:relative;z-index:1}
.regu .bulan{flex:0 0 78px;position:relative;z-index:1}
.regu .bulan svg{display:none!important}
.regu .bulan canvas.bola{width:76px;height:76px;display:block;margin:auto;filter:drop-shadow(0 0 9px #9fd8ff)}
.regu .bulan b{color:#8fe9ff;margin-top:4px!important;display:block}
canvas.petir{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}`;
document.head.append(css);

// permukaan bulan: bercak "maria" + kawah dengan bibir terang
const W=256,H=128,peta=new Float32Array(W*H);let z=7;const acak=()=>(z=z*16807%2147483647)/2147483647;
peta.fill(.78);
function noda(r,isi,bibir){const cx=acak()*W,cy=10+acak()*(H-20);
 for(let y=Math.max(0,cy-r*1.4|0);y<Math.min(H,cy+r*1.4);y++)for(let dx=-r*1.4|0;dx<r*1.4;dx++){const d=Math.hypot(dx,y-cy)/r,i=y*W+((cx+dx+W)%W|0);
  if(d<1)peta[i]+=isi*(bibir?1:1-d*d);else if(d<1.4)peta[i]+=bibir*(1.4-d)*2.5}}
for(let i=0;i<14;i++)noda(9+acak()*18,-.17,0);
for(let i=0;i<150;i++)noda(1.5+acak()**3*9,-.12,.2);
for(let i=0;i<W*H;i++)peta[i]+=(acak()-.5)*.09;

const S=114;
function bola(c,n,t){const g=c.getContext('2d'),im=g.createImageData(S,S),p=im.data,a=2*Math.PI*n/29.5,lx=Math.sin(a),lz=-Math.cos(a),R=S/2-1;
 for(let y=0;y<S;y++)for(let x=0;x<S;x++){const u=(x-S/2)/R,v=(y-S/2)/R,q=u*u+v*v;if(q>1)continue;const w=Math.sqrt(1-q);
  const lon=((Math.atan2(u,w)/6.2832+t)%1+1)%1,lat=Math.asin(v)/3.1416+.5;
  const alb=peta[Math.min(H-1,lat*H|0)*W+(lon*W|0)],terang=.55+.75*Math.pow(Math.max(0,u*lx+w*lz),.6),k=alb*terang*(.65+.35*w)*255,i=(y*S+x)*4;
  p[i]=k*1.04;p[i+1]=k*1.02;p[i+2]=k*.96+14;p[i+3]=Math.min(1,(1-q)*30)*255}
 g.putImageData(im,0,0)}

function petir(g,x1,y1,x2,y2){const t=[[x1,y1]];for(let i=1;i<10;i++)t.push([x1+(x2-x1)*i/10+(Math.random()-.5)*22,y1+(y2-y1)*i/10+(Math.random()-.5)*22]);t.push([x2,y2]);
 for(const[l,w]of[[7,'#1d9bf055'],[3,'#5fd4ffcc'],[1.1,'#fff']]){g.lineWidth=l;g.strokeStyle=w;g.beginPath();t.forEach(q=>g.lineTo(...q));g.stroke()}}

const tampak=new Set(),diam=matchMedia('(prefers-reduced-motion:reduce)').matches;
const lihat=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting?tampak.add(x.target):tampak.delete(x.target)));
function pasang(){document.querySelectorAll('article.regu:not([data-f])').forEach(k=>{k.dataset.f=1;
 const b=k.querySelector('.bulan'),c=document.createElement('canvas'),p=document.createElement('canvas');
 c.className='bola';c.width=c.height=S;p.className='petir';b.prepend(c);k.append(p);
 k.n=+b.querySelector('b').textContent;k.bola=c;k.petir=p;k.jadwal=performance.now()+Math.random()*1800;k.sampai=0;
 bola(c,k.n,k.n/30);lihat.observe(k)})}
new MutationObserver(pasang).observe(document.getElementById('isi').parentNode,{childList:true,subtree:true});pasang();

let lalu=0;
function jalan(now){requestAnimationFrame(jalan);if(now-lalu<60)return;lalu=now;
 tampak.forEach(k=>{if(!k.isConnected)return tampak.delete(k);
  bola(k.bola,k.n,k.n/30+now/14000);
  const p=k.petir,w=k.clientWidth,h=k.clientHeight;if(p.width!==w||p.height!==h){p.width=w;p.height=h}
  const g=p.getContext('2d');g.clearRect(0,0,w,h);g.lineJoin='round';
  if(now>k.jadwal){k.sampai=now+320;k.jadwal=now+1400+Math.random()*2600}
  const nyala=now<k.sampai;k.classList.toggle('sambar',nyala);if(!nyala)return;
  // sambaran dari bulan ke tepi bingkai, lalu merambat mengelilinginya
  const r=k.bola.getBoundingClientRect(),o=k.getBoundingClientRect(),x=r.left-o.left+38,y=r.top-o.top+38;
  petir(g,x,y,w-3,Math.random()*h);petir(g,x,y,Math.random()*w,Math.random()<.5?3:h-3);
  const s=[[3,3],[w-3,3],[w-3,h-3],[3,h-3]];s.forEach((q,i)=>petir(g,...q,...s[(i+1)%4]))})}
if(!diam)requestAnimationFrame(jalan);
})();
