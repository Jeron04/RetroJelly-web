const dateBacks = {
 "2": [
  "MDY",
  285,
  0.049,
  0.055,
  "ff8738",
  false
 ],
 "5": [
  "MDY",
  300,
  0.053,
  0.054,
  "ffa035",
  false
 ],
 "6": [
  "MDY",
  294,
  0.055,
  0.06,
  "ff8033",
  true
 ],
 "8": [
  "MDY",
  290,
  0.05,
  0.057,
  "e0e0e0",
  true
 ],
 "11": [
  "MDY",
  302,
  0.053,
  0.06,
  "dadada",
  false
 ],
 "13": [
  "MDY",
  135,
  0.125,
  0.06,
  "ff7838",
  true
 ],
 "14": [
  "MDY",
  285,
  0.052,
  0.055,
  "ff943a",
  false
 ],
 "15": [
  "MDY",
  294,
  0.055,
  0.06,
  "ff8033",
  true
 ],
 "18": [
  "MDY",
  276,
  0.055,
  0.06,
  "dedede",
  false
 ],
 "19": [
  "MDY",
  190,
  0.03,
  0.025,
  "ff8339",
  false
 ],
 "20": [
  "MDY",
  285,
  0.049,
  0.055,
  "ff8738",
  false
 ]
};
// Optional still-camera controls. No audio session until the user enables it.
function photoOptions(){
  $("#held-frame").hidden=!heldFrames.has(current());
  if(heldFrames.has(current()))$("#held-frame").textContent="Review frame 1";
  $("#photo-options").hidden=!!state.mode;
  for(const name of ["date","sound","touch"]){
    const key=$("#set-"+name);
    if(name==="date"&&[62,63].includes(current())){
      key.hidden=false;key.setAttribute("aria-pressed",tapeDateOn);continue;
    }
    key.hidden=name==="date" ? !dateBacks[current()]||!!state.mode : name==="touch"&&!navigator.vibrate;
    key.setAttribute("aria-pressed",!!state[name]);
  }
  const id=current(), marks=$("#finder-marks");
  marks.dataset.kind=["simple","focus","print","range","ccd"][category(id)]||"";
  refreshDate();
}
function feedback(id){
  if(state.touch) try{navigator.vibrate?.(13)}catch{}
  if(!state.sound)return;
  const source=originalID(id),n=source>=32?source-8:source;
  if(!window.Audio)return;
  const click=new Audio(window.previewSound?.[n]||"sounds/snap"+n+".wav");
  click.volume=.55;
  click.play().catch(()=>{});
}
let nextDate;
function refreshDate(){
  clearTimeout(nextDate);
  const overlay=$("#stamp");
  const profile=dateBacks[current()];
  overlay.hidden=!state.date || !!state.mode || !profile;
  if(overlay.hidden)return;
  const now=new Date(),[,divisor,right,bottom]=profile;
  const layer=document.createElement("canvas");
  layer.width=224;layer.height=56;
  const ctx=layer.getContext("2d");
  paintDigits(ctx,profile,now,4,16,8);
  overlay.src=layer.toDataURL();
  const unitX=1/divisor/Math.max(1,photoRatio()),unitY=unitX*photoRatio();
  overlay.style.width=56*unitX*100+"%";
  overlay.style.right=(right-4*unitX)*100+"%";
  overlay.style.bottom=(bottom-3*unitY)*100+"%";
  nextDate=setTimeout(refreshDate,60020-Date.now()%60000);
}
function initPhotoOptions(){
  $("#held-frame").onclick=()=>{
    const preset=current();
    if(!heldFrames.has(preset))return;
    picker.close();
    const blob=heldFrames.get(preset);heldFrames.delete(preset);sync();
    review({blob,preset,id:Date.now()});
  };
  window.addEventListener("resize",refreshDate);
  document.addEventListener("visibilitychange",()=>{if(!document.hidden)refreshDate()});
  delete state.marks;
  delete state.crosshair;delete state.grid;delete state.level;
  state.touch??=true;
  for(const name of ["date","sound","touch"]){
    $("#set-"+name).onclick=()=>{
      if(name==="date"&&[62,63].includes(current())){
        tapeDateOn=!tapeDateOn;dirty=true;photoOptions();return;
      }
      if(name==="date"&&(!dateBacks[current()]||state.mode||opening))return;
      state[name]=!state[name];
      saveOptions();photoOptions();
      if(name==="sound" && state.sound)feedback(current());
    };
  }
}
// Draw seven-segment digits after development, never on the camera input.
function datePrint(source,id,when){
  const profile=dateBacks[id];
  if(!profile)return source;
  const [,divisor,right,bottom]=profile,ctx=copy,w=source.width,h=source.height;
  ctx.canvas.width=w;ctx.canvas.height=h;
  ctx.drawImage(source,0,0);
  const scale=Math.min(w,h)/divisor;
  paintDigits(ctx,profile,when,scale,w*(1-right)-48*scale,h*(1-bottom)-9*scale);
  return ctx.canvas;
}
function imprintText([order,,,,,blank],when){
  const two=n=>String(n).padStart(2,blank?" ":"0");
  const fields={Y:"'"+String(when.getFullYear()%100).padStart(2,"0"),M:two(when.getMonth()+1),D:two(when.getDate())};
  return [...order].map(k=>fields[k]).join("");
}
function paintDigits(ctx,profile,when,scale,x,y){
  const label=imprintText(profile,when);
  ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
  ctx.globalCompositeOperation="screen";
  ctx.fillStyle="#"+profile[4];
  ctx.shadowColor=profile[4].startsWith("ff")?"#bb300055":"#92929255";ctx.shadowBlur=1.7*scale;
  ctx.shadowOffsetY=scale*.55;
  let count=0;
  const segments=[[1,0,3,1],[4,1,1,3],[4,5,1,3],[1,8,3,1],[0,5,1,3],[0,1,1,3],[1,4,3,1]];
  for(const digit of label){
    if(digit==="'"){ctx.fillRect(0,0,1,2);ctx.translate(3,0);continue}
    if(digit!==" "){
      const mask=[63,6,91,79,102,109,125,7,127,111][+digit];
      segments.forEach((r,k)=>{if(mask&(1<<k))ctx.fillRect(...r)});
    }
    ctx.translate(++count%2===0?10:6.5,0);
  }
  ctx.restore();
}
