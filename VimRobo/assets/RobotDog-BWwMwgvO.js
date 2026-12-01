import{r as d,j as A}from"./react-runtime-BFPXi17q.js";import{j as ue,k as le,n as se}from"./index-CFDhCOvk.js";import{d as ve,b as ce,R as re,r as O,a as L,u as oe,F as me,c as de,s as fe,p as pe}from"./FloatingSandbox-DqBEjiWc.js";import{H as j,J as m,E as ge,f as he,Z as xe,a as Z,x as we,V as B,i as R,G as X,_ as be,$ as ye,a0 as Me}from"./three-core-Rl9pHe87.js";const Ae=[[0,-5.4706,-.8824],[522,-5.9387,.4254],[1044,-7.5577,.8],[1566,-7.3947,2.318],[2089,-5.7123,2.4508],[2611,-3.9685,2.3884],[3133,-2.2348,2.3121],[4700,2.7954,2.1888],[6267,7.171,1.6891],[7833,7.353,-2.2272],[9400,4.2934,-1.1974],[10967,3.1988,2.1876],[12534,-1.3868,2.3201],[14100,-6.6116,2.526],[15145,-7.3786,.6033],[16190,-5.4684,-.8818]],k=.95,V=.05,Q={from:.06,to:2.55},Se=()=>ue("robot",async()=>{const[w,h]=await Promise.all([le("robot/dog.vdg.gz","low"),se("robot/frames.webp","low")]);return{mesh:ve(w),photos:h}}),Pe=`
  uniform mat4 uBones[${re}];
  attribute vec4 aInfo; attribute vec3 aNormal;
  varying vec3 vN; varying vec3 vL; varying float vAO; varying float vY; flat varying int vMat;
  void main(){
    mat4 b = uBones[int(aInfo.x + .5)];
    vec4 p = b * vec4(position, 1.);
    vN = normalize(mat3(b) * aNormal); vL = position; vAO = aInfo.z / 255.; vMat = int(aInfo.y + .5); vY = p.y;
    gl_Position = projectionMatrix * viewMatrix * p;
    gl_Position.z -= .05 * gl_Position.w;          // stay readable among the recorded points
  }`,ze=`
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
    c += vec3(.25,.62,1.) * (pow(max(dot(n, rim), 0.), 2.) * .28 + pow(1. - nv, 3.) * .55) * ao;
    if (vMat == 4 && vL.z > .034) c += vec3(.8,.95,1.) * 1.6;
    if (vMat == 3) c += vec3(.1,.6,1.) * pow(.5 + .5 * cos(atan(vL.y, vL.x - .289) - uTime * 11.), 8.) * 1.4;
    float band = fract(uTime * .22) * 1.6 - .3, dx = (vL.x + .3) / .62;
    if (vMat == 0) c += vec3(.15,.6,1.) * exp(-pow((dx - band) * 11., 2.)) * .22;      // a soft scan line runs over the shell
    float h = (vY - uBase) / uK, e = uScan - h; if (e < 0.) discard;                   // materialise / dissolve
    float edge = exp(-e * 34.); c = mix(c, vec3(.35,.82,1.), clamp(exp(-e * 11.) * .8, 0., 1.)) + vec3(.5,.9,1.) * edge;
    gl_FragColor = vec4(c, uAlpha);
    #include <colorspace_fragment>
  }`,Fe=`uniform vec3 uPos; uniform float uSize; varying vec2 vP;
  void main(){ vP = position.xy; gl_Position = projectionMatrix * viewMatrix * vec4(uPos + vec3(position.x, 0., position.y) * uSize, 1.); }`,Te=`uniform float uK, uSize, uWave, uAlpha; uniform vec2 uDir; varying vec2 vP;
  void main(){
    vec2 p = vP * uSize; float d = length(p); if (d > uSize) discard;
    vec2 q = vec2(dot(p, uDir), dot(p, vec2(-uDir.y, uDir.x))) / uK;
    float shade = exp(-(q.x * q.x / .085 + q.y * q.y / .03)) * .72;
    float w = uWave * uSize, f = 1. - uWave, r = exp(-pow((d - w) * 13., 2.)) * f, tail = smoothstep(w - .75, w, d) * step(d, w) * f * .35;
    float glow = exp(-d * d / (uK * uK * .20)) * .30;
    float a = (r * .85 + tail + glow) * uAlpha, s = shade * uAlpha;
    vec3 c = vec3(.16,.62,1.) * a;
    gl_FragColor = vec4(c, max(s, a * .2));
  }`,Ce=`attribute vec3 aT; uniform float uLift; varying float vS; varying float vW; varying float vUp;
  void main(){ vS = aT.x; vW = aT.y; vUp = aT.z; gl_Position = projectionMatrix * viewMatrix * vec4(position + vec3(0., aT.z * uLift, 0.), 1.); gl_Position.z -= .035 * gl_Position.w; }`,_e=`uniform float uHead, uTime, uAlpha, uLength; varying float vS; varying float vW; varying float vUp;
  void main(){
    float back = uHead - vS; if (back < 0.) discard;
    float w = abs(vW), core = smoothstep(.34, .16, w), halo = exp(-w * w * 5.) * smoothstep(1., .6, w);
    float flow = pow(.5 + .5 * cos((vS * .55 + uTime * .75) * 6.2832), 12.);
    float hot = exp(-back * 1.1), far = mix(exp(-back * .12), 1., .28);
    vec3 col = mix(vec3(.28,.78,1.), vec3(.50,1.,.92), vUp);
    vec3 c = col * (core * (.75 + flow) + halo * (.22 + .5 * flow + .5 * hot)) + vec3(1.) * core * (.5 * hot + .3 * flow);
    float a = uAlpha * far * smoothstep(0., .25, back) * mix(1., .8, vUp);
    gl_FragColor = vec4(c * a, a * core * .4);
  }`,Oe=`uniform vec3 uPos; uniform float uTop, uWidth; varying vec2 vP;
  void main(){ vP = position.xy; vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
    gl_Position = projectionMatrix * viewMatrix * vec4(uPos + right * position.x * uWidth + vec3(0., position.y * uTop, 0.), 1.); gl_Position.z -= .05 * gl_Position.w; }`,Le=`uniform float uTime, uAlpha, uTop; varying vec2 vP;
  void main(){ float x = abs(vP.x), core = exp(-x * x * 160.), halo = exp(-x * x * 9.) * (1. - x);
    float up = fract(vP.y * uTop * 1.4 - uTime * 1.1), pulse = exp(-pow((up - .5) * 6., 2.));
    float ends = smoothstep(0., .10, vP.y) * smoothstep(1., .9, vP.y);
    vec3 c = vec3(.35,.82,1.) * (core * (.35 + .9 * pulse) + halo * (.06 + .16 * pulse)) + vec3(.8) * core * pulse * .5;
    float a = uAlpha * ends; gl_FragColor = vec4(c * a, core * a * .15); }`,je=`attribute float aS; uniform float uHead, uLift, uPx, uTime; varying float vOn; varying float vHot;
  void main(){ float back = uHead - aS; vOn = smoothstep(0., .15, back); vHot = vOn * exp(-max(back, 0.) * 1.3);
    gl_Position = projectionMatrix * viewMatrix * vec4(position.x, position.y + uLift, position.z, 1.); gl_Position.z -= .04 * gl_Position.w;
    gl_PointSize = uPx * (.20 + .34 * vHot) * vOn + .001; }`,Re=`uniform float uAlpha; varying float vOn; varying float vHot;
  void main(){ float r = length(gl_PointCoord - .5) * 2.; if (r > 1. || vOn < .01) discard;
    float dotc = smoothstep(.36, .22, r), ring = exp(-pow((r - .72) * 9., 2.)), a = uAlpha * vOn;
    vec3 c = mix(vec3(.49,.96,.92), vec3(1.), vHot) * (dotc + ring * (.35 + .65 * vHot)); gl_FragColor = vec4(c * a, dotc * a * .6); }`,Ve=`attribute vec4 aCard; uniform vec3 uFrom; uniform float uLift, uScale; varying vec2 vUv; varying float vA; varying float vFlash;
  uniform vec4 uCard[3]; uniform vec2 uPlace[3]; uniform vec2 uCell[3];
  void main(){ int i = int(aCard.z + .5); vec4 c = uCard[i]; vec2 q = aCard.xy;
    vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
    vec3 to = vec3(uPlace[i].x, uLift + .62 * uScale, uPlace[i].y); vec3 p = mix(c.w > .5 ? uFrom : to, to, c.x);
    p += (right * q.x * 1.2 + up * q.y) * .46 * uScale * mix(.06, 1., c.x);
    vUv = (uCell[i] + vec2(q.x * .5 + .5, .5 - q.y * .5)) / 4.; vUv.y = 1. - vUv.y; vA = c.y; vFlash = c.z;
    gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); gl_Position.z -= .08 * gl_Position.w; }`,Ue=`uniform sampler2D uMap; varying vec2 vUv; varying float vA; varying float vFlash;
  void main(){ if (vA < .004) discard; vec2 g = fract(vUv * 4.); vec2 e = min(g, 1. - g); float b = min(e.x * 1.2, e.y);
    vec3 c = texture2D(uMap, vUv).rgb; c = mix(vec3(.55,.9,1.), c, smoothstep(.012, .03, b)); c += vec3(.35,.6,.8) * vFlash;
    gl_FragColor = vec4(c, vA); 
    #include <colorspace_fragment>
  }`,K={transparent:!0,depthWrite:!1,depthTest:!0,blending:Me,blendSrc:ye,blendDst:be,side:X,toneMapped:!1};function Ee({scene:w,mesh:h,photos:U,spread:N,tier:S,onTooSlow:E,onError:ee}){const u=d.useMemo(()=>ce(w.route),[w.route]),Y=d.useRef(null),$=d.useMemo(()=>new Float32Array(re*16),[]),r=d.useMemo(()=>{const i=new j;i.setAttribute("position",new m(h.position,3)),i.setAttribute("aNormal",new m(h.normal,4,!0)),i.setAttribute("aInfo",new m(h.info,4)),i.setIndex(new m(h.index,1));const v=u.count,F=new Float32Array(v*4*3),o=new Float32Array(v*4*3),W=[];for(let a=0;a<2;a++)for(let t=0;t<v;t++){const c=Math.max(0,t-1),g=Math.min(v-1,t+1),_=u.x[g]-u.x[c],z=u.z[g]-u.z[c],D=Math.hypot(_,z)||1,y=a?.075:.095;for(let s=0;s<2;s++){const te=(a*v+t)*2+s,J=s?1:-1;F.set([u.x[t]-z/D*y*J,a?.03:V-.012,u.z[t]+_/D*y*J],te*3),o.set([t*u.step,J,a],te*3)}if(t<v-1){const s=(a*v+t)*2;W.push(s,s+1,s+2,s+1,s+3,s+2)}}const b=new j;b.setAttribute("position",new m(F,3)),b.setAttribute("aT",new m(o,3)),b.setIndex(W);const M=new j;M.setAttribute("position",new m(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),M.setIndex([0,1,2,0,2,3]);const T=new j;T.setAttribute("position",new m(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,1,0]),3)),T.setIndex([0,1,2,0,2,3]);const C=Ae.map(([a,t,c],g)=>{const _=Math.round(a/30);let z=0,D=1/0;for(let y=0;y<v;y++){const s=Math.hypot(u.x[y]-t,u.z[y]-c)+Math.abs(y/v-_/Math.max(1,w.route.length))*2.5;s<D&&(D=s,z=y)}return{s:z*u.step,x:t,z:c,cell:g}}),n=new j;n.setAttribute("position",new m(Float32Array.from(C.flatMap(a=>[a.x,.04,a.z])),3)),n.setAttribute("aS",new m(Float32Array.from(C.map(a=>a.s)),1));const P=new j,H=[],x=[],e=[];for(let a=0;a<3;a++)[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([t,c])=>{H.push(t,c,a,0),x.push(0,0,0)}),e.push(a*4,a*4+1,a*4+2,a*4,a*4+2,a*4+3);P.setAttribute("position",new m(Float32Array.from(x),3)),P.setAttribute("aCard",new m(Float32Array.from(H),4)),P.setIndex(e);const f=new ge(U);f.colorSpace=he,f.generateMipmaps=!0,f.minFilter=xe,f.needsUpdate=!0;const p={body:{uBones:{value:$},uView:{value:new B},uTime:{value:0},uAlpha:{value:1},uScan:{value:0},uBase:{value:V},uK:{value:1.6}},ground:{uPos:{value:new B},uSize:{value:2},uK:{value:1.6},uWave:{value:0},uAlpha:{value:0},uDir:{value:new Z(1,0)}},trail:{uHead:{value:0},uTime:{value:0},uAlpha:{value:0},uLift:{value:0},uLength:{value:u.length}},beam:{uPos:{value:new B},uTop:{value:1},uWidth:{value:.11},uTime:{value:0},uAlpha:{value:0}},nodes:{uHead:{value:0},uLift:{value:0},uPx:{value:40},uTime:{value:0},uAlpha:{value:0}},card:{uMap:{value:f},uFrom:{value:new B},uLift:{value:0},uScale:{value:1},uCard:{value:[0,1,2].map(()=>new we)},uPlace:{value:[0,1,2].map(()=>new Z)},uCell:{value:[0,1,2].map(()=>new Z)}}},I={body:new R({vertexShader:Pe,fragmentShader:ze,uniforms:p.body,side:X,transparent:!0,toneMapped:!1}),ground:new R({vertexShader:Fe,fragmentShader:Te,uniforms:p.ground,...K,depthTest:!1}),trail:new R({vertexShader:Ce,fragmentShader:_e,uniforms:p.trail,...K}),beam:new R({vertexShader:Oe,fragmentShader:Le,uniforms:p.beam,...K}),nodes:new R({vertexShader:je,fragmentShader:Re,uniforms:p.nodes,...K}),card:new R({vertexShader:Ve,fragmentShader:Ue,uniforms:p.card,transparent:!0,depthWrite:!1,side:X,toneMapped:!1})};return{G:{body:i,trail:b,quad:M,beam:T,nodes:n,card:P},U:p,M:I,shots:[...C].sort((a,t)=>a.s-t.s),map:f}},[h,U,u,w.route.length,$]);d.useEffect(()=>()=>{Object.values(r.G).forEach(i=>i.dispose()),Object.values(r.M).forEach(i=>i.dispose()),r.map.dispose(),O.value[3]=L.value[3]=0},[r]);const ae=oe(i=>i.invalidate),ie=d.useRef({time:0,s:.8,gait:0,age:0,fade:0}),l=d.useMemo(()=>({x:0,z:0,hx:1,hz:0}),[]),ne=d.useMemo(()=>new me(S==="high"?30:60),[S]),q=d.useRef(0);de(({camera:i,gl:v},F)=>{const o=ie.current,W=N.current,b=Math.max(0,Math.min(1,(W-.25)/.5)),M=Math.min(F,.05);if(Y.current&&(Y.current.visible=b>.002),b<=.002){O.value[3]=L.value[3]=0,q.current=0;return}const T=performance.now();if(q.current&&ne.push(T-q.current)){E();return}q.current=T;const C=i.zoom,n=Math.max(2.7,56/(C*.7));o.time+=M,o.age+=M,o.s+=k*M,o.gait+=M*fe(k/n),o.s>u.length-.4&&(o.s=.4,o.age=0);const P=Math.min(1,o.age/1.1),H=Math.min(1,Math.max(0,(u.length-.4-o.s)/k/.9)),x=Math.min(P,H)*b;u.at(o.s,l),pe($,l,V,n,o.gait,k/n,o.time);const e=r.U,f=Q.from+(Q.to-Q.from)*W;e.body.uTime.value=o.time,e.body.uK.value=n,e.body.uScan.value=-.04+.62*Math.min(P,H),e.body.uAlpha.value=b,i.getWorldDirection(e.body.uView.value).negate();const p=o.time/2.1%1;e.ground.uPos.value.set(l.x,V-.01,l.z),e.ground.uSize.value=1.05*n,e.ground.uK.value=n,e.ground.uWave.value=p,e.ground.uAlpha.value=x,e.ground.uDir.value.set(l.hx,l.hz),O.value[0]=l.x,O.value[1]=l.z,O.value[2]=p*1.05*n,O.value[3]=S==="high"?(1-p)*x:0,L.value[0]=l.x,L.value[1]=l.z,L.value[2]=.46*n,L.value[3]=x,e.trail.uHead.value=o.s,e.trail.uTime.value=o.time,e.trail.uAlpha.value=x,e.trail.uLift.value=f;const I=V+.4*n;e.beam.uPos.value.set(l.x,I,l.z),e.beam.uTop.value=Math.max(.01,f-I),e.beam.uTime.value=o.time,e.beam.uAlpha.value=x,e.nodes.uHead.value=o.s,e.nodes.uLift.value=f,e.nodes.uPx.value=C*v.getPixelRatio()*Math.max(1,n/2.7),e.nodes.uAlpha.value=x,e.card.uFrom.value.set(l.x+l.hx*.3*n,V+.36*n,l.z+l.hz*.3*n),e.card.uLift.value=f,e.card.uScale.value=Math.min(2,n/2.7)*1.3;for(let t=0;t<3;t++)e.card.uCard.value[t].set(0,0,0,0);let a=0;for(let t=r.shots.length-1;t>=0&&a<3;t--){const c=r.shots[t],g=(o.s-c.s)/k;if(g<0||g>4.6)continue;const _=Math.min(1,g/1.25),z=1-Math.pow(1-_,4);e.card.uCard.value[a].set(z,Math.min(1,g/.18)*(1-Math.max(0,Math.min(1,(g-3.6)/1)))*x,Math.max(0,1-g/.5),1),e.card.uPlace.value[a].set(c.x,c.z),e.card.uCell.value[a].set(c.cell%4,Math.floor(c.cell/4)),a++}});const G=oe(i=>i.gl);return d.useEffect(()=>{const i=G.debug.onShaderError;return G.debug.onShaderError=(v,F)=>{console.warn("VimRobo: robot shader rejected",v.getProgramInfoLog(F)),ee()},ae(),()=>{G.debug.onShaderError=i}},[G,ae,ee]),A.jsxs("group",{ref:Y,children:[A.jsx("mesh",{geometry:r.G.quad,material:r.M.ground,frustumCulled:!1,renderOrder:20}),A.jsx("mesh",{geometry:r.G.trail,material:r.M.trail,frustumCulled:!1,renderOrder:21}),A.jsx("points",{geometry:r.G.nodes,material:r.M.nodes,frustumCulled:!1,renderOrder:22}),A.jsx("mesh",{geometry:r.G.body,material:r.M.body,frustumCulled:!1,renderOrder:23}),A.jsx("mesh",{geometry:r.G.beam,material:r.M.beam,frustumCulled:!1,renderOrder:24}),A.jsx("mesh",{geometry:r.G.card,material:r.M.card,frustumCulled:!1,renderOrder:25})]})}function qe(w){const{onError:h}=w,[U,N]=d.useState(null);return d.useEffect(()=>{let S=!0;return Se().then(E=>{S&&N(E)}).catch(E=>{console.warn("VimRobo: continuing without the robot",E),S&&h()}),()=>{S=!1}},[h]),U?A.jsx(Ee,{...w,...U}):null}export{qe as default};
