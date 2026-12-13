(()=>{
const garden=$('#garden'),canvas=$('#scene'),c=canvas.getContext('2d'),panel=$('#panel'),photos=$('#photos'),status=$('#status');
let scale=1,cx=0,top=0,width,height,treeTurn=0,spread=0,out=false,drag=null,pauseUntil=0;
let entries=[],cards=[],page=0,active=-1,noticeUntil=0,connected=false;
const {sin,cos,PI,random:R}=Math,T=PI*2,clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),gold='#ffdf9a';
function fit(){
 width=garden.clientWidth;height=garden.clientHeight;
 if(!width)return;
 const d=Math.min(2,devicePixelRatio||1);
 canvas.width=width*d;canvas.height=height*d;c.setTransform(d,0,0,d,0,0);
 const upper=$('.treeTitle').getBoundingClientRect().bottom,lower=$(width>height*1.1?'#dock':'#controls').getBoundingClientRect().top;
 const wide=width>height*1.1,start=wide?10:upper+5;
 scale=Math.min(width/366,(lower-start)/457,1.72);cx=width/2;
 top=(start+lower)/2-194*scale;
}
window.addEventListener('resize',fit)
function glow(x,y,r,col,k=1){
 const a=c.globalAlpha;c.globalAlpha=a*k;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col+'00');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.globalAlpha=a
}
function disk(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,T);c.fill()}
function poly(pts,col){c.beginPath();for(const [x,y] of pts)c.lineTo(x,y);c.closePath();c.fillStyle=col;c.fill()}
function star(x,y,r,points=5){
 c.save();c.translate(x,y);glow(0,0,2.35*r,'#ffbf5a',.84);
 for(let i=0;i<points*2;i++){
 const pt=n=>{let a=n*PI/points;return [sin(a)*r*(n%2?.43:1),-cos(a)*r*(n%2?.43:1)]}
 poly([[0,0],pt(i),pt(i+1)],['#fff9d4','#eda848','#fff4bb','#d7892f'][i%4])
 }
 c.restore()
}
function ball(x,y,r,col){
 const g=c.createRadialGradient(x-r*.35,y-r*.4,.05,x,y,r);g.addColorStop(0,'#fffde4');g.addColorStop(.28,col);g.addColorStop(.78,col);g.addColorStop(1,'#481719');disk(x,y,r,g);disk(x-r*.3,y-r*.39,r*.13,'#fffdeb')
}
function gift(x,y,r,col,tilt){
 c.save();c.translate(x,y);c.rotate(tilt);c.scale(r,r);
 c.fillStyle=col;c.fillRect(-.5,-.8,1,.8);c.fillStyle='#220c1838';c.fillRect(.16,-.8,.34,.8);
 poly([[-.5,-.8],[-.2,-.94],[.5,-.8],[.15,-.68]],'#f9dbb9');c.fillStyle='#ffda89';c.fillRect(-.22,-.81,.14,.81);c.fillRect(-.53,-.75,1.06,.1);
 c.strokeStyle='#ffe8ac';c.lineWidth=.045;for(let a of [-1,1]){c.beginPath();c.ellipse(-.14+.13*a,-.93,.18,.09,a*-.55,0,T);c.stroke()}c.restore()
}
function snowflake(x,y,r,a){
 c.save();c.translate(x,y);c.rotate(a);c.strokeStyle='#edffff';c.lineWidth=.85;c.beginPath();
 for(let j=0;j<6;j++){c.rotate(PI/3);c.moveTo(0,0);c.lineTo(0,r);c.moveTo(-.24*r,r*.74);c.lineTo(0,.47*r);c.lineTo(.24*r,r*.74)}
 c.stroke();c.restore()
}
const snow=Array.from({length:265},()=>[R(),R(),R(),R()*T]);
const foliage=document.createElement('canvas');foliage.width=820;foliage.height=880;
const f=foliage.getContext('2d');f.scale(2,2);f.translate(205,16);
const greens=['#0c5747','#096252','#3aab82','#047053','#158665','#69db9a','#c5d784','#adc69e','#ffdf83'];
for(let i=0;i<32500;i++){
 let q=Math.sqrt(R()),a=R()*T,r=(q*148+4)*Math.sqrt(R())*(.9+.1*cos(q*34)),x=r*sin(a),y=q*355+r*.16*cos(a),l=R();
 f.globalAlpha=.17+.7*R();f.fillStyle=greens[Math.floor(l**1.65*greens.length)];const b=.5+2.3*R()**3;
 f.fillRect(x,y,b,b*1.2)
}
const lights=Array.from({length:950},(_,i)=>({a:R()*T,q:Math.sqrt(R()),r:R(),seed:R()*7,i}));
const toys=Array.from({length:62},(_,i)=>({a:2.4*i,q:.1+.89*Math.sqrt(i/62),r:3+R()*5,i}));
function band(angle,k,front,red){
 const count=260,shift=red?1.18:0;
 const point=n=>{
 let q=.025+.96*n/count,a=angle+T*(q*3.72)+shift,r=(8+q*151)*(1-k)+k*(Math.min(340,width/scale*.37)*(.7+.26*sin(q*3.3)) + 10*sin(q*12));
 return [r*sin(a),q*352+r*.158*cos(a)+k*(38*cos(a*1.2)+22*sin(q*9)+28-40*q),cos(a),(.9+q)*(red?3:4.4)*(1-.55*k)]
 };
 let prev=point(0);
 for(let n=1;n<=count;n++){
 const b=point(n);
 if((b[2]>0)===front){
 let [x,y,z,h]=prev,[u,v,,j]=b,shine=45+30*(.5+.5*sin(11*z+n*.07))**3;
 poly([[x,y-h],[u,v-j],[u,v+j],[x,y+h]],red?'hsl(354 73% '+(shine-9)+'%)':'hsl(39 86% '+(shine+11)+'%)');
 c.lineWidth=.55;c.strokeStyle=red?'#932428':'#b36529';c.beginPath();c.moveTo(x,y+h);c.lineTo(u,v+j);c.stroke();c.lineWidth=.92;c.strokeStyle=red?'#f9bb83':'#fff3c6';c.beginPath();c.moveTo(x,y-h);c.lineTo(u,v-j);c.stroke()
 }prev=b
 }
}
function photoLayout(){
 const n=cards.length,orbit=out||spread>.01;
 for(let i=0;i<n;i++){
 const {el}=cards[i],q=[.24,.55,.46,.79,.91,.67,.97,.36][i],a=treeTurn+i*2.4+1.2,z=cos(a);
 const x=(q*130+16)*sin(a),y=345*q+z*15;
 const col=i%2,row=Math.floor(i/2),a1=[-1.03,1.05,-2.02,2.09,-.42,.41,-2.70,2.71][i]+.065*sin(treeTurn*1.55+i),gx=sin(a1)*Math.min(width/scale*.39,425),gy=186-166*cos(a1);
 
 const size=clamp((49+z*7)*scale,35,90),s=size+(Math.min(86*scale,width*.18)-size)*spread;
 el.style.width=s+'px';el.style.height=s*1.04+'px';
 el.style.transform='translate3d('+(cx+scale*(x+(gx-x)*spread)-s/2)+'px,'+(top+scale*(y+(gy-y)*spread)-s*.5)+'px,0) rotate('+(sin(a*2)*11*(1-spread)+(col?3:-3))+'deg)';
 el.style.opacity=orbit?1:clamp(.89+z*.3,.64,1);el.style.zIndex=10+Math.floor(5*z)
 }
}
let lastDraw=0;
function render(now){
 if(garden.hidden)return;
 frameId=requestAnimationFrame(render);if(now-lastDraw<32)return;
 const dt=Math.min(.08,(now-lastDraw)/1000);lastDraw=now;
 if(!drag&&now>pauseUntil&&!panel.open)treeTurn+=dt*.22;
 spread+=(Number(out)-spread)*(1-Math.exp(-dt*5));
 const t=now*.001,k=spread;
 $('#newpic').style.top=(top+scale*192)+'px';
 c.clearRect(0,0,width,height);
 for(let [x,y,r,a] of snow){
 const u=x*width+10*sin(a+t*.55),b=((y+t*(.012+.015*r))%1)*height;
 c.globalAlpha=.32+.27*sin(a+t)+.13*r;
 if(r>.95)snowflake(u,b,4+9*Rfixed(a),a+t*.25);else disk(u,b,r*r*1.7+.3,'#fff6df')
 }
 c.globalAlpha=1;
 if(k>.01){
  const center=top+scale*190;
  c.save();c.translate(cx,center);c.globalAlpha=.25*k;
  for(let j=0;j<5;j++){c.beginPath();c.strokeStyle=j%2?'#ffdc8b':'#cefbef';c.lineWidth=1;
   c.ellipse(0,0,width*(.37+.05*j),scale*(110+23*j),sin(t*.18+j)*.49,0,T);c.stroke()}
  c.globalAlpha=k;
  for(let i=0;i<64;i++){
   let a=treeTurn*.65+i*2.399,depth=.5+.5*sin(i*71+t*.36),x=width*(.1+.4*k)*cos(a)*(.75+.26*depth),y=scale*(130+84*depth)*sin(a),r=scale*(3+depth*9);
   if(i%6===0)gift(x,y,r*2,i%4?'#b92d3e':'#208f76',sin(a)*.5);
   else if(i%4===0)star(x,y,r*1.3);else if(i%3===0)snowflake(x,y,r*1.35,a);else if(i%2===0)ball(x,y,r,['#ff646e','#ffe2a2','#fff6e9'][i%3]);else{c.strokeStyle='#cafffa60';c.beginPath();c.arc(x,y,r,0,T);c.stroke();glow(x-r*.4,y-r*.36,r*.44,'#ffffff',.6)}
  }c.restore()
 }
 c.save();c.translate(cx,top);c.scale(scale,scale);
 glow(0,370,190,'#85d6ab',.19);c.save();c.translate(0,383);c.scale(1,.16);glow(0,0,190,'#ffe6ac',.44);
 for(let i=0;i<4;i++){c.strokeStyle='#ffdd9166';c.lineWidth=.9;c.beginPath();c.arc(0,0,123+i*19,0,T);c.stroke()}c.restore();
 c.save();c.globalAlpha=.7;band(treeTurn,k,false,false);band(treeTurn,k,false,true);c.restore();
 c.globalAlpha=1-.19*k;c.drawImage(foliage,-205,-8,410,440);c.globalAlpha=1;
 for(const l of lights){
 let a=l.a+treeTurn,q=l.q,r=(4+144*q)*(.72+.33*l.r)+k*(45+152*l.r),x=r*sin(a),y=q*352+r*cos(a)*.15+12*k*sin(t+l.seed);
 c.globalAlpha=.57+.41*sin(l.seed+t*2.4);if(l.i%27===0)glow(x,y,9,'#ffe89a');
 disk(x,y,.55+l.r*1.12,l.i%3?'#fff2bd':'#6ce3b3')
 }
 c.globalAlpha=1;band(treeTurn,k,true,false);band(treeTurn,k,true,true);
 for(let {a,q,r,i} of toys){
 a+=treeTurn*.85;let z=cos(a),d=q*151+6+k*(65+i%5*13),x=sin(a)*d,y=q*355+d*z*.17+Math.sin(t+a)*3;
 if(z<-.14&&!out)continue;
 let col=['#ff6170','#ffcf6a','#f9edd9','#e44245','#eac273'][i%5];
 if(i===0)continue; if(i%8===0)gift(x,y,r*2.8,col,sin(a)*.25);else if(i%6===0)star(x,y,r*1.6);else ball(x,y,r*(1+z*.22),col)
 }
 for(let [x,y,r,col] of [[-109,389,32,'#e8c8ab'],[91,390,39,'#228a80'],[-61,399,40,'#ae303b'],[45,400,25,'#d55352'],[-23,393,23,'#fff1d9']])gift(x,y,r,col,x/820);
 glow(0,0,45+5*sin(t*2),'#ffe59a',.5);star(0,0,23);c.restore();photoLayout()
}
function Rfixed(v){return .5+sin(v*12)*.5}
function info(msg){
 status.textContent=msg;noticeUntil=Date.now()+4500
}
function hint(){
 if(Date.now()<noticeUntil)return;
 status.textContent=!connected?'相册暂未连接，请点全部寄语重试':out?'点照片读寄语 · 点空白送祝福':'左右滑动旋转 · 点空白处上传照片'
}
function build(){
 photos.replaceChildren();cards=[];
 const items=entries.slice(page*8,page*8+8);
 for(let i=0;i<items.length;i++){
 const item=items[i],el=document.createElement('button');el.className='card';
 {
 const img=new Image();img.crossOrigin='anonymous';img.src='https://yiming-birthday-0104.chenbaba3587.workers.dev/api/thumb/'+item.id;img.alt=item.author+'的祝福';el.append(img)
 }
 el.onclick=()=>detail(entries.findIndex(e=>e.id===item.id));
 photos.append(el);cards.push({el})
 }
 $('#count').textContent=entries.length;photoLayout()
}
let loading=0;
async function refresh(){
 const seq=++loading;
 try{
 const r=await fetch('https://yiming-birthday-0104.chenbaba3587.workers.dev/api/wishes',{cache:'no-store',signal:AbortSignal.timeout(15000)});
 if(!r.ok)throw Error();
 const list=await r.json();if(seq!==loading)return;
 const changed=!connected||list.length!==entries.length||list[0]?.id!==entries[0]?.id;
 connected=true;
 if(changed){entries=list;page=0;build();if(panel.open&&!$('#list').hidden)book()}
 }catch{if(seq===loading)connected=false}
 hint()
}
let frameId;window.goGarden=()=>{
 if(!garden.hidden)return;
 document.body.classList.add('growing');garden.hidden=false;$('main').hidden=true;fit();build();refresh();frameId=requestAnimationFrame(render)
}
$('#visit').onclick=window.goGarden;
$('#back').onclick=()=>{
 window.stopHand?.();cancelAnimationFrame(frameId);garden.hidden=true;$('main').hidden=false;document.body.classList.remove('growing');window.resumeNight()
}
function setOpen(value){
 if(garden.hidden||panel.open)return;
 out=value;garden.classList.toggle('expanded',out);$('#spread').textContent=out?'收拢照片':'展开照片';
 noticeUntil=0;hint()
}
window.setTreeOpen=setOpen;
$('#spread').onclick=()=>setOpen(!out);
garden.addEventListener('pointerdown',e=>{
 if(e.target.closest('button')&&!e.target.closest('.card'))return;
 drag={x:e.clientX,last:e.clientX,y:e.clientY,delta:0,blank:!e.target.closest('.card')};pauseUntil=performance.now()+3500
})
garden.addEventListener('pointermove',e=>{
 if(!drag)return;
 const dx=e.clientX-drag.last;drag.last=e.clientX;drag.delta+=Math.abs(dx);
 if(!out)treeTurn+=dx*.014
})
let suppress=false;
garden.addEventListener('pointerup',e=>{
 if(!drag)return;
 const d=drag;drag=null;
 if(d.delta>8||Math.abs(e.clientY-d.y)>10){suppress=true;setTimeout(()=>suppress=false,250);return}
 if(d.blank){if(!connected)refresh();compose()}
})
garden.addEventListener('pointercancel',()=>drag=null)
garden.addEventListener('click',e=>{if(suppress){e.preventDefault();e.stopPropagation()}},true)
function view(name){
 for(let n of ['entry','detail','list'])$('#'+n).hidden=n!==name;
 if(!panel.open)panel.showModal();panel.scrollTop=0
}
$('#close').onclick=()=>panel.close()
panel.addEventListener('click',e=>{if(e.target===panel){let b=panel.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)panel.close()}})
function detail(i){
 if(!entries.length)return;
 active=(i+entries.length)%entries.length;
 const m=entries[active];
 $('#full').crossOrigin='anonymous';$('#full').src='https://yiming-birthday-0104.chenbaba3587.workers.dev/api/photo/'+m.id;$('#text').textContent=m.body;$('#by').textContent='— '+m.author;$('#position').textContent=(active+1)+' / '+entries.length;
 $('#pager').hidden=entries.length<2;view('detail')
}
$('#prev').onclick=()=>detail(active-1);$('#next').onclick=()=>detail(active+1);
function book(){
 const rows=$('#rows');rows.replaceChildren();
 for(const [i,item] of entries.entries()){
 const btn=document.createElement('button'),img=new Image(),span=document.createElement('span');
 img.loading='lazy';img.crossOrigin='anonymous';img.src='https://yiming-birthday-0104.chenbaba3587.workers.dev/api/thumb/'+item.id;img.alt='';span.textContent=item.author+'\n'+item.body;
 btn.className='row';btn.append(img,span);btn.onclick=()=>detail(i);rows.append(btn)
 }
 if(!entries.length){
 rows.textContent=connected?'还没有寄语，来写第一份吧。':'相册还没有连上，请稍后重试。';
 const btn=document.createElement('button');btn.className='row';btn.textContent='＋ 送上祝福';btn.onclick=compose;rows.append(btn)
 }
 view('list')
}
$('#book').onclick=()=>{book();refresh()}
let payload=null,job=0,saving=false;
function compose(){
 if(saving)return;
 $('#error').textContent=location.protocol==='file:'?'这是离线预览。请从网站或本机服务打开，才能保存。':'';
 view('entry')
}
$('#write').onclick=compose;$('#newpic').onclick=compose
function jpeg(image,side,limit){
 const b=document.createElement('canvas'),factor=Math.min(1,side/Math.max(image.naturalWidth,image.naturalHeight));
 b.width=Math.max(1,Math.round(image.naturalWidth*factor));b.height=Math.max(1,Math.round(image.naturalHeight*factor));
 const p=b.getContext('2d');p.fillStyle='white';p.fillRect(0,0,b.width,b.height);p.drawImage(image,0,0,b.width,b.height);
 for(let q=.87;q>.22;q-=.1){const data=b.toDataURL('image/jpeg',q);if(data.length<limit)return data}
 if(side>500)return jpeg(image,Math.floor(side*.75),limit);
 throw Error()
}
$('#file').onchange=async e=>{
 const file=e.target.files[0];if(!file)return;const id=++job;
 payload=null;$('#error').textContent='';$('#save').disabled=true;$('#preview').hidden=true;$('#pick').hidden=false;$('#pick').textContent='照片处理中…';
 const url=URL.createObjectURL(file);
 try{
 if(file.size>30*1024*1024||file.type==='image/svg+xml')throw Error();
 const photo=new Image();photo.src=url;await photo.decode();if(id!==job)return;
 payload={photo:jpeg(photo,1280,530000),thumb:jpeg(photo,240,70000)};
 $('#preview').src=payload.photo;$('#preview').hidden=false;$('#pick').hidden=true
 }catch{$('#error').textContent='这张照片无法读取，请换一张 30 MB 以内的 JPG 或 PNG。'}
 finally{URL.revokeObjectURL(url);if(id===job){$('#pick').textContent='＋　重新选择照片';$('#save').disabled=false}}
}
$('#entry').onsubmit=async e=>{
 e.preventDefault();if(saving)return;
 const err=$('#error'),author=$('#author').value.trim(),body=$('#message').value.trim();
 if(!payload||!body){err.textContent='请选择照片并写下寄语。';return}
 if(location.protocol==='file:'){err.textContent='请从网站或本机服务打开，离线预览无法保存。';return}
 saving=true;err.textContent='';$('#save').textContent='正在挂上照片…';
 for(let el of $('#entry').elements)el.disabled=true;
 try{
 const r=await fetch('https://yiming-birthday-0104.chenbaba3587.workers.dev/api/wishes',{method:'POST',headers:{'Content-Type':'application/json','X-Wish':'1'},body:JSON.stringify({...payload,author,body}),signal:AbortSignal.timeout(35000)});
 const result=await r.json();
 if(!r.ok||!result.id){err.textContent=result.error||'暂时无法发布，请重试。';return}
 panel.close();$('#entry').reset();payload=null;$('#preview').hidden=true;$('#pick').hidden=false;$('#pick').textContent='＋　从相册选一张照片';
 info('已保存，你的祝福挂上树啦');page=0;await refresh()
 }catch{err.textContent='连接中断，请先查看全部寄语，确认未发布后重试。'}
 finally{saving=false;$('#save').textContent='挂到祝福树上';for(let el of $('#entry').elements)el.disabled=false}
}
setInterval(()=>{if(!garden.hidden&&!document.hidden&&!panel.open)refresh()},30000);
setInterval(()=>{if(!garden.hidden)hint()},1000)
setInterval(()=>{if(!garden.hidden&&!panel.open&&entries.length>8&&!drag&&performance.now()>pauseUntil){page=(page+1)%Math.ceil(entries.length/8);build()}},14500)
})();
