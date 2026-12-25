const sharp=require(process.cwd()+'/node_modules/sharp'),o=__dirname+'/tex/';const W=1280,H=1120;
let sd=7;const R=()=>((sd=Math.imul(sd^sd>>>15,2246822519)+0x9e3779b9|0)>>>0)/4294967296;
const G=()=>(R()+R()+R()-1.5)/1.5;
const mk=(f,name)=>{const b=Buffer.alloc(W*H*3);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=f(x,y),i=(y*W+x)*3;for(let k=0;k<3;k++)b[i+k]=Math.max(0,Math.min(255,c[k]))}return sharp(b,{raw:{width:W,height:H,channels:3}}).jpeg({quality:82}).toFile(o+name+'.jpg')};
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),cl=t=>Math.max(0,Math.min(1,t));
// smooth value noise
const gr=[...Array(4096)].map(R);const vn=(x,y)=>{const X=Math.floor(x),Y=Math.floor(y),u=x-X,v=y-Y,s=t=>t*t*(3-2*t),g=(a,b)=>gr[((a*73+b*179)%4096+4096)%4096];return mix([mix([g(X,Y)],[g(X+1,Y)],s(u))[0]],[mix([g(X,Y+1)],[g(X+1,Y+1)],s(u))[0]],s(v))[0]};
(async()=>{
await mk((x,y)=>{const n=G()*17;return [22+n,26+n,35+n*1.1]},'grain');
await mk((x,y)=>{const d=Math.hypot((x-1050)/1100,(y+40)/1050),t=cl(1-d);const c=t>.5?mix([20,86,200],[0,205,250],(t-.5)*2):mix([15,20,38],[20,86,200],t*2);const n=G()*30;return c.map(v=>v+n)},'gradient');
await mk((x,y)=>{const u=cl((x*.35+y)/(W*.35+H)*1.05+.1*Math.sin(x/330)),st=[[16,28,92],[32,84,214],[122,96,222],[240,74,150],[255,138,170]],p=u*3.999,k=Math.floor(p);const c=mix(st[k],st[k+1],p-k),n=G()*32;return c.map(v=>v+n)},'pinkfade');
await mk((x,y)=>{const s=20,a=Math.floor(x/s),b=Math.floor(y/s),q=((a+b)%4+4)%4,h=q<2;const u=h?(y%s)/s:(x%s)/s;const sh=Math.sin(u*Math.PI);const fib=((h?y:x)%4<1?-4:0);const lt=1-(x+y)/(W+H)*.55;const v=(h?20+20*sh:10+9*sh+0)*lt+fib;return [v+5,v+9,v+18]},'carbon');
await mk((x,y)=>{const m=vn(x/3.2,y/3.2),f=vn(x/9+50,y/9);let v=34+f*14+G()*8;if(m>.8)v+=70*(m-.8)*5*(.5+gr[(Math.floor(x/7)*31+Math.floor(y/7)*17)%4096]*.6);if(m<.15)v-=16;return [v,v+3,v+10]},'asphalt');
await mk((x,y)=>{const s=22,ry=Math.floor(y/s*1.1547),ox=(ry%2)*s/2,cx=(Math.floor((x-ox)/s)+.5)*s+ox,cy=(ry+.5)*s/1.1547;const t=cl((cx*.35+cy)/(W*.35+H)*1.5-.42);const d=Math.hypot(x-cx,y-cy),r=t*s*.62;return mix([22,26,35],[0,120,190],cl(r-d+.5))},'halftone');
// worn print: transparent PNG flecks in navy
const b=Buffer.alloc(W*H*4);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4,big=vn(x/90,y/90),f=vn(x/3,y/3),g=vn(x/11+9,y/11);const a=cl((f*.75+g*.35+big*.35-.98)*9);b[i]=22;b[i+1]=26;b[i+2]=35;b[i+3]=a*255}
await sharp(b,{raw:{width:W,height:H,channels:4}}).png({compressionLevel:9}).toFile(o+'worn.png');
console.log('ok')})();
