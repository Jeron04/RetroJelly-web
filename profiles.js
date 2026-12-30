// Same signed catalog as Android. Activate cached data before the first frame only.
const profileData={base:{},stock:{},ev:{},revision:0};
const profileReady=(async()=>{
  const limit=131072,storage="retro.profiles.v1.",decode=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
  const check=b=>{if(!b)throw Error("Invalid camera profile")};
  const number=(v,min,max)=>check(Number.isFinite(v)&&v>=min&&v<=max);
  const integer=(v,min,max)=>{number(v,min,max);check(Number.isInteger(v))};
  const vector=(v,limits)=>{
    check(Array.isArray(v)&&v.length*2===limits.length);
    v.forEach((n,i)=>number(n,limits[2*i],limits[2*i+1]));
  };
  const fields=(o,keys)=>check(o&&typeof o==="object"&&!Array.isArray(o)&&Object.keys(o).every(k=>keys.split(" ").includes(k)));
  const algorithm={name:"RSASSA-PKCS1-v1_5",hash:"SHA-256"};
  const key=await crypto.subtle.importKey("spki",decode("MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAvHpsv7PpvzIYD2rz3kViJbV2YzXc49iu13rM9M4eiN/zeXAoG41GdG6mHTv6kRalCyQzDNvEUehrWACvSkQrF2GALk+2tJc4AmA/85vk8tpxgIyvQsSPvxaUhhYAp313dPilf57LvZyxVS/vvpkEneOaWWn6MjUVgSBPN0oZS1J7pJS91GV386IjQVbTdFsTe+IK6nNxLwzSDOOqxX/HV0kptLmtMe2RkaToPvB+NyJy3atKC69mjF1fjWk92cpc/l9p0PLvq3nRIyz3RpV7H18hWqgmyhziAzH12CRm9BzJHBocPWXyTn8VF5c4zYceLBWi1jCf2MCF5k38aasOMQIDAQAB"),algorithm,false,["verify"]);
  async function verify(text){
    check(text&&text.length<=limit);
    const envelope=JSON.parse(text),bytes=decode(envelope.payload);
    check(await crypto.subtle.verify(algorithm,key,decode(envelope.signature),bytes));
    const doc=JSON.parse(new TextDecoder().decode(bytes));
    fields(doc,"schema revision cameras emulsions");
    integer(doc.revision,1,2147483647);
    check(doc.schema===1&&Array.isArray(doc.cameras)&&doc.cameras.length<=68&&Array.isArray(doc.emulsions)&&doc.emulsions.length<=emulsions.length);
    let prev=-1;
    for(const e of doc.emulsions){
      fields(e,"id values");integer(e.id,prev+1,emulsions.length-1);prev=e.id;
      vector(e.values,[-24,24,-24,24,-24,24,-.4,.4,0,2,0,3,.2,3,-24,24,-24,24,-24,24,-24,24,-1,1,-1,1,0,60,150,250,0,1,0,1]);
    }
    prev=-1;
    const names=looks.slice(0,44).map(r=>r[0].toLowerCase()),models=looks.slice(0,44).map(r=>r[1].toLowerCase());
    for(const r of doc.cameras){
      const id=r.id,tape=id>=24&&id<32;
      integer(id,prev+1,67);prev=id;
      fields(r,tape?"id colors wear":"id colors recipe stock lens trim pool ev"+(id>=44?" base name model":""));
      if(id>=44){
        check(id===names.length&&[0,1,2,5,6,7,8,9,11,13,14,15,16,18,19,35,37,38,39].includes(r.base));
        for(const [s,len,list] of [[r.name,18,names],[r.model,44,models]]){
          check(typeof s==="string"&&s.trim()&&s.length<=len&&/^[A-Za-z0-9 .+()/_-]+$/.test(s)&&!list.includes(s.toLowerCase()));
          list.push(s.toLowerCase());
        }
      }
      if("colors" in r)check(Array.isArray(r.colors)&&r.colors.length===4&&r.colors.every(c=>typeof c==="string"&&/^[a-f0-9]{6}$/i.test(c)));
      if("recipe" in r)vector(r.recipe,[.25,2,.25,2,.25,2,-64,64,-64,64,-64,64,0,2,1,60,0,.6,0,3]);
      if("stock" in r)vector(r.stock,[0,1,0,.5,.2,6,-.2,.2]);
      if("lens" in r)vector(r.lens,[0,4,0,4,0,1,0,10]);
      if("trim" in r)vector(r.trim,[-32,32,-32,32,-32,32]);
      if("ev" in r)number(r.ev,-1,1);
      if("wear" in r)number(r.wear,0,2);
      if("pool" in r){
        check(Array.isArray(r.pool)&&r.pool.length&&new Set(r.pool).size===r.pool.length);
        r.pool.forEach(v=>integer(v,0,emulsions.length-1));
      }
    }
    return doc;
  }
  function install(doc){
    for(const e of doc.emulsions)emulsions[e.id]=e.values;
    for(const r of doc.cameras){
      const {id,base}=r;
      if(id>=44){
        profileData.base[id]=base;
        looks[id]=[r.name,r.model,...looks[base].slice(2)];
        FILM_STYLE[id]=FILM_STYLE[base]??0;
        for(const arr of [finishes,optics,colorTrim,pools,focalProfiles,dateBacks,profileData.ev,profileData.stock])arr[id]=arr[base];
      }
      if(r.colors)finishes[id]=[looks[id][0],...r.colors,finishes[id][5]];
      if(r.recipe)looks[id]=[...looks[id].slice(0,4),...r.recipe];
      if(r.lens)optics[id]=r.lens;
      if(r.trim)colorTrim[id]=r.trim;
      if(r.stock)profileData.stock[id]=r.stock;
      if(r.pool)pools[id]=r.pool;
      if("wear" in r)looks[id][3]=r.wear;
      if("ev" in r)profileData.ev[id]=r.ev;
    }
    profileData.revision=doc.revision;
  }
  let best=null,slot=0;
  for(let i=0;i<2;i++)try{
    const data=await verify(localStorage.getItem(storage+i));
    if(!best||data.revision>best.revision){best=data;slot=1-i}
  }catch{}
  if(best)install(best);
  // Fetch in parallel with camera use. Never wait for the network to launch.
  async function refresh(){
    const abort=new AbortController(),timeout=setTimeout(()=>abort.abort(),12000);
    try{
      const response=await fetch("./profiles-v1.json",{cache:"no-store",redirect:"error",signal:abort.signal});
      check(response.ok&&Number(response.headers.get("content-length"))<=limit);
      const reader=response.body.getReader(),decoder=new TextDecoder();
      let text="",size=0;
      for(;;){
        const {done,value}=await reader.read();if(done)break;
        if((size+=value.length)>limit){abort.abort();return}
        text+=decoder.decode(value,{stream:true});
      }
      text+=decoder.decode();
      const data=await verify(text);
      if(data.revision>profileData.revision)localStorage.setItem(storage+slot,text);
    }finally{clearTimeout(timeout)}
  }
  refresh().catch(()=>{});
})().catch(()=>{});
