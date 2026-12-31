const $ = (s) => document.querySelector(s),
  canvas = $("canvas"),
  cam = $("#cam"),
  modal = $("dialog"),
  sample = new Image();
const paths = {
  start: "M3 6h4l2-3h6l2 3h4v14H3z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0",
  flip: "M3 10a9 9 0 0 1 16-4l2 3 M21 4v5h-5 M21 14a9 9 0 0 1-16 4l-2-3 M3 20v-5h5",
  flash: "M14 2L4 14h7l-1 8 10-13h-7z",
};
for (const [id, d] of Object.entries(paths))
  $("#" + id).insertAdjacentHTML(
    "afterbegin",
    '<svg viewBox="0 0 24 24"><path d="' + d + '"/></svg>',
  );
let timer;
function notice(t) {
  let o = $("output");
  o.textContent = t;
  o.hidden = false;
  clearTimeout(timer);
  timer = setTimeout(() => (o.hidden = true), 3800);
}
let state = JSON.parse(
    localStorage.retro || '{"ids":[0,24],"mode":0}',
  ),
  z = 0, zoomModel = -1, requestedScale=1, trackJob=null,
  zoom = 1,
  front = false,
  stream,
  rec,
  mic = false,
  opening = false,
  dirty = true,
  noise = 0,
  prev = 0;
const tuning=typeof profileData==="undefined"?{base:{},ev:{},stock:{}}:profileData;
const originalID=id=>tuning.base[id]??id;
if(!looks[state.ids[1]])state.ids[1]=24;
if(!looks[state.ids[0]])state.ids[0]=0;
const isVideo = (i) => (i >= 24 && i < 32)||i===62||i===63;
// Keep each camera loaded until its JPEG has been encoded.
state.frameStock ??= {};
state.framePhase ??= {};
pools.forEach((pool,id)=>{
  if(pool?.length===1)state.frameStock[id]=pool[0];
  if(pool?.length>1 && !Number.isInteger(state.framePhase[id]))
    state.framePhase[id]=Math.floor(Math.random()*65536);
  if(pool?.length>1 && !pool.includes(state.frameStock[id]))
    state.frameStock[id]=pool[Math.floor(Math.random()*pool.length)];
});
function advanceFrame(id){
  const pool=pools[id];
  if(!pool||pool.length<2)return;
  const index=pool.indexOf(state.frameStock[id]);
  state.framePhase[id]=(state.framePhase[id]+40503)&65535;
  state.frameStock[id]=pool[(index+1+Math.floor(Math.random()*(pool.length-1)))%pool.length];
  try{localStorage.retro=JSON.stringify(state)}catch{}
  layoutFinder();dirty=true;
}
const isHalf=i=>(i>=40&&i<=43)||i===52||i===53;
const heldFrames=new Map();
let shownFrame=null,frameURL=null,noteModel=-1,noteTimer;
function updateHalfPreview(){
  const model=current(),blob=heldFrames.get(model)||null;
  const image=$("#first-frame"),note=$("#half-note");
  if(blob!==shownFrame){
    image.hidden=true;
    image.removeAttribute("src");
    if(frameURL)URL.revokeObjectURL(frameURL);
    frameURL=null;shownFrame=blob;
    if(blob){
      frameURL=URL.createObjectURL(blob);
      image.onload=()=>{if(shownFrame===blob)image.hidden=false};
      image.src=frameURL;
    }
  }
  const next=isHalf(model)&&!blob?model:-1;
  if(next===noteModel)return;
  noteModel=next;
  clearTimeout(noteTimer);note.hidden=next<0;
  if(next>=0)noteTimer=setTimeout(()=>note.hidden=true,4200);
}
const current = () => state.ids[state.mode],
  groupOf = i => rangeByID[i]?.group ?? (isHalf(i) ? 7 : category(i)),
  category = (i) => (isVideo(i) ? TAPE_STYLE[originalID(i) - 24] : (FILM_STYLE[i] ?? 0));
delete state.favoritesOnly;delete state.stars;
const favorites=new Set(Array.isArray(state.starredModels)?state.starredModels:[]);
const starred=id=>favorites.has(looks[id][1]);
function toggleStar(id){
  const name=looks[id][1];
  if(starred(id))favorites.delete(name);else favorites.add(name);
  state.starredModels=[...favorites];
  try{localStorage.retro=JSON.stringify(state)}catch{notice("Favorites saved for this session")}
}
const favoriteFirst=(a,b)=>Number(starred(b))-Number(starred(a));
function presets(
  group = groupOf(current()),
) {
  return looks
    .map((_, i) => i)
    .filter(
      (i) =>
        isVideo(i) === Boolean(state.mode) &&
        groupOf(i) === group,
    );
}
const picker=$("#camera-picker");
// Native shooting options stay with the selected body for this session.
const shootingPanel=$("#shooting"),shootingKey=$("#shooting-key");
shootingKey.onclick=()=>{
  if(opening||rec||(!delays[current()]&&!stepsPerEV[current()]))return;
  cancelCount();
  if(crystal)return openLCD("Options");
  shootingPanel.showModal();
};
$("#shooting-done").onclick=()=>shootingPanel.close();
shootingPanel.onclick=e=>{
  if(e.target!==shootingPanel)return;
  const r=shootingPanel.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)shootingPanel.close();
};
const delays={2:[12],5:[10],6:[10],8:[10],9:[2,10],11:[10],12:[10],13:[10],14:[10],18:[10],19:[10],20:[12]};
const stepsPerEV={3:2,5:2,6:3,8:2,9:2};
const modelTimers={"Olympus AF-1":[12],"Nikon L35AW AF":[10],"Canon Sure Shot Supreme":[10]};
for(const [id,base] of Object.entries(tuning.base)){
  delays[id]=Object.hasOwn(modelTimers,looks[id][1])?modelTimers[looks[id][1]]:delays[base];stepsPerEV[id]=stepsPerEV[base];
}
for(const r of rangeRows){
  delays[r.id]=r.delay.length?r.delay:null;
  stepsPerEV[r.id]=r.steps;
}
let bodyID=-1,seconds=0,evTicks=0,countJob=null;
let specialOn=false,panoOn=false,tapeDateOn=false;
const tapeGlyphs={"0":[14,17,19,21,25,17,14],"1":[4,12,4,4,4,4,14],"2":[14,17,1,2,4,8,31],"3":[30,1,1,14,1,1,30],"4":[2,6,10,18,31,2,2],"5":[31,16,16,30,1,1,30],"6":[14,16,16,30,17,17,14],"7":[31,1,2,4,8,8,8],"8":[14,17,17,14,17,17,14],"9":[14,17,17,15,1,1,14],"A":[14,17,17,31,17,17,17],"B":[30,17,17,30,17,17,30],"C":[15,16,16,16,16,16,15],"D":[30,17,17,17,17,17,30],"E":[31,16,16,30,16,16,31],"F":[31,16,16,30,16,16,16],"G":[14,17,16,23,17,17,15],"J":[7,2,2,2,2,18,12],"L":[16,16,16,16,16,16,31],"M":[17,27,21,21,17,17,17],"N":[17,25,25,21,19,19,17],"O":[14,17,17,17,17,17,14],"P":[30,17,17,30,16,16,16],"R":[30,17,17,30,20,18,17],"S":[15,16,16,14,1,1,30],"T":[31,4,4,4,4,4,4],"U":[17,17,17,17,17,17,14],"V":[17,17,17,17,17,10,4],"Y":[17,17,10,4,4,4,4]};
let tapeLabel="",tapeWords=new Float32Array(21);
function stampWords(now){
  const label="JANFEBMARAPRMAYJUNJULAUGSEPOCTNOVDEC".slice(3*now.getMonth(),3*now.getMonth()+3)+" "+String(now.getDate()).padStart(2," ")+" "+now.getFullYear();
  if(label!==tapeLabel){
    tapeWords.fill(0);
    for(let i=0;i<label.length;i++){
      const glyph=tapeGlyphs[label[i]];
      if(glyph)for(let r=0;r<7;r++)tapeWords[3*r+(i>>2)]+=glyph[r]<<((i%4)*5);
    }
    tapeLabel=label;
  }
  return tapeWords;
}
let flashBody=-1,bodyFlash="off",pulse=false;
function lampModes(i){
  if(i===51)return ["auto","fill"];
  if(i===59||i===60)return ["auto","on","off"];
  if((i>=49&&i<=58)||i===61)return ["off","on"];
  return null;
}
function syncFlash(){
  const button=$("#flash"),i=current(),modes=lampModes(i);
  const track=stream?.getVideoTracks()[0];
  if(flashBody!==i){
    flashBody=i;
    bodyFlash=modes?.[0]||"off";
    if(button.classList.contains("on")&&track)track.applyConstraints({advanced:[{torch:false}]}).catch(()=>{});
    button.classList.remove("on");
  }
  button.hidden=!!state.mode||!track?.getCapabilities?.().torch;
  button.dataset.lamp=modes?bodyFlash.toUpperCase():"";
  button.setAttribute("aria-label",modes?"Flash, "+bodyFlash:"Flash");
  button.setAttribute("aria-pressed",modes?bodyFlash!=="off":button.classList.contains("on"));
}
async function expose(){
  const track=stream?.getVideoTracks()[0],id=current();
  const render=()=>draw(performance.now(),true);
  if(!lampModes(id)||bodyFlash==="off"||!track?.getCapabilities?.().torch)return render();
  if(bodyFlash==="auto"){
    meter.drawImage(cam,0,0,40,30);
    if(readStillMeter(meter.getImageData(0,0,40,30).data).level>=82)return render();
  }
  opening=true;
  try{
    await track.applyConstraints({advanced:[{torch:true}]});
    pulse=true;
    await new Promise(done=>setTimeout(done,145));
    if(track!==stream?.getVideoTracks()[0]||id!==current()||document.hidden)return false;
    return render();
  }catch{
    notice("Flash unavailable");
    return false;
  }finally{
    pulse=false;
    if(track.readyState!=="ended")try{await track.applyConstraints({advanced:[{torch:false}]});}
    catch{track.stop();notice("Camera light reset. Tap to restart.");}
    opening=false;
  }
}
const pano=$("#pano");
function updatePano(on){
  panoOn=on;
  pano.setAttribute("aria-pressed",String(on));
  pano.querySelector("small").textContent=on?"ON":"OFF";
}
pano.onclick=()=>{
  if(![19,57].includes(current())||rec||opening)return;
  updatePano(!panoOn);syncLens();layoutFinder();dirty=true;
};
const special=$("#special");
special.onclick=()=>{
  if(rec||opening)return;
  specialOn=!specialOn;
  special.setAttribute("aria-pressed",String(specialOn));
  layoutFinder();dirty=true;
};

function exposureGain(){return 2**(((tuning.ev[bodyID]||0)+(evTicks?evTicks/stepsPerEV[bodyID]:0))/2.2)}
function evLabel(ticks){
  if(bodyID===49||bodyID===50)return !ticks?"Normal":(ticks<0?"Dark":"Light")+(bodyID===49?" "+Math.abs(ticks):"");
  if(bodyID===51)return !ticks?"Normal":ticks>0?"+⅔ EV":"−⅔ EV";
  return (ticks>0?"+":"")+(ticks?(ticks/stepsPerEV[bodyID]).toFixed(1):"0")+" EV";
}
function cancelCount(){
  clearTimeout(countJob);countJob=null;
  $("#shot-clock").hidden=true;
}
function setShootingIcon(svg,id){
  const timer=!!delays[id],ev=!!stepsPerEV[id];
  svg.setAttribute("viewBox",timer?(ev?"0 0 36 22":"0 0 20 22"):"17 0 21 22");
  for(const node of svg.children)node.style.display=(node===svg.lastElementChild?ev:timer)?"":"none";
}
function shootingOptions(){
  const id=current(),delay=$("#set-delay"),ev=$("#set-ev");
  if(bodyID!==id){
    cancelCount();bodyID=id;seconds=evTicks=0;
    specialOn=false;tapeDateOn=false;
    special.hidden=![2,9,20,59,60,62].includes(id);
    pano.hidden=![19,57].includes(id);updatePano(false);
    special.textContent=id===62?"NIGHT":"SPOT";
    special.setAttribute("aria-label",id===62?"Simulated NightShot":"Spot metering");
    special.setAttribute("aria-pressed","false");
  }
  const hasEV=!!stepsPerEV[id];
  delay.hidden=!delays[id];
  shootingKey.hidden=delay.hidden&&!hasEV;
  shootingKey.setAttribute("aria-label",delay.hidden?"Exposure":hasEV?"Self-timer and exposure":"Self-timer");
  shootingKey.setAttribute("aria-pressed",!!(seconds||evTicks));
  shootingKey.title=shootingKey.ariaLabel;
  setShootingIcon(shootingKey.querySelector("svg"),id);
  $("#shooting-title").textContent=looks[id][0];

  delay.dataset.value=seconds?seconds+"s":"Off";
  delay.setAttribute("aria-label","Self-timer, "+delay.dataset.value);
  delay.setAttribute("aria-pressed",!!seconds);
  ev.parentElement.hidden=!hasEV;
  ev.textContent=evLabel(evTicks);
  ev.setAttribute("aria-label",ev.textContent+", reset exposure");
  $("#ev-minus").disabled=evTicks<=-evLimit();
  $("#ev-plus").disabled=evTicks>=evLimit();
  const status=$("#shot-info");
  status.textContent=[seconds?"TIMER "+seconds+"s":"",evTicks?evLabel(evTicks):""].filter(Boolean).join("  ");
  status.hidden=!status.textContent;
}
$("#set-delay").onclick=()=>{
  const list=delays[current()];
  seconds=list[list.indexOf(seconds)+1]||0;
  shootingOptions();
};
function evLimit(){if(rangeByID[bodyID])return rangeByID[bodyID].limit;return (bodyID===3?1:originalID(bodyID)===9?4:2)*(stepsPerEV[bodyID]||0)}
function adjustEV(direction){
  evTicks=direction?Math.max(-evLimit(),Math.min(evLimit(),evTicks+direction)):0;
  shootingOptions();layoutFinder();dirty=true;
  if(page==="Exposure")highlightLCD();
}
$("#ev-minus").onclick=()=>adjustEV(-1);
$("#ev-plus").onclick=()=>adjustEV(1);
$("#set-ev").onclick=()=>adjustEV(0);
function startCount(){
  const end=performance.now()+seconds*1000;
  if(originalID(current())!==9)seconds=0;
  shootingOptions();
  function tick(){
    const left=end-performance.now();
    if(document.hidden||left < -1000||page||modal.open||picker.open)return cancelCount();
    if(left<=0){cancelCount();return takeShot(true)}
    const clock=$("#shot-clock");
    clock.textContent=Math.ceil(left/1000)+" · Tap shutter to cancel";
    clock.hidden=false;
    countJob=setTimeout(tick,Math.min(left,1000));
  }
  tick();
}
initPhotoOptions();
function openGuide(){
  cancelCount();
  if(page)closeLCD();
  if(picker.open)picker.close();
  const frame=$("#guide-frame");
  if(!frame.hasAttribute("src"))frame.src="guide.html";
  $("#guide-panel").showModal();
}
$("#guide-link").onclick=openGuide;
$("#guide-done").onclick=()=>$("#guide-panel").close();
function renderChoices() {
  const m = state.mode,
    active = current();
  const groups=m?[5,6]:[0,1,3,7,8,9,2,4];
  const selected=groupOf(active);
  $("#groups").replaceChildren(...groups.map(id=>{
    const button=document.createElement("button");
    const title=STYLES[id];
    const options=presets(id);
    button.textContent=title;
    button.dataset.group=id;
    button.disabled=!options.length;
    button.setAttribute("aria-label",title+", "+options.length+" cameras");
    button.classList.toggle("on",id===selected);
    button.setAttribute("aria-pressed",String(id===selected));
    button.onclick=()=>{
      if(rec||opening||!options.length)return;
      if(picker.open){showModels(id);return;}
      if(!options.includes(active))state.ids[m]=options[0];
      sync();
    };
    return button;
  }));

}
// Keep the original IDs so saved photo and video presets remain valid.
// Image area only. Web photo IDs 32–43 correspond to Android 24–35.
function cameraRatio(id){
  if(rangeByID[id])return rangeByID[id].ratio;
  if(isVideo(id))return 4/3;
  switch(id){
    case 3:return 37/36; // 600 integral film
    case 17:return 23/17; // Captiva 500
    case 23:return 493/373;
    case 40:case 41:case 42:case 43:return 4/3; // 24 × 18 mm
    case 32:return 3; // FunSaver Panoramic
    default:return category(id)===4 ? 4/3 : 3/2;
  }
}
function photoRatio() {
  const ratio = panoOn?(current()===57?65/24:36/13):cameraRatio(current());
  return matchMedia("(orientation: landscape)").matches ? ratio : 1 / ratio;
}
const shellNames=["Crystal Green","Glacier Blue","Atomic Violet"];
if(!Number.isInteger(state.shell)||!shellNames[state.shell])state.shell=0;
const lcd=$("#lcd"), lcdList=$("#lcd-list");
let page="", cursor=0, rootCursor=0;
function closeLCD(){
  page="";lcd.hidden=true;
  document.documentElement.classList.remove("choosing");
  $("#pad-menu").setAttribute("aria-expanded","false");
  $("#flip").ariaLabel="Flip camera";
  $("#shoot").ariaLabel=state.mode?"Record video":"Take photo";
}
function highlightLCD(){
  const rows=lcdList.children;
  $("#lcd-title").textContent=page==="Exposure"?"EXPOSURE   "+evLabel(evTicks):(page==="Camera"?rows[cursor].dataset.group:page)+"   "+(cursor+1)+"/"+rows.length;
  for(let i=0;i<rows.length;i++)rows[i].setAttribute("aria-current",String(i===cursor));
  const row=rows[cursor];
  lcdList.scrollTop=row.offsetTop+(row.offsetHeight-lcdList.clientHeight)/2;
}
function openLCD(next){
  if(!crystal||rec||opening||modal.open)return;
  cancelCount();
  if(!page)rootCursor=0;
  if(page==="Options")rootCursor=cursor;
  page=next;cursor=0;
  lcdList.replaceChildren();
  function add(text,action,selected=false){
    const key=document.createElement("button"), i=lcdList.childElementCount;
    key.textContent=text;
    key.onclick=()=>{cursor=i;action()};
    if(selected)cursor=i;
    lcdList.append(key);
  }
  if(page==="Options"){
    for(const name of ["Camera","Shell"])
      add(name+"  "+(name==="Shell"?shellNames[state.shell]:"›"),()=>openLCD(name));
    if(!state.mode){
      if(delays[current()])add("Self-timer   "+$("#set-delay").dataset.value,()=>{$("#set-delay").click();openLCD("Options")});
      if(stepsPerEV[current()])add("Exposure   "+evLabel(evTicks),()=>openLCD("Exposure"));
      for(const [name,title] of [["date","Date"],["sound","Sound"],["touch","Haptics"]]){
        const key=$("#set-"+name);
        if(!key.hidden)add(title+(state[name]?"   ON":"   OFF"),()=>{key.click();openLCD("Options")});
      }
      if(!$("#held-frame").hidden)add("Review frame 1",()=>{closeLCD();$("#held-frame").click()});
    }
    add("Camera guide",openGuide);
    cursor=Math.min(rootCursor,lcdList.childElementCount-1);
  }else if(page==="Exposure"){
    add("+  Brighter",()=>adjustEV(1));
    add("0  Reset",()=>adjustEV(0));
    add("−  Darker",()=>adjustEV(-1));
    add("Done",closeLCD);
  }else if(page==="Camera"){
    for(const tab of document.querySelectorAll("#groups button:not(:disabled)")){
      for(const id of presets(Number(tab.dataset.group)).sort(favoriteFirst)){
        const hint=[19,57].includes(id)?"  PANO":stepsPerEV[id]&&!delays[id]?"  ± EV":delays[id]?(stepsPerEV[id]?"  Timer ±":"  Timer"):"";
        add((starred(id)?"★ ":"")+looks[id][1]+hint,()=>{closeLCD();state.ids[state.mode]=id;sync()},id===current());
        lcdList.lastElementChild.dataset.group=tab.textContent;
        const row=lcdList.lastElementChild;
        row.oncontextmenu=e=>{e.preventDefault();toggleStar(id);openLCD("Camera")};
      }
    }
  }else{
    shellNames.forEach((name,i)=>add(name,()=>{state.shell=i;closeLCD();sync()},i===state.shell));
  }
  if(!lcdList.childElementCount)return closeLCD();
  lcd.hidden=false;
  document.documentElement.classList.add("choosing");
  $("#pad-menu").setAttribute("aria-expanded","true");
  $("#flip").ariaLabel="Back";$("#shoot").ariaLabel="Select";
  highlightLCD();
}
function lcdKey(dir){
  if(dir==="right")return lcdList.children[cursor].click();
  if(dir==="left")return page==="Options"?closeLCD():openLCD("Options");
  const n=lcdList.childElementCount;
  cursor=(cursor+dir+n)%n;highlightLCD();
}
for(const key of document.querySelectorAll("#pad button")){
  key.onclick=()=>{
    if(rec||opening)return;
    if(key.id==="pad-menu")return page?closeLCD():openLCD("Options");
    if(page)return lcdKey(key.dataset.look?(key.dataset.look==="1"?"right":"left"):Number(key.dataset.group));
    if(key.dataset.look)return cycle(Number(key.dataset.look));
    const groups=[...document.querySelectorAll("#groups button:not(:disabled)")];
    const i=groups.findIndex(el=>el.classList.contains("on"));
    groups[(i+Number(key.dataset.group)+groups.length)%groups.length].click();
  };
}
for(const key of document.querySelectorAll("nav button")){
  key.addEventListener("click",()=>{if(page)closeLCD()},true);
}
let crystal=false;
delete state.theme;
delete state.crystal;
delete state.night;
function decorateHousing(box,id){
  const [,shell,ink,accent,cap]=finishes[id];
  box.dataset.family=crystal?"crystal":["print","alloy","instant","leather","lcd","tape","dv"][category(id)];
  if(crystal)delete box.dataset.cameraId;else box.dataset.cameraId=id;
  box.dataset.make=crystal?"handheld":looks[id][1].split(" ")[0].toLowerCase();
  for(const [key,value] of Object.entries({shell,ink,accent,cap}))box.style.setProperty("--"+key,"#"+value);
}
function bodyFinish(){
  const id=current(), root=document.documentElement;
  const [tag,shell,ink,accent,cap,mark]=finishes[id];
  root.classList.toggle("pocket",crystal);
  root.dataset.shell=state.shell;
  if(crystal && $("#zoom").parentNode!==$("#toolbar"))$("#toolbar").append($("#zoom"));
  if(!crystal && $("#zoom").parentNode===$("#toolbar"))$("#shoot").before($("#zoom"));
  const rail=crystal?viewfinder:$("#deck");
  if($("#toolbar").parentNode!==rail)rail.append($("#toolbar"));
  decorateHousing(root,id);
  decorateHousing($(".strip"),id);
  $("#flip").ariaLabel="Flip camera";
  $('meta[name="theme-color"]').content=crystal?["#53d995","#76cfff","#b19af5"][state.shell]:"#"+shell;
}
const viewfinder = $("section");
let gesture, sequence="", lastGesture=0;
viewfinder.addEventListener("dragstart",e=>e.preventDefault());
function lockTheme(){
  sequence="";gesture=null;showProgress(0);
  if(!crystal)return;
  closeLCD();crystal=false;
  bodyFinish();renderChoices();
  layoutFinder();
  dirty=true;
}
document.addEventListener("visibilitychange",()=>{if(document.hidden)lockTheme()});
window.addEventListener("pagehide",lockTheme);
const combination="UUDDLRLRBA";
const codeProgress=document.createElement("span");
codeProgress.id="gestureProgress";
codeProgress.hidden=true;
viewfinder.append(codeProgress);
let progressTimer;
function showProgress(n){
  clearTimeout(progressTimer);
  codeProgress.hidden=n<2;
  if(n<2)return;
  codeProgress.textContent=n+" / 10";
  progressTimer=setTimeout(()=>codeProgress.hidden=true,1600);
}
function beginGesture(e,id){
  gesture=null;
  if(page||rec||modal.open||e.target.closest("button"))return;
  gesture={x:e.clientX,y:e.clientY,id,dx:0,dy:0};
}
function trackGesture(e,id){
  if(!gesture||gesture.id!==id)return;
  const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;
  if(Math.max(Math.abs(dx),Math.abs(dy))>Math.max(Math.abs(gesture.dx),Math.abs(gesture.dy))){
    gesture.dx=dx;gesture.dy=dy;
  }
}
function finishGesture(e,id){
  if(!gesture||gesture.id!==id||rec)return;
  trackGesture(e,id);
  const {dx,dy,x}=gesture;
  gesture=null;
  const horizontal=Math.abs(dx)>=36 && Math.abs(dx)>1.5*Math.abs(dy);
  if(crystal){
    if(horizontal)cycle(dx<0?1:-1);
    return;
  }
  const now=performance.now();
  if(now-lastGesture>12000)sequence="";
  lastGesture=now;
  const tap=Math.max(Math.abs(dx),Math.abs(dy))<(sequence.length>=8?22:16);
  if(tap&&sequence.length<8)return;
  const rect=viewfinder.getBoundingClientRect();
  const key=tap?(x<rect.left+rect.width/2?"B":"A"):
    Math.abs(dx)>Math.abs(dy)?(dx<0?"L":"R"):(dy<0?"U":"D");
  sequence+=key;
  while(!combination.startsWith(sequence))sequence=sequence.slice(1);
  if(horizontal && !sequence)cycle(dx<0?1:-1);
  if(sequence===combination){
    crystal=true;sequence="";
    sync();
    notice(shellNames[state.shell]+" unlocked");
  }
  showProgress(sequence.length);
}
viewfinder.addEventListener("touchmove",e=>{
  const p=e.touches[0];
  if(p&&gesture?.id==="touch"+p.identifier){
    if(e.cancelable)e.preventDefault();
    trackGesture(p,gesture.id);
  }
},{passive:false});
viewfinder.addEventListener("pointermove",e=>trackGesture(e,e.pointerId));
viewfinder.addEventListener("touchstart",e=>{
  if(e.touches.length!==1){gesture=null;return;}
  const p=e.touches[0];
  beginGesture(p,"touch"+p.identifier);
},{passive:true});
viewfinder.addEventListener("touchend",e=>{
  const p=e.changedTouches[0];
  if(!p||gesture?.id!=="touch"+p.identifier)return;
  if(e.cancelable)e.preventDefault();
  finishGesture(p,gesture.id);
},{passive:false});
viewfinder.addEventListener("touchcancel",()=>gesture=null);
viewfinder.addEventListener("pointerdown",e=>{
  if(e.pointerType==="touch"||!e.isPrimary)return;
  beginGesture(e,e.pointerId);
  if(gesture)viewfinder.setPointerCapture(e.pointerId);
});
viewfinder.addEventListener("pointercancel",e=>{if(gesture?.id===e.pointerId)gesture=null});
viewfinder.addEventListener("pointerup",e=>finishGesture(e,e.pointerId));
const horizon = $("#horizon"), crosshair = $("#crosshair");
let quietSince=0, staleMotion;
function resetCue(){
  quietSince=0;
  crosshair.classList.remove("steady");
}
function trackStability(event){
  const {alpha,beta,gamma}=event.rotationRate||{};
  if(![alpha,beta,gamma].every(Number.isFinite))return;
  clearTimeout(staleMotion);
  staleMotion=setTimeout(resetCue,350);
  if(Math.hypot(alpha,beta,gamma)>8.3)return resetCue();
  quietSince ||= performance.now();
  crosshair.classList.toggle("steady",performance.now()-quietSince>=120);
}
let needsMotion = !!window.DeviceMotionEvent?.requestPermission;
async function enableLevel(){
  if(!needsMotion)return;
  needsMotion=false;
  try{
    if(await DeviceMotionEvent.requestPermission()!=="granted")throw Error();
    watchLevel();
  }catch{notice("Motion access is needed for the level.")}
}
// A returning Home Screen session may already have a running camera.
viewfinder.addEventListener("click",()=>{if(stream)enableLevel()});
let lastTilt=-Infinity;
function readTilt(event) {
  const now=performance.now();
  if(now-lastTilt<32)return;
  lastTilt=now;
  trackStability(event);
  const {x,y} = event.accelerationIncludingGravity || {};
  if (!Number.isFinite(x) || !Number.isFinite(y)) return;
  needsMotion=false;
  horizon.hidden = Math.hypot(x,y)<3;
  const tilt = (Math.atan2(-x,y)*180/Math.PI + 225)%90 - 45;
  horizon.style.setProperty("--tilt",(Math.abs(tilt)<=1?0:Math.round(tilt*2)/2)+"deg");
  horizon.classList.toggle("flat",Math.abs(tilt)<=1);
}
function watchLevel() {
  resetCue();
  window.removeEventListener("devicemotion",readTilt);
  horizon.hidden = true;
  if(document.hidden)return;
  window.addEventListener("devicemotion",readTilt);
}
document.addEventListener("visibilitychange",watchLevel);
function saveOptions() {
  localStorage.retro = JSON.stringify(state);
  dirty=true;
}
// Safari does not report physical focal length. Model its main camera as
// 26 mm equivalent. Only crop the part not covered by reported track zoom.
function syncLens(){
  const id=current(),values=focalProfiles[id],button=$("#zoom");
  if(zoomModel!==id){zoomModel=id;z=0;}
  const focal=values[z];
  requestedScale=Math.max(1,focal/26*(id===57&&panoOn?69.5/65:1));
  button.disabled=values.length===1;
  button.style.visibility=button.disabled?"hidden":"visible";
  button.textContent=isVideo(id)?Math.round(focal/values[0])+"×":focal+"mm";
  button.setAttribute("aria-label","Zoom "+button.textContent+". Tap to cycle");
  updateTrackZoom();
}
function updateTrackZoom(){
  const track=stream?.getVideoTracks()[0];
  const actual=track?.getSettings?.().zoom;
  zoom=requestedScale;
  if(!track||!(actual>0))return;
  zoom=Math.max(1,requestedScale/actual);
  const limits=track.getCapabilities?.().zoom;
  if(!limits||trackJob===track||typeof track.applyConstraints!=="function")return;
  const step=limits.step||.01;
  const target=Math.min(limits.max,Math.max(limits.min,limits.min+Math.floor((requestedScale-limits.min)/step+1e-6)*step));
  if(Math.abs(actual-target)<.001)return;
  const request=requestedScale;
  const setting={zoom:target};
  if($("#flash").classList.contains("on"))setting.torch=true;
  trackJob=track;
  track.applyConstraints({advanced:[setting]}).catch(()=>{}).finally(()=>{
    if(trackJob===track)trackJob=null;
    if(stream?.getVideoTracks()[0]!==track)return;
    if(request!==requestedScale)updateTrackZoom();
    else zoom=Math.max(1,requestedScale/(track.getSettings().zoom||1));
    layoutFinder();dirty=true;
  });
}
function layoutFinder() {
  const finder = $("#finder"),
    w = $("section").clientWidth - (crystal ? 24 : 0),
    h = $("section").clientHeight - (crystal ? 54 : 0);
  const a = rec ? canvas.width/canvas.height : photoRatio();
  finder.style.width = Math.min(w, h * a) + "px";
  finder.style.height = Math.min(h, w / a) + "px";
  const overlay = $("#guides");
  overlay.style.width = finder.style.width;
  overlay.style.height = finder.style.height;
  overlay.classList.toggle("video",!!state.mode);
  // Keep the rotating arm inside the nearest bracket tip at every angle.
  const bx=Math.min(48,.13*Math.min(w,h*a)), by=Math.min(34,.13*Math.min(h,w/a));
  const clearance=Math.min(Math.hypot(bx-Math.min(.36*bx,8),by),
                           Math.hypot(bx,by-Math.min(.44*by,8)))-3;
  overlay.style.setProperty("--level-span",2*Math.max(19,clearance)+"px");
  // Native streaming: no per-frame photo canvas, WebGL upload or readback.
  const live=!!stream&&!state.mode;
  finder.classList.toggle("live",live);
  if(live){
    const id=current(),look=looks[id],em=emulsions[state.frameStock[id]??0];
    // Fit the native CSS preview to the same neutral levels as the print.
    // Only runs on layout or setting changes. No per-frame video readback.
    const lift=.4*Math.max(0,Math.min(...look.slice(7,10)));
    const gain=look.slice(4,7).map(v=>(v+lift/155)*exposureGain());
    const bias=look.slice(7,10).map(v=>v<0?v*.78:v-lift);
    const avg=a=>.213*a[0]+.715*a[1]+.072*a[2];
    const stock=tuning.stock[id]??(category(id)===4?[0]:stocks[originalID(id)]||[.33]);
    const density=stock[0]+em[3],sat=look[10]*em[4];
    function neutral(x){
      const y=x*(1+.38*(1-x)**3)*avg(gain)+avg(bias)/255;
      return y+density*y*(1-y)*(y-.44);
    }
    const mid=neutral(.5),alpha=sat===0?0:.09;
    const rgb=gain.map((v,k)=>Math.round(Math.max(0,Math.min(255,mid*255+
      ((v-avg(gain))*133+bias[k]-avg(bias)+colorTrim[id][k]+em[k])/.09))));
    const tint=alpha*avg(rgb)/255;
    const slope=Math.max(.12,Math.min(4,(neutral(.72)-neutral(.28))/.44));
    const brightness=Math.max(.12,2*(mid-tint)/(1-alpha));
    const contrast=slope/((1-alpha)*brightness);
    finder.style.setProperty("--tint",alpha?"rgba("+rgb.join(",")+","+alpha+")":"transparent");
    finder.style.setProperty("--falloff",Math.min(.95,look[12]*4));
    cam.style.filter="contrast("+contrast+") brightness("+brightness+") saturate("+sat+")";
  }else cam.style.filter="";
  cam.style.transform = "scale(" + (front ? -zoom : zoom) + "," + zoom + ")";
}
function featureStrip(button,i){
  button.querySelector(".features")?.remove();
  const strip=document.createElement("span"),names=[];
  strip.className="features";
  strip.setAttribute("aria-hidden","true");
  function icon(name,source){
    const svg=source.cloneNode(true);
    svg.removeAttribute("id");svg.removeAttribute("style");
    strip.append(svg);names.push(name);
  }
  function text(name,mark){
    const tag=document.createElement("strong");tag.textContent=mark;
    strip.append(tag);names.push(name);
  }
  const clock=shootingKey.querySelector("svg");
  if(dateBacks[i]||i===62||i===63)icon("Date stamp",$("#set-date svg"));
  if(delays[i]){
    const timer=clock.cloneNode(true);
    timer.lastElementChild.remove();
    timer.setAttribute("viewBox","0 0 20 22");
    for(const node of timer.children)node.removeAttribute("style");
    icon("Self-timer",timer);
  }
  if(stepsPerEV[i]){
    const ev=clock.cloneNode(false);
    ev.setAttribute("viewBox","17 0 21 22");
    const mark=clock.lastElementChild.cloneNode(true);
    mark.removeAttribute("id");mark.removeAttribute("style");
    ev.append(mark);icon("Exposure",ev);
  }
  if(focalProfiles[i].length>1){
    const zoom=clock.cloneNode(false);
    zoom.setAttribute("viewBox","0 0 24 24");
    zoom.innerHTML='<path d="M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l7 7M7 10h6M10 7v6"/>';
    icon("Zoom",zoom);
  }
  if(i===62)text("Simulated NightShot","IR");
  if([2,9,20,59,60].includes(i))text("Spot metering","SPOT");
  if(i===19||i===57||i===32)text(i!==32?"Panorama":"Fixed panorama","PANO");
  if(isHalf(i)&&button.id!=="label")text("Half frame","½");
  if(names.length){
    strip.title=names.join(" · ");
    button.append(strip);
  }
  return names.join(", ");
}
function fillPlate(button,i,list){
  const [name,model]=looks[i];
  const make=model.split(" ")[0];
  const logo=brandMarks[make==="Fuji"?"fujifilm":make.toLowerCase()];
  const badge=button.querySelector("small");
  if(logo){
    const img=new Image();
    img.alt=make;
    img.src=logo;
    badge.replaceChildren(img);
  }else badge.textContent=make;
  button.querySelector("b").textContent = name;
  const frame=isHalf(i)&&button.id==="label";
  button.dataset.mark=crystal?"":frame?"FRAME "+(heldFrames.has(i)?2:1):finishes[i][5];
  button.dataset.model=model;
  button.dataset.group=STYLES[groupOf(i)];
  const counter=button.querySelector("em");
  const features=featureStrip(button,i);
  counter.classList.toggle("next",button.id==="label");
  counter.textContent=[list.indexOf(i)+1,list.length].map(n=>String(n).padStart(2,"0")).join(" / ");
  button.setAttribute("aria-label",[model,counter.textContent,features,button.id==="label"?"Choose camera or swipe to cycle":""].filter(Boolean).join(", "));
}
function sync() {
  syncFlash();
  shootingOptions();
  updateHalfPreview();
  photoOptions();
  watchLevel();
  bodyFinish();
  syncLens();
  layoutFinder();
  renderChoices();
  let i = current(),
    m = state.mode,
    [name, model] = looks[i];
  const list=presets();
  fillPlate($("#label"),i,list);

  $("section").dataset.camera=model;
  $("#photo").className = m ? "" : "on";
  $("#video").className = m ? "on" : "";
  $("#mic").hidden = !m;
  $("#mic").textContent = mic ? "Mic on" : "Mic off";
  $("#shoot").className = m ? "movie" + (rec ? " busy" : "") : "";
  $("#shoot").ariaLabel = m
    ? rec
      ? "Stop recording"
      : "Record video"
    : "Take photo";
  dirty = true;
  localStorage.retro = JSON.stringify(state);
}
sync();
const gl = canvas.getContext("webgl", {
  alpha: false,
  preserveDrawingBuffer: true,
  antialias: false,
});
function program(fragment) {
  let p = gl.createProgram();
  for (let [kind, src] of [
    [
      gl.VERTEX_SHADER,
      "attribute vec2 pos; varying highp vec2 uv; void main(){uv=pos*.5+.5;gl_Position=vec4(pos,0.,1.);}",
    ],
    [gl.FRAGMENT_SHADER, fragment],
  ]) {
    let s = gl.createShader(kind);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS))
      throw Error(gl.getShaderInfoLog(s));
    gl.attachShader(p, s);
  }
  gl.bindAttribLocation(p, 0, "pos");
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS))
    throw Error(gl.getProgramInfoLog(p));
  return p;
}
if (!gl) {
  $("#hint").textContent = "WebGL is required. Enable it and reload.";
  throw Error("WebGL unavailable");
}
const programs = [program(film), program(tape)];
const locations=new WeakMap();

gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
gl.bufferData(
  gl.ARRAY_BUFFER,
  new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
  gl.STATIC_DRAW,
);
gl.enableVertexAttribArray(0);
gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
const tex = gl.TEXTURE_2D;
gl.bindTexture(tex, gl.createTexture());
gl.texParameteri(tex, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
for (let key of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
  gl.texParameteri(tex, key, gl.CLAMP_TO_EDGE);
gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
const meter = document
  .createElement("canvas")
  .getContext("2d", { willReadFrequently: true });
meter.canvas.width=40;
meter.canvas.height=30;
// Android Meter.Sampler and Meter.observe, using a single capture without ISO or face data.
function readStillMeter(data){
  let total=0,central=0,hot=0,spot=0;
  for(let j=0;j<1200;j++){
    const k=4*j,col=j%40,row=Math.floor(j/40);
    const r=data[k],g=data[k+1],b=data[k+2],y=(r+2*g+b)>>2;
    total+=y;
    if(col>=18&&col<22&&row>=13&&row<17)spot+=y;
    if(col>=10&&col<30&&row>=7&&row<23)central+=y;
    if(y>=239||Math.max(r,g,b)>=251)hot++;
  }
  const mean=Math.floor(total/1200),center=central/320;
  const level=.70*mean+.30*center,subject=.65*center+.35*mean;
  const clipped=hot/1200;
  let ev=0;
  if(clipped>.012)ev=-Math.min(1,(clipped-.012)*9)*.67*(subject<76?.65:1);
  else if(subject>174)ev=-.33;
  else if(subject<90&&clipped<.005&&mean<144)
    ev=Math.min(level<69?.33:.45,(90-subject)*.016);
  else if(level<69&&subject<103&&clipped<.007)ev=.23;
  return {level,ev,spotEV:Math.max(-1.5,Math.min(1.5,2.2*Math.log2(118/Math.max(1,spot/16))))};
}
const stocks = {
  41:[.39,.052,1.88,.004],42:[.34,.037,2.01,-.001],43:[.38,.063,1.94,.003],
  37:[.32,.038,2.31,.002],38:[.41,.034,2.47,-.002],
  39:[.34,.06,2.19,0],40:[.46,.078,1.68,.008],
  32: [0.39, 0.064, 2.37, 0.002],
  33: [0.51, 0.105, 1.94, 0.025],
  34: [0.62, 0.092, 1.64, -0.006],
  35: [0.46, 0.038, 2.24, 0.001],
  36: [0.25, 0.053, 1.78, 0.018],

  0: [0.42, 0.068, 1.85, 0.012],
  1: [0.51, 0.052, 2.12, 0.023],
  3: [0.31, 0.079, 1.96, 0],
  8: [0.18, 0.025, 2.24, 0],
  6: [0.38, 0.023, 2.68, 0.006],
  14: [0.43, 0.045, 2.22, 0],
  20: [0.39, 0.048, 2.18, -0.005],
};
stocks[17] = stocks[3];
const copy = document
  .createElement("canvas")
  .getContext("2d", { alpha: false });
function draw(now = performance.now(), full = false) {
  if (stream && !state.mode && !full) return false;
  const src = stream ? cam : sample,
    W = stream ? cam.videoWidth : sample.naturalWidth,
    H = stream ? cam.videoHeight : sample.naturalHeight;
  if (!W || !H || (stream && cam.readyState < 2)) return false;
  const m = state.mode,
    i = current(),
    [, , , pitch, ...r] = looks[i],
    p = programs[m];
  const a = rec
      ? canvas.width / canvas.height
      : photoRatio(),
    ratio = (a * H) / W,
    x = Math.min(1, ratio) / zoom,
    y = Math.min(1, 1 / ratio) / zoom;
  const unit = m ? (a>1?6:8) : (a===1.5?2:a===2/3?3:1);
  const h =
      unit *
      Math.max(
        1,
        Math.floor(
          Math.min(
            H,
            W / a,
            (m ? 1280 : 2560) / Math.max(1, a),
          ) / unit,
        ),
      ),
    w = Math.min(W,Math.round(h * a));
  if (!rec && (canvas.width !== w || canvas.height !== h)) {
    canvas.width = w;
    canvas.height = h;
  }
  if (stream) {
    const scale = Math.min(1, (m ? 1280 : 2560) / Math.max(W, H));
    const cw = Math.round(W * scale),
      ch = Math.round(H * scale);
    if (copy.canvas.width !== cw || copy.canvas.height !== ch) {
      copy.canvas.width = cw;
      copy.canvas.height = ch;
    }
    copy.drawImage(cam, 0, 0, cw, ch);
  }
  gl.viewport(0, 0, canvas.width, canvas.height);
  gl.useProgram(p);
  let uniforms=locations.get(p);
  if(!uniforms){uniforms=Object.create(null);locations.set(p,uniforms)}
  const set = (name, ...v) => {
    if(!(name in uniforms))uniforms[name]=gl.getUniformLocation(p,name);
    gl["uniform" + v.length + "fv"](uniforms[name],v);
  };
  set("fit", front && stream ? -x : x, y);
  if (m) {
    set("size", 640 * Math.min(1, a), 640 * Math.min(1, 1 / a));
    set("format", i===62?(specialOn?10:8):i===63?9:i-24);
    set("wear", pitch);
    set("imprint",tapeDateOn?1:0);
    if(tapeDateOn){
      uniforms.letters??=gl.getUniformLocation(p,"letters[0]");
      gl.uniform3fv(uniforms.letters,stampWords(new Date()));
    }
    set("t", Math.floor(now / 33) % 4096);
  } else {
    let autoEV=0;
    if (now - prev > 400 || !prev || full || dirty) {
      meter.drawImage(
        stream ? copy.canvas : src,
        ((stream ? copy.canvas.width : W) * (1 - x)) / 2,
        ((stream ? copy.canvas.height : H) * (1 - y)) / 2,
        (stream ? copy.canvas.width : W) * x,
        (stream ? copy.canvas.height : H) * y,
        0,
        0,
        40,
        30,
      );
      const {level,ev,spotEV}=readStillMeter(meter.getImageData(0,0,40,30).data);
      if(stream&&full){
        if(specialOn&&i!==19)autoEV=spotEV;
        else if(!pulse&&!$("#flash").classList.contains("on"))autoEV=ev;
      }
      const target=Math.max(0,Math.min(1,(108-level)/90));
      // Filter in elapsed time so changing presets never resets the meter.
      const weight=full||!prev||Math.abs(noise-target)>.65?1:1-Math.exp(-Math.max(0,now-prev)/430);
      noise+=(target-noise)*weight;
      prev = now;
    }
    // Match Android float operands before multiplying. One ULP of pitch
    // can shift an entire grain when its sample lies on a cell boundary.
    const f=Math.fround;
    const lift = f(f(.4) * Math.max(0, Math.min(...r.slice(3, 6))));
    for (let k = 0; k < 3; k++) {
      r[k] = f(r[k]) + f(lift / 155);
      r[k + 3] = r[k + 3] < 0 ? r[k + 3] * f(.78) : r[k + 3] - lift;
    }
    const em=emulsions[state.frameStock?.[i]??0];
    const base=tuning.stock[i]??(category(i)===4 ? [0,0,pitch<540?1:2.4,0] : stocks[originalID(i)]||[.33,.042,2.36,0]);
    set("stock",f(base[0])+f(em[3]),base[1],f(base[2])*f(em[6]),base[3]);
    r[6]=f(r[6])*f(em[4]);
    const phase=state.framePhase?.[i]??0;
    set("densityCurve",...em.slice(7,11));
    set("paper",em[13],em[14],em[15],em[16]);
    set("colorResponse",em[11],em[12]);
    set("grainFrame",phase&255,phase>>8,em[5]);
    set("printTrim",...colorTrim[i].map((value,k)=>f(value)+f(em[k])));
    set("lens",...optics[i]);
    set("flashFalloff",stream && category(i)!==4 && (pulse||$("#flash").classList.contains("on")) ? 1 : 0);
    set("viewPixels",...(full||!stream?[0,0]:[w,h]));
    const printGain=exposureGain()*2**(autoEV/2.2);
    set("gain", ...r.slice(0, 3).map(x=>x*printGain));
    set("bias", ...r.slice(3, 6));
    set("style", ...r.slice(6));
    set(
      "grainSize",
      Math.round(pitch * Math.max(1, a)),
      Math.round(pitch * Math.max(1, 1 / a)),
    );
    set("digital", +(pitch < 540));

    set("sensorNoise", noise);
    set("grainNoise", noise);
  }
  gl.texImage2D(
    tex,
    0,
    gl.RGBA,
    gl.RGBA,
    gl.UNSIGNED_BYTE,
    stream ? copy.canvas : src,
  );
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  dirty = false;
  return true;
}
let last = 0,
  lastFrame = 0,
  lastMedia = -1,
  lastRestart = -Infinity;
function monitor() {
  lastFrame = performance.now();
  lastMedia = -1;
}
function recover() {
  if (!stream || document.hidden || opening) return;
  const now = performance.now();
  if (rec || now - lastRestart < 12000) {
    pause("Camera interrupted. Tap to resume.");
    return;
  }
  lastRestart = now;
  pause("Camera interrupted. Tap to resume.");
  resumeGranted();
}
setInterval(() => {
  if (!stream || document.hidden || opening) return;
  // Poll liveness twice a second, independently of the rendering loop.
  const decoded = cam.getVideoPlaybackQuality?.().totalVideoFrames;
  const media = decoded > 0 ? decoded : cam.currentTime;
  if (cam.readyState >= 2 && media !== lastMedia) {
    lastMedia = media;
    lastFrame = performance.now();
  }
  const track = stream.getVideoTracks()[0];
  if (
    track.readyState === "ended" ||
    (!modal.open && !picker.open && !shootingPanel.open && performance.now()-lastFrame >
      (track.muted || cam.readyState < 2 || cam.paused ? 3500 : 5500))
  )
    return recover();
  if (cam.paused && !track.muted) cam.play().catch(() => {});
}, 500);
function frame(t) {
  requestAnimationFrame(frame);
  if (document.hidden) return;
  if (stream && !state.mode) return;
  if (modal.open || picker.open || shootingPanel.open || (stream && opening && !rec)) return;
  if (!dirty && (!state.mode || t-last<30)) return;
  last=t;
  try { draw(t); } catch { if (stream) recover(); }
}
sample.src = "coast.jpg";
new ResizeObserver(() => {
  dirty = true;
  layoutFinder();
}).observe($("section"));
requestAnimationFrame(frame);
const stopTracks = (s) => s?.getTracks().forEach((t) => t.stop());
function pause(msg) {
  cancelCount();
  if (rec?.state === "recording") rec.stop();
  stopTracks(stream);
  stream = null;
  zoom=requestedScale;
  layoutFinder();
  cam.srcObject = null;
  $("#gate").hidden = false;
  $("#flash").hidden = true;
  $("#flash").className="";
  $("#flash").setAttribute("aria-pressed","false");
  $("#hint").textContent = msg;
  dirty = true;
}
async function start() {
  if (opening || rec) return;
  opening = true;
  pause("Starting camera…");
  try {
    if (!navigator.mediaDevices?.getUserMedia) throw Error();
    const s = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: { ideal: front ? "user" : "environment" },
        width: { ideal: 1920 },
        height: { ideal: 1440 },
        frameRate: { ideal: 30, max: 30 },
      },
    });
    if (document.hidden) {
      stopTracks(s);
      return;
    }
    prev=0;
    stream = s;
    cam.muted = true;
    cam.playsInline = true;
    cam.srcObject = s;
    let timeout;
    try {
      await Promise.race([
        cam.play(),
        new Promise((_, reject) => {
          timeout = setTimeout(() => reject(Error("Playback timeout")), 5000);
        }),
      ]);
    } finally {
      clearTimeout(timeout);
    }
    if (stream !== s) return;
    monitor(s);
    localStorage.cameraOpened = "yes";
    let track = s.getVideoTracks()[0],
      side = track.getSettings().facingMode;
    if (side && front !== (side === "user"))
      notice("Requested camera unavailable");
    if (side) front = side === "user";
    track.onended = () => {
      if (stream === s) recover();
    };
    track.onunmute = () => {
      if (stream === s) cam.play().catch(() => {});
    };
    $("#flash").className = "";
    syncFlash();
    syncLens();
    layoutFinder();
    $("#gate").hidden = true;
    dirty = true;
  } catch (e) {
    pause(
      e.name === "NotAllowedError"
        ? "Allow Camera in Safari website settings, then retry."
        : "Camera unavailable. Close other camera apps and retry over HTTPS.",
    );
  } finally {
    opening = false;
  }
}
$("#start").onclick = () => {
  enableLevel();
  start();
};
// Never trigger a permission prompt on load or automatic recovery.
async function resumeGranted() {
  if (
    stream ||
    opening ||
    rec ||
    document.hidden ||
    gl.isContextLost() ||
    localStorage.cameraOpened !== "yes"
  )
    return;
  let permission;
  try {
    permission = await navigator.permissions.query({ name: "camera" });
  } catch {
    return;
  }
  if (
    permission.state === "granted" &&
    !stream &&
    !document.hidden &&
    !modal.open
  )
    start();
}
let releaseTimer;
document.onvisibilitychange = () => {
  if(document.hidden)cancelCount();
  clearTimeout(releaseTimer);
  if (document.hidden) {
    if (rec?.state === "recording") rec.stop();
    if (!stream) return;
    const s = stream;
    s.getVideoTracks().forEach((track) => (track.enabled = false));
    releaseTimer = setTimeout(() => {
      if (document.hidden && stream === s) pause("Tap to resume camera");
    }, 60000);
  } else if (stream) {
    stream.getVideoTracks().forEach((track) => (track.enabled = true));
    lastFrame = performance.now();
    cam.play().catch(() => {});
    dirty = true;
  } else resumeGranted();
};
window.onpagehide = () => {
  clearTimeout(releaseTimer);
  pause("Tap to resume camera");
};
window.onpageshow = resumeGranted;
$("#flash").onclick = async (e) => {
  let b = e.currentTarget;
  if(opening||rec)return;
  const modes=lampModes(current());
  if(modes){
    bodyFlash=modes[(modes.indexOf(bodyFlash)+1)%modes.length];
    syncFlash();return;
  }
  try {
    await stream
      .getVideoTracks()[0]
      .applyConstraints({ advanced: [{ torch: !b.className }] });
    b.className = b.className ? "" : "on";
    b.setAttribute("aria-pressed",!!b.className);
    dirty=true;
  } catch {
    notice("Torch unavailable");
  }
};
$("#flip").onclick = () => {
  if(page)return lcdKey("left");
  if (rec || opening) return;
  front = !front;
  start();
};
$("#zoom").onclick=()=>{
  const count=focalProfiles[current()].length;
  if(count<2||opening)return;
  z=(z+1)%count;
  syncLens();layoutFinder();dirty=true;
};
$("#mic").onclick = () => {
  if (!rec && !opening) {
    mic = !mic;
    sync();
  }
};
const format = () =>
  window.MediaRecorder &&
  canvas.captureStream &&
  ["video/mp4", "video/webm;codecs=vp8,opus", "video/webm"].find((t) =>
    MediaRecorder.isTypeSupported(t),
  );
for (let m of [0, 1])
  $(m ? "#video" : "#photo").onclick = () => {
    if (rec || opening) return;
    state.mode = m;
    sync();
    if (m && !format()) notice("Video recording unsupported in this browser");
  };
const label = $("#label");
function openCameras(){
  cancelCount();
  if(rec||opening||picker.open||modal.open)return;
  if(crystal)return openLCD("Camera");
  picker.showModal();
  showModels(groupOf(current()));
}
function showModels(group,changed=null){
  const ids=presets(group),list=$("#camera-list");
  for(const tab of $("#groups").children){
    const selected=Number(tab.dataset.group)===group;
    tab.classList.toggle("on",selected);
    tab.setAttribute("aria-pressed",String(selected));
  }
  list.setAttribute("aria-label",STYLES[group]);
  list.replaceChildren();
  for(const id of [...ids].sort(favoriteFirst)){
    const holder=document.createElement("div"),button=document.createElement("button");
    holder.className="housing"+(id===current()?" active":"");
    decorateHousing(holder,id);
    button.className="plate";
    button.innerHTML="<small></small><b></b><em></em>";
    fillPlate(button,id,ids);
    button.setAttribute("aria-pressed",String(id===current()));
    button.onclick=()=>{
      if(rec||opening||!ids.includes(id))return;
      picker.close();state.ids[state.mode]=id;sync();
    };
    const star=document.createElement("button");
    star.className="favorite";
    star.dataset.id=id;
    star.setAttribute("aria-label","Favorite "+looks[id][1]);
    star.setAttribute("aria-pressed",String(starred(id)));
    star.textContent=starred(id)?"★":"☆";
    star.onclick=()=>{toggleStar(id);showModels(group,id)};
    holder.append(button,star);list.append(holder);
  }
  list.scrollTop=0;
  if(changed!==null){
    const star=list.querySelector('.favorite[data-id="'+changed+'"]');
    star.focus({preventScroll:true});
    star.scrollIntoView({block:"nearest"});
    return;
  }
  const active=list.querySelector(".active");
  if(active){
    if(!$("#groups").contains(document.activeElement))active.firstChild.focus({preventScroll:true});
    list.scrollTop=active.offsetTop-list.offsetTop+(active.offsetHeight-list.clientHeight)/2;
  }
}
$("#picker-close").onclick=()=>picker.close();
picker.onclick=e=>{
  if(e.target!==picker)return;
  const r=picker.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)picker.close();
};
picker.onclose=()=>{if(!picker.open){$("#camera-list").replaceChildren();renderChoices()}};
let down,ignoreClick=false;
label.onpointerdown = (e) => {
  if (!e.isPrimary || e.button !== 0) return;
  ignoreClick=false;
  down = {pointerId:e.pointerId,clientX:e.clientX,clientY:e.clientY,tap:true};
  label.setPointerCapture(e.pointerId);
};
label.onpointermove = (e) => {
  if(down?.pointerId===e.pointerId && Math.hypot(e.clientX-down.clientX,e.clientY-down.clientY)>10)down.tap=false;
};
label.onpointercancel = () => (down = null);
label.onpointerup = (e) => {
  if (down?.pointerId !== e.pointerId) return;
  const dx = e.clientX - down.clientX,
    dy = e.clientY - down.clientY;
  const tap=down.tap && Math.hypot(dx,dy)<=10;
  down = null;
  ignoreClick=!tap;
  if (!page && !tap && Math.abs(dx) >= 24 && Math.abs(dx)>1.5*Math.abs(dy)) cycle(dx<0?1:-1);
};
label.onclick = (e) => {
  if(!ignoreClick || !e.detail)openCameras();
  ignoreClick=false;
};
function cycle(d) {
  if (rec) return;
  let m = state.mode,
    list = presets();
  state.ids[m] =
    list[(list.indexOf(current()) + d + list.length) % list.length];
  sync();
}
let urls = [];
function url(blob) {
  let u = URL.createObjectURL(blob);
  urls.push(u);
  return u;
}
function show(title, html, exit = () => modal.close()) {
  urls.splice(0).forEach((u) => URL.revokeObjectURL(u));

  modal.innerHTML =
    '<div class="bar"><h2>' +
    title +
    '</h2><button id="close">Close</button></div>' +
    html;
  $("#close").onclick = exit;
  modal.oncancel = (e) => {
    e.preventDefault();
    exit();
  };
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}
modal.onclose = () => {
  urls.splice(0).forEach((u) => URL.revokeObjectURL(u));
  modal.replaceChildren();
  dirty = true;
};
// Join only developed images. Fit mixed orientations without trimming either one.
async function halfPrint(first,second){
  const images=[],strip=document.createElement("canvas");
  try{
    for(const blob of [first,second]){
      const im=new Image();images.push(im);
      im.src=URL.createObjectURL(blob);
      await im.decode();
    }
    const across=images[0].naturalWidth<images[0].naturalHeight;
    const size=Math.min(1536,...images.map(im=>Math.max(im.naturalWidth,im.naturalHeight)));
    const side=Math.round(size*.75),gap=Math.max(2,Math.round(size/256));
    const w=across?side:size,h=across?size:side;
    strip.width=across?w*2+gap:w;strip.height=across?h:h*2+gap;
    const ctx=strip.getContext("2d",{alpha:false});
    ctx.fillStyle="#141210";ctx.fillRect(0,0,strip.width,strip.height);
    images.forEach((im,k)=>{
      const scale=Math.min(w/im.naturalWidth,h/im.naturalHeight);
      const iw=im.naturalWidth*scale,ih=im.naturalHeight*scale;
      ctx.drawImage(im,(across?k*(w+gap):0)+(w-iw)/2,(across?0:k*(h+gap))+(h-ih)/2,iw,ih);
    });
    const jpeg=await new Promise(resolve=>strip.toBlob(resolve,"image/jpeg",.97));
    if(!jpeg)throw Error("Pair encoding failed");
    return jpeg;
  }finally{
    strip.width=strip.height=1;
    images.forEach(im=>URL.revokeObjectURL(im.src));
  }
}
function review(s) {
  const { blob, preset, id } = s,
    v = isVideo(preset),
    ext = v ? (blob.type.includes("mp4") ? "mp4" : "webm") : "jpg";
  const file = new File([blob], "RetroJelly-" + id + "." + ext, {
    type: blob.type.split(";")[0],
  });
  function remove() {
    if (confirm("Discard this unsaved " + (v ? "video" : "photo") + "?")) {
      modal.close();
    }
  }
  show(
    looks[preset][0]+(s.paired?" · Pair":""),
    (v
      ? '<video playsinline controls class="print"></video>'
      : '<img class="print reveal">') +
      '<div class="bar"><button id="del">Discard</button><button class="primary" id="save">Save to Photos</button></div><small id="saveHint"></small>',
    remove,
  );
  let u = url(blob);
  $(".print").src = u;
  $("#del").onclick = remove;
  const save = $("#save"),
    hint = $("#saveHint");
  const payload = { files: [file] };
  function fallback() {
    save.textContent = v ? "Open video" : "Open photo";
    hint.textContent = v
      ? "Open the video in Safari and use Share → Save Video if available."
      : "Touch and hold the photo and choose Save to Photos.";
    save.onclick = () => window.open(u, "_blank", "noopener");
  }
  if (navigator.share && (!navigator.canShare || navigator.canShare(payload))) {
    hint.textContent =
      "In the share sheet, choose " + (v ? "Save Video." : "Save Image.");
    save.onclick = async () => {
      try {
        await navigator.share(payload);
        if (save.isConnected) {
          $("#close").textContent = "Done";
          $("#close").onclick = () => modal.close();
        }
      } catch (error) {
        if (error.name !== "AbortError") fallback();
      }
    };
  } else fallback();
}
$("#shoot").onclick = () => takeShot(false);
async function takeShot(timed) {
  if(countJob!==null)return cancelCount();
  if(page)return lcdKey("right");
  if (opening) return;
  if (rec) {
    if (rec.state === "recording") rec.stop();
    return;
  }
  if (!stream) return start();
  if (cam.paused || cam.readyState < 2) {
    recover();
    return notice("Reconnecting camera…");
  }
  if(!state.mode&&seconds&&!timed)return startCount();
  if (!(await expose())) return notice("Camera starting…");
  const preset = current(),
    id = Date.now();
  if (!state.mode) {
    opening = true;
    const finder=$("#guides");
    finder.classList.add("expose");
    setTimeout(()=>finder.classList.remove("expose"),180);
    try{
      feedback(preset);
      const output=state.date&&dateBacks[preset]?datePrint(canvas,preset,new Date(id)):canvas;
      output.toBlob(
      async (blob) => {
        opening = false;
        if (blob) {
          // The review now owns the JPEG. Release the large staging canvas.
          copy.canvas.width=1;
          copy.canvas.height=1;
          advanceFrame(preset);
          let paired=false;
          if(isHalf(preset)&&!heldFrames.has(preset)){
            heldFrames.set(preset,blob);
            sync();
            notice("Frame 1 held · Take frame 2");
            return;
          }
          if(heldFrames.has(preset)){
            opening=true;
            try{
              blob=await halfPrint(heldFrames.get(preset),blob);
              heldFrames.delete(preset);paired=true;sync();
            }catch{notice("Pair failed. Save this shot separately. Frame 1 is still held.")}
            finally{opening=false}
          }
          review({ id, preset, blob, paired });
        }
        else notice("Photo capture failed");
      },
      "image/jpeg",
      0.97,
    );
    }catch{opening=false;notice("Could not finish photo. Please retry.")}
    return;
  }
  let mimeType = format(),
    audio,
    out;
  if (!mimeType) return notice("Video recording unavailable in this browser");
  opening = true;
  try {
    if (mic) audio = await navigator.mediaDevices.getUserMedia({ audio: true });
    if (!stream || document.hidden) throw Error();
    out = canvas.captureStream(30);
    if (audio) out.addTrack(audio.getAudioTracks()[0]);
    let chunks = [],
      r = new MediaRecorder(out, { mimeType, videoBitsPerSecond: 6000000 });
    r.ondataavailable = (e) => {
      if (e.data.size) chunks.push(e.data);
    };
    r.onerror = () => notice("Recording interrupted");
    r.onstop = () => {
      stopTracks(out);
      rec = null;
      sync();
      if (chunks.length)
        review({
          id,
          preset,
          blob: new Blob(chunks, { type: r.mimeType || mimeType }),
        });
      else notice("No video captured. Try a longer clip.");
    };
    r.start();
    rec = r;
    sync();
  } catch (e) {
    stopTracks(audio);
    stopTracks(out);
    notice(
      mic
        ? "Recording unavailable. Try Mic off."
        : "Recording unavailable on this device",
    );
  } finally {
    opening = false;
  }
};
canvas.addEventListener("webglcontextlost", (e) => {
  e.preventDefault();
  pause("Graphics interrupted. Tap to reload.");
  $("#start").onclick = () => location.reload();
});
if ("serviceWorker" in navigator)
  navigator.serviceWorker
    .register("./sw.js", { updateViaCache: "none" })
    .catch(() => notice("Offline mode unavailable"));

// The iOS browser and an installed web app may use separate storage.
function offerHomeScreen() {
  if (!/iPhone|iPod/i.test(navigator.userAgent) || navigator.standalone ||
      !matchMedia("(display-mode: browser)").matches ||
      localStorage.homeScreenTip === "seen" || window.top !== window) return;
  const dismiss = () => {
    localStorage.homeScreenTip = "seen";
    modal.close();
    resumeGranted();
  };
  show("Add to Home Screen", `
    <div class="install">
      <img src="icon.png" alt="" width="58" height="58">
      <p>Open RetroJelly from your iPhone Home Screen.</p>
      <ol>
        <li>In Safari, tap <strong>Share</strong> <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V2m-5 5 5-5 5 5M7 10H3v12h18V10h-4"/></svg>. If needed, tap <strong>…</strong> first.</li>
        <li>Choose <strong>Add to Home Screen</strong>. Check <strong>More</strong> if it’s missing.</li>
        <li>Turn on <strong>Open as Web App</strong> if shown, then tap <strong>Add</strong>.</li>
      </ol>
      <button class="primary" id="continueCamera">Continue in browser</button>
    </div>`, dismiss);
  $("#continueCamera").onclick = dismiss;
}
offerHomeScreen();
