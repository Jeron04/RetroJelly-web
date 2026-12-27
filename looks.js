const STYLES = [
  "Disposable",
  "35mm compact",
  "Instant",
  "Black & white",
  "Early digital",
  "VHS & Hi8",
  "Digital video",
];
const FILM_STYLE = [
  0, 0, 1, 2, 4, 1, 1, 1, 3, 1, 4, 3, 4, 1, 1, 1, 1, 2, 3, 1, 1, 4, 4, 4,
];
const TAPE_STYLE = [5, 5, 5, 6, 6, 5, 5, 6];
const looks = [
  [
    "FunSaver",
    "Kodak FunSaver",
    "Warm color negative",
    540,
    1.06,
    1.015,
    0.935,
    8,
    10,
    11,
    1.025,
    20,
    0.066,
    0.63,
  ],
  [
    "QuickSnap",
    "Fuji QuickSnap Flash",
    "Flash pop",
    540,
    1.045,
    0.993,
    1.025,
    6,
    10,
    3,
    1.065,
    16,
    0.077,
    0.91,
  ],
  [
    "Stylus Epic",
    "Olympus Stylus Epic",
    "Cool print",
    540,
    0.95,
    1.01,
    1.02,
    9,
    11,
    12,
    0.92,
    16,
    0.034,
    0.65,
  ],
  [
    "OneStep",
    "Polaroid OneStep CloseUp",
    "Soft instant",
    540,
    0.89,
    0.84,
    0.8,
    29,
    30,
    31,
    0.68,
    15,
    0.064,
    1.1,
  ],
  [
    "QV-10",
    "Casio QV-10",
    "Early digital",
    240,
    1.1,
    1.07,
    1.11,
    -5,
    -3,
    -2,
    1.09,
    9,
    0.021,
    0,
  ],
  [
    "T2",
    "Contax T2",
    "Warm portrait",
    540,
    1.045,
    1.01,
    0.965,
    6,
    3,
    3,
    0.92,
    10,
    0.038,
    0.43,
  ],
  [
    "35Ti",
    "Nikon 35Ti",
    "Clear daylight",
    540,
    1.035,
    1.04,
    1.025,
    -2,
    -1,
    -2,
    1.05,
    10,
    0.024,
    0.22,
  ],
  [
    "Sure Shot",
    "Canon Sure Shot Max",
    "Poolside",
    540,
    1.055,
    1.08,
    0.98,
    5,
    3,
    6,
    1.22,
    17,
    0.058,
    0.63,
  ],
  [
    "GR1",
    "Ricoh GR1",
    "B&W street",
    540,
    1.31,
    1.31,
    1.31,
    -21,
    -21,
    -21,
    0,
    29,
    0.076,
    0.28,
  ],
  [
    "TC-1",
    "Minolta TC-1",
    "Deep greens",
    540,
    1.09,
    1.155,
    1.08,
    -14,
    -12,
    -10,
    1.08,
    11,
    0.066,
    0.25,
  ],
  [
    "FD7",
    "Sony Mavica FD7",
    "Floppy disk",
    480,
    0.98,
    1.02,
    1.1,
    9,
    5,
    7,
    0.7,
    14,
    0.026,
    0,
  ],
  [
    "Minilux",
    "Leica Minilux",
    "Soft mono",
    540,
    0.98,
    0.955,
    0.93,
    13,
    12,
    11,
    0,
    13,
    0.045,
    0.8,
  ],
  [
    "DC120",
    "Kodak DC120",
    "Amber CCD",
    540,
    1.18,
    1.06,
    0.89,
    -2,
    -5,
    0,
    1.14,
    11,
    0.024,
    0.13,
  ],
  [
    "Big Mini",
    "Konica Big Mini",
    "Expired film",
    540,
    0.945,
    0.88,
    0.93,
    22,
    24,
    23,
    0.82,
    20,
    0.084,
    0.92,
  ],
  [
    "T4",
    "Yashica T4",
    "After dark · hot reds",
    540,
    1.095,
    1.01,
    1.03,
    -5,
    -3,
    1,
    1.105,
    17,
    0.07,
    0.38,
  ],
  [
    "28Ti",
    "Nikon 28Ti",
    "Steel blue shadows",
    540,
    0.93,
    1.01,
    1.12,
    0,
    3,
    10,
    0.79,
    9,
    0.046,
    0.18,
  ],
  [
    "Tiara",
    "Fujifilm Tiara",
    "Mint greens · soft skies",
    540,
    0.94,
    1.09,
    1.02,
    11,
    6,
    9,
    0.97,
    13,
    0.03,
    0.51,
  ],
  [
    "JoyCam",
    "Polaroid JoyCam",
    "Rose instant · milky whites",
    540,
    1.01,
    0.94,
    0.925,
    20,
    18,
    19,
    0.82,
    17,
    0.09,
    1.18,
  ],
  [
    "Hexar AF",
    "Konica Hexar AF",
    "Silver monochrome",
    540,
    1.13,
    1.13,
    1.13,
    -8,
    -8,
    -8,
    0,
    10,
    0.042,
    0.18,
  ],
  [
    "Espio Mini",
    "Pentax Espio Mini",
    "Golden hour · honey tones",
    540,
    1.17,
    1.03,
    0.86,
    6,
    3,
    0,
    1.06,
    16,
    0.073,
    0.54,
  ],
  [
    "Zoom 115",
    "Olympus Stylus Zoom 115",
    "Soft daylight · cool shade",
    540,
    1.015,
    0.995,
    0.99,
    5,
    4,
    7,
    0.96,
    16,
    0.055,
    0.97,
  ],
  [
    "A5",
    "Canon PowerShot A5",
    "Crisp reds · early digital",
    480,
    1.11,
    1.02,
    0.99,
    -4,
    -3,
    -1,
    1.16,
    8,
    0.018,
    0.15,
  ],
  [
    "DSC-F55",
    "Sony Cyber-shot DSC-F55",
    "Electric blue · cool CCD",
    480,
    0.96,
    1.07,
    1.17,
    -3,
    -4,
    3,
    1.2,
    11,
    0.015,
    0.1,
  ],
  [
    "DC20",
    "Kodak DC20",
    "Chunky pixels · ochre cast",
    240,
    1.16,
    1.07,
    0.84,
    4,
    3,
    10,
    0.88,
    18,
    0.084,
    0.66,
  ],
  ["GR-AX7", "JVC GR-AX7", "VHS-C", 0.82],
  ["PV-L559", "Panasonic PV-L559", "Worn tape", 1.52],
  ["TRV65", "Sony CCD-TRV65", "Hi8", 0.32],
  ["VX1000", "Sony DCR-VX1000", "Skate DV", 0.09],
  ["XL1", "Canon XL1", "Warm DV", 0.16],
  ["TRV87", "Sony CCD-TRV87", "NightShot green · simulated", 0.67],
  ["AG-456", "Panasonic AG-456", "S-VHS · broadcast blues", 0.44],
  ["Optura", "Canon Optura", "Sunset DV · amber glow", 0.12],
];
// Preserve the original video IDs 24–31.
looks.push(
  ["Panoramic", "Kodak FunSaver Panoramic", "Warm daylight highlights", 540, 1.082, 1.045, 0.986, 5, 7, 10, 1.095, 15, 0.046, 0.52],
  ["Marine", "Fujifilm QuickSnap Marine", "Deep teal shadows · soft glare", 540, 0.9, 1.029, 1.086, 5, 9, 12, 0.93, 17, 0.102, 0.91],
  ["Flash 800", "Fuji QuickSnap Flash 800", "Bright center · dark corners", 540, 1.065, 1.012, 1.036, 6, 10, 10, 0.9, 22, 0.145, 0.64],
  ["Le Box", "Agfa Le Box", "Rich blue skies · warm neutrals", 540, 1.026, 0.99, 1.065, 10, 10, 2, 1.185, 16, 0.072, 0.58],
  ["Tele 100", "Fujifilm Quick Snap Tele 100", "Soft detail · muted greens", 540, 0.965, 1.028, 0.948, 16, 13, 18, 0.81, 19, 0.061, 1.07],
);
const film = `precision highp float; varying highp vec2 uv; uniform sampler2D src;
uniform vec3 gain,bias; uniform vec4 style,stock; uniform vec2 grainSize,fit,viewPixels; uniform float grainNoise,digital,rawDetail,sensorNoise,nightLift; uniform mat4 st;
float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float fleck(vec2 site){vec2 k=floor(site);return .89*(hash(k)-.5)+.86*(hash(floor(k*.5))-.5);}
vec3 sampleAt(vec2 p){return texture2D(src,(p-.5)*fit+.5).rgb;}
void main(){vec2 p=uv;vec2 q=p*2.-1.;float d=dot(q,q);
float gn=stock.x>0.?grainNoise:sensorNoise;float textureWeight=stock.x>0.?1.-.62*smoothstep(.48,1.,gn):0.;
float grainPitch=stock.x>0.?.60+.23*stock.z:stock.z;vec2 dx=vec2(style.w*(.65+.5*d)/grainSize.x,0.);
vec2 site=mix(uv,(floor(uv*grainSize)+.5)/grainSize,digital);vec3 center=sampleAt(site);if(digital>.5)center=mix(center,sampleAt(uv),.55);vec2 dy=vec2(0.,1./grainSize.y);
vec3 across=(sampleAt(site-dx)+sampleAt(site+dx))*.5;vec3 along=(sampleAt(site-dy)+sampleAt(site+dy))*.5;
vec3 surround=(across+along)*.5;vec3 c=mix(center,surround,.20*min(style.w,1.));
float luma=dot(center,vec3(.25,.5,.25));float smoothArea=1.-smoothstep(.02,.14,length(surround-center));
c=mix(c,surround,(.16+.23*sensorNoise)*smoothArea*(1.-smoothstep(.08,.48,luma)));
if(rawDetail>0.&&digital<.5){
float edge=luma-dot(surround,vec3(.25,.5,.25));
float gate=smoothstep(.012+.028*sensorNoise,.065+.05*sensorNoise,abs(edge))*smoothstep(.06,.25,luma)*(1.-smoothstep(.7,.96,luma));
c=mix(c,center,.85*rawDetail)+vec3(clamp(edge,-.065,.065)*.29*rawDetail*gate);}
if(stock.x>0.){vec3 delta=surround-center;float dl=dot(delta,vec3(.213,.715,.072));
c+=(delta-vec3(dl))*(.48*sensorNoise*smoothArea);}
float glow=max(0.,max(across.r,along.r)-.62)*(1.-luma)*style.w;
if(rawDetail==0.){float dark=1.-dot(c,vec3(.25,.5,.25));c*=1.+nightLift*dark*dark*dark;}
c=mix(vec3(dot(c,vec3(.213,.715,.072))),c,style.x)*gain+bias/255.;
float skin=smoothstep(.01,.10,center.r-center.g)*smoothstep(.0,.09,center.g-center.b)*(1.-smoothstep(.33,.72,center.r-center.b));
c=mix(c,center,.14*skin*min(style.x,1.));c+=vec3(.115,.046,.014)*glow;
if(stock.x>0.){
float y=clamp(dot(c,vec3(.213,.715,.072)),0.,1.);
c+=vec3(stock.x*y*(1.-y)*(y-.44))+vec3(-.35,1.,-.5)*stock.w*(1.-smoothstep(.03,.50,y));
vec2 a=vec2(2.7,1.35)/grainSize;vec2 b=vec2(-1.35,2.7)/grainSize;
vec3 light=max(max(sampleAt(site+a),sampleAt(site-a)),max(sampleAt(site+b),sampleAt(site-b)));
float halo=smoothstep(.76,.99,dot(light,vec3(.25,.5,.25)))*max(0.,.76-y);
c+=vec3(1.,.49,.21)*stock.y*halo;}
vec3 hi=max(c-.83,0.);c=min(c,.83)+hi*inversesqrt(1.+34.602*hi*hi);float l=dot(c,vec3(.25,.5,.25));
vec2 siteGrain=p*grainSize*grainPitch;float n;
if(stock.x>0.){
n=fleck(siteGrain);
}else{vec2 cell=floor(siteGrain);n=hash(cell)-.5+.36*(hash(floor(cell*.5))-.5);}
n*=.27+2.45*l*(1.-l);
float amount=style.y*(.55-(stock.x>0.?.23:.45)*gn);
float visible=mix(.18,1.,smoothstep(.075,.34,l));
amount=mix(amount,clamp(style.y*.88,11.,17.5),textureWeight*visible);
if(stock.x>0.)amount*=.42+.58*smoothArea;
c*=1.-style.z*d*d;float shift=n*amount/255.;
if(stock.x>0.){float room=max(0.,min(min(c.r,min(c.g,c.b)),1.-max(c.r,max(c.g,c.b))));
shift=clamp(shift*(.68+.32*smoothstep(.045,.245,l)),-room,room);}
c+=vec3(shift);if(style.x==0.)c=vec3(dot(c,vec3(.299,.587,.114)));gl_FragColor=vec4(c,1.);}`;
const tape = `precision highp float;varying highp vec2 uv;uniform sampler2D src;uniform mat4 st;uniform float t,wear,format;uniform vec2 size,fit;
float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
vec3 readCam(vec2 p){return texture2D(src,(clamp(p,0.,1.)-.5)*fit+.5).rgb;}
float y(vec3 c){return dot(c,vec3(.299,.587,.114));}
void main(){vec2 p=uv;float line=floor(p.y*size.y);float jitter=hash(vec2(line,t))-.5;
float edge=1.-smoothstep(0.,.014,p.y);float band=smoothstep(.985,1.,hash(vec2(floor(line*.33),t)));
vec2 dx=vec2(1./size.x,0.);p+=dx*wear*(jitter*.85+.45*sin(t*.17+p.y*13.)+edge*10.*jitter+band*2.);
dx*=.38+.62*wear;vec3 a=readCam(p);vec3 b=readCam(p-dx*1.25);vec3 c=readCam(p+dx*1.25);
float l=y(a*.54+(b+c)*.23);vec3 colour=(a+b+c+readCam(p-dx*4.))*.25;l+=.5*l*pow(max(0.,1.-l),3.);
float n=hash(floor(uv*size)+t*vec2(13.,7.))-.5;
colour=mix(a,colour,min(1.,wear+.06));float lum=.025+.027*wear+l*(.96-.055*wear)+n*(.056+.032*l+.42*edge)*wear+jitter*.019*wear+band*.075*wear;
vec3 v=vec3(lum)+(colour-y(colour))*(.98-.19*wear)+vec3(.013,.005,-.012)*l*wear;
if(format>2.5&&format<4.5){v=mix(v,a,.65);if(format<3.5)v=v*vec3(1.,1.035,1.08)-.018;else v=v*vec3(1.06,1.,.92)+.012;}
if(format>4.5&&format<5.5){float ir=sqrt(max(lum,0.))*1.08+n*.12;v=vec3(.19,.98,.39)*ir+vec3(.012,.05,.021);}
else if(format>5.5&&format<6.5){v=(v-.5)*1.09+.5+vec3(-.025,.003,.048);v*=.967+.033*mod(line,2.);}
else if(format>6.5){v=mix(a,v,.32)*vec3(1.12,1.01,.85)+vec3(.018,.012,.024)+.07*smoothstep(.67,1.,l);}
gl_FragColor=vec4(v,1.);}`;
