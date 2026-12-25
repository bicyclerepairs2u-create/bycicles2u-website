const fs=require('fs'),R=__dirname;
const r1=n=>Math.round(n*10)/10;
const FONTS='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;700;800&family=Barlow:wght@400;500;600&family=Exo+2:ital,wght@0,500;0,700;1,700;1,800;1,900&family=Outfit:wght@400;500;600;700&display=swap">';
const BC="'Barlow Condensed', 'Arial Narrow', sans-serif",EX="'Exo 2', Arial, sans-serif",OU="Outfit, Arial, sans-serif",BA="Barlow, Arial, sans-serif";
const svg=(w,h,vb,body,label)=>`<svg width="${r1(w)}" height="${r1(h)}" viewBox="${vb}" ${label?`role="img" aria-label="${label}"`:'aria-hidden="true"'} style="display: block; flex: none; overflow: visible">${body}</svg>`;
const tx=(t,f,z,c,x='')=>`<div style="font-family: ${f}; font-size: ${r1(z)}px; line-height: 1; color: ${c}; white-space: nowrap; ${x}">${t}</div>`;
const row=(g,...k)=>`<div style="display: flex; align-items: center; gap: ${r1(g)}px">${k.join('')}</div>`;
const col=(g,...k)=>`<div style="display: flex; flex-direction: column; align-items: center; gap: ${r1(g)}px">${k.join('')}</div>`;
const colL=(g,...k)=>`<div style="display: flex; flex-direction: column; align-items: flex-start; gap: ${r1(g)}px">${k.join('')}</div>`;
// chainring outline: narrow tips, scooped valleys like a real ring
function gear(n,ro=100,ri=88){let d='';const p=2*Math.PI/n,P=(r,a)=>r1(r*Math.sin(a))+','+r1(-r*Math.cos(a));for(let i=0;i<n;i++){const a=i*p;d+=(i?'L':'M')+P(ro,a-p*.13)+'L'+P(ro,a+p*.13)+'L'+P(ri+2,a+p*.29)+'Q'+P(ri-5,a+p*.5)+' '+P(ri+2,a+p*.71)}return d+'Z'}
const hole=r=>`M${r},0A${r},${r} 0 1 0 ${-r},0A${r},${r} 0 1 0 ${r},0Z`;
const ring=(s,c,ri,inner,n=30)=>svg(s,s,'-102 -102 204 204',`<path d="${gear(n)}${hole(ri)}" fill="${c}" fill-rule="evenodd"/>${inner}`,'Chainring');
const st=(t,f,z,c,y,x='')=>`<text x="0" y="${y}" text-anchor="middle" font-family="${f}" font-size="${z}" fill="${c}" ${x}>${t}</text>`;
const arc=(t,r,z,c,step,d,f)=>[...t].map((h,i)=>{const a=r1((i-(t.length-1)/2)*step*d);return h===' '?'':`<text x="0" y="${-d*r}" transform="rotate(${a})" text-anchor="middle" font-family="${f}" font-weight="700" font-size="${z}" fill="${c}">${h}</text>`}).join('');
const name=(c,z,f=BC,w=800,x='')=>tx(`BICYCLES<span style="color: ${c.ac}">2U</span>`,f,z,c.fg,`font-weight: ${w}; ${x}`);
const spider=c=>[0,72,144,216,288].map(a=>`<path d="M-9,-20 L-5,-76 H5 L9,-20 Z" fill="${c.fg}" transform="rotate(${a})"/><circle cx="0" cy="-68" r="7.5" fill="${c.fg}" transform="rotate(${a})"/><circle cx="0" cy="-68" r="3" fill="${c.bg}" transform="rotate(${a})"/>`).join('')+`<circle r="25" fill="${c.fg}"/><circle r="10" fill="${c.bg}"/>`;
// road bike, true-ish geometry
function bike(w,c,o={}){const k=o.sw||5,a=o.frame||c.ac,b=o.part||c.fg;let s=`<g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="${k}">`;
 s+=o.tt?`<circle r="33" fill="${b}" stroke="${b}"/><circle r="5" fill="${c.bg}" stroke="none"/><circle cx="98" r="29.5" stroke="${b}" stroke-width="${k+6}"/>`:`<circle r="33" stroke="${b}"/><circle cx="98" r="33" stroke="${b}"/>`;
 s+=`<path d="M0,0 L41,6 L26,-44 Z M26,-44 L79,-48 M41,6 L81,-37" stroke="${o.tt&&!o.frame?a:a}"/><path d="M78,-52 L82,-36 Q85,-20 98,0" stroke="${a}"/>`;
 s+=o.tt?`<path d="M26,-44 L25,-60 M15,-62 H35 M78,-52 V-58 H104 L108,-63 M80,-54 L94,-48" stroke="${b}"/>`:`<path d="M26,-44 L22,-59 M12,-61 H33 M78,-52 L77,-57 L87,-60 H93 C103,-60 102,-45 93,-44 H88" stroke="${b}"/>`;
 s+=`<circle cx="41" cy="6" r="7" fill="${c.bg}" stroke="${b}" stroke-width="${r1(k*.8)}"/></g>`;
 return svg(w,w*.62,'-36 -67 170 105.4',s,o.tt?'Triathlon bike':'Road bike')}
const lines=(h,c)=>svg(h*1.35,h,'0 0 135 100',`<path d="M22,4 H135 L131,22 H4 Z M50,40 H127 L123,58 H34 Z M78,76 H119 L115,94 H62 Z" fill="${c}"/>`);
const IT='font-style: italic; ';
const L={
'1A':['Ring and name',(c,s)=>row(26*s,ring(170*s,c.ac,74,st('B2U',BC,72,c.fg,25,'font-weight="800"')),name(c,82*s))],
'1B':['Solid ring',(c,s)=>row(26*s,svg(160*s,160*s,'-102 -102 204 204',`<path d="${gear(30)}" fill="${c.ac}"/>${st('B2U',BC,92,c.on,32,'font-weight="800"')}`,'B2U chainring'),colL(4*s,name(c,80*s),tx('Queens Park, Sydney',BA,25*s,c.fg,'font-weight: 500')))],
'1C':['Five-arm crank',(c,s)=>row(28*s,ring(170*s,c.ac,79,spider(c),34),name(c,82*s))],
'1D':['Stacked',(c,s)=>col(18*s,ring(190*s,c.ac,79,spider(c),34),name(c,70*s,BC,700,`letter-spacing: ${r1(5*s)}px`))],
'1E':['Rising ring',(c,s)=>col(10*s,svg(330*s,165*s,'-102 -102 204 102',`<defs><clipPath id="h"><rect x="-102" y="-102" width="204" height="102"/></clipPath></defs><g clip-path="url(#h)"><path d="${gear(34)}${hole(80)}" fill="${c.ac}" fill-rule="evenodd"/>${[-72,-36,0,36,72].map(a=>`<path d="M-4,-24 L-3,-82 H3 L4,-24 Z" fill="${c.fg}" transform="rotate(${a})"/>`).join('')}<circle r="26" fill="${c.fg}"/></g>`,'Half chainring'),name(c,86*s))],
'1F':['Workshop stamp',(c,s)=>svg(290*s,290*s,'-102 -102 204 204',`<path d="${gear(40,100,92)}${hole(84)}" fill="${c.ac}" fill-rule="evenodd"/>${arc('BICYCLES2U',60,19,c.fg,15,1,BC)}${arc('QUEENS PARK SYDNEY',73,14,c.fg,9.5,-1,BC)}<circle r="49" fill="none" stroke="${c.fg}" stroke-width="2"/>${st('B2U',BC,54,c.fg,19,'font-weight="800"')}`,'Bicycles2U Queens Park Sydney stamp')],
'2A':['Refined',(c,s)=>row(12*s,lines(58*s,c.ac),name(c,80*s,EX,800,IT+`letter-spacing: ${r1(-2*s)}px`))],
'2B':['Sliced',(c,s)=>`<div style="position: relative">${name(c,96*s,EX,900,IT+`letter-spacing: ${r1(-2*s)}px`)}${[[36,2],[48,3.5],[61,5.5]].map(([t,h])=>`<div style="position: absolute; left: ${r1(-6*s)}px; right: ${r1(-6*s)}px; top: ${r1(t*s)}px; height: ${r1(h*s)}px; background: ${c.bg}"></div>`).join('')}</div>`],
'2C':['Stacked',(c,s)=>row(14*s,colL(0,tx('BICYCLES',EX,70*s,c.fg,`font-weight: 800; ${IT}letter-spacing: ${r1(-1*s)}px`),tx('Road, tri and TT',EX,34*s,c.fg,`font-weight: 700; ${IT}`)),tx('2U',EX,132*s,c.ac,`font-weight: 900; ${IT}letter-spacing: ${r1(-5*s)}px`))],
'2D':['Number plate',(c,s)=>row(12*s,tx('BICYCLES',EX,80*s,c.fg,`font-weight: 800; ${IT}letter-spacing: ${r1(-2*s)}px`),`<div style="background: ${c.ac}; transform: skewX(-12deg); padding: ${r1(8*s)}px ${r1(20*s)}px ${r1(10*s)}px"><div style="transform: skewX(12deg)">${tx('2U',EX,80*s,c.on,`font-weight: 900; ${IT}`)}</div></div>`)],
'2E':['Road line',(c,s)=>col(6*s,name(c,84*s,EX,800,IT+`letter-spacing: ${r1(-2*s)}px`),svg(470*s,40*s,'0 0 470 40',`<path d="M0,38 C140,34 230,2 470,2 L466,16 C250,14 160,38 0,38 Z" fill="${c.ac}"/>`))],
'2F':['Short form',(c,s)=>row(14*s,lines(118*s,c.ac),tx(`B<span style="color: ${c.ac}">2</span>U`,EX,168*s,c.fg,`font-weight: 900; ${IT}letter-spacing: ${r1(-5*s)}px`))],
'3A':['Refined road bike',(c,s)=>col(24*s,bike(300*s,c),name(c,62*s,OU,600,`letter-spacing: ${r1(5*s)}px`))],
'3B':['Triathlon bike',(c,s)=>col(24*s,bike(300*s,c,{tt:1}),name(c,62*s,OU,600,`letter-spacing: ${r1(5*s)}px`))],
'3C':['Side by side',(c,s)=>row(24*s,bike(190*s,c,{sw:6}),colL(2*s,tx('Bicycles',OU,72*s,c.fg,'font-weight: 600'),tx('2U',OU,72*s,c.ac,'font-weight: 600')))],
'3D':['Bike disc',(c,s)=>row(26*s,`<div style="width: ${r1(200*s)}px; height: ${r1(200*s)}px; border-radius: 50%; background: ${c.ac}; display: flex; align-items: center; justify-content: center; flex: none">${bike(152*s,{fg:c.on,ac:c.on,bg:c.ac},{sw:6})}</div>`,colL(2*s,tx(`Bicycles<span style="color: ${c.ac}">2U</span>`,OU,66*s,c.fg,'font-weight: 600'),tx('Queens Park, Sydney',OU,30*s,c.fg,'font-weight: 400')))],
'3E':['Frame only',(c,s)=>col(26*s,svg(230*s,152*s,'-8 -58 118 78',`<g fill="none" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"><path d="M0,8 L41,14 L26,-44 Z M26,-44 L79,-48 M41,14 L82,-36" stroke="${c.ac}"/><path d="M78,-52 L82,-36 Q86,-16 100,8" stroke="${c.fg}"/></g>`,'Bike frame'),name(c,62*s,OU,600,`letter-spacing: ${r1(5*s)}px`))],
'3F':['Riding the name',(c,s)=>col(0,`<div style="align-self: flex-end; margin-right: ${r1(10*s)}px">${bike(196*s,c,{sw:5.5})}</div>`,`<div style="width: 100%; height: ${r1(6*s)}px; background: ${c.ac}; margin-bottom: ${r1(14*s)}px"></div>`,name(c,84*s,OU,700))]};
const NAVY={bg:'#161a23',fg:'#ffffff',ac:'#00d4ff',on:'#161a23'},WH={bg:'#ffffff',fg:'#161a23',ac:'#0277b8',on:'#ffffff'};
const boards={},order=[],notes={},prev=[];
function put(file,title,x,y,w,h,body){file+='.dc.html';fs.writeFileSync(`${R}/project/${file}`,`<!doctype html>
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
${body}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":${w},"height":${h}}}'>
class Component extends DCLogic {
renderVals() { return {}; }
}
</script>
</body>
</html>
`);boards[file]={x,y,w,h,title};order.push(file);prev.push([title,w,h,body])}
const cell=(bg,k,x='')=>`<div style="background: ${bg}; display: flex; align-items: center; justify-content: center; overflow: hidden; ${x}">${k}</div>`;
const W=640,G=80;
Object.entries(L).forEach(([id,[t,f]])=>{const r=+id[0]-1,i='ABCDEF'.indexOf(id[1]);
 put(id==='1A'?'Main':'Logo-'+id,`${id} ${t}`,i*(W+G),r*1000,W,560,`<div style="width: 640px; height: 560px; display: flex; flex-direction: column">${cell(NAVY.bg,f(NAVY,1),'height: 400px')}${cell(WH.bg,f(WH,.42),'height: 160px')}</div>`)});
// palettes
const P=[
['Current, tidied',['#161a23','Ink navy'],['#ffffff','White'],['#00d4ff','Cyan'],['#0277b8','Deep cyan'],'#0277b8','#161a23'],
['Bronte coast',['#0b3f4d','Deep water'],['#f2f8f6','Foam'],['#ff7a59','Coral'],['#8fd0cb','Shallows'],'#c93f1e','#0b2a33'],
['Race day',['#121212','Tyre black'],['#ffffff','Race white'],['#ff3b30','Signal red'],['#c9ccd1','Alloy'],'#d3170c','#121212'],
['Workshop hi-vis',['#26292b','Graphite'],['#f1f2ec','Bone'],['#d9f227','Hi-vis'],['#8b9194','Titanium'],'#5b6900','#26292b'],
['Club heritage',['#123f30','Racing green'],['#fbf7ec','Bar tape'],['#e9ab3c','Brass'],['#9dbfa9','Sage'],'#8f5c06','#123f30'],
['Cobalt and gum',['#1b34c4','Cobalt'],['#ffffff','White'],['#ffb27a','Gum wall'],['#0d1a66','Midnight'],'#1b34c4','#0d1a66']];
const pal=p=>({dk:{bg:p[1][0],fg:p[2][0],ac:p[3][0],on:p[6]},lt:{bg:p[2][0],fg:p[6],ac:p[5],on:p[2][0]},hi:{bg:p[3][0],fg:p[6],ac:p[6],on:p[3][0]}});
P.forEach((p,i)=>{const q=pal(p);const sw=[1,2,3,4].map(k=>{const [h,n]=p[k];const lum=parseInt(h.slice(1,3),16)*.3+parseInt(h.slice(3,5),16)*.59+parseInt(h.slice(5),16)*.11;const c=lum>125?'#111111':'#ffffff';return `<div style="background: ${h}; color: ${c}; padding: 16px; display: flex; flex-direction: column; justify-content: flex-end; gap: 2px; font-family: ${BA}; font-size: 16px; line-height: 1.3; ${lum>235?'box-shadow: inset 0 1px 0 #d5d8dc;':''}"><div style="font-weight: 600">${n}</div><div>${h}</div></div>`}).join('');
 put('Palette-'+(i+1),`Palette ${i+1} ${p[0]}`,i*(W+G),3000,W,760,`<div style="width: 640px; height: 760px; display: grid; grid-template-rows: 270px 330px 160px">${cell(q.dk.bg,L['2A'][1](q.dk,.98))}<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr))">${cell(q.lt.bg,L['1D'][1](q.lt,.72))}${cell(q.hi.bg,L['3A'][1](q.hi,.68))}</div><div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr))">${sw}</div></div>`)});
// brand directions
const D=[
{n:'Direction A Workshop',p:3,main:'1C',ic:'1B',sq:'1F',f:BC,b:BA,w:800,h:'Fast bikes, properly sorted.',it:''},
{n:'Direction B Race day',p:2,main:'2A',ic:'2F',sq:'2F',f:EX,b:EX,w:800,h:'Your next race bike is here.',it:IT},
{n:'Direction C Bronte coast',p:1,main:'3C',ic:'3E',sq:'3A',f:OU,b:OU,w:600,h:'Good bikes, minutes from Bronte.',it:''}];
D.forEach((d,i)=>{const q=pal(P[d.p]),k=q.dk,l=q.lt,h=q.hi,lg=(id,c,s)=>L[id][1](c,s);
 const btn=(t,c)=>`<div style="background: ${c.ac}; color: ${c.on}; font-family: ${d.b}; font-weight: 600; font-size: 17px; line-height: 1; padding: 16px 22px">${t}</div>`;
 const shop=`<div style="position: relative; background: ${l.bg}; overflow: hidden; display: flex; flex-direction: column"><div style="height: 180px; background: ${k.bg}; display: flex; align-items: center; justify-content: center">${lg(d.main,k,[.88,1.05,.95][i])}</div><div style="height: 14px; background: ${k.ac}"></div><div style="flex: 1; display: grid; grid-template-columns: minmax(0, 1fr) 190px; gap: 24px; padding: 28px 32px 0"><div style="background: ${P[d.p][4][0]}; border: 8px solid ${k.bg}; border-bottom-width: 20px; display: flex; align-items: flex-end; justify-content: center; padding-bottom: 6px">${bike(330,{bg:P[d.p][4][0],fg:'#17191c',ac:k.bg},{sw:4.5})}</div><div style="background: ${k.bg}; padding: 14px 14px 0; display: flex; flex-direction: column"><div style="flex: 1; background: ${P[d.p][4][0]}; display: flex; flex-direction: column; align-items: center; padding-top: 40px; font-family: ${d.b}; font-size: 16px; line-height: 1.4; color: #111111; text-align: center; font-weight: 600">By appointment<br>0402 880 242</div></div></div></div>`;
 const web=`<div style="background: ${k.bg}; padding: 28px 36px 36px; display: flex; flex-direction: column; justify-content: space-between"><div style="display: flex; align-items: center; justify-content: space-between">${lg(d.main,k,.36)}<div style="display: flex; gap: 24px; font-family: ${d.b}; font-size: 16px; color: ${k.fg}"><div>Shop</div><div>Servicing</div><div>Sell</div></div></div><div style="font-family: ${d.f}; ${d.it}font-weight: ${d.w}; font-size: 62px; line-height: 1; color: ${k.fg}; max-width: 480px">${d.h}</div><div style="display: flex; align-items: center; gap: 20px">${btn('See the bikes',k)}<div style="font-family: ${d.b}; font-size: 17px; color: ${k.fg}">Pre-owned road and tri</div></div></div>`;
 const card=`<div style="background: ${h.bg}; display: flex; align-items: center; justify-content: center; gap: 22px"><div style="width: 270px; height: 164px; background: ${k.bg}; display: flex; align-items: center; justify-content: center">${lg(d.main,k,[.4,.41,.48][i])}</div><div style="width: 270px; height: 164px; box-sizing: border-box; padding: 20px; background: ${l.bg}; color: ${l.fg}; font-family: ${d.b}; font-size: 15px; line-height: 1.4; display: flex; flex-direction: column; justify-content: space-between"><div style="font-family: ${d.f}; ${d.it}font-weight: ${d.w}; font-size: 30px; line-height: 1">Sam</div><div>0402 880 242<br>167/171 Bronte Rd<br>Queens Park NSW 2022</div></div></div>`;
 const stick=`<div style="background: ${l.bg}; display: flex; align-items: center; justify-content: center"><div style="width: 290px; height: 290px; border-radius: 50%; background: ${k.bg}; display: flex; align-items: center; justify-content: center">${lg(d.sq,k,d.sq==='1F'?.9:d.sq==='2F'?.45:.5)}</div></div>`;
 const tag=`<div style="background: ${P[d.p][4][0]}; display: flex; align-items: center; justify-content: center"><div style="width: 220px; height: 300px; background: ${l.bg}; display: flex; flex-direction: column"><div style="height: 104px; background: ${h.bg}; position: relative; display: flex; align-items: center; justify-content: center; padding-top: 14px; box-sizing: border-box">${lg(d.main,h,.34)}<div style="position: absolute; top: 9px; left: 103px; width: 14px; height: 14px; border-radius: 50%; background: ${P[d.p][4][0]}"></div></div><div style="flex: 1; padding: 18px; color: ${l.fg}; font-family: ${d.b}; font-size: 15px; line-height: 1.45; display: flex; flex-direction: column; justify-content: space-between"><div>Frame size<br>Groupset<br>Weight</div><div style="font-family: ${d.f}; ${d.it}font-weight: ${d.w}; font-size: 40px; line-height: 1">$ [price]</div></div></div></div>`;
 put('Direction-'+'ABC'[i],d.n,i*1440,4200,1360,960,`<div style="width: 1360px; height: 960px; display: grid; grid-template-rows: 560px 400px"><div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr))">${shop}${web}</div><div style="display: grid; grid-template-columns: 640px 360px 360px">${card}${stick}${tag}</div></div>`)});
[['Logo 1: chainring',0],['Logo 2: speed wordmark',1000],['Logo 3: road bike',2000],['Colour palettes, shown on all three logos',3000],['Three brand directions in use',4200]].forEach(([t,y],i)=>notes['t'+i]={x:0,y:y-250,text:t,kind:'title1',maxW:4240});
fs.writeFileSync(R+'/project/canvas.json',JSON.stringify({v:3,createdOnFiles:{v:1,at:new Date().toISOString()},title:'Bicycles2U logo and brand options',launch:{view:'canvas'},pages:[],boards,order,notes,designSystems:[]},null,1));
const pv=(a,b,c)=>`<!doctype html><meta charset=utf-8>${FONTS}<body style="margin:0;background:#bbb"><div style="display:flex;flex-wrap:wrap;gap:20px;width:${c}px">${prev.slice(a,b).map(([t,w,h,x])=>`<div style="width:${w}px;height:${h}px;overflow:hidden">${x}</div>`).join('')}</div>`;
fs.writeFileSync(R+'/p1.html',pv(0,18,1960));fs.writeFileSync(R+'/p2.html',pv(18,24,1960));fs.writeFileSync(R+'/p3.html',pv(24,27,1360));
console.log(order.length,'boards');
