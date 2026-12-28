// Optional still-camera controls. No audio session until the user enables it.
function photoOptions(){
  $("#photo-options").hidden=!!state.mode;
  for(const name of ["date","sound","marks","touch"]){
    const key=$("#set-"+name);
    key.hidden=name==="touch" && !navigator.vibrate;
    key.setAttribute("aria-pressed",!!state[name]);
  }
  const id=current();
  const finder=$("#guides");
  finder.dataset.frame=state.marks ? ["simple","focus","print","range","ccd"][category(id)]||"" : "";
  finder.style.setProperty("--inset",(4+(id%3)*.65)+"%");
  finder.classList.toggle("dated",!!state.date);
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
function initPhotoOptions(){
  state.marks??=true;
  state.touch??=true;
  for(const name of ["date","sound","marks","touch"]){
    $("#set-"+name).onclick=()=>{
      state[name]=!state[name];
      saveOptions();photoOptions();positionSelector();
      if(name==="sound" && state.sound)feedback(current());
    };
  }
}
// Draw seven-segment digits after development, never on the camera input.
function datePrint(source,id,when){
  const ctx=copy,w=source.width,h=source.height;
  ctx.canvas.width=w;ctx.canvas.height=h;
  ctx.drawImage(source,0,0);
  const digital=category(id)===4;
  const two=n=>String(n).padStart(2,"0");
  const yy=two(when.getFullYear()%100),mm=two(when.getMonth()+1),dd=two(when.getDate());
  const label=digital?mm+" "+dd+" "+yy:yy+" "+mm+" "+dd;
  const scale=Math.min(w,h)/272;
  ctx.save();ctx.translate(w*.955-52*scale,h*.948-9*scale);ctx.scale(scale,scale);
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
  ctx.restore();return ctx.canvas;
}
