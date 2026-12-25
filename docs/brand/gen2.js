const fs0=require('fs'),D0=__dirname;
let src=fs0.readFileSync(D0+'/gen.js','utf8');src=src.slice(0,src.indexOf('const boards='));
src=src.replace(/const FONTS\s*=[^\n]*\n/,()=>`const FONTS='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,125,500;0,125,800;1,125,800&family=Barlow+Condensed:wght@500;700;800&family=Barlow:wght@400;500;600&family=Big+Shoulders+Display:wght@800;900&family=Chakra+Petch:ital,wght@0,500;0,700;1,700&family=Exo+2:ital,wght@0,500;0,700;1,700;1,800;1,900&family=Kanit:ital,wght@0,400;0,700;1,700;1,800&family=Saira+Extra+Condensed:wght@500;800&family=Unbounded:wght@400;700;800&display=swap">';\n`);
const body=()=>{
const T=fs0.existsSync(D0+'/tex.json')&&!process.env.LOCAL?JSON.parse(fs0.readFileSync(D0+'/tex.json')):Object.fromEntries(['grain.jpg','gradient.jpg','carbon.jpg','asphalt.jpg','halftone.jpg','pinkfade.jpg','worn.png'].map(n=>[n.split('.')[0],'tex/'+n]));
const N={bg:'#161a23',fg:'#ffffff',ac:'#00d4ff',on:'#161a23',ax:'#00d4ff'},Wt={bg:'#ffffff',fg:'#161a23',ac:'#0277b8',on:'#ffffff',ax:'#0277b8'};
const rot=(as,p)=>as.map(a=>`<g transform="rotate(${a})">${p}</g>`).join('');
const ringP=(c,n,ri,ro=100,rv=88)=>`<path d="${gear(n,ro,rv)}${hole(ri)}" fill="${c}" fill-rule="evenodd"/>`;
const spid=(c,hub)=>rot([0,72,144,216,288],`<path d="M-9,-20 L-5,-76 H5 L9,-20 Z" fill="${c.fg}"/><circle cy="-68" r="7.5" fill="${c.fg}"/><circle cy="-68" r="3" fill="${c.bg}"/>`)+`<circle r="25" fill="${hub||c.fg}"/><circle r="10" fill="${c.bg}"/>`;
const sq=(s,b,l,vb='-102 -102 204 204')=>svg(s,s,vb,b,l);
const sw=(c,z)=>name(c,z,EX,800,IT+`letter-spacing: ${r1(-.024*z)}px`);
const c5=(c,s,f=(c,z)=>name(c,z))=>row(28*s,sq(170*s,ringP(c.ac,34,79)+spid(c,c.ax!==c.ac?c.ax:0),'Chainring'),f(c,82*s));
let uid=0;
const half=(c,w,inner,extra='')=>{const id='h'+(++uid);return svg(w,w/2,'-102 -102 204 102',`<defs><clipPath id="${id}"><rect x="-102" y="-102" width="204" height="102"/></clipPath></defs><g clip-path="url(#${id})">${inner}</g>${extra}`,'Rising chainring')};
const rays=(c,as,w=4)=>rot(as,`<path d="M${-w},-24 L${-w*.75},-82 H${w*.75} L${w},-24 Z" fill="${c.fg}"/>`);
const e0=(c,s,f=(c,z)=>name(c,z))=>col(10*s,half(c,330*s,ringP(c.ac,34,80)+rays(c,[-72,-36,0,36,72])+`<circle r="26" fill="${c.ax!==c.ac?c.ax:c.fg}"/>`),f(c,86*s));
const swoosh=(c,s)=>svg(470*s,40*s,'0 0 470 40',`<path d="M0,38 C140,34 230,2 470,2 L466,16 C250,14 160,38 0,38 Z" fill="${c.ax}"/>`);
const r0=(c,s,f=sw)=>col(6*s,f(c,84*s),swoosh(c,s));
const L2={
'1C-1':['Four-arm race crank',(c,s)=>row(28*s,sq(170*s,ringP(c.ac,34,80)+rot([38,142,218,322],`<path d="M-15,-14 L-9,-84 H9 L15,-14 Z" fill="${c.fg}"/><path d="M-4,-36 L-3,-68 H3 L4,-36 Z" fill="${c.bg}"/>`)+`<circle r="27" fill="${c.fg}"/><circle r="11" fill="${c.bg}"/>`,'Chainring'),name(c,82*s))],
'1C-2':['Double ring',(c,s)=>row(28*s,sq(178*s,ringP(c.ac,38,84,100,90)+ringP(c.fg,26,54,70,62)+rot([0,72,144,216,288],`<path d="M-5,-20 L-4,-57 H4 L5,-20 Z" fill="${c.fg}"/>`)+`<circle r="22" fill="${c.fg}"/><circle r="9" fill="${c.bg}"/>`,'Double chainring'),name(c,82*s))],
'1C-3':['With crank and pedal',(c,s)=>row(22*s,svg(200*s,200*s,'-102 -102 240 240',ringP(c.ac,34,79)+spid(c)+`<g transform="rotate(45)"><path d="M0,-25 L142,-13 A13,13 0 0 1 142,13 L0,25 Z" fill="${c.fg}" stroke="${c.bg}" stroke-width="6"/><circle r="25" fill="${c.fg}"/><circle cx="142" r="5" fill="${c.bg}"/></g><circle r="10" fill="${c.bg}"/><rect x="70" y="106" width="62" height="18" rx="4" fill="${c.ac}"/>`,'Chainring and crank'),name(c,78*s))],
'1C-4':['Chain underline',(c,s)=>`<div style="position: relative; width: ${r1(565*s)}px; height: ${r1(180*s)}px">${svg(565*s,180*s,'-92 -90 565 180',ringP(c.ac,34,70,88,77)+`<g transform="scale(.87)">${spid(c)}</g><path d="M0,82 H466" stroke="${c.ac}" stroke-width="12" stroke-linecap="round" stroke-dasharray="11 17"/><path d="M0,82 H466" stroke="${c.ac}" stroke-width="4"/>`,'Chainring and chain')}<div style="position: absolute; left: ${r1(205*s)}px; top: ${r1(66*s)}px">${name(c,80*s)}</div></div>`],
'1C-5':['Solid, cut out',(c,s)=>row(28*s,sq(170*s,`<path d="${gear(34)}" fill="${c.ac}"/>`+rot([36,108,180,252,324],`<path d="M-21,-34 L-38,-66 Q0,-88 38,-66 L21,-34 Q0,-46 -21,-34 Z" fill="${c.bg}"/>`)+`<circle r="11" fill="${c.bg}"/>`,'Solid chainring'),name(c,82*s))],
'1C-6':['Outline',(c,s)=>row(28*s,sq(170*s,`<g fill="none" stroke="${c.ac}" stroke-width="5" stroke-linejoin="round"><path d="${gear(26,97,83)}"/><circle r="68"/><circle r="16"/>${rot([0,72,144,216,288],'<path d="M-8,-18 L-6,-67 M8,-18 L6,-67"/>')}</g>`,'Chainring outline'),name(c,82*s,BC,500,`letter-spacing: ${r1(2*s)}px`))],
'1E-1':['Fine spokes',(c,s)=>col(10*s,half(c,340*s,ringP(c.ac,40,84,100,91)+rays(c,[-80,-64,-48,-32,-16,0,16,32,48,64,80],1.7)+`<circle r="22" fill="${c.fg}"/>`),name(c,86*s))],
'1E-2':['Over the water',(c,s)=>col(16*s,col(9*s,half(c,290*s,ringP(c.ac,34,80)+rays(c,[-72,-36,0,36,72])+`<circle r="26" fill="${c.fg}"/>`),...[[330,1],[230,.75]].map(([w,o])=>svg(w*s,12*s,`0 0 ${w} 12`,`<path d="M4,6 ${Array.from({length:Math.floor((w-8)/40)},(_,i)=>`q10,${i%2?9:-9} 20,0 t20,0`).join(' ').replace(/q10,9/g,'q10,-9')}" fill="none" stroke="${c.ac}" stroke-width="5" stroke-linecap="round"/>`))),name(c,72*s))],
'1E-3':['Name under the arch',(c,s)=>col(12*s,`<div style="position: relative">${half(c,400*s,ringP(c.ac,44,86,100,92))}<div style="position: absolute; left: 0; right: 0; bottom: ${r1(-4*s)}px; display: flex; justify-content: center">${tx(`B<span style="color: ${c.ac}">2</span>U`,BC,160*s,c.fg,'font-weight: 800')}</div></div>`,`<div style="width: ${r1(400*s)}px; height: ${r1(6*s)}px; background: ${c.ac}"></div>`,tx('Bicycles2U, Queens Park',BC,40*s,c.fg,'font-weight: 500'))],
'1E-4':['Layered blues',(c,s)=>{const t=c.bg==='#ffffff'?['#0277b8','#46b3e6','#a9def5']:['#00d4ff','#0a8fd0','#0f5a94'];return col(10*s,half(c,340*s,`<path d="${gear(34)}" fill="${t[2]}"/><circle r="76" fill="${t[1]}"/><circle r="52" fill="${t[0]}"/><circle r="26" fill="${c.fg}"/>`),name(c,86*s))}],
'1E-5':['Solid sun',(c,s)=>col(10*s,half(c,330*s,`<path d="${gear(34)}" fill="${c.ac}"/>`+rot([-72,-36,0,36,72],`<path d="M-2.5,-34 L-7,-78 H7 L2.5,-34 Z" fill="${c.bg}"/>`)),name(c,86*s))],
'1E-6':['On the horizon',(c,s)=>col(0,`<div style="display: flex; align-items: flex-end; gap: ${r1(18*s)}px">${half(c,190*s,ringP(c.ac,34,78)+rays(c,[-72,-36,0,36,72],5)+`<circle r="28" fill="${c.fg}"/>`)}${name(c,84*s,BC,800,`padding-bottom: ${r1(4*s)}px`)}</div>`,`<div style="width: 100%; height: ${r1(7*s)}px; background: ${c.ac}"></div>`)],
'2E-1':['Climb profile',(c,s)=>col(10*s,sw(c,84*s),svg(480*s,64*s,'0 0 480 64',`<path d="M0,60 L70,52 L120,56 L190,34 L236,42 L318,10 L350,20 L396,4 L480,46 V60 Z" fill="${c.ax}" stroke="${c.ax}" stroke-width="3" stroke-linejoin="round"/>`))],
'2E-2':['Road with centre line',(c,s)=>col(6*s,sw(c,84*s),svg(480*s,62*s,'0 0 480 62',`<path d="M0,60 C150,54 240,4 480,2 L472,34 C270,32 180,60 0,60 Z" fill="${c.ax}"/><path d="M120,52 C220,38 300,20 474,18" fill="none" stroke="${c.bg}" stroke-width="3.5" stroke-dasharray="22 14"/>`))],
'2E-3':['Twin lines',(c,s)=>col(6*s,sw(c,84*s),svg(480*s,48*s,'0 0 480 48',`<path d="M0,38 C140,34 230,2 480,2 L477,12 C250,12 160,38 0,38 Z" fill="${c.fg}"/><path d="M60,46 C190,42 270,20 474,20 L470,34 C290,32 210,46 60,46 Z" fill="${c.ax}"/>`))],
'2E-4':['Hairpin',(c,s)=>col(14*s,sw(c,84*s),svg(480*s,46*s,'0 0 480 46',`<path d="M8,6 H456 A16,16 0 0 1 456,38 H250" fill="none" stroke="${c.ax}" stroke-width="10" stroke-linecap="round"/>`))],
'2E-5':['Rolling wheel',(c,s)=>col(2*s,sw(c,84*s),svg(480*s,74*s,'0 0 480 74',`<path d="M0,70 C160,68 300,62 474,62 L472,72 C300,72 160,72 0,70 Z" fill="${c.ax}"/><circle cx="408" cy="33" r="25" fill="none" stroke="${c.fg}" stroke-width="7"/><circle cx="408" cy="33" r="5" fill="${c.fg}"/><path d="M250,50 H366 M290,33 H362 M330,16 H368" stroke="${c.ax}" stroke-width="6" stroke-linecap="round"/>`))],
'2E-6':['Cut through',(c,s)=>`<div style="position: relative">${name(c,100*s,EX,900,IT+`letter-spacing: ${r1(-2*s)}px`)}<div style="position: absolute; left: ${r1(-14*s)}px; right: ${r1(-14*s)}px; top: ${r1(30*s)}px">${svg(590*s,58*s,'0 0 590 58',`<path d="M0,58 C190,50 300,14 590,8 L590,19 C320,27 200,58 0,58 Z" fill="${c.bg}"/><path d="M0,57 C190,51.5 300,17 590,11.5 L590,15.5 C320,23 200,56 0,57 Z" fill="${c.ax}"/>`)}</div></div>`]};
const pj=JSON.parse(fs0.readFileSync(D0+'/project/canvas.json','utf8'));pj.pages=[{id:'round1',name:'Round 1'},{id:'round2',name:'Round 2'}];pj.launch={view:'canvas',page:'round2'};
for(const k in pj.boards)if(pj.boards[k].page==='round2')delete pj.boards[k];pj.order=pj.order.filter(k=>pj.boards[k]);for(const k in pj.notes)if(pj.notes[k].page==='round2')delete pj.notes[k];
const prev={},files=[];let g='';
const put=(f,title,x,y,w,h,b)=>{f+='.dc.html';fs.writeFileSync(`${D0}/project/${f}`,`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
${FONTS}
<style>
body{margin:0}
</style>
</helmet>
${b}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":${w},"height":${h}}}'>
class Component extends DCLogic {
renderVals() { return {}; }
}
</script>
</body>
</html>
`);pj.boards[f]={x,y,w,h,title,page:'round2'};pj.order.push(f);files.push(f);(prev[g]??=[]).push([w,h,b])};
const cell=(bg,k,x='')=>`<div style="background: ${bg}; display: flex; align-items: center; justify-content: center; overflow: hidden; ${x}">${k}</div>`;
const note=(id,y,t)=>pj.notes[id]={x:0,y:y-250,text:t,kind:'title1',maxW:4240,page:'round2'};
g='a';note('r2a',0,'1C five-arm crank');note('r2b',1000,'1E rising ring');note('r2c',2000,'2E road line');
Object.entries(L2).forEach(([id,[t,f]])=>{const r={'1C':0,'1E':1,'2E':2}[id.slice(0,2)],i=+id[3]-1;put('R2-'+id,`${id} ${t}`,i*720,r*1000,640,560,`<div style="width: 640px; height: 560px; display: flex; flex-direction: column">${cell(N.bg,f(N,1),'height: 400px')}${cell('#ffffff',f(Wt,.42),'height: 160px')}</div>`)});
// blues: name, deep, blue, pale, accent, blue-on-pale, accent-on-pale, names
g='b';note('r2d',3000,'Blues, each with one accent');
[['Cyan and orange','#161a23','#00d4ff','#ffffff','#ff7a1a','#0277b8','#d95700',['Ink navy','Cyan','White','Orange']],
['Electric blue and red','#0a1033','#4c7dff','#f1f4ff','#ff4b3e','#1f4fe0','#d92b1e',['Midnight','Electric','Ice','Red']],
['Sky and yellow','#10264a','#6cc1ff','#f4f9fd','#ffd32e','#1668b0','#1668b0',['Deep blue','Sky','Cloud','Jersey yellow']],
['Harbour and coral','#06313f','#24b8cf','#effaf9','#ff7f66','#0b7488','#cf4128',['Harbour','Teal blue','Foam','Coral']],
['Steel and vermilion','#1c2833','#8db3d1','#f3f5f6','#ff5a2b','#3f6c8e','#cf3c10',['Gunmetal','Steel','Alloy','Vermilion']],
['Ultramarine and lime','#15155c','#7a8cff','#f5f5ff','#c9f24b','#3a45d6','#3a45d6',['Ultramarine','Periwinkle','Paper','Lime']]].forEach((a,i)=>pal('Blue',3000,a,i));
g='f';note('r2h',4200,'Blues with a pink accent');
[['Cyan and hot pink','#161a23','#00d4ff','#ffffff','#ff4fa0','#0277b8','#d81b72',['Ink navy','Cyan','White','Hot pink']],
['Electric and bubblegum','#0a1033','#4c7dff','#f1f4ff','#ff8ac2','#1f4fe0','#d42a7f',['Midnight','Electric','Ice','Bubblegum']],
['Sky and magenta','#10264a','#6cc1ff','#f4f9fd','#f0389a','#1668b0','#cf1579',['Deep blue','Sky','Cloud','Magenta']],
['Royal and blush','#14308f','#8fb4ff','#fff3f6','#ffb3cf','#2450d8','#d43a78',['Royal','Pale blue','Blush white','Blush']],
['Harbour and flamingo','#06313f','#24b8cf','#effaf9','#ff7aa2','#0b7488','#cc2f63',['Harbour','Teal blue','Foam','Flamingo']],
['Pink leads, blue accents','#161a23','#ff6fae','#fff5f9','#00d4ff','#d02470','#0277b8',['Ink navy','Pink','Pale pink','Cyan']]].forEach((a,i)=>pal('Pink',4200,a,i));
function pal(kind,y,[t,dp,bl,pl,ax,blP,axP,nm],i){
 const dk={bg:dp,fg:pl,ac:bl,on:dp,ax},lt={bg:pl,fg:dp,ac:blP,on:pl,ax:axP},md={bg:bl,fg:dp,ac:dp,on:bl,ax:pl};
 const s=[[dp,pl],[bl,dp],[pl,dp],[ax,dp]].map(([h,k],j)=>`<div style="background: ${h}; color: ${k}; padding: 16px; display: flex; flex-direction: column; justify-content: flex-end; gap: 2px; font-family: ${BA}; font-size: 16px; line-height: 1.3"><div style="font-weight: 600">${nm[j]}</div><div>${h}</div></div>`).join('');
 put('R2-'+kind+'-'+(i+1),`${kind} ${i+1} ${t}`,i*720,y,640,760,`<div style="width: 640px; height: 760px; display: grid; grid-template-rows: 290px 310px 160px">${cell(dp,r0(dk,1.02))}<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr))">${cell(pl,e0(lt,.66))}${cell(bl,c5(md,.5))}</div><div style="display: grid; grid-template-columns: 2fr 2fr 2fr 1fr">${s.replace(new RegExp('padding: 16px','g'),'padding: 16px 12px')}</div></div>`)};
// fonts
g='c';note('r2e',5400,'Fonts, on all three logos');
const F=[['Archivo Expanded','Archivo, Arial, sans-serif',800,.66,'font-stretch: 125%; ',1,500],['Saira Extra Condensed',"'Saira Extra Condensed', 'Arial Narrow', sans-serif",800,1.12,'',0,500],['Kanit','Kanit, Arial, sans-serif',700,.86,'',1,400],['Chakra Petch',"'Chakra Petch', Arial, sans-serif",700,.85,'',1,500],['Unbounded','Unbounded, Arial, sans-serif',700,.6,'',0,400],['Big Shoulders',"'Big Shoulders Display', 'Arial Narrow', sans-serif",900,1.08,'',0,800]];
F.forEach(([t,f,w,k,x,it,lw],i)=>{const up=(c,z)=>name(c,z*k,f,w,x),sl=(c,z)=>it?name(c,z*k,f,w,x+IT):`<div style="transform: skewX(-10deg)">${up(c,z)}</div>`;
 const B={bg:'#0277b8',fg:'#ffffff',ac:'#ffffff',on:'#0277b8',ax:'#ffffff'};
 put('R2-Font-'+(i+1),`Font ${i+1} ${t}`,i*720,5400,640,760,`<div style="width: 640px; height: 760px; display: grid; grid-template-rows: 250px 200px 200px 110px">${cell(N.bg,r0(N,1,sl))}${cell('#ffffff',c5(Wt,.74,up))}${cell(B.bg,e0(B,.56,up))}<div style="background: #ffffff; color: #161a23; padding: 0 32px; display: flex; align-items: center; justify-content: space-between; font-family: ${f}; ${x}font-size: ${t==='Unbounded'||t[0]==='A'?18:24}px; line-height: 1.2"><div style="font-weight: ${w}">${t}</div><div style="font-weight: ${lw}">0123456789 $&amp;</div></div></div>`)});
// textures
g='d';note('r2f',6600,'Textures and noise');
const bgd=(k,inner,over='')=>`<div style="position: relative; width: 640px; height: 560px; overflow: hidden; background: #161a23"><img src="${T[k]}" alt="" style="position: absolute; left: 0; top: 0; width: 640px; height: 560px"><div style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center">${inner}</div>${over}</div>`;
const O={...N,ax:'#ff7a1a'},GW={bg:'#1656c8',fg:'#ffffff',ac:'#ffffff',on:'#1656c8',ax:'#ffffff'};
const wornO=`<img src="${T.worn}" alt="" style="position: absolute; left: 0; top: 0; width: 640px; height: 560px">`;
[['Film grain',bgd('grain',e0(O,1))],['Grainy blue fade',bgd('gradient',r0(GW,1.08))],['Carbon weave',bgd('carbon',c5({...N,bg:'#10141d'},1))],['Asphalt',bgd('asphalt',r0({...N,ax:'#ffffff'},1.08))],['Halftone',bgd('halftone',e0({...N,ac:'#ffffff'},1))],['Pink and blue fade',bgd('pinkfade',e0({...GW,ax:'#ffffff'},1))],['Worn print',`<div style="position: relative; width: 640px; height: 560px; overflow: hidden; background: #161a23; display: flex; align-items: center; justify-content: center">${c5(N,1)}${wornO}</div>`]].forEach(([t,b],i)=>put('R2-Texture-'+(i+1),`Texture ${i+1} ${t}`,i*720,6600,640,560,b));
// combinations
g='e';note('r2g',7600,'Put together');
const mix=(i,t,tex,dk,lt,big,small,head,hf,hx,sticker,pale)=>put('R2-Mix-'+(i+1),t,i*1440,7600,1360,960,`<div style="width: 1360px; height: 960px; display: grid; grid-template-columns: 640px 720px"><div style="position: relative; overflow: hidden; background: ${dk.bg}"><img src="${T[tex]}" alt="" style="position: absolute; left: 0; top: 0; width: 1098px; height: 960px; max-width: none"><div style="position: absolute; inset: 0; box-sizing: border-box; padding: 56px 48px; display: flex; flex-direction: column; justify-content: space-between; align-items: center"><div style="flex: 1; display: flex; align-items: center">${big}</div><div style="align-self: stretch; display: flex; justify-content: space-between; font-family: ${BA}; font-size: 20px; font-weight: 500; color: #ffffff"><div>167/171 Bronte Rd, Queens Park</div><div>0402 880 242</div></div></div></div><div style="display: grid; grid-template-rows: 520px 440px"><div style="background: ${lt.bg}; padding: 32px 40px 40px; display: flex; flex-direction: column; justify-content: space-between"><div style="display: flex; align-items: center; justify-content: space-between">${small(lt,.4)}<div style="display: flex; gap: 24px; font-family: ${BA}; font-size: 17px; font-weight: 500; color: ${lt.fg}"><div>Shop</div><div>Servicing</div><div>Sell</div></div></div><div style="font-family: ${hf}; ${hx}font-size: 72px; line-height: 1; color: ${lt.fg}">${head}</div><div style="display: flex; align-items: center; gap: 20px"><div style="background: ${dk.ax}; color: ${dk.bg}; font-family: ${BA}; font-weight: 600; font-size: 18px; line-height: 1; padding: 17px 24px">See the bikes</div><div style="font-family: ${BA}; font-size: 18px; color: ${lt.fg}">Pre-owned road and tri</div></div></div><div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr))">${cell(pale,`<div style="width: 270px; height: 270px; border-radius: 50%; background: ${dk.bg}; display: flex; align-items: center; justify-content: center">${sticker}</div>`)}${cell(dk.bg,`<div style="width: 290px; height: 176px; background: ${dk.ac}; display: flex; align-items: center; justify-content: center">${small({bg:dk.ac,fg:dk.bg,ac:dk.bg,on:dk.ac,ax:'#ffffff'},.46)}</div>`)}</div></div></div>`);
const ltO={bg:'#ffffff',fg:'#161a23',ac:'#0277b8',on:'#ffffff',ax:'#d95700'};
mix(0,'Mix 1 Chainring, carbon, orange','carbon',{...O,bg:'#161a23'},ltO,col(34,sq(400,ringP(O.ac,34,79)+spid({...O,bg:'#10141d'},O.ax),'Chainring'),name(O,120)),(c,s)=>c5(c,s),'Fast bikes, properly sorted.',BC,'font-weight: 800; ',sq(200,ringP(O.ac,34,79)+spid(O,O.ax),'Chainring'),'#bfeefa');
const el={bg:'#0a1033',fg:'#f1f4ff',ac:'#6b94ff',on:'#0a1033',ax:'#ffd32e'},elL={bg:'#f1f4ff',fg:'#0a1033',ac:'#1f4fe0',on:'#f1f4ff',ax:'#1f4fe0'};
mix(1,'Mix 2 Rising ring, grainy blue, yellow','gradient',el,elL,e0({...GW,ax:'#ffd32e'},1.55),(c,s)=>L2['1E-6'][1](c,s*.98),'Sunrise rides start here.',BC,'font-weight: 800; ',e0(el,.55),'#c9d8ff');
const sk={bg:'#161a23',fg:'#ffffff',ac:'#6cc1ff',on:'#161a23',ax:'#ff7a1a'},KA=(c,z)=>name(c,z*.86,'Kanit, Arial, sans-serif',700,IT);
mix(2,'Mix 3 Road line, asphalt, sky and orange','asphalt',sk,{...ltO,ac:'#1668b0'},r0(sk,1.14,KA),(c,s)=>r0(c,s*1.05,KA),'Your next race bike is here.','Kanit, Arial, sans-serif',`font-weight: 700; ${IT}`,r0(sk,.46,KA),'#d5ebfb');
const pk={bg:'#161a23',fg:'#ffffff',ac:'#00d4ff',on:'#161a23',ax:'#ff4fa0'},pkL={bg:'#ffffff',fg:'#161a23',ac:'#0277b8',on:'#ffffff',ax:'#d81b72'};
mix(3,'Mix 4 Rising ring, pink and blue fade','pinkfade',{...pk,bg:'#0a1033',ac:'#6b94ff',ax:'#ff8ac2'},{...pkL,bg:'#fff5f9',fg:'#0a1033',ac:'#1f4fe0'},e0({...GW},1.5),(c,s)=>e0(c,s*.72),'Sunrise rides start here.',BC,'font-weight: 800; ',e0({...pk,bg:'#0a1033',ac:'#6b94ff',ax:'#ff8ac2'},.55),'#ffd3e5');
mix(4,'Mix 5 Chainring, grain, cyan and hot pink','grain',pk,pkL,col(34,sq(400,ringP(pk.ac,34,79)+spid(pk,pk.ax),'Chainring'),name(pk,120)),(c,s)=>c5(c,s),'Fast bikes, properly sorted.',BC,'font-weight: 800; ',sq(200,ringP(pk.ac,34,79)+spid(pk,pk.ax),'Chainring'),'#ffd3e5');
fs.writeFileSync(D0+'/project/canvas.json',JSON.stringify(pj,null,1));fs.writeFileSync(D0+'/files2.json',JSON.stringify(files));
for(const k in prev)fs.writeFileSync(`${D0}/q${k}.html`,`<!doctype html><meta charset=utf-8>${FONTS}<body style="margin:0;background:#bbb"><div style="display:flex;flex-wrap:wrap;gap:20px;width:${k==='e'?1360:1960}px">${prev[k].map(([w,h,b])=>`<div style="width:${w}px;height:${h}px;overflow:hidden">${b}</div>`).join('')}</div>`);
console.log(files.length,'boards');
};
new Function('require','__dirname','process','fs0','D0',src+';('+body.toString()+')()')(require,__dirname,process,fs0,D0);
