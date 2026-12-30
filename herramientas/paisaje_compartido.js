// Paisaje propio (sin fotos de terceros): amanecer con carretera. Escribe un PPM.
// Uso: node herramientas/paisaje_compartido.js salida.ppm  (después se convierte a tad-mockup/assets/compartido/amanecer.webp con Pillow, calidad 82)
const fs=require('fs');const W=1800,H=2400;
let sd=11;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
const mezcla=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),sm=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
function ruido(n){const v=Array.from({length:n+2},rnd);return x=>{x=x*n;const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return v[i]*(1-u)+v[i+1]*u}}
const CIELO=[[0,'#062b33'],[.22,'#0c444b'],[.36,'#2b7274'],[.46,'#9aa58c'],[.53,'#f0b888'],[.60,'#ffdcae']].map(([p,c])=>[p,hex(c)]);
const cielo=y=>{for(let i=1;i<CIELO.length;i++)if(y<=CIELO[i][0]){const a=CIELO[i-1],b=CIELO[i];return mezcla(a[1],b[1],(y-a[0])/(b[0]-a[0]))}return CIELO[5][1]};
const sierras=[[.50,.10,'#c79c84',3],[.535,.085,'#8f8f86',4],[.565,.075,'#4f7a7b',5],[.60,.06,'#256064',6],[.635,.045,'#11484e',7]].map(([b,a,c,n])=>{const r=[1,2,4,8,16,32].map(k=>ruido(n*k));return{y:x=>b-a*(r.reduce((s,f,i)=>s+f(x)*Math.pow(.48,i),0)/1.9-.35),c:hex(c)}});
const pinos=(()=>{const n=170,v=Array.from({length:n+2},()=>rnd());return x=>{const i=Math.floor(x*n),f=Math.abs(x*n-i-.5)*2;return v[i]>.35?(1-f)*v[i]*.017:0}})();
const YH=.655,centro=t=>.575-.21*Math.sin(t*2.7)*(1-t*.25)+.02*t,ancho=t=>.0025+.15*Math.pow(t,1.35);
const buf=Buffer.alloc(W*H*3);const grano=ruido(4000);
const hojas=[ruido(60),ruido(190)];
for(let j=0;j<H;j++)for(let i=0;i<W;i++){const x=i/W,y=j/H;let c=cielo(y);
 const dx=(x-.60)*W/H,dy=y-.525,d=Math.hypot(dx,dy);c=mezcla(c,[255,236,200],.85*Math.exp(-d*d/.006)+.32*Math.exp(-d*d/.05));
 if(y>.35)for(const [k,s] of sierras.entries()){const h=s.y(x)-(k===4?pinos(x):0);const a=sm(0,.0012,y-h);if(a>0){const niebla=sm(h,h+.12,y)*.42;let q=mezcla(s.c,[246,196,150],k<4?niebla*(1-k*.17):niebla*.12);q=mezcla(q,[255,214,165],.28*Math.exp(-dx*dx/.02)*(1-k*.2));c=mezcla(c,q,a)}}
 const lomo=YH+.012*Math.sin(x*5+1);
 if(y>lomo){const t=cl((y-YH)/(1-YH));let g=mezcla(hex('#1a555a'),hex('#052027'),Math.pow(t,.6));g=g.map(v=>v*(1+.10*(hojas[1](cl(x+y*.3,0,1))-.5)*t+.12*(hojas[0](cl(y*1.0+x*.05,0,1))-.5)));c=mezcla(c,g,sm(0,.002,y-lomo));
  if(t>.012){const w=ancho(t),u=(x-centro(t))/w,e=.0015/w;
  if(Math.abs(u)<1.05){let r=mezcla(hex('#7f8f8b'),hex('#20383e'),Math.pow(t,.45));r=mezcla(r,[255,214,165],.45*Math.exp(-t*7));let a=1-sm(1-e,1+e,Math.abs(u));
   const borde=sm(.035,.02,Math.abs(Math.abs(u)-.92));r=mezcla(r,[236,226,205],borde*.75);
   const z=1/(t+.045);if((z*2.6)%1<.5)r=mezcla(r,[236,226,205],sm(.035,.018,Math.abs(u))*.85);
   c=mezcla(c,r,a)}}
 }
 const o=(j*W+i)*3,n=(rnd()-.5)*5;for(let k=0;k<3;k++)buf[o+k]=cl(c[k]+n,0,255)}
// Coche de espaldas, con las luces encendidas
const t0=.34,cy=(YH+t0*(1-YH))*H,cx=(centro(t0)+ancho(t0)*.48)*W,s=ancho(t0)*W*.36;
const punto=(x,y,c,a)=>{x|=0;y|=0;if(x<0||y<0||x>=W||y>=H)return;const o=(y*W+x)*3;for(let k=0;k<3;k++)buf[o+k]=cl(buf[o+k]+(c[k]-buf[o+k])*a,0,255)};
const caja=(x0,y0,x1,y1,r,c,op=1,incl=0)=>{for(let y=y0-1;y<=y1+1;y++){const k=(y1-y)/(y1-y0)*incl;for(let x=x0-1;x<=x1+1;x++){const px=Math.max(x0+k+r-x,x-(x1-k-r),0),py=Math.max(y0+r-y,y-(y1-r),0);punto(x,y,c,op*cl(r-Math.hypot(px,py)+.5))}}};
for(let y=-s*.3;y<s*.35;y++)for(let x=-s*1.6;x<s*1.6;x++)punto(cx+x,cy+y,[4,20,24],.65*Math.exp(-(x*x/(s*s*.8)+y*y/(s*s*.02))));
caja(cx-s*.78,cy-s*.2,cx-s*.5,cy+s*.08,3,[8,18,22]);caja(cx+s*.5,cy-s*.2,cx+s*.78,cy+s*.08,3,[8,18,22]);
caja(cx-s*.72,cy-s*1.18,cx+s*.72,cy-s*.5,s*.18,[226,238,236],1,s*.16);
caja(cx-s*.56,cy-s*1.06,cx+s*.56,cy-s*.66,s*.1,[24,62,70],1,s*.13);
caja(cx-s*.88,cy-s*.68,cx+s*.88,cy-s*.08,s*.16,[214,230,228]);
caja(cx-s*.88,cy-s*.24,cx+s*.88,cy-s*.08,s*.08,[120,146,148]);
caja(cx-s*.2,cy-s*.42,cx+s*.2,cy-s*.28,2,[250,250,245]);
for(const l of [-1,1]){caja(cx+l*s*.68-s*.15,cy-s*.56,cx+l*s*.68+s*.15,cy-s*.4,3,[226,44,40]);for(let y=-s;y<s;y++)for(let x=-s;x<s;x++)punto(cx+l*s*.68+x,cy-s*.48+y,[255,70,50],.42*Math.exp(-(x*x+y*y)/(s*s*.09)))}
fs.writeFileSync(process.argv[2],Buffer.concat([Buffer.from(`P6\n${W} ${H}\n255\n`),buf]));
