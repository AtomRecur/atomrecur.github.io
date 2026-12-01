import{a as x,j as z}from"./react-runtime-Bb1xrY4I.js";import{Z as pe,_ as se,B as _,t as g,r as xe,T as ge,c as he,L as be,S as O,D as X,a as I,O as we,b as ye,C as Me,V as J,u as V,$ as Ae,d as Se,e as Pe,w as W,v as D,a0 as ze,a1 as Fe,i as R}from"./scene-runtime-DgnV5RRH.js";import{a2 as Ie}from"./scene-runtime-DgnV5RRH.js";const E=.95,F=.05,Q={from:.06,to:2.55},Te=`
  uniform mat4 uBones[${se}];
  attribute vec4 aInfo; attribute vec3 aNormal;
  varying vec3 vN; varying vec3 vL; varying float vAO; varying float vY; flat varying int vMat;
  void main(){
    mat4 b = uBones[int(aInfo.x + .5)];
    vec4 p = b * vec4(position, 1.);
    vN = normalize(mat3(b) * aNormal); vL = position; vAO = aInfo.z / 255.; vMat = int(aInfo.y + .5); vY = p.y;
    gl_Position = projectionMatrix * viewMatrix * p;
    gl_Position.z -= .05 * gl_Position.w;          // stay readable among the recorded points
  }`,Ce=`
  float sq(float x){ return x * x; }
  vec4 lit(vec3 c, float a){ c = clamp(c, 0., 1.); return vec4(c, clamp(max(a, max(c.r, max(c.g, c.b))), 0., 1.)); }
  uniform vec3 uView; uniform float uTime, uAlpha, uScan, uBase, uK;
  varying vec3 vN; varying vec3 vL; varying float vAO; varying float vY; flat varying int vMat;
  void main(){
    vec3 n = normalize(vN); if (dot(n, uView) < 0.) n = -n;
    vec3 alb = vec3(.40,.43,.47); float gloss = 46., spec = .42;
    if (vMat == 1) { alb = vec3(.035,.04,.05); gloss = 30.; spec = .35; }
    else if (vMat == 2) { alb = vec3(.02); gloss = 10.; spec = .08; }
    else if (vMat == 3) { alb = vec3(.01,.014,.02); gloss = 90.; spec = .9; }
    else if (vMat == 4) { alb = vec3(.03); spec = .6; }
    else if (vMat == 5) { alb = vec3(.26,.28,.31); gloss = 38.; spec = .8; }
    vec3 key = normalize(vec3(-.35,.85,.45)), rim = normalize(vec3(.7,.35,-.6));
    float nv = max(dot(n, uView), 0.), ao = .25 + .75 * vAO;
    vec3 c = alb * (mix(vec3(.10,.13,.18), vec3(.50,.58,.70), .5 + .5 * n.y) * ao + vec3(1.,.96,.9) * 1.05 * max(dot(n, key), 0.) * ao);
    c += vec3(1.,.97,.92) * spec * pow(max(dot(n, normalize(key + uView)), 0.), gloss) * ao;
    c += vec3(.25,.62,1.) * (sq(max(dot(n, rim), 0.)) * .28 + pow(max(1. - nv, 0.), 3.) * .55) * ao;
    if (vMat == 4 && vL.z > .034) c += vec3(.8,.95,1.) * 1.6;
    if (vMat == 3) c += vec3(.1,.6,1.) * pow(.5 + .5 * cos(atan(vL.y, vL.x - .289) - uTime * 11.), 8.) * 1.4;
    float band = fract(uTime * .22) * 1.6 - .3, dx = (vL.x + .3) / .62;
    if (vMat == 0) c += vec3(.15,.6,1.) * exp(-sq((dx - band) * 11.)) * .22;      // a soft scan line runs over the shell
    float h = (vY - uBase) / uK, e = uScan - h; if (e < 0.) discard;                   // materialise / dissolve
    float edge = exp(-e * 34.); c = mix(c, vec3(.35,.82,1.), clamp(exp(-e * 11.) * .8, 0., 1.)) + vec3(.5,.9,1.) * edge;
    gl_FragColor = vec4(c, uAlpha);
    #include <colorspace_fragment>
  }`,_e=`uniform vec3 uPos; uniform float uSize; varying vec2 vP;
  void main(){ vP = position.xy; gl_Position = projectionMatrix * viewMatrix * vec4(uPos + vec3(position.x, 0., position.y) * uSize, 1.); }`,Oe=`
  float sq(float x){ return x * x; }
  vec4 lit(vec3 c, float a){ c = clamp(c, 0., 1.); return vec4(c, clamp(max(a, max(c.r, max(c.g, c.b))), 0., 1.)); }
  uniform float uK, uSize, uWave, uAlpha; uniform vec2 uDir; varying vec2 vP;
  void main(){
    vec2 p = vP * uSize; float d = length(p); if (d > uSize) discard;
    vec2 q = vec2(dot(p, uDir), dot(p, vec2(-uDir.y, uDir.x))) / uK;
    float shade = exp(-(q.x * q.x / .085 + q.y * q.y / .03)) * .72;
    float w = uWave * uSize, f = 1. - uWave, r = exp(-sq((d - w) * 13.)) * f, tail = smoothstep(w - .75, w, d) * step(d, w) * f * .35;
    float glow = exp(-d * d / (uK * uK * .20)) * .30;
    float a = (r * .85 + tail + glow) * uAlpha, s = shade * uAlpha;
    vec3 c = vec3(.16,.62,1.) * a;
    gl_FragColor = lit(c, max(s, a * .2));
  }`,Le=`attribute vec3 aT; uniform float uLift; varying float vS; varying float vW; varying float vUp;
  void main(){ vS = aT.x; vW = aT.y; vUp = aT.z; gl_Position = projectionMatrix * viewMatrix * vec4(position + vec3(0., aT.z * uLift, 0.), 1.); gl_Position.z -= .035 * gl_Position.w; }`,qe=`
  float sq(float x){ return x * x; }
  vec4 lit(vec3 c, float a){ c = clamp(c, 0., 1.); return vec4(c, clamp(max(a, max(c.r, max(c.g, c.b))), 0., 1.)); }
  uniform float uHead, uTime, uAlpha, uLength, uUpper; varying float vS; varying float vW; varying float vUp;
  void main(){
    float back = uHead - vS; if (back < 0.) discard;
    float w = abs(vW), core = smoothstep(.34, .16, w), halo = exp(-w * w * 5.) * smoothstep(1., .6, w);
    float flow = pow(.5 + .5 * cos((vS * .55 + uTime * .75) * 6.2832), 12.);
    float hot = exp(-back * 1.1), far = mix(exp(-back * .12), 1., .28);
    vec3 col = mix(vec3(.28,.78,1.), vec3(.50,1.,.92), vUp);
    vec3 c = col * (core * (.75 + flow) + halo * (.22 + .5 * flow + .5 * hot)) + vec3(1.) * core * (.5 * hot + .3 * flow);
    float a = uAlpha * far * smoothstep(0., .25, back) * mix(1., .8 * uUpper, vUp);
    gl_FragColor = lit(c * a, a * core * .4);
  }`,Ue=`uniform vec3 uPos; uniform float uTop, uWidth; varying vec2 vP;
  void main(){ vP = position.xy; vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
    gl_Position = projectionMatrix * viewMatrix * vec4(uPos + right * position.x * uWidth + vec3(0., position.y * uTop, 0.), 1.); gl_Position.z -= .05 * gl_Position.w; }`,je=`
  float sq(float x){ return x * x; }
  vec4 lit(vec3 c, float a){ c = clamp(c, 0., 1.); return vec4(c, clamp(max(a, max(c.r, max(c.g, c.b))), 0., 1.)); }
  uniform float uTime, uAlpha, uTop; varying vec2 vP;
  void main(){ float x = abs(vP.x), core = exp(-x * x * 160.), halo = exp(-x * x * 9.) * (1. - x);
    float up = fract(vP.y * uTop * 1.4 - uTime * 1.1), pulse = exp(-sq((up - .5) * 6.));
    float ends = smoothstep(0., .10, vP.y) * smoothstep(1., .9, vP.y);
    vec3 c = vec3(.35,.82,1.) * (core * (.35 + .9 * pulse) + halo * (.06 + .16 * pulse)) + vec3(.8) * core * pulse * .5;
    float a = uAlpha * ends; gl_FragColor = lit(c * a, core * a * .15); }`,Ve=`attribute float aS; uniform float uHead, uLift, uPx, uTime; varying float vOn; varying float vHot;
  void main(){ float back = uHead - aS; vOn = smoothstep(0., .15, back); vHot = vOn * exp(-max(back, 0.) * 1.3);
    gl_Position = projectionMatrix * viewMatrix * vec4(position.x, position.y + uLift, position.z, 1.); gl_Position.z -= .04 * gl_Position.w;
    gl_PointSize = uPx * (.20 + .34 * vHot) * vOn + .001; }`,We=`
  float sq(float x){ return x * x; }
  vec4 lit(vec3 c, float a){ c = clamp(c, 0., 1.); return vec4(c, clamp(max(a, max(c.r, max(c.g, c.b))), 0., 1.)); }
  uniform float uAlpha; varying float vOn; varying float vHot;
  void main(){ float r = length(gl_PointCoord - .5) * 2.; if (r > 1. || vOn < .01) discard;
    float dotc = smoothstep(.36, .22, r), ring = exp(-sq((r - .72) * 9.)), a = uAlpha * vOn;
    vec3 c = mix(vec3(.49,.96,.92), vec3(1.), vHot) * (dotc + ring * (.35 + .65 * vHot)); gl_FragColor = lit(c * a, dotc * a * .6); }`,De=`attribute vec4 aCard; uniform vec3 uFrom; uniform float uLift, uScale; varying vec2 vUv; varying float vA; varying float vFlash;
  uniform vec4 uCard[3]; uniform vec2 uPlace[3]; uniform vec2 uCell[3];
  void main(){ int i = int(aCard.z + .5); vec4 c = uCard[i]; vec2 q = aCard.xy;
    vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
    vec3 to = vec3(uPlace[i].x, uLift + .62 * uScale, uPlace[i].y); vec3 p = mix(c.w > .5 ? uFrom : to, to, c.x);
    p += (right * q.x * 1.2 + up * q.y) * .46 * uScale * mix(.06, 1., c.x);
    vUv = (uCell[i] + vec2(q.x * .5 + .5, .5 - q.y * .5)) / 4.; vUv.y = 1. - vUv.y; vA = c.y; vFlash = c.z;
    gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); gl_Position.z -= .08 * gl_Position.w; }`,Re=`
  float sq(float x){ return x * x; }
  vec4 lit(vec3 c, float a){ c = clamp(c, 0., 1.); return vec4(c, clamp(max(a, max(c.r, max(c.g, c.b))), 0., 1.)); }
  uniform sampler2D uMap; varying vec2 vUv; varying float vA; varying float vFlash;
  void main(){ if (vA < .004) discard; vec2 g = fract(vUv * 4.); vec2 e = min(g, 1. - g); float b = min(e.x * 1.2, e.y);
    vec3 c = texture2D(uMap, vUv).rgb; c = mix(vec3(.55,.9,1.), c, smoothstep(.012, .03, b)); c += vec3(.35,.6,.8) * vFlash;
    gl_FragColor = vec4(c, vA); 
    #include <colorspace_fragment>
  }`,K={transparent:!0,depthWrite:!1,depthTest:!0,blending:Me,blendSrc:ye,blendDst:we,side:X,toneMapped:!1};function Be({scene:H,mesh:L,photos:ee,spread:ce,tier:N,settled:ae,retiring:te,onTooSlow:ve,onRetired:me,onError:oe}){const u=x.useMemo(()=>pe(H.route),[H.route]),B=x.useRef(null),Y=x.useMemo(()=>new Float32Array(se*16),[]),r=x.useMemo(()=>{const o=new _;o.setAttribute("position",new g(L.position,3)),o.setAttribute("aNormal",new g(L.normal,4,!0)),o.setAttribute("aInfo",new g(L.info,4)),o.setIndex(new g(L.index,1));const s=u.count,A=new Float32Array(s*4*3),a=new Float32Array(s*4*3),S=[];for(let t=0;t<2;t++)for(let n=0;n<s;n++){const v=Math.max(0,n-1),d=Math.min(s-1,n+1),b=u.x[d]-u.x[v],p=u.z[d]-u.z[v],P=Math.hypot(b,p)||1,h=t?.075:.095;for(let c=0;c<2;c++){const ue=(t*s+n)*2+c,Z=c?1:-1;A.set([u.x[n]-p/P*h*Z,t?.03:F-.012,u.z[n]+b/P*h*Z],ue*3),a.set([n*u.step,Z,t],ue*3)}if(n<s-1){const c=(t*s+n)*2;S.push(c,c+1,c+2,c+1,c+3,c+2)}}const y=new _;y.setAttribute("position",new g(A,3)),y.setAttribute("aT",new g(a,3)),y.setIndex(S);const M=new _;M.setAttribute("position",new g(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),M.setIndex([0,1,2,0,2,3]);const w=new _;w.setAttribute("position",new g(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,1,0]),3)),w.setIndex([0,1,2,0,2,3]);const T=xe.map(([t,n,v],d)=>{const b=Math.round(t/30);let p=0,P=1/0;for(let h=0;h<s;h++){const c=Math.hypot(u.x[h]-n,u.z[h]-v)+Math.abs(h/s-b/Math.max(1,H.route.length))*2.5;c<P&&(P=c,p=h)}return{s:p*u.step,x:n,z:v,cell:d}}),C=new _;C.setAttribute("position",new g(Float32Array.from(T.flatMap(t=>[t.x,.04,t.z])),3)),C.setAttribute("aS",new g(Float32Array.from(T.map(t=>t.s)),1));const i=new _,q=[],U=[],m=[];for(let t=0;t<3;t++)[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([n,v])=>{q.push(n,v,t,0),U.push(0,0,0)}),m.push(t*4,t*4+1,t*4+2,t*4,t*4+2,t*4+3);i.setAttribute("position",new g(Float32Array.from(U),3)),i.setAttribute("aCard",new g(Float32Array.from(q),4)),i.setIndex(m);const e=new ge(ee);e.colorSpace=he,e.generateMipmaps=!0,e.minFilter=be,e.needsUpdate=!0;const f={body:{uBones:{value:Y},uView:{value:new I},uTime:{value:0},uAlpha:{value:1},uScan:{value:0},uBase:{value:F},uK:{value:1.6}},ground:{uPos:{value:new I},uSize:{value:2},uK:{value:1.6},uWave:{value:0},uAlpha:{value:0},uDir:{value:new J(1,0)}},trail:{uHead:{value:0},uTime:{value:0},uAlpha:{value:0},uLift:{value:0},uLength:{value:u.length},uUpper:{value:1}},beam:{uPos:{value:new I},uTop:{value:1},uWidth:{value:.11},uTime:{value:0},uAlpha:{value:0}},nodes:{uHead:{value:0},uLift:{value:0},uPx:{value:40},uTime:{value:0},uAlpha:{value:0}},card:{uMap:{value:e},uFrom:{value:new I},uLift:{value:0},uScale:{value:1},uCard:{value:[0,1,2].map(()=>new Pe)},uPlace:{value:[0,1,2].map(()=>new J)},uCell:{value:[0,1,2].map(()=>new J)}}},j={body:new O({vertexShader:Te,fragmentShader:Ce,uniforms:f.body,side:X,transparent:!0,toneMapped:!1}),ground:new O({vertexShader:_e,fragmentShader:Oe,uniforms:f.ground,...K,depthTest:!1}),trail:new O({vertexShader:Le,fragmentShader:qe,uniforms:f.trail,...K}),beam:new O({vertexShader:Ue,fragmentShader:je,uniforms:f.beam,...K}),nodes:new O({vertexShader:Ve,fragmentShader:We,uniforms:f.nodes,...K}),card:new O({vertexShader:De,fragmentShader:Re,uniforms:f.card,transparent:!0,depthWrite:!1,side:X,toneMapped:!1})};return{G:{body:o,trail:y,quad:M,beam:w,nodes:C,card:i},U:f,M:j,shots:[...T].sort((t,n)=>t.s-n.s),map:e}},[L,ee,u,H.route.length,Y]);x.useEffect(()=>()=>{Object.values(r.G).forEach(o=>o.dispose()),Object.values(r.M).forEach(o=>o.dispose()),r.map.dispose(),W.value[3]=D.value[3]=R.presence=0},[r]);const k=V(o=>o.invalidate),fe=x.useRef({time:0,s:.8,gait:0,age:0,burst:-1,gone:0}),l=x.useMemo(()=>({x:0,z:0,hx:1,hz:0}),[]),de=x.useMemo(()=>new Ae(N==="high"?30:60,ae?24:72),[N,ae]),$=x.useRef(0),re=x.useRef(!1),ie=V(o=>o.gl),ne=V(o=>o.scene),le=V(o=>o.camera);x.useLayoutEffect(()=>{let o=!0;const s=()=>{o&&(re.current=!0,k())};return ie.compileAsync(B.current,le,ne).then(s,s),()=>{o=!1}},[ie,le,ne,r,k]),Se(({camera:o,gl:s},A)=>{if(!re.current)return;const a=fe.current,S=ce.current,y=1,M=Math.max(0,Math.min(1,(S-.12)/.5)),w=Math.min(A,.05);B.current&&(B.current.visible=y>.002);const T=performance.now();if(!te&&$.current&&de.push(T-$.current)){ve();return}if(te&&(a.gone+=Math.min(A,.25)/.6)>=1){me();return}$.current=T;const C=o.zoom,i=Math.max(2.7,56/(C*.7));a.time+=w,a.age+=w,a.s+=E*w,a.gait+=w*ze(E/i),a.s>u.length-.4&&(a.s=.4,a.age=0);const q=Math.min(1,a.age/1.1,1-a.gone),U=Math.min(1,Math.max(0,(u.length-.4-a.s)/E/.9)),m=Math.min(q,U)*y;u.at(a.s,l),Fe(Y,l,F,i,a.gait,E/i,a.time);const e=r.U,f=Q.from+(Q.to-Q.from)*S;e.body.uTime.value=a.time,e.body.uK.value=i,e.body.uScan.value=-.04+.62*Math.min(q,U),e.body.uAlpha.value=y,o.getWorldDirection(e.body.uView.value).negate();const j=a.time/2.1%1;e.ground.uPos.value.set(l.x,F-.01,l.z),e.ground.uSize.value=1.05*i,e.ground.uK.value=i,e.ground.uWave.value=j,e.ground.uAlpha.value=m,e.ground.uDir.value.set(l.hx,l.hz),R.x=l.x,R.z=l.z,R.height=F+.42*i,R.presence=m,S>.9?a.burst=-1:a.burst<0&&S<.42?a.burst=0:a.burst>=0&&(a.burst+=w);const t=a.burst>=0&&a.burst<1.9?a.burst/1.9:-1;W.value[0]=l.x,W.value[1]=l.z,W.value[2]=t>=0?15*(1-Math.pow(1-t,1.6)):j*1.05*i,W.value[3]=t>=0?1.5*Math.pow(1-t,.8)*m:N==="high"?(1-j)*m:0,D.value[0]=l.x,D.value[1]=l.z,D.value[2]=.46*i,D.value[3]=m,e.trail.uHead.value=a.s,e.trail.uTime.value=a.time,e.trail.uAlpha.value=m,e.trail.uLift.value=f,e.trail.uUpper.value=M;const n=F+.4*i;e.beam.uPos.value.set(l.x,n,l.z),e.beam.uTop.value=Math.max(.01,f-n),e.beam.uTime.value=a.time,e.beam.uAlpha.value=m*M,e.nodes.uHead.value=a.s,e.nodes.uLift.value=f,e.nodes.uPx.value=C*s.getPixelRatio()*Math.max(1,i/2.7),e.nodes.uAlpha.value=m*(.35+.65*M),e.card.uFrom.value.set(l.x+l.hx*.3*i,F+.36*i,l.z+l.hz*.3*i),e.card.uLift.value=f,e.card.uScale.value=Math.min(2,i/2.7)*1.3;for(let d=0;d<3;d++)e.card.uCard.value[d].set(0,0,0,0);let v=0;for(let d=r.shots.length-1;d>=0&&v<3;d--){const b=r.shots[d],p=(a.s-b.s)/E;if(p<0||p>4.6)continue;const P=Math.min(1,p/1.25),h=1-Math.pow(1-P,4);e.card.uCard.value[v].set(h,Math.min(1,p/.18)*(1-Math.max(0,Math.min(1,(p-3.6)/1)))*m*M,Math.max(0,1-p/.5),1),e.card.uPlace.value[v].set(b.x,b.z),e.card.uCell.value[v].set(b.cell%4,Math.floor(b.cell/4)),v++}});const G=V(o=>o.gl);return x.useEffect(()=>{const o=G.debug.onShaderError;return G.debug.onShaderError=(s,A)=>{console.warn("VimRobo: robot shader rejected",s.getProgramInfoLog(A)),oe()},k(),()=>{G.debug.onShaderError=o}},[G,k,oe]),z.jsxs("group",{ref:B,visible:!1,children:[z.jsx("mesh",{geometry:r.G.quad,material:r.M.ground,frustumCulled:!1,renderOrder:20}),z.jsx("mesh",{geometry:r.G.trail,material:r.M.trail,frustumCulled:!1,renderOrder:21}),z.jsx("points",{geometry:r.G.nodes,material:r.M.nodes,frustumCulled:!1,renderOrder:22}),z.jsx("mesh",{geometry:r.G.body,material:r.M.body,frustumCulled:!1,renderOrder:23}),z.jsx("mesh",{geometry:r.G.beam,material:r.M.beam,frustumCulled:!1,renderOrder:24}),z.jsx("mesh",{geometry:r.G.card,material:r.M.card,frustumCulled:!1,renderOrder:25})]})}export{Ie as decodeRobot,Be as default};
