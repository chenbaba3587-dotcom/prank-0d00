(()=>{
const enable=$('#enable'),explain=$('#explain'),camera=$('#camera'),box=$('#camBox'),status=$('#detection');
let model=null,stream=null,generation=0,busy=false,handle=0;
const tip='张手展开 · 握拳收拢 · 也可点右上角';
function stop(reason=tip){
 generation++;busy=false;clearTimeout(handle);stream?.getTracks().forEach(t=>t.stop());
 camera.srcObject=null;stream=null;box.hidden=true;
 enable.textContent='开启摄像头手势';explain.textContent=reason
}
window.stopHand=stop;
window.addEventListener('pagehide',()=>stop());
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
function recognize(p){
 if(!p)return '';
 const length=(i,j)=>Math.hypot(p[i].x-p[j].x,p[i].y-p[j].y,p[i].z-p[j].z);
 let opened=0,closed=0;
 for(let i of [8,12,16,20]){
 const d=length(i,0)/length(i-2,0);
 const f=length(i,i-3)/(length(i,i-1)+length(i-1,i-2)+length(i-2,i-3));
 if(d>1.12&&f>.83)opened++;
 if(d<1.03||f<.65)closed++
 }
 return opened>=3?'open':closed>=3?'fist':''
}
function track(id){
 let guess='',candidate='',since=0,lastTime=-1;
 function detect(){
 if(id!==generation)return;
 if(camera.readyState>=2&&lastTime!==camera.currentTime&&!$('#panel').open){
 lastTime=camera.currentTime;
 try{
 const now=performance.now(),p=model.detectForVideo(camera,now).landmarks[0],g=recognize(p);
 if(g!==candidate){candidate=g;since=now}
 if(now-since>240){
 if(g&&g!==guess)window.setTreeOpen(g==='open');
 guess=g;status.textContent=g==='open'?'已张手':g==='fist'?'已握拳':p?'已识别手部':'请抬手'
 }
 }catch{stop('识别暂不可用，可点右上角展开');return}
 }
 handle=setTimeout(detect,85)
 }
 detect()
}
let loading;
async function load(){
 const {HandLandmarker}=await import('./hand/vision.js');
 const url=name=>new URL('hand/'+name,location.href).href;
 return HandLandmarker.createFromOptions({wasmLoaderPath:url('vision_wasm_internal.js'),wasmBinaryPath:url('vision_wasm_internal.wasm')},{baseOptions:{modelAssetPath:url('model.task'),delegate:'CPU'},runningMode:'VIDEO',numHands:1,minHandDetectionConfidence:.54,minTrackingConfidence:.5})
}
enable.onclick=async()=>{
 if(stream||busy){stop();return}
 if(!navigator.mediaDevices?.getUserMedia){stop('当前浏览器不支持，请点右上角展开');return}
 const id=++generation;busy=true;
 enable.textContent='取消开启';explain.textContent='仅在本机识别，不上传画面';
 try{
 const media=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:480},height:{ideal:360}},audio:false});
 if(id!==generation){media.getTracks().forEach(t=>t.stop());return}
 stream=media;
 media.getVideoTracks()[0]?.addEventListener('ended',()=>{if(generation===id)stop('摄像头已关闭，仍可直接点按')},{once:true});
 camera.srcObject=media;await camera.play();if(id!==generation)return;
 box.hidden=false;status.textContent='准备中';enable.textContent='关闭手势';explain.textContent='正在加载，可直接点按';
 if(!loading)loading=load().catch(e=>{loading=null;throw e});
 model=await loading;if(id!==generation)return;
 busy=false;explain.textContent='张手展开 · 握拳收拢';track(id)
 }catch(e){
 if(id===generation)stop(e.name==='NotAllowedError'?'摄像头已关闭，仍可直接点按':'识别暂不可用，点右上角展开')
 }
}
})();
