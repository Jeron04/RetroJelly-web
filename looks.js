const STYLES = [
  "Disposable",
  "35mm Film",
  "Instant",
  "35mm B&W",
  "Early digital",
  "VHS & Hi8",
  "MiniDV",
  "Half-frame", "110 Film", "Medium format",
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
FILM_STYLE[37]=FILM_STYLE[38]=FILM_STYLE[39]=FILM_STYLE[40]=1;
looks.push(["XA", "Olympus XA", "Quiet contrast · soft corners", 540, 1.012, 1.016, 0.992, 3, 4, 5, 1.012, 12, 0.066, 0.52], ["L35AF", "Nikon L35AF", "Crisp center · amber reds", 540, 1.058, 1.025, 0.986, 1, 2, 2, 1.065, 14, 0.044, 0.31], ["AF35M", "Canon AF35M", "Warm midtones · gentle bloom", 540, 1.045, 1.008, 0.961, 7, 5, 6, 1.04, 16, 0.051, 0.63], ["EKTAR H35", "Kodak EKTAR H35", "Half frame · pair two shots", 660, 1.061, 1.016, 0.943, 9, 7, 6, 1.08, 21, 0.092, 0.87]);
FILM_STYLE[41]=FILM_STYLE[42]=FILM_STYLE[43]=1;
looks.push(["PEN EE-3", "Olympus PEN EE-3", "Daylight color · soft edges", 660, 1.023, 1.033, 0.98, 6, 7, 5, 1.055, 18, 0.071, 0.61], ["PEN D", "Olympus PEN D", "Fine detail · cool shadows", 660, 1.013, 1.009, 1.024, 2, 3, 5, 1.015, 15, 0.054, 0.38], ["Demi EE17", "Canon Demi EE17", "Warm skin · gentle glow", 660, 1.052, 1.014, 0.971, 7, 4, 6, 1.036, 17, 0.064, 0.57]);
const focalProfiles=[[32], [32], [35], [39], [60], [38], [35], [38], [28], [28], [40, 80, 200, 400], [40], [38, 76, 114], [35], [35], [28], [28], [42], [35], [32], [38, 50, 70, 90, 115], [35], [37], [39], [40, 80, 160, 320], [40, 80, 200, 400, 1040], [47.2, 94.4, 236.0, 472.0, 849.6], [42, 84, 210, 420], [39, 78, 195, 390, 624], [41, 82, 205, 410, 820], [40, 80, 200, 400, 480], [40, 80, 200, 400, 560], [25], [32], [32], [31], [100], [35], [35], [38], [31.7], [40.4], [46.2], [43.3]];
const film = `precision highp float; varying highp vec2 uv; uniform sampler2D src;
uniform vec3 gain,bias; uniform vec4 style,stock,lens; uniform vec2 grainSize,fit,viewPixels; uniform float grainNoise,digital,rawDetail,sensorNoise; uniform mat4 st;
float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
vec3 sampleAt(vec2 p){return texture2D(src,(p-.5)*fit+.5).rgb;}
uniform float flashFalloff;
uniform vec3 printTrim;
uniform vec4 densityCurve;
uniform vec4 paper;
// Work on the developed negative, before vignetting and grain. Both knees
// join the linear portion with slope 1. The toe keeps a positive derivative
// for negative RGB excursions as well as barely exposed neutrals.
vec3 finishPrint(vec3 c){
    if(stock.x==0.){
        vec3 hi=max(c-.83,0.);
        return min(c,.83)+hi*inversesqrt(1.+34.602*hi*hi);
    }
    float y=dot(c,vec3(.213,.715,.072));
    float taper=paper.z*(1.-smoothstep(.035,.29,y))+paper.w*smoothstep(.70,1.,y);
    c+=(vec3(y)-c)*taper;
    float toe=max(1.,paper.x)/255.;
    vec3 deficit=max(toe-c,0.);
    c+=deficit*(deficit/(toe+deficit));
    // Start compressing earlier on lower-latitude prints. Keep a smooth join.
    float white=(paper.y-4.)/255.;
    vec3 hi=max(c-white,0.);
    vec3 scaled=hi/(1.-white);
    return min(c,white)+hi*inversesqrt(1.+scaled*scaled);
}
uniform vec2 colorResponse;
uniform vec3 grainFrame;
// Two independent orientations avoid a visible square checker at high magnification.
// Translation stays constant during preview and encoding, then changes per exposure.
float fleck(vec2 site,float coarse){
    vec2 a=mat2(.8,.6,-.6,.8)*site+grainFrame.xy;
    vec2 b=mat2(.96,-.28,.28,.96)*site*.54+grainFrame.yx;
    // Rebalance the two scales without moving grains as exposure changes.
    return (.93-.15*coarse)*(hash(floor(a))-.5)+(.73+.16*coarse)*(hash(floor(b))-.5);
}
// A fine third layer interrupts large grain cells in enlarged prints.
// Keep variance close to the two-layer viewfinder without adding camera reads.
float printFleck(vec2 site,float coarse){
    vec2 fine=mat2(.6,-.8,.8,.6)*site*2.67+grainFrame.xy;
    // Blend finer grains into bright, slow-stock regions.
    float fineWeight=.46-.14*coarse;
    return (.99-.14*fineWeight)*fleck(site,coarse)+fineWeight*(hash(floor(fine))-.5);
}
// Inverse radial mapping, anchored at the center and corners.
// Broad, soft optics bow more than compact primes. No additional crop.
vec2 opticalSite(vec2 p){
    if(stock.x==0.)return p;
    vec2 q=p*2.-1.;
    float radius2=.5*dot(q,q);
    // Distortion rises toward the edge of simple lenses. The center stays fixed.
    float bend=clamp((lens.y-.30)*.033,0.,.037)*(.74+.52*radius2);
    return p-(p-.5)*(bend*(1.-radius2));
}
float luminance(vec3 rgb){return dot(rgb,vec3(.213,.715,.072));}
float brightSource(vec3 rgb){return smoothstep(.71,.99,luminance(rgb));}
vec3 develop(vec2 site,float d,vec3 center,out float smoothArea){
    float field=smoothstep(.04,1.95,d);
    float radius=lens.x+lens.y*field;
    vec2 dx=vec2(radius/grainSize.x,0.);
    vec2 dy=vec2(0.,radius/grainSize.y);
    vec3 left=sampleAt(site-dx),right=sampleAt(site+dx);
    vec3 up=sampleAt(site+dy),down=sampleAt(site-dy);
    vec3 surround=.25*(left+right+up+down);
    float y=luminance(center);
    float shadow=1.-smoothstep(.06,.48,y);
    float diff=length(center-surround);
    smoothArea=1.-smoothstep(.02,.14,diff);
    float blur=min(.52,radius*.19+.09*field*lens.y);
    // Bloom and edge softness increase off axis. Leave digital sampling alone.
    if(stock.x>0.)blur+=field*field*min(.16,.12*lens.y)*(1.-.45*smoothArea);
    vec3 c=mix(center,surround,blur*(1.-.70*rawDetail));
    // First-order radial channel displacement, using the existing lens taps.
    vec2 radial=site*2.-1.;
    vec3 slope=(right-left)*radial.x+(up-down)*radial.y;
    float fringe=field*lens.y;
    if(stock.x>0.)fringe*=min(1.48,.84+.65*field)*(1.-.45*sensorNoise);
    c+=slope*vec3(.064,0.,-.048)*fringe;
    // Suppress sensor color noise independently from brightness detail.
    vec3 delta=surround-center;
    float dl=luminance(delta);
    float lowContrast=1.-smoothstep(.018,.10,abs(dl));
    float cleanup=sensorNoise*lowContrast*shadow;
    c+=(delta-vec3(dl))*(.58*cleanup*(1.-smoothstep(.10,.28,diff)));
    c+=vec3(dl*shadow*smoothArea*(.12+.20*sensorNoise));
    float edge=smoothstep(.014+.025*sensorNoise,.065+.04*sensorNoise,abs(dl));
    float gate=edge*smoothstep(.06,.25,y)*(1.-smoothstep(.70,.96,y));
    // Suppress hard phone sharpening on fine edges, especially in noisy shadows.
    if(stock.x>0.){
        gate*=1.-.50*sensorNoise*shadow;
        c+=vec3(clamp(dl,-.08,.08)*edge*(.065+.055*lens.x)*(1.-.65*rawDetail));
    }
    c-=vec3(clamp(dl,-.06,.06)*gate*(lens.z+.19*rawDetail)*(1.-.72*field));
    if(rawDetail==0.){
        float dark=1.-clamp(luminance(c),0.,1.);
        float lift=.38+.08*sensorNoise;
        if(stock.x>0.)lift*=mix(1.,smoothstep(.005,.19,y),.72*sensorNoise);
        c*=1.+lift*dark*dark*dark;
    }
    float mono=luminance(c)+colorResponse.x*(c.r-c.b);
    c=mix(vec3(mono),c,style.x)*gain+bias/255.;
    // Fade toward both ends so the tint cannot crush black or color specular whites.
    float weight=smoothstep(.18,.48,y)*(1.-smoothstep(.62,.94,y));
    c+=weight*printTrim/255.;
    float skin=smoothstep(.01,.10,center.r-center.g)*smoothstep(.0,.09,center.g-center.b)*(1.-smoothstep(.33,.72,center.r-center.b));
    c=mix(c,center,(.14+colorResponse.y)*skin*min(style.x,1.));
    if(stock.x==0.){
        // Older small sensors resolve less color detail than luminance.
        float coarseSensor=smoothstep(.42,.78,lens.x);
        c+=(delta-vec3(dl))*(.09+.18*coarseSensor)*lowContrast;
        // A steeper response near sensor saturation, before the common display shoulder.
        c+=max(c-.73,0.)*(.10+.18*coarseSensor);
    }else{
        // Limit added orange in midtone skin under warm indoor light.
        float protection=skin*weight*min(style.x,1.)*(.18+colorResponse.y);
        vec3 colorShift=c-center;
        c-=(colorShift-vec3(luminance(colorShift)))*protection;
        float mid=clamp(luminance(c),0.,1.);
        c+=vec3(stock.x*mid*(1.-mid)*(mid-.44))+vec3(-.35,1.,-.5)*stock.w*smoothstep(.0,.14,mid)*(1.-smoothstep(.03,.50,mid));
        // Smooth print toe and shoulder. The stock colorShift fades at the endpoints.
        float toe=1.-smoothstep(.07,.45,mid);
        float shoulder=smoothstep(.55,.94,mid);
        float tint=(toe*densityCurve.z+shoulder*densityCurve.w)*4.*mid*(1.-mid);
        c+=(vec3(toe*densityCurve.x-shoulder*densityCurve.y)+vec3(.93,-.07,-1.07)*tint)/255.;
        // Measure each light separately. A saturated red beside cyan is not a white light.
        vec2 a=vec2(.894,.447)*lens.w/grainSize,b=vec2(-.447,.894)*lens.w/grainSize;
        float nearLight=brightSource(left)+brightSource(right)+brightSource(up)+brightSource(down);
        float farLight=brightSource(sampleAt(site+a))+brightSource(sampleAt(site-a))+brightSource(sampleAt(site+b))+brightSource(sampleAt(site-b));
        // A neutral inner bloom and a red-biased outer halo. Only light
        // spilling into darker neighbors contributes, never a uniform white field.
        // Subtract the local source so even a luminous flat wall cannot light itself.
        float local=4.*brightSource(center);
        nearLight=max(0.,nearLight-local);
        farLight=max(0.,farLight-local);
        // Scatter follows the lens and emulsion. Reuse the existing eight taps.
        float scatter=smoothstep(.33,1.2,lens.y);
        float spill=max(0.,.88-y)*stock.y*(.78+.48*scatter);
        vec3 glow=vec3(.35,.255,.19)*nearLight+vec3(.24,.074,.035)*farLight*(.82+.36*scatter);
        c+=glow*spill;
        // Diffused light at a high-contrast boundary, weighted by lens scatter.
        float veil=max(0.,luminance(surround)-y)*nearLight;
        c+=vec3(1.,.93,.82)*(veil*stock.y*(.085+.055*lens.x));
        // Keep corner shadows intact on night exposures, including RAW.
        c*=1.-.055*sensorNoise*shadow*(1.-smoothstep(.04,.26,y));
        // Restrained direct-flash approximation using field position and light level.
        if(flashFalloff>0.){
            float beam=1./(1.+(.14+.10*lens.y)*d);
            float falloff=mix(1.,beam,.60+.32*toe);
            c*=falloff*(1.+.075*(1.-smoothstep(.0,.68,d))*(1.-mid));
        }
    }
    return c;
}
void main(){vec2 p=uv;vec2 q=p*2.-1.;float d=dot(q,q);
float gn=stock.x>0.?grainNoise:sensorNoise;float textureWeight=stock.x>0.?1.-.62*smoothstep(.48,1.,gn):0.;
float grainPitch=stock.x>0.?.60+.23*stock.z:stock.z;
vec2 site=mix(opticalSite(uv),(floor(uv*grainSize)+.5)/grainSize,digital);vec3 center=sampleAt(site);if(digital>.5)center=mix(center,sampleAt(uv),.55);
float smoothArea;vec3 c=develop(site,d,center,smoothArea);
c=finishPrint(c);float l=dot(c,vec3(.25,.5,.25));
vec2 siteGrain=p*grainSize*grainPitch;float n;float coarse=1.-smoothstep(.09,.57,l);
if(stock.x>0.){
if(viewPixels.x>0.){
// Stable single grain sample for the preview. Match the lower display bandwidth.
n=.58*fleck(siteGrain,coarse);
}else n=printFleck(siteGrain,coarse);
}else{vec2 cell=floor(siteGrain);n=hash(cell)-.5+.36*(hash(floor(cell*.5))-.5);}
n*=.27+2.45*l*(1.-l);
float amount=style.y*(.55-(stock.x>0.?.23:.45)*gn);
float visible=mix(.18,1.,smoothstep(.075,.34,l));
amount=mix(amount,clamp(style.y*.88,11.,17.5),textureWeight*visible);
if(stock.x>0.)amount*=(1.+.13*coarse-.32*smoothstep(.60,.96,l))*grainFrame.z*(.42+.58*smoothArea);
c*=1.-style.z*d*d;float shift=n*amount/255.;
if(stock.x>0.){float room=max(0.,min(min(c.r,min(c.g,c.b)),1.-max(c.r,max(c.g,c.b))));
shift=clamp(shift*(.68+.32*smoothstep(.045,.245,l)),-room,room);}
c+=vec3(shift);if(style.x==0.)c=vec3(dot(c,vec3(.299,.587,.114)));gl_FragColor=vec4(c,1.);}`;
const tape = `precision highp float;varying highp vec2 uv;uniform sampler2D src;uniform mat4 st;uniform float t,wear,format;uniform vec2 size,fit;
float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
vec3 readCam(vec2 p){return texture2D(src,(clamp(p,0.,1.)-.5)*fit+.5).rgb;}
float y(vec3 c){return dot(c,vec3(.299,.587,.114));}
uniform float imprint;
uniform vec3 letters[7];
float pixel(vec2 q){
 if(q.x<0.||q.x>=65.||q.y<0.||q.y>=7.||mod(q.x,6.)>=5.)return 0.;
 float k=floor(q.x/6.);
 vec3 row=letters[0];
 for(int r=1;r<7;r++){if(q.y>=float(r))row=letters[r];}
 float mask=k<4.?row.x:(k<8.?row.y:row.z);
 return mod(floor(mask/exp2(mod(k,4.)*5.+4.-mod(q.x,6.))),2.);
}
vec3 dated(vec3 rgb){
 if(imprint<.5)return rgb;
 vec2 q=vec2((uv.x-.07)*size.x*.5,(.08-uv.y)*size.y*.4+7.);
 if(format<8.5||format>9.5)q.x=(uv.x-.93)*size.x*.5+65.;
 if(q.y<0.||q.y>=8.||q.x<0.||q.x>=66.)return rgb;
 float shade=pixel(floor(q-.55));
 return mix(mix(rgb,vec3(.045),shade*.94),vec3(.96),pixel(floor(q)));
}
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
else if(format>7.5){  bool hi=format<8.5;  vec2 d=vec2(1./size.x,0.);  vec3 nearPair=(readCam(p-d)+readCam(p+d))*.5;  vec3 farPair=(readCam(p-2.*d)+readCam(p+2.*d))*.5;  float detail=hi?y(a*.68+nearPair*.32):y(a*.38+nearPair*.46+farPair*.16);  vec3 chroma=(readCam(p-4.*d)+readCam(p+2.*d)+nearPair+farPair)*.25;  float tone=lum+(detail-l)*.92;  v=vec3(tone)+(chroma-y(chroma))*(hi?.92:.79);  if(!hi)v+=vec3(.016,.004,-.014)*tone;  if(format>9.5)v=vec3(.19,.98,.39)*(sqrt(max(tone,0.))*1.08+n*.12)+vec3(.012,.05,.021); }else if(format>6.5){v=mix(a,v,.32)*vec3(1.12,1.01,.85)+vec3(.018,.012,.024)+.07*smoothstep(.67,1.,l);}
gl_FragColor=vec4(dated(v),1.);}`;
// Lens calibration
const colorTrim=[[-0.6854, -0.1671, 3.6871], [-1.1241, 0.2647, 0.6972], [3.3218, -0.5305, -4.5588], [-5.4051, 1.3636, 2.4484], [0.0, 0.0, 0.0], [-2.9403, 1.1571, -2.7927], [-2.9022, 0.914, -0.4905], [0.8083, -1.0968, 8.5009], [0.0, 0.0, 0.0], [4.7172, -2.1324, 7.2207], [6.1332, -0.436, -13.8137], [0.0, 0.0, 0.0], [-11.5981, 1.9334, 15.111], [-2.0307, 0.9192, -3.121], [-1.7614, 0.7089, -1.8288], [6.1252, -0.1551, -16.58], [7.3295, -2.0811, -1.017], [5.0904, -1.2825, -2.3235], [0.0, 0.0, 0.0], [-15.9314, 3.1279, 16.0686], [-1.1814, 0.8791, -5.2351], [0.0, 0.0, 0.0], [6.5539, -0.0616, -18.7767], [0.0, 0.0, 0.0], null, null, null, null, null, null, null, null, [2.6401, -0.8348, 0.4799], [10.819, -2.0862, -11.2891], [-3.6601, 1.6179, -5.2383], [-2.3871, 1.0301, -3.1671], [1.7592, -0.7972, 2.7123], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0]];
const optics=[[0.72, 1.05, 0.02, 3.2], [0.77, 1.15, 0.04, 2.7], [0.53, 0.54, 0.1, 2.3], [0.98, 0.76, 0.0, 3.7], [0.62, 0.18, 0.04, 0.0], [0.44, 0.42, 0.13, 2.1], [0.41, 0.36, 0.14, 1.9], [0.62, 0.68, 0.06, 2.6], [0.4, 0.52, 0.16, 2.0], [0.43, 0.45, 0.13, 1.9], [0.49, 0.27, 0.03, 0.0], [0.56, 0.39, 0.07, 2.5], [0.48, 0.26, 0.08, 0.0], [0.78, 0.82, 0.04, 3.1], [0.48, 0.55, 0.11, 2.6], [0.39, 0.43, 0.15, 1.9], [0.51, 0.55, 0.09, 2.3], [1.1, 0.92, 0.0, 4.1], [0.38, 0.34, 0.16, 1.8], [0.59, 0.65, 0.08, 2.4], [0.74, 0.91, 0.03, 3.2], [0.42, 0.23, 0.12, 0.0], [0.44, 0.21, 0.12, 0.0], [0.79, 0.48, 0.0, 0.0], null, null, null, null, null, null, null, null, [0.66, 1.25, 0.04, 3.4], [0.95, 1.28, 0.0, 4.2], [0.72, 1.08, 0.03, 3.1], [0.69, 1.02, 0.04, 2.8], [0.99, 0.89, 0.0, 3.3], [0.51, 0.91, 0.08, 2.6], [0.41, 0.46, 0.145, 2.1], [0.61, 0.71, 0.073, 2.9], [0.89, 1.18, 0.025, 3.6], [0.65, 0.89, 0.068, 2.8], [0.43, 0.64, 0.122, 2.2], [0.59, 0.86, 0.089, 3.1]];
const emulsions=[[0.0, 0.0, 0.0, 0.0, 1.0, 1, 1.0, 0, 0, 0, 0, 0, 0, 0, 211.65, 0, 0], [3.64, 0.7, -3.36, 0.035, 1.0325, 1.03, 1.05, 0.2, 1.5, 2.2, 0.7, 0.0, 0.0, 12, 210, 0.1, 0.15], [1.96, 0.42, -0.7, -0.065, 0.9675, 0.91, 1.0875, 2.3, 4.0, -1.4, 0.8, 0.0, 0.15, 14, 203, 0.16, 0.23], [-2.52, 1.4, 1.68, 0.04375, 1.0234, 1.02, 0.95, -0.6, 1.2, -1.1, 0.4, 0.0, 0.03, 13, 207, 0.12, 0.16], [1.12, -1.12, 1.82, 0.07, 1.052, 0.76, 1.1625, -1.1, 0.8, 0.8, 0.1, 0.0, 0.03, 10, 211, 0.08, 0.18], [2.94, -0.42, -2.24, 0.0225, 1.0299, 1.09, 0.9, 0.0, 1.5, 0.5, 1.5, 0.0, 0.04, 11, 214, 0.1, 0.21], [0.0, 0.0, 0.0, -0.055, 1.0, 1.075, 0.875, 2.1, 2.9, 0, 0, 0.028, 0, 12, 216, 0, 0], [0.0, 0.0, 0.0, 0.08, 1.0, 1.055, 0.9375, -0.6, 1.1, 0, 0, 0.052, 0, 9, 220, 0, 0], [0.0, 0.0, 0.0, 0.015, 1.0, 0.8, 1.15, 0.0, 0, 0, 0, -0.015, 0, 8, 223, 0, 0], [2.94, 0.0, -1.68, -0.0325, 0.987, 1.015, 0.9375, 5, 7, 0.6, 1.4, 0, 0.025, 23, 191, 0.06, 0.11], [-2.24, 0.56, 2.38, 0.0275, 1.026, 0.985, 1.075, 4, 6, -0.8, -0.4, 0, 0.025, 21, 195, 0.06, 0.11], [1.12, -0.42, 1.26, -0.07, 0.9662, 0.96, 1.025, 6, 9, 0, 1.0, 0, 0.04, 25, 188, 0.08, 0.14], [2.52, 0.28, -1.54, 0.02875, 1.0156, 1.055, 0.9375, 0, 1, 1.5, 0.4, 0, 0.035, 11, 211, 0.09, 0.16], [-1.12, 0.28, 1.12, -0.0375, 0.9792, 0.935, 1.0625, 1.6, 3.5, 0.3, 1.1, 0, 0.055, 14, 204, 0.13, 0.2], [1.54, -0.84, 0.42, -0.0125, 1.0299, 1.01, 1.025, 0.6, 1, 1.1, -0.5, 0, 0.03, 12, 209, 0.11, 0.16], [-1.96, 0.98, 1.26, 0.03125, 1.0182, 1.045, 0.95, -0.4, 1.3, -1.5, 0.4, 0, 0.03, 11, 210, 0.12, 0.15], [1.68, 0.0, -0.84, -0.03875, 0.974, 0.94, 1.0625, 1.7, 3, -0.3, 1.1, 0, 0.05, 14, 205, 0.15, 0.2], [-0.56, -0.7, 1.54, 0.01, 1.026, 1.01, 1.025, 0.6, 1, -0.6, -0.8, 0, 0.025, 12, 212, 0.13, 0.17]], pools=[[12, 13, 14], [15, 16, 17], [3, 2, 4, 5], [9, 10, 11], [0], [2, 1, 4, 3], [2, 1, 4, 3], [5, 1, 3, 2], [6, 7, 8], [2, 1, 4, 3], [0], [6, 7, 8], [0], [5, 1, 3, 2], [5, 1, 3, 2], [3, 2, 4, 5], [3, 2, 4, 5], [9, 10, 11], [6, 7, 8], [2, 1, 4, 3], [3, 2, 4, 5], [0], [0], [0], null, null, null, null, null, null, null, null, [12, 13, 14], [15, 16, 17], [15, 16, 17], [12, 13, 14], [15, 16, 17], [2, 1, 4, 3], [2, 1, 4, 3], [5, 1, 3, 2], [1, 5, 4, 2], [3, 2, 4, 5], [2, 1, 4, 3], [5, 1, 3, 2]];
