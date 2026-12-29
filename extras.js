// Optional still-camera controls. No audio session until the user enables it.
function photoOptions(){
  $("#photo-options").hidden=!!state.mode;
  for(const name of ["crosshair","date","sound","touch"]){
    const key=$("#set-"+name);
    key.hidden=name==="touch" && !navigator.vibrate;
    key.setAttribute("aria-pressed",!!state[name]);
  }
  $("#crosshair").hidden=!state.crosshair;
  const id=current(), marks=$("#finder-marks");
  marks.dataset.kind=["simple","focus","print","range","ccd"][category(id)]||"";
  marks.style.setProperty("--margin",(4+(id%3)*.65)+"%");
  marks.classList.toggle("dated",!!state.date);
  refreshDate();
}
function feedback(id){
  if(state.touch) try{navigator.vibrate?.(13)}catch{}
  if(!state.sound)return;
  const n=id>=32?id-8:id;
  if(!window.Audio)return;
  const click=new Audio(window.previewSound?.[n]||"sounds/snap"+n+".wav");
  click.volume=.55;
  click.play().catch(()=>{});
}
let nextDate;
function refreshDate(){
  clearTimeout(nextDate);
  const overlay=$("#stamp");
  overlay.hidden=!state.date || !!state.mode;
  if(overlay.hidden)return;
  const now=new Date(),digital=category(current())===4;
  const layer=document.createElement("canvas");
  layer.width=224;layer.height=56;
  const ctx=layer.getContext("2d");
  paintDigits(ctx,digital,now,4,16,8);
  overlay.src=layer.toDataURL();
  overlay.style.width=(224/4/272*100/Math.max(1,photoRatio()))+"%";
  nextDate=setTimeout(refreshDate,60020-Date.now()%60000);
}
function initPhotoOptions(){
  window.addEventListener("resize",refreshDate);
  document.addEventListener("visibilitychange",()=>{if(!document.hidden)refreshDate()});
  delete state.marks;
  state.crosshair??=true;
  state.touch??=true;
  for(const name of ["crosshair","date","sound","touch"]){
    $("#set-"+name).onclick=()=>{
      state[name]=!state[name];
      saveOptions();photoOptions();positionSelector();
      if(name==="crosshair")watchLevel();
      if(name==="sound" && state.sound)feedback(current());
    };
  }
}
// Draw seven-segment digits after development, never on the camera input.
function datePrint(source,id,when){
  const ctx=copy,w=source.width,h=source.height;
  ctx.canvas.width=w;ctx.canvas.height=h;
  ctx.drawImage(source,0,0);
  const scale=Math.min(w,h)/272;
  paintDigits(ctx,category(id)===4,when,scale,w*.955-52*scale,h*.948-9*scale);
  return ctx.canvas;
}
function paintDigits(ctx,digital,when,scale,x,y){
  const two=n=>String(n).padStart(2,"0");
  const yy=two(when.getFullYear()%100),mm=two(when.getMonth()+1),dd=two(when.getDate());
  const label=digital?mm+" "+dd+" "+yy:yy+" "+mm+" "+dd;
  ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
  ctx.fillStyle=digital?"#ffe470":"#ff8136";
  ctx.shadowColor=digital?"#352500":"#dc2800";ctx.shadowBlur=1.7*scale;
  ctx.shadowOffsetY=scale*.55;
  if(!digital)ctx.fillRect(-3,0,1,2);
  const segments=[[1,0,3,1],[4,1,1,3],[4,5,1,3],[1,8,3,1],[0,5,1,3],[0,1,1,3],[1,4,3,1]];
  for(const digit of label){
    if(digit!==" "){
      const mask=[63,6,91,79,102,109,125,7,127,111][+digit];
      segments.forEach((r,k)=>{if(mask&(1<<k))ctx.fillRect(...r)});
    }
    ctx.translate(6.5,0);
  }
  ctx.restore();
}
