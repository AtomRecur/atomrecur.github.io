import{r as g,j as P}from"./react-runtime-BFPXi17q.js";import{k as ue,n as se,m as ce}from"./index-CgURJCDv.js";import{d as ve,b as me,R as ie,f as fe,r as H,a as D,u as re,F as de,c as pe,s as xe,p as ge,e as k}from"./FloatingSandbox-prVoa76E.js";import{E as L,Z as x,X as he,f as be,Y as we,a as $,x as ye,V as B,i as U,G as ee,H as Me,J as Ae,K as Se}from"./three-core-CMfvW_U1.js";const G=.95,C=.05,Q={from:.06,to:2.55},Pe=()=>ue("robot",async()=>{const[y,b]=await Promise.all([se("robot/dog.vdg.gz","low"),ce("robot/frames.webp","low")]);return{mesh:ve(y),photos:b}}),ze=`
  uniform mat4 uBones[${ie}];
  attribute vec4 aInfo; attribute vec3 aNormal;
  varying vec3 vN; varying vec3 vL; varying float vAO; varying float vY; flat varying int vMat;
  void main(){
    mat4 b = uBones[int(aInfo.x + .5)];
    vec4 p = b * vec4(position, 1.);
    vN = normalize(mat3(b) * aNormal); vL = position; vAO = aInfo.z / 255.; vMat = int(aInfo.y + .5); vY = p.y;
    gl_Position = projectionMatrix * viewMatrix * p;
    gl_Position.z -= .05 * gl_Position.w;          // stay readable among the recorded points
  }`,Fe=`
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
  }`,Te=`uniform vec3 uPos; uniform float uSize; varying vec2 vP;
  void main(){ vP = position.xy; gl_Position = projectionMatrix * viewMatrix * vec4(uPos + vec3(position.x, 0., position.y) * uSize, 1.); }`,Ce=`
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
  }`,_e=`attribute vec3 aT; uniform float uLift; varying float vS; varying float vW; varying float vUp;
  void main(){ vS = aT.x; vW = aT.y; vUp = aT.z; gl_Position = projectionMatrix * viewMatrix * vec4(position + vec3(0., aT.z * uLift, 0.), 1.); gl_Position.z -= .035 * gl_Position.w; }`,Oe=`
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
  }`,qe=`uniform vec3 uPos; uniform float uTop, uWidth; varying vec2 vP;
  void main(){ vP = position.xy; vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
    gl_Position = projectionMatrix * viewMatrix * vec4(uPos + right * position.x * uWidth + vec3(0., position.y * uTop, 0.), 1.); gl_Position.z -= .05 * gl_Position.w; }`,Le=`
  float sq(float x){ return x * x; }
  vec4 lit(vec3 c, float a){ c = clamp(c, 0., 1.); return vec4(c, clamp(max(a, max(c.r, max(c.g, c.b))), 0., 1.)); }
  uniform float uTime, uAlpha, uTop; varying vec2 vP;
  void main(){ float x = abs(vP.x), core = exp(-x * x * 160.), halo = exp(-x * x * 9.) * (1. - x);
    float up = fract(vP.y * uTop * 1.4 - uTime * 1.1), pulse = exp(-sq((up - .5) * 6.));
    float ends = smoothstep(0., .10, vP.y) * smoothstep(1., .9, vP.y);
    vec3 c = vec3(.35,.82,1.) * (core * (.35 + .9 * pulse) + halo * (.06 + .16 * pulse)) + vec3(.8) * core * pulse * .5;
    float a = uAlpha * ends; gl_FragColor = lit(c * a, core * a * .15); }`,Ue=`attribute float aS; uniform float uHead, uLift, uPx, uTime; varying float vOn; varying float vHot;
  void main(){ float back = uHead - aS; vOn = smoothstep(0., .15, back); vHot = vOn * exp(-max(back, 0.) * 1.3);
    gl_Position = projectionMatrix * viewMatrix * vec4(position.x, position.y + uLift, position.z, 1.); gl_Position.z -= .04 * gl_Position.w;
    gl_PointSize = uPx * (.20 + .34 * vHot) * vOn + .001; }`,je=`
  float sq(float x){ return x * x; }
  vec4 lit(vec3 c, float a){ c = clamp(c, 0., 1.); return vec4(c, clamp(max(a, max(c.r, max(c.g, c.b))), 0., 1.)); }
  uniform float uAlpha; varying float vOn; varying float vHot;
  void main(){ float r = length(gl_PointCoord - .5) * 2.; if (r > 1. || vOn < .01) discard;
    float dotc = smoothstep(.36, .22, r), ring = exp(-sq((r - .72) * 9.)), a = uAlpha * vOn;
    vec3 c = mix(vec3(.49,.96,.92), vec3(1.), vHot) * (dotc + ring * (.35 + .65 * vHot)); gl_FragColor = lit(c * a, dotc * a * .6); }`,Re=`attribute vec4 aCard; uniform vec3 uFrom; uniform float uLift, uScale; varying vec2 vUv; varying float vA; varying float vFlash;
  uniform vec4 uCard[3]; uniform vec2 uPlace[3]; uniform vec2 uCell[3];
  void main(){ int i = int(aCard.z + .5); vec4 c = uCard[i]; vec2 q = aCard.xy;
    vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
    vec3 to = vec3(uPlace[i].x, uLift + .62 * uScale, uPlace[i].y); vec3 p = mix(c.w > .5 ? uFrom : to, to, c.x);
    p += (right * q.x * 1.2 + up * q.y) * .46 * uScale * mix(.06, 1., c.x);
    vUv = (uCell[i] + vec2(q.x * .5 + .5, .5 - q.y * .5)) / 4.; vUv.y = 1. - vUv.y; vA = c.y; vFlash = c.z;
    gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); gl_Position.z -= .08 * gl_Position.w; }`,Ve=`
  float sq(float x){ return x * x; }
  vec4 lit(vec3 c, float a){ c = clamp(c, 0., 1.); return vec4(c, clamp(max(a, max(c.r, max(c.g, c.b))), 0., 1.)); }
  uniform sampler2D uMap; varying vec2 vUv; varying float vA; varying float vFlash;
  void main(){ if (vA < .004) discard; vec2 g = fract(vUv * 4.); vec2 e = min(g, 1. - g); float b = min(e.x * 1.2, e.y);
    vec3 c = texture2D(uMap, vUv).rgb; c = mix(vec3(.55,.9,1.), c, smoothstep(.012, .03, b)); c += vec3(.35,.6,.8) * vFlash;
    gl_FragColor = vec4(c, vA); 
    #include <colorspace_fragment>
  }`,K={transparent:!0,depthWrite:!1,depthTest:!0,blending:Se,blendSrc:Ae,blendDst:Me,side:ee,toneMapped:!1};function Ee({scene:y,mesh:b,photos:j,spread:N,tier:z,onTooSlow:R,onError:ae}){const u=g.useMemo(()=>me(y.route),[y.route]),Y=g.useRef(null),J=g.useMemo(()=>new Float32Array(ie*16),[]),i=g.useMemo(()=>{const l=new L;l.setAttribute("position",new x(b.position,3)),l.setAttribute("aNormal",new x(b.normal,4,!0)),l.setAttribute("aInfo",new x(b.info,4)),l.setIndex(new x(b.index,1));const c=u.count,_=new Float32Array(c*4*3),t=new Float32Array(c*4*3),F=[];for(let a=0;a<2;a++)for(let r=0;r<c;r++){const v=Math.max(0,r-1),d=Math.min(c-1,r+1),w=u.x[d]-u.x[v],p=u.z[d]-u.z[v],T=Math.hypot(w,p)||1,h=a?.075:.095;for(let s=0;s<2;s++){const oe=(a*c+r)*2+s,Z=s?1:-1;_.set([u.x[r]-p/T*h*Z,a?.03:C-.012,u.z[r]+w/T*h*Z],oe*3),t.set([r*u.step,Z,a],oe*3)}if(r<c-1){const s=(a*c+r)*2;F.push(s,s+1,s+2,s+1,s+3,s+2)}}const A=new L;A.setAttribute("position",new x(_,3)),A.setAttribute("aT",new x(t,3)),A.setIndex(F);const S=new L;S.setAttribute("position",new x(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),S.setIndex([0,1,2,0,2,3]);const M=new L;M.setAttribute("position",new x(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,1,0]),3)),M.setIndex([0,1,2,0,2,3]);const O=fe.map(([a,r,v],d)=>{const w=Math.round(a/30);let p=0,T=1/0;for(let h=0;h<c;h++){const s=Math.hypot(u.x[h]-r,u.z[h]-v)+Math.abs(h/c-w/Math.max(1,y.route.length))*2.5;s<T&&(T=s,p=h)}return{s:p*u.step,x:r,z:v,cell:d}}),q=new L;q.setAttribute("position",new x(Float32Array.from(O.flatMap(a=>[a.x,.04,a.z])),3)),q.setAttribute("aS",new x(Float32Array.from(O.map(a=>a.s)),1));const o=new L,V=[],E=[],m=[];for(let a=0;a<3;a++)[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([r,v])=>{V.push(r,v,a,0),E.push(0,0,0)}),m.push(a*4,a*4+1,a*4+2,a*4,a*4+2,a*4+3);o.setAttribute("position",new x(Float32Array.from(E),3)),o.setAttribute("aCard",new x(Float32Array.from(V),4)),o.setIndex(m);const e=new he(j);e.colorSpace=be,e.generateMipmaps=!0,e.minFilter=we,e.needsUpdate=!0;const f={body:{uBones:{value:J},uView:{value:new B},uTime:{value:0},uAlpha:{value:1},uScan:{value:0},uBase:{value:C},uK:{value:1.6}},ground:{uPos:{value:new B},uSize:{value:2},uK:{value:1.6},uWave:{value:0},uAlpha:{value:0},uDir:{value:new $(1,0)}},trail:{uHead:{value:0},uTime:{value:0},uAlpha:{value:0},uLift:{value:0},uLength:{value:u.length},uUpper:{value:1}},beam:{uPos:{value:new B},uTop:{value:1},uWidth:{value:.11},uTime:{value:0},uAlpha:{value:0}},nodes:{uHead:{value:0},uLift:{value:0},uPx:{value:40},uTime:{value:0},uAlpha:{value:0}},card:{uMap:{value:e},uFrom:{value:new B},uLift:{value:0},uScale:{value:1},uCard:{value:[0,1,2].map(()=>new ye)},uPlace:{value:[0,1,2].map(()=>new $)},uCell:{value:[0,1,2].map(()=>new $)}}},W={body:new U({vertexShader:ze,fragmentShader:Fe,uniforms:f.body,side:ee,transparent:!0,toneMapped:!1}),ground:new U({vertexShader:Te,fragmentShader:Ce,uniforms:f.ground,...K,depthTest:!1}),trail:new U({vertexShader:_e,fragmentShader:Oe,uniforms:f.trail,...K}),beam:new U({vertexShader:qe,fragmentShader:Le,uniforms:f.beam,...K}),nodes:new U({vertexShader:Ue,fragmentShader:je,uniforms:f.nodes,...K}),card:new U({vertexShader:Re,fragmentShader:Ve,uniforms:f.card,transparent:!0,depthWrite:!1,side:ee,toneMapped:!1})};return{G:{body:l,trail:A,quad:S,beam:M,nodes:q,card:o},U:f,M:W,shots:[...O].sort((a,r)=>a.s-r.s),map:e}},[b,j,u,y.route.length,J]);g.useEffect(()=>()=>{Object.values(i.G).forEach(l=>l.dispose()),Object.values(i.M).forEach(l=>l.dispose()),i.map.dispose(),H.value[3]=D.value[3]=k.presence=0},[i]);const te=re(l=>l.invalidate),ne=g.useRef({time:0,s:.8,gait:0,age:0,burst:-1}),n=g.useMemo(()=>({x:0,z:0,hx:1,hz:0}),[]),le=g.useMemo(()=>new de(z==="high"?30:60),[z]),X=g.useRef(0);pe(({camera:l,gl:c},_)=>{const t=ne.current,F=N.current,A=1,S=Math.max(0,Math.min(1,(F-.12)/.5)),M=Math.min(_,.05);Y.current&&(Y.current.visible=A>.002);const O=performance.now();if(X.current&&le.push(O-X.current)){R();return}X.current=O;const q=l.zoom,o=Math.max(2.7,56/(q*.7));t.time+=M,t.age+=M,t.s+=G*M,t.gait+=M*xe(G/o),t.s>u.length-.4&&(t.s=.4,t.age=0);const V=Math.min(1,t.age/1.1),E=Math.min(1,Math.max(0,(u.length-.4-t.s)/G/.9)),m=Math.min(V,E)*A;u.at(t.s,n),ge(J,n,C,o,t.gait,G/o,t.time);const e=i.U,f=Q.from+(Q.to-Q.from)*F;e.body.uTime.value=t.time,e.body.uK.value=o,e.body.uScan.value=-.04+.62*Math.min(V,E),e.body.uAlpha.value=A,l.getWorldDirection(e.body.uView.value).negate();const W=t.time/2.1%1;e.ground.uPos.value.set(n.x,C-.01,n.z),e.ground.uSize.value=1.05*o,e.ground.uK.value=o,e.ground.uWave.value=W,e.ground.uAlpha.value=m,e.ground.uDir.value.set(n.hx,n.hz),k.x=n.x,k.z=n.z,k.height=C+.42*o,k.presence=m,F>.9?t.burst=-1:t.burst<0&&F<.42?t.burst=0:t.burst>=0&&(t.burst+=M);const a=t.burst>=0&&t.burst<1.9?t.burst/1.9:-1;H.value[0]=n.x,H.value[1]=n.z,H.value[2]=a>=0?15*(1-Math.pow(1-a,1.6)):W*1.05*o,H.value[3]=a>=0?1.5*Math.pow(1-a,.8)*m:z==="high"?(1-W)*m:0,D.value[0]=n.x,D.value[1]=n.z,D.value[2]=.46*o,D.value[3]=m,e.trail.uHead.value=t.s,e.trail.uTime.value=t.time,e.trail.uAlpha.value=m,e.trail.uLift.value=f,e.trail.uUpper.value=S;const r=C+.4*o;e.beam.uPos.value.set(n.x,r,n.z),e.beam.uTop.value=Math.max(.01,f-r),e.beam.uTime.value=t.time,e.beam.uAlpha.value=m*S,e.nodes.uHead.value=t.s,e.nodes.uLift.value=f,e.nodes.uPx.value=q*c.getPixelRatio()*Math.max(1,o/2.7),e.nodes.uAlpha.value=m*(.35+.65*S),e.card.uFrom.value.set(n.x+n.hx*.3*o,C+.36*o,n.z+n.hz*.3*o),e.card.uLift.value=f,e.card.uScale.value=Math.min(2,o/2.7)*1.3;for(let d=0;d<3;d++)e.card.uCard.value[d].set(0,0,0,0);let v=0;for(let d=i.shots.length-1;d>=0&&v<3;d--){const w=i.shots[d],p=(t.s-w.s)/G;if(p<0||p>4.6)continue;const T=Math.min(1,p/1.25),h=1-Math.pow(1-T,4);e.card.uCard.value[v].set(h,Math.min(1,p/.18)*(1-Math.max(0,Math.min(1,(p-3.6)/1)))*m*S,Math.max(0,1-p/.5),1),e.card.uPlace.value[v].set(w.x,w.z),e.card.uCell.value[v].set(w.cell%4,Math.floor(w.cell/4)),v++}});const I=re(l=>l.gl);return g.useEffect(()=>{const l=I.debug.onShaderError;return I.debug.onShaderError=(c,_)=>{console.warn("VimRobo: robot shader rejected",c.getProgramInfoLog(_)),ae()},te(),()=>{I.debug.onShaderError=l}},[I,te,ae]),P.jsxs("group",{ref:Y,children:[P.jsx("mesh",{geometry:i.G.quad,material:i.M.ground,frustumCulled:!1,renderOrder:20}),P.jsx("mesh",{geometry:i.G.trail,material:i.M.trail,frustumCulled:!1,renderOrder:21}),P.jsx("points",{geometry:i.G.nodes,material:i.M.nodes,frustumCulled:!1,renderOrder:22}),P.jsx("mesh",{geometry:i.G.body,material:i.M.body,frustumCulled:!1,renderOrder:23}),P.jsx("mesh",{geometry:i.G.beam,material:i.M.beam,frustumCulled:!1,renderOrder:24}),P.jsx("mesh",{geometry:i.G.card,material:i.M.card,frustumCulled:!1,renderOrder:25})]})}function Ge(y){const{onError:b}=y,[j,N]=g.useState(null);return g.useEffect(()=>{let z=!0;return Pe().then(R=>{z&&N(R)}).catch(R=>{console.warn("VimRobo: continuing without the robot",R),z&&b()}),()=>{z=!1}},[b]),j?P.jsx(Ee,{...y,...j}):null}export{Ge as default};
