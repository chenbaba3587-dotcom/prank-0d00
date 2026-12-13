const $=s=>document.querySelector(s);
(()=>{
const main=$('main'),c=$('#night').getContext('2d'),R=Math.random,pi=Math.PI,sin=Math.sin,cos=Math.cos,T=pi*2,cl=x=>Math.min(1,Math.max(0,x)),ease=x=>1-(1-cl(x))**3,smooth=x=>cl(x)**2*(3-2*cl(x));
let W,H,D,U,X,Y,bg,lake,cake,phase='welcome',time=0,last=0,spin=0,press=null;
function layer(w,h,d=D){const b=document.createElement('canvas');b.width=w*d;b.height=h*d;const p=b.getContext('2d');p.scale(d,d);return p}
function glow(p,x,y,r,color,a=1){
 const op=p.globalAlpha;p.globalAlpha*=a;let g=p.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color+'00');p.fillStyle=g;p.fillRect(x-r,y-r,r*2,r*2);p.globalAlpha=op
}
function dot(p,x,y,r,col){p.fillStyle=col;p.beginPath();p.arc(x,y,r,0,T);p.fill()}
function resize(){
 W=main.clientWidth;H=main.clientHeight;if(!W)return;
 if(phase==='final'){fireworks=[];lastFire=-2}
 X=W*.5;Y=H*.5;D=Math.min(2,devicePixelRatio||1,2500/Math.max(W,H));U=Math.min(W*.96,H*.76);
 c.canvas.width=W*D;c.canvas.height=H*D;c.scale(D,D);
 const p=bg=layer(W,H,Math.min(1.4,D));p.fillStyle='#030510';p.fillRect(0,0,W,H);
 p.save();p.translate(X,Y);p.rotate(.63);p.scale(1,.3);p.globalCompositeOperation='source-over';
 const length=Math.hypot(W,H);
 for(let i=0;i<1250;i++){
 const x=(R()-.5)*length, y=(R()+R()+R()-1.5)*.59*U+sin(x/U*8)*U*.07;
 glow(p,x,y,U*(.02+R()**2*.31),i%4?'#515881':'#ab6a92',R()*.044)
 }
 p.restore();
 for(let i=0;i<W*H/98;i++){p.globalAlpha=R()*.6;p.fillStyle='#f5e6ff';p.fillRect(W*R(),H*R(),R()*1.15,R()*1.1)}
 const l=lake=layer(W,H,Math.min(1.5,D)),y=H*.615;
 let g=l.createLinearGradient(0,y-H*.24,0,H);g.addColorStop(0,'#11214700');g.addColorStop(.365,'#101833');g.addColorStop(.405,'#090d1b');g.addColorStop(.75,'#101128');g.addColorStop(1,'#050612');l.fillStyle=g;l.fillRect(0,0,W,H);
 for(let i=0;i<W;i++){let b=H*(.04+.012*sin(i*.007)+.014*cos(i*.011));l.fillStyle='#090f21';l.fillRect(i,y-b,1.1,b)}
 for(let i=0;i<W;i+=2){let b=H*.012+R()*H*.021+4*sin(i*.043);l.fillStyle='#040816';l.beginPath();l.moveTo(i-4,y);l.lineTo(i,y-b);l.lineTo(i+4,y);l.fill()}
 for(let i=0;i<W*.25;i++){
 const x=R()*W,sy=y-R()*4;glow(l,x,sy,5,'#ffcc8a',.55);dot(l,x,sy,.9,'#ffeabe');
 for(let j=0;j<35;j++){const q=R();l.fillStyle='#ffd69425';l.fillRect(x+R()*3-1,sy+6+q**3*H*.16,1+R()*3,1)}
 }
 for(let i=0;i<W*4;i++){l.fillStyle='#bacfff0b';l.fillRect(R()*W,y+R()*H*.4,R()*20,.5)}
}
const dust=Array.from({length:265},()=>[R(),R(),R(),R()*7]);
function gem(color){
 const p=layer(60,60,1);p.translate(30,28);glow(p,0,0,30,color,.42);
 p.beginPath();p.moveTo(0,19);p.bezierCurveTo(-40,-10,-9,-27,0,-12);p.bezierCurveTo(9,-27,40,-10,0,19);
 const g=p.createLinearGradient(-17,-19,13,18);g.addColorStop(0,'white');g.addColorStop(.24,color);g.addColorStop(.65,color+'88');g.addColorStop(1,'#fff5eb');
 p.fillStyle=g;p.strokeStyle='#fffbe8';p.lineWidth=1.7;p.fill();p.stroke();glow(p,-10,-11,7,'#ffffff');return p.canvas
}
const gems=['#fff3d9','#ffe4de','#ffd0e1','#ffacdd','#ee83d7','#ff85be'].map(gem);
const hearts=Array.from({length:2050},(_,i)=>{
 let x,y;do{x=R()*2.3-1.15;y=R()*2.3-1.01}while((x*x+y*y-1)**3>x*x*y**3)
 return {x:x*.89,y:.14-y*.79+.19*Math.exp(-17*x*x)*cl(y),z:(R()-.5)*.65,l:R(),a:R()*T,j:i}
}).sort((a,b)=>a.z-b.z)
function heart(t,burst){
 let rot=spin+T*(ease(t/3.6)-1)+.18*sin(t*1.4),r=U*(.415+.009*sin(t*4)),exp=cl(burst);
 c.save();c.globalAlpha=1-exp;glow(c,X,Y,r*1.6,'#ff9ec7',.28);
 for(let {x:a,y:b,z,l,a:v,j} of hearts){
 let q=smooth((t-1.22*(1-b)*.68-.34*l)/1.85),s=r*(q+exp*3),x=X+(a*cos(rot)+z*sin(rot))*s+(1-q)*cos(v+t*2)*U*t*.09,y=Y+b*s+(1-q)*sin(v+t)*U*.13;
 let d=U*(.022+.071*l*l)*(.89+.17*sin(v+t*2))*(.07+.93*q);
 const idx=Math.min(5,Math.floor((b+1)*2.94));
 c.globalAlpha=(.67+.25*sin(v+t*2))*(1-exp);c.drawImage(gems[idx],x-d/2,y-d/2,d,d);
 if(j%38===0)glow(c,x,y,d*.6,'#fff9e4',.69)
 }
 c.globalCompositeOperation='lighter';glow(c,X,Y,U*.22,'#ffead9',.66*(1-exp));c.restore()
}
const tags=['You glow','Happy Birthday','Keep smiling','Dream big','Shine bright','With love','Forever young','Best wishes','Make a wish','Lucky you','Hello sunshine','Starlight'];
function cards(t){
 for(let i=0;i<42;i++){
 let a=i*2.4,q=cl((t-i*.016)/2.15),d=(.03+q*q*1.12);
 if(!q||q===1)continue;
 c.save();c.globalAlpha=Math.sin(q*pi)**.55;c.translate(X+cos(a)*W*d,Y+sin(a)*H*d);c.rotate(sin(a)*.37);c.scale(U/385*(.28+q*1.15),U/385*(.28+q*1.15));c.fillStyle=['#c886abc9','#9b8acac9','#ceac84ca','#688ab7ca'][i%4];c.strokeStyle='#ffe2cd';c.shadowColor=c.fillStyle;c.shadowBlur=17;c.beginPath();if(c.roundRect)c.roundRect(-65,-21,130,42,6);else c.rect(-65,-21,130,42);c.fill();c.stroke();c.fillStyle='#fff6dc';c.shadowColor='white';c.shadowBlur=4;c.font='22px Vibes,serif';c.textAlign='center';c.fillText(tags[i%12],0,8);c.restore()
 }
}
function makeCake(){
 const p=cake=layer(460,430,3);p.translate(230,0);
 function oval(x,y,a,b,col,width=1){p.strokeStyle=col;p.lineWidth=width;p.beginPath();p.ellipse(x,y,a,b,0,0,T);p.stroke()}
 const glitter=['#f69ecc','#9471ef','#73bcf3','#ffd99d','#9464af','#f6e4ff'];
 glow(p,0,249,198,'#7d4baf',.22);
 for(let j=0;j<4;j++)oval(0,348+j*1.8,173+j*2,26+j,'#ffdeaa9c',.95);
 for(let j=0;j<3;j++){
 const r=[156,115,76][j],y=348-j*77,b=.158*r;
 const g=p.createLinearGradient(-r,0,r,0);['#433b64','#221730','#361c42','#140e26','#36224d'].forEach((v,i)=>g.addColorStop(i/4,v));
 p.fillStyle=g;p.fillRect(-r,y-77,2*r,77);p.beginPath();p.ellipse(0,y,r,b,0,0,T);p.fill();
 p.fillStyle='#453053';p.beginPath();p.ellipse(0,y-77,r,b,0,0,T);p.fill();
 for(let k=0;k<24000;k++){
 let a=R()*pi,x=r*cos(a),m=R(),z=y+b*sin(a)-m*77,shine=.5+.44*sin(a*4+5*m+j*3);
 if(k%5===0)z=y-77+b*sin(a)*(R()*2-1);
 p.globalAlpha=.14+R()*.68*shine;
 let s=.24+R()**5*1.1;p.fillStyle=glitter[k%6];p.fillRect(x,z,s,s);
 if(k%150===0)glow(p,x,z,7,'#f0b7ff',.57)
 }
 p.globalAlpha=1;oval(0,y-77,r,b,'#f3d4ea9e',.8);
 for(let k=0;k<=r*1.12;k++){
 let a=k*pi/(r*1.12),x=r*cos(a),z=y+b*sin(a);
 dot(p,x,z,1.66,'#dfc3ad');dot(p,x-.4,z-.5,.78,'#fff6dd');
 if(k%4===0)glow(p,x,z,6,'#ffd7a6',.35)
 }
 for(let k=0;k<1700;k++){let a=R()*T;dot(p,r*cos(a),y-77+b*sin(a)+R()*2,.48,glitter[k%6])}
 }
 function rose(x,y,r,a){
 p.save();p.translate(x,y);p.rotate(a);glow(p,0,0,1.65*r,'#ed749e',.4);dot(p,0,0,r*.8,'#612c4a8e');
 for(let k=0;k<16;k++){p.rotate(2.4);let z=r*(1-k*.053);oval(0,z*.49,z*.62,z*.49,'#ffbea7ad',.59);
 for(let n=0;n<28;n++){let v=T*R();dot(p,z*.62*sin(v)+R(),z*.49*(1+cos(v)),R()*.71,'#ffddd3b0')}}
 p.restore()
 }
 for(let i=0;i<29;i++){
 let a=i/28,x=(43+85*a)*sin(6.1*a+2.63),y=119+244*a;
 rose(x,y,11+R()*7,i);rose(x+16,y-4,6+R()*4,i*.5)
 }
 for(let j=0;j<4;j++)oval(0,117,30-5*j,5-j,'#f9b5cb',1);
 for(let i=0;i<14;i++)rose(52*cos(i*T/14),116+sin(i*T/14)*9,8+R()*4,i);
}
makeCake();resize();addEventListener('resize',resize)
const colors=['#ff97bd','#ffe9b9','#8ed6ff','#f4baff','#ffdae2'];
let fireworks=[],lastFire=-1;
function fire(x,y,heart=false,col=colors[Math.floor(R()*5)]){
 const points=[],r=U*(heart?.15:.145+R()*.07);
 for(let i=0;i<(heart?710:660);i++){
 let a=T*R(),v=r*Math.pow(R(),.38),u=cos(a)*v,w=sin(a)*v;
 if(heart){u=r*sin(a)**3+(R()-.5)*r*.06;w=-r*(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a))/16+(R()-.5)*r*.06}
 points.push([u,w,.75+R()*.6])
 }
 fireworks.push({x,y,col,points,age:0,r,heart});if(fireworks.length>8)fireworks.shift()
}
function paintFire(dt){
 c.save();c.globalCompositeOperation='lighter';
 for(let b of fireworks){
 const a=b.age+=dt,u=1-Math.exp(-3*a),y=b.y+a*a*U*(b.heart?.014:.041);
 glow(c,b.x,y,b.r*1.3,b.col,cl(1-a)*.27);
 c.lineWidth=b.heart?1.55:1.12;c.strokeStyle=b.col;c.beginPath();
 for(let [x,v,l] of b.points){
 const alpha=cl(1-a/(1.8*l));if(!alpha)continue;
 let k=u-(b.heart?.029:.21)*alpha;
 c.moveTo(b.x+x*k,y+v*k-a*.8);c.lineTo(b.x+x*u,y+v*u)
 }
 c.globalAlpha=cl(1-a*.61);c.stroke();c.globalAlpha*=.24;c.lineWidth=3.5;c.stroke();c.globalAlpha=1
 }
 c.restore();fireworks=fireworks.filter(b=>b.age<2.35)
}
function balloon(x,y,r,col){
 c.save();c.translate(x,y);c.lineWidth=.6;c.strokeStyle=col+'66';c.beginPath();c.moveTo(0,r);c.bezierCurveTo(2,r*2,-2,r*3,0,r*4);c.stroke();glow(c,0,0,3*r,col,.36);c.scale(.85,1.12);dot(c,0,0,r,col);glow(c,-.29*r,-.43*r,.52*r,'#fffbea');c.restore()
}
function skyParty(t,dt){
 const speed=.065;
 for(let [a,b,l,v] of dust){
 let x=a*W+sin(t+v)*8,y=H*(.74-((t*speed*(.62+l)+b*.61)%.82)),r=U*(.003+.008*l*l),col=colors[Math.floor(v*5)%5];
 c.globalAlpha=ease(t/3)*(.4+.6*l)*cl((y-H*.13)/(.19*H));balloon(x,y,r,col);
 if(y<H*.62&&y>H*.29){
 const hy=H*1.24-y;glow(c,x,hy,3*r,col,.35);c.fillStyle=col+'85';
 for(let k=0;k<10;k++)c.fillRect(x+sin(k*3+t*2)*1.8,hy+(k-5)*r*.46,r*(1.5-.22*Math.abs(k-5)),1.25)
 }
 }
 c.globalAlpha=1;
 if(t-lastFire>1.1){
 lastFire=t;
 const side= Math.min(W*.32,U*.57);
 fire(X-side,H*.355,false,'#a4dfff');fire(X+side,H*.39,false,'#ffefcb');
 fire(X,H*(W>=H?.29:.332),true,'#ff99c9')
 }
 paintFire(dt)
}
function showCake(t,dt){
 const final=phase==='final',q=final?1:cl((t-1)/5.2),blow=final?smooth(t/1.2):0;
 c.globalAlpha=final?1:ease((t-.25)/1.6);c.drawImage(lake.canvas,0,0,W,H);c.globalAlpha=1;
 if(final)skyParty(t,dt);
 const base=Math.min(W*.88,H*.56),size=base*(1.32-.4*blow+(.98*(1-smooth(q)))),k=size/460;
 let bottom=H*(W>=H?.86-.045*blow:.776-.029*blow),cy=bottom-378*k;
 const front=382-334*q;
 if(!final){const shift=smooth((q-.44)/.56);cy=(H*(.65-.17*q)-front*k)*(1-shift)+cy*shift}
 c.save();c.translate(X,cy);c.scale(k,k);c.save();
 c.beginPath();c.rect(-230,front,460,440);c.clip();c.drawImage(cake.canvas,-230,0,460,430);c.restore();
 if(q<1){
 const a=t*7,r=(1-q)*138+35,x=sin(a)*r,y=front;
 for(let i=0;i<420;i++){
 const z=i/420,v=a-z*5;
 c.fillStyle=i%3?'#ffe1b8':'#ffffff';c.globalAlpha=(1-z)*.9;
 c.fillRect(sin(v)*r+R()*z*17,y+cos(v)*r*.1+R()*z*27,1.6,1.6)
 }
 c.globalAlpha=1;glow(c,x,y,39,'#ffe8d3');glow(c,x,y,15,'#fffbea');dot(c,x,y,5,'white')
 }
 if(q>.78){
 const h=cl((q-.78)/.19)*49;
 for(let i=0;i<6;i++){
 const a=i*T/6+.25,x=55*sin(a),y=116+cos(a)*9;
 const g=c.createLinearGradient(x-3,y,x+3,y);g.addColorStop(0,'#ac8e82');g.addColorStop(.5,'#fff6db');g.addColorStop(1,'#c8a799');c.fillStyle=g;c.fillRect(x-3,y-h,6,h);
 if(q>.95&&(!final||t>2.35)){
 glow(c,x,y-h-7,36,'#ffae45',.82);glow(c,x,y-h-6,16,'#fff1bb');
 c.fillStyle='#fffbe1';c.beginPath();c.ellipse(x,y-h-7,3.1,8+sin(t*12+i),.12*sin(t*7+i),0,T);c.fill()
 }else if(final&&t<1.9){
 for(let j=0;j<16;j++){
 let u=t+j*.023;glow(c,x+u*12*sin(4*u+i),y-h-44*u,3+u*8,'#faf6ff',cl(1-u/2)*.13)
 }
 }
 }
 }
 c.restore();
 if(final&&t<5.4){
 const d=U*(W>=H?.139:.104),y=(cy+60*k)*(1-smooth(t/3.1))+H*(W>=H?.145:.261)*smooth(t/3.1)-smooth((t-4.6)/1.4)*H*.35;
 c.save();c.globalAlpha=1-smooth((t-4.4)/.48);c.strokeStyle='#ffbed396';c.beginPath();c.moveTo(X,y+d*.22);c.quadraticCurveTo(X+4*sin(t*4),y+d*.4,X,y+d*.63);c.stroke();c.drawImage(gems[5],X-d/2,y-d/2,d,d);c.restore()
 }
 if(!final&&t<1.35){
 const q=smooth(t/1.35),x=X+sin(q*T)*U*.27,y=Y+(cy+front*k-Y)*q;
 glow(c,x,y,54,'#ffebde');dot(c,x,y,6,'#fff9eb');
 for(let [a,b,l,v] of dust)dot(c,x+cos(v+t)*l*39,y+sin(v+t)*l*39,a,'#ffeacf')
 }
}
const audio=$('#music'),action=$('#action'),mute=$('#mute');
let sound=false,enabled=false;
function music(on){
 sound=on;mute.setAttribute('aria-pressed',on);
 if(on)audio.play().catch(()=>{sound=false;mute.setAttribute('aria-pressed','false')});else audio.pause()
}
mute.onclick=()=>{enabled=true;music(!sound)}
function state(s){
 phase=s;main.dataset.phase=s;time=0;action.hidden=true;
 $('#welcome').hidden=s!=='welcome';$('#mail').hidden=!['mail','open'].includes(s);$('#mail').classList.toggle('open',s==='open');
 $('#letter').hidden=s!=='letter';$('#birthday').hidden=true;
 $('#repeat').hidden=s!=='final';$('#visit').textContent=s==='final'?'走进照片祝福树　›':'照片祝福树　›';
 if(s==='final'){fireworks=[];lastFire=-2}
 if(s==='heart'&&!enabled){music(true)}
 if(s==='letter')$('#pen').textContent='';
 if(s==='welcome'){spin=0;audio.currentTime=0}
}
const words='怡铭，\n今晚湖畔的星星，\n还有每一束微光，\n都在为你闪耀。';
function prompt(str){action.textContent=str;action.hidden=false}
function advance(){
 if(phase==='welcome')state('heart');
 else if(phase==='heart'&&time>2.7)state('cards');
 else if(phase==='mail'&&time>.6)state('open');
 else if(phase==='letter'&&time>.8)state('cake');
 else if(phase==='cake'&&time>6.1)state('final')
}
action.onclick=advance;$('#start').onclick=advance;$('#repeat').onclick=()=>state('welcome');
c.canvas.onpointerdown=e=>{press={x:e.clientX,spin}}
c.canvas.onpointermove=e=>{if(press&&phase==='heart')spin=press.spin+(e.clientX-press.x)*.011}
c.canvas.onpointerup=e=>{
 if(!press)return;let d=Math.abs(e.clientX-press.x);press=null;
 if(phase==='final')fire(e.clientX,e.clientY,R()<.25);
 else if(d<12)advance()
}
c.canvas.onpointercancel=()=>press=null;
function frame(now){
 requestAnimationFrame(frame);
 if(main.hidden||document.hidden){last=now;return}
 if(now-last<16)return;
 const dt=Math.min(.08,(now-last)/1000);last=now;const t=time+=dt;
 c.drawImage(bg.canvas,0,0,W,H);
 for(let [x,y,r,a] of dust){
 let v=x*W,b=((y+1-now*.000002*r)%1+1)%1*H;
 c.globalAlpha=.52+.45*sin(now*.0015+a);dot(c,v,b,.3+r**5*1.5,'#ffe5cb');if(r>.88)glow(c,v,b,6,'#ffb7ae',.55)
 }
 c.globalAlpha=1;
 if(phase==='welcome'&&t<2.1){
 const x=X+U*(cl(t/2)-.5)*1.19;
 for(let [a,b,l,v] of dust){c.globalAlpha=(1-a)*cl(2.1-t);dot(c,x-a*U*.105,Y-U*.127+sin(v+t)*l*U*.049,1.6*b,'#fff2db')}c.globalAlpha=1
 }
 if(phase==='heart'){heart(t,0);if(t>3.05&&action.hidden)prompt('轻触爱心　♡')}
 if(phase==='cards'){if(t<.83)heart(4+t,t/.8);cards(t);if(t>2.35)state('mail')}
 if(phase==='mail'&&t>1&&action.hidden)prompt('拆开这封信');
 if(phase==='open'&&t>1.9)state('letter');
 if(phase==='letter'){
 const count=Math.floor(Math.max(0,t-.62)*10);if($('#pen').textContent!==words.slice(0,count))$('#pen').textContent=words.slice(0,count);
 $('.gold').style.opacity=smooth((count-words.length)/6);
 if(count>words.length+3&&action.hidden)prompt('去许个愿　✧')
 }
 if(phase==='cake'||phase==='final'){
 showCake(t,dt);
 if(phase==='cake'&&t>6.25&&action.hidden)prompt('许好啦，吹蜡烛');
 if(phase==='final'&&t>.9)$('#birthday').hidden=false
 }
}
window.resumeNight=()=>{resize();last=performance.now()}
requestAnimationFrame(frame)
})();
