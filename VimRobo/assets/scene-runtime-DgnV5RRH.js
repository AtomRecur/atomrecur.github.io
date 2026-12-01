import{r as u_,g as XS,R as $t,a as qe,j as Hn,s as Kr,w as jS,h as qS}from"./react-runtime-Bb1xrY4I.js";const Vc="180",pa={ROTATE:0,DOLLY:1,PAN:2},ma={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},YS=0,Ig=1,$S=2,ZS=0,wh=1,Tc=2,Ki=3,is=0,ei=1,Er=2,ts=0,Fa=1,Dg=2,Ng=3,Ug=4,KS=5,As=100,QS=101,JS=102,ey=103,ty=104,ny=200,iy=201,ry=202,sy=203,Ad=204,Rd=205,ay=206,oy=207,ly=208,cy=209,uy=210,fy=211,dy=212,hy=213,py=214,Cd=0,Pd=1,Ld=2,Ba=3,Id=4,Dd=5,Nd=6,Ud=7,f_=0,my=1,gy=2,wr=0,vy=1,_y=2,xy=3,d_=4,Sy=5,yy=6,by=7,h_=300,ka=301,Ha=302,Fd=303,Od=304,Gc=306,zd=1e3,Cs=1001,Bd=1002,Di=1003,My=1004,$l=1005,er=1006,Df=1007,Ps=1008,Ui=1009,p_=1010,m_=1011,zo=1012,Ah=1013,Ds=1014,Tr=1015,Yo=1016,Rh=1017,Ch=1018,Bo=1020,g_=35902,v_=35899,__=1021,x_=1022,yi=1023,ko=1026,Ho=1027,S_=1028,Ph=1029,y_=1030,Lh=1031,Ih=1033,wc=33776,Ac=33777,Rc=33778,Cc=33779,kd=35840,Hd=35841,Vd=35842,Gd=35843,Wd=36196,Xd=37492,jd=37496,qd=37808,Yd=37809,$d=37810,Zd=37811,Kd=37812,Qd=37813,Jd=37814,eh=37815,th=37816,nh=37817,ih=37818,rh=37819,sh=37820,ah=37821,oh=36492,lh=36494,ch=36495,uh=36283,fh=36284,dh=36285,hh=36286,Ey=3200,Ty=3201,b_=0,wy=1,Jr="",Jn="srgb",Ns="srgb-linear",Dc="linear",Ht="srgb",ga=7680,Fg=519,Ay=512,Ry=513,Cy=514,M_=515,Py=516,Ly=517,Iy=518,Dy=519,ph=35044,Og="300 es",tr=2e3,Nc=2001;let Ga=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){const r=this._listeners;if(r===void 0)return;const a=r[e];if(a!==void 0){const l=a.indexOf(t);l!==-1&&a.splice(l,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const r=t[e.type];if(r!==void 0){e.target=this;const a=r.slice(0);for(let l=0,d=a.length;l<d;l++)a[l].call(this,e);e.target=null}}};const Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let zg=1234567;const No=Math.PI/180,Vo=180/Math.PI;function Ar(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Bn[s&255]+Bn[s>>8&255]+Bn[s>>16&255]+Bn[s>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[t&63|128]+Bn[t>>8&255]+"-"+Bn[t>>16&255]+Bn[t>>24&255]+Bn[r&255]+Bn[r>>8&255]+Bn[r>>16&255]+Bn[r>>24&255]).toLowerCase()}function ot(s,e,t){return Math.max(e,Math.min(t,s))}function Dh(s,e){return(s%e+e)%e}function Ny(s,e,t,r,a){return r+(s-e)*(a-r)/(t-e)}function Uy(s,e,t){return s!==e?(t-s)/(e-s):0}function Uo(s,e,t){return(1-t)*s+t*e}function Fy(s,e,t,r){return Uo(s,e,1-Math.exp(-t*r))}function Oy(s,e=1){return e-Math.abs(Dh(s,e*2)-e)}function zy(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function By(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function ky(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Hy(s,e){return s+Math.random()*(e-s)}function Vy(s){return s*(.5-Math.random())}function Gy(s){s!==void 0&&(zg=s);let e=zg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Wy(s){return s*No}function Xy(s){return s*Vo}function jy(s){return(s&s-1)===0&&s!==0}function qy(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Yy(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function $y(s,e,t,r,a){const l=Math.cos,d=Math.sin,u=l(t/2),p=d(t/2),m=l((e+r)/2),v=d((e+r)/2),_=l((e-r)/2),x=d((e-r)/2),S=l((r-e)/2),b=d((r-e)/2);switch(a){case"XYX":s.set(u*v,p*_,p*x,u*m);break;case"YZY":s.set(p*x,u*v,p*_,u*m);break;case"ZXZ":s.set(p*_,p*x,u*v,u*m);break;case"XZX":s.set(u*v,p*b,p*S,u*m);break;case"YXY":s.set(p*S,u*v,p*b,u*m);break;case"ZYZ":s.set(p*b,p*S,u*v,u*m);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Li(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Bt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Zy={DEG2RAD:No,RAD2DEG:Vo,generateUUID:Ar,clamp:ot,euclideanModulo:Dh,mapLinear:Ny,inverseLerp:Uy,lerp:Uo,damp:Fy,pingpong:Oy,smoothstep:zy,smootherstep:By,randInt:ky,randFloat:Hy,randFloatSpread:Vy,seededRandom:Gy,degToRad:Wy,radToDeg:Xy,isPowerOfTwo:jy,ceilPowerOfTwo:qy,floorPowerOfTwo:Yy,setQuaternionFromProperEuler:$y,normalize:Bt,denormalize:Li};class at{constructor(e=0,t=0){at.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,a=e.elements;return this.x=a[0]*t+a[3]*r+a[6],this.y=a[1]*t+a[4]*r+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(ot(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(ot(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),a=Math.sin(t),l=this.x-e.x,d=this.y-e.y;return this.x=l*r-d*a+e.x,this.y=l*a+d*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Us{constructor(e=0,t=0,r=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=a}static slerpFlat(e,t,r,a,l,d,u){let p=r[a+0],m=r[a+1],v=r[a+2],_=r[a+3];const x=l[d+0],S=l[d+1],b=l[d+2],E=l[d+3];if(u===0){e[t+0]=p,e[t+1]=m,e[t+2]=v,e[t+3]=_;return}if(u===1){e[t+0]=x,e[t+1]=S,e[t+2]=b,e[t+3]=E;return}if(_!==E||p!==x||m!==S||v!==b){let y=1-u;const g=p*x+m*S+v*b+_*E,R=g>=0?1:-1,L=1-g*g;if(L>Number.EPSILON){const N=Math.sqrt(L),I=Math.atan2(N,g*R);y=Math.sin(y*I)/N,u=Math.sin(u*I)/N}const A=u*R;if(p=p*y+x*A,m=m*y+S*A,v=v*y+b*A,_=_*y+E*A,y===1-u){const N=1/Math.sqrt(p*p+m*m+v*v+_*_);p*=N,m*=N,v*=N,_*=N}}e[t]=p,e[t+1]=m,e[t+2]=v,e[t+3]=_}static multiplyQuaternionsFlat(e,t,r,a,l,d){const u=r[a],p=r[a+1],m=r[a+2],v=r[a+3],_=l[d],x=l[d+1],S=l[d+2],b=l[d+3];return e[t]=u*b+v*_+p*S-m*x,e[t+1]=p*b+v*x+m*_-u*S,e[t+2]=m*b+v*S+u*x-p*_,e[t+3]=v*b-u*_-p*x-m*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,a){return this._x=e,this._y=t,this._z=r,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,a=e._y,l=e._z,d=e._order,u=Math.cos,p=Math.sin,m=u(r/2),v=u(a/2),_=u(l/2),x=p(r/2),S=p(a/2),b=p(l/2);switch(d){case"XYZ":this._x=x*v*_+m*S*b,this._y=m*S*_-x*v*b,this._z=m*v*b+x*S*_,this._w=m*v*_-x*S*b;break;case"YXZ":this._x=x*v*_+m*S*b,this._y=m*S*_-x*v*b,this._z=m*v*b-x*S*_,this._w=m*v*_+x*S*b;break;case"ZXY":this._x=x*v*_-m*S*b,this._y=m*S*_+x*v*b,this._z=m*v*b+x*S*_,this._w=m*v*_-x*S*b;break;case"ZYX":this._x=x*v*_-m*S*b,this._y=m*S*_+x*v*b,this._z=m*v*b-x*S*_,this._w=m*v*_+x*S*b;break;case"YZX":this._x=x*v*_+m*S*b,this._y=m*S*_+x*v*b,this._z=m*v*b-x*S*_,this._w=m*v*_-x*S*b;break;case"XZY":this._x=x*v*_-m*S*b,this._y=m*S*_-x*v*b,this._z=m*v*b+x*S*_,this._w=m*v*_+x*S*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,a=Math.sin(r);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],a=t[4],l=t[8],d=t[1],u=t[5],p=t[9],m=t[2],v=t[6],_=t[10],x=r+u+_;if(x>0){const S=.5/Math.sqrt(x+1);this._w=.25/S,this._x=(v-p)*S,this._y=(l-m)*S,this._z=(d-a)*S}else if(r>u&&r>_){const S=2*Math.sqrt(1+r-u-_);this._w=(v-p)/S,this._x=.25*S,this._y=(a+d)/S,this._z=(l+m)/S}else if(u>_){const S=2*Math.sqrt(1+u-r-_);this._w=(l-m)/S,this._x=(a+d)/S,this._y=.25*S,this._z=(p+v)/S}else{const S=2*Math.sqrt(1+_-r-u);this._w=(d-a)/S,this._x=(l+m)/S,this._y=(p+v)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const a=Math.min(1,t/r);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,a=e._y,l=e._z,d=e._w,u=t._x,p=t._y,m=t._z,v=t._w;return this._x=r*v+d*u+a*m-l*p,this._y=a*v+d*p+l*u-r*m,this._z=l*v+d*m+r*p-a*u,this._w=d*v-r*u-a*p-l*m,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,a=this._y,l=this._z,d=this._w;let u=d*e._w+r*e._x+a*e._y+l*e._z;if(u<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,u=-u):this.copy(e),u>=1)return this._w=d,this._x=r,this._y=a,this._z=l,this;const p=1-u*u;if(p<=Number.EPSILON){const S=1-t;return this._w=S*d+t*this._w,this._x=S*r+t*this._x,this._y=S*a+t*this._y,this._z=S*l+t*this._z,this.normalize(),this}const m=Math.sqrt(p),v=Math.atan2(m,u),_=Math.sin((1-t)*v)/m,x=Math.sin(t*v)/m;return this._w=d*_+this._w*x,this._x=r*_+this._x*x,this._y=a*_+this._y*x,this._z=l*_+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),a=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(a*Math.sin(e),a*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class V{constructor(e=0,t=0,r=0){V.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*a,this.y=l[1]*t+l[4]*r+l[7]*a,this.z=l[2]*t+l[5]*r+l[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,a=this.z,l=e.elements,d=1/(l[3]*t+l[7]*r+l[11]*a+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*a+l[12])*d,this.y=(l[1]*t+l[5]*r+l[9]*a+l[13])*d,this.z=(l[2]*t+l[6]*r+l[10]*a+l[14])*d,this}applyQuaternion(e){const t=this.x,r=this.y,a=this.z,l=e.x,d=e.y,u=e.z,p=e.w,m=2*(d*a-u*r),v=2*(u*t-l*a),_=2*(l*r-d*t);return this.x=t+p*m+d*_-u*v,this.y=r+p*v+u*m-l*_,this.z=a+p*_+l*v-d*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*a,this.y=l[1]*t+l[5]*r+l[9]*a,this.z=l[2]*t+l[6]*r+l[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(ot(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,a=e.y,l=e.z,d=t.x,u=t.y,p=t.z;return this.x=a*p-l*u,this.y=l*d-r*p,this.z=r*u-a*d,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Nf.copy(this).projectOnVector(e),this.sub(Nf)}reflect(e){return this.sub(Nf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(ot(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,a=this.z-e.z;return t*t+r*r+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const a=Math.sin(t)*e;return this.x=a*Math.sin(r),this.y=Math.cos(t)*e,this.z=a*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Nf=new V,Bg=new Us;class ht{constructor(e,t,r,a,l,d,u,p,m){ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,a,l,d,u,p,m)}set(e,t,r,a,l,d,u,p,m){const v=this.elements;return v[0]=e,v[1]=a,v[2]=u,v[3]=t,v[4]=l,v[5]=p,v[6]=r,v[7]=d,v[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,a=t.elements,l=this.elements,d=r[0],u=r[3],p=r[6],m=r[1],v=r[4],_=r[7],x=r[2],S=r[5],b=r[8],E=a[0],y=a[3],g=a[6],R=a[1],L=a[4],A=a[7],N=a[2],I=a[5],U=a[8];return l[0]=d*E+u*R+p*N,l[3]=d*y+u*L+p*I,l[6]=d*g+u*A+p*U,l[1]=m*E+v*R+_*N,l[4]=m*y+v*L+_*I,l[7]=m*g+v*A+_*U,l[2]=x*E+S*R+b*N,l[5]=x*y+S*L+b*I,l[8]=x*g+S*A+b*U,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],d=e[4],u=e[5],p=e[6],m=e[7],v=e[8];return t*d*v-t*u*m-r*l*v+r*u*p+a*l*m-a*d*p}invert(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],d=e[4],u=e[5],p=e[6],m=e[7],v=e[8],_=v*d-u*m,x=u*p-v*l,S=m*l-d*p,b=t*_+r*x+a*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/b;return e[0]=_*E,e[1]=(a*m-v*r)*E,e[2]=(u*r-a*d)*E,e[3]=x*E,e[4]=(v*t-a*p)*E,e[5]=(a*l-u*t)*E,e[6]=S*E,e[7]=(r*p-m*t)*E,e[8]=(d*t-r*l)*E,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,a,l,d,u){const p=Math.cos(l),m=Math.sin(l);return this.set(r*p,r*m,-r*(p*d+m*u)+d+e,-a*m,a*p,-a*(-m*d+p*u)+u+t,0,0,1),this}scale(e,t){return this.premultiply(Uf.makeScale(e,t)),this}rotate(e){return this.premultiply(Uf.makeRotation(-e)),this}translate(e,t){return this.premultiply(Uf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let a=0;a<9;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Uf=new ht;function E_(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Uc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ky(){const s=Uc("canvas");return s.style.display="block",s}const kg={};function Go(s){s in kg||(kg[s]=!0,console.warn(s))}function Qy(s,e,t){return new Promise(function(r,a){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:a();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}const Hg=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vg=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jy(){const s={enabled:!0,workingColorSpace:Ns,spaces:{},convert:function(a,l,d){return this.enabled===!1||l===d||!l||!d||(this.spaces[l].transfer===Ht&&(a.r=Rr(a.r),a.g=Rr(a.g),a.b=Rr(a.b)),this.spaces[l].primaries!==this.spaces[d].primaries&&(a.applyMatrix3(this.spaces[l].toXYZ),a.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===Ht&&(a.r=Oa(a.r),a.g=Oa(a.g),a.b=Oa(a.b))),a},workingToColorSpace:function(a,l){return this.convert(a,this.workingColorSpace,l)},colorSpaceToWorking:function(a,l){return this.convert(a,l,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Jr?Dc:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,l=this.workingColorSpace){return a.fromArray(this.spaces[l].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,l,d){return a.copy(this.spaces[l].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,l){return Go("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(a,l)},toWorkingColorSpace:function(a,l){return Go("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(a,l)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[Ns]:{primaries:e,whitePoint:r,transfer:Dc,toXYZ:Hg,fromXYZ:Vg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jn},outputColorSpaceConfig:{drawingBufferColorSpace:Jn}},[Jn]:{primaries:e,whitePoint:r,transfer:Ht,toXYZ:Hg,fromXYZ:Vg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jn}}}),s}const Lt=Jy();function Rr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Oa(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let va;class eb{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{va===void 0&&(va=Uc("canvas")),va.width=e.width,va.height=e.height;const a=va.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),r=va}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Uc("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const a=r.getImageData(0,0,e.width,e.height),l=a.data;for(let d=0;d<l.length;d++)l[d]=Rr(l[d]/255)*255;return r.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(Rr(t[r]/255)*255):t[r]=Rr(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let tb=0;class Nh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tb++}),this.uuid=Ar(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},a=this.data;if(a!==null){let l;if(Array.isArray(a)){l=[];for(let d=0,u=a.length;d<u;d++)a[d].isDataTexture?l.push(Ff(a[d].image)):l.push(Ff(a[d]))}else l=Ff(a);r.url=l}return t||(e.images[this.uuid]=r),r}}function Ff(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?eb.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let nb=0;const Of=new V;class ti extends Ga{constructor(e=ti.DEFAULT_IMAGE,t=ti.DEFAULT_MAPPING,r=Cs,a=Cs,l=er,d=Ps,u=yi,p=Ui,m=ti.DEFAULT_ANISOTROPY,v=Jr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nb++}),this.uuid=Ar(),this.name="",this.source=new Nh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=l,this.minFilter=d,this.anisotropy=m,this.format=u,this.internalFormat=null,this.type=p,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Of).x}get height(){return this.source.getSize(Of).y}get depth(){return this.source.getSize(Of).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==h_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zd:e.x=e.x-Math.floor(e.x);break;case Cs:e.x=e.x<0?0:1;break;case Bd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zd:e.y=e.y-Math.floor(e.y);break;case Cs:e.y=e.y<0?0:1;break;case Bd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}ti.DEFAULT_IMAGE=null;ti.DEFAULT_MAPPING=h_;ti.DEFAULT_ANISOTROPY=1;class Vt{constructor(e=0,t=0,r=0,a=1){Vt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,a){return this.x=e,this.y=t,this.z=r,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,a=this.z,l=this.w,d=e.elements;return this.x=d[0]*t+d[4]*r+d[8]*a+d[12]*l,this.y=d[1]*t+d[5]*r+d[9]*a+d[13]*l,this.z=d[2]*t+d[6]*r+d[10]*a+d[14]*l,this.w=d[3]*t+d[7]*r+d[11]*a+d[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,a,l;const p=e.elements,m=p[0],v=p[4],_=p[8],x=p[1],S=p[5],b=p[9],E=p[2],y=p[6],g=p[10];if(Math.abs(v-x)<.01&&Math.abs(_-E)<.01&&Math.abs(b-y)<.01){if(Math.abs(v+x)<.1&&Math.abs(_+E)<.1&&Math.abs(b+y)<.1&&Math.abs(m+S+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const L=(m+1)/2,A=(S+1)/2,N=(g+1)/2,I=(v+x)/4,U=(_+E)/4,H=(b+y)/4;return L>A&&L>N?L<.01?(r=0,a=.707106781,l=.707106781):(r=Math.sqrt(L),a=I/r,l=U/r):A>N?A<.01?(r=.707106781,a=0,l=.707106781):(a=Math.sqrt(A),r=I/a,l=H/a):N<.01?(r=.707106781,a=.707106781,l=0):(l=Math.sqrt(N),r=U/l,a=H/l),this.set(r,a,l,t),this}let R=Math.sqrt((y-b)*(y-b)+(_-E)*(_-E)+(x-v)*(x-v));return Math.abs(R)<.001&&(R=1),this.x=(y-b)/R,this.y=(_-E)/R,this.z=(x-v)/R,this.w=Math.acos((m+S+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(ot(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ib extends Ga{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:er,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new Vt(0,0,e,t),this.scissorTest=!1,this.viewport=new Vt(0,0,e,t);const a={width:e,height:t,depth:r.depth},l=new ti(a);this.textures=[];const d=r.count;for(let u=0;u<d;u++)this.textures[u]=l.clone(),this.textures[u].isRenderTargetTexture=!0,this.textures[u].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){const t={minFilter:er,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let a=0,l=this.textures.length;a<l;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=r,this.textures[a].isArrayTexture=this.textures[a].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const a=Object.assign({},e.textures[t].image);this.textures[t].source=new Nh(a)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fs extends ib{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class T_ extends ti{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=Di,this.minFilter=Di,this.wrapR=Cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class rb extends ti{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=Di,this.minFilter=Di,this.wrapR=Cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class rs{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=Ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let d=0,u=l.count;d<u;d++)e.isMesh===!0?e.getVertexPosition(d,Ri):Ri.fromBufferAttribute(l,d),Ri.applyMatrix4(e.matrixWorld),this.expandByPoint(Ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Zl.copy(r.boundingBox)),Zl.applyMatrix4(e.matrixWorld),this.union(Zl)}const a=e.children;for(let l=0,d=a.length;l<d;l++)this.expandByObject(a[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ri),Ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wo),Kl.subVectors(this.max,wo),_a.subVectors(e.a,wo),xa.subVectors(e.b,wo),Sa.subVectors(e.c,wo),Xr.subVectors(xa,_a),jr.subVectors(Sa,xa),Ss.subVectors(_a,Sa);let t=[0,-Xr.z,Xr.y,0,-jr.z,jr.y,0,-Ss.z,Ss.y,Xr.z,0,-Xr.x,jr.z,0,-jr.x,Ss.z,0,-Ss.x,-Xr.y,Xr.x,0,-jr.y,jr.x,0,-Ss.y,Ss.x,0];return!zf(t,_a,xa,Sa,Kl)||(t=[1,0,0,0,1,0,0,0,1],!zf(t,_a,xa,Sa,Kl))?!1:(Ql.crossVectors(Xr,jr),t=[Ql.x,Ql.y,Ql.z],zf(t,_a,xa,Sa,Kl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const vr=[new V,new V,new V,new V,new V,new V,new V,new V],Ri=new V,Zl=new rs,_a=new V,xa=new V,Sa=new V,Xr=new V,jr=new V,Ss=new V,wo=new V,Kl=new V,Ql=new V,ys=new V;function zf(s,e,t,r,a){for(let l=0,d=s.length-3;l<=d;l+=3){ys.fromArray(s,l);const u=a.x*Math.abs(ys.x)+a.y*Math.abs(ys.y)+a.z*Math.abs(ys.z),p=e.dot(ys),m=t.dot(ys),v=r.dot(ys);if(Math.max(-Math.max(p,m,v),Math.min(p,m,v))>u)return!1}return!0}const sb=new rs,Ao=new V,Bf=new V;class Wa{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):sb.setFromPoints(e).getCenter(r);let a=0;for(let l=0,d=e.length;l<d;l++)a=Math.max(a,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ao.subVectors(e,this.center);const t=Ao.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),a=(r-this.radius)*.5;this.center.addScaledVector(Ao,a/r),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ao.copy(e.center).add(Bf)),this.expandByPoint(Ao.copy(e.center).sub(Bf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const _r=new V,kf=new V,Jl=new V,qr=new V,Hf=new V,ec=new V,Vf=new V;class Wc{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_r)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=_r.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_r.copy(this.origin).addScaledVector(this.direction,t),_r.distanceToSquared(e))}distanceSqToSegment(e,t,r,a){kf.copy(e).add(t).multiplyScalar(.5),Jl.copy(t).sub(e).normalize(),qr.copy(this.origin).sub(kf);const l=e.distanceTo(t)*.5,d=-this.direction.dot(Jl),u=qr.dot(this.direction),p=-qr.dot(Jl),m=qr.lengthSq(),v=Math.abs(1-d*d);let _,x,S,b;if(v>0)if(_=d*p-u,x=d*u-p,b=l*v,_>=0)if(x>=-b)if(x<=b){const E=1/v;_*=E,x*=E,S=_*(_+d*x+2*u)+x*(d*_+x+2*p)+m}else x=l,_=Math.max(0,-(d*x+u)),S=-_*_+x*(x+2*p)+m;else x=-l,_=Math.max(0,-(d*x+u)),S=-_*_+x*(x+2*p)+m;else x<=-b?(_=Math.max(0,-(-d*l+u)),x=_>0?-l:Math.min(Math.max(-l,-p),l),S=-_*_+x*(x+2*p)+m):x<=b?(_=0,x=Math.min(Math.max(-l,-p),l),S=x*(x+2*p)+m):(_=Math.max(0,-(d*l+u)),x=_>0?l:Math.min(Math.max(-l,-p),l),S=-_*_+x*(x+2*p)+m);else x=d>0?-l:l,_=Math.max(0,-(d*x+u)),S=-_*_+x*(x+2*p)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,_),a&&a.copy(kf).addScaledVector(Jl,x),S}intersectSphere(e,t){_r.subVectors(e.center,this.origin);const r=_r.dot(this.direction),a=_r.dot(_r)-r*r,l=e.radius*e.radius;if(a>l)return null;const d=Math.sqrt(l-a),u=r-d,p=r+d;return p<0?null:u<0?this.at(p,t):this.at(u,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,a,l,d,u,p;const m=1/this.direction.x,v=1/this.direction.y,_=1/this.direction.z,x=this.origin;return m>=0?(r=(e.min.x-x.x)*m,a=(e.max.x-x.x)*m):(r=(e.max.x-x.x)*m,a=(e.min.x-x.x)*m),v>=0?(l=(e.min.y-x.y)*v,d=(e.max.y-x.y)*v):(l=(e.max.y-x.y)*v,d=(e.min.y-x.y)*v),r>d||l>a||((l>r||isNaN(r))&&(r=l),(d<a||isNaN(a))&&(a=d),_>=0?(u=(e.min.z-x.z)*_,p=(e.max.z-x.z)*_):(u=(e.max.z-x.z)*_,p=(e.min.z-x.z)*_),r>p||u>a)||((u>r||r!==r)&&(r=u),(p<a||a!==a)&&(a=p),a<0)?null:this.at(r>=0?r:a,t)}intersectsBox(e){return this.intersectBox(e,_r)!==null}intersectTriangle(e,t,r,a,l){Hf.subVectors(t,e),ec.subVectors(r,e),Vf.crossVectors(Hf,ec);let d=this.direction.dot(Vf),u;if(d>0){if(a)return null;u=1}else if(d<0)u=-1,d=-d;else return null;qr.subVectors(this.origin,e);const p=u*this.direction.dot(ec.crossVectors(qr,ec));if(p<0)return null;const m=u*this.direction.dot(Hf.cross(qr));if(m<0||p+m>d)return null;const v=-u*qr.dot(Vf);return v<0?null:this.at(v/d,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Zt{constructor(e,t,r,a,l,d,u,p,m,v,_,x,S,b,E,y){Zt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,a,l,d,u,p,m,v,_,x,S,b,E,y)}set(e,t,r,a,l,d,u,p,m,v,_,x,S,b,E,y){const g=this.elements;return g[0]=e,g[4]=t,g[8]=r,g[12]=a,g[1]=l,g[5]=d,g[9]=u,g[13]=p,g[2]=m,g[6]=v,g[10]=_,g[14]=x,g[3]=S,g[7]=b,g[11]=E,g[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zt().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,a=1/ya.setFromMatrixColumn(e,0).length(),l=1/ya.setFromMatrixColumn(e,1).length(),d=1/ya.setFromMatrixColumn(e,2).length();return t[0]=r[0]*a,t[1]=r[1]*a,t[2]=r[2]*a,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*d,t[9]=r[9]*d,t[10]=r[10]*d,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,a=e.y,l=e.z,d=Math.cos(r),u=Math.sin(r),p=Math.cos(a),m=Math.sin(a),v=Math.cos(l),_=Math.sin(l);if(e.order==="XYZ"){const x=d*v,S=d*_,b=u*v,E=u*_;t[0]=p*v,t[4]=-p*_,t[8]=m,t[1]=S+b*m,t[5]=x-E*m,t[9]=-u*p,t[2]=E-x*m,t[6]=b+S*m,t[10]=d*p}else if(e.order==="YXZ"){const x=p*v,S=p*_,b=m*v,E=m*_;t[0]=x+E*u,t[4]=b*u-S,t[8]=d*m,t[1]=d*_,t[5]=d*v,t[9]=-u,t[2]=S*u-b,t[6]=E+x*u,t[10]=d*p}else if(e.order==="ZXY"){const x=p*v,S=p*_,b=m*v,E=m*_;t[0]=x-E*u,t[4]=-d*_,t[8]=b+S*u,t[1]=S+b*u,t[5]=d*v,t[9]=E-x*u,t[2]=-d*m,t[6]=u,t[10]=d*p}else if(e.order==="ZYX"){const x=d*v,S=d*_,b=u*v,E=u*_;t[0]=p*v,t[4]=b*m-S,t[8]=x*m+E,t[1]=p*_,t[5]=E*m+x,t[9]=S*m-b,t[2]=-m,t[6]=u*p,t[10]=d*p}else if(e.order==="YZX"){const x=d*p,S=d*m,b=u*p,E=u*m;t[0]=p*v,t[4]=E-x*_,t[8]=b*_+S,t[1]=_,t[5]=d*v,t[9]=-u*v,t[2]=-m*v,t[6]=S*_+b,t[10]=x-E*_}else if(e.order==="XZY"){const x=d*p,S=d*m,b=u*p,E=u*m;t[0]=p*v,t[4]=-_,t[8]=m*v,t[1]=x*_+E,t[5]=d*v,t[9]=S*_-b,t[2]=b*_-S,t[6]=u*v,t[10]=E*_+x}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ab,e,ob)}lookAt(e,t,r){const a=this.elements;return fi.subVectors(e,t),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),Yr.crossVectors(r,fi),Yr.lengthSq()===0&&(Math.abs(r.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),Yr.crossVectors(r,fi)),Yr.normalize(),tc.crossVectors(fi,Yr),a[0]=Yr.x,a[4]=tc.x,a[8]=fi.x,a[1]=Yr.y,a[5]=tc.y,a[9]=fi.y,a[2]=Yr.z,a[6]=tc.z,a[10]=fi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,a=t.elements,l=this.elements,d=r[0],u=r[4],p=r[8],m=r[12],v=r[1],_=r[5],x=r[9],S=r[13],b=r[2],E=r[6],y=r[10],g=r[14],R=r[3],L=r[7],A=r[11],N=r[15],I=a[0],U=a[4],H=a[8],C=a[12],T=a[1],B=a[5],X=a[9],q=a[13],ne=a[2],ie=a[6],re=a[10],he=a[14],Q=a[3],ve=a[7],Ee=a[11],Oe=a[15];return l[0]=d*I+u*T+p*ne+m*Q,l[4]=d*U+u*B+p*ie+m*ve,l[8]=d*H+u*X+p*re+m*Ee,l[12]=d*C+u*q+p*he+m*Oe,l[1]=v*I+_*T+x*ne+S*Q,l[5]=v*U+_*B+x*ie+S*ve,l[9]=v*H+_*X+x*re+S*Ee,l[13]=v*C+_*q+x*he+S*Oe,l[2]=b*I+E*T+y*ne+g*Q,l[6]=b*U+E*B+y*ie+g*ve,l[10]=b*H+E*X+y*re+g*Ee,l[14]=b*C+E*q+y*he+g*Oe,l[3]=R*I+L*T+A*ne+N*Q,l[7]=R*U+L*B+A*ie+N*ve,l[11]=R*H+L*X+A*re+N*Ee,l[15]=R*C+L*q+A*he+N*Oe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],a=e[8],l=e[12],d=e[1],u=e[5],p=e[9],m=e[13],v=e[2],_=e[6],x=e[10],S=e[14],b=e[3],E=e[7],y=e[11],g=e[15];return b*(+l*p*_-a*m*_-l*u*x+r*m*x+a*u*S-r*p*S)+E*(+t*p*S-t*m*x+l*d*x-a*d*S+a*m*v-l*p*v)+y*(+t*m*_-t*u*S-l*d*_+r*d*S+l*u*v-r*m*v)+g*(-a*u*v-t*p*_+t*u*x+a*d*_-r*d*x+r*p*v)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],d=e[4],u=e[5],p=e[6],m=e[7],v=e[8],_=e[9],x=e[10],S=e[11],b=e[12],E=e[13],y=e[14],g=e[15],R=_*y*m-E*x*m+E*p*S-u*y*S-_*p*g+u*x*g,L=b*x*m-v*y*m-b*p*S+d*y*S+v*p*g-d*x*g,A=v*E*m-b*_*m+b*u*S-d*E*S-v*u*g+d*_*g,N=b*_*p-v*E*p-b*u*x+d*E*x+v*u*y-d*_*y,I=t*R+r*L+a*A+l*N;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/I;return e[0]=R*U,e[1]=(E*x*l-_*y*l-E*a*S+r*y*S+_*a*g-r*x*g)*U,e[2]=(u*y*l-E*p*l+E*a*m-r*y*m-u*a*g+r*p*g)*U,e[3]=(_*p*l-u*x*l-_*a*m+r*x*m+u*a*S-r*p*S)*U,e[4]=L*U,e[5]=(v*y*l-b*x*l+b*a*S-t*y*S-v*a*g+t*x*g)*U,e[6]=(b*p*l-d*y*l-b*a*m+t*y*m+d*a*g-t*p*g)*U,e[7]=(d*x*l-v*p*l+v*a*m-t*x*m-d*a*S+t*p*S)*U,e[8]=A*U,e[9]=(b*_*l-v*E*l-b*r*S+t*E*S+v*r*g-t*_*g)*U,e[10]=(d*E*l-b*u*l+b*r*m-t*E*m-d*r*g+t*u*g)*U,e[11]=(v*u*l-d*_*l-v*r*m+t*_*m+d*r*S-t*u*S)*U,e[12]=N*U,e[13]=(v*E*a-b*_*a+b*r*x-t*E*x-v*r*y+t*_*y)*U,e[14]=(b*u*a-d*E*a-b*r*p+t*E*p+d*r*y-t*u*y)*U,e[15]=(d*_*a-v*u*a+v*r*p-t*_*p-d*r*x+t*u*x)*U,this}scale(e){const t=this.elements,r=e.x,a=e.y,l=e.z;return t[0]*=r,t[4]*=a,t[8]*=l,t[1]*=r,t[5]*=a,t[9]*=l,t[2]*=r,t[6]*=a,t[10]*=l,t[3]*=r,t[7]*=a,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,a))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),a=Math.sin(t),l=1-r,d=e.x,u=e.y,p=e.z,m=l*d,v=l*u;return this.set(m*d+r,m*u-a*p,m*p+a*u,0,m*u+a*p,v*u+r,v*p-a*d,0,m*p-a*u,v*p+a*d,l*p*p+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,a,l,d){return this.set(1,r,l,0,e,1,d,0,t,a,1,0,0,0,0,1),this}compose(e,t,r){const a=this.elements,l=t._x,d=t._y,u=t._z,p=t._w,m=l+l,v=d+d,_=u+u,x=l*m,S=l*v,b=l*_,E=d*v,y=d*_,g=u*_,R=p*m,L=p*v,A=p*_,N=r.x,I=r.y,U=r.z;return a[0]=(1-(E+g))*N,a[1]=(S+A)*N,a[2]=(b-L)*N,a[3]=0,a[4]=(S-A)*I,a[5]=(1-(x+g))*I,a[6]=(y+R)*I,a[7]=0,a[8]=(b+L)*U,a[9]=(y-R)*U,a[10]=(1-(x+E))*U,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,r){const a=this.elements;let l=ya.set(a[0],a[1],a[2]).length();const d=ya.set(a[4],a[5],a[6]).length(),u=ya.set(a[8],a[9],a[10]).length();this.determinant()<0&&(l=-l),e.x=a[12],e.y=a[13],e.z=a[14],Ci.copy(this);const m=1/l,v=1/d,_=1/u;return Ci.elements[0]*=m,Ci.elements[1]*=m,Ci.elements[2]*=m,Ci.elements[4]*=v,Ci.elements[5]*=v,Ci.elements[6]*=v,Ci.elements[8]*=_,Ci.elements[9]*=_,Ci.elements[10]*=_,t.setFromRotationMatrix(Ci),r.x=l,r.y=d,r.z=u,this}makePerspective(e,t,r,a,l,d,u=tr,p=!1){const m=this.elements,v=2*l/(t-e),_=2*l/(r-a),x=(t+e)/(t-e),S=(r+a)/(r-a);let b,E;if(p)b=l/(d-l),E=d*l/(d-l);else if(u===tr)b=-(d+l)/(d-l),E=-2*d*l/(d-l);else if(u===Nc)b=-d/(d-l),E=-d*l/(d-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return m[0]=v,m[4]=0,m[8]=x,m[12]=0,m[1]=0,m[5]=_,m[9]=S,m[13]=0,m[2]=0,m[6]=0,m[10]=b,m[14]=E,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,t,r,a,l,d,u=tr,p=!1){const m=this.elements,v=2/(t-e),_=2/(r-a),x=-(t+e)/(t-e),S=-(r+a)/(r-a);let b,E;if(p)b=1/(d-l),E=d/(d-l);else if(u===tr)b=-2/(d-l),E=-(d+l)/(d-l);else if(u===Nc)b=-1/(d-l),E=-l/(d-l);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return m[0]=v,m[4]=0,m[8]=0,m[12]=x,m[1]=0,m[5]=_,m[9]=0,m[13]=S,m[2]=0,m[6]=0,m[10]=b,m[14]=E,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let a=0;a<16;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const ya=new V,Ci=new Zt,ab=new V(0,0,0),ob=new V(1,1,1),Yr=new V,tc=new V,fi=new V,Gg=new Zt,Wg=new Us;class ir{constructor(e=0,t=0,r=0,a=ir.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,a=this._order){return this._x=e,this._y=t,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const a=e.elements,l=a[0],d=a[4],u=a[8],p=a[1],m=a[5],v=a[9],_=a[2],x=a[6],S=a[10];switch(t){case"XYZ":this._y=Math.asin(ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-v,S),this._z=Math.atan2(-d,l)):(this._x=Math.atan2(x,m),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(u,S),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-_,l),this._z=0);break;case"ZXY":this._x=Math.asin(ot(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-_,S),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(p,l));break;case"ZYX":this._y=Math.asin(-ot(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(x,S),this._z=Math.atan2(p,l)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(ot(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,m),this._y=Math.atan2(-_,l)):(this._x=0,this._y=Math.atan2(u,S));break;case"XZY":this._z=Math.asin(-ot(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(x,m),this._y=Math.atan2(u,l)):(this._x=Math.atan2(-v,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return Gg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gg,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wg.setFromEuler(this),this.setFromQuaternion(Wg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ir.DEFAULT_ORDER="XYZ";class Wo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let lb=0;const Xg=new V,ba=new Us,xr=new Zt,nc=new V,Ro=new V,cb=new V,ub=new Us,jg=new V(1,0,0),qg=new V(0,1,0),Yg=new V(0,0,1),$g={type:"added"},fb={type:"removed"},Ma={type:"childadded",child:null},Gf={type:"childremoved",child:null};class Un extends Ga{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lb++}),this.uuid=Ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Un.DEFAULT_UP.clone();const e=new V,t=new ir,r=new Us,a=new V(1,1,1);function l(){r.setFromEuler(t,!1)}function d(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Zt},normalMatrix:{value:new ht}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=Un.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ba.setFromAxisAngle(e,t),this.quaternion.multiply(ba),this}rotateOnWorldAxis(e,t){return ba.setFromAxisAngle(e,t),this.quaternion.premultiply(ba),this}rotateX(e){return this.rotateOnAxis(jg,e)}rotateY(e){return this.rotateOnAxis(qg,e)}rotateZ(e){return this.rotateOnAxis(Yg,e)}translateOnAxis(e,t){return Xg.copy(e).applyQuaternion(this.quaternion),this.position.add(Xg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jg,e)}translateY(e){return this.translateOnAxis(qg,e)}translateZ(e){return this.translateOnAxis(Yg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xr.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?nc.copy(e):nc.set(e,t,r);const a=this.parent;this.updateWorldMatrix(!0,!1),Ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xr.lookAt(Ro,nc,this.up):xr.lookAt(nc,Ro,this.up),this.quaternion.setFromRotationMatrix(xr),a&&(xr.extractRotation(a.matrixWorld),ba.setFromRotationMatrix(xr),this.quaternion.premultiply(ba.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($g),Ma.child=e,this.dispatchEvent(Ma),Ma.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fb),Gf.child=e,this.dispatchEvent(Gf),Gf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xr.multiply(e.parent.matrixWorld)),e.applyMatrix4(xr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($g),Ma.child=e,this.dispatchEvent(Ma),Ma.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,a=this.children.length;r<a;r++){const d=this.children[r].getObjectByProperty(e,t);if(d!==void 0)return d}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const a=this.children;for(let l=0,d=a.length;l<d;l++)a[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,e,cb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,ub,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const a=this.children;for(let l=0,d=a.length;l<d;l++)a[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(u=>({...u,boundingBox:u.boundingBox?u.boundingBox.toJSON():void 0,boundingSphere:u.boundingSphere?u.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(u=>({...u})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function l(u,p){return u[p.uuid]===void 0&&(u[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=l(e.geometries,this.geometry);const u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){const p=u.shapes;if(Array.isArray(p))for(let m=0,v=p.length;m<v;m++){const _=p[m];l(e.shapes,_)}else l(e.shapes,p)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const u=[];for(let p=0,m=this.material.length;p<m;p++)u.push(l(e.materials,this.material[p]));a.material=u}else a.material=l(e.materials,this.material);if(this.children.length>0){a.children=[];for(let u=0;u<this.children.length;u++)a.children.push(this.children[u].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let u=0;u<this.animations.length;u++){const p=this.animations[u];a.animations.push(l(e.animations,p))}}if(t){const u=d(e.geometries),p=d(e.materials),m=d(e.textures),v=d(e.images),_=d(e.shapes),x=d(e.skeletons),S=d(e.animations),b=d(e.nodes);u.length>0&&(r.geometries=u),p.length>0&&(r.materials=p),m.length>0&&(r.textures=m),v.length>0&&(r.images=v),_.length>0&&(r.shapes=_),x.length>0&&(r.skeletons=x),S.length>0&&(r.animations=S),b.length>0&&(r.nodes=b)}return r.object=a,r;function d(u){const p=[];for(const m in u){const v=u[m];delete v.metadata,p.push(v)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const a=e.children[r];this.add(a.clone())}return this}}Un.DEFAULT_UP=new V(0,1,0);Un.DEFAULT_MATRIX_AUTO_UPDATE=!0;Un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Pi=new V,Sr=new V,Wf=new V,yr=new V,Ea=new V,Ta=new V,Zg=new V,Xf=new V,jf=new V,qf=new V,Yf=new Vt,$f=new Vt,Zf=new Vt;class Ii{constructor(e=new V,t=new V,r=new V){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,a){a.subVectors(r,t),Pi.subVectors(e,t),a.cross(Pi);const l=a.lengthSq();return l>0?a.multiplyScalar(1/Math.sqrt(l)):a.set(0,0,0)}static getBarycoord(e,t,r,a,l){Pi.subVectors(a,t),Sr.subVectors(r,t),Wf.subVectors(e,t);const d=Pi.dot(Pi),u=Pi.dot(Sr),p=Pi.dot(Wf),m=Sr.dot(Sr),v=Sr.dot(Wf),_=d*m-u*u;if(_===0)return l.set(0,0,0),null;const x=1/_,S=(m*p-u*v)*x,b=(d*v-u*p)*x;return l.set(1-S-b,b,S)}static containsPoint(e,t,r,a){return this.getBarycoord(e,t,r,a,yr)===null?!1:yr.x>=0&&yr.y>=0&&yr.x+yr.y<=1}static getInterpolation(e,t,r,a,l,d,u,p){return this.getBarycoord(e,t,r,a,yr)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(l,yr.x),p.addScaledVector(d,yr.y),p.addScaledVector(u,yr.z),p)}static getInterpolatedAttribute(e,t,r,a,l,d){return Yf.setScalar(0),$f.setScalar(0),Zf.setScalar(0),Yf.fromBufferAttribute(e,t),$f.fromBufferAttribute(e,r),Zf.fromBufferAttribute(e,a),d.setScalar(0),d.addScaledVector(Yf,l.x),d.addScaledVector($f,l.y),d.addScaledVector(Zf,l.z),d}static isFrontFacing(e,t,r,a){return Pi.subVectors(r,t),Sr.subVectors(e,t),Pi.cross(Sr).dot(a)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,a){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,r,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pi.subVectors(this.c,this.b),Sr.subVectors(this.a,this.b),Pi.cross(Sr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ii.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ii.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,a,l){return Ii.getInterpolation(e,this.a,this.b,this.c,t,r,a,l)}containsPoint(e){return Ii.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ii.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,a=this.b,l=this.c;let d,u;Ea.subVectors(a,r),Ta.subVectors(l,r),Xf.subVectors(e,r);const p=Ea.dot(Xf),m=Ta.dot(Xf);if(p<=0&&m<=0)return t.copy(r);jf.subVectors(e,a);const v=Ea.dot(jf),_=Ta.dot(jf);if(v>=0&&_<=v)return t.copy(a);const x=p*_-v*m;if(x<=0&&p>=0&&v<=0)return d=p/(p-v),t.copy(r).addScaledVector(Ea,d);qf.subVectors(e,l);const S=Ea.dot(qf),b=Ta.dot(qf);if(b>=0&&S<=b)return t.copy(l);const E=S*m-p*b;if(E<=0&&m>=0&&b<=0)return u=m/(m-b),t.copy(r).addScaledVector(Ta,u);const y=v*b-S*_;if(y<=0&&_-v>=0&&S-b>=0)return Zg.subVectors(l,a),u=(_-v)/(_-v+(S-b)),t.copy(a).addScaledVector(Zg,u);const g=1/(y+E+x);return d=E*g,u=x*g,t.copy(r).addScaledVector(Ea,d).addScaledVector(Ta,u)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const w_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$r={h:0,s:0,l:0},ic={h:0,s:0,l:0};function Kf(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Ct{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Lt.colorSpaceToWorking(this,t),this}setRGB(e,t,r,a=Lt.workingColorSpace){return this.r=e,this.g=t,this.b=r,Lt.colorSpaceToWorking(this,a),this}setHSL(e,t,r,a=Lt.workingColorSpace){if(e=Dh(e,1),t=ot(t,0,1),r=ot(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,d=2*r-l;this.r=Kf(d,l,e+1/3),this.g=Kf(d,l,e),this.b=Kf(d,l,e-1/3)}return Lt.colorSpaceToWorking(this,a),this}setStyle(e,t=Jn){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const d=a[1],u=a[2];switch(d){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=a[1],d=l.length;if(d===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(d===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jn){const r=w_[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rr(e.r),this.g=Rr(e.g),this.b=Rr(e.b),this}copyLinearToSRGB(e){return this.r=Oa(e.r),this.g=Oa(e.g),this.b=Oa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jn){return Lt.workingToColorSpace(kn.copy(this),e),Math.round(ot(kn.r*255,0,255))*65536+Math.round(ot(kn.g*255,0,255))*256+Math.round(ot(kn.b*255,0,255))}getHexString(e=Jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Lt.workingColorSpace){Lt.workingToColorSpace(kn.copy(this),t);const r=kn.r,a=kn.g,l=kn.b,d=Math.max(r,a,l),u=Math.min(r,a,l);let p,m;const v=(u+d)/2;if(u===d)p=0,m=0;else{const _=d-u;switch(m=v<=.5?_/(d+u):_/(2-d-u),d){case r:p=(a-l)/_+(a<l?6:0);break;case a:p=(l-r)/_+2;break;case l:p=(r-a)/_+4;break}p/=6}return e.h=p,e.s=m,e.l=v,e}getRGB(e,t=Lt.workingColorSpace){return Lt.workingToColorSpace(kn.copy(this),t),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=Jn){Lt.workingToColorSpace(kn.copy(this),e);const t=kn.r,r=kn.g,a=kn.b;return e!==Jn?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(a*255)})`}offsetHSL(e,t,r){return this.getHSL($r),this.setHSL($r.h+e,$r.s+t,$r.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL($r),e.getHSL(ic);const r=Uo($r.h,ic.h,t),a=Uo($r.s,ic.s,t),l=Uo($r.l,ic.l,t);return this.setHSL(r,a,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,a=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*a,this.g=l[1]*t+l[4]*r+l[7]*a,this.b=l[2]*t+l[5]*r+l[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const kn=new Ct;Ct.NAMES=w_;let db=0;class Xa extends Ga{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:db++}),this.uuid=Ar(),this.name="",this.type="Material",this.blending=Fa,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ad,this.blendDst=Rd,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=Ba,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ga,this.stencilZFail=ga,this.stencilZPass=ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(r):a&&a.isVector3&&r&&r.isVector3?a.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Fa&&(r.blending=this.blending),this.side!==is&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Ad&&(r.blendSrc=this.blendSrc),this.blendDst!==Rd&&(r.blendDst=this.blendDst),this.blendEquation!==As&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Ba&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fg&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ga&&(r.stencilFail=this.stencilFail),this.stencilZFail!==ga&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==ga&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function a(l){const d=[];for(const u in l){const p=l[u];delete p.metadata,d.push(p)}return d}if(t){const l=a(e.textures),d=a(e.images);l.length>0&&(r.textures=l),d.length>0&&(r.images=d)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const a=t.length;r=new Array(a);for(let l=0;l!==a;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class A_ extends Xa{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ir,this.combine=f_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const un=new V,rc=new at;let hb=0;class Ni{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=ph,this.updateRanges=[],this.gpuType=Tr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let a=0,l=this.itemSize;a<l;a++)this.array[e+a]=t.array[r+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)rc.fromBufferAttribute(this,t),rc.applyMatrix3(e),this.setXY(t,rc.x,rc.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)un.fromBufferAttribute(this,t),un.applyMatrix3(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=Li(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Bt(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Li(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Li(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Li(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Li(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),r=Bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,a){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),r=Bt(r,this.array),a=Bt(a,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this}setXYZW(e,t,r,a,l){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),r=Bt(r,this.array),a=Bt(a,this.array),l=Bt(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ph&&(e.usage=this.usage),e}}class R_ extends Ni{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class C_ extends Ni{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class mn extends Ni{constructor(e,t,r){super(new Float32Array(e),t,r)}}let pb=0;const Si=new Zt,Qf=new Un,wa=new V,di=new rs,Co=new rs,En=new V;class hi extends Ga{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pb++}),this.uuid=Ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(E_(e)?C_:R_)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new ht().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Si.makeRotationFromQuaternion(e),this.applyMatrix4(Si),this}rotateX(e){return Si.makeRotationX(e),this.applyMatrix4(Si),this}rotateY(e){return Si.makeRotationY(e),this.applyMatrix4(Si),this}rotateZ(e){return Si.makeRotationZ(e),this.applyMatrix4(Si),this}translate(e,t,r){return Si.makeTranslation(e,t,r),this.applyMatrix4(Si),this}scale(e,t,r){return Si.makeScale(e,t,r),this.applyMatrix4(Si),this}lookAt(e){return Qf.lookAt(e),Qf.updateMatrix(),this.applyMatrix4(Qf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wa).negate(),this.translate(wa.x,wa.y,wa.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let a=0,l=e.length;a<l;a++){const d=e[a];r.push(d.x,d.y,d.z||0)}this.setAttribute("position",new mn(r,3))}else{const r=Math.min(e.length,t.count);for(let a=0;a<r;a++){const l=e[a];t.setXYZ(a,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const l=t[r];di.setFromBufferAttribute(l),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,di.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){const r=this.boundingSphere.center;if(di.setFromBufferAttribute(e),t)for(let l=0,d=t.length;l<d;l++){const u=t[l];Co.setFromBufferAttribute(u),this.morphTargetsRelative?(En.addVectors(di.min,Co.min),di.expandByPoint(En),En.addVectors(di.max,Co.max),di.expandByPoint(En)):(di.expandByPoint(Co.min),di.expandByPoint(Co.max))}di.getCenter(r);let a=0;for(let l=0,d=e.count;l<d;l++)En.fromBufferAttribute(e,l),a=Math.max(a,r.distanceToSquared(En));if(t)for(let l=0,d=t.length;l<d;l++){const u=t[l],p=this.morphTargetsRelative;for(let m=0,v=u.count;m<v;m++)En.fromBufferAttribute(u,m),p&&(wa.fromBufferAttribute(e,m),En.add(wa)),a=Math.max(a,r.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,a=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ni(new Float32Array(4*r.count),4));const d=this.getAttribute("tangent"),u=[],p=[];for(let H=0;H<r.count;H++)u[H]=new V,p[H]=new V;const m=new V,v=new V,_=new V,x=new at,S=new at,b=new at,E=new V,y=new V;function g(H,C,T){m.fromBufferAttribute(r,H),v.fromBufferAttribute(r,C),_.fromBufferAttribute(r,T),x.fromBufferAttribute(l,H),S.fromBufferAttribute(l,C),b.fromBufferAttribute(l,T),v.sub(m),_.sub(m),S.sub(x),b.sub(x);const B=1/(S.x*b.y-b.x*S.y);isFinite(B)&&(E.copy(v).multiplyScalar(b.y).addScaledVector(_,-S.y).multiplyScalar(B),y.copy(_).multiplyScalar(S.x).addScaledVector(v,-b.x).multiplyScalar(B),u[H].add(E),u[C].add(E),u[T].add(E),p[H].add(y),p[C].add(y),p[T].add(y))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let H=0,C=R.length;H<C;++H){const T=R[H],B=T.start,X=T.count;for(let q=B,ne=B+X;q<ne;q+=3)g(e.getX(q+0),e.getX(q+1),e.getX(q+2))}const L=new V,A=new V,N=new V,I=new V;function U(H){N.fromBufferAttribute(a,H),I.copy(N);const C=u[H];L.copy(C),L.sub(N.multiplyScalar(N.dot(C))).normalize(),A.crossVectors(I,C);const B=A.dot(p[H])<0?-1:1;d.setXYZW(H,L.x,L.y,L.z,B)}for(let H=0,C=R.length;H<C;++H){const T=R[H],B=T.start,X=T.count;for(let q=B,ne=B+X;q<ne;q+=3)U(e.getX(q+0)),U(e.getX(q+1)),U(e.getX(q+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Ni(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let x=0,S=r.count;x<S;x++)r.setXYZ(x,0,0,0);const a=new V,l=new V,d=new V,u=new V,p=new V,m=new V,v=new V,_=new V;if(e)for(let x=0,S=e.count;x<S;x+=3){const b=e.getX(x+0),E=e.getX(x+1),y=e.getX(x+2);a.fromBufferAttribute(t,b),l.fromBufferAttribute(t,E),d.fromBufferAttribute(t,y),v.subVectors(d,l),_.subVectors(a,l),v.cross(_),u.fromBufferAttribute(r,b),p.fromBufferAttribute(r,E),m.fromBufferAttribute(r,y),u.add(v),p.add(v),m.add(v),r.setXYZ(b,u.x,u.y,u.z),r.setXYZ(E,p.x,p.y,p.z),r.setXYZ(y,m.x,m.y,m.z)}else for(let x=0,S=t.count;x<S;x+=3)a.fromBufferAttribute(t,x+0),l.fromBufferAttribute(t,x+1),d.fromBufferAttribute(t,x+2),v.subVectors(d,l),_.subVectors(a,l),v.cross(_),r.setXYZ(x+0,v.x,v.y,v.z),r.setXYZ(x+1,v.x,v.y,v.z),r.setXYZ(x+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)En.fromBufferAttribute(e,t),En.normalize(),e.setXYZ(t,En.x,En.y,En.z)}toNonIndexed(){function e(u,p){const m=u.array,v=u.itemSize,_=u.normalized,x=new m.constructor(p.length*v);let S=0,b=0;for(let E=0,y=p.length;E<y;E++){u.isInterleavedBufferAttribute?S=p[E]*u.data.stride+u.offset:S=p[E]*v;for(let g=0;g<v;g++)x[b++]=m[S++]}return new Ni(x,v,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new hi,r=this.index.array,a=this.attributes;for(const u in a){const p=a[u],m=e(p,r);t.setAttribute(u,m)}const l=this.morphAttributes;for(const u in l){const p=[],m=l[u];for(let v=0,_=m.length;v<_;v++){const x=m[v],S=e(x,r);p.push(S)}t.morphAttributes[u]=p}t.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let u=0,p=d.length;u<p;u++){const m=d[u];t.addGroup(m.start,m.count,m.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(e[m]=p[m]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const p in r){const m=r[p];e.data.attributes[p]=m.toJSON(e.data)}const a={};let l=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],v=[];for(let _=0,x=m.length;_<x;_++){const S=m[_];v.push(S.toJSON(e.data))}v.length>0&&(a[p]=v,l=!0)}l&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const u=this.boundingSphere;return u!==null&&(e.data.boundingSphere=u.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const a=e.attributes;for(const m in a){const v=a[m];this.setAttribute(m,v.clone(t))}const l=e.morphAttributes;for(const m in l){const v=[],_=l[m];for(let x=0,S=_.length;x<S;x++)v.push(_[x].clone(t));this.morphAttributes[m]=v}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let m=0,v=d.length;m<v;m++){const _=d[m];this.addGroup(_.start,_.count,_.materialIndex)}const u=e.boundingBox;u!==null&&(this.boundingBox=u.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Kg=new Zt,bs=new Wc,sc=new Wa,Qg=new V,ac=new V,oc=new V,lc=new V,Jf=new V,cc=new V,Jg=new V,uc=new V;class nr extends Un{constructor(e=new hi,t=new A_){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,d=a.length;l<d;l++){const u=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=l}}}}getVertexPosition(e,t){const r=this.geometry,a=r.attributes.position,l=r.morphAttributes.position,d=r.morphTargetsRelative;t.fromBufferAttribute(a,e);const u=this.morphTargetInfluences;if(l&&u){cc.set(0,0,0);for(let p=0,m=l.length;p<m;p++){const v=u[p],_=l[p];v!==0&&(Jf.fromBufferAttribute(_,e),d?cc.addScaledVector(Jf,v):cc.addScaledVector(Jf.sub(t),v))}t.add(cc)}return t}raycast(e,t){const r=this.geometry,a=this.material,l=this.matrixWorld;a!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),sc.copy(r.boundingSphere),sc.applyMatrix4(l),bs.copy(e.ray).recast(e.near),!(sc.containsPoint(bs.origin)===!1&&(bs.intersectSphere(sc,Qg)===null||bs.origin.distanceToSquared(Qg)>(e.far-e.near)**2))&&(Kg.copy(l).invert(),bs.copy(e.ray).applyMatrix4(Kg),!(r.boundingBox!==null&&bs.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,bs)))}_computeIntersections(e,t,r){let a;const l=this.geometry,d=this.material,u=l.index,p=l.attributes.position,m=l.attributes.uv,v=l.attributes.uv1,_=l.attributes.normal,x=l.groups,S=l.drawRange;if(u!==null)if(Array.isArray(d))for(let b=0,E=x.length;b<E;b++){const y=x[b],g=d[y.materialIndex],R=Math.max(y.start,S.start),L=Math.min(u.count,Math.min(y.start+y.count,S.start+S.count));for(let A=R,N=L;A<N;A+=3){const I=u.getX(A),U=u.getX(A+1),H=u.getX(A+2);a=fc(this,g,e,r,m,v,_,I,U,H),a&&(a.faceIndex=Math.floor(A/3),a.face.materialIndex=y.materialIndex,t.push(a))}}else{const b=Math.max(0,S.start),E=Math.min(u.count,S.start+S.count);for(let y=b,g=E;y<g;y+=3){const R=u.getX(y),L=u.getX(y+1),A=u.getX(y+2);a=fc(this,d,e,r,m,v,_,R,L,A),a&&(a.faceIndex=Math.floor(y/3),t.push(a))}}else if(p!==void 0)if(Array.isArray(d))for(let b=0,E=x.length;b<E;b++){const y=x[b],g=d[y.materialIndex],R=Math.max(y.start,S.start),L=Math.min(p.count,Math.min(y.start+y.count,S.start+S.count));for(let A=R,N=L;A<N;A+=3){const I=A,U=A+1,H=A+2;a=fc(this,g,e,r,m,v,_,I,U,H),a&&(a.faceIndex=Math.floor(A/3),a.face.materialIndex=y.materialIndex,t.push(a))}}else{const b=Math.max(0,S.start),E=Math.min(p.count,S.start+S.count);for(let y=b,g=E;y<g;y+=3){const R=y,L=y+1,A=y+2;a=fc(this,d,e,r,m,v,_,R,L,A),a&&(a.faceIndex=Math.floor(y/3),t.push(a))}}}}function mb(s,e,t,r,a,l,d,u){let p;if(e.side===ei?p=r.intersectTriangle(d,l,a,!0,u):p=r.intersectTriangle(a,l,d,e.side===is,u),p===null)return null;uc.copy(u),uc.applyMatrix4(s.matrixWorld);const m=t.ray.origin.distanceTo(uc);return m<t.near||m>t.far?null:{distance:m,point:uc.clone(),object:s}}function fc(s,e,t,r,a,l,d,u,p,m){s.getVertexPosition(u,ac),s.getVertexPosition(p,oc),s.getVertexPosition(m,lc);const v=mb(s,e,t,r,ac,oc,lc,Jg);if(v){const _=new V;Ii.getBarycoord(Jg,ac,oc,lc,_),a&&(v.uv=Ii.getInterpolatedAttribute(a,u,p,m,_,new at)),l&&(v.uv1=Ii.getInterpolatedAttribute(l,u,p,m,_,new at)),d&&(v.normal=Ii.getInterpolatedAttribute(d,u,p,m,_,new V),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const x={a:u,b:p,c:m,normal:new V,materialIndex:0};Ii.getNormal(ac,oc,lc,x.normal),v.face=x,v.barycoord=_}return v}class $o extends hi{constructor(e=1,t=1,r=1,a=1,l=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:a,heightSegments:l,depthSegments:d};const u=this;a=Math.floor(a),l=Math.floor(l),d=Math.floor(d);const p=[],m=[],v=[],_=[];let x=0,S=0;b("z","y","x",-1,-1,r,t,e,d,l,0),b("z","y","x",1,-1,r,t,-e,d,l,1),b("x","z","y",1,1,e,r,t,a,d,2),b("x","z","y",1,-1,e,r,-t,a,d,3),b("x","y","z",1,-1,e,t,r,a,l,4),b("x","y","z",-1,-1,e,t,-r,a,l,5),this.setIndex(p),this.setAttribute("position",new mn(m,3)),this.setAttribute("normal",new mn(v,3)),this.setAttribute("uv",new mn(_,2));function b(E,y,g,R,L,A,N,I,U,H,C){const T=A/U,B=N/H,X=A/2,q=N/2,ne=I/2,ie=U+1,re=H+1;let he=0,Q=0;const ve=new V;for(let Ee=0;Ee<re;Ee++){const Oe=Ee*B-q;for(let rt=0;rt<ie;rt++){const We=rt*T-X;ve[E]=We*R,ve[y]=Oe*L,ve[g]=ne,m.push(ve.x,ve.y,ve.z),ve[E]=0,ve[y]=0,ve[g]=I>0?1:-1,v.push(ve.x,ve.y,ve.z),_.push(rt/U),_.push(1-Ee/H),he+=1}}for(let Ee=0;Ee<H;Ee++)for(let Oe=0;Oe<U;Oe++){const rt=x+Oe+ie*Ee,We=x+Oe+ie*(Ee+1),$e=x+(Oe+1)+ie*(Ee+1),Ke=x+(Oe+1)+ie*Ee;p.push(rt,We,Ke),p.push(We,$e,Ke),Q+=6}u.addGroup(S,Q,C),S+=Q,x+=he}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $o(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Va(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const a=s[t][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=a.clone():Array.isArray(a)?e[t][r]=a.slice():e[t][r]=a}}return e}function Wn(s){const e={};for(let t=0;t<s.length;t++){const r=Va(s[t]);for(const a in r)e[a]=r[a]}return e}function gb(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function P_(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Lt.workingColorSpace}const mh={clone:Va,merge:Wn};var vb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_b=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class rr extends Xa{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vb,this.fragmentShader=_b,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Va(e.uniforms),this.uniformsGroups=gb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const d=this.uniforms[a].value;d&&d.isTexture?t.uniforms[a]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?t.uniforms[a]={type:"c",value:d.getHex()}:d&&d.isVector2?t.uniforms[a]={type:"v2",value:d.toArray()}:d&&d.isVector3?t.uniforms[a]={type:"v3",value:d.toArray()}:d&&d.isVector4?t.uniforms[a]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?t.uniforms[a]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?t.uniforms[a]={type:"m4",value:d.toArray()}:t.uniforms[a]={value:d}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const a in this.extensions)this.extensions[a]===!0&&(r[a]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class L_ extends Un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=tr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Zr=new V,ev=new at,tv=new at;class Xn extends L_{constructor(e=50,t=1,r=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Vo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(No*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vo*2*Math.atan(Math.tan(No*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Zr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zr.x,Zr.y).multiplyScalar(-e/Zr.z),Zr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Zr.x,Zr.y).multiplyScalar(-e/Zr.z)}getViewSize(e,t){return this.getViewBounds(e,ev,tv),t.subVectors(tv,ev)}setViewOffset(e,t,r,a,l,d){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(No*.5*this.fov)/this.zoom,r=2*t,a=this.aspect*r,l=-.5*a;const d=this.view;if(this.view!==null&&this.view.enabled){const p=d.fullWidth,m=d.fullHeight;l+=d.offsetX*a/p,t-=d.offsetY*r/m,a*=d.width/p,r*=d.height/m}const u=this.filmOffset;u!==0&&(l+=e*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+a,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Aa=-90,Ra=1;class xb extends Un{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Xn(Aa,Ra,e,t);a.layers=this.layers,this.add(a);const l=new Xn(Aa,Ra,e,t);l.layers=this.layers,this.add(l);const d=new Xn(Aa,Ra,e,t);d.layers=this.layers,this.add(d);const u=new Xn(Aa,Ra,e,t);u.layers=this.layers,this.add(u);const p=new Xn(Aa,Ra,e,t);p.layers=this.layers,this.add(p);const m=new Xn(Aa,Ra,e,t);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,a,l,d,u,p]=t;for(const m of t)this.remove(m);if(e===tr)r.up.set(0,1,0),r.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Nc)r.up.set(0,-1,0),r.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of t)this.add(m),m.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,d,u,p,m,v]=this.children,_=e.getRenderTarget(),x=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const E=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,a),e.render(t,l),e.setRenderTarget(r,1,a),e.render(t,d),e.setRenderTarget(r,2,a),e.render(t,u),e.setRenderTarget(r,3,a),e.render(t,p),e.setRenderTarget(r,4,a),e.render(t,m),r.texture.generateMipmaps=E,e.setRenderTarget(r,5,a),e.render(t,v),e.setRenderTarget(_,x,S),e.xr.enabled=b,r.texture.needsPMREMUpdate=!0}}class I_ extends ti{constructor(e=[],t=ka,r,a,l,d,u,p,m,v){super(e,t,r,a,l,d,u,p,m,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Sb extends Fs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},a=[r,r,r,r,r,r];this.texture=new I_(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},a=new $o(5,5,5),l=new rr({name:"CubemapFromEquirect",uniforms:Va(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ei,blending:ts});l.uniforms.tEquirect.value=t;const d=new nr(a,l),u=t.minFilter;return t.minFilter===Ps&&(t.minFilter=er),new xb(1,10,this).update(e,d),t.minFilter=u,d.geometry.dispose(),d.material.dispose(),this}clear(e,t=!0,r=!0,a=!0){const l=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(t,r,a);e.setRenderTarget(l)}}class dc extends Un{constructor(){super(),this.isGroup=!0,this.type="Group"}}const yb={type:"move"};class ed{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let a=null,l=null,d=null;const u=this._targetRay,p=this._grip,m=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(m&&e.hand){d=!0;for(const E of e.hand.values()){const y=t.getJointPose(E,r),g=this._getHandJoint(m,E);y!==null&&(g.matrix.fromArray(y.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=y.radius),g.visible=y!==null}const v=m.joints["index-finger-tip"],_=m.joints["thumb-tip"],x=v.position.distanceTo(_.position),S=.02,b=.005;m.inputState.pinching&&x>S+b?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&x<=S-b&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(p.matrix.fromArray(l.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,l.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(l.linearVelocity)):p.hasLinearVelocity=!1,l.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(l.angularVelocity)):p.hasAngularVelocity=!1));u!==null&&(a=t.getPose(e.targetRaySpace,r),a===null&&l!==null&&(a=l),a!==null&&(u.matrix.fromArray(a.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,a.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(a.linearVelocity)):u.hasLinearVelocity=!1,a.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(a.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(yb)))}return u!==null&&(u.visible=a!==null),p!==null&&(p.visible=l!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new dc;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}class bb extends Un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ir,this.environmentIntensity=1,this.environmentRotation=new ir,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Mb{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ph,this.updateRanges=[],this.version=0,this.uuid=Ar()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,r){e*=this.stride,r*=t.stride;for(let a=0,l=this.stride;a<l;a++)this.array[e+a]=t.array[r+a];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ar()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(t,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ar()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Gn=new V;class es{constructor(e,t,r,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=r,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,r=this.data.count;t<r;t++)Gn.fromBufferAttribute(this,t),Gn.applyMatrix4(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Gn.fromBufferAttribute(this,t),Gn.applyNormalMatrix(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Gn.fromBufferAttribute(this,t),Gn.transformDirection(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}getComponent(e,t){let r=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(r=Li(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Bt(r,this.array)),this.data.array[e*this.data.stride+this.offset+t]=r,this}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Li(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Li(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Li(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Li(t,this.array)),t}setXY(e,t,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),r=Bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this}setXYZ(e,t,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),r=Bt(r,this.array),a=Bt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=a,this}setXYZW(e,t,r,a,l){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),r=Bt(r,this.array),a=Bt(a,this.array),l=Bt(l,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=a,this.data.array[e+3]=l,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const a=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[a+l])}return new Ni(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new es(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const a=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[a+l])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const td=new V,Eb=new V,Tb=new ht;class Qr{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,a){return this.normal.set(e,t,r),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const a=td.subVectors(r,t).cross(Eb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(td),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/a;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||Tb.getNormalMatrix(e),a=this.coplanarPoint(td).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-a.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ms=new Wa,wb=new at(.5,.5),hc=new V;class Uh{constructor(e=new Qr,t=new Qr,r=new Qr,a=new Qr,l=new Qr,d=new Qr){this.planes=[e,t,r,a,l,d]}set(e,t,r,a,l,d){const u=this.planes;return u[0].copy(e),u[1].copy(t),u[2].copy(r),u[3].copy(a),u[4].copy(l),u[5].copy(d),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=tr,r=!1){const a=this.planes,l=e.elements,d=l[0],u=l[1],p=l[2],m=l[3],v=l[4],_=l[5],x=l[6],S=l[7],b=l[8],E=l[9],y=l[10],g=l[11],R=l[12],L=l[13],A=l[14],N=l[15];if(a[0].setComponents(m-d,S-v,g-b,N-R).normalize(),a[1].setComponents(m+d,S+v,g+b,N+R).normalize(),a[2].setComponents(m+u,S+_,g+E,N+L).normalize(),a[3].setComponents(m-u,S-_,g-E,N-L).normalize(),r)a[4].setComponents(p,x,y,A).normalize(),a[5].setComponents(m-p,S-x,g-y,N-A).normalize();else if(a[4].setComponents(m-p,S-x,g-y,N-A).normalize(),t===tr)a[5].setComponents(m+p,S+x,g+y,N+A).normalize();else if(t===Nc)a[5].setComponents(p,x,y,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(e){Ms.center.set(0,0,0);const t=wb.distanceTo(e.center);return Ms.radius=.7071067811865476+t,Ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(e){const t=this.planes,r=e.center,a=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const a=t[r];if(hc.x=a.normal.x>0?e.max.x:e.min.x,hc.y=a.normal.y>0?e.max.y:e.min.y,hc.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(hc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ab extends Xa{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const nv=new Zt,gh=new Wc,pc=new Wa,mc=new V;class vR extends Un{constructor(e=new hi,t=new Ab){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const r=this.geometry,a=this.matrixWorld,l=e.params.Points.threshold,d=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),pc.copy(r.boundingSphere),pc.applyMatrix4(a),pc.radius+=l,e.ray.intersectsSphere(pc)===!1)return;nv.copy(a).invert(),gh.copy(e.ray).applyMatrix4(nv);const u=l/((this.scale.x+this.scale.y+this.scale.z)/3),p=u*u,m=r.index,_=r.attributes.position;if(m!==null){const x=Math.max(0,d.start),S=Math.min(m.count,d.start+d.count);for(let b=x,E=S;b<E;b++){const y=m.getX(b);mc.fromBufferAttribute(_,y),iv(mc,y,p,a,e,t,this)}}else{const x=Math.max(0,d.start),S=Math.min(_.count,d.start+d.count);for(let b=x,E=S;b<E;b++)mc.fromBufferAttribute(_,b),iv(mc,b,p,a,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,d=a.length;l<d;l++){const u=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=l}}}}}function iv(s,e,t,r,a,l,d){const u=gh.distanceSqToPoint(s);if(u<t){const p=new V;gh.closestPointToPoint(s,p),p.applyMatrix4(r);const m=a.ray.origin.distanceTo(p);if(m<a.near||m>a.far)return;l.push({distance:m,distanceToRay:Math.sqrt(u),point:p,index:e,face:null,faceIndex:null,barycoord:null,object:d})}}class D_ extends ti{constructor(e,t,r=Ds,a,l,d,u=Di,p=Di,m,v=ko,_=1){if(v!==ko&&v!==Ho)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:e,height:t,depth:_};super(x,a,l,d,u,p,v,r,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Nh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class N_ extends ti{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class U_ extends hi{constructor(e=1,t=1,r=1,a=32,l=1,d=!1,u=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:a,heightSegments:l,openEnded:d,thetaStart:u,thetaLength:p};const m=this;a=Math.floor(a),l=Math.floor(l);const v=[],_=[],x=[],S=[];let b=0;const E=[],y=r/2;let g=0;R(),d===!1&&(e>0&&L(!0),t>0&&L(!1)),this.setIndex(v),this.setAttribute("position",new mn(_,3)),this.setAttribute("normal",new mn(x,3)),this.setAttribute("uv",new mn(S,2));function R(){const A=new V,N=new V;let I=0;const U=(t-e)/r;for(let H=0;H<=l;H++){const C=[],T=H/l,B=T*(t-e)+e;for(let X=0;X<=a;X++){const q=X/a,ne=q*p+u,ie=Math.sin(ne),re=Math.cos(ne);N.x=B*ie,N.y=-T*r+y,N.z=B*re,_.push(N.x,N.y,N.z),A.set(ie,U,re).normalize(),x.push(A.x,A.y,A.z),S.push(q,1-T),C.push(b++)}E.push(C)}for(let H=0;H<a;H++)for(let C=0;C<l;C++){const T=E[C][H],B=E[C+1][H],X=E[C+1][H+1],q=E[C][H+1];(e>0||C!==0)&&(v.push(T,B,q),I+=3),(t>0||C!==l-1)&&(v.push(B,X,q),I+=3)}m.addGroup(g,I,0),g+=I}function L(A){const N=b,I=new at,U=new V;let H=0;const C=A===!0?e:t,T=A===!0?1:-1;for(let X=1;X<=a;X++)_.push(0,y*T,0),x.push(0,T,0),S.push(.5,.5),b++;const B=b;for(let X=0;X<=a;X++){const ne=X/a*p+u,ie=Math.cos(ne),re=Math.sin(ne);U.x=C*re,U.y=y*T,U.z=C*ie,_.push(U.x,U.y,U.z),x.push(0,T,0),I.x=ie*.5+.5,I.y=re*.5*T+.5,S.push(I.x,I.y),b++}for(let X=0;X<a;X++){const q=N+X,ne=B+X;A===!0?v.push(ne,ne+1,q):v.push(ne+1,ne,q),H+=3}m.addGroup(g,H,A===!0?1:2),g+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new U_(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Rb{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let r,a=this.getPoint(0),l=0;t.push(0);for(let d=1;d<=e;d++)r=this.getPoint(d/e),l+=r.distanceTo(a),t.push(l),a=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const r=this.getLengths();let a=0;const l=r.length;let d;t?d=t:d=e*r[l-1];let u=0,p=l-1,m;for(;u<=p;)if(a=Math.floor(u+(p-u)/2),m=r[a]-d,m<0)u=a+1;else if(m>0)p=a-1;else{p=a;break}if(a=p,r[a]===d)return a/(l-1);const v=r[a],x=r[a+1]-v,S=(d-v)/x;return(a+S)/(l-1)}getTangent(e,t){let a=e-1e-4,l=e+1e-4;a<0&&(a=0),l>1&&(l=1);const d=this.getPoint(a),u=this.getPoint(l),p=t||(d.isVector2?new at:new V);return p.copy(u).sub(d).normalize(),p}getTangentAt(e,t){const r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t=!1){const r=new V,a=[],l=[],d=[],u=new V,p=new Zt;for(let S=0;S<=e;S++){const b=S/e;a[S]=this.getTangentAt(b,new V)}l[0]=new V,d[0]=new V;let m=Number.MAX_VALUE;const v=Math.abs(a[0].x),_=Math.abs(a[0].y),x=Math.abs(a[0].z);v<=m&&(m=v,r.set(1,0,0)),_<=m&&(m=_,r.set(0,1,0)),x<=m&&r.set(0,0,1),u.crossVectors(a[0],r).normalize(),l[0].crossVectors(a[0],u),d[0].crossVectors(a[0],l[0]);for(let S=1;S<=e;S++){if(l[S]=l[S-1].clone(),d[S]=d[S-1].clone(),u.crossVectors(a[S-1],a[S]),u.length()>Number.EPSILON){u.normalize();const b=Math.acos(ot(a[S-1].dot(a[S]),-1,1));l[S].applyMatrix4(p.makeRotationAxis(u,b))}d[S].crossVectors(a[S],l[S])}if(t===!0){let S=Math.acos(ot(l[0].dot(l[e]),-1,1));S/=e,a[0].dot(u.crossVectors(l[0],l[e]))>0&&(S=-S);for(let b=1;b<=e;b++)l[b].applyMatrix4(p.makeRotationAxis(a[b],S*b)),d[b].crossVectors(a[b],l[b])}return{tangents:a,normals:l,binormals:d}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function Cb(s,e){const t=1-s;return t*t*e}function Pb(s,e){return 2*(1-s)*s*e}function Lb(s,e){return s*s*e}function nd(s,e,t,r){return Cb(s,e)+Pb(s,t)+Lb(s,r)}class _R extends Rb{constructor(e=new V,t=new V,r=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new V){const r=t,a=this.v0,l=this.v1,d=this.v2;return r.set(nd(e,a.x,l.x,d.x),nd(e,a.y,l.y,d.y),nd(e,a.z,l.z,d.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xc extends hi{constructor(e=1,t=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:a};const l=e/2,d=t/2,u=Math.floor(r),p=Math.floor(a),m=u+1,v=p+1,_=e/u,x=t/p,S=[],b=[],E=[],y=[];for(let g=0;g<v;g++){const R=g*x-d;for(let L=0;L<m;L++){const A=L*_-l;b.push(A,-R,0),E.push(0,0,1),y.push(L/u),y.push(1-g/p)}}for(let g=0;g<p;g++)for(let R=0;R<u;R++){const L=R+m*g,A=R+m*(g+1),N=R+1+m*(g+1),I=R+1+m*g;S.push(L,A,I),S.push(A,N,I)}this.setIndex(S),this.setAttribute("position",new mn(b,3)),this.setAttribute("normal",new mn(E,3)),this.setAttribute("uv",new mn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xc(e.width,e.height,e.widthSegments,e.heightSegments)}}class F_ extends hi{constructor(e=.5,t=1,r=32,a=1,l=0,d=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:r,phiSegments:a,thetaStart:l,thetaLength:d},r=Math.max(3,r),a=Math.max(1,a);const u=[],p=[],m=[],v=[];let _=e;const x=(t-e)/a,S=new V,b=new at;for(let E=0;E<=a;E++){for(let y=0;y<=r;y++){const g=l+y/r*d;S.x=_*Math.cos(g),S.y=_*Math.sin(g),p.push(S.x,S.y,S.z),m.push(0,0,1),b.x=(S.x/t+1)/2,b.y=(S.y/t+1)/2,v.push(b.x,b.y)}_+=x}for(let E=0;E<a;E++){const y=E*(r+1);for(let g=0;g<r;g++){const R=g+y,L=R,A=R+r+1,N=R+r+2,I=R+1;u.push(L,A,I),u.push(A,N,I)}}this.setIndex(u),this.setAttribute("position",new mn(p,3)),this.setAttribute("normal",new mn(m,3)),this.setAttribute("uv",new mn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new F_(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class O_ extends hi{constructor(e=1,t=32,r=16,a=0,l=Math.PI*2,d=0,u=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:a,phiLength:l,thetaStart:d,thetaLength:u},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const p=Math.min(d+u,Math.PI);let m=0;const v=[],_=new V,x=new V,S=[],b=[],E=[],y=[];for(let g=0;g<=r;g++){const R=[],L=g/r;let A=0;g===0&&d===0?A=.5/t:g===r&&p===Math.PI&&(A=-.5/t);for(let N=0;N<=t;N++){const I=N/t;_.x=-e*Math.cos(a+I*l)*Math.sin(d+L*u),_.y=e*Math.cos(d+L*u),_.z=e*Math.sin(a+I*l)*Math.sin(d+L*u),b.push(_.x,_.y,_.z),x.copy(_).normalize(),E.push(x.x,x.y,x.z),y.push(I+A,1-L),R.push(m++)}v.push(R)}for(let g=0;g<r;g++)for(let R=0;R<t;R++){const L=v[g][R+1],A=v[g][R],N=v[g+1][R],I=v[g+1][R+1];(g!==0||d>0)&&S.push(L,A,I),(g!==r-1||p<Math.PI)&&S.push(A,N,I)}this.setIndex(S),this.setAttribute("position",new mn(b,3)),this.setAttribute("normal",new mn(E,3)),this.setAttribute("uv",new mn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new O_(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ib extends hi{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],r=new Set,a=new V,l=new V;if(e.index!==null){const d=e.attributes.position,u=e.index;let p=e.groups;p.length===0&&(p=[{start:0,count:u.count,materialIndex:0}]);for(let m=0,v=p.length;m<v;++m){const _=p[m],x=_.start,S=_.count;for(let b=x,E=x+S;b<E;b+=3)for(let y=0;y<3;y++){const g=u.getX(b+y),R=u.getX(b+(y+1)%3);a.fromBufferAttribute(d,g),l.fromBufferAttribute(d,R),rv(a,l,r)===!0&&(t.push(a.x,a.y,a.z),t.push(l.x,l.y,l.z))}}}else{const d=e.attributes.position;for(let u=0,p=d.count/3;u<p;u++)for(let m=0;m<3;m++){const v=3*u+m,_=3*u+(m+1)%3;a.fromBufferAttribute(d,v),l.fromBufferAttribute(d,_),rv(a,l,r)===!0&&(t.push(a.x,a.y,a.z),t.push(l.x,l.y,l.z))}}this.setAttribute("position",new mn(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function rv(s,e,t){const r=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,a=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(r)===!0||t.has(a)===!0?!1:(t.add(r),t.add(a),!0)}class xR extends Xa{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=b_,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ir,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Db extends Xa{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ey,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Nb extends Xa{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class z_ extends Un{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const id=new Zt,sv=new V,av=new V;class Ub{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=Ui,this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Uh,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;sv.setFromMatrixPosition(e.matrixWorld),t.position.copy(sv),av.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(av),t.updateMatrixWorld(),id.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(id,t.coordinateSystem,t.reversedDepth),t.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(id)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class za extends L_{constructor(e=-1,t=1,r=1,a=-1,l=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=a,this.near=l,this.far=d,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,a,l,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let l=r-e,d=r+e,u=a+t,p=a-t;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=m*this.view.offsetX,d=l+m*this.view.width,u-=v*this.view.offsetY,p=u-v*this.view.height}this.projectionMatrix.makeOrthographic(l,d,u,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Fb extends Ub{constructor(){super(new za(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class SR extends z_{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.target=new Un,this.shadow=new Fb}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class yR extends z_{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Ob extends hi{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class zb extends Xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Bb{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}class vh extends Mb{constructor(e,t,r=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const ov=new Zt;class kb{constructor(e,t,r=0,a=1/0){this.ray=new Wc(e,t),this.near=r,this.far=a,this.camera=null,this.layers=new Wo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ov.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ov),this}intersectObject(e,t=!0,r=[]){return _h(e,this,r,t),r.sort(lv),r}intersectObjects(e,t=!0,r=[]){for(let a=0,l=e.length;a<l;a++)_h(e[a],this,r,t);return r.sort(lv),r}}function lv(s,e){return s.distance-e.distance}function _h(s,e,t,r){let a=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(a=!1),a===!0&&r===!0){const l=s.children;for(let d=0,u=l.length;d<u;d++)_h(l[d],e,t,!0)}}class cv{constructor(e=1,t=0,r=0){this.radius=e,this.phi=t,this.theta=r}set(e,t,r){return this.radius=e,this.phi=t,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ot(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,r){return this.radius=Math.sqrt(e*e+t*t+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(ot(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const uv=new V,gc=new V,Ca=new V,Pa=new V,rd=new V,Hb=new V,Vb=new V;class Gb{constructor(e=new V,t=new V){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){uv.subVectors(e,this.start),gc.subVectors(this.end,this.start);const r=gc.dot(gc);let l=gc.dot(uv)/r;return t&&(l=ot(l,0,1)),l}closestPointToPoint(e,t,r){const a=this.closestPointToPointParameter(e,t);return this.delta(r).multiplyScalar(a).add(this.start)}distanceSqToLine3(e,t=Hb,r=Vb){const a=10000000000000001e-32;let l,d;const u=this.start,p=e.start,m=this.end,v=e.end;Ca.subVectors(m,u),Pa.subVectors(v,p),rd.subVectors(u,p);const _=Ca.dot(Ca),x=Pa.dot(Pa),S=Pa.dot(rd);if(_<=a&&x<=a)return t.copy(u),r.copy(p),t.sub(r),t.dot(t);if(_<=a)l=0,d=S/x,d=ot(d,0,1);else{const b=Ca.dot(rd);if(x<=a)d=0,l=ot(-b/_,0,1);else{const E=Ca.dot(Pa),y=_*x-E*E;y!==0?l=ot((E*S-b*x)/y,0,1):l=0,d=(E*l+S)/x,d<0?(d=0,l=ot(-b/_,0,1)):d>1&&(d=1,l=ot((E-b)/_,0,1))}}return t.copy(u).add(Ca.multiplyScalar(l)),r.copy(p).add(Pa.multiplyScalar(d)),t.sub(r),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}function fv(s,e,t,r){const a=Wb(r);switch(t){case __:return s*e;case S_:return s*e/a.components*a.byteLength;case Ph:return s*e/a.components*a.byteLength;case y_:return s*e*2/a.components*a.byteLength;case Lh:return s*e*2/a.components*a.byteLength;case x_:return s*e*3/a.components*a.byteLength;case yi:return s*e*4/a.components*a.byteLength;case Ih:return s*e*4/a.components*a.byteLength;case wc:case Ac:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Rc:case Cc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Hd:case Gd:return Math.max(s,16)*Math.max(e,8)/4;case kd:case Vd:return Math.max(s,8)*Math.max(e,8)/2;case Wd:case Xd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case jd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case qd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Yd:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case $d:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Zd:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Kd:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Qd:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Jd:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case eh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case th:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case nh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case ih:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case rh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case sh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case ah:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case oh:case lh:case ch:return Math.ceil(s/4)*Math.ceil(e/4)*16;case uh:case fh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case dh:case hh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wb(s){switch(s){case Ui:case p_:return{byteLength:1,components:1};case zo:case m_:case Yo:return{byteLength:2,components:1};case Rh:case Ch:return{byteLength:2,components:4};case Ds:case Ah:case Tr:return{byteLength:4,components:1};case g_:case v_:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vc);function B_(){let s=null,e=!1,t=null,r=null;function a(l,d){t(l,d),r=s.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(r=s.requestAnimationFrame(a),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function Xb(s){const e=new WeakMap;function t(u,p){const m=u.array,v=u.usage,_=m.byteLength,x=s.createBuffer();s.bindBuffer(p,x),s.bufferData(p,m,v),u.onUploadCallback();let S;if(m instanceof Float32Array)S=s.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)S=s.HALF_FLOAT;else if(m instanceof Uint16Array)u.isFloat16BufferAttribute?S=s.HALF_FLOAT:S=s.UNSIGNED_SHORT;else if(m instanceof Int16Array)S=s.SHORT;else if(m instanceof Uint32Array)S=s.UNSIGNED_INT;else if(m instanceof Int32Array)S=s.INT;else if(m instanceof Int8Array)S=s.BYTE;else if(m instanceof Uint8Array)S=s.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)S=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:x,type:S,bytesPerElement:m.BYTES_PER_ELEMENT,version:u.version,size:_}}function r(u,p,m){const v=p.array,_=p.updateRanges;if(s.bindBuffer(m,u),_.length===0)s.bufferSubData(m,0,v);else{_.sort((S,b)=>S.start-b.start);let x=0;for(let S=1;S<_.length;S++){const b=_[x],E=_[S];E.start<=b.start+b.count+1?b.count=Math.max(b.count,E.start+E.count-b.start):(++x,_[x]=E)}_.length=x+1;for(let S=0,b=_.length;S<b;S++){const E=_[S];s.bufferSubData(m,E.start*v.BYTES_PER_ELEMENT,v,E.start,E.count)}p.clearUpdateRanges()}p.onUploadCallback()}function a(u){return u.isInterleavedBufferAttribute&&(u=u.data),e.get(u)}function l(u){u.isInterleavedBufferAttribute&&(u=u.data);const p=e.get(u);p&&(s.deleteBuffer(p.buffer),e.delete(u))}function d(u,p){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){const v=e.get(u);(!v||v.version<u.version)&&e.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}const m=e.get(u);if(m===void 0)e.set(u,t(u,p));else if(m.version<u.version){if(m.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,u,p),m.version=u.version}}return{get:a,remove:l,update:d}}var jb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qb=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Yb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$b=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qb=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Jb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,eM=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,tM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,iM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rM=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,sM=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,aM=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,oM=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,lM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pM=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,mM=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,gM=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,vM=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,_M=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,SM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bM="gl_FragColor = linearToOutputTexel( gl_FragColor );",MM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,EM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,TM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wM=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,AM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,RM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,CM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,PM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,LM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,IM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,DM=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,NM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,UM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,FM=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,OM=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,zM=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,BM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kM=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,HM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,VM=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,GM=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,WM=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,XM=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,jM=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,qM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,YM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$M=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ZM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,KM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,QM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,JM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,tE=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,aE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oE=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,lE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,uE=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,fE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pE=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,mE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_E=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,SE=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,yE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ME=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,EE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,TE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,AE=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,RE=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,CE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,PE=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,LE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,IE=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,DE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,NE=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,UE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,FE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,OE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zE=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,BE=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,kE=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,HE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,VE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,GE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,WE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const XE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jE=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,YE=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$E=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ZE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,KE=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,QE=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,JE=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,eT=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,tT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iT=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,rT=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sT=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,aT=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,oT=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lT=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cT=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,uT=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fT=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,dT=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,hT=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pT=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mT=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,gT=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vT=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_T=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xT=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ST=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,yT=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bT=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,MT=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ET=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,pt={alphahash_fragment:jb,alphahash_pars_fragment:qb,alphamap_fragment:Yb,alphamap_pars_fragment:$b,alphatest_fragment:Zb,alphatest_pars_fragment:Kb,aomap_fragment:Qb,aomap_pars_fragment:Jb,batching_pars_vertex:eM,batching_vertex:tM,begin_vertex:nM,beginnormal_vertex:iM,bsdfs:rM,iridescence_fragment:sM,bumpmap_pars_fragment:aM,clipping_planes_fragment:oM,clipping_planes_pars_fragment:lM,clipping_planes_pars_vertex:cM,clipping_planes_vertex:uM,color_fragment:fM,color_pars_fragment:dM,color_pars_vertex:hM,color_vertex:pM,common:mM,cube_uv_reflection_fragment:gM,defaultnormal_vertex:vM,displacementmap_pars_vertex:_M,displacementmap_vertex:xM,emissivemap_fragment:SM,emissivemap_pars_fragment:yM,colorspace_fragment:bM,colorspace_pars_fragment:MM,envmap_fragment:EM,envmap_common_pars_fragment:TM,envmap_pars_fragment:wM,envmap_pars_vertex:AM,envmap_physical_pars_fragment:zM,envmap_vertex:RM,fog_vertex:CM,fog_pars_vertex:PM,fog_fragment:LM,fog_pars_fragment:IM,gradientmap_pars_fragment:DM,lightmap_pars_fragment:NM,lights_lambert_fragment:UM,lights_lambert_pars_fragment:FM,lights_pars_begin:OM,lights_toon_fragment:BM,lights_toon_pars_fragment:kM,lights_phong_fragment:HM,lights_phong_pars_fragment:VM,lights_physical_fragment:GM,lights_physical_pars_fragment:WM,lights_fragment_begin:XM,lights_fragment_maps:jM,lights_fragment_end:qM,logdepthbuf_fragment:YM,logdepthbuf_pars_fragment:$M,logdepthbuf_pars_vertex:ZM,logdepthbuf_vertex:KM,map_fragment:QM,map_pars_fragment:JM,map_particle_fragment:eE,map_particle_pars_fragment:tE,metalnessmap_fragment:nE,metalnessmap_pars_fragment:iE,morphinstance_vertex:rE,morphcolor_vertex:sE,morphnormal_vertex:aE,morphtarget_pars_vertex:oE,morphtarget_vertex:lE,normal_fragment_begin:cE,normal_fragment_maps:uE,normal_pars_fragment:fE,normal_pars_vertex:dE,normal_vertex:hE,normalmap_pars_fragment:pE,clearcoat_normal_fragment_begin:mE,clearcoat_normal_fragment_maps:gE,clearcoat_pars_fragment:vE,iridescence_pars_fragment:_E,opaque_fragment:xE,packing:SE,premultiplied_alpha_fragment:yE,project_vertex:bE,dithering_fragment:ME,dithering_pars_fragment:EE,roughnessmap_fragment:TE,roughnessmap_pars_fragment:wE,shadowmap_pars_fragment:AE,shadowmap_pars_vertex:RE,shadowmap_vertex:CE,shadowmask_pars_fragment:PE,skinbase_vertex:LE,skinning_pars_vertex:IE,skinning_vertex:DE,skinnormal_vertex:NE,specularmap_fragment:UE,specularmap_pars_fragment:FE,tonemapping_fragment:OE,tonemapping_pars_fragment:zE,transmission_fragment:BE,transmission_pars_fragment:kE,uv_pars_fragment:HE,uv_pars_vertex:VE,uv_vertex:GE,worldpos_vertex:WE,background_vert:XE,background_frag:jE,backgroundCube_vert:qE,backgroundCube_frag:YE,cube_vert:$E,cube_frag:ZE,depth_vert:KE,depth_frag:QE,distanceRGBA_vert:JE,distanceRGBA_frag:eT,equirect_vert:tT,equirect_frag:nT,linedashed_vert:iT,linedashed_frag:rT,meshbasic_vert:sT,meshbasic_frag:aT,meshlambert_vert:oT,meshlambert_frag:lT,meshmatcap_vert:cT,meshmatcap_frag:uT,meshnormal_vert:fT,meshnormal_frag:dT,meshphong_vert:hT,meshphong_frag:pT,meshphysical_vert:mT,meshphysical_frag:gT,meshtoon_vert:vT,meshtoon_frag:_T,points_vert:xT,points_frag:ST,shadow_vert:yT,shadow_frag:bT,sprite_vert:MT,sprite_frag:ET},Ae={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},Qi={basic:{uniforms:Wn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:Wn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ct(0)}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:Wn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:Wn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:Wn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Ct(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:Wn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:Wn([Ae.points,Ae.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:Wn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:Wn([Ae.common,Ae.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:Wn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:Wn([Ae.sprite,Ae.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distanceRGBA:{uniforms:Wn([Ae.common,Ae.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distanceRGBA_vert,fragmentShader:pt.distanceRGBA_frag},shadow:{uniforms:Wn([Ae.lights,Ae.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};Qi.physical={uniforms:Wn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};const vc={r:0,b:0,g:0},Es=new ir,TT=new Zt;function wT(s,e,t,r,a,l,d){const u=new Ct(0);let p=l===!0?0:1,m,v,_=null,x=0,S=null;function b(L){let A=L.isScene===!0?L.background:null;return A&&A.isTexture&&(A=(L.backgroundBlurriness>0?t:e).get(A)),A}function E(L){let A=!1;const N=b(L);N===null?g(u,p):N&&N.isColor&&(g(N,1),A=!0);const I=s.xr.getEnvironmentBlendMode();I==="additive"?r.buffers.color.setClear(0,0,0,1,d):I==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,d),(s.autoClear||A)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(L,A){const N=b(A);N&&(N.isCubeTexture||N.mapping===Gc)?(v===void 0&&(v=new nr(new $o(1,1,1),new rr({name:"BackgroundCubeMaterial",uniforms:Va(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(I,U,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(v)),Es.copy(A.backgroundRotation),Es.x*=-1,Es.y*=-1,Es.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),v.material.uniforms.envMap.value=N,v.material.uniforms.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(TT.makeRotationFromEuler(Es)),v.material.toneMapped=Lt.getTransfer(N.colorSpace)!==Ht,(_!==N||x!==N.version||S!==s.toneMapping)&&(v.material.needsUpdate=!0,_=N,x=N.version,S=s.toneMapping),v.layers.enableAll(),L.unshift(v,v.geometry,v.material,0,0,null)):N&&N.isTexture&&(m===void 0&&(m=new nr(new Xc(2,2),new rr({name:"BackgroundMaterial",uniforms:Va(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(m)),m.material.uniforms.t2D.value=N,m.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,m.material.toneMapped=Lt.getTransfer(N.colorSpace)!==Ht,N.matrixAutoUpdate===!0&&N.updateMatrix(),m.material.uniforms.uvTransform.value.copy(N.matrix),(_!==N||x!==N.version||S!==s.toneMapping)&&(m.material.needsUpdate=!0,_=N,x=N.version,S=s.toneMapping),m.layers.enableAll(),L.unshift(m,m.geometry,m.material,0,0,null))}function g(L,A){L.getRGB(vc,P_(s)),r.buffers.color.setClear(vc.r,vc.g,vc.b,A,d)}function R(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return u},setClearColor:function(L,A=1){u.set(L),p=A,g(u,p)},getClearAlpha:function(){return p},setClearAlpha:function(L){p=L,g(u,p)},render:E,addToRenderList:y,dispose:R}}function AT(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},a=x(null);let l=a,d=!1;function u(T,B,X,q,ne){let ie=!1;const re=_(q,X,B);l!==re&&(l=re,m(l.object)),ie=S(T,q,X,ne),ie&&b(T,q,X,ne),ne!==null&&e.update(ne,s.ELEMENT_ARRAY_BUFFER),(ie||d)&&(d=!1,A(T,B,X,q),ne!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(ne).buffer))}function p(){return s.createVertexArray()}function m(T){return s.bindVertexArray(T)}function v(T){return s.deleteVertexArray(T)}function _(T,B,X){const q=X.wireframe===!0;let ne=r[T.id];ne===void 0&&(ne={},r[T.id]=ne);let ie=ne[B.id];ie===void 0&&(ie={},ne[B.id]=ie);let re=ie[q];return re===void 0&&(re=x(p()),ie[q]=re),re}function x(T){const B=[],X=[],q=[];for(let ne=0;ne<t;ne++)B[ne]=0,X[ne]=0,q[ne]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:X,attributeDivisors:q,object:T,attributes:{},index:null}}function S(T,B,X,q){const ne=l.attributes,ie=B.attributes;let re=0;const he=X.getAttributes();for(const Q in he)if(he[Q].location>=0){const Ee=ne[Q];let Oe=ie[Q];if(Oe===void 0&&(Q==="instanceMatrix"&&T.instanceMatrix&&(Oe=T.instanceMatrix),Q==="instanceColor"&&T.instanceColor&&(Oe=T.instanceColor)),Ee===void 0||Ee.attribute!==Oe||Oe&&Ee.data!==Oe.data)return!0;re++}return l.attributesNum!==re||l.index!==q}function b(T,B,X,q){const ne={},ie=B.attributes;let re=0;const he=X.getAttributes();for(const Q in he)if(he[Q].location>=0){let Ee=ie[Q];Ee===void 0&&(Q==="instanceMatrix"&&T.instanceMatrix&&(Ee=T.instanceMatrix),Q==="instanceColor"&&T.instanceColor&&(Ee=T.instanceColor));const Oe={};Oe.attribute=Ee,Ee&&Ee.data&&(Oe.data=Ee.data),ne[Q]=Oe,re++}l.attributes=ne,l.attributesNum=re,l.index=q}function E(){const T=l.newAttributes;for(let B=0,X=T.length;B<X;B++)T[B]=0}function y(T){g(T,0)}function g(T,B){const X=l.newAttributes,q=l.enabledAttributes,ne=l.attributeDivisors;X[T]=1,q[T]===0&&(s.enableVertexAttribArray(T),q[T]=1),ne[T]!==B&&(s.vertexAttribDivisor(T,B),ne[T]=B)}function R(){const T=l.newAttributes,B=l.enabledAttributes;for(let X=0,q=B.length;X<q;X++)B[X]!==T[X]&&(s.disableVertexAttribArray(X),B[X]=0)}function L(T,B,X,q,ne,ie,re){re===!0?s.vertexAttribIPointer(T,B,X,ne,ie):s.vertexAttribPointer(T,B,X,q,ne,ie)}function A(T,B,X,q){E();const ne=q.attributes,ie=X.getAttributes(),re=B.defaultAttributeValues;for(const he in ie){const Q=ie[he];if(Q.location>=0){let ve=ne[he];if(ve===void 0&&(he==="instanceMatrix"&&T.instanceMatrix&&(ve=T.instanceMatrix),he==="instanceColor"&&T.instanceColor&&(ve=T.instanceColor)),ve!==void 0){const Ee=ve.normalized,Oe=ve.itemSize,rt=e.get(ve);if(rt===void 0)continue;const We=rt.buffer,$e=rt.type,Ke=rt.bytesPerElement,ae=$e===s.INT||$e===s.UNSIGNED_INT||ve.gpuType===Ah;if(ve.isInterleavedBufferAttribute){const de=ve.data,Re=de.stride,Ge=ve.offset;if(de.isInstancedInterleavedBuffer){for(let Ie=0;Ie<Q.locationSize;Ie++)g(Q.location+Ie,de.meshPerAttribute);T.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Ie=0;Ie<Q.locationSize;Ie++)y(Q.location+Ie);s.bindBuffer(s.ARRAY_BUFFER,We);for(let Ie=0;Ie<Q.locationSize;Ie++)L(Q.location+Ie,Oe/Q.locationSize,$e,Ee,Re*Ke,(Ge+Oe/Q.locationSize*Ie)*Ke,ae)}else{if(ve.isInstancedBufferAttribute){for(let de=0;de<Q.locationSize;de++)g(Q.location+de,ve.meshPerAttribute);T.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let de=0;de<Q.locationSize;de++)y(Q.location+de);s.bindBuffer(s.ARRAY_BUFFER,We);for(let de=0;de<Q.locationSize;de++)L(Q.location+de,Oe/Q.locationSize,$e,Ee,Oe*Ke,Oe/Q.locationSize*de*Ke,ae)}}else if(re!==void 0){const Ee=re[he];if(Ee!==void 0)switch(Ee.length){case 2:s.vertexAttrib2fv(Q.location,Ee);break;case 3:s.vertexAttrib3fv(Q.location,Ee);break;case 4:s.vertexAttrib4fv(Q.location,Ee);break;default:s.vertexAttrib1fv(Q.location,Ee)}}}}R()}function N(){H();for(const T in r){const B=r[T];for(const X in B){const q=B[X];for(const ne in q)v(q[ne].object),delete q[ne];delete B[X]}delete r[T]}}function I(T){if(r[T.id]===void 0)return;const B=r[T.id];for(const X in B){const q=B[X];for(const ne in q)v(q[ne].object),delete q[ne];delete B[X]}delete r[T.id]}function U(T){for(const B in r){const X=r[B];if(X[T.id]===void 0)continue;const q=X[T.id];for(const ne in q)v(q[ne].object),delete q[ne];delete X[T.id]}}function H(){C(),d=!0,l!==a&&(l=a,m(l.object))}function C(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:u,reset:H,resetDefaultState:C,dispose:N,releaseStatesOfGeometry:I,releaseStatesOfProgram:U,initAttributes:E,enableAttribute:y,disableUnusedAttributes:R}}function RT(s,e,t){let r;function a(m){r=m}function l(m,v){s.drawArrays(r,m,v),t.update(v,r,1)}function d(m,v,_){_!==0&&(s.drawArraysInstanced(r,m,v,_),t.update(v,r,_))}function u(m,v,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,v,0,_);let S=0;for(let b=0;b<_;b++)S+=v[b];t.update(S,r,1)}function p(m,v,_,x){if(_===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let b=0;b<m.length;b++)d(m[b],v[b],x[b]);else{S.multiDrawArraysInstancedWEBGL(r,m,0,v,0,x,0,_);let b=0;for(let E=0;E<_;E++)b+=v[E]*x[E];t.update(b,r,1)}}this.setMode=a,this.render=l,this.renderInstances=d,this.renderMultiDraw=u,this.renderMultiDrawInstances=p}function CT(s,e,t,r){let a;function l(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const U=e.get("EXT_texture_filter_anisotropic");a=s.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function d(U){return!(U!==yi&&r.convert(U)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(U){const H=U===Yo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==Ui&&r.convert(U)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==Tr&&!H)}function p(U){if(U==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=t.precision!==void 0?t.precision:"highp";const v=p(m);v!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",v,"instead."),m=v);const _=t.logarithmicDepthBuffer===!0,x=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),S=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_TEXTURE_SIZE),y=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),R=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),L=s.getParameter(s.MAX_VARYING_VECTORS),A=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),N=b>0,I=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:p,textureFormatReadable:d,textureTypeReadable:u,precision:m,logarithmicDepthBuffer:_,reversedDepthBuffer:x,maxTextures:S,maxVertexTextures:b,maxTextureSize:E,maxCubemapSize:y,maxAttributes:g,maxVertexUniforms:R,maxVaryings:L,maxFragmentUniforms:A,vertexTextures:N,maxSamples:I}}function PT(s){const e=this;let t=null,r=0,a=!1,l=!1;const d=new Qr,u=new ht,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(_,x){const S=_.length!==0||x||r!==0||a;return a=x,r=_.length,S},this.beginShadows=function(){l=!0,v(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(_,x){t=v(_,x,0)},this.setState=function(_,x,S){const b=_.clippingPlanes,E=_.clipIntersection,y=_.clipShadows,g=s.get(_);if(!a||b===null||b.length===0||l&&!y)l?v(null):m();else{const R=l?0:r,L=R*4;let A=g.clippingState||null;p.value=A,A=v(b,x,L,S);for(let N=0;N!==L;++N)A[N]=t[N];g.clippingState=A,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=R}};function m(){p.value!==t&&(p.value=t,p.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(_,x,S,b){const E=_!==null?_.length:0;let y=null;if(E!==0){if(y=p.value,b!==!0||y===null){const g=S+E*4,R=x.matrixWorldInverse;u.getNormalMatrix(R),(y===null||y.length<g)&&(y=new Float32Array(g));for(let L=0,A=S;L!==E;++L,A+=4)d.copy(_[L]).applyMatrix4(R,u),d.normal.toArray(y,A),y[A+3]=d.constant}p.value=y,p.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,y}}function LT(s){let e=new WeakMap;function t(d,u){return u===Fd?d.mapping=ka:u===Od&&(d.mapping=Ha),d}function r(d){if(d&&d.isTexture){const u=d.mapping;if(u===Fd||u===Od)if(e.has(d)){const p=e.get(d).texture;return t(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const m=new Sb(p.height);return m.fromEquirectangularTexture(s,d),e.set(d,m),d.addEventListener("dispose",a),t(m.texture,d.mapping)}else return null}}return d}function a(d){const u=d.target;u.removeEventListener("dispose",a);const p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}const Na=4,dv=[.125,.215,.35,.446,.526,.582],Rs=20,sd=new za,hv=new Ct;let ad=null,od=0,ld=0,cd=!1;const ws=(1+Math.sqrt(5))/2,La=1/ws,pv=[new V(-ws,La,0),new V(ws,La,0),new V(-La,0,ws),new V(La,0,ws),new V(0,ws,-La),new V(0,ws,La),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],IT=new V;class mv{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,a=100,l={}){const{size:d=256,position:u=IT}=l;ad=this._renderer.getRenderTarget(),od=this._renderer.getActiveCubeFace(),ld=this._renderer.getActiveMipmapLevel(),cd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(e,r,a,p,u),t>0&&this._blur(p,0,0,t),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_v(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ad,od,ld),this._renderer.xr.enabled=cd,e.scissorTest=!1,_c(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ka||e.mapping===Ha?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ad=this._renderer.getRenderTarget(),od=this._renderer.getActiveCubeFace(),ld=this._renderer.getActiveMipmapLevel(),cd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:er,minFilter:er,generateMipmaps:!1,type:Yo,format:yi,colorSpace:Ns,depthBuffer:!1},a=gv(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gv(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=DT(l)),this._blurMaterial=NT(l,e,t)}return a}_compileMaterial(e){const t=new nr(this._lodPlanes[0],e);this._renderer.compile(t,sd)}_sceneToCubeUV(e,t,r,a,l){const p=new Xn(90,1,t,r),m=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],_=this._renderer,x=_.autoClear,S=_.toneMapping;_.getClearColor(hv),_.toneMapping=wr,_.autoClear=!1,_.state.buffers.depth.getReversed()&&(_.setRenderTarget(a),_.clearDepth(),_.setRenderTarget(null));const E=new A_({name:"PMREM.Background",side:ei,depthWrite:!1,depthTest:!1}),y=new nr(new $o,E);let g=!1;const R=e.background;R?R.isColor&&(E.color.copy(R),e.background=null,g=!0):(E.color.copy(hv),g=!0);for(let L=0;L<6;L++){const A=L%3;A===0?(p.up.set(0,m[L],0),p.position.set(l.x,l.y,l.z),p.lookAt(l.x+v[L],l.y,l.z)):A===1?(p.up.set(0,0,m[L]),p.position.set(l.x,l.y,l.z),p.lookAt(l.x,l.y+v[L],l.z)):(p.up.set(0,m[L],0),p.position.set(l.x,l.y,l.z),p.lookAt(l.x,l.y,l.z+v[L]));const N=this._cubeSize;_c(a,A*N,L>2?N:0,N,N),_.setRenderTarget(a),g&&_.render(y,p),_.render(e,p)}y.geometry.dispose(),y.material.dispose(),_.toneMapping=S,_.autoClear=x,e.background=R}_textureToCubeUV(e,t){const r=this._renderer,a=e.mapping===ka||e.mapping===Ha;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=_v()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vv());const l=a?this._cubemapMaterial:this._equirectMaterial,d=new nr(this._lodPlanes[0],l),u=l.uniforms;u.envMap.value=e;const p=this._cubeSize;_c(t,0,0,3*p,2*p),r.setRenderTarget(t),r.render(d,sd)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const a=this._lodPlanes.length;for(let l=1;l<a;l++){const d=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),u=pv[(a-l-1)%pv.length];this._blur(e,l-1,l,d,u)}t.autoClear=r}_blur(e,t,r,a,l){const d=this._pingPongRenderTarget;this._halfBlur(e,d,t,r,a,"latitudinal",l),this._halfBlur(d,e,r,r,a,"longitudinal",l)}_halfBlur(e,t,r,a,l,d,u){const p=this._renderer,m=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,_=new nr(this._lodPlanes[a],m),x=m.uniforms,S=this._sizeLods[r]-1,b=isFinite(l)?Math.PI/(2*S):2*Math.PI/(2*Rs-1),E=l/b,y=isFinite(l)?1+Math.floor(v*E):Rs;y>Rs&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Rs}`);const g=[];let R=0;for(let U=0;U<Rs;++U){const H=U/E,C=Math.exp(-H*H/2);g.push(C),U===0?R+=C:U<y&&(R+=2*C)}for(let U=0;U<g.length;U++)g[U]=g[U]/R;x.envMap.value=e.texture,x.samples.value=y,x.weights.value=g,x.latitudinal.value=d==="latitudinal",u&&(x.poleAxis.value=u);const{_lodMax:L}=this;x.dTheta.value=b,x.mipInt.value=L-r;const A=this._sizeLods[a],N=3*A*(a>L-Na?a-L+Na:0),I=4*(this._cubeSize-A);_c(t,N,I,3*A,2*A),p.setRenderTarget(t),p.render(_,sd)}}function DT(s){const e=[],t=[],r=[];let a=s;const l=s-Na+1+dv.length;for(let d=0;d<l;d++){const u=Math.pow(2,a);t.push(u);let p=1/u;d>s-Na?p=dv[d-s+Na-1]:d===0&&(p=0),r.push(p);const m=1/(u-2),v=-m,_=1+m,x=[v,v,_,v,_,_,v,v,_,_,v,_],S=6,b=6,E=3,y=2,g=1,R=new Float32Array(E*b*S),L=new Float32Array(y*b*S),A=new Float32Array(g*b*S);for(let I=0;I<S;I++){const U=I%3*2/3-1,H=I>2?0:-1,C=[U,H,0,U+2/3,H,0,U+2/3,H+1,0,U,H,0,U+2/3,H+1,0,U,H+1,0];R.set(C,E*b*I),L.set(x,y*b*I);const T=[I,I,I,I,I,I];A.set(T,g*b*I)}const N=new hi;N.setAttribute("position",new Ni(R,E)),N.setAttribute("uv",new Ni(L,y)),N.setAttribute("faceIndex",new Ni(A,g)),e.push(N),a>Na&&a--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function gv(s,e,t){const r=new Fs(s,e,t);return r.texture.mapping=Gc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function _c(s,e,t,r,a){s.viewport.set(e,t,r,a),s.scissor.set(e,t,r,a)}function NT(s,e,t){const r=new Float32Array(Rs),a=new V(0,1,0);return new rr({name:"SphericalGaussianBlur",defines:{n:Rs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Fh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function vv(){return new rr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function _v(){return new rr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Fh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function UT(s){let e=new WeakMap,t=null;function r(u){if(u&&u.isTexture){const p=u.mapping,m=p===Fd||p===Od,v=p===ka||p===Ha;if(m||v){let _=e.get(u);const x=_!==void 0?_.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return t===null&&(t=new mv(s)),_=m?t.fromEquirectangular(u,_):t.fromCubemap(u,_),_.texture.pmremVersion=u.pmremVersion,e.set(u,_),_.texture;if(_!==void 0)return _.texture;{const S=u.image;return m&&S&&S.height>0||v&&S&&a(S)?(t===null&&(t=new mv(s)),_=m?t.fromEquirectangular(u):t.fromCubemap(u),_.texture.pmremVersion=u.pmremVersion,e.set(u,_),u.addEventListener("dispose",l),_.texture):null}}}return u}function a(u){let p=0;const m=6;for(let v=0;v<m;v++)u[v]!==void 0&&p++;return p===m}function l(u){const p=u.target;p.removeEventListener("dispose",l);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function d(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:d}}function FT(s){const e={};function t(r){if(e[r]!==void 0)return e[r];let a;switch(r){case"WEBGL_depth_texture":a=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=s.getExtension(r)}return e[r]=a,a}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const a=t(r);return a===null&&Go("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function OT(s,e,t,r){const a={},l=new WeakMap;function d(_){const x=_.target;x.index!==null&&e.remove(x.index);for(const b in x.attributes)e.remove(x.attributes[b]);x.removeEventListener("dispose",d),delete a[x.id];const S=l.get(x);S&&(e.remove(S),l.delete(x)),r.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function u(_,x){return a[x.id]===!0||(x.addEventListener("dispose",d),a[x.id]=!0,t.memory.geometries++),x}function p(_){const x=_.attributes;for(const S in x)e.update(x[S],s.ARRAY_BUFFER)}function m(_){const x=[],S=_.index,b=_.attributes.position;let E=0;if(S!==null){const R=S.array;E=S.version;for(let L=0,A=R.length;L<A;L+=3){const N=R[L+0],I=R[L+1],U=R[L+2];x.push(N,I,I,U,U,N)}}else if(b!==void 0){const R=b.array;E=b.version;for(let L=0,A=R.length/3-1;L<A;L+=3){const N=L+0,I=L+1,U=L+2;x.push(N,I,I,U,U,N)}}else return;const y=new(E_(x)?C_:R_)(x,1);y.version=E;const g=l.get(_);g&&e.remove(g),l.set(_,y)}function v(_){const x=l.get(_);if(x){const S=_.index;S!==null&&x.version<S.version&&m(_)}else m(_);return l.get(_)}return{get:u,update:p,getWireframeAttribute:v}}function zT(s,e,t){let r;function a(x){r=x}let l,d;function u(x){l=x.type,d=x.bytesPerElement}function p(x,S){s.drawElements(r,S,l,x*d),t.update(S,r,1)}function m(x,S,b){b!==0&&(s.drawElementsInstanced(r,S,l,x*d,b),t.update(S,r,b))}function v(x,S,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,S,0,l,x,0,b);let y=0;for(let g=0;g<b;g++)y+=S[g];t.update(y,r,1)}function _(x,S,b,E){if(b===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let g=0;g<x.length;g++)m(x[g]/d,S[g],E[g]);else{y.multiDrawElementsInstancedWEBGL(r,S,0,l,x,0,E,0,b);let g=0;for(let R=0;R<b;R++)g+=S[R]*E[R];t.update(g,r,1)}}this.setMode=a,this.setIndex=u,this.render=p,this.renderInstances=m,this.renderMultiDraw=v,this.renderMultiDrawInstances=_}function BT(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,d,u){switch(t.calls++,d){case s.TRIANGLES:t.triangles+=u*(l/3);break;case s.LINES:t.lines+=u*(l/2);break;case s.LINE_STRIP:t.lines+=u*(l-1);break;case s.LINE_LOOP:t.lines+=u*l;break;case s.POINTS:t.points+=u*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:r}}function kT(s,e,t){const r=new WeakMap,a=new Vt;function l(d,u,p){const m=d.morphTargetInfluences,v=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,_=v!==void 0?v.length:0;let x=r.get(u);if(x===void 0||x.count!==_){let C=function(){U.dispose(),r.delete(u),u.removeEventListener("dispose",C)};x!==void 0&&x.texture.dispose();const S=u.morphAttributes.position!==void 0,b=u.morphAttributes.normal!==void 0,E=u.morphAttributes.color!==void 0,y=u.morphAttributes.position||[],g=u.morphAttributes.normal||[],R=u.morphAttributes.color||[];let L=0;S===!0&&(L=1),b===!0&&(L=2),E===!0&&(L=3);let A=u.attributes.position.count*L,N=1;A>e.maxTextureSize&&(N=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const I=new Float32Array(A*N*4*_),U=new T_(I,A,N,_);U.type=Tr,U.needsUpdate=!0;const H=L*4;for(let T=0;T<_;T++){const B=y[T],X=g[T],q=R[T],ne=A*N*4*T;for(let ie=0;ie<B.count;ie++){const re=ie*H;S===!0&&(a.fromBufferAttribute(B,ie),I[ne+re+0]=a.x,I[ne+re+1]=a.y,I[ne+re+2]=a.z,I[ne+re+3]=0),b===!0&&(a.fromBufferAttribute(X,ie),I[ne+re+4]=a.x,I[ne+re+5]=a.y,I[ne+re+6]=a.z,I[ne+re+7]=0),E===!0&&(a.fromBufferAttribute(q,ie),I[ne+re+8]=a.x,I[ne+re+9]=a.y,I[ne+re+10]=a.z,I[ne+re+11]=q.itemSize===4?a.w:1)}}x={count:_,texture:U,size:new at(A,N)},r.set(u,x),u.addEventListener("dispose",C)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)p.getUniforms().setValue(s,"morphTexture",d.morphTexture,t);else{let S=0;for(let E=0;E<m.length;E++)S+=m[E];const b=u.morphTargetsRelative?1:1-S;p.getUniforms().setValue(s,"morphTargetBaseInfluence",b),p.getUniforms().setValue(s,"morphTargetInfluences",m)}p.getUniforms().setValue(s,"morphTargetsTexture",x.texture,t),p.getUniforms().setValue(s,"morphTargetsTextureSize",x.size)}return{update:l}}function HT(s,e,t,r){let a=new WeakMap;function l(p){const m=r.render.frame,v=p.geometry,_=e.get(p,v);if(a.get(_)!==m&&(e.update(_),a.set(_,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",u)===!1&&p.addEventListener("dispose",u),a.get(p)!==m&&(t.update(p.instanceMatrix,s.ARRAY_BUFFER),p.instanceColor!==null&&t.update(p.instanceColor,s.ARRAY_BUFFER),a.set(p,m))),p.isSkinnedMesh){const x=p.skeleton;a.get(x)!==m&&(x.update(),a.set(x,m))}return _}function d(){a=new WeakMap}function u(p){const m=p.target;m.removeEventListener("dispose",u),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:l,dispose:d}}const k_=new ti,xv=new D_(1,1),H_=new T_,V_=new rb,G_=new I_,Sv=[],yv=[],bv=new Float32Array(16),Mv=new Float32Array(9),Ev=new Float32Array(4);function ja(s,e,t){const r=s[0];if(r<=0||r>0)return s;const a=e*t;let l=Sv[a];if(l===void 0&&(l=new Float32Array(a),Sv[a]=l),e!==0){r.toArray(l,0);for(let d=1,u=0;d!==e;++d)u+=t,s[d].toArray(l,u)}return l}function gn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function vn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function jc(s,e){let t=yv[e];t===void 0&&(t=new Int32Array(e),yv[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function VT(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function GT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;s.uniform2fv(this.addr,e),vn(t,e)}}function WT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;s.uniform3fv(this.addr,e),vn(t,e)}}function XT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;s.uniform4fv(this.addr,e),vn(t,e)}}function jT(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(gn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,r))return;Ev.set(r),s.uniformMatrix2fv(this.addr,!1,Ev),vn(t,r)}}function qT(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(gn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,r))return;Mv.set(r),s.uniformMatrix3fv(this.addr,!1,Mv),vn(t,r)}}function YT(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(gn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,r))return;bv.set(r),s.uniformMatrix4fv(this.addr,!1,bv),vn(t,r)}}function $T(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function ZT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;s.uniform2iv(this.addr,e),vn(t,e)}}function KT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;s.uniform3iv(this.addr,e),vn(t,e)}}function QT(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;s.uniform4iv(this.addr,e),vn(t,e)}}function JT(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function e1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;s.uniform2uiv(this.addr,e),vn(t,e)}}function t1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;s.uniform3uiv(this.addr,e),vn(t,e)}}function n1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;s.uniform4uiv(this.addr,e),vn(t,e)}}function i1(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a);let l;this.type===s.SAMPLER_2D_SHADOW?(xv.compareFunction=M_,l=xv):l=k_,t.setTexture2D(e||l,a)}function r1(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTexture3D(e||V_,a)}function s1(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTextureCube(e||G_,a)}function a1(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTexture2DArray(e||H_,a)}function o1(s){switch(s){case 5126:return VT;case 35664:return GT;case 35665:return WT;case 35666:return XT;case 35674:return jT;case 35675:return qT;case 35676:return YT;case 5124:case 35670:return $T;case 35667:case 35671:return ZT;case 35668:case 35672:return KT;case 35669:case 35673:return QT;case 5125:return JT;case 36294:return e1;case 36295:return t1;case 36296:return n1;case 35678:case 36198:case 36298:case 36306:case 35682:return i1;case 35679:case 36299:case 36307:return r1;case 35680:case 36300:case 36308:case 36293:return s1;case 36289:case 36303:case 36311:case 36292:return a1}}function l1(s,e){s.uniform1fv(this.addr,e)}function c1(s,e){const t=ja(e,this.size,2);s.uniform2fv(this.addr,t)}function u1(s,e){const t=ja(e,this.size,3);s.uniform3fv(this.addr,t)}function f1(s,e){const t=ja(e,this.size,4);s.uniform4fv(this.addr,t)}function d1(s,e){const t=ja(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function h1(s,e){const t=ja(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function p1(s,e){const t=ja(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function m1(s,e){s.uniform1iv(this.addr,e)}function g1(s,e){s.uniform2iv(this.addr,e)}function v1(s,e){s.uniform3iv(this.addr,e)}function _1(s,e){s.uniform4iv(this.addr,e)}function x1(s,e){s.uniform1uiv(this.addr,e)}function S1(s,e){s.uniform2uiv(this.addr,e)}function y1(s,e){s.uniform3uiv(this.addr,e)}function b1(s,e){s.uniform4uiv(this.addr,e)}function M1(s,e,t){const r=this.cache,a=e.length,l=jc(t,a);gn(r,l)||(s.uniform1iv(this.addr,l),vn(r,l));for(let d=0;d!==a;++d)t.setTexture2D(e[d]||k_,l[d])}function E1(s,e,t){const r=this.cache,a=e.length,l=jc(t,a);gn(r,l)||(s.uniform1iv(this.addr,l),vn(r,l));for(let d=0;d!==a;++d)t.setTexture3D(e[d]||V_,l[d])}function T1(s,e,t){const r=this.cache,a=e.length,l=jc(t,a);gn(r,l)||(s.uniform1iv(this.addr,l),vn(r,l));for(let d=0;d!==a;++d)t.setTextureCube(e[d]||G_,l[d])}function w1(s,e,t){const r=this.cache,a=e.length,l=jc(t,a);gn(r,l)||(s.uniform1iv(this.addr,l),vn(r,l));for(let d=0;d!==a;++d)t.setTexture2DArray(e[d]||H_,l[d])}function A1(s){switch(s){case 5126:return l1;case 35664:return c1;case 35665:return u1;case 35666:return f1;case 35674:return d1;case 35675:return h1;case 35676:return p1;case 5124:case 35670:return m1;case 35667:case 35671:return g1;case 35668:case 35672:return v1;case 35669:case 35673:return _1;case 5125:return x1;case 36294:return S1;case 36295:return y1;case 36296:return b1;case 35678:case 36198:case 36298:case 36306:case 35682:return M1;case 35679:case 36299:case 36307:return E1;case 35680:case 36300:case 36308:case 36293:return T1;case 36289:case 36303:case 36311:case 36292:return w1}}class R1{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=o1(t.type)}}class C1{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=A1(t.type)}}class P1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const a=this.seq;for(let l=0,d=a.length;l!==d;++l){const u=a[l];u.setValue(e,t[u.id],r)}}}const ud=/(\w+)(\])?(\[|\.)?/g;function Tv(s,e){s.seq.push(e),s.map[e.id]=e}function L1(s,e,t){const r=s.name,a=r.length;for(ud.lastIndex=0;;){const l=ud.exec(r),d=ud.lastIndex;let u=l[1];const p=l[2]==="]",m=l[3];if(p&&(u=u|0),m===void 0||m==="["&&d+2===a){Tv(t,m===void 0?new R1(u,s,e):new C1(u,s,e));break}else{let _=t.map[u];_===void 0&&(_=new P1(u),Tv(t,_)),t=_}}}class Pc{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<r;++a){const l=e.getActiveUniform(t,a),d=e.getUniformLocation(t,l.name);L1(l,d,this)}}setValue(e,t,r,a){const l=this.map[t];l!==void 0&&l.setValue(e,r,a)}setOptional(e,t,r){const a=t[r];a!==void 0&&this.setValue(e,r,a)}static upload(e,t,r,a){for(let l=0,d=t.length;l!==d;++l){const u=t[l],p=r[u.id];p.needsUpdate!==!1&&u.setValue(e,p.value,a)}}static seqWithValue(e,t){const r=[];for(let a=0,l=e.length;a!==l;++a){const d=e[a];d.id in t&&r.push(d)}return r}}function wv(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const I1=37297;let D1=0;function N1(s,e){const t=s.split(`
`),r=[],a=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let d=a;d<l;d++){const u=d+1;r.push(`${u===e?">":" "} ${u}: ${t[d]}`)}return r.join(`
`)}const Av=new ht;function U1(s){Lt._getMatrix(Av,Lt.workingColorSpace,s);const e=`mat3( ${Av.elements.map(t=>t.toFixed(4))} )`;switch(Lt.getTransfer(s)){case Dc:return[e,"LinearTransferOETF"];case Ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Rv(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),l=(s.getShaderInfoLog(e)||"").trim();if(r&&l==="")return"";const d=/ERROR: 0:(\d+)/.exec(l);if(d){const u=parseInt(d[1]);return t.toUpperCase()+`

`+l+`

`+N1(s.getShaderSource(e),u)}else return l}function F1(s,e){const t=U1(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function O1(s,e){let t;switch(e){case vy:t="Linear";break;case _y:t="Reinhard";break;case xy:t="Cineon";break;case d_:t="ACESFilmic";break;case yy:t="AgX";break;case by:t="Neutral";break;case Sy:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const xc=new V;function z1(){Lt.getLuminanceCoefficients(xc);const s=xc.x.toFixed(4),e=xc.y.toFixed(4),t=xc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lo).join(`
`)}function k1(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function H1(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){const l=s.getActiveAttrib(e,a),d=l.name;let u=1;l.type===s.FLOAT_MAT2&&(u=2),l.type===s.FLOAT_MAT3&&(u=3),l.type===s.FLOAT_MAT4&&(u=4),t[d]={type:l.type,location:s.getAttribLocation(e,d),locationSize:u}}return t}function Lo(s){return s!==""}function Cv(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Pv(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const V1=/^[ \t]*#include +<([\w\d./]+)>/gm;function xh(s){return s.replace(V1,W1)}const G1=new Map;function W1(s,e){let t=pt[e];if(t===void 0){const r=G1.get(e);if(r!==void 0)t=pt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return xh(t)}const X1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lv(s){return s.replace(X1,j1)}function j1(s,e,t,r){let a="";for(let l=parseInt(e);l<parseInt(t);l++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return a}function Iv(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function q1(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===wh?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Tc?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ki&&(e="SHADOWMAP_TYPE_VSM"),e}function Y1(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ka:case Ha:e="ENVMAP_TYPE_CUBE";break;case Gc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function $1(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ha&&(e="ENVMAP_MODE_REFRACTION"),e}function Z1(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case f_:e="ENVMAP_BLENDING_MULTIPLY";break;case my:e="ENVMAP_BLENDING_MIX";break;case gy:e="ENVMAP_BLENDING_ADD";break}return e}function K1(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function Q1(s,e,t,r){const a=s.getContext(),l=t.defines;let d=t.vertexShader,u=t.fragmentShader;const p=q1(t),m=Y1(t),v=$1(t),_=Z1(t),x=K1(t),S=B1(t),b=k1(l),E=a.createProgram();let y,g,R=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(Lo).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(Lo).join(`
`),g.length>0&&(g+=`
`)):(y=[Iv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+v:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lo).join(`
`),g=[Iv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.envMap?"#define "+v:"",t.envMap?"#define "+_:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wr?"#define TONE_MAPPING":"",t.toneMapping!==wr?pt.tonemapping_pars_fragment:"",t.toneMapping!==wr?O1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,F1("linearToOutputTexel",t.outputColorSpace),z1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Lo).join(`
`)),d=xh(d),d=Cv(d,t),d=Pv(d,t),u=xh(u),u=Cv(u,t),u=Pv(u,t),d=Lv(d),u=Lv(u),t.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,y=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===Og?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Og?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const L=R+y+d,A=R+g+u,N=wv(a,a.VERTEX_SHADER,L),I=wv(a,a.FRAGMENT_SHADER,A);a.attachShader(E,N),a.attachShader(E,I),t.index0AttributeName!==void 0?a.bindAttribLocation(E,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(E,0,"position"),a.linkProgram(E);function U(B){if(s.debug.checkShaderErrors){const X=a.getProgramInfoLog(E)||"",q=a.getShaderInfoLog(N)||"",ne=a.getShaderInfoLog(I)||"",ie=X.trim(),re=q.trim(),he=ne.trim();let Q=!0,ve=!0;if(a.getProgramParameter(E,a.LINK_STATUS)===!1)if(Q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(a,E,N,I);else{const Ee=Rv(a,N,"vertex"),Oe=Rv(a,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(E,a.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+ie+`
`+Ee+`
`+Oe)}else ie!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ie):(re===""||he==="")&&(ve=!1);ve&&(B.diagnostics={runnable:Q,programLog:ie,vertexShader:{log:re,prefix:y},fragmentShader:{log:he,prefix:g}})}a.deleteShader(N),a.deleteShader(I),H=new Pc(a,E),C=H1(a,E)}let H;this.getUniforms=function(){return H===void 0&&U(this),H};let C;this.getAttributes=function(){return C===void 0&&U(this),C};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=a.getProgramParameter(E,I1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=D1++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=N,this.fragmentShader=I,this}let J1=0;class ew{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,a=this._getShaderStage(t),l=this._getShaderStage(r),d=this._getShaderCacheForMaterial(e);return d.has(a)===!1&&(d.add(a),a.usedTimes++),d.has(l)===!1&&(d.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new tw(e),t.set(e,r)),r}}class tw{constructor(e){this.id=J1++,this.code=e,this.usedTimes=0}}function nw(s,e,t,r,a,l,d){const u=new Wo,p=new ew,m=new Set,v=[],_=a.logarithmicDepthBuffer,x=a.vertexTextures;let S=a.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(C){return m.add(C),C===0?"uv":`uv${C}`}function y(C,T,B,X,q){const ne=X.fog,ie=q.geometry,re=C.isMeshStandardMaterial?X.environment:null,he=(C.isMeshStandardMaterial?t:e).get(C.envMap||re),Q=he&&he.mapping===Gc?he.image.height:null,ve=b[C.type];C.precision!==null&&(S=a.getMaxPrecision(C.precision),S!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",S,"instead."));const Ee=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Oe=Ee!==void 0?Ee.length:0;let rt=0;ie.morphAttributes.position!==void 0&&(rt=1),ie.morphAttributes.normal!==void 0&&(rt=2),ie.morphAttributes.color!==void 0&&(rt=3);let We,$e,Ke,ae;if(ve){const ft=Qi[ve];We=ft.vertexShader,$e=ft.fragmentShader}else We=C.vertexShader,$e=C.fragmentShader,p.update(C),Ke=p.getVertexShaderID(C),ae=p.getFragmentShaderID(C);const de=s.getRenderTarget(),Re=s.state.buffers.depth.getReversed(),Ge=q.isInstancedMesh===!0,Ie=q.isBatchedMesh===!0,ct=!!C.map,Xt=!!C.matcap,O=!!he,Tt=!!C.aoMap,Qe=!!C.lightMap,Ve=!!C.bumpMap,Ce=!!C.normalMap,Et=!!C.displacementMap,De=!!C.emissiveMap,Ze=!!C.metalnessMap,wt=!!C.roughnessMap,Ut=C.anisotropy>0,D=C.clearcoat>0,w=C.dispersion>0,Y=C.iridescence>0,oe=C.sheen>0,le=C.transmission>0,se=Ut&&!!C.anisotropyMap,He=D&&!!C.clearcoatMap,be=D&&!!C.clearcoatNormalMap,Fe=D&&!!C.clearcoatRoughnessMap,ke=Y&&!!C.iridescenceMap,_e=Y&&!!C.iridescenceThicknessMap,Te=oe&&!!C.sheenColorMap,Be=oe&&!!C.sheenRoughnessMap,z=!!C.specularMap,$=!!C.specularColorMap,Se=!!C.specularIntensityMap,k=le&&!!C.transmissionMap,fe=le&&!!C.thicknessMap,xe=!!C.gradientMap,Pe=!!C.alphaMap,pe=C.alphaTest>0,ce=!!C.alphaHash,Le=!!C.extensions;let Ye=wr;C.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(Ye=s.toneMapping);const yt={shaderID:ve,shaderType:C.type,shaderName:C.name,vertexShader:We,fragmentShader:$e,defines:C.defines,customVertexShaderID:Ke,customFragmentShaderID:ae,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:S,batching:Ie,batchingColor:Ie&&q._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&q.instanceColor!==null,instancingMorph:Ge&&q.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:de===null?s.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:Ns,alphaToCoverage:!!C.alphaToCoverage,map:ct,matcap:Xt,envMap:O,envMapMode:O&&he.mapping,envMapCubeUVHeight:Q,aoMap:Tt,lightMap:Qe,bumpMap:Ve,normalMap:Ce,displacementMap:x&&Et,emissiveMap:De,normalMapObjectSpace:Ce&&C.normalMapType===wy,normalMapTangentSpace:Ce&&C.normalMapType===b_,metalnessMap:Ze,roughnessMap:wt,anisotropy:Ut,anisotropyMap:se,clearcoat:D,clearcoatMap:He,clearcoatNormalMap:be,clearcoatRoughnessMap:Fe,dispersion:w,iridescence:Y,iridescenceMap:ke,iridescenceThicknessMap:_e,sheen:oe,sheenColorMap:Te,sheenRoughnessMap:Be,specularMap:z,specularColorMap:$,specularIntensityMap:Se,transmission:le,transmissionMap:k,thicknessMap:fe,gradientMap:xe,opaque:C.transparent===!1&&C.blending===Fa&&C.alphaToCoverage===!1,alphaMap:Pe,alphaTest:pe,alphaHash:ce,combine:C.combine,mapUv:ct&&E(C.map.channel),aoMapUv:Tt&&E(C.aoMap.channel),lightMapUv:Qe&&E(C.lightMap.channel),bumpMapUv:Ve&&E(C.bumpMap.channel),normalMapUv:Ce&&E(C.normalMap.channel),displacementMapUv:Et&&E(C.displacementMap.channel),emissiveMapUv:De&&E(C.emissiveMap.channel),metalnessMapUv:Ze&&E(C.metalnessMap.channel),roughnessMapUv:wt&&E(C.roughnessMap.channel),anisotropyMapUv:se&&E(C.anisotropyMap.channel),clearcoatMapUv:He&&E(C.clearcoatMap.channel),clearcoatNormalMapUv:be&&E(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Fe&&E(C.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&E(C.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&E(C.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&E(C.sheenColorMap.channel),sheenRoughnessMapUv:Be&&E(C.sheenRoughnessMap.channel),specularMapUv:z&&E(C.specularMap.channel),specularColorMapUv:$&&E(C.specularColorMap.channel),specularIntensityMapUv:Se&&E(C.specularIntensityMap.channel),transmissionMapUv:k&&E(C.transmissionMap.channel),thicknessMapUv:fe&&E(C.thicknessMap.channel),alphaMapUv:Pe&&E(C.alphaMap.channel),vertexTangents:!!ie.attributes.tangent&&(Ce||Ut),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!ie.attributes.uv&&(ct||Pe),fog:!!ne,useFog:C.fog===!0,fogExp2:!!ne&&ne.isFogExp2,flatShading:C.flatShading===!0&&C.wireframe===!1,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:Re,skinning:q.isSkinnedMesh===!0,morphTargets:ie.morphAttributes.position!==void 0,morphNormals:ie.morphAttributes.normal!==void 0,morphColors:ie.morphAttributes.color!==void 0,morphTargetsCount:Oe,morphTextureStride:rt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:C.dithering,shadowMapEnabled:s.shadowMap.enabled&&B.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ye,decodeVideoTexture:ct&&C.map.isVideoTexture===!0&&Lt.getTransfer(C.map.colorSpace)===Ht,decodeVideoTextureEmissive:De&&C.emissiveMap.isVideoTexture===!0&&Lt.getTransfer(C.emissiveMap.colorSpace)===Ht,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===Er,flipSided:C.side===ei,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:Le&&C.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&C.extensions.multiDraw===!0||Ie)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return yt.vertexUv1s=m.has(1),yt.vertexUv2s=m.has(2),yt.vertexUv3s=m.has(3),m.clear(),yt}function g(C){const T=[];if(C.shaderID?T.push(C.shaderID):(T.push(C.customVertexShaderID),T.push(C.customFragmentShaderID)),C.defines!==void 0)for(const B in C.defines)T.push(B),T.push(C.defines[B]);return C.isRawShaderMaterial===!1&&(R(T,C),L(T,C),T.push(s.outputColorSpace)),T.push(C.customProgramCacheKey),T.join()}function R(C,T){C.push(T.precision),C.push(T.outputColorSpace),C.push(T.envMapMode),C.push(T.envMapCubeUVHeight),C.push(T.mapUv),C.push(T.alphaMapUv),C.push(T.lightMapUv),C.push(T.aoMapUv),C.push(T.bumpMapUv),C.push(T.normalMapUv),C.push(T.displacementMapUv),C.push(T.emissiveMapUv),C.push(T.metalnessMapUv),C.push(T.roughnessMapUv),C.push(T.anisotropyMapUv),C.push(T.clearcoatMapUv),C.push(T.clearcoatNormalMapUv),C.push(T.clearcoatRoughnessMapUv),C.push(T.iridescenceMapUv),C.push(T.iridescenceThicknessMapUv),C.push(T.sheenColorMapUv),C.push(T.sheenRoughnessMapUv),C.push(T.specularMapUv),C.push(T.specularColorMapUv),C.push(T.specularIntensityMapUv),C.push(T.transmissionMapUv),C.push(T.thicknessMapUv),C.push(T.combine),C.push(T.fogExp2),C.push(T.sizeAttenuation),C.push(T.morphTargetsCount),C.push(T.morphAttributeCount),C.push(T.numDirLights),C.push(T.numPointLights),C.push(T.numSpotLights),C.push(T.numSpotLightMaps),C.push(T.numHemiLights),C.push(T.numRectAreaLights),C.push(T.numDirLightShadows),C.push(T.numPointLightShadows),C.push(T.numSpotLightShadows),C.push(T.numSpotLightShadowsWithMaps),C.push(T.numLightProbes),C.push(T.shadowMapType),C.push(T.toneMapping),C.push(T.numClippingPlanes),C.push(T.numClipIntersection),C.push(T.depthPacking)}function L(C,T){u.disableAll(),T.supportsVertexTextures&&u.enable(0),T.instancing&&u.enable(1),T.instancingColor&&u.enable(2),T.instancingMorph&&u.enable(3),T.matcap&&u.enable(4),T.envMap&&u.enable(5),T.normalMapObjectSpace&&u.enable(6),T.normalMapTangentSpace&&u.enable(7),T.clearcoat&&u.enable(8),T.iridescence&&u.enable(9),T.alphaTest&&u.enable(10),T.vertexColors&&u.enable(11),T.vertexAlphas&&u.enable(12),T.vertexUv1s&&u.enable(13),T.vertexUv2s&&u.enable(14),T.vertexUv3s&&u.enable(15),T.vertexTangents&&u.enable(16),T.anisotropy&&u.enable(17),T.alphaHash&&u.enable(18),T.batching&&u.enable(19),T.dispersion&&u.enable(20),T.batchingColor&&u.enable(21),T.gradientMap&&u.enable(22),C.push(u.mask),u.disableAll(),T.fog&&u.enable(0),T.useFog&&u.enable(1),T.flatShading&&u.enable(2),T.logarithmicDepthBuffer&&u.enable(3),T.reversedDepthBuffer&&u.enable(4),T.skinning&&u.enable(5),T.morphTargets&&u.enable(6),T.morphNormals&&u.enable(7),T.morphColors&&u.enable(8),T.premultipliedAlpha&&u.enable(9),T.shadowMapEnabled&&u.enable(10),T.doubleSided&&u.enable(11),T.flipSided&&u.enable(12),T.useDepthPacking&&u.enable(13),T.dithering&&u.enable(14),T.transmission&&u.enable(15),T.sheen&&u.enable(16),T.opaque&&u.enable(17),T.pointsUvs&&u.enable(18),T.decodeVideoTexture&&u.enable(19),T.decodeVideoTextureEmissive&&u.enable(20),T.alphaToCoverage&&u.enable(21),C.push(u.mask)}function A(C){const T=b[C.type];let B;if(T){const X=Qi[T];B=mh.clone(X.uniforms)}else B=C.uniforms;return B}function N(C,T){let B;for(let X=0,q=v.length;X<q;X++){const ne=v[X];if(ne.cacheKey===T){B=ne,++B.usedTimes;break}}return B===void 0&&(B=new Q1(s,T,C,l),v.push(B)),B}function I(C){if(--C.usedTimes===0){const T=v.indexOf(C);v[T]=v[v.length-1],v.pop(),C.destroy()}}function U(C){p.remove(C)}function H(){p.dispose()}return{getParameters:y,getProgramCacheKey:g,getUniforms:A,acquireProgram:N,releaseProgram:I,releaseShaderCache:U,programs:v,dispose:H}}function iw(){let s=new WeakMap;function e(d){return s.has(d)}function t(d){let u=s.get(d);return u===void 0&&(u={},s.set(d,u)),u}function r(d){s.delete(d)}function a(d,u,p){s.get(d)[u]=p}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:a,dispose:l}}function rw(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Dv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Nv(){const s=[];let e=0;const t=[],r=[],a=[];function l(){e=0,t.length=0,r.length=0,a.length=0}function d(_,x,S,b,E,y){let g=s[e];return g===void 0?(g={id:_.id,object:_,geometry:x,material:S,groupOrder:b,renderOrder:_.renderOrder,z:E,group:y},s[e]=g):(g.id=_.id,g.object=_,g.geometry=x,g.material=S,g.groupOrder=b,g.renderOrder=_.renderOrder,g.z=E,g.group=y),e++,g}function u(_,x,S,b,E,y){const g=d(_,x,S,b,E,y);S.transmission>0?r.push(g):S.transparent===!0?a.push(g):t.push(g)}function p(_,x,S,b,E,y){const g=d(_,x,S,b,E,y);S.transmission>0?r.unshift(g):S.transparent===!0?a.unshift(g):t.unshift(g)}function m(_,x){t.length>1&&t.sort(_||rw),r.length>1&&r.sort(x||Dv),a.length>1&&a.sort(x||Dv)}function v(){for(let _=e,x=s.length;_<x;_++){const S=s[_];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:r,transparent:a,init:l,push:u,unshift:p,finish:v,sort:m}}function sw(){let s=new WeakMap;function e(r,a){const l=s.get(r);let d;return l===void 0?(d=new Nv,s.set(r,[d])):a>=l.length?(d=new Nv,l.push(d)):d=l[a],d}function t(){s=new WeakMap}return{get:e,dispose:t}}function aw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new Ct};break;case"SpotLight":t={position:new V,direction:new V,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":t={color:new Ct,position:new V,halfWidth:new V,halfHeight:new V};break}return s[e.id]=t,t}}}function ow(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let lw=0;function cw(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function uw(s){const e=new aw,t=ow(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)r.probe.push(new V);const a=new V,l=new Zt,d=new Zt;function u(m){let v=0,_=0,x=0;for(let C=0;C<9;C++)r.probe[C].set(0,0,0);let S=0,b=0,E=0,y=0,g=0,R=0,L=0,A=0,N=0,I=0,U=0;m.sort(cw);for(let C=0,T=m.length;C<T;C++){const B=m[C],X=B.color,q=B.intensity,ne=B.distance,ie=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)v+=X.r*q,_+=X.g*q,x+=X.b*q;else if(B.isLightProbe){for(let re=0;re<9;re++)r.probe[re].addScaledVector(B.sh.coefficients[re],q);U++}else if(B.isDirectionalLight){const re=e.get(B);if(re.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const he=B.shadow,Q=t.get(B);Q.shadowIntensity=he.intensity,Q.shadowBias=he.bias,Q.shadowNormalBias=he.normalBias,Q.shadowRadius=he.radius,Q.shadowMapSize=he.mapSize,r.directionalShadow[S]=Q,r.directionalShadowMap[S]=ie,r.directionalShadowMatrix[S]=B.shadow.matrix,R++}r.directional[S]=re,S++}else if(B.isSpotLight){const re=e.get(B);re.position.setFromMatrixPosition(B.matrixWorld),re.color.copy(X).multiplyScalar(q),re.distance=ne,re.coneCos=Math.cos(B.angle),re.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),re.decay=B.decay,r.spot[E]=re;const he=B.shadow;if(B.map&&(r.spotLightMap[N]=B.map,N++,he.updateMatrices(B),B.castShadow&&I++),r.spotLightMatrix[E]=he.matrix,B.castShadow){const Q=t.get(B);Q.shadowIntensity=he.intensity,Q.shadowBias=he.bias,Q.shadowNormalBias=he.normalBias,Q.shadowRadius=he.radius,Q.shadowMapSize=he.mapSize,r.spotShadow[E]=Q,r.spotShadowMap[E]=ie,A++}E++}else if(B.isRectAreaLight){const re=e.get(B);re.color.copy(X).multiplyScalar(q),re.halfWidth.set(B.width*.5,0,0),re.halfHeight.set(0,B.height*.5,0),r.rectArea[y]=re,y++}else if(B.isPointLight){const re=e.get(B);if(re.color.copy(B.color).multiplyScalar(B.intensity),re.distance=B.distance,re.decay=B.decay,B.castShadow){const he=B.shadow,Q=t.get(B);Q.shadowIntensity=he.intensity,Q.shadowBias=he.bias,Q.shadowNormalBias=he.normalBias,Q.shadowRadius=he.radius,Q.shadowMapSize=he.mapSize,Q.shadowCameraNear=he.camera.near,Q.shadowCameraFar=he.camera.far,r.pointShadow[b]=Q,r.pointShadowMap[b]=ie,r.pointShadowMatrix[b]=B.shadow.matrix,L++}r.point[b]=re,b++}else if(B.isHemisphereLight){const re=e.get(B);re.skyColor.copy(B.color).multiplyScalar(q),re.groundColor.copy(B.groundColor).multiplyScalar(q),r.hemi[g]=re,g++}}y>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ae.LTC_FLOAT_1,r.rectAreaLTC2=Ae.LTC_FLOAT_2):(r.rectAreaLTC1=Ae.LTC_HALF_1,r.rectAreaLTC2=Ae.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=_,r.ambient[2]=x;const H=r.hash;(H.directionalLength!==S||H.pointLength!==b||H.spotLength!==E||H.rectAreaLength!==y||H.hemiLength!==g||H.numDirectionalShadows!==R||H.numPointShadows!==L||H.numSpotShadows!==A||H.numSpotMaps!==N||H.numLightProbes!==U)&&(r.directional.length=S,r.spot.length=E,r.rectArea.length=y,r.point.length=b,r.hemi.length=g,r.directionalShadow.length=R,r.directionalShadowMap.length=R,r.pointShadow.length=L,r.pointShadowMap.length=L,r.spotShadow.length=A,r.spotShadowMap.length=A,r.directionalShadowMatrix.length=R,r.pointShadowMatrix.length=L,r.spotLightMatrix.length=A+N-I,r.spotLightMap.length=N,r.numSpotLightShadowsWithMaps=I,r.numLightProbes=U,H.directionalLength=S,H.pointLength=b,H.spotLength=E,H.rectAreaLength=y,H.hemiLength=g,H.numDirectionalShadows=R,H.numPointShadows=L,H.numSpotShadows=A,H.numSpotMaps=N,H.numLightProbes=U,r.version=lw++)}function p(m,v){let _=0,x=0,S=0,b=0,E=0;const y=v.matrixWorldInverse;for(let g=0,R=m.length;g<R;g++){const L=m[g];if(L.isDirectionalLight){const A=r.directional[_];A.direction.setFromMatrixPosition(L.matrixWorld),a.setFromMatrixPosition(L.target.matrixWorld),A.direction.sub(a),A.direction.transformDirection(y),_++}else if(L.isSpotLight){const A=r.spot[S];A.position.setFromMatrixPosition(L.matrixWorld),A.position.applyMatrix4(y),A.direction.setFromMatrixPosition(L.matrixWorld),a.setFromMatrixPosition(L.target.matrixWorld),A.direction.sub(a),A.direction.transformDirection(y),S++}else if(L.isRectAreaLight){const A=r.rectArea[b];A.position.setFromMatrixPosition(L.matrixWorld),A.position.applyMatrix4(y),d.identity(),l.copy(L.matrixWorld),l.premultiply(y),d.extractRotation(l),A.halfWidth.set(L.width*.5,0,0),A.halfHeight.set(0,L.height*.5,0),A.halfWidth.applyMatrix4(d),A.halfHeight.applyMatrix4(d),b++}else if(L.isPointLight){const A=r.point[x];A.position.setFromMatrixPosition(L.matrixWorld),A.position.applyMatrix4(y),x++}else if(L.isHemisphereLight){const A=r.hemi[E];A.direction.setFromMatrixPosition(L.matrixWorld),A.direction.transformDirection(y),E++}}}return{setup:u,setupView:p,state:r}}function Uv(s){const e=new uw(s),t=[],r=[];function a(v){m.camera=v,t.length=0,r.length=0}function l(v){t.push(v)}function d(v){r.push(v)}function u(){e.setup(t)}function p(v){e.setupView(t,v)}const m={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:m,setupLights:u,setupLightsView:p,pushLight:l,pushShadow:d}}function fw(s){let e=new WeakMap;function t(a,l=0){const d=e.get(a);let u;return d===void 0?(u=new Uv(s),e.set(a,[u])):l>=d.length?(u=new Uv(s),d.push(u)):u=d[l],u}function r(){e=new WeakMap}return{get:t,dispose:r}}const dw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hw=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function pw(s,e,t){let r=new Uh;const a=new at,l=new at,d=new Vt,u=new Db({depthPacking:Ty}),p=new Nb,m={},v=t.maxTextureSize,_={[is]:ei,[ei]:is,[Er]:Er},x=new rr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:dw,fragmentShader:hw}),S=x.clone();S.defines.HORIZONTAL_PASS=1;const b=new hi;b.setAttribute("position",new Ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new nr(b,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wh;let g=this.type;this.render=function(I,U,H){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||I.length===0)return;const C=s.getRenderTarget(),T=s.getActiveCubeFace(),B=s.getActiveMipmapLevel(),X=s.state;X.setBlending(ts),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const q=g!==Ki&&this.type===Ki,ne=g===Ki&&this.type!==Ki;for(let ie=0,re=I.length;ie<re;ie++){const he=I[ie],Q=he.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",he,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;a.copy(Q.mapSize);const ve=Q.getFrameExtents();if(a.multiply(ve),l.copy(Q.mapSize),(a.x>v||a.y>v)&&(a.x>v&&(l.x=Math.floor(v/ve.x),a.x=l.x*ve.x,Q.mapSize.x=l.x),a.y>v&&(l.y=Math.floor(v/ve.y),a.y=l.y*ve.y,Q.mapSize.y=l.y)),Q.map===null||q===!0||ne===!0){const Oe=this.type!==Ki?{minFilter:Di,magFilter:Di}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Fs(a.x,a.y,Oe),Q.map.texture.name=he.name+".shadowMap",Q.camera.updateProjectionMatrix()}s.setRenderTarget(Q.map),s.clear();const Ee=Q.getViewportCount();for(let Oe=0;Oe<Ee;Oe++){const rt=Q.getViewport(Oe);d.set(l.x*rt.x,l.y*rt.y,l.x*rt.z,l.y*rt.w),X.viewport(d),Q.updateMatrices(he,Oe),r=Q.getFrustum(),A(U,H,Q.camera,he,this.type)}Q.isPointLightShadow!==!0&&this.type===Ki&&R(Q,H),Q.needsUpdate=!1}g=this.type,y.needsUpdate=!1,s.setRenderTarget(C,T,B)};function R(I,U){const H=e.update(E);x.defines.VSM_SAMPLES!==I.blurSamples&&(x.defines.VSM_SAMPLES=I.blurSamples,S.defines.VSM_SAMPLES=I.blurSamples,x.needsUpdate=!0,S.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Fs(a.x,a.y)),x.uniforms.shadow_pass.value=I.map.texture,x.uniforms.resolution.value=I.mapSize,x.uniforms.radius.value=I.radius,s.setRenderTarget(I.mapPass),s.clear(),s.renderBufferDirect(U,null,H,x,E,null),S.uniforms.shadow_pass.value=I.mapPass.texture,S.uniforms.resolution.value=I.mapSize,S.uniforms.radius.value=I.radius,s.setRenderTarget(I.map),s.clear(),s.renderBufferDirect(U,null,H,S,E,null)}function L(I,U,H,C){let T=null;const B=H.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(B!==void 0)T=B;else if(T=H.isPointLight===!0?p:u,s.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0||U.alphaToCoverage===!0){const X=T.uuid,q=U.uuid;let ne=m[X];ne===void 0&&(ne={},m[X]=ne);let ie=ne[q];ie===void 0&&(ie=T.clone(),ne[q]=ie,U.addEventListener("dispose",N)),T=ie}if(T.visible=U.visible,T.wireframe=U.wireframe,C===Ki?T.side=U.shadowSide!==null?U.shadowSide:U.side:T.side=U.shadowSide!==null?U.shadowSide:_[U.side],T.alphaMap=U.alphaMap,T.alphaTest=U.alphaToCoverage===!0?.5:U.alphaTest,T.map=U.map,T.clipShadows=U.clipShadows,T.clippingPlanes=U.clippingPlanes,T.clipIntersection=U.clipIntersection,T.displacementMap=U.displacementMap,T.displacementScale=U.displacementScale,T.displacementBias=U.displacementBias,T.wireframeLinewidth=U.wireframeLinewidth,T.linewidth=U.linewidth,H.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const X=s.properties.get(T);X.light=H}return T}function A(I,U,H,C,T){if(I.visible===!1)return;if(I.layers.test(U.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&T===Ki)&&(!I.frustumCulled||r.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,I.matrixWorld);const q=e.update(I),ne=I.material;if(Array.isArray(ne)){const ie=q.groups;for(let re=0,he=ie.length;re<he;re++){const Q=ie[re],ve=ne[Q.materialIndex];if(ve&&ve.visible){const Ee=L(I,ve,C,T);I.onBeforeShadow(s,I,U,H,q,Ee,Q),s.renderBufferDirect(H,null,q,Ee,I,Q),I.onAfterShadow(s,I,U,H,q,Ee,Q)}}}else if(ne.visible){const ie=L(I,ne,C,T);I.onBeforeShadow(s,I,U,H,q,ie,null),s.renderBufferDirect(H,null,q,ie,I,null),I.onAfterShadow(s,I,U,H,q,ie,null)}}const X=I.children;for(let q=0,ne=X.length;q<ne;q++)A(X[q],U,H,C,T)}function N(I){I.target.removeEventListener("dispose",N);for(const H in m){const C=m[H],T=I.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}const mw={[Cd]:Pd,[Ld]:Nd,[Id]:Ud,[Ba]:Dd,[Pd]:Cd,[Nd]:Ld,[Ud]:Id,[Dd]:Ba};function gw(s,e){function t(){let k=!1;const fe=new Vt;let xe=null;const Pe=new Vt(0,0,0,0);return{setMask:function(pe){xe!==pe&&!k&&(s.colorMask(pe,pe,pe,pe),xe=pe)},setLocked:function(pe){k=pe},setClear:function(pe,ce,Le,Ye,yt){yt===!0&&(pe*=Ye,ce*=Ye,Le*=Ye),fe.set(pe,ce,Le,Ye),Pe.equals(fe)===!1&&(s.clearColor(pe,ce,Le,Ye),Pe.copy(fe))},reset:function(){k=!1,xe=null,Pe.set(-1,0,0,0)}}}function r(){let k=!1,fe=!1,xe=null,Pe=null,pe=null;return{setReversed:function(ce){if(fe!==ce){const Le=e.get("EXT_clip_control");ce?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),fe=ce;const Ye=pe;pe=null,this.setClear(Ye)}},getReversed:function(){return fe},setTest:function(ce){ce?de(s.DEPTH_TEST):Re(s.DEPTH_TEST)},setMask:function(ce){xe!==ce&&!k&&(s.depthMask(ce),xe=ce)},setFunc:function(ce){if(fe&&(ce=mw[ce]),Pe!==ce){switch(ce){case Cd:s.depthFunc(s.NEVER);break;case Pd:s.depthFunc(s.ALWAYS);break;case Ld:s.depthFunc(s.LESS);break;case Ba:s.depthFunc(s.LEQUAL);break;case Id:s.depthFunc(s.EQUAL);break;case Dd:s.depthFunc(s.GEQUAL);break;case Nd:s.depthFunc(s.GREATER);break;case Ud:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Pe=ce}},setLocked:function(ce){k=ce},setClear:function(ce){pe!==ce&&(fe&&(ce=1-ce),s.clearDepth(ce),pe=ce)},reset:function(){k=!1,xe=null,Pe=null,pe=null,fe=!1}}}function a(){let k=!1,fe=null,xe=null,Pe=null,pe=null,ce=null,Le=null,Ye=null,yt=null;return{setTest:function(ft){k||(ft?de(s.STENCIL_TEST):Re(s.STENCIL_TEST))},setMask:function(ft){fe!==ft&&!k&&(s.stencilMask(ft),fe=ft)},setFunc:function(ft,_n,sn){(xe!==ft||Pe!==_n||pe!==sn)&&(s.stencilFunc(ft,_n,sn),xe=ft,Pe=_n,pe=sn)},setOp:function(ft,_n,sn){(ce!==ft||Le!==_n||Ye!==sn)&&(s.stencilOp(ft,_n,sn),ce=ft,Le=_n,Ye=sn)},setLocked:function(ft){k=ft},setClear:function(ft){yt!==ft&&(s.clearStencil(ft),yt=ft)},reset:function(){k=!1,fe=null,xe=null,Pe=null,pe=null,ce=null,Le=null,Ye=null,yt=null}}}const l=new t,d=new r,u=new a,p=new WeakMap,m=new WeakMap;let v={},_={},x=new WeakMap,S=[],b=null,E=!1,y=null,g=null,R=null,L=null,A=null,N=null,I=null,U=new Ct(0,0,0),H=0,C=!1,T=null,B=null,X=null,q=null,ne=null;const ie=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let re=!1,he=0;const Q=s.getParameter(s.VERSION);Q.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(Q)[1]),re=he>=1):Q.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),re=he>=2);let ve=null,Ee={};const Oe=s.getParameter(s.SCISSOR_BOX),rt=s.getParameter(s.VIEWPORT),We=new Vt().fromArray(Oe),$e=new Vt().fromArray(rt);function Ke(k,fe,xe,Pe){const pe=new Uint8Array(4),ce=s.createTexture();s.bindTexture(k,ce),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Le=0;Le<xe;Le++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(fe,0,s.RGBA,1,1,Pe,0,s.RGBA,s.UNSIGNED_BYTE,pe):s.texImage2D(fe+Le,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,pe);return ce}const ae={};ae[s.TEXTURE_2D]=Ke(s.TEXTURE_2D,s.TEXTURE_2D,1),ae[s.TEXTURE_CUBE_MAP]=Ke(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[s.TEXTURE_2D_ARRAY]=Ke(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ae[s.TEXTURE_3D]=Ke(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),d.setClear(1),u.setClear(0),de(s.DEPTH_TEST),d.setFunc(Ba),Ve(!1),Ce(Ig),de(s.CULL_FACE),Tt(ts);function de(k){v[k]!==!0&&(s.enable(k),v[k]=!0)}function Re(k){v[k]!==!1&&(s.disable(k),v[k]=!1)}function Ge(k,fe){return _[k]!==fe?(s.bindFramebuffer(k,fe),_[k]=fe,k===s.DRAW_FRAMEBUFFER&&(_[s.FRAMEBUFFER]=fe),k===s.FRAMEBUFFER&&(_[s.DRAW_FRAMEBUFFER]=fe),!0):!1}function Ie(k,fe){let xe=S,Pe=!1;if(k){xe=x.get(fe),xe===void 0&&(xe=[],x.set(fe,xe));const pe=k.textures;if(xe.length!==pe.length||xe[0]!==s.COLOR_ATTACHMENT0){for(let ce=0,Le=pe.length;ce<Le;ce++)xe[ce]=s.COLOR_ATTACHMENT0+ce;xe.length=pe.length,Pe=!0}}else xe[0]!==s.BACK&&(xe[0]=s.BACK,Pe=!0);Pe&&s.drawBuffers(xe)}function ct(k){return b!==k?(s.useProgram(k),b=k,!0):!1}const Xt={[As]:s.FUNC_ADD,[QS]:s.FUNC_SUBTRACT,[JS]:s.FUNC_REVERSE_SUBTRACT};Xt[ey]=s.MIN,Xt[ty]=s.MAX;const O={[ny]:s.ZERO,[iy]:s.ONE,[ry]:s.SRC_COLOR,[Ad]:s.SRC_ALPHA,[uy]:s.SRC_ALPHA_SATURATE,[ly]:s.DST_COLOR,[ay]:s.DST_ALPHA,[sy]:s.ONE_MINUS_SRC_COLOR,[Rd]:s.ONE_MINUS_SRC_ALPHA,[cy]:s.ONE_MINUS_DST_COLOR,[oy]:s.ONE_MINUS_DST_ALPHA,[fy]:s.CONSTANT_COLOR,[dy]:s.ONE_MINUS_CONSTANT_COLOR,[hy]:s.CONSTANT_ALPHA,[py]:s.ONE_MINUS_CONSTANT_ALPHA};function Tt(k,fe,xe,Pe,pe,ce,Le,Ye,yt,ft){if(k===ts){E===!0&&(Re(s.BLEND),E=!1);return}if(E===!1&&(de(s.BLEND),E=!0),k!==KS){if(k!==y||ft!==C){if((g!==As||A!==As)&&(s.blendEquation(s.FUNC_ADD),g=As,A=As),ft)switch(k){case Fa:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Dg:s.blendFunc(s.ONE,s.ONE);break;case Ng:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ug:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Fa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Dg:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ng:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ug:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}R=null,L=null,N=null,I=null,U.set(0,0,0),H=0,y=k,C=ft}return}pe=pe||fe,ce=ce||xe,Le=Le||Pe,(fe!==g||pe!==A)&&(s.blendEquationSeparate(Xt[fe],Xt[pe]),g=fe,A=pe),(xe!==R||Pe!==L||ce!==N||Le!==I)&&(s.blendFuncSeparate(O[xe],O[Pe],O[ce],O[Le]),R=xe,L=Pe,N=ce,I=Le),(Ye.equals(U)===!1||yt!==H)&&(s.blendColor(Ye.r,Ye.g,Ye.b,yt),U.copy(Ye),H=yt),y=k,C=!1}function Qe(k,fe){k.side===Er?Re(s.CULL_FACE):de(s.CULL_FACE);let xe=k.side===ei;fe&&(xe=!xe),Ve(xe),k.blending===Fa&&k.transparent===!1?Tt(ts):Tt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),d.setFunc(k.depthFunc),d.setTest(k.depthTest),d.setMask(k.depthWrite),l.setMask(k.colorWrite);const Pe=k.stencilWrite;u.setTest(Pe),Pe&&(u.setMask(k.stencilWriteMask),u.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),u.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),De(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?de(s.SAMPLE_ALPHA_TO_COVERAGE):Re(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(k){T!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),T=k)}function Ce(k){k!==YS?(de(s.CULL_FACE),k!==B&&(k===Ig?s.cullFace(s.BACK):k===$S?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Re(s.CULL_FACE),B=k}function Et(k){k!==X&&(re&&s.lineWidth(k),X=k)}function De(k,fe,xe){k?(de(s.POLYGON_OFFSET_FILL),(q!==fe||ne!==xe)&&(s.polygonOffset(fe,xe),q=fe,ne=xe)):Re(s.POLYGON_OFFSET_FILL)}function Ze(k){k?de(s.SCISSOR_TEST):Re(s.SCISSOR_TEST)}function wt(k){k===void 0&&(k=s.TEXTURE0+ie-1),ve!==k&&(s.activeTexture(k),ve=k)}function Ut(k,fe,xe){xe===void 0&&(ve===null?xe=s.TEXTURE0+ie-1:xe=ve);let Pe=Ee[xe];Pe===void 0&&(Pe={type:void 0,texture:void 0},Ee[xe]=Pe),(Pe.type!==k||Pe.texture!==fe)&&(ve!==xe&&(s.activeTexture(xe),ve=xe),s.bindTexture(k,fe||ae[k]),Pe.type=k,Pe.texture=fe)}function D(){const k=Ee[ve];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function w(){try{s.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Y(){try{s.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function oe(){try{s.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function le(){try{s.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function se(){try{s.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function He(){try{s.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function be(){try{s.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Fe(){try{s.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ke(){try{s.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _e(){try{s.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Te(k){We.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),We.copy(k))}function Be(k){$e.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),$e.copy(k))}function z(k,fe){let xe=m.get(fe);xe===void 0&&(xe=new WeakMap,m.set(fe,xe));let Pe=xe.get(k);Pe===void 0&&(Pe=s.getUniformBlockIndex(fe,k.name),xe.set(k,Pe))}function $(k,fe){const Pe=m.get(fe).get(k);p.get(fe)!==Pe&&(s.uniformBlockBinding(fe,Pe,k.__bindingPointIndex),p.set(fe,Pe))}function Se(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),d.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),v={},ve=null,Ee={},_={},x=new WeakMap,S=[],b=null,E=!1,y=null,g=null,R=null,L=null,A=null,N=null,I=null,U=new Ct(0,0,0),H=0,C=!1,T=null,B=null,X=null,q=null,ne=null,We.set(0,0,s.canvas.width,s.canvas.height),$e.set(0,0,s.canvas.width,s.canvas.height),l.reset(),d.reset(),u.reset()}return{buffers:{color:l,depth:d,stencil:u},enable:de,disable:Re,bindFramebuffer:Ge,drawBuffers:Ie,useProgram:ct,setBlending:Tt,setMaterial:Qe,setFlipSided:Ve,setCullFace:Ce,setLineWidth:Et,setPolygonOffset:De,setScissorTest:Ze,activeTexture:wt,bindTexture:Ut,unbindTexture:D,compressedTexImage2D:w,compressedTexImage3D:Y,texImage2D:ke,texImage3D:_e,updateUBOMapping:z,uniformBlockBinding:$,texStorage2D:be,texStorage3D:Fe,texSubImage2D:oe,texSubImage3D:le,compressedTexSubImage2D:se,compressedTexSubImage3D:He,scissor:Te,viewport:Be,reset:Se}}function vw(s,e,t,r,a,l,d){const u=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new at,v=new WeakMap;let _;const x=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(D,w){return S?new OffscreenCanvas(D,w):Uc("canvas")}function E(D,w,Y){let oe=1;const le=Ut(D);if((le.width>Y||le.height>Y)&&(oe=Y/Math.max(le.width,le.height)),oe<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const se=Math.floor(oe*le.width),He=Math.floor(oe*le.height);_===void 0&&(_=b(se,He));const be=w?b(se,He):_;return be.width=se,be.height=He,be.getContext("2d").drawImage(D,0,0,se,He),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+se+"x"+He+")."),be}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),D;return D}function y(D){return D.generateMipmaps}function g(D){s.generateMipmap(D)}function R(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function L(D,w,Y,oe,le=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let se=w;if(w===s.RED&&(Y===s.FLOAT&&(se=s.R32F),Y===s.HALF_FLOAT&&(se=s.R16F),Y===s.UNSIGNED_BYTE&&(se=s.R8)),w===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(se=s.R8UI),Y===s.UNSIGNED_SHORT&&(se=s.R16UI),Y===s.UNSIGNED_INT&&(se=s.R32UI),Y===s.BYTE&&(se=s.R8I),Y===s.SHORT&&(se=s.R16I),Y===s.INT&&(se=s.R32I)),w===s.RG&&(Y===s.FLOAT&&(se=s.RG32F),Y===s.HALF_FLOAT&&(se=s.RG16F),Y===s.UNSIGNED_BYTE&&(se=s.RG8)),w===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(se=s.RG8UI),Y===s.UNSIGNED_SHORT&&(se=s.RG16UI),Y===s.UNSIGNED_INT&&(se=s.RG32UI),Y===s.BYTE&&(se=s.RG8I),Y===s.SHORT&&(se=s.RG16I),Y===s.INT&&(se=s.RG32I)),w===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&(se=s.RGB8UI),Y===s.UNSIGNED_SHORT&&(se=s.RGB16UI),Y===s.UNSIGNED_INT&&(se=s.RGB32UI),Y===s.BYTE&&(se=s.RGB8I),Y===s.SHORT&&(se=s.RGB16I),Y===s.INT&&(se=s.RGB32I)),w===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&(se=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&(se=s.RGBA16UI),Y===s.UNSIGNED_INT&&(se=s.RGBA32UI),Y===s.BYTE&&(se=s.RGBA8I),Y===s.SHORT&&(se=s.RGBA16I),Y===s.INT&&(se=s.RGBA32I)),w===s.RGB&&(Y===s.UNSIGNED_INT_5_9_9_9_REV&&(se=s.RGB9_E5),Y===s.UNSIGNED_INT_10F_11F_11F_REV&&(se=s.R11F_G11F_B10F)),w===s.RGBA){const He=le?Dc:Lt.getTransfer(oe);Y===s.FLOAT&&(se=s.RGBA32F),Y===s.HALF_FLOAT&&(se=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(se=He===Ht?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT_4_4_4_4&&(se=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(se=s.RGB5_A1)}return(se===s.R16F||se===s.R32F||se===s.RG16F||se===s.RG32F||se===s.RGBA16F||se===s.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function A(D,w){let Y;return D?w===null||w===Ds||w===Bo?Y=s.DEPTH24_STENCIL8:w===Tr?Y=s.DEPTH32F_STENCIL8:w===zo&&(Y=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ds||w===Bo?Y=s.DEPTH_COMPONENT24:w===Tr?Y=s.DEPTH_COMPONENT32F:w===zo&&(Y=s.DEPTH_COMPONENT16),Y}function N(D,w){return y(D)===!0||D.isFramebufferTexture&&D.minFilter!==Di&&D.minFilter!==er?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function I(D){const w=D.target;w.removeEventListener("dispose",I),H(w),w.isVideoTexture&&v.delete(w)}function U(D){const w=D.target;w.removeEventListener("dispose",U),T(w)}function H(D){const w=r.get(D);if(w.__webglInit===void 0)return;const Y=D.source,oe=x.get(Y);if(oe){const le=oe[w.__cacheKey];le.usedTimes--,le.usedTimes===0&&C(D),Object.keys(oe).length===0&&x.delete(Y)}r.remove(D)}function C(D){const w=r.get(D);s.deleteTexture(w.__webglTexture);const Y=D.source,oe=x.get(Y);delete oe[w.__cacheKey],d.memory.textures--}function T(D){const w=r.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),r.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(w.__webglFramebuffer[oe]))for(let le=0;le<w.__webglFramebuffer[oe].length;le++)s.deleteFramebuffer(w.__webglFramebuffer[oe][le]);else s.deleteFramebuffer(w.__webglFramebuffer[oe]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[oe])}else{if(Array.isArray(w.__webglFramebuffer))for(let oe=0;oe<w.__webglFramebuffer.length;oe++)s.deleteFramebuffer(w.__webglFramebuffer[oe]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let oe=0;oe<w.__webglColorRenderbuffer.length;oe++)w.__webglColorRenderbuffer[oe]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[oe]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const Y=D.textures;for(let oe=0,le=Y.length;oe<le;oe++){const se=r.get(Y[oe]);se.__webglTexture&&(s.deleteTexture(se.__webglTexture),d.memory.textures--),r.remove(Y[oe])}r.remove(D)}let B=0;function X(){B=0}function q(){const D=B;return D>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+a.maxTextures),B+=1,D}function ne(D){const w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function ie(D,w){const Y=r.get(D);if(D.isVideoTexture&&Ze(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Y.__version!==D.version){const oe=D.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ae(Y,D,w);return}}else D.isExternalTexture&&(Y.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+w)}function re(D,w){const Y=r.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){ae(Y,D,w);return}t.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+w)}function he(D,w){const Y=r.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){ae(Y,D,w);return}t.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+w)}function Q(D,w){const Y=r.get(D);if(D.version>0&&Y.__version!==D.version){de(Y,D,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+w)}const ve={[zd]:s.REPEAT,[Cs]:s.CLAMP_TO_EDGE,[Bd]:s.MIRRORED_REPEAT},Ee={[Di]:s.NEAREST,[My]:s.NEAREST_MIPMAP_NEAREST,[$l]:s.NEAREST_MIPMAP_LINEAR,[er]:s.LINEAR,[Df]:s.LINEAR_MIPMAP_NEAREST,[Ps]:s.LINEAR_MIPMAP_LINEAR},Oe={[Ay]:s.NEVER,[Dy]:s.ALWAYS,[Ry]:s.LESS,[M_]:s.LEQUAL,[Cy]:s.EQUAL,[Iy]:s.GEQUAL,[Py]:s.GREATER,[Ly]:s.NOTEQUAL};function rt(D,w){if(w.type===Tr&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===er||w.magFilter===Df||w.magFilter===$l||w.magFilter===Ps||w.minFilter===er||w.minFilter===Df||w.minFilter===$l||w.minFilter===Ps)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,ve[w.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,ve[w.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,ve[w.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,Ee[w.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,Ee[w.minFilter]),w.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,Oe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Di||w.minFilter!==$l&&w.minFilter!==Ps||w.type===Tr&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||r.get(w).__currentAnisotropy){const Y=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,a.getMaxAnisotropy())),r.get(w).__currentAnisotropy=w.anisotropy}}}function We(D,w){let Y=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",I));const oe=w.source;let le=x.get(oe);le===void 0&&(le={},x.set(oe,le));const se=ne(w);if(se!==D.__cacheKey){le[se]===void 0&&(le[se]={texture:s.createTexture(),usedTimes:0},d.memory.textures++,Y=!0),le[se].usedTimes++;const He=le[D.__cacheKey];He!==void 0&&(le[D.__cacheKey].usedTimes--,He.usedTimes===0&&C(w)),D.__cacheKey=se,D.__webglTexture=le[se].texture}return Y}function $e(D,w,Y){return Math.floor(Math.floor(D/Y)/w)}function Ke(D,w,Y,oe){const se=D.updateRanges;if(se.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,Y,oe,w.data);else{se.sort((_e,Te)=>_e.start-Te.start);let He=0;for(let _e=1;_e<se.length;_e++){const Te=se[He],Be=se[_e],z=Te.start+Te.count,$=$e(Be.start,w.width,4),Se=$e(Te.start,w.width,4);Be.start<=z+1&&$===Se&&$e(Be.start+Be.count-1,w.width,4)===$?Te.count=Math.max(Te.count,Be.start+Be.count-Te.start):(++He,se[He]=Be)}se.length=He+1;const be=s.getParameter(s.UNPACK_ROW_LENGTH),Fe=s.getParameter(s.UNPACK_SKIP_PIXELS),ke=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let _e=0,Te=se.length;_e<Te;_e++){const Be=se[_e],z=Math.floor(Be.start/4),$=Math.ceil(Be.count/4),Se=z%w.width,k=Math.floor(z/w.width),fe=$,xe=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Se),s.pixelStorei(s.UNPACK_SKIP_ROWS,k),t.texSubImage2D(s.TEXTURE_2D,0,Se,k,fe,xe,Y,oe,w.data)}D.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,be),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Fe),s.pixelStorei(s.UNPACK_SKIP_ROWS,ke)}}function ae(D,w,Y){let oe=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(oe=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(oe=s.TEXTURE_3D);const le=We(D,w),se=w.source;t.bindTexture(oe,D.__webglTexture,s.TEXTURE0+Y);const He=r.get(se);if(se.version!==He.__version||le===!0){t.activeTexture(s.TEXTURE0+Y);const be=Lt.getPrimaries(Lt.workingColorSpace),Fe=w.colorSpace===Jr?null:Lt.getPrimaries(w.colorSpace),ke=w.colorSpace===Jr||be===Fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let _e=E(w.image,!1,a.maxTextureSize);_e=wt(w,_e);const Te=l.convert(w.format,w.colorSpace),Be=l.convert(w.type);let z=L(w.internalFormat,Te,Be,w.colorSpace,w.isVideoTexture);rt(oe,w);let $;const Se=w.mipmaps,k=w.isVideoTexture!==!0,fe=He.__version===void 0||le===!0,xe=se.dataReady,Pe=N(w,_e);if(w.isDepthTexture)z=A(w.format===Ho,w.type),fe&&(k?t.texStorage2D(s.TEXTURE_2D,1,z,_e.width,_e.height):t.texImage2D(s.TEXTURE_2D,0,z,_e.width,_e.height,0,Te,Be,null));else if(w.isDataTexture)if(Se.length>0){k&&fe&&t.texStorage2D(s.TEXTURE_2D,Pe,z,Se[0].width,Se[0].height);for(let pe=0,ce=Se.length;pe<ce;pe++)$=Se[pe],k?xe&&t.texSubImage2D(s.TEXTURE_2D,pe,0,0,$.width,$.height,Te,Be,$.data):t.texImage2D(s.TEXTURE_2D,pe,z,$.width,$.height,0,Te,Be,$.data);w.generateMipmaps=!1}else k?(fe&&t.texStorage2D(s.TEXTURE_2D,Pe,z,_e.width,_e.height),xe&&Ke(w,_e,Te,Be)):t.texImage2D(s.TEXTURE_2D,0,z,_e.width,_e.height,0,Te,Be,_e.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){k&&fe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Pe,z,Se[0].width,Se[0].height,_e.depth);for(let pe=0,ce=Se.length;pe<ce;pe++)if($=Se[pe],w.format!==yi)if(Te!==null)if(k){if(xe)if(w.layerUpdates.size>0){const Le=fv($.width,$.height,w.format,w.type);for(const Ye of w.layerUpdates){const yt=$.data.subarray(Ye*Le/$.data.BYTES_PER_ELEMENT,(Ye+1)*Le/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,pe,0,0,Ye,$.width,$.height,1,Te,yt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,pe,0,0,0,$.width,$.height,_e.depth,Te,$.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,pe,z,$.width,$.height,_e.depth,0,$.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?xe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,pe,0,0,0,$.width,$.height,_e.depth,Te,Be,$.data):t.texImage3D(s.TEXTURE_2D_ARRAY,pe,z,$.width,$.height,_e.depth,0,Te,Be,$.data)}else{k&&fe&&t.texStorage2D(s.TEXTURE_2D,Pe,z,Se[0].width,Se[0].height);for(let pe=0,ce=Se.length;pe<ce;pe++)$=Se[pe],w.format!==yi?Te!==null?k?xe&&t.compressedTexSubImage2D(s.TEXTURE_2D,pe,0,0,$.width,$.height,Te,$.data):t.compressedTexImage2D(s.TEXTURE_2D,pe,z,$.width,$.height,0,$.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?xe&&t.texSubImage2D(s.TEXTURE_2D,pe,0,0,$.width,$.height,Te,Be,$.data):t.texImage2D(s.TEXTURE_2D,pe,z,$.width,$.height,0,Te,Be,$.data)}else if(w.isDataArrayTexture)if(k){if(fe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Pe,z,_e.width,_e.height,_e.depth),xe)if(w.layerUpdates.size>0){const pe=fv(_e.width,_e.height,w.format,w.type);for(const ce of w.layerUpdates){const Le=_e.data.subarray(ce*pe/_e.data.BYTES_PER_ELEMENT,(ce+1)*pe/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ce,_e.width,_e.height,1,Te,Be,Le)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Te,Be,_e.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,z,_e.width,_e.height,_e.depth,0,Te,Be,_e.data);else if(w.isData3DTexture)k?(fe&&t.texStorage3D(s.TEXTURE_3D,Pe,z,_e.width,_e.height,_e.depth),xe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Te,Be,_e.data)):t.texImage3D(s.TEXTURE_3D,0,z,_e.width,_e.height,_e.depth,0,Te,Be,_e.data);else if(w.isFramebufferTexture){if(fe)if(k)t.texStorage2D(s.TEXTURE_2D,Pe,z,_e.width,_e.height);else{let pe=_e.width,ce=_e.height;for(let Le=0;Le<Pe;Le++)t.texImage2D(s.TEXTURE_2D,Le,z,pe,ce,0,Te,Be,null),pe>>=1,ce>>=1}}else if(Se.length>0){if(k&&fe){const pe=Ut(Se[0]);t.texStorage2D(s.TEXTURE_2D,Pe,z,pe.width,pe.height)}for(let pe=0,ce=Se.length;pe<ce;pe++)$=Se[pe],k?xe&&t.texSubImage2D(s.TEXTURE_2D,pe,0,0,Te,Be,$):t.texImage2D(s.TEXTURE_2D,pe,z,Te,Be,$);w.generateMipmaps=!1}else if(k){if(fe){const pe=Ut(_e);t.texStorage2D(s.TEXTURE_2D,Pe,z,pe.width,pe.height)}xe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Te,Be,_e)}else t.texImage2D(s.TEXTURE_2D,0,z,Te,Be,_e);y(w)&&g(oe),He.__version=se.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function de(D,w,Y){if(w.image.length!==6)return;const oe=We(D,w),le=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+Y);const se=r.get(le);if(le.version!==se.__version||oe===!0){t.activeTexture(s.TEXTURE0+Y);const He=Lt.getPrimaries(Lt.workingColorSpace),be=w.colorSpace===Jr?null:Lt.getPrimaries(w.colorSpace),Fe=w.colorSpace===Jr||He===be?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);const ke=w.isCompressedTexture||w.image[0].isCompressedTexture,_e=w.image[0]&&w.image[0].isDataTexture,Te=[];for(let ce=0;ce<6;ce++)!ke&&!_e?Te[ce]=E(w.image[ce],!0,a.maxCubemapSize):Te[ce]=_e?w.image[ce].image:w.image[ce],Te[ce]=wt(w,Te[ce]);const Be=Te[0],z=l.convert(w.format,w.colorSpace),$=l.convert(w.type),Se=L(w.internalFormat,z,$,w.colorSpace),k=w.isVideoTexture!==!0,fe=se.__version===void 0||oe===!0,xe=le.dataReady;let Pe=N(w,Be);rt(s.TEXTURE_CUBE_MAP,w);let pe;if(ke){k&&fe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Pe,Se,Be.width,Be.height);for(let ce=0;ce<6;ce++){pe=Te[ce].mipmaps;for(let Le=0;Le<pe.length;Le++){const Ye=pe[Le];w.format!==yi?z!==null?k?xe&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Le,0,0,Ye.width,Ye.height,z,Ye.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Le,Se,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Le,0,0,Ye.width,Ye.height,z,$,Ye.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Le,Se,Ye.width,Ye.height,0,z,$,Ye.data)}}}else{if(pe=w.mipmaps,k&&fe){pe.length>0&&Pe++;const ce=Ut(Te[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Pe,Se,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(_e){k?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Te[ce].width,Te[ce].height,z,$,Te[ce].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Se,Te[ce].width,Te[ce].height,0,z,$,Te[ce].data);for(let Le=0;Le<pe.length;Le++){const yt=pe[Le].image[ce].image;k?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Le+1,0,0,yt.width,yt.height,z,$,yt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Le+1,Se,yt.width,yt.height,0,z,$,yt.data)}}else{k?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,z,$,Te[ce]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Se,z,$,Te[ce]);for(let Le=0;Le<pe.length;Le++){const Ye=pe[Le];k?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Le+1,0,0,z,$,Ye.image[ce]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Le+1,Se,z,$,Ye.image[ce])}}}y(w)&&g(s.TEXTURE_CUBE_MAP),se.__version=le.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function Re(D,w,Y,oe,le,se){const He=l.convert(Y.format,Y.colorSpace),be=l.convert(Y.type),Fe=L(Y.internalFormat,He,be,Y.colorSpace),ke=r.get(w),_e=r.get(Y);if(_e.__renderTarget=w,!ke.__hasExternalTextures){const Te=Math.max(1,w.width>>se),Be=Math.max(1,w.height>>se);le===s.TEXTURE_3D||le===s.TEXTURE_2D_ARRAY?t.texImage3D(le,se,Fe,Te,Be,w.depth,0,He,be,null):t.texImage2D(le,se,Fe,Te,Be,0,He,be,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),De(w)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,oe,le,_e.__webglTexture,0,Et(w)):(le===s.TEXTURE_2D||le>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,oe,le,_e.__webglTexture,se),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ge(D,w,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,D),w.depthBuffer){const oe=w.depthTexture,le=oe&&oe.isDepthTexture?oe.type:null,se=A(w.stencilBuffer,le),He=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=Et(w);De(w)?u.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,be,se,w.width,w.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,be,se,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,se,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,He,s.RENDERBUFFER,D)}else{const oe=w.textures;for(let le=0;le<oe.length;le++){const se=oe[le],He=l.convert(se.format,se.colorSpace),be=l.convert(se.type),Fe=L(se.internalFormat,He,be,se.colorSpace),ke=Et(w);Y&&De(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ke,Fe,w.width,w.height):De(w)?u.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ke,Fe,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Fe,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ie(D,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const oe=r.get(w.depthTexture);oe.__renderTarget=w,(!oe.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),ie(w.depthTexture,0);const le=oe.__webglTexture,se=Et(w);if(w.depthTexture.format===ko)De(w)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,le,0,se):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,le,0);else if(w.depthTexture.format===Ho)De(w)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,le,0,se):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function ct(D){const w=r.get(D),Y=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){const oe=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),oe){const le=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,oe.removeEventListener("dispose",le)};oe.addEventListener("dispose",le),w.__depthDisposeCallback=le}w.__boundDepthTexture=oe}if(D.depthTexture&&!w.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");const oe=D.texture.mipmaps;oe&&oe.length>0?Ie(w.__webglFramebuffer[0],D):Ie(w.__webglFramebuffer,D)}else if(Y){w.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[oe]),w.__webglDepthbuffer[oe]===void 0)w.__webglDepthbuffer[oe]=s.createRenderbuffer(),Ge(w.__webglDepthbuffer[oe],D,!1);else{const le=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,se=w.__webglDepthbuffer[oe];s.bindRenderbuffer(s.RENDERBUFFER,se),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,se)}}else{const oe=D.texture.mipmaps;if(oe&&oe.length>0?t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),Ge(w.__webglDepthbuffer,D,!1);else{const le=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,se=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,se),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,se)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Xt(D,w,Y){const oe=r.get(D);w!==void 0&&Re(oe.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&ct(D)}function O(D){const w=D.texture,Y=r.get(D),oe=r.get(w);D.addEventListener("dispose",U);const le=D.textures,se=D.isWebGLCubeRenderTarget===!0,He=le.length>1;if(He||(oe.__webglTexture===void 0&&(oe.__webglTexture=s.createTexture()),oe.__version=w.version,d.memory.textures++),se){Y.__webglFramebuffer=[];for(let be=0;be<6;be++)if(w.mipmaps&&w.mipmaps.length>0){Y.__webglFramebuffer[be]=[];for(let Fe=0;Fe<w.mipmaps.length;Fe++)Y.__webglFramebuffer[be][Fe]=s.createFramebuffer()}else Y.__webglFramebuffer[be]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let be=0;be<w.mipmaps.length;be++)Y.__webglFramebuffer[be]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(He)for(let be=0,Fe=le.length;be<Fe;be++){const ke=r.get(le[be]);ke.__webglTexture===void 0&&(ke.__webglTexture=s.createTexture(),d.memory.textures++)}if(D.samples>0&&De(D)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let be=0;be<le.length;be++){const Fe=le[be];Y.__webglColorRenderbuffer[be]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[be]);const ke=l.convert(Fe.format,Fe.colorSpace),_e=l.convert(Fe.type),Te=L(Fe.internalFormat,ke,_e,Fe.colorSpace,D.isXRRenderTarget===!0),Be=Et(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,Be,Te,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.RENDERBUFFER,Y.__webglColorRenderbuffer[be])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),Ge(Y.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(se){t.bindTexture(s.TEXTURE_CUBE_MAP,oe.__webglTexture),rt(s.TEXTURE_CUBE_MAP,w);for(let be=0;be<6;be++)if(w.mipmaps&&w.mipmaps.length>0)for(let Fe=0;Fe<w.mipmaps.length;Fe++)Re(Y.__webglFramebuffer[be][Fe],D,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+be,Fe);else Re(Y.__webglFramebuffer[be],D,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);y(w)&&g(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(He){for(let be=0,Fe=le.length;be<Fe;be++){const ke=le[be],_e=r.get(ke);let Te=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Te=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Te,_e.__webglTexture),rt(Te,ke),Re(Y.__webglFramebuffer,D,ke,s.COLOR_ATTACHMENT0+be,Te,0),y(ke)&&g(Te)}t.unbindTexture()}else{let be=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(be=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(be,oe.__webglTexture),rt(be,w),w.mipmaps&&w.mipmaps.length>0)for(let Fe=0;Fe<w.mipmaps.length;Fe++)Re(Y.__webglFramebuffer[Fe],D,w,s.COLOR_ATTACHMENT0,be,Fe);else Re(Y.__webglFramebuffer,D,w,s.COLOR_ATTACHMENT0,be,0);y(w)&&g(be),t.unbindTexture()}D.depthBuffer&&ct(D)}function Tt(D){const w=D.textures;for(let Y=0,oe=w.length;Y<oe;Y++){const le=w[Y];if(y(le)){const se=R(D),He=r.get(le).__webglTexture;t.bindTexture(se,He),g(se),t.unbindTexture()}}}const Qe=[],Ve=[];function Ce(D){if(D.samples>0){if(De(D)===!1){const w=D.textures,Y=D.width,oe=D.height;let le=s.COLOR_BUFFER_BIT;const se=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,He=r.get(D),be=w.length>1;if(be)for(let ke=0;ke<w.length;ke++)t.bindFramebuffer(s.FRAMEBUFFER,He.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ke,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,He.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ke,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,He.__webglMultisampledFramebuffer);const Fe=D.texture.mipmaps;Fe&&Fe.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,He.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let ke=0;ke<w.length;ke++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(le|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(le|=s.STENCIL_BUFFER_BIT)),be){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,He.__webglColorRenderbuffer[ke]);const _e=r.get(w[ke]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,_e,0)}s.blitFramebuffer(0,0,Y,oe,0,0,Y,oe,le,s.NEAREST),p===!0&&(Qe.length=0,Ve.length=0,Qe.push(s.COLOR_ATTACHMENT0+ke),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Qe.push(se),Ve.push(se),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Ve)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Qe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),be)for(let ke=0;ke<w.length;ke++){t.bindFramebuffer(s.FRAMEBUFFER,He.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ke,s.RENDERBUFFER,He.__webglColorRenderbuffer[ke]);const _e=r.get(w[ke]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,He.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ke,s.TEXTURE_2D,_e,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,He.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&p){const w=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function Et(D){return Math.min(a.maxSamples,D.samples)}function De(D){const w=r.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ze(D){const w=d.render.frame;v.get(D)!==w&&(v.set(D,w),D.update())}function wt(D,w){const Y=D.colorSpace,oe=D.format,le=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Y!==Ns&&Y!==Jr&&(Lt.getTransfer(Y)===Ht?(oe!==yi||le!==Ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),w}function Ut(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(m.width=D.naturalWidth||D.width,m.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(m.width=D.displayWidth,m.height=D.displayHeight):(m.width=D.width,m.height=D.height),m}this.allocateTextureUnit=q,this.resetTextureUnits=X,this.setTexture2D=ie,this.setTexture2DArray=re,this.setTexture3D=he,this.setTextureCube=Q,this.rebindTextures=Xt,this.setupRenderTarget=O,this.updateRenderTargetMipmap=Tt,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=De}function _w(s,e){function t(r,a=Jr){let l;const d=Lt.getTransfer(a);if(r===Ui)return s.UNSIGNED_BYTE;if(r===Rh)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Ch)return s.UNSIGNED_SHORT_5_5_5_1;if(r===g_)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===v_)return s.UNSIGNED_INT_10F_11F_11F_REV;if(r===p_)return s.BYTE;if(r===m_)return s.SHORT;if(r===zo)return s.UNSIGNED_SHORT;if(r===Ah)return s.INT;if(r===Ds)return s.UNSIGNED_INT;if(r===Tr)return s.FLOAT;if(r===Yo)return s.HALF_FLOAT;if(r===__)return s.ALPHA;if(r===x_)return s.RGB;if(r===yi)return s.RGBA;if(r===ko)return s.DEPTH_COMPONENT;if(r===Ho)return s.DEPTH_STENCIL;if(r===S_)return s.RED;if(r===Ph)return s.RED_INTEGER;if(r===y_)return s.RG;if(r===Lh)return s.RG_INTEGER;if(r===Ih)return s.RGBA_INTEGER;if(r===wc||r===Ac||r===Rc||r===Cc)if(d===Ht)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===wc)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ac)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Rc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Cc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===wc)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ac)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Rc)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Cc)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===kd||r===Hd||r===Vd||r===Gd)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===kd)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Hd)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Vd)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Gd)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Wd||r===Xd||r===jd)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===Wd||r===Xd)return d===Ht?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===jd)return d===Ht?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===qd||r===Yd||r===$d||r===Zd||r===Kd||r===Qd||r===Jd||r===eh||r===th||r===nh||r===ih||r===rh||r===sh||r===ah)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===qd)return d===Ht?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Yd)return d===Ht?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===$d)return d===Ht?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Zd)return d===Ht?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Kd)return d===Ht?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Qd)return d===Ht?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Jd)return d===Ht?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===eh)return d===Ht?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===th)return d===Ht?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===nh)return d===Ht?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===ih)return d===Ht?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===rh)return d===Ht?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===sh)return d===Ht?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===ah)return d===Ht?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===oh||r===lh||r===ch)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===oh)return d===Ht?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===lh)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ch)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===uh||r===fh||r===dh||r===hh)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===uh)return l.COMPRESSED_RED_RGTC1_EXT;if(r===fh)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===dh)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===hh)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Bo?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}const xw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sw=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class yw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const r=new N_(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new rr({vertexShader:xw,fragmentShader:Sw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nr(new Xc(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class bw extends Ga{constructor(e,t){super();const r=this;let a=null,l=1,d=null,u="local-floor",p=1,m=null,v=null,_=null,x=null,S=null,b=null;const E=typeof XRWebGLBinding<"u",y=new yw,g={},R=t.getContextAttributes();let L=null,A=null;const N=[],I=[],U=new at;let H=null;const C=new Xn;C.viewport=new Vt;const T=new Xn;T.viewport=new Vt;const B=[C,T],X=new zb;let q=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let de=N[ae];return de===void 0&&(de=new ed,N[ae]=de),de.getTargetRaySpace()},this.getControllerGrip=function(ae){let de=N[ae];return de===void 0&&(de=new ed,N[ae]=de),de.getGripSpace()},this.getHand=function(ae){let de=N[ae];return de===void 0&&(de=new ed,N[ae]=de),de.getHandSpace()};function ie(ae){const de=I.indexOf(ae.inputSource);if(de===-1)return;const Re=N[de];Re!==void 0&&(Re.update(ae.inputSource,ae.frame,m||d),Re.dispatchEvent({type:ae.type,data:ae.inputSource}))}function re(){a.removeEventListener("select",ie),a.removeEventListener("selectstart",ie),a.removeEventListener("selectend",ie),a.removeEventListener("squeeze",ie),a.removeEventListener("squeezestart",ie),a.removeEventListener("squeezeend",ie),a.removeEventListener("end",re),a.removeEventListener("inputsourceschange",he);for(let ae=0;ae<N.length;ae++){const de=I[ae];de!==null&&(I[ae]=null,N[ae].disconnect(de))}q=null,ne=null,y.reset();for(const ae in g)delete g[ae];e.setRenderTarget(L),S=null,x=null,_=null,a=null,A=null,Ke.stop(),r.isPresenting=!1,e.setPixelRatio(H),e.setSize(U.width,U.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){l=ae,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){u=ae,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function(ae){m=ae},this.getBaseLayer=function(){return x!==null?x:S},this.getBinding=function(){return _===null&&E&&(_=new XRWebGLBinding(a,t)),_},this.getFrame=function(){return b},this.getSession=function(){return a},this.setSession=async function(ae){if(a=ae,a!==null){if(L=e.getRenderTarget(),a.addEventListener("select",ie),a.addEventListener("selectstart",ie),a.addEventListener("selectend",ie),a.addEventListener("squeeze",ie),a.addEventListener("squeezestart",ie),a.addEventListener("squeezeend",ie),a.addEventListener("end",re),a.addEventListener("inputsourceschange",he),R.xrCompatible!==!0&&await t.makeXRCompatible(),H=e.getPixelRatio(),e.getSize(U),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Ge=null,Ie=null;R.depth&&(Ie=R.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=R.stencil?Ho:ko,Ge=R.stencil?Bo:Ds);const ct={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:l};_=this.getBinding(),x=_.createProjectionLayer(ct),a.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),A=new Fs(x.textureWidth,x.textureHeight,{format:yi,type:Ui,depthTexture:new D_(x.textureWidth,x.textureHeight,Ge,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:R.stencil,colorSpace:e.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{const Re={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:l};S=new XRWebGLLayer(a,t,Re),a.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),A=new Fs(S.framebufferWidth,S.framebufferHeight,{format:yi,type:Ui,colorSpace:e.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(p),m=null,d=await a.requestReferenceSpace(u),Ke.setContext(a),Ke.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function he(ae){for(let de=0;de<ae.removed.length;de++){const Re=ae.removed[de],Ge=I.indexOf(Re);Ge>=0&&(I[Ge]=null,N[Ge].disconnect(Re))}for(let de=0;de<ae.added.length;de++){const Re=ae.added[de];let Ge=I.indexOf(Re);if(Ge===-1){for(let ct=0;ct<N.length;ct++)if(ct>=I.length){I.push(Re),Ge=ct;break}else if(I[ct]===null){I[ct]=Re,Ge=ct;break}if(Ge===-1)break}const Ie=N[Ge];Ie&&Ie.connect(Re)}}const Q=new V,ve=new V;function Ee(ae,de,Re){Q.setFromMatrixPosition(de.matrixWorld),ve.setFromMatrixPosition(Re.matrixWorld);const Ge=Q.distanceTo(ve),Ie=de.projectionMatrix.elements,ct=Re.projectionMatrix.elements,Xt=Ie[14]/(Ie[10]-1),O=Ie[14]/(Ie[10]+1),Tt=(Ie[9]+1)/Ie[5],Qe=(Ie[9]-1)/Ie[5],Ve=(Ie[8]-1)/Ie[0],Ce=(ct[8]+1)/ct[0],Et=Xt*Ve,De=Xt*Ce,Ze=Ge/(-Ve+Ce),wt=Ze*-Ve;if(de.matrixWorld.decompose(ae.position,ae.quaternion,ae.scale),ae.translateX(wt),ae.translateZ(Ze),ae.matrixWorld.compose(ae.position,ae.quaternion,ae.scale),ae.matrixWorldInverse.copy(ae.matrixWorld).invert(),Ie[10]===-1)ae.projectionMatrix.copy(de.projectionMatrix),ae.projectionMatrixInverse.copy(de.projectionMatrixInverse);else{const Ut=Xt+Ze,D=O+Ze,w=Et-wt,Y=De+(Ge-wt),oe=Tt*O/D*Ut,le=Qe*O/D*Ut;ae.projectionMatrix.makePerspective(w,Y,oe,le,Ut,D),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert()}}function Oe(ae,de){de===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(de.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(a===null)return;let de=ae.near,Re=ae.far;y.texture!==null&&(y.depthNear>0&&(de=y.depthNear),y.depthFar>0&&(Re=y.depthFar)),X.near=T.near=C.near=de,X.far=T.far=C.far=Re,(q!==X.near||ne!==X.far)&&(a.updateRenderState({depthNear:X.near,depthFar:X.far}),q=X.near,ne=X.far),X.layers.mask=ae.layers.mask|6,C.layers.mask=X.layers.mask&3,T.layers.mask=X.layers.mask&5;const Ge=ae.parent,Ie=X.cameras;Oe(X,Ge);for(let ct=0;ct<Ie.length;ct++)Oe(Ie[ct],Ge);Ie.length===2?Ee(X,C,T):X.projectionMatrix.copy(C.projectionMatrix),rt(ae,X,Ge)};function rt(ae,de,Re){Re===null?ae.matrix.copy(de.matrixWorld):(ae.matrix.copy(Re.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(de.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(de.projectionMatrix),ae.projectionMatrixInverse.copy(de.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=Vo*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(x===null&&S===null))return p},this.setFoveation=function(ae){p=ae,x!==null&&(x.fixedFoveation=ae),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=ae)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(X)},this.getCameraTexture=function(ae){return g[ae]};let We=null;function $e(ae,de){if(v=de.getViewerPose(m||d),b=de,v!==null){const Re=v.views;S!==null&&(e.setRenderTargetFramebuffer(A,S.framebuffer),e.setRenderTarget(A));let Ge=!1;Re.length!==X.cameras.length&&(X.cameras.length=0,Ge=!0);for(let O=0;O<Re.length;O++){const Tt=Re[O];let Qe=null;if(S!==null)Qe=S.getViewport(Tt);else{const Ce=_.getViewSubImage(x,Tt);Qe=Ce.viewport,O===0&&(e.setRenderTargetTextures(A,Ce.colorTexture,Ce.depthStencilTexture),e.setRenderTarget(A))}let Ve=B[O];Ve===void 0&&(Ve=new Xn,Ve.layers.enable(O),Ve.viewport=new Vt,B[O]=Ve),Ve.matrix.fromArray(Tt.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(Tt.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),O===0&&(X.matrix.copy(Ve.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Ge===!0&&X.cameras.push(Ve)}const Ie=a.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&E){_=r.getBinding();const O=_.getDepthInformation(Re[0]);O&&O.isValid&&O.texture&&y.init(O,a.renderState)}if(Ie&&Ie.includes("camera-access")&&E){e.state.unbindTexture(),_=r.getBinding();for(let O=0;O<Re.length;O++){const Tt=Re[O].camera;if(Tt){let Qe=g[Tt];Qe||(Qe=new N_,g[Tt]=Qe);const Ve=_.getCameraImage(Tt);Qe.sourceTexture=Ve}}}}for(let Re=0;Re<N.length;Re++){const Ge=I[Re],Ie=N[Re];Ge!==null&&Ie!==void 0&&Ie.update(Ge,de,m||d)}We&&We(ae,de),de.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:de}),b=null}const Ke=new B_;Ke.setAnimationLoop($e),this.setAnimationLoop=function(ae){We=ae},this.dispose=function(){}}}const Ts=new ir,Mw=new Zt;function Ew(s,e){function t(y,g){y.matrixAutoUpdate===!0&&y.updateMatrix(),g.value.copy(y.matrix)}function r(y,g){g.color.getRGB(y.fogColor.value,P_(s)),g.isFog?(y.fogNear.value=g.near,y.fogFar.value=g.far):g.isFogExp2&&(y.fogDensity.value=g.density)}function a(y,g,R,L,A){g.isMeshBasicMaterial||g.isMeshLambertMaterial?l(y,g):g.isMeshToonMaterial?(l(y,g),_(y,g)):g.isMeshPhongMaterial?(l(y,g),v(y,g)):g.isMeshStandardMaterial?(l(y,g),x(y,g),g.isMeshPhysicalMaterial&&S(y,g,A)):g.isMeshMatcapMaterial?(l(y,g),b(y,g)):g.isMeshDepthMaterial?l(y,g):g.isMeshDistanceMaterial?(l(y,g),E(y,g)):g.isMeshNormalMaterial?l(y,g):g.isLineBasicMaterial?(d(y,g),g.isLineDashedMaterial&&u(y,g)):g.isPointsMaterial?p(y,g,R,L):g.isSpriteMaterial?m(y,g):g.isShadowMaterial?(y.color.value.copy(g.color),y.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function l(y,g){y.opacity.value=g.opacity,g.color&&y.diffuse.value.copy(g.color),g.emissive&&y.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(y.map.value=g.map,t(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,t(g.alphaMap,y.alphaMapTransform)),g.bumpMap&&(y.bumpMap.value=g.bumpMap,t(g.bumpMap,y.bumpMapTransform),y.bumpScale.value=g.bumpScale,g.side===ei&&(y.bumpScale.value*=-1)),g.normalMap&&(y.normalMap.value=g.normalMap,t(g.normalMap,y.normalMapTransform),y.normalScale.value.copy(g.normalScale),g.side===ei&&y.normalScale.value.negate()),g.displacementMap&&(y.displacementMap.value=g.displacementMap,t(g.displacementMap,y.displacementMapTransform),y.displacementScale.value=g.displacementScale,y.displacementBias.value=g.displacementBias),g.emissiveMap&&(y.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,y.emissiveMapTransform)),g.specularMap&&(y.specularMap.value=g.specularMap,t(g.specularMap,y.specularMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest);const R=e.get(g),L=R.envMap,A=R.envMapRotation;L&&(y.envMap.value=L,Ts.copy(A),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),y.envMapRotation.value.setFromMatrix4(Mw.makeRotationFromEuler(Ts)),y.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=g.reflectivity,y.ior.value=g.ior,y.refractionRatio.value=g.refractionRatio),g.lightMap&&(y.lightMap.value=g.lightMap,y.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,y.lightMapTransform)),g.aoMap&&(y.aoMap.value=g.aoMap,y.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,y.aoMapTransform))}function d(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,g.map&&(y.map.value=g.map,t(g.map,y.mapTransform))}function u(y,g){y.dashSize.value=g.dashSize,y.totalSize.value=g.dashSize+g.gapSize,y.scale.value=g.scale}function p(y,g,R,L){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.size.value=g.size*R,y.scale.value=L*.5,g.map&&(y.map.value=g.map,t(g.map,y.uvTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,t(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function m(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.rotation.value=g.rotation,g.map&&(y.map.value=g.map,t(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,t(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function v(y,g){y.specular.value.copy(g.specular),y.shininess.value=Math.max(g.shininess,1e-4)}function _(y,g){g.gradientMap&&(y.gradientMap.value=g.gradientMap)}function x(y,g){y.metalness.value=g.metalness,g.metalnessMap&&(y.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,y.metalnessMapTransform)),y.roughness.value=g.roughness,g.roughnessMap&&(y.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,y.roughnessMapTransform)),g.envMap&&(y.envMapIntensity.value=g.envMapIntensity)}function S(y,g,R){y.ior.value=g.ior,g.sheen>0&&(y.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),y.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(y.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,y.sheenColorMapTransform)),g.sheenRoughnessMap&&(y.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,y.sheenRoughnessMapTransform))),g.clearcoat>0&&(y.clearcoat.value=g.clearcoat,y.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(y.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,y.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(y.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ei&&y.clearcoatNormalScale.value.negate())),g.dispersion>0&&(y.dispersion.value=g.dispersion),g.iridescence>0&&(y.iridescence.value=g.iridescence,y.iridescenceIOR.value=g.iridescenceIOR,y.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(y.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,y.iridescenceMapTransform)),g.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),g.transmission>0&&(y.transmission.value=g.transmission,y.transmissionSamplerMap.value=R.texture,y.transmissionSamplerSize.value.set(R.width,R.height),g.transmissionMap&&(y.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,y.transmissionMapTransform)),y.thickness.value=g.thickness,g.thicknessMap&&(y.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=g.attenuationDistance,y.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(y.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(y.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=g.specularIntensity,y.specularColor.value.copy(g.specularColor),g.specularColorMap&&(y.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,y.specularColorMapTransform)),g.specularIntensityMap&&(y.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,y.specularIntensityMapTransform))}function b(y,g){g.matcap&&(y.matcap.value=g.matcap)}function E(y,g){const R=e.get(g).light;y.referencePosition.value.setFromMatrixPosition(R.matrixWorld),y.nearDistance.value=R.shadow.camera.near,y.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function Tw(s,e,t,r){let a={},l={},d=[];const u=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function p(R,L){const A=L.program;r.uniformBlockBinding(R,A)}function m(R,L){let A=a[R.id];A===void 0&&(b(R),A=v(R),a[R.id]=A,R.addEventListener("dispose",y));const N=L.program;r.updateUBOMapping(R,N);const I=e.render.frame;l[R.id]!==I&&(x(R),l[R.id]=I)}function v(R){const L=_();R.__bindingPointIndex=L;const A=s.createBuffer(),N=R.__size,I=R.usage;return s.bindBuffer(s.UNIFORM_BUFFER,A),s.bufferData(s.UNIFORM_BUFFER,N,I),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,L,A),A}function _(){for(let R=0;R<u;R++)if(d.indexOf(R)===-1)return d.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(R){const L=a[R.id],A=R.uniforms,N=R.__cache;s.bindBuffer(s.UNIFORM_BUFFER,L);for(let I=0,U=A.length;I<U;I++){const H=Array.isArray(A[I])?A[I]:[A[I]];for(let C=0,T=H.length;C<T;C++){const B=H[C];if(S(B,I,C,N)===!0){const X=B.__offset,q=Array.isArray(B.value)?B.value:[B.value];let ne=0;for(let ie=0;ie<q.length;ie++){const re=q[ie],he=E(re);typeof re=="number"||typeof re=="boolean"?(B.__data[0]=re,s.bufferSubData(s.UNIFORM_BUFFER,X+ne,B.__data)):re.isMatrix3?(B.__data[0]=re.elements[0],B.__data[1]=re.elements[1],B.__data[2]=re.elements[2],B.__data[3]=0,B.__data[4]=re.elements[3],B.__data[5]=re.elements[4],B.__data[6]=re.elements[5],B.__data[7]=0,B.__data[8]=re.elements[6],B.__data[9]=re.elements[7],B.__data[10]=re.elements[8],B.__data[11]=0):(re.toArray(B.__data,ne),ne+=he.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,X,B.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function S(R,L,A,N){const I=R.value,U=L+"_"+A;if(N[U]===void 0)return typeof I=="number"||typeof I=="boolean"?N[U]=I:N[U]=I.clone(),!0;{const H=N[U];if(typeof I=="number"||typeof I=="boolean"){if(H!==I)return N[U]=I,!0}else if(H.equals(I)===!1)return H.copy(I),!0}return!1}function b(R){const L=R.uniforms;let A=0;const N=16;for(let U=0,H=L.length;U<H;U++){const C=Array.isArray(L[U])?L[U]:[L[U]];for(let T=0,B=C.length;T<B;T++){const X=C[T],q=Array.isArray(X.value)?X.value:[X.value];for(let ne=0,ie=q.length;ne<ie;ne++){const re=q[ne],he=E(re),Q=A%N,ve=Q%he.boundary,Ee=Q+ve;A+=ve,Ee!==0&&N-Ee<he.storage&&(A+=N-Ee),X.__data=new Float32Array(he.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=A,A+=he.storage}}}const I=A%N;return I>0&&(A+=N-I),R.__size=A,R.__cache={},this}function E(R){const L={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(L.boundary=4,L.storage=4):R.isVector2?(L.boundary=8,L.storage=8):R.isVector3||R.isColor?(L.boundary=16,L.storage=12):R.isVector4?(L.boundary=16,L.storage=16):R.isMatrix3?(L.boundary=48,L.storage=48):R.isMatrix4?(L.boundary=64,L.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),L}function y(R){const L=R.target;L.removeEventListener("dispose",y);const A=d.indexOf(L.__bindingPointIndex);d.splice(A,1),s.deleteBuffer(a[L.id]),delete a[L.id],delete l[L.id]}function g(){for(const R in a)s.deleteBuffer(a[R]);d=[],a={},l={}}return{bind:p,update:m,dispose:g}}class ww{constructor(e={}){const{canvas:t=Ky(),context:r=null,depth:a=!0,stencil:l=!1,alpha:d=!1,antialias:u=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let S;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=r.getContextAttributes().alpha}else S=d;const b=new Uint32Array(4),E=new Int32Array(4);let y=null,g=null;const R=[],L=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let N=!1;this._outputColorSpace=Jn;let I=0,U=0,H=null,C=-1,T=null;const B=new Vt,X=new Vt;let q=null;const ne=new Ct(0);let ie=0,re=t.width,he=t.height,Q=1,ve=null,Ee=null;const Oe=new Vt(0,0,re,he),rt=new Vt(0,0,re,he);let We=!1;const $e=new Uh;let Ke=!1,ae=!1;const de=new Zt,Re=new V,Ge=new Vt,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ct=!1;function Xt(){return H===null?Q:1}let O=r;function Tt(P,G){return t.getContext(P,G)}try{const P={alpha:!0,depth:a,stencil:l,antialias:u,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:v,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Vc}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",pe,!1),O===null){const G="webgl2";if(O=Tt(G,P),O===null)throw Tt(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Qe,Ve,Ce,Et,De,Ze,wt,Ut,D,w,Y,oe,le,se,He,be,Fe,ke,_e,Te,Be,z,$,Se;function k(){Qe=new FT(O),Qe.init(),z=new _w(O,Qe),Ve=new CT(O,Qe,e,z),Ce=new gw(O,Qe),Ve.reversedDepthBuffer&&x&&Ce.buffers.depth.setReversed(!0),Et=new BT(O),De=new iw,Ze=new vw(O,Qe,Ce,De,Ve,z,Et),wt=new LT(A),Ut=new UT(A),D=new Xb(O),$=new AT(O,D),w=new OT(O,D,Et,$),Y=new HT(O,w,D,Et),_e=new kT(O,Ve,Ze),be=new PT(De),oe=new nw(A,wt,Ut,Qe,Ve,$,be),le=new Ew(A,De),se=new sw,He=new fw(Qe),ke=new wT(A,wt,Ut,Ce,Y,S,p),Fe=new pw(A,Y,Ve),Se=new Tw(O,Et,Ve,Ce),Te=new RT(O,Qe,Et),Be=new zT(O,Qe,Et),Et.programs=oe.programs,A.capabilities=Ve,A.extensions=Qe,A.properties=De,A.renderLists=se,A.shadowMap=Fe,A.state=Ce,A.info=Et}k();const fe=new bw(A,O);this.xr=fe,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const P=Qe.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Qe.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(P){P!==void 0&&(Q=P,this.setSize(re,he,!1))},this.getSize=function(P){return P.set(re,he)},this.setSize=function(P,G,J=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}re=P,he=G,t.width=Math.floor(P*Q),t.height=Math.floor(G*Q),J===!0&&(t.style.width=P+"px",t.style.height=G+"px"),this.setViewport(0,0,P,G)},this.getDrawingBufferSize=function(P){return P.set(re*Q,he*Q).floor()},this.setDrawingBufferSize=function(P,G,J){re=P,he=G,Q=J,t.width=Math.floor(P*J),t.height=Math.floor(G*J),this.setViewport(0,0,P,G)},this.getCurrentViewport=function(P){return P.copy(B)},this.getViewport=function(P){return P.copy(Oe)},this.setViewport=function(P,G,J,te){P.isVector4?Oe.set(P.x,P.y,P.z,P.w):Oe.set(P,G,J,te),Ce.viewport(B.copy(Oe).multiplyScalar(Q).round())},this.getScissor=function(P){return P.copy(rt)},this.setScissor=function(P,G,J,te){P.isVector4?rt.set(P.x,P.y,P.z,P.w):rt.set(P,G,J,te),Ce.scissor(X.copy(rt).multiplyScalar(Q).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(P){Ce.setScissorTest(We=P)},this.setOpaqueSort=function(P){ve=P},this.setTransparentSort=function(P){Ee=P},this.getClearColor=function(P){return P.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(P=!0,G=!0,J=!0){let te=0;if(P){let j=!1;if(H!==null){const me=H.texture.format;j=me===Ih||me===Lh||me===Ph}if(j){const me=H.texture.type,we=me===Ui||me===Ds||me===zo||me===Bo||me===Rh||me===Ch,ze=ke.getClearColor(),Ue=ke.getClearAlpha(),Je=ze.r,tt=ze.g,Xe=ze.b;we?(b[0]=Je,b[1]=tt,b[2]=Xe,b[3]=Ue,O.clearBufferuiv(O.COLOR,0,b)):(E[0]=Je,E[1]=tt,E[2]=Xe,E[3]=Ue,O.clearBufferiv(O.COLOR,0,E))}else te|=O.COLOR_BUFFER_BIT}G&&(te|=O.DEPTH_BUFFER_BIT),J&&(te|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),ke.dispose(),se.dispose(),He.dispose(),De.dispose(),wt.dispose(),Ut.dispose(),Y.dispose(),$.dispose(),Se.dispose(),oe.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",sn),fe.removeEventListener("sessionend",Ya),Fi.stop()};function xe(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;const P=Et.autoReset,G=Fe.enabled,J=Fe.autoUpdate,te=Fe.needsUpdate,j=Fe.type;k(),Et.autoReset=P,Fe.enabled=G,Fe.autoUpdate=J,Fe.needsUpdate=te,Fe.type=j}function pe(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ce(P){const G=P.target;G.removeEventListener("dispose",ce),Le(G)}function Le(P){Ye(P),De.remove(P)}function Ye(P){const G=De.get(P).programs;G!==void 0&&(G.forEach(function(J){oe.releaseProgram(J)}),P.isShaderMaterial&&oe.releaseShaderCache(P))}this.renderBufferDirect=function(P,G,J,te,j,me){G===null&&(G=Ie);const we=j.isMesh&&j.matrixWorld.determinant()<0,ze=Os(P,G,J,te,j);Ce.setMaterial(te,we);let Ue=J.index,Je=1;if(te.wireframe===!0){if(Ue=w.getWireframeAttribute(J),Ue===void 0)return;Je=2}const tt=J.drawRange,Xe=J.attributes.position;let lt=tt.start*Je,It=(tt.start+tt.count)*Je;me!==null&&(lt=Math.max(lt,me.start*Je),It=Math.min(It,(me.start+me.count)*Je)),Ue!==null?(lt=Math.max(lt,0),It=Math.min(It,Ue.count)):Xe!=null&&(lt=Math.max(lt,0),It=Math.min(It,Xe.count));const Yt=It-lt;if(Yt<0||Yt===1/0)return;$.setup(j,te,ze,J,Ue);let At,dt=Te;if(Ue!==null&&(At=D.get(Ue),dt=Be,dt.setIndex(At)),j.isMesh)te.wireframe===!0?(Ce.setLineWidth(te.wireframeLinewidth*Xt()),dt.setMode(O.LINES)):dt.setMode(O.TRIANGLES);else if(j.isLine){let je=te.linewidth;je===void 0&&(je=1),Ce.setLineWidth(je*Xt()),j.isLineSegments?dt.setMode(O.LINES):j.isLineLoop?dt.setMode(O.LINE_LOOP):dt.setMode(O.LINE_STRIP)}else j.isPoints?dt.setMode(O.POINTS):j.isSprite&&dt.setMode(O.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Go("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(Qe.get("WEBGL_multi_draw"))dt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const je=j._multiDrawStarts,Gt=j._multiDrawCounts,vt=j._multiDrawCount,bt=Ue?D.get(Ue).bytesPerElement:1,Oi=De.get(te).currentProgram.getUniforms();for(let Tn=0;Tn<vt;Tn++)Oi.setValue(O,"_gl_DrawID",Tn),dt.render(je[Tn]/bt,Gt[Tn])}else if(j.isInstancedMesh)dt.renderInstances(lt,Yt,j.count);else if(J.isInstancedBufferGeometry){const je=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Gt=Math.min(J.instanceCount,je);dt.renderInstances(lt,Yt,Gt)}else dt.render(lt,Yt)};function yt(P,G,J){P.transparent===!0&&P.side===Er&&P.forceSinglePass===!1?(P.side=ei,P.needsUpdate=!0,ar(P,G,J),P.side=is,P.needsUpdate=!0,ar(P,G,J),P.side=Er):ar(P,G,J)}this.compile=function(P,G,J=null){J===null&&(J=P),g=He.get(J),g.init(G),L.push(g),J.traverseVisible(function(j){j.isLight&&j.layers.test(G.layers)&&(g.pushLight(j),j.castShadow&&g.pushShadow(j))}),P!==J&&P.traverseVisible(function(j){j.isLight&&j.layers.test(G.layers)&&(g.pushLight(j),j.castShadow&&g.pushShadow(j))}),g.setupLights();const te=new Set;return P.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const me=j.material;if(me)if(Array.isArray(me))for(let we=0;we<me.length;we++){const ze=me[we];yt(ze,J,j),te.add(ze)}else yt(me,J,j),te.add(me)}),g=L.pop(),te},this.compileAsync=function(P,G,J=null){const te=this.compile(P,G,J);return new Promise(j=>{function me(){if(te.forEach(function(we){De.get(we).currentProgram.isReady()&&te.delete(we)}),te.size===0){j(P);return}setTimeout(me,10)}Qe.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let ft=null;function _n(P){ft&&ft(P)}function sn(){Fi.stop()}function Ya(){Fi.start()}const Fi=new B_;Fi.setAnimationLoop(_n),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(P){ft=P,fe.setAnimationLoop(P),P===null?Fi.stop():Fi.start()},fe.addEventListener("sessionstart",sn),fe.addEventListener("sessionend",Ya),this.render=function(P,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(G),G=fe.getCamera()),P.isScene===!0&&P.onBeforeRender(A,P,G,H),g=He.get(P,L.length),g.init(G),L.push(g),de.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),$e.setFromProjectionMatrix(de,tr,G.reversedDepth),ae=this.localClippingEnabled,Ke=be.init(this.clippingPlanes,ae),y=se.get(P,R.length),y.init(),R.push(y),fe.enabled===!0&&fe.isPresenting===!0){const me=A.xr.getDepthSensingMesh();me!==null&&bi(me,G,-1/0,A.sortObjects)}bi(P,G,0,A.sortObjects),y.finish(),A.sortObjects===!0&&y.sort(ve,Ee),ct=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,ct&&ke.addToRenderList(y,P),this.info.render.frame++,Ke===!0&&be.beginShadows();const J=g.state.shadowsArray;Fe.render(J,P,G),Ke===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();const te=y.opaque,j=y.transmissive;if(g.setupLights(),G.isArrayCamera){const me=G.cameras;if(j.length>0)for(let we=0,ze=me.length;we<ze;we++){const Ue=me[we];Za(te,j,P,Ue)}ct&&ke.render(P);for(let we=0,ze=me.length;we<ze;we++){const Ue=me[we];$a(y,P,Ue,Ue.viewport)}}else j.length>0&&Za(te,j,P,G),ct&&ke.render(P),$a(y,P,G);H!==null&&U===0&&(Ze.updateMultisampleRenderTarget(H),Ze.updateRenderTargetMipmap(H)),P.isScene===!0&&P.onAfterRender(A,P,G),$.resetDefaultState(),C=-1,T=null,L.pop(),L.length>0?(g=L[L.length-1],Ke===!0&&be.setGlobalState(A.clippingPlanes,g.state.camera)):g=null,R.pop(),R.length>0?y=R[R.length-1]:y=null};function bi(P,G,J,te){if(P.visible===!1)return;if(P.layers.test(G.layers)){if(P.isGroup)J=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(G);else if(P.isLight)g.pushLight(P),P.castShadow&&g.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||$e.intersectsSprite(P)){te&&Ge.setFromMatrixPosition(P.matrixWorld).applyMatrix4(de);const we=Y.update(P),ze=P.material;ze.visible&&y.push(P,we,ze,J,Ge.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||$e.intersectsObject(P))){const we=Y.update(P),ze=P.material;if(te&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ge.copy(P.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Ge.copy(we.boundingSphere.center)),Ge.applyMatrix4(P.matrixWorld).applyMatrix4(de)),Array.isArray(ze)){const Ue=we.groups;for(let Je=0,tt=Ue.length;Je<tt;Je++){const Xe=Ue[Je],lt=ze[Xe.materialIndex];lt&&lt.visible&&y.push(P,we,lt,J,Ge.z,Xe)}}else ze.visible&&y.push(P,we,ze,J,Ge.z,null)}}const me=P.children;for(let we=0,ze=me.length;we<ze;we++)bi(me[we],G,J,te)}function $a(P,G,J,te){const j=P.opaque,me=P.transmissive,we=P.transparent;g.setupLightsView(J),Ke===!0&&be.setGlobalState(A.clippingPlanes,J),te&&Ce.viewport(B.copy(te)),j.length>0&&sr(j,G,J),me.length>0&&sr(me,G,J),we.length>0&&sr(we,G,J),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function Za(P,G,J,te){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[te.id]===void 0&&(g.state.transmissionRenderTarget[te.id]=new Fs(1,1,{generateMipmaps:!0,type:Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float")?Yo:Ui,minFilter:Ps,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Lt.workingColorSpace}));const me=g.state.transmissionRenderTarget[te.id],we=te.viewport||B;me.setSize(we.z*A.transmissionResolutionScale,we.w*A.transmissionResolutionScale);const ze=A.getRenderTarget(),Ue=A.getActiveCubeFace(),Je=A.getActiveMipmapLevel();A.setRenderTarget(me),A.getClearColor(ne),ie=A.getClearAlpha(),ie<1&&A.setClearColor(16777215,.5),A.clear(),ct&&ke.render(J);const tt=A.toneMapping;A.toneMapping=wr;const Xe=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),g.setupLightsView(te),Ke===!0&&be.setGlobalState(A.clippingPlanes,te),sr(P,J,te),Ze.updateMultisampleRenderTarget(me),Ze.updateRenderTargetMipmap(me),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let It=0,Yt=G.length;It<Yt;It++){const At=G[It],dt=At.object,je=At.geometry,Gt=At.material,vt=At.group;if(Gt.side===Er&&dt.layers.test(te.layers)){const bt=Gt.side;Gt.side=ei,Gt.needsUpdate=!0,Mi(dt,J,te,je,Gt,vt),Gt.side=bt,Gt.needsUpdate=!0,lt=!0}}lt===!0&&(Ze.updateMultisampleRenderTarget(me),Ze.updateRenderTargetMipmap(me))}A.setRenderTarget(ze,Ue,Je),A.setClearColor(ne,ie),Xe!==void 0&&(te.viewport=Xe),A.toneMapping=tt}function sr(P,G,J){const te=G.isScene===!0?G.overrideMaterial:null;for(let j=0,me=P.length;j<me;j++){const we=P[j],ze=we.object,Ue=we.geometry,Je=we.group;let tt=we.material;tt.allowOverride===!0&&te!==null&&(tt=te),ze.layers.test(J.layers)&&Mi(ze,G,J,Ue,tt,Je)}}function Mi(P,G,J,te,j,me){P.onBeforeRender(A,G,J,te,j,me),P.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),j.onBeforeRender(A,G,J,te,P,me),j.transparent===!0&&j.side===Er&&j.forceSinglePass===!1?(j.side=ei,j.needsUpdate=!0,A.renderBufferDirect(J,G,te,j,P,me),j.side=is,j.needsUpdate=!0,A.renderBufferDirect(J,G,te,j,P,me),j.side=Er):A.renderBufferDirect(J,G,te,j,P,me),P.onAfterRender(A,G,J,te,j,me)}function ar(P,G,J){G.isScene!==!0&&(G=Ie);const te=De.get(P),j=g.state.lights,me=g.state.shadowsArray,we=j.state.version,ze=oe.getParameters(P,j.state,me,G,J),Ue=oe.getProgramCacheKey(ze);let Je=te.programs;te.environment=P.isMeshStandardMaterial?G.environment:null,te.fog=G.fog,te.envMap=(P.isMeshStandardMaterial?Ut:wt).get(P.envMap||te.environment),te.envMapRotation=te.environment!==null&&P.envMap===null?G.environmentRotation:P.envMapRotation,Je===void 0&&(P.addEventListener("dispose",ce),Je=new Map,te.programs=Je);let tt=Je.get(Ue);if(tt!==void 0){if(te.currentProgram===tt&&te.lightsStateVersion===we)return ss(P,ze),tt}else ze.uniforms=oe.getUniforms(P),P.onBeforeCompile(ze,A),tt=oe.acquireProgram(ze,Ue),Je.set(Ue,tt),te.uniforms=ze.uniforms;const Xe=te.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Xe.clippingPlanes=be.uniform),ss(P,ze),te.needsLights=or(P),te.lightsStateVersion=we,te.needsLights&&(Xe.ambientLightColor.value=j.state.ambient,Xe.lightProbe.value=j.state.probe,Xe.directionalLights.value=j.state.directional,Xe.directionalLightShadows.value=j.state.directionalShadow,Xe.spotLights.value=j.state.spot,Xe.spotLightShadows.value=j.state.spotShadow,Xe.rectAreaLights.value=j.state.rectArea,Xe.ltc_1.value=j.state.rectAreaLTC1,Xe.ltc_2.value=j.state.rectAreaLTC2,Xe.pointLights.value=j.state.point,Xe.pointLightShadows.value=j.state.pointShadow,Xe.hemisphereLights.value=j.state.hemi,Xe.directionalShadowMap.value=j.state.directionalShadowMap,Xe.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Xe.spotShadowMap.value=j.state.spotShadowMap,Xe.spotLightMatrix.value=j.state.spotLightMatrix,Xe.spotLightMap.value=j.state.spotLightMap,Xe.pointShadowMap.value=j.state.pointShadowMap,Xe.pointShadowMatrix.value=j.state.pointShadowMatrix),te.currentProgram=tt,te.uniformsList=null,tt}function Ka(P){if(P.uniformsList===null){const G=P.currentProgram.getUniforms();P.uniformsList=Pc.seqWithValue(G.seq,P.uniforms)}return P.uniformsList}function ss(P,G){const J=De.get(P);J.outputColorSpace=G.outputColorSpace,J.batching=G.batching,J.batchingColor=G.batchingColor,J.instancing=G.instancing,J.instancingColor=G.instancingColor,J.instancingMorph=G.instancingMorph,J.skinning=G.skinning,J.morphTargets=G.morphTargets,J.morphNormals=G.morphNormals,J.morphColors=G.morphColors,J.morphTargetsCount=G.morphTargetsCount,J.numClippingPlanes=G.numClippingPlanes,J.numIntersection=G.numClipIntersection,J.vertexAlphas=G.vertexAlphas,J.vertexTangents=G.vertexTangents,J.toneMapping=G.toneMapping}function Os(P,G,J,te,j){G.isScene!==!0&&(G=Ie),Ze.resetTextureUnits();const me=G.fog,we=te.isMeshStandardMaterial?G.environment:null,ze=H===null?A.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Ns,Ue=(te.isMeshStandardMaterial?Ut:wt).get(te.envMap||we),Je=te.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,tt=!!J.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Xe=!!J.morphAttributes.position,lt=!!J.morphAttributes.normal,It=!!J.morphAttributes.color;let Yt=wr;te.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Yt=A.toneMapping);const At=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,dt=At!==void 0?At.length:0,je=De.get(te),Gt=g.state.lights;if(Ke===!0&&(ae===!0||P!==T)){const dn=P===T&&te.id===C;be.setState(te,P,dn)}let vt=!1;te.version===je.__version?(je.needsLights&&je.lightsStateVersion!==Gt.state.version||je.outputColorSpace!==ze||j.isBatchedMesh&&je.batching===!1||!j.isBatchedMesh&&je.batching===!0||j.isBatchedMesh&&je.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&je.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&je.instancing===!1||!j.isInstancedMesh&&je.instancing===!0||j.isSkinnedMesh&&je.skinning===!1||!j.isSkinnedMesh&&je.skinning===!0||j.isInstancedMesh&&je.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&je.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&je.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&je.instancingMorph===!1&&j.morphTexture!==null||je.envMap!==Ue||te.fog===!0&&je.fog!==me||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==be.numPlanes||je.numIntersection!==be.numIntersection)||je.vertexAlphas!==Je||je.vertexTangents!==tt||je.morphTargets!==Xe||je.morphNormals!==lt||je.morphColors!==It||je.toneMapping!==Yt||je.morphTargetsCount!==dt)&&(vt=!0):(vt=!0,je.__version=te.version);let bt=je.currentProgram;vt===!0&&(bt=ar(te,G,j));let Oi=!1,Tn=!1,Cr=!1;const jt=bt.getUniforms(),jn=je.uniforms;if(Ce.useProgram(bt.program)&&(Oi=!0,Tn=!0,Cr=!0),te.id!==C&&(C=te.id,Tn=!0),Oi||T!==P){Ce.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),jt.setValue(O,"projectionMatrix",P.projectionMatrix),jt.setValue(O,"viewMatrix",P.matrixWorldInverse);const xn=jt.map.cameraPosition;xn!==void 0&&xn.setValue(O,Re.setFromMatrixPosition(P.matrixWorld)),Ve.logarithmicDepthBuffer&&jt.setValue(O,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&jt.setValue(O,"isOrthographic",P.isOrthographicCamera===!0),T!==P&&(T=P,Tn=!0,Cr=!0)}if(j.isSkinnedMesh){jt.setOptional(O,j,"bindMatrix"),jt.setOptional(O,j,"bindMatrixInverse");const dn=j.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),jt.setValue(O,"boneTexture",dn.boneTexture,Ze))}j.isBatchedMesh&&(jt.setOptional(O,j,"batchingTexture"),jt.setValue(O,"batchingTexture",j._matricesTexture,Ze),jt.setOptional(O,j,"batchingIdTexture"),jt.setValue(O,"batchingIdTexture",j._indirectTexture,Ze),jt.setOptional(O,j,"batchingColorTexture"),j._colorsTexture!==null&&jt.setValue(O,"batchingColorTexture",j._colorsTexture,Ze));const Fn=J.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&_e.update(j,J,bt),(Tn||je.receiveShadow!==j.receiveShadow)&&(je.receiveShadow=j.receiveShadow,jt.setValue(O,"receiveShadow",j.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(jn.envMap.value=Ue,jn.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&G.environment!==null&&(jn.envMapIntensity.value=G.environmentIntensity),Tn&&(jt.setValue(O,"toneMappingExposure",A.toneMappingExposure),je.needsLights&&Qa(jn,Cr),me&&te.fog===!0&&le.refreshFogUniforms(jn,me),le.refreshMaterialUniforms(jn,te,Q,he,g.state.transmissionRenderTarget[P.id]),Pc.upload(O,Ka(je),jn,Ze)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Pc.upload(O,Ka(je),jn,Ze),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&jt.setValue(O,"center",j.center),jt.setValue(O,"modelViewMatrix",j.modelViewMatrix),jt.setValue(O,"normalMatrix",j.normalMatrix),jt.setValue(O,"modelMatrix",j.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){const dn=te.uniformsGroups;for(let xn=0,hn=dn.length;xn<hn;xn++){const Ot=dn[xn];Se.update(Ot,bt),Se.bind(Ot,bt)}}return bt}function Qa(P,G){P.ambientLightColor.needsUpdate=G,P.lightProbe.needsUpdate=G,P.directionalLights.needsUpdate=G,P.directionalLightShadows.needsUpdate=G,P.pointLights.needsUpdate=G,P.pointLightShadows.needsUpdate=G,P.spotLights.needsUpdate=G,P.spotLightShadows.needsUpdate=G,P.rectAreaLights.needsUpdate=G,P.hemisphereLights.needsUpdate=G}function or(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(P,G,J){const te=De.get(P);te.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),De.get(P.texture).__webglTexture=G,De.get(P.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:J,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,G){const J=De.get(P);J.__webglFramebuffer=G,J.__useDefaultFramebuffer=G===void 0};const Ko=O.createFramebuffer();this.setRenderTarget=function(P,G=0,J=0){H=P,I=G,U=J;let te=!0,j=null,me=!1,we=!1;if(P){const Ue=De.get(P);if(Ue.__useDefaultFramebuffer!==void 0)Ce.bindFramebuffer(O.FRAMEBUFFER,null),te=!1;else if(Ue.__webglFramebuffer===void 0)Ze.setupRenderTarget(P);else if(Ue.__hasExternalTextures)Ze.rebindTextures(P,De.get(P.texture).__webglTexture,De.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Xe=P.depthTexture;if(Ue.__boundDepthTexture!==Xe){if(Xe!==null&&De.has(Xe)&&(P.width!==Xe.image.width||P.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(P)}}const Je=P.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(we=!0);const tt=De.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(tt[G])?j=tt[G][J]:j=tt[G],me=!0):P.samples>0&&Ze.useMultisampledRTT(P)===!1?j=De.get(P).__webglMultisampledFramebuffer:Array.isArray(tt)?j=tt[J]:j=tt,B.copy(P.viewport),X.copy(P.scissor),q=P.scissorTest}else B.copy(Oe).multiplyScalar(Q).floor(),X.copy(rt).multiplyScalar(Q).floor(),q=We;if(J!==0&&(j=Ko),Ce.bindFramebuffer(O.FRAMEBUFFER,j)&&te&&Ce.drawBuffers(P,j),Ce.viewport(B),Ce.scissor(X),Ce.setScissorTest(q),me){const Ue=De.get(P.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ue.__webglTexture,J)}else if(we){const Ue=G;for(let Je=0;Je<P.textures.length;Je++){const tt=De.get(P.textures[Je]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Je,tt.__webglTexture,J,Ue)}}else if(P!==null&&J!==0){const Ue=De.get(P.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ue.__webglTexture,J)}C=-1},this.readRenderTargetPixels=function(P,G,J,te,j,me,we,ze=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=De.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&we!==void 0&&(Ue=Ue[we]),Ue){Ce.bindFramebuffer(O.FRAMEBUFFER,Ue);try{const Je=P.textures[ze],tt=Je.format,Xe=Je.type;if(!Ve.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ve.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=P.width-te&&J>=0&&J<=P.height-j&&(P.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ze),O.readPixels(G,J,te,j,z.convert(tt),z.convert(Xe),me))}finally{const Je=H!==null?De.get(H).__webglFramebuffer:null;Ce.bindFramebuffer(O.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(P,G,J,te,j,me,we,ze=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=De.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&we!==void 0&&(Ue=Ue[we]),Ue)if(G>=0&&G<=P.width-te&&J>=0&&J<=P.height-j){Ce.bindFramebuffer(O.FRAMEBUFFER,Ue);const Je=P.textures[ze],tt=Je.format,Xe=Je.type;if(!Ve.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ve.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const lt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,lt),O.bufferData(O.PIXEL_PACK_BUFFER,me.byteLength,O.STREAM_READ),P.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ze),O.readPixels(G,J,te,j,z.convert(tt),z.convert(Xe),0);const It=H!==null?De.get(H).__webglFramebuffer:null;Ce.bindFramebuffer(O.FRAMEBUFFER,It);const Yt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Qy(O,Yt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,lt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,me),O.deleteBuffer(lt),O.deleteSync(Yt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,G=null,J=0){const te=Math.pow(2,-J),j=Math.floor(P.image.width*te),me=Math.floor(P.image.height*te),we=G!==null?G.x:0,ze=G!==null?G.y:0;Ze.setTexture2D(P,0),O.copyTexSubImage2D(O.TEXTURE_2D,J,0,0,we,ze,j,me),Ce.unbindTexture()};const zs=O.createFramebuffer(),Ja=O.createFramebuffer();this.copyTextureToTexture=function(P,G,J=null,te=null,j=0,me=null){me===null&&(j!==0?(Go("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=j,j=0):me=0);let we,ze,Ue,Je,tt,Xe,lt,It,Yt;const At=P.isCompressedTexture?P.mipmaps[me]:P.image;if(J!==null)we=J.max.x-J.min.x,ze=J.max.y-J.min.y,Ue=J.isBox3?J.max.z-J.min.z:1,Je=J.min.x,tt=J.min.y,Xe=J.isBox3?J.min.z:0;else{const Fn=Math.pow(2,-j);we=Math.floor(At.width*Fn),ze=Math.floor(At.height*Fn),P.isDataArrayTexture?Ue=At.depth:P.isData3DTexture?Ue=Math.floor(At.depth*Fn):Ue=1,Je=0,tt=0,Xe=0}te!==null?(lt=te.x,It=te.y,Yt=te.z):(lt=0,It=0,Yt=0);const dt=z.convert(G.format),je=z.convert(G.type);let Gt;G.isData3DTexture?(Ze.setTexture3D(G,0),Gt=O.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Ze.setTexture2DArray(G,0),Gt=O.TEXTURE_2D_ARRAY):(Ze.setTexture2D(G,0),Gt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,G.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,G.unpackAlignment);const vt=O.getParameter(O.UNPACK_ROW_LENGTH),bt=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Oi=O.getParameter(O.UNPACK_SKIP_PIXELS),Tn=O.getParameter(O.UNPACK_SKIP_ROWS),Cr=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,At.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,At.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Je),O.pixelStorei(O.UNPACK_SKIP_ROWS,tt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Xe);const jt=P.isDataArrayTexture||P.isData3DTexture,jn=G.isDataArrayTexture||G.isData3DTexture;if(P.isDepthTexture){const Fn=De.get(P),dn=De.get(G),xn=De.get(Fn.__renderTarget),hn=De.get(dn.__renderTarget);Ce.bindFramebuffer(O.READ_FRAMEBUFFER,xn.__webglFramebuffer),Ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,hn.__webglFramebuffer);for(let Ot=0;Ot<Ue;Ot++)jt&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,De.get(P).__webglTexture,j,Xe+Ot),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,De.get(G).__webglTexture,me,Yt+Ot)),O.blitFramebuffer(Je,tt,we,ze,lt,It,we,ze,O.DEPTH_BUFFER_BIT,O.NEAREST);Ce.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(j!==0||P.isRenderTargetTexture||De.has(P)){const Fn=De.get(P),dn=De.get(G);Ce.bindFramebuffer(O.READ_FRAMEBUFFER,zs),Ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ja);for(let xn=0;xn<Ue;xn++)jt?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Fn.__webglTexture,j,Xe+xn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Fn.__webglTexture,j),jn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,dn.__webglTexture,me,Yt+xn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,dn.__webglTexture,me),j!==0?O.blitFramebuffer(Je,tt,we,ze,lt,It,we,ze,O.COLOR_BUFFER_BIT,O.NEAREST):jn?O.copyTexSubImage3D(Gt,me,lt,It,Yt+xn,Je,tt,we,ze):O.copyTexSubImage2D(Gt,me,lt,It,Je,tt,we,ze);Ce.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else jn?P.isDataTexture||P.isData3DTexture?O.texSubImage3D(Gt,me,lt,It,Yt,we,ze,Ue,dt,je,At.data):G.isCompressedArrayTexture?O.compressedTexSubImage3D(Gt,me,lt,It,Yt,we,ze,Ue,dt,At.data):O.texSubImage3D(Gt,me,lt,It,Yt,we,ze,Ue,dt,je,At):P.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,me,lt,It,we,ze,dt,je,At.data):P.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,me,lt,It,At.width,At.height,dt,At.data):O.texSubImage2D(O.TEXTURE_2D,me,lt,It,we,ze,dt,je,At);O.pixelStorei(O.UNPACK_ROW_LENGTH,vt),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,bt),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Oi),O.pixelStorei(O.UNPACK_SKIP_ROWS,Tn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Cr),me===0&&G.generateMipmaps&&O.generateMipmap(Gt),Ce.unbindTexture()},this.initRenderTarget=function(P){De.get(P).__webglFramebuffer===void 0&&Ze.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Ze.setTextureCube(P,0):P.isData3DTexture?Ze.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Ze.setTexture2DArray(P,0):Ze.setTexture2D(P,0),Ce.unbindTexture()},this.resetState=function(){I=0,U=0,H=null,Ce.reset(),$.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return tr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Lt._getUnpackColorSpace()}}var fd={exports:{}},dd={},hd={exports:{}},pd={};var Fv;function Aw(){if(Fv)return pd;Fv=1;var s=u_();function e(_,x){return _===x&&(_!==0||1/_===1/x)||_!==_&&x!==x}var t=typeof Object.is=="function"?Object.is:e,r=s.useState,a=s.useEffect,l=s.useLayoutEffect,d=s.useDebugValue;function u(_,x){var S=x(),b=r({inst:{value:S,getSnapshot:x}}),E=b[0].inst,y=b[1];return l(function(){E.value=S,E.getSnapshot=x,p(E)&&y({inst:E})},[_,S,x]),a(function(){return p(E)&&y({inst:E}),_(function(){p(E)&&y({inst:E})})},[_]),d(S),S}function p(_){var x=_.getSnapshot;_=_.value;try{var S=x();return!t(_,S)}catch{return!0}}function m(_,x){return x()}var v=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?m:u;return pd.useSyncExternalStore=s.useSyncExternalStore!==void 0?s.useSyncExternalStore:v,pd}var Ov;function Rw(){return Ov||(Ov=1,hd.exports=Aw()),hd.exports}var zv;function Cw(){if(zv)return dd;zv=1;var s=u_(),e=Rw();function t(m,v){return m===v&&(m!==0||1/m===1/v)||m!==m&&v!==v}var r=typeof Object.is=="function"?Object.is:t,a=e.useSyncExternalStore,l=s.useRef,d=s.useEffect,u=s.useMemo,p=s.useDebugValue;return dd.useSyncExternalStoreWithSelector=function(m,v,_,x,S){var b=l(null);if(b.current===null){var E={hasValue:!1,value:null};b.current=E}else E=b.current;b=u(function(){function g(I){if(!R){if(R=!0,L=I,I=x(I),S!==void 0&&E.hasValue){var U=E.value;if(S(U,I))return A=U}return A=I}if(U=A,r(L,I))return U;var H=x(I);return S!==void 0&&S(U,H)?(L=I,U):(L=I,A=H)}var R=!1,L,A,N=_===void 0?null:_;return[function(){return g(v())},N===null?void 0:function(){return g(N())}]},[v,_,x,S]);var y=a(m,b[0],b[1]);return d(function(){E.hasValue=!0,E.value=y},[y]),p(y),y},dd}var Bv;function Pw(){return Bv||(Bv=1,fd.exports=Cw()),fd.exports}var Lw=Pw();const Iw=XS(Lw),kv=s=>{let e;const t=new Set,r=(m,v)=>{const _=typeof m=="function"?m(e):m;if(!Object.is(_,e)){const x=e;e=v??(typeof _!="object"||_===null)?_:Object.assign({},e,_),t.forEach(S=>S(e,x))}},a=()=>e,u={setState:r,getState:a,getInitialState:()=>p,subscribe:m=>(t.add(m),()=>t.delete(m))},p=e=s(r,a,u);return u},Dw=(s=>s?kv(s):kv),{useSyncExternalStoreWithSelector:Nw}=Iw,Uw=s=>s;function Fw(s,e=Uw,t){const r=Nw(s.subscribe,s.getState,s.getInitialState,e,t);return $t.useDebugValue(r),r}const Hv=(s,e)=>{const t=Dw(s),r=(a,l=e)=>Fw(t,a,l);return Object.assign(r,t),r},Ow=((s,e)=>s?Hv(s,e):Hv);(()=>{var s,e;return typeof window<"u"&&(((s=window.document)==null?void 0:s.createElement)||((e=window.navigator)==null?void 0:e.product)==="ReactNative")})()?$t.useLayoutEffect:$t.useEffect;function qc(s,e,t){if(!s)return;if(t(s)===!0)return s;let r=e?s.return:s.child;for(;r;){const a=qc(r,e,t);if(a)return a;r=e?null:r.sibling}}function W_(s){try{return Object.defineProperties(s,{_currentRenderer:{get(){return null},set(){}},_currentRenderer2:{get(){return null},set(){}}})}catch{return s}}const Oh=W_($t.createContext(null));class X_ extends $t.Component{render(){return $t.createElement(Oh.Provider,{value:this._reactInternals},this.props.children)}}function zh(){const s=$t.useContext(Oh);if(s===null)throw new Error("its-fine: useFiber must be called within a <FiberProvider />!");const e=$t.useId();return $t.useMemo(()=>{for(const t of[s,s?.alternate]){if(!t)continue;const r=qc(t,!1,a=>{let l=a.memoizedState;for(;l;){if(l.memoizedState===e)return!0;l=l.next}});if(r)return r}},[s,e])}const zw=Symbol.for("react.context"),Bw=s=>s!==null&&typeof s=="object"&&"$$typeof"in s&&s.$$typeof===zw;function kw(){const s=zh(),[e]=$t.useState(()=>new Map);e.clear();let t=s;for(;t;){const r=t.type;Bw(r)&&r!==Oh&&!e.has(r)&&e.set(r,$t.use(W_(r))),t=t.return}return e}function Hw(){const s=kw();return $t.useMemo(()=>Array.from(s.keys()).reduce((e,t)=>r=>$t.createElement(e,null,$t.createElement(t.Provider,{...r,value:s.get(t)})),e=>$t.createElement(X_,{...e})),[s])}function Vw(s){if(typeof requestAnimationFrame=="function"){const t=requestAnimationFrame(s);return()=>cancelAnimationFrame(t)}const e=setTimeout(s,16);return()=>clearTimeout(e)}function Gw(){if(!$t.Activity)throw new Error("its-fine: useActivityBridge requires React 19.2 or later!");const s=zh(),[e]=$t.useState(()=>{const t=[];let r=!1;qc(s,!0,p=>{var m,v;if(p.elementType===$t.Activity){const _=((m=p.child)==null?void 0:m.tag)===22?p.child.stateNode:null;if(typeof _?._visibility!="number")throw new Error("its-fine: unsupported React Activity internals!");t.push(_)}else p.tag===22&&((v=p.return)==null?void 0:v.elementType)!==$t.Activity&&(r=!0)});let a="hidden";const l=new Set;let d;const u={mounted:!1,connected:!1,subscribe(p){return l.add(p),()=>{l.delete(p)}},sync(p){u.mounted&&!u.connected&&r&&t.length>0?d||(d=Vw(()=>{d=void 0,u.sync(!0)})):(d?.(),d=void 0);let m=a;if(u.mounted?u.connected?m="visible":p&&(m=t.every(v=>(v._visibility&1)!==0)?"visible":"hidden"):m="hidden",a!==m){a=m;for(const v of l)v()}},Bridge({children:p}){return $t.createElement($t.Activity,{mode:$t.useSyncExternalStore(u.subscribe,()=>a,()=>"hidden")},p)}};return u});return $t.useInsertionEffect(()=>(e.mounted=!0,queueMicrotask(()=>e.sync(!1)),()=>{e.mounted=!1,queueMicrotask(()=>e.sync(!1))}),[e]),$t.useLayoutEffect(()=>(e.connected=!0,e.sync(!1),()=>{e.connected=!1,e.sync(!0)}),[e]),e.Bridge}const qa=((s,e)=>typeof window<"u"&&(((s=window.document)==null?void 0:s.createElement)||((e=window.navigator)==null?void 0:e.product)==="ReactNative"))()?qe.useLayoutEffect:qe.useEffect;function j_(s){const e=qe.useRef(s);return qa(()=>{e.current=s},[s]),e}function Ww({promise:s,onSettled:e}){return qe.use(s),qa(e,[e]),null}function Xw(){const[s,e]=qe.useState(null),t=qe.useCallback(()=>e(null),[]),r=qe.useCallback(l=>e(d=>d??Promise.resolve(l).then(()=>{},()=>{})),[]);return[s?Hn.jsx(qe.Suspense,{fallback:null,children:Hn.jsx(Ww,{promise:s,onSettled:t})}):null,r]}const jw=qe.Activity?Gw:()=>qe.Fragment;function qw(){const s=zh(),e=Hw(),t=jw();return qe.useMemo(()=>({children:r})=>{const l=!!qc(s,!0,d=>d.type===qe.StrictMode)?qe.StrictMode:qe.Fragment;return Hn.jsx(l,{children:Hn.jsx(t,{children:Hn.jsx(e,{children:r})})})},[s,e,t])}function Yw({set:s}){return qa(()=>(s(new Promise(()=>null)),()=>s(!1)),[s]),null}const $w=(s=>(s=class extends qe.Component{constructor(...t){super(...t),this.state={error:!1}}componentDidCatch(t){this.props.set(t)}render(){return this.state.error?null:this.props.children}},s.getDerivedStateFromError=()=>({error:!0}),s))();function Bh(s){let e=s.root;for(;e.getState().previousRoot;)e=e.getState().previousRoot;return e}const q_=s=>s&&s.isOrthographicCamera,Zw=s=>s&&s.hasOwnProperty("current"),Kw=s=>s!=null&&(typeof s=="string"||typeof s=="number"||s.isColor),Vv=()=>{};function kh(s){var e;const t=typeof window<"u"?(e=window.devicePixelRatio)!=null?e:2:1;return Array.isArray(s)?Math.min(Math.max(s[0],t),s[1]):s}function Qw(s){if(typeof window>"u"||typeof window.matchMedia!="function"||!window.devicePixelRatio)return()=>{};let e;const t=()=>{try{var l,d;e=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),typeof((l=e)==null?void 0:l.addEventListener)=="function"?e.addEventListener("change",a):(d=e)==null||d.addListener==null||d.addListener(a)}catch{e=void 0}},r=()=>{var l,d;typeof((l=e)==null?void 0:l.removeEventListener)=="function"?e.removeEventListener("change",a):(d=e)==null||d.removeListener==null||d.removeListener(a),e=void 0},a=()=>{r(),t(),s()};return t(),r}function Ia(s){var e;return(e=s.__r3f)==null?void 0:e.root.getState()}const fn={obj:s=>s===Object(s)&&!fn.arr(s)&&typeof s!="function",fun:s=>typeof s=="function",str:s=>typeof s=="string",num:s=>typeof s=="number",boo:s=>typeof s=="boolean",und:s=>s===void 0,nul:s=>s===null,arr:s=>Array.isArray(s),equ(s,e,{arrays:t="shallow",objects:r="reference",strict:a=!0}={}){if(typeof s!=typeof e||!!s!=!!e)return!1;if(fn.str(s)||fn.num(s)||fn.boo(s))return s===e;const l=fn.obj(s);if(l&&r==="reference")return s===e;const d=fn.arr(s);if(d&&t==="reference")return s===e;if((d||l)&&s===e)return!0;let u;for(u in s)if(!(u in e))return!1;if(l&&t==="shallow"&&r==="shallow"){for(u in a?e:s)if(!fn.equ(s[u],e[u],{strict:a,objects:"reference"}))return!1}else for(u in a?e:s)if(s[u]!==e[u])return!1;if(fn.und(u)){if(d&&s.length===0&&e.length===0||l&&Object.keys(s).length===0&&Object.keys(e).length===0)return!0;if(s!==e)return!1}return!0}};function Jw(s){s.type!=="Scene"&&(s.dispose==null||s.dispose());for(const e in s){const t=s[e];t?.type!=="Scene"&&(t==null||t.dispose==null||t.dispose())}}const Y_=["children","key","ref"];function Sh(s){const e={};for(const t in s)Y_.includes(t)||(e[t]=s[t]);return e}function Fc(s,e,t,r){const a=s;let l=a?.__r3f;return l||(l={root:e,type:t,parent:null,children:[],props:Sh(r),object:a,eventCount:0,handlers:{},previousVisible:void 0,isHidden:!1},a&&(a.__r3f=l)),l}function Xo(s,e){if(!e.includes("-"))return{root:s,key:e,target:s[e]};if(e in s)return{root:s,key:e,target:s[e]};let t=s;const r=e.split("-");for(const a of r){if(typeof t!="object"||t===null){if(t!==void 0){const l=r.slice(r.indexOf(a)).join("-");return{root:t,key:l,target:void 0}}return{root:s,key:e,target:void 0}}e=a,s=t,t=t[e]}return{root:s,key:e,target:t}}const Gv=/-\d+$/;function Oc(s,e){if(fn.str(e.props.attach)){if(Gv.test(e.props.attach)){const a=e.props.attach.replace(Gv,""),{root:l,key:d}=Xo(s.object,a);Array.isArray(l[d])||(l[d]=[])}const{root:t,key:r}=Xo(s.object,e.props.attach);e.previousAttach=t[r],t[r]=e.object}else fn.fun(e.props.attach)&&(e.previousAttach=e.props.attach(s.object,e.object))}function zc(s,e){if(fn.str(e.props.attach)){const{root:t,key:r}=Xo(s.object,e.props.attach),a=e.previousAttach;a===void 0?delete t[r]:t[r]=a}else e.previousAttach==null||e.previousAttach(s.object,e.object);delete e.previousAttach}const yh=[...Y_,"args","dispose","attach","object","onUpdate","dispose"],Wv=new Map;function eA(s){let e=Wv.get(s.constructor);try{e||(e=new s.constructor,Wv.set(s.constructor,e))}catch{}return e}function tA(s,e){const t={};for(const r in e)if(!yh.includes(r)&&!fn.equ(e[r],s.props[r])){t[r]=e[r];for(const a in e)a.startsWith(`${r}-`)&&(t[a]=e[a])}for(const r in s.props){if(yh.includes(r)||e.hasOwnProperty(r))continue;const{root:a,key:l}=Xo(s.object,r);if(a.constructor&&a.constructor.length===0){const d=eA(a);fn.und(d)||(t[r]=d[l])}else t[r]=0}return t}const nA=["map","emissiveMap","sheenColorMap","specularColorMap","envMap"],iA=/^on(Pointer|Click|DoubleClick|ContextMenu|Wheel)/;function Ls(s,e){var t;const r=s.__r3f,a=r&&Bh(r).getState(),l=r?.eventCount;for(const u in e){let p=e[u];if(yh.includes(u))continue;if(r&&iA.test(u)){typeof p=="function"?r.handlers[u]=p:delete r.handlers[u],r.eventCount=Object.keys(r.handlers).length;continue}if(p===void 0)continue;if(u==="visible"&&r!=null&&r.isHidden&&r.previousVisible!==void 0){r.previousVisible=p;continue}let{root:m,key:v,target:_}=Xo(s,u);if(_===void 0&&(typeof m!="object"||m===null))throw Error(`R3F: Cannot set "${u}". Ensure it is an object before setting "${v}".`);if(_ instanceof Wo&&p instanceof Wo)_.mask=p.mask;else if(_ instanceof Ct&&Kw(p))_.set(p);else if(_!==null&&typeof _=="object"&&typeof _.set=="function"&&typeof _.copy=="function"&&p!=null&&p.constructor&&_.constructor===p.constructor)_.copy(p);else if(_!==null&&typeof _=="object"&&typeof _.set=="function"&&Array.isArray(p))typeof _.fromArray=="function"?_.fromArray(p):_.set(...p);else if(_!==null&&typeof _=="object"&&typeof _.set=="function"&&typeof p=="number")typeof _.setScalar=="function"?_.setScalar(p):_.set(p);else if(m instanceof rr&&v==="uniforms"&&fn.obj(p)){fn.obj(m.uniforms)||(m.uniforms={});const x=m.uniforms,S=p;for(const b in S){const E=S[b],y=x[b];y?Object.assign(y,E):x[b]={...E}}}else{var d;m[v]=p,a&&!a.linear&&nA.includes(v)&&(d=m[v])!=null&&d.isTexture&&m[v].format===yi&&m[v].type===Ui&&(m[v].colorSpace=Jn)}}if(r!=null&&r.parent&&a!=null&&a.internal&&(t=r.object)!=null&&t.isObject3D&&l!==r.eventCount){const u=r.object,p=a.internal.interaction.indexOf(u);p>-1&&a.internal.interaction.splice(p,1),r.eventCount&&u.raycast!==null&&a.internal.interaction.push(u)}return r&&r.props.attach===void 0&&(r.object.isBufferGeometry?r.props.attach="geometry":r.object.isMaterial&&(r.props.attach="material")),r&&Zo(r),s}function Zo(s){var e;if(!s.parent)return;s.props.onUpdate==null||s.props.onUpdate(s.object);const t=(e=s.root)==null||e.getState==null?void 0:e.getState();t&&t.internal.frames===0&&t.invalidate()}function rA(s,e){s.manual||(q_(s)?(s.left=e.width/-2,s.right=e.width/2,s.top=e.height/2,s.bottom=e.height/-2):s.aspect=e.width/e.height,s.updateProjectionMatrix())}const Qn=s=>s?.isObject3D;function Io(s){return(s.eventObject||s.object).uuid+"/"+s.index+s.instanceId}function $_(s,e,t,r){const a=t.get(e);a&&(t.delete(e),t.size===0&&(s.delete(r),a.target.releasePointerCapture(r)))}function sA(s,e,t){const{internal:r}=s.getState();for(let a=0;a<r.interaction.length;a++)r.interaction[a]===e&&(r.interaction[a]=t);for(let a=0;a<r.initialHits.length;a++)r.initialHits[a]===e&&(r.initialHits[a]=t);r.hovered.forEach((a,l)=>{if(a.eventObject===e||a.object===e){r.hovered.delete(l);const d={...a,eventObject:a.eventObject===e?t:a.eventObject,object:a.object===e?t:a.object};r.hovered.set(Io(d),d)}}),r.capturedMap.forEach(a=>{for(const[l,d]of Array.from(a)){const{intersection:u}=d;l!==e&&u.object!==e&&u.eventObject!==e||(l===e&&a.delete(l),a.set(l===e?t:l,{...d,intersection:{...u,object:u.object===e?t:u.object,eventObject:u.eventObject===e?t:u.eventObject}}))}})}function aA(s,e){const{internal:t}=s.getState();t.interaction=t.interaction.filter(r=>r!==e),t.initialHits=t.initialHits.filter(r=>r!==e),t.hovered.forEach((r,a)=>{(r.eventObject===e||r.object===e)&&t.hovered.delete(a)}),t.capturedMap.forEach((r,a)=>{$_(t.capturedMap,e,r,a)})}function oA(s){function e(p){const{internal:m}=s.getState(),v=p.offsetX-m.initialClick[0],_=p.offsetY-m.initialClick[1];return Math.round(Math.sqrt(v*v+_*_))}function t(p){return p.filter(m=>["Move","Over","Enter","Out","Leave"].some(v=>{var _;return(_=m.__r3f)==null?void 0:_.handlers["onPointer"+v]}))}function r(p,m){const v=s.getState(),_=new Set,x=[],S=m?m(v.internal.interaction):v.internal.interaction;for(let g=0;g<S.length;g++){const R=Ia(S[g]);R&&(R.raycaster.camera=void 0)}v.previousRoot||v.events.compute==null||v.events.compute(p,v);function b(g){const R=Ia(g);if(!R||!R.events.enabled||R.raycaster.camera===null)return[];if(R.raycaster.camera===void 0){var L;R.events.compute==null||R.events.compute(p,R,(L=R.previousRoot)==null?void 0:L.getState()),R.raycaster.camera===void 0&&(R.raycaster.camera=null)}return R.raycaster.camera?R.raycaster.intersectObject(g,!0):[]}let E=S.flatMap(b).sort((g,R)=>{const L=Ia(g.object),A=Ia(R.object);return!L||!A?g.distance-R.distance:A.events.priority-L.events.priority||g.distance-R.distance}).filter(g=>{const R=Io(g);return _.has(R)?!1:(_.add(R),!0)});v.events.filter&&(E=v.events.filter(E,v));for(const g of E){let R=g.object;for(;R;){var y;(y=R.__r3f)!=null&&y.eventCount&&x.push({...g,eventObject:R}),R=R.parent}}if("pointerId"in p&&v.internal.capturedMap.has(p.pointerId))for(let g of v.internal.capturedMap.get(p.pointerId).values())_.has(Io(g.intersection))||x.push(g.intersection);return x}function a(p,m,v,_){if(p.length){const x={stopped:!1};for(const S of p){let b=Ia(S.object);if(b||S.object.traverseAncestors(E=>{const y=Ia(E);if(y)return b=y,!1}),b){const{raycaster:E,pointer:y,camera:g,internal:R}=b,L=new V(y.x,y.y,0).unproject(g),A=C=>{var T,B;return(T=(B=R.capturedMap.get(C))==null?void 0:B.has(S.eventObject))!=null?T:!1},N=C=>{const T={intersection:S,target:m.target};R.capturedMap.has(C)?R.capturedMap.get(C).set(S.eventObject,T):R.capturedMap.set(C,new Map([[S.eventObject,T]])),m.target.setPointerCapture(C)},I=C=>{const T=R.capturedMap.get(C);T&&$_(R.capturedMap,S.eventObject,T,C)};let U={};for(let C in m){let T=m[C];typeof T!="function"&&(U[C]=T)}let H={...S,...U,pointer:y,intersections:p,stopped:x.stopped,delta:v,unprojectedPoint:L,ray:E.ray,camera:g,stopPropagation(){const C="pointerId"in m&&R.capturedMap.get(m.pointerId);if((!C||C.has(S.eventObject))&&(H.stopped=x.stopped=!0,R.hovered.size&&Array.from(R.hovered.values()).find(T=>T.eventObject===S.eventObject))){const T=p.slice(0,p.indexOf(S));l([...T,S])}},target:{hasPointerCapture:A,setPointerCapture:N,releasePointerCapture:I},currentTarget:{hasPointerCapture:A,setPointerCapture:N,releasePointerCapture:I},nativeEvent:m};if(_(H),x.stopped===!0)break}}}return p}function l(p){const{internal:m}=s.getState();for(const v of m.hovered.values())if(!p.length||!p.find(_=>_.object===v.object&&_.index===v.index&&_.instanceId===v.instanceId)){const x=v.eventObject.__r3f;if(m.hovered.delete(Io(v)),x!=null&&x.eventCount){const S=x.handlers,b={...v,intersections:p};S.onPointerOut==null||S.onPointerOut(b),S.onPointerLeave==null||S.onPointerLeave(b)}}}function d(p,m){for(let v=0;v<m.length;v++){const _=m[v].__r3f;_==null||_.handlers.onPointerMissed==null||_.handlers.onPointerMissed(p)}}function u(p){switch(p){case"onPointerLeave":case"onPointerCancel":return()=>l([]);case"onLostPointerCapture":return m=>{const{internal:v}=s.getState();"pointerId"in m&&v.capturedMap.has(m.pointerId)&&requestAnimationFrame(()=>{v.capturedMap.has(m.pointerId)&&(v.capturedMap.delete(m.pointerId),l([]))})}}return function(v){const{onPointerMissed:_,internal:x}=s.getState();x.lastEvent.current=v;const S=p==="onPointerMove",b=p==="onClick"||p==="onContextMenu"||p==="onDoubleClick",y=r(v,S?t:void 0),g=b?e(v):0;p==="onPointerDown"&&(x.initialClick=[v.offsetX,v.offsetY],x.initialHits=y.map(L=>L.eventObject)),b&&!y.length&&g<=2&&(d(v,x.interaction),_&&_(v)),S&&l(y);function R(L){const A=L.eventObject,N=A.__r3f;if(!(N!=null&&N.eventCount))return;const I=N.handlers;if(S){if(I.onPointerOver||I.onPointerEnter||I.onPointerOut||I.onPointerLeave){const U=Io(L),H=x.hovered.get(U);H?H.stopped&&L.stopPropagation():(x.hovered.set(U,L),I.onPointerOver==null||I.onPointerOver(L),I.onPointerEnter==null||I.onPointerEnter(L))}I.onPointerMove==null||I.onPointerMove(L)}else{const U=I[p];U?(!b||x.initialHits.includes(A))&&(d(v,x.interaction.filter(H=>!x.initialHits.includes(H))),U(L)):b&&x.initialHits.includes(A)&&d(v,x.interaction.filter(H=>!x.initialHits.includes(H)))}}a(y,v,g,R)}}return{handlePointer:u}}const Hh=s=>typeof s?.then=="function",lA=s=>Object.assign(Promise.resolve(s),{status:"fulfilled",value:s}),cA=s=>{const e=Promise.reject(s);return e.catch(()=>{}),Object.assign(e,{status:"rejected",reason:s})},uA=()=>{let s,e;const t=new Promise((r,a)=>{s=l=>{Object.assign(t,{status:"fulfilled",value:l}),r(l)},e=l=>{Object.assign(t,{status:"rejected",reason:l}),a(l)}});return t.status="pending",t.catch(()=>{}),{promise:t,resolve:s,reject:e}},Vh=s=>!!(s!=null&&s.render);function fA(s,e){const t={canvas:s,powerPreference:"high-performance",antialias:!0,alpha:!0};return typeof e=="function"?e(t):Vh(e)?e:new ww({...t,...e})}function dA(s){if((s.hasInitialized==null?void 0:s.hasInitialized())===!1)return;const e=Fo(()=>{var t;return s.dispose?s.dispose():(t=s.renderLists)==null||t.dispose==null?void 0:t.dispose()});if(Hh(e))return Promise.resolve(e).catch(t=>console.warn("[R3F] Error disposing renderer",t)).then(()=>Fo(()=>s.forceContextLoss==null?void 0:s.forceContextLoss()));Fo(()=>s.forceContextLoss==null?void 0:s.forceContextLoss())}function hA(s,e){if(s){if(e)return dA(s);Fo(()=>{var t;return(t=s.renderLists)==null||t.dispose==null?void 0:t.dispose()}),Fo(()=>s.forceContextLoss==null?void 0:s.forceContextLoss())}}function Fo(s){try{return s()}catch(e){console.warn("[R3F] Error while unmounting root; teardown may be incomplete:",e)}}const Z_=qe.createContext(null),pA=(s,e)=>{const t=Ow((u,p)=>{const m=new V,v=new V,_=new V;function x(g=p().camera,R=v,L=p().size){const{width:A,height:N,top:I,left:U}=L,H=A/N;R.isVector3?_.copy(R):_.set(...R);const C=g.getWorldPosition(m).distanceTo(_);if(q_(g))return{width:A/g.zoom,height:N/g.zoom,top:I,left:U,factor:1,distance:C,aspect:H};{const T=g.fov*Math.PI/180,B=2*Math.tan(T/2)*C,X=B*(A/N);return{width:X,height:B,top:I,left:U,factor:A/X,distance:C,aspect:H}}}let S;const b=g=>u(R=>({performance:{...R.performance,current:g}})),E=new at;return{set:u,get:p,gl:null,camera:null,raycaster:null,events:{priority:1,enabled:!0,connected:!1},scene:null,xr:null,invalidate:(g=1)=>s(p(),g),advance:(g,R)=>e(g,R,p()),legacy:!1,linear:!1,flat:!1,controls:null,clock:new Bb,pointer:E,mouse:E,frameloop:"always",onPointerMissed:void 0,performance:{current:1,min:.5,max:1,debounce:200,regress:()=>{const g=p();S&&clearTimeout(S),g.performance.current!==g.performance.min&&b(g.performance.min),S=setTimeout(()=>b(p().performance.max),g.performance.debounce)}},size:{width:0,height:0,top:0,left:0},viewport:{initialDpr:0,dpr:0,width:0,height:0,top:0,left:0,aspect:0,distance:0,factor:0,getCurrentViewport:x},setEvents:g=>u(R=>({...R,events:{...R.events,...g}})),setSize:(g,R,L=0,A=0)=>{const N=p().camera,I={width:g,height:R,top:L,left:A};u(U=>({size:I,viewport:{...U.viewport,...x(N,v,I)}}))},setDpr:g=>u(R=>{const L=kh(g);return{viewport:{...R.viewport,dpr:L,initialDpr:R.viewport.initialDpr||L}}}),setFrameloop:(g="always")=>{const R=p().clock;R.stop(),R.elapsedTime=0,g!=="never"&&(R.start(),R.elapsedTime=0),u(()=>({frameloop:g}))},previousRoot:void 0,internal:{interaction:[],hovered:new Map,subscribers:[],initialClick:[0,0],initialHits:[],capturedMap:new Map,lastEvent:qe.createRef(),active:!1,frames:0,priority:0,subscribe:(g,R,L)=>{const A=p().internal;return A.priority=A.priority+(R>0?1:0),A.subscribers.push({ref:g,priority:R,store:L}),A.subscribers=A.subscribers.sort((N,I)=>N.priority-I.priority),()=>{const N=p().internal;N!=null&&N.subscribers&&(N.priority=N.priority-(R>0?1:0),N.subscribers=N.subscribers.filter(I=>I.ref!==g))}}}}}),r=t.getState();let a=r.size,l=r.viewport.dpr,d=r.camera;return t.subscribe(()=>{const{camera:u,size:p,viewport:m,gl:v,set:_}=t.getState();if(p.width!==a.width||p.height!==a.height||m.dpr!==l){a=p,l=m.dpr,rA(u,p),m.dpr>0&&v.setPixelRatio(m.dpr);const x=typeof HTMLCanvasElement<"u"&&v.domElement instanceof HTMLCanvasElement;v.setSize(p.width,p.height,x)}u!==d&&(d=u,_(x=>({viewport:{...x.viewport,...x.viewport.getCurrentViewport(u)}})))}),t.subscribe(u=>s(u)),t};function K_(){const s=qe.useContext(Z_);if(!s)throw new Error("R3F: Hooks can only be used within the Canvas component!");return s}function Mr(s=t=>t,e){return K_()(s,e)}function mA(s,e=0){const t=K_(),r=t.getState().internal.subscribe,a=j_(s);return qa(()=>r(a,e,t),[e,r,t]),null}const gA=1,Xv=8,Lc=32,jv=2,vA=268435456,_A={objects:"shallow"};function xA(s,e){if(!e&&typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement&&s.parentElement){const{width:t,height:r,top:a,left:l}=s.parentElement.getBoundingClientRect();return{width:t,height:r,top:a,left:l}}else if(!e&&typeof OffscreenCanvas<"u"&&s instanceof OffscreenCanvas)return{width:s.width,height:s.height,top:0,left:0};return{width:0,height:0,top:0,left:0,...e}}function SA({store:s,configuration:e},t,r){const{gl:a,scene:l,camera:d,shadows:u=!1,linear:p=!1,flat:m=!1,legacy:v=!1,frameloop:_="always",dpr:x=[1,2],performance:S,onPointerMissed:b}=r,E=xA(t,r.size),y={...r,shadows:u,linear:p,flat:m,legacy:v,frameloop:_,size:E},g=s.getState(),R=g.gl,L=e.previous,A=T=>!L||!fn.equ(y[T],L[T],_A);e.previous=void 0;let N=g.raycaster;if(N||g.set({raycaster:N=new kb}),A("raycaster")){var I;const{params:T,...B}=(I=r.raycaster)!=null?I:{};Ls(N,{...B,params:{...N.params,...T}})}if(!g.camera||g.camera===e.camera&&A("camera")){e.camera=d;const T=d?.isCamera,B=T?d:r.orthographic?new za(0,0,0,0,.1,1e3):new Xn(75,0,.1,1e3);T||(B.position.z=5,d&&(Ls(B,d),B.manual||("aspect"in d||"left"in d||"right"in d||"bottom"in d||"top"in d)&&(B.manual=!0,B.updateProjectionMatrix())),!g.camera&&!(d!=null&&d.rotation)&&B.lookAt(0,0,0)),g.set({camera:B}),N.camera=B}if(!g.scene){let T;l!=null&&l.isScene?(T=l,Fc(T,s,"",{})):(T=new bb,Fc(T,s,"",{}),l&&Ls(T,l)),g.set({scene:T})}if(r.events&&!g.events.handlers&&g.set({events:r.events(s)}),A("size")&&g.setSize(E.width,E.height,E.top,E.left),g.viewport.dpr!==kh(x)&&g.setDpr(x),A("frameloop")&&g.setFrameloop(_),A("onPointerMissed")&&g.set({onPointerMissed:b}),S&&A("performance")&&g.set(T=>({performance:{...T.performance,...S}})),!g.xr){var U;const T=(q,ne)=>{const ie=s.getState();ie.frameloop!=="never"&&i0(q,!0,ie,ne)},B=()=>{const q=s.getState();q.gl.xr.enabled=q.gl.xr.isPresenting,q.gl.xr.setAnimationLoop(q.gl.xr.isPresenting?T:null),q.gl.xr.isPresenting||Xh(q)},X={connect(){const q=s.getState().gl;q.xr.addEventListener("sessionstart",B),q.xr.addEventListener("sessionend",B)},disconnect(){const q=s.getState().gl;q.xr.removeEventListener("sessionstart",B),q.xr.removeEventListener("sessionend",B)}};typeof((U=R.xr)==null?void 0:U.addEventListener)=="function"&&X.connect(),g.set({xr:X})}if(R.shadowMap&&A("shadows")){const T=R.shadowMap.enabled,B=R.shadowMap.type;if(R.shadowMap.enabled=!!u,fn.boo(u))R.shadowMap.type=Tc;else if(fn.str(u)){var H;const X={basic:ZS,percentage:wh,soft:Tc,variance:Ki};R.shadowMap.type=(H=X[u])!=null?H:Tc}else fn.obj(u)&&Object.assign(R.shadowMap,u);(T!==R.shadowMap.enabled||B!==R.shadowMap.type)&&(R.shadowMap.needsUpdate=!0)}const C=a&&!fn.fun(a)&&!Vh(a)?a:void 0;A("legacy")&&(Lt.enabled=!v,g.set({legacy:v})),A("linear")&&(C?.outputColorSpace===void 0&&(R.outputColorSpace=p?Ns:Jn),g.set({linear:p})),A("flat")&&(C?.toneMapping===void 0&&(R.toneMapping=m?wr:d_),g.set({flat:m})),C&&A("gl")&&Ls(R,C),e.previous=y}function yA(s){const e=()=>{var a;return(a=s.store.getState().gl)==null?void 0:a.xr},t=()=>{var a,l,d,u;const p=s.store.getState();if((a=e())!=null&&a.isPresenting||(l=e())!=null&&l.getSession!=null&&l.getSession()){e().addEventListener("sessionend",t);return}(d=e())==null||d.removeEventListener==null||d.removeEventListener("sessionend",t);const m=s.configuration.previous;if(!m)return;const v=(u=m.dpr)!=null?u:[1,2];p.viewport.dpr!==kh(v)&&p.setDpr(v)},r=Qw(t);return()=>{var a;r(),(a=e())==null||a.removeEventListener==null||a.removeEventListener("sessionend",t)}}var bA={version:"9.8.2"};function MA(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var qv={exports:{}},Yv={exports:{}},$v;function EA(){return $v||($v=1,(function(s){s.exports=function(e){function t(n,i,o,c){return new N0(n,i,o,c)}function r(){}function a(n){var i="https://react.dev/errors/"+n;if(1<arguments.length){i+="?args[]="+encodeURIComponent(arguments[1]);for(var o=2;o<arguments.length;o++)i+="&args[]="+encodeURIComponent(arguments[o])}return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(n){for(var i=n,o=i;o&&!o.alternate;)i=o,(i.flags&4098)!==0&&(n=i.return),o=i.return;for(;i.return;)i=i.return;return i.tag===3?n:null}function d(n){if(l(n)!==n)throw Error(a(188))}function u(n){var i=n.alternate;if(!i){if(i=l(n),i===null)throw Error(a(188));return i!==n?null:n}for(var o=n,c=i;;){var f=o.return;if(f===null)break;var h=f.alternate;if(h===null){if(c=f.return,c!==null){o=c;continue}break}if(f.child===h.child){for(h=f.child;h;){if(h===o)return d(f),n;if(h===c)return d(f),i;h=h.sibling}throw Error(a(188))}if(o.return!==c.return)o=f,c=h;else{for(var M=!1,F=f.child;F;){if(F===o){M=!0,o=f,c=h;break}if(F===c){M=!0,c=f,o=h;break}F=F.sibling}if(!M){for(F=h.child;F;){if(F===o){M=!0,o=h,c=f;break}if(F===c){M=!0,c=h,o=f;break}F=F.sibling}if(!M)throw Error(a(189))}}if(o.alternate!==c)throw Error(a(190))}if(o.tag!==3)throw Error(a(188));return o.stateNode.current===o?n:i}function p(n){var i=n.tag;if(i===5||i===26||i===27||i===6)return n;for(n=n.child;n!==null;){if(i=p(n),i!==null)return i;n=n.sibling}return null}function m(n){var i=n.tag;if(i===5||i===26||i===27||i===6)return n;for(n=n.child;n!==null;){if(n.tag!==4&&(i=m(n),i!==null))return i;n=n.sibling}return null}function v(n){return n===null||typeof n!="object"?null:(n=Ym&&n[Ym]||n["@@iterator"],typeof n=="function"?n:null)}function _(n){if(n==null)return null;if(typeof n=="function")return n.$$typeof===H0?null:n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Ys:return"Fragment";case Zu:return"Profiler";case jm:return"StrictMode";case Qu:return"Suspense";case Ju:return"SuspenseList";case tf:return"Activity";case nf:return"ViewTransition"}if(typeof n=="object")switch(n.$$typeof){case qs:return"Portal";case fr:return n.displayName||"Context";case qm:return(n._context.displayName||"Context")+".Consumer";case Ku:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case ef:return i=n.displayName||null,i!==null?i:_(n.type)||"Memo";case Nr:i=n._payload,n=n._init;try{return _(n(i))}catch{}}return null}function x(n){return{current:n}}function S(n){0>Ks||(n.current=ff[Ks],ff[Ks]=null,Ks--)}function b(n,i){Ks++,ff[Ks]=n.current,n.current=i}function E(n){return n>>>=0,n===0?32:31-(AS(n)/RS|0)|0}function y(n){var i=n&42;if(i!==0)return i;switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return n&-n;case 262144:case 524288:case 1048576:case 2097152:return n&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return n&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return n}}function g(n,i,o){var c=n.pendingLanes;if(c===0)return 0;var f=0,h=n.suspendedLanes,M=n.pingedLanes;n=n.warmLanes;var F=c&134217727;return F!==0?(c=F&~h,c!==0?f=y(c):(M&=F,M!==0?f=y(M):o||(o=F&~n,o!==0&&(f=y(o))))):(F=c&~h,F!==0?f=y(F):M!==0?f=y(M):o||(o=c&~n,o!==0&&(f=y(o)))),f===0?0:i!==0&&i!==f&&(i&h)===0&&(h=f&-f,o=i&-i,h>=o||h===32&&(o&4194048)!==0)?i:f}function R(n,i){return(n.pendingLanes&~(n.suspendedLanes&~n.pingedLanes)&i)===0}function L(n,i){(i&8)!==0&&(i|=i&32);var o=n.entangledLanes;if(o!==0)for(n=n.entanglements,o&=i;0<o;){var c=31-si(o),f=1<<c;i|=n[c],o&=~f}return i}function A(n,i){switch(n){case 1:case 2:case 4:case 8:case 64:return i+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function N(){var n=Al;return Al<<=1,(Al&62914560)===0&&(Al=4194304),n}function I(n){for(var i=[],o=0;31>o;o++)i.push(n);return i}function U(n,i){n.pendingLanes|=i,i!==268435456&&(n.suspendedLanes=0,n.pingedLanes=0,n.warmLanes=0)}function H(n,i,o,c,f,h){var M=n.pendingLanes;n.pendingLanes=o,n.suspendedLanes=0,n.pingedLanes=0,n.warmLanes=0,n.expiredLanes&=o,n.entangledLanes&=o,n.errorRecoveryDisabledLanes&=o,n.shellSuspendCounter=0;var F=n.entanglements,K=n.expirationTimes,ue=n.hiddenUpdates;for(o=M&~o;0<o;){var ge=31-si(o),Me=1<<ge;F[ge]=0,K[ge]=-1;var Ne=ue[ge];if(Ne!==null)for(ue[ge]=null,ge=0;ge<Ne.length;ge++){var gt=Ne[ge];gt!==null&&(gt.lane&=-536870913)}o&=~Me}c!==0&&C(n,c,0),h!==0&&f===0&&n.tag!==0&&(n.suspendedLanes|=h&~(M&~i))}function C(n,i,o){n.pendingLanes|=i,n.suspendedLanes&=~i;var c=31-si(i);n.entangledLanes|=i,n.entanglements[c]=n.entanglements[c]|1073741824|o&261930}function T(n,i){var o=n.entangledLanes|=i;for(n=n.entanglements;o;){var c=31-si(o),f=1<<c;f&i|n[c]&i&&(n[c]|=i),o&=~f}}function B(n,i){var o=i&-i;return o=(o&42)!==0?1:X(o),(o&(n.suspendedLanes|i))!==0?0:o}function X(n){switch(n){case 2:n=1;break;case 8:n=4;break;case 32:n=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:n=128;break;case 268435456:n=134217728;break;default:n=0}return n}function q(n){return n&=-n,2<n?8<n?(n&134217727)!==0?32:268435456:8:2}function ne(n){if(typeof DS=="function"&&NS(n),ai&&typeof ai.setStrictMode=="function")try{ai.setStrictMode(po,n)}catch{}}function ie(n,i){if(n.name!=null&&n.name!=="auto")return n.name;if(i.autoName!==null)return i.autoName;n=Ai.identifierPrefix;var o=US++;return n="_"+n+"t_"+o.toString(32)+"_",i.autoName=n}function re(n){var i;if(n==null||typeof n=="string")return n;var o=null,c=ha;if(c!==null)for(var f=0;f<c.length;f++){var h=n[c[f]];if(h!=null){if(h==="none")return"none";o=o==null?h:o+(" "+h)}}return(i=o)!=null?i:n.default}function he(n,i){return n=re(n),i=re(i),i==null?n==="auto"?null:n:i==="auto"?null:i}function Q(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}function ve(n){if(pf===void 0)try{throw Error()}catch(o){var i=o.stack.trim().match(/\n( *(at )?)/);pf=i&&i[1]||"",Mg=-1<o.stack.indexOf(`
    at`)?" (<anonymous>)":-1<o.stack.indexOf("@")?"@unknown:0:0":""}return`
`+pf+n+Mg}function Ee(n,i){if(!n||mf)return"";mf=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var c={DetermineComponentFrameRoot:function(){try{if(i){var Me=function(){throw Error()};if(Object.defineProperty(Me.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Me,[])}catch(Pt){var Ne=Pt}Reflect.construct(n,[],Me)}else{try{Me.call()}catch(Pt){Ne=Pt}Me=!1;try{var gt=Object.getOwnPropertyDescriptor(n.prototype,"props");Object.defineProperty(n.prototype,"props",{configurable:!0,set:function(){throw Error()}}),Me=!0,new n}finally{Me&&(gt!==void 0?Object.defineProperty(n.prototype,"props",gt):delete n.prototype.props)}}}else{try{throw Error()}catch(Pt){Ne=Pt}(Me=n())&&typeof Me.catch=="function"&&Me.catch(function(){})}}catch(Pt){if(Pt&&Ne&&typeof Pt.stack=="string")return[Pt.stack,Ne.stack]}return[null,null]}};c.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var f=Object.getOwnPropertyDescriptor(c.DetermineComponentFrameRoot,"name");f&&f.configurable&&Object.defineProperty(c.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var h=c.DetermineComponentFrameRoot(),M=h[0],F=h[1];if(M&&F){var K=M.split(`
`),ue=F.split(`
`);for(f=c=0;c<K.length&&!K[c].includes("DetermineComponentFrameRoot");)c++;for(;f<ue.length&&!ue[f].includes("DetermineComponentFrameRoot");)f++;if(c===K.length||f===ue.length)for(c=K.length-1,f=ue.length-1;1<=c&&0<=f&&K[c]!==ue[f];)f--;for(;1<=c&&0<=f;c--,f--)if(K[c]!==ue[f]){if(c!==1||f!==1)do if(c--,f--,0>f||K[c]!==ue[f]){var ge=`
`+K[c].replace(" at new "," at ");return n.displayName&&ge.includes("<anonymous>")&&(ge=ge.replace("<anonymous>",n.displayName)),ge}while(1<=c&&0<=f);break}}}finally{mf=!1,Error.prepareStackTrace=o}return(o=n?n.displayName||n.name:"")?ve(o):""}function Oe(n,i){switch(n.tag){case 26:case 27:case 5:return ve(n.type);case 16:return ve("Lazy");case 13:return n.child!==i&&i!==null?ve("Suspense Fallback"):ve("Suspense");case 19:return ve("SuspenseList");case 0:case 15:return Ee(n.type,!1);case 11:return Ee(n.type.render,!1);case 1:return Ee(n.type,!0);case 31:return ve("Activity");case 30:return ve("ViewTransition");default:return""}}function rt(n){try{var i="",o=null;do i+=Oe(n,o),o=n,n=n.return;while(n);return i}catch(c){return`
Error generating stack: `+c.message+`
`+c.stack}}function We(n,i){if(typeof n=="object"&&n!==null){var o=Eg.get(n);return o!==void 0?o:(i={value:n,source:i,stack:rt(i)},Eg.set(n,i),i)}return{value:n,source:i,stack:rt(i)}}function $e(n,i){Js[ea++]=mo,Js[ea++]=Cl,Cl=n,mo=i}function Ke(n,i,o){gi[vi++]=Gi,gi[vi++]=Wi,gi[vi++]=Ur,Ur=n;var c=Gi;n=Wi;var f=32-si(c)-1;c&=~(1<<f),o+=1;var h=32-si(i)+f;if(30<h){var M=f-f%5;h=(c&(1<<M)-1).toString(32),c>>=M,f-=M,Gi=1<<32-si(i)+f|o<<f|c,Wi=h+n}else Gi=1<<h|o<<f|c,Wi=n}function ae(n){n.return!==null&&($e(n,1),Ke(n,1,0))}function de(n){for(;n===Cl;)Cl=Js[--ea],Js[ea]=null,mo=Js[--ea],Js[ea]=null;for(;n===Ur;)Ur=gi[--vi],gi[vi]=null,Wi=gi[--vi],gi[vi]=null,Gi=gi[--vi],gi[vi]=null}function Re(n,i){gi[vi++]=Gi,gi[vi++]=Wi,gi[vi++]=Ur,Gi=i.id,Wi=i.overflow,Ur=n}function Ge(n,i){b(Fr,i),b(go,n),b(Cn,null),n=W0(i),S(Cn),b(Cn,n)}function Ie(){S(Cn),S(go),S(Fr)}function ct(n){var i=n.memoizedState;i!==null&&(i=i.memoizedState,Hi?hr._currentValue=i:hr._currentValue2=i,b(Pl,n)),i=Cn.current;var o=X0(i,n.type);i!==o&&(b(go,n),b(Cn,o))}function Xt(n){go.current===n&&(S(Cn),S(go)),Pl.current===n&&(S(Pl),Hi?hr._currentValue=$s:hr._currentValue2=$s)}function O(n){var i=Error(a(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw De(We(i,n)),gf}function Tt(n,i){if(!Rn)throw Error(a(175));rS(n.stateNode,n.type,n.memoizedProps,i,n)||O(n,!0)}function Qe(n){for(yn=n.return;yn;)switch(yn.tag){case 5:case 31:case 13:_i=!1;return;case 27:case 3:_i=!0;return;default:yn=yn.return}}function Ve(n){if(!Rn||n!==yn)return!1;if(!mt)return Qe(n),mt=!0,!1;var i=n.tag;if(Jt?i!==3&&i!==27&&(i!==5||fg(n.type)&&!bl(n.type,n.memoizedProps))&&Kt&&O(n):i!==3&&(i!==5||fg(n.type)&&!bl(n.type,n.memoizedProps))&&Kt&&O(n),Qe(n),i===13){if(!Rn)throw Error(a(316));if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(a(317));Kt=cS(n)}else if(i===31){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(a(317));Kt=lS(n)}else Kt=Jt&&i===27?Yx(n.type,Kt):yn?ug(n.stateNode):null;return!0}function Ce(){Rn&&(Kt=yn=null,mt=!1)}function Et(){var n=Or;return n!==null&&(Kn===null?Kn=n:Kn.push.apply(Kn,n),Or=null),n}function De(n){Or===null?Or=[n]:Or.push(n)}function Ze(n,i,o){Hi?(b(Ll,i._currentValue),i._currentValue=o):(b(Ll,i._currentValue2),i._currentValue2=o)}function wt(n){var i=Ll.current;Hi?n._currentValue=i:n._currentValue2=i,S(Ll)}function Ut(n,i,o){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===o)break;n=n.return}}function D(n,i,o,c){var f=n.child;for(f!==null&&(f.return=n);f!==null;){var h=f.dependencies;if(h!==null){var M=f.child;h=h.firstContext;e:for(;h!==null;){var F=h;h=f;for(var K=0;K<i.length;K++)if(F.context===i[K]){h.lanes|=o,F=h.alternate,F!==null&&(F.lanes|=o),Ut(h.return,o,n),c||(M=null);break e}h=F.next}}else if(f.tag===18){if(M=f.return,M===null)throw Error(a(341));M.lanes|=o,h=M.alternate,h!==null&&(h.lanes|=o),Ut(M,o,n),M=null}else f.tag===13&&f.memoizedState!==null&&f.memoizedState.dehydrated===null?(f.lanes|=o,M=f.alternate,M!==null&&(M.lanes|=o),Ut(f.return,o,n),M=f.child,M=M!==null?M.sibling:null):M=f.child;if(M!==null)M.return=f;else for(M=f;M!==null;){if(M===n){M=null;break}if(f=M.sibling,f!==null){f.return=M.return,M=f;break}M=M.return}f=M}}function w(n,i,o,c){n=null;for(var f=i,h=!1;f!==null;){if(!h){if((f.flags&524288)!==0)h=!0;else if((f.flags&262144)!==0)break}if(f.tag===10){var M=f.alternate;if(M===null)throw Error(a(387));if(M=M.memoizedProps,M!==null){var F=f.type;oi(f.pendingProps.value,M.value)||(n!==null?n.push(F):n=[F])}}else if(f===Pl.current){if(M=f.alternate,M===null)throw Error(a(387));M.memoizedState.memoizedState!==f.memoizedState.memoizedState&&(n!==null?n.push(hr):n=[hr])}f=f.return}return n!==null&&D(i,n,o,c),i.flags|=262144,n!==null}function Y(n){for(n=n.firstContext;n!==null;){var i=n.context;if(!oi(Hi?i._currentValue:i._currentValue2,n.memoizedValue))return!0;n=n.next}return!1}function oe(n){cs=n,pr=null,n=n.dependencies,n!==null&&(n.firstContext=null)}function le(n){return He(cs,n)}function se(n,i){return cs===null&&oe(n),He(n,i)}function He(n,i){var o=Hi?i._currentValue:i._currentValue2;if(i={context:i,memoizedValue:o,next:null},pr===null){if(n===null)throw Error(a(308));pr=i,n.dependencies={lanes:0,firstContext:i},n.flags|=524288}else pr=pr.next=i;return o}function be(){return{controller:new OS,data:new Map,refCount:0}}function Fe(n){n.refCount--,n.refCount===0&&zS(BS,function(){n.controller.abort()})}function ke(n,i){if((n.pendingLanes&4194048)!==0){var o=n.transitionTypes;for(o===null&&(o=n.transitionTypes=[]),n=0;n<i.length;n++){var c=i[n];o.indexOf(c)===-1&&o.push(c)}}}function _e(n){var i=n.transitionTypes;return n.transitionTypes=null,i}function Te(){}function Be(n){n!==na&&n.next===null&&(na===null?ta=na=n:na=na.next=n),Il=!0,vf||(vf=!0,Pe())}function z(n,i){if(!_f&&Il){_f=!0;do for(var o=!1,c=ta;c!==null;){if(n!==0){var f=c.pendingLanes;if(f===0)var h=0;else{var M=c.suspendedLanes,F=c.pingedLanes;h=(1<<31-si(42|n)+1)-1,h&=f&~(M&~F),h=h&201326741?h&201326741|1:h?h|2:0}h!==0&&(o=!0,xe(c,h))}else h=Mt,h=g(c,c===Wt?h:0,c.cancelPendingCommit!==null||c.timeoutHandle!==ls),(h&3)===0||R(c,h)||(o=!0,xe(c,h));c=c.next}while(o);_f=!1}}function $(){Se()}function Se(){Il=vf=!1;var n=0;us!==0&&ex()&&(n=us);for(var i=Yn(),o=null,c=ta;c!==null;){var f=c.next,h=k(c,i);h===0?(c.next=null,o===null?ta=f:o.next=f,f===null&&(na=o)):(o=c,(n!==0||(h&3)!==0)&&(Il=!0)),c=f}tn!==0&&tn!==5||z(n),us!==0&&(us=0)}function k(n,i){for(var o=n.suspendedLanes,c=n.pingedLanes,f=n.expirationTimes,h=n.pendingLanes&-62914561;0<h;){var M=31-si(h),F=1<<M,K=f[M];K===-1?((F&o)===0||(F&c)!==0)&&(f[M]=A(F,i)):K<=i&&(n.expiredLanes|=F),h&=~F}if(i=Wt,o=Mt,o=g(n,n===i?o:0,n.cancelPendingCommit!==null||n.timeoutHandle!==ls),c=n.callbackNode,o===0||n===i&&(zt===2||zt===9)||n.cancelPendingCommit!==null)return c!==null&&c!==null&&df(c),n.callbackNode=null,n.callbackPriority=0;if((o&3)===0||R(n,o)){if(i=o&-o,i===n.callbackPriority)return i;switch(c!==null&&df(c),q(o)){case 2:case 8:o=LS;break;case 32:o=hf;break;case 268435456:o=IS;break;default:o=hf}return c=fe.bind(null,n),o=Rl(o,c),n.callbackPriority=i,n.callbackNode=o,i}return c!==null&&c!==null&&df(c),n.callbackPriority=2,n.callbackNode=null,2}function fe(n,i){if(tn!==0&&tn!==5)return n.callbackNode=null,n.callbackPriority=0,null;var o=n.callbackNode;if(co()&&n.callbackNode!==o)return null;var c=Mt;return c=g(n,n===Wt?c:0,n.cancelPendingCommit!==null||n.timeoutHandle!==ls),c===0?null:(Tm(n,c,i),k(n,Yn()),n.callbackNode!=null&&n.callbackNode===o?fe.bind(null,n):null)}function xe(n,i){if(co())return null;Tm(n,i,!0)}function Pe(){lx?cx(function(){(xt&6)!==0?Rl(yg,$):Se()}):Rl(yg,$)}function pe(){if(us===0){var n=fs;n===0&&(n=Tl,Tl<<=1,(Tl&261888)===0&&(Tl=256)),us=n}return us}function ce(n,i){if(_o===null){var o=_o=[];xf=0,fs=pe(),ia={status:"pending",value:void 0,then:function(c){o.push(c)}}}return xf++,i.then(Le,Le),i}function Le(){if(--xf===0&&(vo=null,_o!==null)){ia!==null&&(ia.status="fulfilled");var n=_o;_o=null,fs=0,ia=null;for(var i=0;i<n.length;i++)(0,n[i])()}}function Ye(n,i){var o=[],c={status:"pending",value:null,reason:null,then:function(f){o.push(f)}};return n.then(function(){c.status="fulfilled",c.value=i;for(var f=0;f<o.length;f++)(0,o[f])(i)},function(f){for(c.status="rejected",c.reason=f,f=0;f<o.length;f++)(0,o[f])(void 0)}),c}function yt(){var n=ds.current;return n!==null?n:Wt.pooledCache}function ft(n,i){i===null?b(ds,ds.current):b(ds,i.pool)}function _n(){var n=yt();return n===null?null:{parent:Hi?en._currentValue:en._currentValue2,pool:n}}function sn(n,i){if(oi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var o=Object.keys(n),c=Object.keys(i);if(o.length!==c.length)return!1;for(c=0;c<o.length;c++){var f=o[c];if(!FS.call(i,f)||!oi(n[f],i[f]))return!1}return!0}function Ya(n){return n=n.status,n==="fulfilled"||n==="rejected"}function Fi(n,i,o){switch(o=n[o],o===void 0?n.push(i):o!==i&&(i.then(Te,Te),i=o),i.status){case"fulfilled":return i.value;case"rejected":throw n=i.reason,Za(n),n===void 0&&!("reason"in i)?Error(a(600)):n;default:if(typeof i.status=="string")i.then(Te,Te);else{if(n=Wt,n!==null&&100<n.shellSuspendCounter)throw Error(a(482));n=i,n.status="pending",n.then(function(c){if(i.status==="pending"){var f=i;f.status="fulfilled",f.value=c}},function(c){if(i.status==="pending"){var f=i;f.status="rejected",f.reason=c}})}switch(i.status){case"fulfilled":return i.value;case"rejected":throw n=i.reason,Za(n),n}throw hs=i,ra}}function bi(n){try{var i=n._init;return i(n._payload)}catch(o){throw o!==null&&typeof o=="object"&&typeof o.then=="function"?(hs=o,ra):o}}function $a(){if(hs===null)throw Error(a(459));var n=hs;return hs=null,n}function Za(n){if(n===ra||n===Dl)throw Error(a(483))}function sr(n){var i=xo;return xo+=1,sa===null&&(sa=[]),Fi(sa,n,i)}function Mi(n,i){i=i.props.ref,n.ref=i!==void 0?i:null}function ar(n,i){throw i.$$typeof===O0?Error(a(525)):(n=Object.prototype.toString.call(i),Error(a(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n)))}function Ka(n){function i(Z,W){if(n){var ee=Z.deletions;ee===null?(Z.deletions=[W],Z.flags|=16):ee.push(W)}}function o(Z,W){if(!n)return null;for(;W!==null;)i(Z,W),W=W.sibling;return null}function c(Z){for(var W=new Map;Z!==null;)Z.key===null?W.set(Z.index,Z):W.set(Z.key,Z),Z=Z.sibling;return W}function f(Z,W){return Z=ur(Z,W),Z.index=0,Z.sibling=null,Z}function h(Z,W,ee){return Z.index=ee,n?(ee=Z.alternate,ee!==null?(ee=ee.index,ee<W?(Z.flags|=2,W):ee):(Z.flags|=134217730,W)):(Z.flags|=1048576,W)}function M(Z){return n&&Z.alternate===null&&(Z.flags|=134217730),Z}function F(Z,W,ee,ye){return W===null||W.tag!==6?(W=ju(ee,Z.mode,ye),W.return=Z,W):(W=f(W,ee),W.return=Z,W)}function K(Z,W,ee,ye){var it=ee.type;return it===Ys?(Z=ge(Z,W,ee.props.children,ye,ee.key),Mi(Z,ee),Z):W!==null&&(W.elementType===it||typeof it=="object"&&it!==null&&it.$$typeof===Nr&&bi(it)===W.type)?(W=f(W,ee.props),Mi(W,ee),W.return=Z,W):(W=xl(ee.type,ee.key,ee.props,null,Z.mode,ye),Mi(W,ee),W.return=Z,W)}function ue(Z,W,ee,ye){return W===null||W.tag!==4||W.stateNode.containerInfo!==ee.containerInfo||W.stateNode.implementation!==ee.implementation?(W=qu(ee,Z.mode,ye),W.return=Z,W):(W=f(W,ee.children||[]),W.return=Z,W)}function ge(Z,W,ee,ye,it){return W===null||W.tag!==7?(W=os(ee,Z.mode,ye,it),W.return=Z,W):(W=f(W,ee),W.return=Z,W)}function Me(Z,W,ee){if(typeof W=="string"&&W!==""||typeof W=="number"||typeof W=="bigint")return W=ju(""+W,Z.mode,ee),W.return=Z,W;if(typeof W=="object"&&W!==null){switch(W.$$typeof){case Sl:return ee=xl(W.type,W.key,W.props,null,Z.mode,ee),Mi(ee,W),ee.return=Z,ee;case qs:return W=qu(W,Z.mode,ee),W.return=Z,W;case Nr:return W=bi(W),Me(Z,W,ee)}if(yl(W)||v(W))return W=os(W,Z.mode,ee,null),W.return=Z,W;if(typeof W.then=="function")return Me(Z,sr(W),ee);if(W.$$typeof===fr)return Me(Z,se(Z,W),ee);ar(Z,W)}return null}function Ne(Z,W,ee,ye){var it=W!==null?W.key:null;if(typeof ee=="string"&&ee!==""||typeof ee=="number"||typeof ee=="bigint")return it!==null?null:F(Z,W,""+ee,ye);if(typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case Sl:return ee.key===it?K(Z,W,ee,ye):null;case qs:return ee.key===it?ue(Z,W,ee,ye):null;case Nr:return ee=bi(ee),Ne(Z,W,ee,ye)}if(yl(ee)||v(ee))return it!==null?null:ge(Z,W,ee,ye,null);if(typeof ee.then=="function")return Ne(Z,W,sr(ee),ye);if(ee.$$typeof===fr)return Ne(Z,W,se(Z,ee),ye);ar(Z,ee)}return null}function gt(Z,W,ee,ye,it){if(typeof ye=="string"&&ye!==""||typeof ye=="number"||typeof ye=="bigint")return Z=Z.get(ee)||null,F(W,Z,""+ye,it);if(typeof ye=="object"&&ye!==null){switch(ye.$$typeof){case Sl:return Z=Z.get(ye.key===null?ee:ye.key)||null,K(W,Z,ye,it);case qs:return Z=Z.get(ye.key===null?ee:ye.key)||null,ue(W,Z,ye,it);case Nr:return ye=bi(ye),gt(Z,W,ee,ye,it)}if(yl(ye)||v(ye))return Z=Z.get(ee)||null,ge(W,Z,ye,it,null);if(typeof ye.then=="function")return gt(Z,W,ee,sr(ye),it);if(ye.$$typeof===fr)return gt(Z,W,ee,se(W,ye),it);ar(W,ye)}return null}function Pt(Z,W,ee,ye){for(var it=null,nn=null,st=W,Nt=W=0,cn=null;st!==null&&Nt<ee.length;Nt++){st.index>Nt?(cn=st,st=null):cn=st.sibling;var Rt=Ne(Z,st,ee[Nt],ye);if(Rt===null){st===null&&(st=cn);break}n&&st&&Rt.alternate===null&&i(Z,st),W=h(Rt,W,Nt),nn===null?it=Rt:nn.sibling=Rt,nn=Rt,st=cn}if(Nt===ee.length)return o(Z,st),mt&&$e(Z,Nt),it;if(st===null){for(;Nt<ee.length;Nt++)st=Me(Z,ee[Nt],ye),st!==null&&(W=h(st,W,Nt),nn===null?it=st:nn.sibling=st,nn=st);return mt&&$e(Z,Nt),it}for(st=c(st);Nt<ee.length;Nt++)cn=gt(st,Z,Nt,ee[Nt],ye),cn!==null&&(n&&(Rt=cn.alternate,Rt!==null&&st.delete(Rt.key===null?Nt:Rt.key)),W=h(cn,W,Nt),nn===null?it=cn:nn.sibling=cn,nn=cn);return n&&st.forEach(function(Wr){return i(Z,Wr)}),mt&&$e(Z,Nt),it}function Gr(Z,W,ee,ye){if(ee==null)throw Error(a(151));for(var it=null,nn=null,st=W,Nt=W=0,cn=null,Rt=ee.next();st!==null&&!Rt.done;Nt++,Rt=ee.next()){st.index>Nt?(cn=st,st=null):cn=st.sibling;var Wr=Ne(Z,st,Rt.value,ye);if(Wr===null){st===null&&(st=cn);break}n&&st&&Wr.alternate===null&&i(Z,st),W=h(Wr,W,Nt),nn===null?it=Wr:nn.sibling=Wr,nn=Wr,st=cn}if(Rt.done)return o(Z,st),mt&&$e(Z,Nt),it;if(st===null){for(;!Rt.done;Nt++,Rt=ee.next())Rt=Me(Z,Rt.value,ye),Rt!==null&&(W=h(Rt,W,Nt),nn===null?it=Rt:nn.sibling=Rt,nn=Rt);return mt&&$e(Z,Nt),it}for(st=c(st);!Rt.done;Nt++,Rt=ee.next())Rt=gt(st,Z,Nt,Rt.value,ye),Rt!==null&&(n&&(cn=Rt.alternate,cn!==null&&st.delete(cn.key===null?Nt:cn.key)),W=h(Rt,W,Nt),nn===null?it=Rt:nn.sibling=Rt,nn=Rt);return n&&st.forEach(function(WS){return i(Z,WS)}),mt&&$e(Z,Nt),it}function xs(Z,W,ee,ye){if(typeof ee=="object"&&ee!==null&&ee.type===Ys&&ee.key===null&&ee.props.ref===void 0&&(ee=ee.props.children),typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case Sl:e:{for(var it=ee.key;W!==null;){if(W.key===it){if(it=ee.type,it===Ys){if(W.tag===7){o(Z,W.sibling),ye=f(W,ee.props.children),Mi(ye,ee),ye.return=Z,Z=ye;break e}}else if(W.elementType===it||typeof it=="object"&&it!==null&&it.$$typeof===Nr&&bi(it)===W.type){o(Z,W.sibling),ye=f(W,ee.props),Mi(ye,ee),ye.return=Z,Z=ye;break e}o(Z,W);break}else i(Z,W);W=W.sibling}ee.type===Ys?(ye=os(ee.props.children,Z.mode,ye,ee.key),Mi(ye,ee),ye.return=Z,Z=ye):(ye=xl(ee.type,ee.key,ee.props,null,Z.mode,ye),Mi(ye,ee),ye.return=Z,Z=ye)}return M(Z);case qs:e:{for(it=ee.key;W!==null;){if(W.key===it)if(W.tag===4&&W.stateNode.containerInfo===ee.containerInfo&&W.stateNode.implementation===ee.implementation){o(Z,W.sibling),ye=f(W,ee.children||[]),ye.return=Z,Z=ye;break e}else{o(Z,W);break}else i(Z,W);W=W.sibling}ye=qu(ee,Z.mode,ye),ye.return=Z,Z=ye}return M(Z);case Nr:return ee=bi(ee),xs(Z,W,ee,ye)}if(yl(ee))return Pt(Z,W,ee,ye);if(v(ee)){if(it=v(ee),typeof it!="function")throw Error(a(150));return ee=it.call(ee),Gr(Z,W,ee,ye)}if(typeof ee.then=="function")return xs(Z,W,sr(ee),ye);if(ee.$$typeof===fr)return xs(Z,W,se(Z,ee),ye);ar(Z,ee)}return typeof ee=="string"&&ee!==""||typeof ee=="number"||typeof ee=="bigint"?(ee=""+ee,W!==null&&W.tag===6?(o(Z,W.sibling),ye=f(W,ee),ye.return=Z,Z=ye):(o(Z,W),ye=ju(ee,Z.mode,ye),ye.return=Z,Z=ye),M(Z)):o(Z,W)}return function(Z,W,ee,ye){try{xo=0;var it=xs(Z,W,ee,ye);return sa=null,it}catch(st){if(st===ra||st===Dl)throw st;var nn=t(29,st,null,Z.mode);return nn.lanes=ye,nn.return=Z,nn}}}function ss(){for(var n=aa,i=yf=aa=0;i<n;){var o=xi[i];xi[i++]=null;var c=xi[i];xi[i++]=null;var f=xi[i];xi[i++]=null;var h=xi[i];if(xi[i++]=null,c!==null&&f!==null){var M=c.pending;M===null?f.next=f:(f.next=M.next,M.next=f),c.pending=f}h!==0&&Ko(o,f,h)}}function Os(n,i,o,c){xi[aa++]=n,xi[aa++]=i,xi[aa++]=o,xi[aa++]=c,yf|=c,n.lanes|=c,n=n.alternate,n!==null&&(n.lanes|=c)}function Qa(n,i,o,c){return Os(n,i,o,c),zs(n)}function or(n,i){return Os(n,null,null,i),zs(n)}function Ko(n,i,o){n.lanes|=o;var c=n.alternate;c!==null&&(c.lanes|=o);for(var f=!1,h=n.return;h!==null;)h.childLanes|=o,c=h.alternate,c!==null&&(c.childLanes|=o),h.tag===22&&(n=h.stateNode,n===null||n._visibility&1||(f=!0)),n=h,h=h.return;return n.tag===3?(h=n.stateNode,f&&i!==null&&(f=31-si(o),n=h.hiddenUpdates,c=n[f],c===null?n[f]=[i]:c.push(i),i.lane=o|536870912),h):null}function zs(n){if(50<To)throw To=0,Yl=null,Error(a(185));for(var i=n.return;i!==null;)n=i,i=n.return;return n.tag===3?n.stateNode:null}function Ja(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function P(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,callbacks:null})}function G(n){return{lane:n,tag:0,payload:null,callback:null,next:null}}function J(n,i,o){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(xt&2)!==0){var f=c.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),c.pending=i,i=zs(n),Ko(n,null,o),i}return Os(n,c,i,o),zs(n)}function te(n,i,o){if(i=i.updateQueue,i!==null&&(i=i.shared,(o&4194048)!==0)){var c=i.lanes;c&=n.pendingLanes,o|=c,i.lanes=o,T(n,o)}}function j(n,i){var o=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,o===c)){var f=null,h=null;if(o=o.firstBaseUpdate,o!==null){do{var M={lane:o.lane,tag:o.tag,payload:o.payload,callback:null,next:null};h===null?f=h=M:h=h.next=M,o=o.next}while(o!==null);h===null?f=h=i:h=h.next=i}else f=h=i;o={baseState:c.baseState,firstBaseUpdate:f,lastBaseUpdate:h,shared:c.shared,callbacks:c.callbacks},n.updateQueue=o;return}n=o.lastBaseUpdate,n===null?o.firstBaseUpdate=i:n.next=i,o.lastBaseUpdate=i}function me(){if(bf){var n=ia;if(n!==null)throw n}}function we(n,i,o,c){bf=!1;var f=n.updateQueue;zr=!1;var h=f.firstBaseUpdate,M=f.lastBaseUpdate,F=f.shared.pending;if(F!==null){f.shared.pending=null;var K=F,ue=K.next;K.next=null,M===null?h=ue:M.next=ue,M=K;var ge=n.alternate;ge!==null&&(ge=ge.updateQueue,F=ge.lastBaseUpdate,F!==M&&(F===null?ge.firstBaseUpdate=ue:F.next=ue,ge.lastBaseUpdate=K))}if(h!==null){var Me=f.baseState;M=0,ge=ue=K=null,F=h;do{var Ne=F.lane&-536870913,gt=Ne!==F.lane;if(gt?(Mt&Ne)===Ne:(c&Ne)===Ne){Ne!==0&&Ne===fs&&(bf=!0),ge!==null&&(ge=ge.next={lane:0,tag:F.tag,payload:F.payload,callback:null,next:null});e:{var Pt=n,Gr=F;Ne=i;var xs=o;switch(Gr.tag){case 1:if(Pt=Gr.payload,typeof Pt=="function"){Me=Pt.call(xs,Me,Ne);break e}Me=Pt;break e;case 3:Pt.flags=Pt.flags&-65537|128;case 0:if(Pt=Gr.payload,Ne=typeof Pt=="function"?Pt.call(xs,Me,Ne):Pt,Ne==null)break e;Me=$u({},Me,Ne);break e;case 2:zr=!0}}Ne=F.callback,Ne!==null&&(n.flags|=64,gt&&(n.flags|=8192),gt=f.callbacks,gt===null?f.callbacks=[Ne]:gt.push(Ne))}else gt={lane:Ne,tag:F.tag,payload:F.payload,callback:F.callback,next:null},ge===null?(ue=ge=gt,K=Me):ge=ge.next=gt,M|=Ne;if(F=F.next,F===null){if(F=f.shared.pending,F===null)break;gt=F,F=gt.next,gt.next=null,f.lastBaseUpdate=gt,f.shared.pending=null}}while(!0);ge===null&&(K=Me),f.baseState=K,f.firstBaseUpdate=ue,f.lastBaseUpdate=ge,h===null&&(f.shared.lanes=0),Hr|=M,n.lanes=M,n.memoizedState=Me}}function ze(n,i){if(typeof n!="function")throw Error(a(191,n));n.call(i)}function Ue(n,i){var o=n.callbacks;if(o!==null)for(n.callbacks=null,n=0;n<o.length;n++)ze(o[n],i)}function Je(n,i){n=gr,b(Ul,n),b(Br,i),gr=n|i.baseLanes}function tt(){b(Ul,gr),b(Br,Br.current)}function Xe(){gr=Ul.current,S(Br),S(Ul)}function lt(n){var i=n.alternate;b(Ln,Ln.current&1),b(Pn,n),Vn===null&&(i===null||Br.current!==null||i.memoizedState!==null)&&(Vn=n)}function It(n){b(Ln,Ln.current),b(Pn,n),Vn===null&&(Vn=n)}function Yt(n){n.tag===22?(b(Ln,Ln.current),b(Pn,n),Vn===null&&(Vn=n)):At()}function At(){b(Ln,Ln.current),b(Pn,Pn.current)}function dt(n){S(Pn),Vn===n&&(Vn=null),S(Ln)}function je(n,i){b(Pn,Pn.current),b(Ln,i)}function Gt(n){S(Ln),S(Pn),Vn===n&&(Vn=null)}function vt(n){for(var i=n;i!==null;){if(i.tag===13){var o=i.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||of(o)||lf(o)))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!=="independent"){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}function bt(){throw Error(a(321))}function Oi(n,i){if(i===null)return!1;for(var o=0;o<i.length&&o<n.length;o++)if(!oi(n[o],i[o]))return!1;return!0}function Tn(n,i,o,c,f,h){return mr=h,ut=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,nt.H=n===null||n.memoizedState===null?Ag:Rg,ms=!1,h=o(c,f),ms=!1,oa&&(h=jt(i,o,c,f)),Cr(n),h}function Cr(n){nt.H=zl;var i=kt!==null&&kt.next!==null;if(mr=0,an=kt=ut=null,Fl=!1,So=0,la=null,i)throw Error(a(300));n===null||on||(n=n.dependencies,n!==null&&Y(n)&&(on=!0))}function jt(n,i,o,c){ut=n;var f=0;do{if(oa&&(la=null),So=0,oa=!1,25<=f)throw Error(a(301));if(f+=1,an=kt=null,n.updateQueue!=null){var h=n.updateQueue;h.lastEffect=null,h.events=null,h.stores=null,h.memoCache!=null&&(h.memoCache.index=0)}nt.H=HS,h=i(o,c)}while(oa);return h}function jn(){var n=nt.H,i=n.useState()[0];return i=typeof i.then=="function"?eo(i):i,n=n.useState()[0],(kt!==null?kt.memoizedState:null)!==n&&(ut.flags|=1024),i}function Fn(){var n=Ol!==0;return Ol=0,n}function dn(n,i,o){i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~o}function xn(n){if(Fl){for(n=n.memoizedState;n!==null;){var i=n.queue;i!==null&&(i.pending=null),n=n.next}Fl=!1}mr=0,an=kt=ut=null,oa=!1,So=Ol=0,la=null}function hn(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return an===null?ut.memoizedState=an=n:an=an.next=n,an}function Ot(){if(kt===null){var n=ut.alternate;n=n!==null?n.memoizedState:null}else n=kt.next;var i=an===null?ut.memoizedState:an.next;if(i!==null)an=i,kt=n;else{if(n===null)throw ut.alternate===null?Error(a(467)):Error(a(310));kt=n,n={memoizedState:kt.memoizedState,baseState:kt.baseState,baseQueue:kt.baseQueue,queue:kt.queue,next:null},an===null?ut.memoizedState=an=n:an=an.next=n}return an}function Qo(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function eo(n){var i=So;return So+=1,la===null&&(la=[]),n=Fi(la,n,i),i=ut,(an===null?i.memoizedState:an.next)===null&&(i=i.alternate,nt.H=i===null||i.memoizedState===null?Ag:Rg),n}function Jo(n){if(n!==null&&typeof n=="object"){if(typeof n.then=="function")return eo(n);if(n.$$typeof===k0)return;if(n.$$typeof===fr)return le(n)}throw Error(a(438,String(n)))}function $c(n){var i=null,o=ut.updateQueue;if(o!==null&&(i=o.memoCache),i==null){var c=ut.alternate;c!==null&&(c=c.updateQueue,c!==null&&(c=c.memoCache,c!=null&&(i={data:c.data.map(function(f){return f.slice()}),index:0})))}if(i==null&&(i={data:[],index:0}),o===null&&(o=Qo(),ut.updateQueue=o),o.memoCache=i,o=i.data[i.index],o===void 0)for(o=i.data[i.index]=Array(n),c=0;c<n;c++)o[c]=B0;return i.index++,o}function lr(n,i){return typeof i=="function"?i(n):i}function el(n){var i=Ot();return Zc(i,kt,n)}function Zc(n,i,o){var c=n.queue;if(c===null)throw Error(a(311));c.lastRenderedReducer=o;var f=n.baseQueue,h=c.pending;if(h!==null){if(f!==null){var M=f.next;f.next=h.next,h.next=M}i.baseQueue=f=h,c.pending=null}if(h=n.baseState,f===null)n.memoizedState=h;else{i=f.next;var F=M=null,K=null,ue=i,ge=!1;do{var Me=ue.lane&-536870913;if(Me!==ue.lane?(Mt&Me)===Me:(mr&Me)===Me){var Ne=ue.revertLane;if(Ne===0)K!==null&&(K=K.next={lane:0,revertLane:0,gesture:null,action:ue.action,hasEagerState:ue.hasEagerState,eagerState:ue.eagerState,next:null}),Me===fs&&(ge=!0);else if((mr&Ne)===Ne){ue=ue.next,Ne===fs&&(ge=!0);continue}else Me={lane:0,revertLane:ue.revertLane,gesture:null,action:ue.action,hasEagerState:ue.hasEagerState,eagerState:ue.eagerState,next:null},K===null?(F=K=Me,M=h):K=K.next=Me,ut.lanes|=Ne,Hr|=Ne;Me=ue.action,ms&&o(h,Me),h=ue.hasEagerState?ue.eagerState:o(h,Me)}else Ne={lane:Me,revertLane:ue.revertLane,gesture:ue.gesture,action:ue.action,hasEagerState:ue.hasEagerState,eagerState:ue.eagerState,next:null},K===null?(F=K=Ne,M=h):K=K.next=Ne,ut.lanes|=Me,Hr|=Me;ue=ue.next}while(ue!==null&&ue!==i);if(K===null?M=h:K.next=F,!oi(h,n.memoizedState)&&(on=!0,ge&&(o=ia,o!==null)))throw o;n.memoizedState=h,n.baseState=M,n.baseQueue=K,c.lastRenderedState=h}return f===null&&(c.lanes=0),[n.memoizedState,c.dispatch]}function Kc(n){var i=Ot(),o=i.queue;if(o===null)throw Error(a(311));o.lastRenderedReducer=n;var c=o.dispatch,f=o.pending,h=i.memoizedState;if(f!==null){o.pending=null;var M=f=f.next;do h=n(h,M.action),M=M.next;while(M!==f);oi(h,i.memoizedState)||(on=!0),i.memoizedState=h,i.baseQueue===null&&(i.baseState=h),o.lastRenderedState=h}return[h,c]}function Yh(n,i,o){var c=ut,f=Ot(),h=mt;if(h){if(o===void 0)throw Error(a(407));o=o()}else o=i();var M=!oi((kt||f).memoizedState,o);if(M&&(f.memoizedState=o,on=!0),f=f.queue,eu(Kh.bind(null,c,f,n),[n]),n=f.getSnapshot!==i||M||an!==null&&(an.memoizedState.tag&1)!==0,Bs(n?9:8,{destroy:void 0},Zh.bind(null,c,f,o,i),null),n){if(c.flags|=2048,Wt===null)throw Error(a(349));h||(mr&127)!==0||$h(c,i,o)}return o}function $h(n,i,o){n.flags|=16384,n={getSnapshot:i,value:o},i=ut.updateQueue,i===null?(i=Qo(),ut.updateQueue=i,i.stores=[n]):(o=i.stores,o===null?i.stores=[n]:o.push(n))}function Zh(n,i,o,c){i.value=o,i.getSnapshot=c,Qh(i)&&Jh(n)}function Kh(n,i,o){return o(function(){Qh(i)&&Jh(n)})}function Qh(n){var i=n.getSnapshot;n=n.value;try{var o=i();return!oi(n,o)}catch{return!0}}function Jh(n){var i=or(n,2);i!==null&&qn(i,n,2)}function Qc(n){var i=hn();if(typeof n=="function"){var o=n;if(n=o(),ms){ne(!0);try{o()}finally{ne(!1)}}}return i.memoizedState=i.baseState=n,i.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:lr,lastRenderedState:n},i}function ep(n,i,o,c){return n.baseState=o,Zc(n,kt,typeof c=="function"?c:lr)}function u0(n,i,o,c,f){if(il(n))throw Error(a(485));if(n=i.action,n!==null){var h={payload:f,action:n,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(M){h.listeners.push(M)}};nt.T!==null?o(!0):h.isTransition=!1,c(h),o=i.pending,o===null?(h.next=i.pending=h,tp(i,h)):(h.next=o.next,i.pending=o.next=h)}}function tp(n,i){var o=i.action,c=i.payload,f=n.state;if(i.isTransition){var h=nt.T,M={};M.types=h!==null?h.types:null,nt.T=M;try{var F=o(f,c),K=nt.S;K!==null&&K(M,F),np(n,i,F)}catch(ue){Jc(n,i,ue)}finally{h!==null&&M.types!==null&&(h.types=M.types),nt.T=h}}else try{h=o(f,c),np(n,i,h)}catch(ue){Jc(n,i,ue)}}function np(n,i,o){o!==null&&typeof o=="object"&&typeof o.then=="function"?o.then(function(c){ip(n,i,c)},function(c){return Jc(n,i,c)}):ip(n,i,o)}function ip(n,i,o){i.status="fulfilled",i.value=o,rp(i),n.state=o,i=n.pending,i!==null&&(o=i.next,o===i?n.pending=null:(o=o.next,i.next=o,tp(n,o)))}function Jc(n,i,o){var c=n.pending;if(n.pending=null,c!==null){c=c.next;do i.status="rejected",i.reason=o,rp(i),i=i.next;while(i!==c)}n.action=null}function rp(n){n=n.listeners;for(var i=0;i<n.length;i++)(0,n[i])()}function sp(n,i){return i}function ap(n,i){if(mt){var o=Wt.formState;if(o!==null){e:{var c=ut;if(mt){if(Kt){var f=jx(Kt,_i);if(f){Kt=ug(f),c=qx(f);break e}}O(c)}c=!1}c&&(i=o[0])}}o=hn(),o.memoizedState=o.baseState=i,c={pending:null,lanes:0,dispatch:null,lastRenderedReducer:sp,lastRenderedState:i},o.queue=c,o=Ep.bind(null,ut,c),c.dispatch=o,c=Qc(!1);var h=ru.bind(null,ut,!1,c.queue);return c=hn(),f={state:i,dispatch:null,action:n,pending:null},c.queue=f,o=u0.bind(null,ut,f,h,o),f.dispatch=o,c.memoizedState=n,[i,o,!1]}function op(n){var i=Ot();return lp(i,kt,n)}function lp(n,i,o){if(i=Zc(n,i,sp)[0],n=el(lr)[0],typeof i=="object"&&i!==null&&typeof i.then=="function")try{var c=eo(i)}catch(M){throw M===ra?Dl:M}else c=i;i=Ot();var f=i.queue,h=f.dispatch;return o!==i.memoizedState&&(ut.flags|=2048,Bs(9,{destroy:void 0},f0.bind(null,f,o),null)),[c,h,n]}function f0(n,i){n.action=i}function cp(n){var i=Ot(),o=kt;if(o!==null)return lp(i,o,n);Ot(),i=i.memoizedState,o=Ot();var c=o.queue.dispatch;return o.memoizedState=n,[i,c,!1]}function Bs(n,i,o,c){return n={tag:n,create:o,deps:c,inst:i,next:null},i=ut.updateQueue,i===null&&(i=Qo(),ut.updateQueue=i),o=i.lastEffect,o===null?i.lastEffect=n.next=n:(c=o.next,o.next=n,n.next=c,i.lastEffect=n),n}function up(){return Ot().memoizedState}function tl(n,i,o,c){var f=hn();ut.flags|=n,f.memoizedState=Bs(1|i,{destroy:void 0},o,c===void 0?null:c)}function nl(n,i,o,c){var f=Ot();c=c===void 0?null:c;var h=f.memoizedState.inst;kt!==null&&c!==null&&Oi(c,kt.memoizedState.deps)?f.memoizedState=Bs(i,h,o,c):(ut.flags|=n,f.memoizedState=Bs(1|i,h,o,c))}function fp(n,i){tl(8390656,8,n,i)}function eu(n,i){nl(2048,8,n,i)}function d0(n){ut.flags|=4;var i=ut.updateQueue;if(i===null)i=Qo(),ut.updateQueue=i,i.events=[n];else{var o=i.events;o===null?i.events=[n]:o.push(n)}}function dp(n){var i=Ot().memoizedState;return d0({ref:i,nextImpl:n}),function(){if((xt&2)!==0)throw Error(a(440));return i.impl.apply(void 0,arguments)}}function hp(n,i){return nl(4,2,n,i)}function pp(n,i){return nl(4,4,n,i)}function mp(n,i){if(typeof i=="function"){n=n();var o=i(n);return function(){typeof o=="function"?o():i(null)}}if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function gp(n,i,o){o=o!=null?o.concat([n]):null,nl(4,4,mp.bind(null,i,n),o)}function tu(){}function vp(n,i){var o=Ot();i=i===void 0?null:i;var c=o.memoizedState;return i!==null&&Oi(i,c[1])?c[0]:(o.memoizedState=[n,i],n)}function _p(n,i){var o=Ot();i=i===void 0?null:i;var c=o.memoizedState;if(i!==null&&Oi(i,c[1]))return c[0];if(c=n(),ms){ne(!0);try{n()}finally{ne(!1)}}return o.memoizedState=[c,i],c}function nu(n,i,o){return o===void 0||(mr&1073741824)!==0&&(Mt&261930)===0?n.memoizedState=i:(n.memoizedState=o,n=Em(),ut.lanes|=n,Hr|=n,o)}function xp(n,i,o,c){return oi(o,i)?o:Br.current!==null?(n=nu(n,o,c),oi(n,i)||(on=!0),n):(mr&106)===0||(mr&1073741824)!==0&&(Mt&261930)===0?(on=!0,n.memoizedState=o):(n=Em(),ut.lanes|=n,Hr|=n,i)}function Sp(n,i,o,c,f){var h=dr();Sn(h!==0&&8>h?h:8);var M=nt.T,F={};F.types=M!==null?M.types:null,nt.T=F,ru(n,!1,i,o);try{var K=f(),ue=nt.S;if(ue!==null&&ue(F,K),K!==null&&typeof K=="object"&&typeof K.then=="function"){var ge=Ye(K,c);to(n,i,ge,ii(n))}else to(n,i,c,ii(n))}catch(Me){to(n,i,{then:function(){},status:"rejected",reason:Me},ii())}finally{Sn(h),M!==null&&F.types!==null&&(M.types=F.types),nt.T=M}}function yp(n){var i=n.memoizedState;if(i!==null)return i;i={memoizedState:$s,baseState:$s,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:lr,lastRenderedState:$s},next:null};var o={};return i.next={memoizedState:o,baseState:o,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:lr,lastRenderedState:o},next:null},n.memoizedState=i,n=n.alternate,n!==null&&(n.memoizedState=i),i}function iu(){return le(hr)}function bp(){return Ot().memoizedState}function Mp(){return Ot().memoizedState}function h0(n){for(var i=n.return;i!==null;){switch(i.tag){case 24:case 3:var o=ii();n=G(o);var c=J(i,n,o);c!==null&&(qn(c,i,o),te(c,i,o)),i={cache:be()},n.payload=i;return}i=i.return}}function p0(n,i,o){var c=ii();o={lane:c,revertLane:0,gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},il(n)?Tp(i,o):(o=Qa(n,i,o,c),o!==null&&(qn(o,n,c),wp(o,i,c)))}function Ep(n,i,o){var c=ii();to(n,i,o,c)}function to(n,i,o,c){var f={lane:c,revertLane:0,gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null};if(il(n))Tp(i,f);else{var h=n.alternate;if(n.lanes===0&&(h===null||h.lanes===0)&&(h=i.lastRenderedReducer,h!==null))try{var M=i.lastRenderedState,F=h(M,o);if(f.hasEagerState=!0,f.eagerState=F,oi(F,M))return Os(n,i,f,0),Wt===null&&ss(),!1}catch{}if(o=Qa(n,i,f,c),o!==null)return qn(o,n,c),wp(o,i,c),!0}return!1}function ru(n,i,o,c){if(c={lane:2,revertLane:pe(),gesture:null,action:c,hasEagerState:!1,eagerState:null,next:null},il(n)){if(i)throw Error(a(479))}else i=Qa(n,o,c,2),i!==null&&qn(i,n,2)}function il(n){var i=n.alternate;return n===ut||i!==null&&i===ut}function Tp(n,i){oa=Fl=!0;var o=n.pending;o===null?i.next=i:(i.next=o.next,o.next=i),n.pending=i}function wp(n,i,o){if((o&4194048)!==0){var c=i.lanes;c&=n.pendingLanes,o|=c,i.lanes=o,T(n,o)}}function su(n,i,o,c){i=n.memoizedState,o=o(c,i),o=o==null?i:$u({},i,o),n.memoizedState=o,n.lanes===0&&(n.updateQueue.baseState=o)}function Ap(n,i,o,c,f,h,M){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,h,M):i.prototype&&i.prototype.isPureReactComponent?!sn(o,c)||!sn(f,h):!0}function Rp(n,i,o,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(o,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(o,c),i.state!==n&&Mf.enqueueReplaceState(i,i.state,null)}function as(n,i){var o=i;if("ref"in i){o={};for(var c in i)c!=="ref"&&(o[c]=i[c])}if(n=n.defaultProps){o===i&&(o=$u({},o));for(var f in n)o[f]===void 0&&(o[f]=n[f])}return o}function rl(n,i){try{var o=n.onUncaughtError;o(i.value,{componentStack:i.stack})}catch(c){setTimeout(function(){throw c})}}function Cp(n,i,o){try{var c=n.onCaughtError;c(o.value,{componentStack:o.stack,errorBoundary:i.tag===1?i.stateNode:null})}catch(f){setTimeout(function(){throw f})}}function au(n,i,o){return o=G(o),o.tag=3,o.payload={element:null},o.callback=function(){rl(n,i)},o}function Pp(n){return n=G(n),n.tag=3,n}function Lp(n,i,o,c){var f=o.type.getDerivedStateFromError;if(typeof f=="function"){var h=c.value;n.payload=function(){return f(h)},n.callback=function(){Cp(i,o,c)}}var M=o.stateNode;M!==null&&typeof M.componentDidCatch=="function"&&(n.callback=function(){Cp(i,o,c),typeof f!="function"&&(Vr===null?Vr=new Set([this]):Vr.add(this));var F=c.stack;this.componentDidCatch(c.value,{componentStack:F!==null?F:""})})}function m0(n,i,o,c,f){if(o.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){if(i=o.alternate,i!==null&&w(i,o,f,!0),o=Pn.current,o!==null){switch(o.tag){case 31:case 13:case 19:return Vn===null?vl():o.alternate===null&&rn===0&&(rn=3),o.flags&=-257,o.flags|=65536,o.lanes=f,c===Nl?o.flags|=16384:(i=o.updateQueue,i===null?o.updateQueue=new Set([c]):i.add(c),Wu(n,c,f)),!1;case 22:return o.flags|=65536,c===Nl?o.flags|=16384:(i=o.updateQueue,i===null?(i={transitions:null,markerInstances:null,retryQueue:new Set([c])},o.updateQueue=i):(o=i.retryQueue,o===null?i.retryQueue=new Set([c]):o.add(c)),Wu(n,c,f)),!1}throw Error(a(435,o.tag))}return Wu(n,c,f),vl(),!1}if(mt)return i=Pn.current,i!==null?((i.flags&65536)===0&&(i.flags|=256),i.flags|=65536,i.lanes=f,c!==gf&&(n=Error(a(422),{cause:c}),De(We(n,o)))):(c!==gf&&(i=Error(a(423),{cause:c}),De(We(i,o))),n=n.current.alternate,n.flags|=65536,f&=-f,n.lanes|=f,c=We(c,o),f=au(n.stateNode,c,f),j(n,f),rn!==4&&(rn=2)),!1;var h=Error(a(520),{cause:c});if(h=We(h,o),Mo===null?Mo=[h]:Mo.push(h),rn!==4&&(rn=2),i===null)return!0;c=We(c,o),o=i;do{switch(o.tag){case 3:return o.flags|=65536,n=f&-f,o.lanes|=n,n=au(o.stateNode,c,n),j(o,n),!1;case 1:if(i=o.type,h=o.stateNode,(o.flags&128)===0&&(typeof i.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(Vr===null||!Vr.has(h))))return o.flags|=65536,f&=-f,o.lanes|=f,f=Pp(f),Lp(f,n,o,c),j(o,f),!1;break;case 22:if(o.memoizedState!==null)return o.flags|=65536,!1}o=o.return}while(o!==null);return!1}function pn(n,i,o,c){i.child=n===null?wg(i,null,o,c):ps(i,n.child,o,c)}function Ip(n,i,o,c,f){o=o.render;var h=i.ref;if("ref"in c){var M={};for(var F in c)F!=="ref"&&(M[F]=c[F])}else M=c;return oe(i),c=Tn(n,i,o,M,h,f),F=Fn(),n!==null&&!on?(dn(n,i,f),cr(n,i,f)):(mt&&F&&ae(i),i.flags|=1,pn(n,i,c,f),i.child)}function Dp(n,i,o,c,f){if(n===null){var h=o.type;return typeof h=="function"&&!Xu(h)&&h.defaultProps===void 0&&o.compare===null?(i.tag=15,i.type=h,Np(n,i,h,c,f)):(n=xl(o.type,null,c,i,i.mode,f),n.ref=i.ref,n.return=i,i.child=n)}if(h=n.child,!hu(n,f)){var M=h.memoizedProps;if(o=o.compare,o=o!==null?o:sn,o(M,c)&&n.ref===i.ref)return cr(n,i,f)}return i.flags|=1,n=ur(h,c),n.ref=i.ref,n.return=i,i.child=n}function Np(n,i,o,c,f){if(n!==null){var h=n.memoizedProps;if(sn(h,c)&&n.ref===i.ref)if(on=!1,i.pendingProps=c=h,hu(n,f))(n.flags&131072)!==0&&(on=!0);else return i.lanes=n.lanes,cr(n,i,f)}return ou(n,i,o,c,f)}function Up(n,i,o,c){var f=c.children,h=n!==null?n.memoizedState:null;if(n===null&&i.stateNode===null&&(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),c.mode==="hidden"){if((i.flags&128)!==0){if(h=h!==null?h.baseLanes|o:o,n!==null){for(c=i.child=n.child,f=0;c!==null;)f=f|c.lanes|c.childLanes,c=c.sibling;c=f&~h}else c=0,i.child=null;return Fp(n,i,h,o,c)}if((o&536870912)!==0)i.memoizedState={baseLanes:0,cachePool:null},n!==null&&ft(i,h!==null?h.cachePool:null),h!==null?Je(i,h):tt(),Yt(i);else return c=i.lanes=536870912,Fp(n,i,h!==null?h.baseLanes|o:o,o,c)}else h!==null?(ft(i,h.cachePool),Je(i,h),At(),i.memoizedState=null):(n!==null&&ft(i,null),tt(),At());return pn(n,i,f,o),i.child}function no(n,i){return n!==null&&n.tag===22||i.stateNode!==null||(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.sibling}function Fp(n,i,o,c,f){var h=yt();return h=h===null?null:{parent:Hi?en._currentValue:en._currentValue2,pool:h},i.memoizedState={baseLanes:o,cachePool:h},n!==null&&ft(i,null),tt(),Yt(i),n!==null&&w(n,i,c,!0),i.childLanes=f,null}function sl(n,i){return i=al({mode:i.mode,children:i.children},n.mode),i.ref=n.ref,n.child=i,i.return=n,i}function Op(n,i,o){return ps(i,n.child,null,o),n=sl(i,i.pendingProps),n.flags|=2,dt(i),i.memoizedState=null,n}function g0(n,i,o){var c=i.pendingProps,f=(i.flags&128)!==0;if(i.flags&=-129,n===null){if(mt){if(c.mode==="hidden")return n=sl(i,c),i.lanes=536870912,n.memoizedState={baseLanes:0,cachePool:null},no(null,n);if(It(i),(n=Kt)?(n=nS(n,_i),n!==null&&(i.memoizedState={dehydrated:n,treeContext:Ur!==null?{id:Gi,overflow:Wi}:null,retryLane:536870912,hydrationErrors:null},o=km(n),o.return=i,i.child=o,yn=i,Kt=null)):n=null,n===null)throw O(i);return i.lanes=536870912,null}return sl(i,c)}var h=n.memoizedState;if(h!==null){var M=h.dehydrated;if(It(i),f)if(i.flags&256)i.flags&=-257,i=Op(n,i,o);else if(i.memoizedState!==null)i.child=n.child,i.flags|=128,i=null;else throw Error(a(558));else if(on||w(n,i,o,!1),f=(o&n.childLanes)!==0,on||f){if(Br.current===null){if(c=Wt,c!==null&&(M=B(c,o),M!==0&&M!==h.retryLane))throw h.retryLane=M,or(n,M),qn(c,n,M),Ef;vl()}i=Op(n,i,o)}else n=h.treeContext,Rn&&(Kt=Kx(M),yn=i,mt=!0,Or=null,_i=!1,n!==null&&Re(i,n)),i=sl(i,c),i.flags|=134221824;return i}return n=ur(n.child,{mode:c.mode,children:c.children}),n.ref=i.ref,i.child=n,n.return=i,n}function ks(n,i){var o=i.ref;if(o===null)n!==null&&n.ref!==null&&(i.flags|=4194816);else{if(typeof o!="function"&&typeof o!="object")throw Error(a(284));(n===null||n.ref!==o)&&(i.flags|=4194816)}}function ou(n,i,o,c,f){return oe(i),o=Tn(n,i,o,c,void 0,f),c=Fn(),n!==null&&!on?(dn(n,i,f),cr(n,i,f)):(mt&&c&&ae(i),i.flags|=1,pn(n,i,o,f),i.child)}function zp(n,i,o,c,f,h){return oe(i),i.updateQueue=null,o=jt(i,c,o,f),Cr(n),c=Fn(),n!==null&&!on?(dn(n,i,h),cr(n,i,h)):(mt&&c&&ae(i),i.flags|=1,pn(n,i,o,h),i.child)}function Bp(n,i,o,c,f){if(oe(i),i.stateNode===null){var h=Qs,M=o.contextType;typeof M=="object"&&M!==null&&(h=le(M)),h=new o(c,h),i.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,h.updater=Mf,i.stateNode=h,h._reactInternals=i,h=i.stateNode,h.props=c,h.state=i.memoizedState,h.refs={},Ja(i),M=o.contextType,h.context=typeof M=="object"&&M!==null?le(M):Qs,h.state=i.memoizedState,M=o.getDerivedStateFromProps,typeof M=="function"&&(su(i,o,M,c),h.state=i.memoizedState),typeof o.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(M=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),M!==h.state&&Mf.enqueueReplaceState(h,h.state,null),we(i,c,h,f),me(),h.state=i.memoizedState),typeof h.componentDidMount=="function"&&(i.flags|=4194308),c=!0}else if(n===null){h=i.stateNode;var F=i.memoizedProps,K=as(o,F);h.props=K;var ue=h.context,ge=o.contextType;M=Qs,typeof ge=="object"&&ge!==null&&(M=le(ge));var Me=o.getDerivedStateFromProps;ge=typeof Me=="function"||typeof h.getSnapshotBeforeUpdate=="function",F=i.pendingProps!==F,ge||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(F||ue!==M)&&Rp(i,h,c,M),zr=!1;var Ne=i.memoizedState;h.state=Ne,we(i,c,h,f),me(),ue=i.memoizedState,F||Ne!==ue||zr?(typeof Me=="function"&&(su(i,o,Me,c),ue=i.memoizedState),(K=zr||Ap(i,o,K,c,Ne,ue,M))?(ge||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount()),typeof h.componentDidMount=="function"&&(i.flags|=4194308)):(typeof h.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=ue),h.props=c,h.state=ue,h.context=M,c=K):(typeof h.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{h=i.stateNode,P(n,i),M=i.memoizedProps,ge=as(o,M),h.props=ge,Me=i.pendingProps,Ne=h.context,ue=o.contextType,K=Qs,typeof ue=="object"&&ue!==null&&(K=le(ue)),F=o.getDerivedStateFromProps,(ue=typeof F=="function"||typeof h.getSnapshotBeforeUpdate=="function")||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(M!==Me||Ne!==K)&&Rp(i,h,c,K),zr=!1,Ne=i.memoizedState,h.state=Ne,we(i,c,h,f),me();var gt=i.memoizedState;M!==Me||Ne!==gt||zr||n!==null&&n.dependencies!==null&&Y(n.dependencies)?(typeof F=="function"&&(su(i,o,F,c),gt=i.memoizedState),(ge=zr||Ap(i,o,ge,c,Ne,gt,K)||n!==null&&n.dependencies!==null&&Y(n.dependencies))?(ue||typeof h.UNSAFE_componentWillUpdate!="function"&&typeof h.componentWillUpdate!="function"||(typeof h.componentWillUpdate=="function"&&h.componentWillUpdate(c,gt,K),typeof h.UNSAFE_componentWillUpdate=="function"&&h.UNSAFE_componentWillUpdate(c,gt,K)),typeof h.componentDidUpdate=="function"&&(i.flags|=4),typeof h.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof h.componentDidUpdate!="function"||M===n.memoizedProps&&Ne===n.memoizedState||(i.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||M===n.memoizedProps&&Ne===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=gt),h.props=c,h.state=gt,h.context=K,c=ge):(typeof h.componentDidUpdate!="function"||M===n.memoizedProps&&Ne===n.memoizedState||(i.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||M===n.memoizedProps&&Ne===n.memoizedState||(i.flags|=1024),c=!1)}return h=c,ks(n,i),c=(i.flags&128)!==0,h||c?(h=i.stateNode,o=c&&typeof o.getDerivedStateFromError!="function"?null:h.render(),i.flags|=1,n!==null&&c?(i.child=ps(i,n.child,null,f),i.child=ps(i,null,o,f)):pn(n,i,o,f),i.memoizedState=h.state,n=i.child):n=cr(n,i,f),n}function kp(n,i,o,c){return Ce(),i.flags|=256,pn(n,i,o,c),i.child}function lu(n){return{baseLanes:n,cachePool:_n()}}function cu(n,i,o){return n=n!==null?n.childLanes&~o:0,i&&(n|=ui),n}function Hp(n,i,o){var c=i.pendingProps,f=!1,h=(i.flags&128)!==0,M;if((M=h)||(M=n!==null&&n.memoizedState===null?!1:(Ln.current&2)!==0),M&&(f=!0,i.flags&=-129),M=(i.flags&32)!==0,i.flags&=-33,n===null){if(mt){if(f?lt(i):At(),(n=Kt)?(n=iS(n,_i),n!==null&&(i.memoizedState={dehydrated:n,treeContext:Ur!==null?{id:Gi,overflow:Wi}:null,retryLane:536870912,hydrationErrors:null},o=km(n),o.return=i,i.child=o,yn=i,Kt=null)):n=null,n===null)throw O(i);return lf(n)?i.lanes=32:i.lanes=536870912,null}return h=c.children,c=c.fallback,f?(At(),f=i.mode,h=al({mode:"hidden",children:h},f),c=os(c,f,o,null),h.return=i,c.return=i,h.sibling=c,i.child=h,c=i.child,c.memoizedState=lu(o),c.childLanes=cu(n,M,o),i.memoizedState=Tf,no(null,c)):(lt(i),uu(i,h))}var F=n.memoizedState;if(F!==null){var K=F.dehydrated;if(K!==null)return v0(n,i,h,M,c,K,F,o)}return f?(At(),f=c.fallback,h=i.mode,F=n.child,K=F.sibling,c=ur(F,{mode:"hidden",children:c.children}),c.subtreeFlags=F.subtreeFlags&1206910976,K!==null?f=ur(K,f):(f=os(f,h,o,null),f.flags|=2),f.return=i,c.return=i,c.sibling=f,i.child=c,no(null,c),c=i.child,f=n.child.memoizedState,f===null?f=lu(o):(h=f.cachePool,h!==null?(F=Hi?en._currentValue:en._currentValue2,h=h.parent!==F?{parent:F,pool:F}:h):h=_n(),f={baseLanes:f.baseLanes|o,cachePool:h}),c.memoizedState=f,c.childLanes=cu(n,M,o),i.memoizedState=Tf,no(n.child,c)):(lt(i),o=n.child,n=o.sibling,o=ur(o,{mode:"visible",children:c.children}),o.return=i,o.sibling=null,n!==null&&(M=i.deletions,M===null?(i.deletions=[n],i.flags|=16):M.push(n)),i.child=o,i.memoizedState=null,o)}function uu(n,i){return i=al({mode:"visible",children:i},n.mode),i.return=n,n.child=i}function al(n,i){return n=t(22,n,null,i),n.lanes=0,n}function ol(n,i,o){return ps(i,n.child,null,o),n=uu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function v0(n,i,o,c,f,h,M,F){if(o)return i.flags&256?(lt(i),i.flags&=-257,ol(n,i,F)):i.memoizedState!==null?(At(),i.child=n.child,i.flags|=128,null):(At(),h=f.fallback,M=i.mode,f=al({mode:"visible",children:f.children},M),h=os(h,M,F,null),h.flags|=2,f.return=i,h.return=i,f.sibling=h,i.child=f,ps(i,n.child,null,F),f=i.child,f.memoizedState=lu(F),f.childLanes=cu(n,c,F),i.memoizedState=Tf,no(null,f));if(lt(i),lf(h))return c=Wx(h).digest,c!==""&&(f=Error(a(419)),f.stack="",f.digest=c,De({value:f,source:null,stack:null})),ol(n,i,F);if(on||w(n,i,F,!1),c=(F&n.childLanes)!==0,on||c){if(Br.current!==null)return ol(n,i,F);if(c=Wt,c!==null&&(f=B(c,F),f!==0&&f!==M.retryLane))throw M.retryLane=f,or(n,f),qn(c,n,f),Ef;return of(h)||vl(),ol(n,i,F)}return of(h)?(i.flags|=192,i.child=n.child,null):(n=M.treeContext,Rn&&(Kt=Qx(h),yn=i,mt=!0,Or=null,_i=!1,n!==null&&Re(i,n)),i=uu(i,f.children),i.flags|=134221824,i)}function Vp(n,i,o){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),Ut(n.return,i,o)}function Gp(n){for(var i=null;n!==null;){var o=n.alternate;o!==null&&vt(o)===null&&(i=n),n=n.sibling}return i}function ll(n,i,o,c,f,h){var M=n.memoizedState;M===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:o,tailMode:f,treeForkCount:h}:(M.isBackwards=i,M.rendering=null,M.renderingStartTime=0,M.last=c,M.tail=o,M.tailMode=f,M.treeForkCount=h)}function fu(n){var i=n.child;for(n.child=null;i!==null;){var o=i.sibling;i.sibling=n.child,n.child=i,i=o}}function du(n,i,o){var c=i.pendingProps,f=c.revealOrder,h=c.tail;c=c.children;var M=Ln.current;if(i.flags&128)return je(i,M),null;var F=(M&2)!==0;if(F?(M=M&1|2,i.flags|=128):M&=1,je(i,M),f==="backwards"&&n!==null?(fu(n),pn(n,i,c,o),fu(n)):pn(n,i,c,o),c=mt?mo:0,!F&&n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Vp(n,o,i);else if(n.tag===19)Vp(n,o,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}switch(f){case"backwards":o=Gp(i.child),o===null?(f=i.child,i.child=null):(f=o.sibling,o.sibling=null,fu(i)),ll(i,!0,f,null,h,c);break;case"unstable_legacy-backwards":for(o=null,f=i.child,i.child=null;f!==null;){if(n=f.alternate,n!==null&&vt(n)===null){i.child=f;break}n=f.sibling,f.sibling=o,o=f,f=n}ll(i,!0,o,null,h,c);break;case"together":ll(i,!1,null,null,void 0,c);break;case"independent":i.memoizedState=null;break;default:o=Gp(i.child),o===null?(f=i.child,i.child=null):(f=o.sibling,o.sibling=null),ll(i,!1,f,o,h,c)}return i.child}function Wp(n,i,o){var c=i.pendingProps;return Ze(i,i.type,c.value),pn(n,i,c.children,o),i.child}function cr(n,i,o){if(n!==null&&(i.dependencies=n.dependencies),Hr|=i.lanes,(o&i.childLanes)===0)if(n!==null){if(w(n,i,o,!1),(o&i.childLanes)===0)return null}else return null;if(n!==null&&i.child!==n.child)throw Error(a(153));if(i.child!==null){for(n=i.child,o=ur(n,n.pendingProps),i.child=o,o.return=i;n.sibling!==null;)n=n.sibling,o=o.sibling=ur(n,n.pendingProps),o.return=i;o.sibling=null}return i.child}function hu(n,i){return(n.lanes&i)!==0?!0:(n=n.dependencies,!!(n!==null&&Y(n)))}function _0(n,i,o){switch(i.tag){case 3:Ge(i,i.stateNode.containerInfo),Ze(i,en,n.memoizedState.cache),Ce();break;case 27:case 5:ct(i);break;case 4:Ge(i,i.stateNode.containerInfo);break;case 10:Ze(i,i.type,i.memoizedProps.value);break;case 31:if(i.memoizedState!==null)return i.flags|=128,It(i),null;break;case 13:var c=i.memoizedState;if(c!==null){if(c.dehydrated!==null)return lt(i),i.flags|=128,null;c=w(n,i,o,!1);var f=i.child.childLanes;return c||(o&f)!==0?Hp(n,i,o):(lt(i),n=cr(n,i,o),n!==null?n.sibling:null)}lt(i);break;case 19:if(i.flags&128)return du(n,i,o);if(f=(n.flags&128)!==0,c=(o&i.childLanes)!==0,c||(w(n,i,o,!1),c=(o&i.childLanes)!==0),f){if(c)return du(n,i,o);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),je(i,Ln.current),c)break;return null;case 22:return i.lanes=0,Up(n,i,o,i.pendingProps);case 24:Ze(i,en,n.memoizedState.cache)}return cr(n,i,o)}function Xp(n,i,o){if(n!==null)if(n.memoizedProps!==i.pendingProps)on=!0;else{if(!hu(n,o)&&(i.flags&128)===0)return on=!1,_0(n,i,o);on=(n.flags&131072)!==0}else on=!1,mt&&(i.flags&1048576)!==0&&Ke(i,mo,i.index);switch(i.lanes=0,i.tag){case 16:e:{var c=i.pendingProps;if(n=bi(i.elementType),i.type=n,typeof n=="function")Xu(n)?(c=as(n,c),i.tag=1,i=Bp(null,i,n,c,o)):(i.tag=0,i=ou(null,i,n,c,o));else{if(n!=null){var f=n.$$typeof;if(f===Ku){i.tag=11,i=Ip(null,i,n,c,o);break e}else if(f===ef){i.tag=14,i=Dp(null,i,n,c,o);break e}else if(f===fr){i.tag=10,i.type=n,i=Wp(null,i,o);break e}}throw i=_(n)||n,Error(a(306,i,""))}}return i;case 0:return ou(n,i,i.type,i.pendingProps,o);case 1:return c=i.type,f=as(c,i.pendingProps),Bp(n,i,c,f,o);case 3:e:{if(Ge(i,i.stateNode.containerInfo),n===null)throw Error(a(387));var h=i.pendingProps;f=i.memoizedState,c=f.element,P(n,i),we(i,h,null,o);var M=i.memoizedState;if(h=M.cache,Ze(i,en,h),h!==f.cache&&D(i,[en],o,!0),me(),h=M.element,Rn&&f.isDehydrated)if(f={element:h,isDehydrated:!1,cache:M.cache},i.updateQueue.baseState=f,i.memoizedState=f,i.flags&256){i=kp(n,i,h,o);break e}else if(h!==c){c=We(Error(a(424)),i),De(c),i=kp(n,i,h,o);break e}else for(Rn&&(Kt=Zx(i.stateNode.containerInfo),yn=i,mt=!0,Or=null,_i=!0),o=wg(i,null,h,o),i.child=o;o;)o.flags=o.flags&-3|134221824,o=o.sibling;else{if(Ce(),h===c){i=cr(n,i,o);break e}pn(n,i,h,o)}i=i.child}return i;case 26:if(mi)return ks(n,i),n===null?(o=hg(i.type,null,i.pendingProps,null))?i.memoizedState=o:mt||(i.stateNode=gg(i.type,i.pendingProps,Fr.current,i)):i.memoizedState=hg(i.type,n.memoizedProps,i.pendingProps,n.memoizedState),null;case 27:if(Jt)return ct(i),n===null&&Jt&&mt&&(c=i.stateNode=_g(i.type,i.pendingProps,Fr.current,Cn.current,!1),yn=i,_i=!0,Kt=Jx(i.type,c,Kt)),pn(n,i,i.pendingProps.children,o),ks(n,i),n===null&&(i.flags|=4194304),i.child;case 5:return n===null&&mt&&(SS(i.type,i.pendingProps,Cn.current),(f=c=Kt)&&(c=eS(c,i.type,i.pendingProps,_i),c!==null?(i.stateNode=c,yn=i,Kt=$x(c),_i=!1,f=!0):f=!1),f||O(i)),ct(i),f=i.type,h=i.pendingProps,M=n!==null?n.memoizedProps:null,c=h.children,bl(f,h)?c=null:M!==null&&bl(f,M)&&(i.flags|=32),i.memoizedState!==null&&(f=Tn(n,i,jn,null,null,o),Hi?hr._currentValue=f:hr._currentValue2=f),ks(n,i),pn(n,i,c,o),i.child;case 6:return n===null&&mt&&(yS(i.pendingProps,Cn.current),(n=o=Kt)&&(o=tS(o,i.pendingProps,_i),o!==null?(i.stateNode=o,yn=i,Kt=null,n=!0):n=!1),n||O(i)),null;case 13:return Hp(n,i,o);case 4:return Ge(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=ps(i,null,c,o):pn(n,i,c,o),i.child;case 11:return Ip(n,i,i.type,i.pendingProps,o);case 7:return c=i.pendingProps,ks(n,i),pn(n,i,c,o),i.child;case 8:return pn(n,i,i.pendingProps.children,o),i.child;case 12:return pn(n,i,i.pendingProps.children,o),i.child;case 10:return Wp(n,i,o);case 9:return f=i.type._context,c=i.pendingProps.children,oe(i),f=le(f),c=c(f),i.flags|=1,pn(n,i,c,o),i.child;case 14:return Dp(n,i,i.type,i.pendingProps,o);case 15:return Np(n,i,i.type,i.pendingProps,o);case 19:return du(n,i,o);case 31:return g0(n,i,o);case 22:return Up(n,i,o,i.pendingProps);case 24:return oe(i),c=le(en),n===null?(f=yt(),f===null&&(f=Wt,h=be(),f.pooledCache=h,h.refCount++,h!==null&&(f.pooledCacheLanes|=o),f=h),i.memoizedState={parent:c,cache:f},Ja(i),Ze(i,en,f)):((n.lanes&o)!==0&&(P(n,i),we(i,null,null,o),me()),f=n.memoizedState,h=i.memoizedState,f.parent!==c?(f={parent:c,cache:c},i.memoizedState=f,i.lanes===0&&(i.memoizedState=i.updateQueue.baseState=f),Ze(i,en,c)):(c=h.cache,Ze(i,en,c),c!==f.cache&&D(i,[en],o,!0))),pn(n,i,i.pendingProps.children,o),i.child;case 30:return i.stateNode===null&&(i.stateNode={autoName:null,paired:null,clones:null,ref:null}),c=i.pendingProps,c.name!=null&&c.name!=="auto"?i.flags|=n===null?18882560:18874368:mt&&ae(i),n!==null&&n.memoizedProps.name!==c.name?i.flags|=4194816:ks(n,i),pn(n,i,c.children,o),i.child;case 29:throw i.pendingProps}throw Error(a(156,i.tag))}function Ei(n){n.flags|=4}function cl(n){Vi&&(n.flags|=8)}function jp(n,i){if(n!==null&&n.child===i.child)return!1;if((i.flags&16)!==0)return!0;for(n=i.child;n!==null;){if((n.flags&8218)!==0||(n.subtreeFlags&8218)!==0)return!0;n=n.sibling}return!1}function pu(n,i,o,c){if(Qt)for(o=i.child;o!==null;){if(o.tag===5||o.tag===6)rf(n,o.stateNode);else if(!(o.tag===4||Jt&&o.tag===27)&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===i)break;for(;o.sibling===null;){if(o.return===null||o.return===i)return;o=o.return}o.sibling.return=o.return,o=o.sibling}else if(Vi)for(var f=i.child;f!==null;){if(f.tag===5){var h=f.stateNode;o&&c&&(h=lg(h,f.type,f.memoizedProps)),rf(n,h)}else if(f.tag===6)h=f.stateNode,o&&c&&(h=cg(h,f.memoizedProps)),rf(n,h);else if(f.tag!==4){if(f.tag===22&&f.memoizedState!==null)h=f.child,h!==null&&(h.return=f),pu(n,f,!0,!0);else if(f.child!==null){f.child.return=f,f=f.child;continue}}if(f===i)break;for(;f.sibling===null;){if(f.return===null||f.return===i)return;f=f.return}f.sibling.return=f.return,f=f.sibling}}function qp(n,i,o,c){var f=!1;if(Vi)for(var h=i.child;h!==null;){if(h.tag===5){var M=h.stateNode;o&&c&&(M=lg(M,h.type,h.memoizedProps)),ag(n,M)}else if(h.tag===6)M=h.stateNode,o&&c&&(M=cg(M,h.memoizedProps)),ag(n,M);else if(h.tag!==4){if(h.tag===22&&h.memoizedState!==null)f=h.child,f!==null&&(f.return=h),qp(n,h,!0,!0),f=!0;else if(h.child!==null){h.child.return=h,h=h.child;continue}}if(h===i)break;for(;h.sibling===null;){if(h.return===null||h.return===i)return f;h=h.return}h.sibling.return=h.return,h=h.sibling}return f}function Yp(n,i){if(Vi&&jp(n,i)){n=i.stateNode;var o=n.containerInfo,c=sg();qp(c,i,!1,!1),n.pendingChildren=c,Ei(i),Gx(o,c)}}function mu(n,i,o,c){if(Qt)n.memoizedProps!==c&&Ei(i);else if(Vi){var f=n.stateNode,h=n.memoizedProps;if((n=jp(n,i))||h!==c){var M=Cn.current;h=Vx(f,o,h,c,!n,null),h===f?i.stateNode=f:(cl(i),Km(h,o,c,M)&&Ei(i),i.stateNode=h,n&&pu(h,i,!1,!1))}else i.stateNode=f}}function gu(n,i,o,c,f){if((n.mode&32)!==0&&(o===null?nx(i,c):ix(i,o,c))){if(n.flags|=16777216,(f&335544128)===f||sf(i,c))if(Jm(n.stateNode,i,c))n.flags|=8192;else if(Cm())n.flags|=8192;else throw hs=Nl,Sf}else n.flags&=-16777217}function $p(n,i){if(ES(i)){if(n.flags|=16777216,!vg(i))if(Cm())n.flags|=8192;else throw hs=Nl,Sf}else n.flags&=-16777217}function ul(n,i){i!==null&&(n.flags|=4),n.flags&16384&&(i=n.tag!==22?N():536870912,n.lanes|=i,ua|=i)}function io(n,i){if(!mt)switch(n.tailMode){case"visible":break;case"collapsed":for(var o=n.tail,c=null;o!==null;)o.alternate!==null&&(c=o),o=o.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null;break;default:for(i=n.tail,o=null;i!==null;)i.alternate!==null&&(o=i),i=i.sibling;o===null?n.tail=null:o.sibling=null}}function qt(n){var i=n.alternate!==null&&n.alternate.child===n.child,o=0,c=0;if(i)for(var f=n.child;f!==null;)o|=f.lanes|f.childLanes,c|=f.subtreeFlags&1206910976,c|=f.flags&1206910976,f.return=n,f=f.sibling;else for(f=n.child;f!==null;)o|=f.lanes|f.childLanes,c|=f.subtreeFlags,c|=f.flags,f.return=n,f=f.sibling;return n.subtreeFlags|=c,n.childLanes=o,i}function x0(n,i,o){var c=i.pendingProps;switch(de(i),i.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return qt(i),null;case 1:return qt(i),null;case 3:return o=i.stateNode,c=null,n!==null&&(c=n.memoizedState.cache),i.memoizedState.cache!==c&&(i.flags|=2048),wt(en),Ie(),o.pendingContext&&(o.context=o.pendingContext,o.pendingContext=null),(n===null||n.child===null)&&(Ve(i)?Ei(i):n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,Et())),Yp(n,i),qt(i),null;case 26:if(mi){var f=i.type,h=i.memoizedState;return n===null?(Ei(i),h!==null?(qt(i),$p(i,h)):(qt(i),gu(i,f,null,c,o))):h?h!==n.memoizedState?(Ei(i),qt(i),$p(i,h)):(qt(i),i.flags&=-16777217):(h=n.memoizedProps,Qt?h!==c&&Ei(i):mu(n,i,f,c),qt(i),gu(i,f,h,c,o)),null}case 27:if(Jt){if(Xt(i),o=Fr.current,f=i.type,n!==null&&i.stateNode!=null)Qt?n.memoizedProps!==c&&Ei(i):mu(n,i,f,c);else{if(!c){if(i.stateNode===null)throw Error(a(166));return qt(i),i.subtreeFlags&=-33554433,null}n=Cn.current,Ve(i)?Tt(i,n):(n=_g(f,c,o,n,!0),i.stateNode=n,Ei(i))}return qt(i),i.subtreeFlags&=-33554433,null}case 5:if(Xt(i),f=i.type,n!==null&&i.stateNode!=null)mu(n,i,f,c);else{if(!c){if(i.stateNode===null)throw Error(a(166));return qt(i),i.subtreeFlags&=-33554433,null}if(h=Cn.current,Ve(i))Tt(i,h),pS(i.stateNode,f,c,h)&&(i.flags|=64);else{var M=Y0(f,c,Fr.current,h,i);cl(i),pu(M,i,!1,!1),i.stateNode=M,Km(M,f,c,h)&&Ei(i)}}return qt(i),i.subtreeFlags&=-33554433,gu(i,i.type,n===null?null:n.memoizedProps,i.pendingProps,o),null;case 6:if(n&&i.stateNode!=null)o=n.memoizedProps,Qt?o!==c&&Ei(i):Vi&&(o!==c?(n=Fr.current,o=Cn.current,cl(i),i.stateNode=Qm(c,n,o,i)):i.stateNode=n.stateNode);else{if(typeof c!="string"&&i.stateNode===null)throw Error(a(166));if(n=Fr.current,o=Cn.current,Ve(i)){if(!Rn)throw Error(a(176));if(n=i.stateNode,o=i.memoizedProps,c=null,f=yn,f!==null)switch(f.tag){case 27:case 5:c=f.memoizedProps}sS(n,o,i,c)||O(i,!0)}else cl(i),i.stateNode=Qm(c,n,o,i)}return qt(i),null;case 31:if(o=i.memoizedState,n===null||n.memoizedState!==null){if(c=Ve(i),o!==null){if(n===null){if(!c)throw Error(a(318));if(!Rn)throw Error(a(556));if(n=i.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(a(557));aS(n,i)}else Ce(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;qt(i),n=!1}else o=Et(),n!==null&&n.memoizedState!==null&&(n.memoizedState.hydrationErrors=o),n=!0;if(!n)return i.flags&256?(dt(i),i):(dt(i),null);if((i.flags&128)!==0)throw Error(a(558))}return qt(i),null;case 13:if(c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(f=Ve(i),c!==null&&c.dehydrated!==null){if(n===null){if(!f)throw Error(a(318));if(!Rn)throw Error(a(344));if(f=i.memoizedState,f=f!==null?f.dehydrated:null,!f)throw Error(a(317));oS(f,i)}else Ce(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;qt(i),f=!1}else f=Et(),n!==null&&n.memoizedState!==null&&(n.memoizedState.hydrationErrors=f),f=!0;if(!f)return i.flags&256?(dt(i),i):(dt(i),null)}return dt(i),(i.flags&128)!==0?(i.lanes=o,i):(o=c!==null,n=n!==null&&n.memoizedState!==null,o&&(c=i.child,f=null,c.alternate!==null&&c.alternate.memoizedState!==null&&c.alternate.memoizedState.cachePool!==null&&(f=c.alternate.memoizedState.cachePool.pool),h=null,c.memoizedState!==null&&c.memoizedState.cachePool!==null&&(h=c.memoizedState.cachePool.pool),h!==f&&(c.flags|=2048)),o!==n&&o&&(i.child.flags|=8192),ul(i,i.updateQueue),qt(i),null);case 4:return Ie(),Yp(n,i),n===null&&Q0(i.stateNode.containerInfo),i.flags|=67108864,qt(i),null;case 10:return wt(i.type),qt(i),null;case 19:if(Gt(i),c=i.memoizedState,c===null)return qt(i),null;if(f=(i.flags&128)!==0,h=c.rendering,h===null)if(f)io(c,!1);else{if(rn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(h=vt(n),h!==null){for(i.flags|=128,io(c,!1),n=h.updateQueue,i.updateQueue=n,ul(i,n),i.subtreeFlags=0,n=o,o=i.child;o!==null;)Bm(o,n),o=o.sibling;return je(i,Ln.current&1|2),mt&&$e(i,c.treeForkCount),i.child}n=n.sibling}c.tail!==null&&Yn()>Eo&&(i.flags|=128,f=!0,io(c,!1),i.lanes=4194304)}else{if(!f)if(n=vt(h),n!==null){if(i.flags|=128,f=!0,n=n.updateQueue,i.updateQueue=n,ul(i,n),io(c,!0),c.tail===null&&c.tailMode!=="collapsed"&&c.tailMode!=="visible"&&!h.alternate&&!mt)return qt(i),null}else 2*Yn()-c.renderingStartTime>Eo&&o!==536870912&&(i.flags|=128,f=!0,io(c,!1),i.lanes=4194304);c.isBackwards?(h.sibling=i.child,i.child=h):(n=c.last,n!==null?n.sibling=h:i.child=h,c.last=h)}if(c.tail!==null){n=c.tail;e:{for(o=n;o!==null;){if(o.alternate!==null){o=!1;break e}o=o.sibling}o=!0}return c.rendering=n,c.tail=n.sibling,c.renderingStartTime=Yn(),n.sibling=null,h=Ln.current,h=f?h&1|2:h&1,c.tailMode==="visible"||c.tailMode==="collapsed"||!o||mt?je(i,h):(o=h,b(Pn,i),b(Ln,o),Vn===null&&(Vn=i)),mt&&$e(i,c.treeForkCount),n}return qt(i),null;case 22:case 23:return dt(i),Xe(),c=i.memoizedState!==null,n!==null?n.memoizedState!==null!==c&&(i.flags|=8192):c&&(i.flags|=8192),c?(o&536870912)!==0&&(i.flags&128)===0&&(qt(i),i.subtreeFlags&6&&(i.flags|=8192)):qt(i),o=i.updateQueue,o!==null&&ul(i,o.retryQueue),o=null,n!==null&&n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),c=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(c=i.memoizedState.cachePool.pool),c!==o&&(i.flags|=2048),n!==null&&S(ds),null;case 24:return o=null,n!==null&&(o=n.memoizedState.cache),i.memoizedState.cache!==o&&(i.flags|=2048),wt(en),qt(i),null;case 25:return null;case 30:return i.flags|=33554432,qt(i),null}throw Error(a(156,i.tag))}function S0(n,i){switch(de(i),i.tag){case 1:return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return wt(en),Ie(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 26:case 27:case 5:return Xt(i),null;case 31:if(i.memoizedState!==null){if(dt(i),i.alternate===null)throw Error(a(340));Ce()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 13:if(dt(i),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(a(340));Ce()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Gt(i),n=i.flags,n&65536?(i.flags=n&-65537|128,n=i.memoizedState,n!==null&&(n.rendering=null,n.tail=null),i.flags|=4,i):null;case 4:return Ie(),null;case 10:return wt(i.type),null;case 22:case 23:return dt(i),Xe(),n!==null&&S(ds),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 24:return wt(en),null;case 25:return null;default:return null}}function Zp(n,i){switch(de(i),i.tag){case 3:wt(en),Ie();break;case 26:case 27:case 5:Xt(i);break;case 4:Ie();break;case 31:i.memoizedState!==null&&dt(i);break;case 13:dt(i);break;case 19:Gt(i);break;case 10:wt(i.type);break;case 22:case 23:dt(i),Xe(),n!==null&&S(ds);break;case 24:wt(en)}}function ro(n,i){try{var o=i.updateQueue,c=o!==null?o.lastEffect:null;if(c!==null){var f=c.next;o=f;do{if((o.tag&n)===n){c=void 0;var h=o.create,M=o.inst;c=h(),M.destroy=c}o=o.next}while(o!==f)}}catch(F){Dt(i,i.return,F)}}function Pr(n,i,o){try{var c=i.updateQueue,f=c!==null?c.lastEffect:null;if(f!==null){var h=f.next;c=h;do{if((c.tag&n)===n){var M=c.inst,F=M.destroy;if(F!==void 0){M.destroy=void 0,f=i;var K=o,ue=F;try{ue()}catch(ge){Dt(f,K,ge)}}}c=c.next}while(c!==h)}}catch(ge){Dt(i,i.return,ge)}}function Kp(n){var i=n.updateQueue;if(i!==null){var o=n.stateNode;try{Ue(i,o)}catch(c){Dt(n,n.return,c)}}}function Qp(n,i,o){o.props=as(n.type,n.memoizedProps),o.state=n.memoizedState;try{o.componentWillUnmount()}catch(c){Dt(n,i,c)}}function zi(n,i){try{var o=n.ref;if(o!==null){switch(n.tag){case 26:case 27:case 5:var c=uo(n.stateNode);break;case 30:var f=n.stateNode,h=ie(n.memoizedProps,f);(f.ref===null||f.ref.name!==h)&&(f.ref=ig(h)),c=f.ref;break;case 7:n.stateNode===null&&(n.stateNode=Bx(n)),c=n.stateNode;break;default:c=n.stateNode}typeof o=="function"?n.refCleanup=o(c):o.current=c}}catch(M){Dt(n,i,M)}}function wn(n,i){var o=n.ref,c=n.refCleanup;if(o!==null)if(typeof c=="function")try{c()}catch(f){Dt(n,i,f)}finally{n.refCleanup=null,n=n.alternate,n!=null&&(n.refCleanup=null)}else if(typeof o=="function")try{o(null)}catch(f){Dt(n,i,f)}else o.current=null}function Jp(){var n=zn;return zn=!1,n}function so(n,i){if((n.tag===5||n.tag===27||n.tag===6)&&n.alternate===null&&i!==null)for(var o=0;o<i.length;o++)rg(n.stateNode,i[o])}function em(n){for(var i=n.return;i!==null&&(_u(i)&&rg(n.stateNode,i.stateNode),!vu(i));)i=i.return}function ao(n){for(var i=n.return;i!==null&&(_u(i)&&Hx(n.stateNode,i.stateNode),!vu(i));)i=i.return}function vu(n){return n.tag===5||n.tag===3||(Jt?n.tag===27:!1)}function _u(n){return n&&n.tag===7&&n.stateNode!==null}function xu(n){var i=n.type,o=n.memoizedProps,c=n.stateNode;try{xx(c,i,o,n)}catch(f){Dt(n,n.return,f)}}function Su(n,i,o){try{Sx(n.stateNode,n.type,o,i,n)}catch(c){Dt(n,n.return,c)}}function tm(n){return n.tag===5||n.tag===3||(mi?n.tag===26:!1)||(Jt?n.tag===27&&Zs(n.type):!1)||n.tag===4}function yu(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||tm(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(Jt&&n.tag===27&&Zs(n.type)||n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function bu(n,i,o,c){var f=n.tag;if(f===5||f===6)f=n.stateNode,i?bx(o,f,i):vx(o,f),so(n,c),zn=!0;else if(f!==4&&(Jt&&f===27&&(so(n,c),c=null,Zs(n.type)&&(o=n.stateNode,i=null)),n=n.child,n!==null))for(bu(n,i,o,c),n=n.sibling;n!==null;)bu(n,i,o,c),n=n.sibling}function fl(n,i,o,c){var f=n.tag;if(f===5||f===6)f=n.stateNode,i?yx(o,f,i):gx(o,f),so(n,c),zn=!0;else if(f!==4&&(Jt&&f===27&&(so(n,c),c=null,Zs(n.type)&&(o=n.stateNode)),n=n.child,n!==null))for(fl(n,i,o,c),n=n.sibling;n!==null;)fl(n,i,o,c),n=n.sibling}function Mu(n,i){if(n.tag===5||Jt&&n.tag===27)so(n,i);else if(n.tag!==4&&(n=n.child,n!==null))for(Mu(n,i),n=n.sibling;n!==null;)Mu(n,i),n=n.sibling}function nm(n,i,o){n=n.containerInfo;try{og(n,o)}catch(c){Dt(i,i.return,c)}}function im(n){var i=n.stateNode,o=n.memoizedProps;try{wS(n.type,o,i,n)}catch(c){Dt(n,n.return,c)}}function rm(n){(n.tag===30||(n.subtreeFlags&33554432)!==0)&&(Bl=!0)}function sm(){var n=Xi;return Xi=null,n}function Hs(n,i,o,c,f){return $n=0,am(n.child,i,o,c,f)}function am(n,i,o,c,f){if(!Qt)return!1;for(var h=!1;n!==null;){if(n.tag===5){var M=n.stateNode;if(c!==null){var F=af(M);c.push(F),Ml(F)&&(h=!0)}else h||Ml(af(M))&&(h=!0);Bl=!0,ng(M,$n===0?i:i+"_"+$n,o),$n++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&f||am(n.child,i,o,c,f)&&(h=!0));n=n.sibling}return h}function Bi(n,i){if(Qt)for(;n!==null;)n.tag===5?Cx(n.stateNode,n.memoizedProps):(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&i||Bi(n.child,i)),n=n.sibling}function dl(n){if((n.subtreeFlags&18874368)!==0)for(n=n.child;n!==null;){if((n.tag!==22||n.memoizedState===null)&&(dl(n),n.tag===30&&(n.flags&18874368)!==0&&n.stateNode.paired)){var i=n.memoizedProps;if(i.name==null||i.name==="auto")throw Error(a(544));var o=i.name;i=he(i.default,i.share),i!=="none"&&(Hs(n,o,i,null,!1)||Bi(n.child,!1))}n=n.sibling}}function Eu(n,i){if(n.tag===30){var o=n.stateNode,c=n.memoizedProps,f=ie(c,o),h=he(c.default,o.paired?c.share:c.enter);h!=="none"?Hs(n,f,h,null,!1)?(dl(n),o.paired||i||Ws(n,c.onEnter)):Bi(n.child,!1):dl(n)}else if((n.subtreeFlags&33554432)!==0)for(n=n.child;n!==null;)Eu(n,i),n=n.sibling;else dl(n)}function Tu(n){if(li!==null&&li.size!==0){var i=li;if((n.subtreeFlags&18874368)!==0)for(n=n.child;n!==null;){if(n.tag!==22||n.memoizedState===null){if(n.tag===30&&(n.flags&18874368)!==0){var o=n.memoizedProps,c=o.name;if(c!=null&&c!=="auto"){var f=i.get(c);if(f!==void 0){var h=he(o.default,o.share);if(h!=="none"&&(Hs(n,c,h,null,!1)?(h=n.stateNode,f.paired=h,h.paired=f,Ws(n,o.onShare)):Bi(n.child,!1)),i.delete(c),i.size===0)break}}}Tu(n)}n=n.sibling}}}function wu(n){if(n.tag===30){var i=n.memoizedProps,o=ie(i,n.stateNode),c=li!==null?li.get(o):void 0,f=he(i.default,c!==void 0?i.share:i.exit);f!=="none"&&(Hs(n,o,f,null,!1)?c!==void 0?(f=n.stateNode,c.paired=f,f.paired=c,li.delete(o),Ws(n,i.onShare)):Ws(n,i.onExit):Bi(n.child,!1)),li!==null&&Tu(n)}else if((n.subtreeFlags&33554432)!==0)for(n=n.child;n!==null;)wu(n),n=n.sibling;else li!==null&&Tu(n)}function om(n){for(n=n.child;n!==null;){if(n.tag===30){var i=n.memoizedProps,o=ie(i,n.stateNode);i=he(i.default,i.update),n.flags&=-5,i!=="none"&&Hs(n,o,i,n.memoizedState=[],!1)}else(n.subtreeFlags&33554432)!==0&&om(n);n=n.sibling}}function Au(n){if((n.subtreeFlags&18874368)!==0)for(n=n.child;n!==null;){if(n.tag!==22||n.memoizedState===null){if(n.tag===30&&(n.flags&18874368)!==0){var i=n.stateNode;i.paired!==null&&(i.paired=null,Bi(n.child,!1))}Au(n)}n=n.sibling}}function hl(n){if(n.tag===30)n.stateNode.paired=null,Bi(n.child,!1),Au(n);else if((n.subtreeFlags&33554432)!==0)for(n=n.child;n!==null;)hl(n),n=n.sibling;else Au(n)}function lm(n){for(n=n.child;n!==null;)n.tag===30?Bi(n.child,!1):(n.subtreeFlags&33554432)!==0&&lm(n),n=n.sibling}function Ru(n,i,o,c,f,h,M){if(!Qt)return!1;for(var F=!1;i!==null;){if(i.tag===5){var K=i.stateNode;if(h!==null&&$n<h.length){var ue=h[$n],ge=af(K);(Ml(ue)||Ml(ge))&&(F=!0),(n.flags&4)===0&&Dx(ue,ge)&&(n.flags|=4),Nx(ue,ge)&&(n.flags|=32)}else n.flags|=32;(n.flags&4)!==0&&ng(K,$n===0?o:o+"_"+$n,f),F&&(n.flags&4)!==0||(Xi===null&&(Xi=[]),Xi.push(K,$n===0?c:c+"_"+$n,i.memoizedProps)),$n++}else(i.tag!==22||i.memoizedState===null)&&(i.tag===30&&M?n.flags|=i.flags&32:Ru(n,i.child,o,c,f,h,M)&&(F=!0));i=i.sibling}return F}function cm(n,i){for(n=n.child;n!==null;){if(n.tag===30){var o=n.memoizedProps,c=n.stateNode,f=ie(o,c),h=he(o.default,o.update),M;M=n.memoizedState,n.memoizedState=null,c=n;var F=n.child;$n=0,f=Ru(c,F,f,f,h,M,!1),(n.flags&4)!==0&&f&&Ws(n,o.onUpdate)}else(n.subtreeFlags&33554432)!==0&&cm(n);n=n.sibling}}function y0(n,i,o){for(j0(n.containerInfo),n=(o&335544064)===o,Mn=i,i=n?9270:1024;Mn!==null;){if(o=Mn,n){var c=o.deletions;if(c!==null)for(var f=0;f<c.length;f++)n&&wu(c[f])}if(o.alternate===null&&(o.flags&2)!==0)n&&rm(o),pl(n);else{if(o.tag===22){if(c=o.alternate,o.memoizedState!==null){c!==null&&c.memoizedState===null&&n&&wu(c),pl(n);continue}else if(c!==null&&c.memoizedState!==null){n&&rm(o),pl(n);continue}}c=o.child,(o.subtreeFlags&i)!==0&&c!==null?(c.return=o,Mn=c):(n&&om(o),pl(n))}}li=null}function pl(n){for(;Mn!==null;){var i=Mn,o=n,c=i.alternate,f=i.flags;switch(i.tag){case 0:case 11:case 15:break;case 1:if((f&1024)!==0&&c!==null){o=void 0,f=c.memoizedProps,c=c.memoizedState;var h=i.stateNode;try{var M=as(i.type,f);o=h.getSnapshotBeforeUpdate(M,c),h.__reactInternalSnapshotBeforeUpdate=o}catch(F){Dt(i,i.return,F)}}break;case 3:(f&1024)!==0&&Qt&&zx(i.stateNode.containerInfo);break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:o&&c!==null&&(o=ie(c.memoizedProps,c.stateNode),f=i.memoizedProps,f=he(f.default,f.update),f!=="none"&&Hs(c,o,f,c.memoizedState=[],!0));break;default:if((f&1024)!==0)throw Error(a(163))}if(c=i.sibling,c!==null){c.return=i.return,Mn=c;break}Mn=i.return}}function um(n,i,o){var c=o.flags;switch(o.tag){case 0:case 11:case 15:ki(n,o),c&4&&ro(5,o);break;case 1:if(ki(n,o),c&4)if(n=o.stateNode,i===null)try{n.componentDidMount()}catch(M){Dt(o,o.return,M)}else{var f=as(o.type,i.memoizedProps);i=i.memoizedState;try{n.componentDidUpdate(f,i,n.__reactInternalSnapshotBeforeUpdate)}catch(M){Dt(o,o.return,M)}}c&64&&Kp(o),c&512&&zi(o,o.return);break;case 3:if(ki(n,o),c&64&&(c=o.updateQueue,c!==null)){if(n=null,o.child!==null)switch(o.child.tag){case 27:case 5:n=uo(o.child.stateNode);break;case 1:n=o.child.stateNode}try{Ue(c,n)}catch(M){Dt(o,o.return,M)}}break;case 27:Jt&&i===null&&c&4&&im(o);case 26:case 5:if(ki(n,o),i===null){if(c&4)xu(o);else if(c&64){n=o.type,i=o.memoizedProps,f=o.stateNode;try{uS(f,n,i,o)}catch(M){Dt(o,o.return,M)}}}c&512&&zi(o,o.return);break;case 12:ki(n,o);break;case 31:ki(n,o),c&4&&hm(n,o);break;case 13:ki(n,o),c&4&&pm(n,o),c&64&&(c=o.memoizedState,c!==null&&(c=c.dehydrated,c!==null&&(o=L0.bind(null,o),Xx(c,o))));break;case 22:if(c=o.memoizedState!==null||bn,!c){var h=i!==null&&i.memoizedState!==null||Ft;i=bn,f=Ft,bn=c,(Ft=h)&&!f?(c=Jt?2:0,(o.subtreeFlags&8772)!==0&&(c|=1),Ti(n,o,c)):ki(n,o),bn=i,Ft=f}break;case 30:ki(n,o),c&512&&zi(o,o.return);break;case 7:c&512&&zi(o,o.return);default:ki(n,o)}}function Cu(n,i){if(Qt)for(n=n.child;n!==null;)fm(n,i),n=n.sibling}function fm(n,i){if(Qt)switch(n.tag){case 5:case 26:try{var o=n.stateNode;i?Tx(o):Ax(n.stateNode,n.memoizedProps)}catch(h){Dt(n,n.return,h)}Pu(n,i);break;case 6:try{var c=n.stateNode;i?wx(c):Rx(c,n.memoizedProps),zn=!0}catch(h){Dt(n,n.return,h)}break;case 18:try{var f=n.stateNode;i?_S(f):xS(n.stateNode)}catch(h){Dt(n,n.return,h)}break;case 22:case 23:n.memoizedState===null&&Cu(n,i);break;default:Cu(n,i)}}function Pu(n,i){if(Qt&&n.subtreeFlags&67108864)for(n=n.child;n!==null;){var o=n,c=i;if(Qt)switch(o.tag){case 4:fm(o,c);break;case 22:o.memoizedState===null&&Pu(o,c);break;default:Pu(o,c)}n=n.sibling}}function dm(n){var i=n.alternate;i!==null&&(n.alternate=null,dm(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&tx(i)),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function ni(n,i,o){for(o=o.child;o!==null;)Lu(n,i,o),o=o.sibling}function Lu(n,i,o){if(ai&&typeof ai.onCommitFiberUnmount=="function")try{ai.onCommitFiberUnmount(po,o)}catch{}switch(o.tag){case 26:if(mi){Ft||wn(o,i),ni(n,i,o),o.memoizedState?mg(o.memoizedState):o.stateNode&&(Ft||uf(o.stateNode));break}case 27:if(Jt){Ft||wn(o,i),ao(o);var c=ln,f=Zn;Zs(o.type)&&(ln=o.stateNode,Zn=!1),ni(n,i,o),xg(o.stateNode,o.type,o.memoizedProps),ln=c,Zn=f;break}case 5:Ft||wn(o,i),ao(o);case 6:if(o.tag===6&&ao(o),Qt){if(c=ln,f=Zn,ln=null,ni(n,i,o),ln=c,Zn=f,ln!==null)if(Zn)try{Ex(ln,o.stateNode),zn=!0}catch(h){Dt(o,i,h)}else try{Mx(ln,o.stateNode),zn=!0}catch(h){Dt(o,i,h)}}else ni(n,i,o);break;case 18:Qt&&ln!==null&&(Zn?vS(ln,o.stateNode):gS(ln,o.stateNode));break;case 4:Qt?(c=ln,f=Zn,ln=o.stateNode.containerInfo,Zn=!0,ni(n,i,o),ln=c,Zn=f):(Vi&&nm(o.stateNode,o,sg()),ni(n,i,o));break;case 0:case 11:case 14:case 15:Pr(2,o,i),Ft||Pr(4,o,i),ni(n,i,o);break;case 1:Ft||(wn(o,i),c=o.stateNode,typeof c.componentWillUnmount=="function"&&Qp(o,i,c)),ni(n,i,o);break;case 21:ni(n,i,o);break;case 22:Ft=(c=Ft)||o.memoizedState!==null,ni(n,i,o),Ft=c;break;case 30:wn(o,i),ni(n,i,o);break;case 7:Ft||wn(o,i),ni(n,i,o);break;default:ni(n,i,o)}}function hm(n,i){if(Rn&&i.memoizedState===null&&(n=i.alternate,n!==null&&(n=n.memoizedState,n!==null))){n=n.dehydrated;try{dS(n)}catch(o){Dt(i,i.return,o)}}}function pm(n,i){if(Rn&&i.memoizedState===null&&(n=i.alternate,n!==null&&(n=n.memoizedState,n!==null&&(n=n.dehydrated,n!==null))))try{hS(n)}catch(o){Dt(i,i.return,o)}}function b0(n){switch(n.tag){case 31:case 13:case 19:var i=n.stateNode;return i===null&&(i=n.stateNode=new Cg),i;case 22:return n=n.stateNode,i=n._retryCache,i===null&&(i=n._retryCache=new Cg),i;default:throw Error(a(435,n.tag))}}function ml(n,i){var o=b0(n);i.forEach(function(c){if(!o.has(c)){o.add(c);var f=I0.bind(null,n,c);c.then(f,f)}})}function An(n,i,o){var c=i.deletions;if(c!==null)for(var f=0;f<c.length;f++){var h=c[f],M=n,F=i;if(Qt){var K=F;e:for(;K!==null;){switch(K.tag){case 27:if(Jt){if(Zs(K.type)){ln=K.stateNode,Zn=!1;break e}break}case 5:ln=K.stateNode,Zn=!1;break e;case 3:case 4:ln=K.stateNode.containerInfo,Zn=!0;break e}K=K.return}if(ln===null)throw Error(a(160));Lu(M,F,h),ln=null,Zn=!1}else Lu(M,F,h);M=h.alternate,M!==null&&(M.return=null),h.return=null}if(i.subtreeFlags&13886)for(i=i.child;i!==null;)mm(i,n,o),i=i.sibling}function mm(n,i,o){var c=n.alternate,f=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(f&4&&(c=n.updateQueue,c=c!==null?c.events:null,c!==null))for(var h=0;h<c.length;h++){var M=c[h];M.ref.impl=M.nextImpl}An(i,n,o),On(n),f&4&&(Pr(3,n,n.return),ro(3,n),Pr(5,n,n.return));break;case 1:An(i,n,o),On(n),f&512&&(Ft||c===null||wn(c,c.return)),f&64&&bn&&(n=n.updateQueue,n!==null&&(i=n.callbacks,i!==null&&(f=n.shared.hiddenCallbacks,n.shared.hiddenCallbacks=f===null?i:f.concat(i))));break;case 26:if(mi){h=wi,An(i,n,o),On(n),f&512&&(Ft||c===null||wn(c,c.return)),f&4&&(o=c!==null?c.memoizedState:null,f=n.memoizedState,c===null?f===null?n.stateNode===null?n.stateNode=bn?gg(n.type,n.memoizedProps,i.containerInfo,n):bS(h,n.type,n.memoizedProps,n):bn||cf(h,n.type,n.stateNode):n.stateNode=pg(h,f,n.memoizedProps):o!==f?(o===null?(i=c.stateNode,i===null||Ft||uf(i)):mg(o),f===null?bn||cf(h,n.type,n.stateNode):pg(h,f,n.memoizedProps)):f===null&&n.stateNode!==null&&Su(n,n.memoizedProps,c.memoizedProps));break}case 27:if(Jt){An(i,n,o),On(n),f&512&&(Ft||c===null||wn(c,c.return)),c!==null&&f&4&&Su(n,n.memoizedProps,c.memoizedProps);break}case 5:if(h=ji,ji=!1,An(i,n,o),ji=h,On(n),f&512&&(Ft||c===null||wn(c,c.return)),Qt){if(n.flags&32){i=n.stateNode;try{tg(i),zn=!0}catch(ge){Dt(n,n.return,ge)}}f&4&&n.stateNode!=null&&(i=n.memoizedProps,Su(n,i,c!==null?c.memoizedProps:i)),f&1024&&(wf=!0)}else Vi&&n.alternate!==null&&(n.alternate.stateNode=n.stateNode);break;case 6:if(An(i,n,o),On(n),f&4&&Qt){if(n.stateNode===null)throw Error(a(162));i=n.memoizedProps,f=c!==null?c.memoizedProps:i,o=n.stateNode;try{_x(o,f,i),zn=!0}catch(ge){Dt(n,n.return,ge)}}break;case 3:if(zn=!1,mi?(MS(),h=wi,wi=El(i.containerInfo),An(i,n,o),wi=h):An(i,n,o),On(n),f&4){if(Qt&&Rn&&c!==null&&c.memoizedState.isDehydrated)try{fS(i.containerInfo)}catch(ge){Dt(n,n.return,ge)}if(Vi){f=i.containerInfo,i=i.pendingChildren;try{og(f,i),zn=!0}catch(ge){Dt(n,n.return,ge)}}}wf&&(wf=!1,gm(n)),zn=!1;break;case 4:c=ji,ji=bn,h=Jp(),mi?(M=wi,wi=El(n.stateNode.containerInfo),An(i,n,o),On(n),wi=M):(An(i,n,o),On(n)),zn&&yo&&(kl=!0),zn=h,ji=c,f&4&&Vi&&nm(n.stateNode,n,n.stateNode.pendingChildren);break;case 12:An(i,n,o),On(n);break;case 31:An(i,n,o),On(n),f&4&&(i=n.updateQueue,i!==null&&(n.updateQueue=null,ml(n,i)));break;case 13:An(i,n,o),On(n),n.child.flags&8192&&n.memoizedState!==null!=(c!==null&&c.memoizedState!==null)&&(jl=Yn()),f&4&&(i=n.updateQueue,i!==null&&(n.updateQueue=null,ml(n,i)));break;case 22:h=n.memoizedState!==null,M=c!==null&&c.memoizedState!==null;var F=bn,K=Ft,ue=ji;bn=F||h,ji=ue||h,Ft=K||M,An(i,n,o),Ft=K,ji=ue,bn=F,On(n),f&8192&&(i=n.stateNode,i._visibility=h?i._visibility&-2:i._visibility|1,!h||c===null||M||bn||Ft||(i=Jt?2:0,o=M||Ft,c=bn,M=Ft,bn=h||bn,Ft=o,Lr(n,i),bn=c,Ft=M),Qt&&(h||!ji)&&Cu(n,h)),f&4&&(i=n.updateQueue,i!==null&&(f=i.retryQueue,f!==null&&(i.retryQueue=null,ml(n,f))));break;case 19:An(i,n,o),On(n),f&4&&(i=n.updateQueue,i!==null&&(n.updateQueue=null,ml(n,i)));break;case 30:f&512&&(Ft||c===null||wn(c,c.return)),f=Jp(),h=yo,M=(o&335544064)===o,F=n.memoizedProps,yo=M&&he(F.default,F.update)!=="none",An(i,n,o),On(n),M&&c!==null&&zn&&(n.flags|=4),yo=h,zn=f;break;case 21:break;case 7:f&512&&(Ft||c===null||wn(c,c.return)),c&&c.stateNode!==null&&kx(n,c.stateNode);default:An(i,n,o),On(n)}}function On(n){var i=n.flags;if(i&2){try{for(var o,c=n.return;c!==null;){if(tm(c)){o=c;break}c=c.return}c=null;for(var f=n.return;f!==null;){if(_u(f)){var h=f.stateNode;c===null?c=[h]:c.push(h)}if(vu(f))break;f=f.return}var M=c;if(Qt){if(o==null)throw Error(a(160));switch(o.tag){case 27:if(Jt){var F=o.stateNode,K=yu(n);fl(n,K,F,M);break}case 5:var ue=o.stateNode;o.flags&32&&(tg(ue),o.flags&=-33);var ge=yu(n);fl(n,ge,ue,M);break;case 3:case 4:var Me=o.stateNode.containerInfo,Ne=yu(n);bu(n,Ne,Me,M);break;default:throw Error(a(161))}}else Mu(n,M)}catch(gt){Dt(n,n.return,gt)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function gm(n){if(n.subtreeFlags&1024)for(n=n.child;n!==null;){var i=n;gm(i),i.tag===5&&i.flags&1024&&ox(i.stateNode),n=n.sibling}}function Vs(n,i){if(i.subtreeFlags&9270)for(i=i.child;i!==null;)vm(i,n),i=i.sibling;else cm(i)}function vm(n,i){var o=n.alternate;if(o===null)Eu(n,!1);else switch(n.tag){case 3:if(Af=qi=!1,sm(),Vs(i,n),!qi&&!kl){if(n=Xi,n!==null)for(var c=0;c<n.length;c+=3)Px(n[c],n[c+1],n[c+2]);Lx(i.containerInfo),Af=!0}Xi=null;break;case 5:Vs(i,n);break;case 4:c=qi,qi=!1,Vs(i,n),qi&&(kl=!0),qi=c;break;case 22:n.memoizedState===null&&(o.memoizedState!==null?Eu(n,!1):Vs(i,n));break;case 30:c=qi;var f=sm();qi=!1,Vs(i,n),qi&&(n.flags|=4);var h=n.memoizedProps,M=n.stateNode;i=ie(h,M),M=ie(o.memoizedProps,M);var F=he(h.default,h.update);F==="none"?o=!1:(h=o.memoizedState,o.memoizedState=null,o=n.child,$n=0,o=Ru(n,o,i,M,F,h,!0),$n!==(h===null?0:h.length)&&(n.flags|=32)),(n.flags&4)!==0&&o?(Ws(n,n.memoizedProps.onUpdate),Xi=f):f!==null&&(f.push.apply(f,Xi),Xi=f),qi=(n.flags&32)!==0?!0:c;break;default:Vs(i,n)}}function ki(n,i){if(i.subtreeFlags&8772)for(i=i.child;i!==null;)um(n,i.alternate,i),i=i.sibling}function Lr(n,i){for(n=n.child;n!==null;){var o=n,c=i;switch(o.tag){case 0:case 11:case 14:case 15:Pr(4,o,o.return),Lr(o,c);break;case 1:wn(o,o.return);var f=o.stateNode;typeof f.componentWillUnmount=="function"&&Qp(o,o.return,f),Lr(o,c);break;case 27:Jt&&(c&2)!==0&&xg(o.stateNode,o.type,o.memoizedProps);case 5:wn(o,o.return),o.tag!==5&&o.tag!==27||ao(o),Lr(o,c);break;case 6:ao(o);break;case 26:wn(o,o.return),mi&&(f=o.stateNode,o.memoizedState!==null||f===null||Ft||uf(f)),Lr(o,c);break;case 22:o.memoizedState===null&&Lr(o,c);break;case 30:wn(o,o.return),Lr(o,c);break;case 7:wn(o,o.return);default:Lr(o,c)}n=n.sibling}}function Ti(n,i,o){for(o=(i.subtreeFlags&8772)!==0?o:o&-2,i=i.child;i!==null;){var c=i.alternate,f=n,h=i,M=h.flags,F=(o&1)!==0;switch(h.tag){case 0:case 11:case 15:Ti(f,h,o),ro(4,h);break;case 1:if(Ti(f,h,o),c=h,f=c.stateNode,typeof f.componentDidMount=="function")try{f.componentDidMount()}catch(ge){Dt(c,c.return,ge)}if(c=h,f=c.updateQueue,f!==null){var K=c.stateNode;try{var ue=f.shared.hiddenCallbacks;if(ue!==null)for(f.shared.hiddenCallbacks=null,f=0;f<ue.length;f++)ze(ue[f],K)}catch(ge){Dt(c,c.return,ge)}}F&&M&64&&Kp(h),zi(h,h.return);break;case 27:Jt&&(o&2)!==0&&im(h);case 5:h.tag!==5&&h.tag!==27||em(h),Ti(f,h,o),F&&c===null&&M&4&&xu(h),zi(h,h.return);break;case 6:em(h);break;case 26:mi&&(K=h.stateNode,h.memoizedState!==null||K===null||bn||cf(El(K.ownerDocument),h.type,K)),Ti(f,h,o),F&&c===null&&M&4&&xu(h),zi(h,h.return);break;case 12:Ti(f,h,o);break;case 31:Ti(f,h,o),F&&M&4&&hm(f,h);break;case 13:Ti(f,h,o),F&&M&4&&pm(f,h);break;case 22:h.memoizedState===null&&Ti(f,h,o),zi(h,h.return);break;case 30:Ti(f,h,o),zi(h,h.return);break;case 7:zi(h,h.return);default:Ti(f,h,o)}i=i.sibling}}function Iu(n,i){var o=null;n!==null&&n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),n=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(n=i.memoizedState.cachePool.pool),n!==o&&(n!=null&&n.refCount++,o!=null&&Fe(o))}function Du(n,i){n=null,i.alternate!==null&&(n=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==n&&(i.refCount++,n!=null&&Fe(n))}function pi(n,i,o,c){var f=(o&335544064)===o;if(i.subtreeFlags&(f?10262:10256))for(i=i.child;i!==null;)_m(n,i,o,c),i=i.sibling;else f&&lm(i)}function _m(n,i,o,c){var f=(o&335544064)===o;f&&i.alternate===null&&i.return!==null&&i.return.alternate!==null&&hl(i);var h=i.flags;switch(i.tag){case 0:case 11:case 15:pi(n,i,o,c),h&2048&&ro(9,i);break;case 1:pi(n,i,o,c);break;case 3:pi(n,i,o,c),f&&Qt&&Af&&Ix(n.containerInfo),h&2048&&(n=null,i.alternate!==null&&(n=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==n&&(i.refCount++,n!=null&&Fe(n)));break;case 12:if(h&2048){pi(n,i,o,c),n=i.stateNode;try{var M=i.memoizedProps,F=M.id,K=M.onPostCommit;typeof K=="function"&&K(F,i.alternate===null?"mount":"update",n.passiveEffectDuration,-0)}catch(ue){Dt(i,i.return,ue)}}else pi(n,i,o,c);break;case 31:pi(n,i,o,c);break;case 13:pi(n,i,o,c);break;case 23:break;case 22:M=i.stateNode,F=i.alternate,i.memoizedState!==null?(f&&F!==null&&F.memoizedState===null&&hl(F),M._visibility&2?pi(n,i,o,c):oo(n,i)):(f&&F!==null&&F.memoizedState!==null&&hl(i),M._visibility&2?pi(n,i,o,c):(M._visibility|=2,Gs(n,i,o,c,(i.subtreeFlags&10256)!==0||!1))),h&2048&&Iu(F,i);break;case 24:pi(n,i,o,c),h&2048&&Du(i.alternate,i);break;case 30:f&&(f=i.alternate,f!==null&&(Bi(f.child,!0),Bi(i.child,!0))),pi(n,i,o,c);break;default:pi(n,i,o,c)}}function Gs(n,i,o,c,f){for(f=f&&((i.subtreeFlags&10256)!==0||!1),i=i.child;i!==null;){var h=n,M=i,F=o,K=c,ue=M.flags;switch(M.tag){case 0:case 11:case 15:Gs(h,M,F,K,f),ro(8,M);break;case 23:break;case 22:var ge=M.stateNode;M.memoizedState!==null?ge._visibility&2?Gs(h,M,F,K,f):oo(h,M):(ge._visibility|=2,Gs(h,M,F,K,f)),f&&ue&2048&&Iu(M.alternate,M);break;case 24:Gs(h,M,F,K,f),f&&ue&2048&&Du(M.alternate,M);break;default:Gs(h,M,F,K,f)}i=i.sibling}}function oo(n,i){if(i.subtreeFlags&10256)for(i=i.child;i!==null;){var o=n,c=i,f=c.flags;switch(c.tag){case 22:oo(o,c),f&2048&&Iu(c.alternate,c);break;case 24:oo(o,c),f&2048&&Du(c.alternate,c);break;default:oo(o,c)}i=i.sibling}}function Ir(n,i,o){if(n.subtreeFlags&gs)for(n=n.child;n!==null;)xm(n,i,o),n=n.sibling}function xm(n,i,o){switch(n.tag){case 26:if(Ir(n,i,o),n.flags&gs)if(n.memoizedState!==null)TS(o,wi,n.memoizedState,n.memoizedProps);else{var c=n.stateNode,f=n.type;n=n.memoizedProps,((i&335544128)===i||sf(f,n))&&eg(o,c,f,n)}break;case 5:Ir(n,i,o),n.flags&gs&&(c=n.stateNode,f=n.type,n=n.memoizedProps,((i&335544128)===i||sf(f,n))&&eg(o,c,f,n));break;case 3:case 4:mi?(c=wi,wi=El(n.stateNode.containerInfo),Ir(n,i,o),wi=c):Ir(n,i,o);break;case 22:n.memoizedState===null&&(c=n.alternate,c!==null&&c.memoizedState!==null?(c=gs,gs=16777216,Ir(n,i,o),gs=c):Ir(n,i,o));break;case 30:(n.flags&gs)!==0&&(c=n.memoizedProps.name,c!=null&&c!=="auto"&&(f=n.stateNode,f.paired=null,li===null&&(li=new Map),li.set(c,f))),Ir(n,i,o);break;default:Ir(n,i,o)}}function Sm(n){var i=n.alternate;if(i!==null&&(n=i.child,n!==null)){i.child=null;do i=n.sibling,n.sibling=null,n=i;while(n!==null)}}function lo(n){var i=n.deletions;if((n.flags&16)!==0){if(i!==null)for(var o=0;o<i.length;o++){var c=i[o];Mn=c,bm(c,n)}Sm(n)}if(n.subtreeFlags&10256)for(n=n.child;n!==null;)ym(n),n=n.sibling}function ym(n){switch(n.tag){case 0:case 11:case 15:lo(n),n.flags&2048&&Pr(9,n,n.return);break;case 3:lo(n);break;case 12:lo(n);break;case 22:var i=n.stateNode;n.memoizedState!==null&&i._visibility&2&&(n.return===null||n.return.tag!==13)?(i._visibility&=-3,gl(n)):lo(n);break;default:lo(n)}}function gl(n){var i=n.deletions;if((n.flags&16)!==0){if(i!==null)for(var o=0;o<i.length;o++){var c=i[o];Mn=c,bm(c,n)}Sm(n)}for(n=n.child;n!==null;){switch(i=n,i.tag){case 0:case 11:case 15:Pr(8,i,i.return),gl(i);break;case 22:o=i.stateNode,o._visibility&2&&(o._visibility&=-3,gl(i));break;default:gl(i)}n=n.sibling}}function bm(n,i){for(;Mn!==null;){var o=Mn;switch(o.tag){case 0:case 11:case 15:Pr(8,o,i);break;case 23:case 22:if(o.memoizedState!==null&&o.memoizedState.cachePool!==null){var c=o.memoizedState.cachePool.pool;c!=null&&c.refCount++}break;case 24:Fe(o.memoizedState.cache)}if(c=o.child,c!==null)c.return=o,Mn=c;else e:for(o=n;Mn!==null;){c=Mn;var f=c.sibling,h=c.return;if(dm(c),c===o){Mn=null;break e}if(f!==null){f.return=h,Mn=f;break e}Mn=h}}}function Nu(n){var i=K0(n);if(i!=null){if(typeof i.memoizedProps["data-testname"]!="string")throw Error(a(364));return i}if(n=ux(n),n===null)throw Error(a(362));return n.stateNode.current}function Uu(n,i){var o=n.tag;switch(i.$$typeof){case Hl:if(n.type===i.value)return!0;break;case Vl:e:{for(i=i.value,n=[n,0],o=0;o<n.length;){var c=n[o++],f=c.tag,h=n[o++],M=i[h];if(f!==5&&f!==26&&f!==27||!ho(c)){for(;M!=null&&Uu(c,M);)h++,M=i[h];if(h===i.length){i=!0;break e}else for(c=c.child;c!==null;)n.push(c,h),c=c.sibling}}i=!1}return i;case Gl:if((o===5||o===26||o===27)&&hx(n.stateNode,i.value))return!0;break;case Xl:if((o===5||o===6||o===26||o===27)&&(n=dx(n),n!==null&&0<=n.indexOf(i.value)))return!0;break;case Wl:if((o===5||o===26||o===27)&&(n=n.memoizedProps["data-testname"],typeof n=="string"&&n.toLowerCase()===i.value.toLowerCase()))return!0;break;default:throw Error(a(365))}return!1}function Fu(n){switch(n.$$typeof){case Hl:return"<"+(_(n.value)||"Unknown")+">";case Vl:return":has("+(Fu(n)||"")+")";case Gl:return'[role="'+n.value+'"]';case Xl:return'"'+n.value+'"';case Wl:return'[data-testname="'+n.value+'"]';default:throw Error(a(365))}}function Mm(n,i){var o=[];n=[n,0];for(var c=0;c<n.length;){var f=n[c++],h=f.tag,M=n[c++],F=i[M];if(h!==5&&h!==26&&h!==27||!ho(f)){for(;F!=null&&Uu(f,F);)M++,F=i[M];if(M===i.length)o.push(f);else for(f=f.child;f!==null;)n.push(f,M),f=f.sibling}}return o}function Ou(n,i){if(!fo)throw Error(a(363));n=Nu(n),n=Mm(n,i),i=[],n=Array.from(n);for(var o=0;o<n.length;){var c=n[o++],f=c.tag;if(f===5||f===26||f===27)ho(c)||i.push(c.stateNode);else for(c=c.child;c!==null;)n.push(c),c=c.sibling}return i}function ii(){return(xt&2)!==0&&Mt!==0?Mt&-Mt:nt.T!==null?pe():J0()}function Em(){if(ui===0)if((Mt&536870912)===0||mt){var n=wl;wl<<=1,(wl&3932160)===0&&(wl=262144),ui=n}else ui=536870912;return n=Pn.current,n!==null&&(n.flags|=32),ui}function Ws(n,i){if(i!=null){var o=n.stateNode,c=o.ref;c===null&&(c=o.ref=ig(ie(n.memoizedProps,o))),da===null&&(da=[]),da.push(i.bind(null,c))}}function qn(n,i,o){(n===Wt&&(zt===2||zt===9)||n.cancelPendingCommit!==null)&&(Xs(n,0),Dr(n,Mt,ui,!1)),U(n,o),((xt&2)===0||n!==Wt)&&(n===Wt&&((xt&2)===0&&(vs|=o),rn===4&&Dr(n,Mt,ui,!1)),Be(n))}function Tm(n,i,o){if((xt&6)!==0)throw Error(a(327));var c=!o&&(i&127)===0&&(i&n.expiredLanes)===0||R(n,i),f=c?T0(n,i):Bu(n,i,!0),h=c;do{if(f===0){ca&&!c&&Dr(n,i,0,!1);break}else{if(o=n.current.alternate,h&&!M0(o)){f=Bu(n,i,!1),h=!1;continue}if(f===2){if(h=i,n.errorRecoveryDisabledLanes&h)var M=0;else M=n.pendingLanes&-536870913,M=M!==0?M:M&536870912?536870912:0;if(M!==0){i=M;e:{var F=n;f=Mo;var K=Rn&&F.current.memoizedState.isDehydrated;if(K&&(Xs(F,M).flags|=256),M=Bu(F,M,!1),M!==2&&M!==6){if(Rf&&!K){F.errorRecoveryDisabledLanes|=h,vs|=h,f=4;break e}h=Kn,Kn=f,h!==null&&(Kn===null?Kn=h:Kn.push.apply(Kn,h))}f=M}if(h=!1,f!==2)continue}}if(f===1){Xs(n,0),Dr(n,i,0,!0);break}e:{switch(c=n,h=f,h){case 0:case 1:throw Error(a(345));case 4:if((i&4194048)!==i&&(i&62914560)!==i)break;case 6:Dr(c,i,ui,!kr);break e;case 2:Kn=null;break;case 3:case 5:break;default:throw Error(a(329))}if((i&62914560)===i&&(f=jl+300-Yn(),10<f)){if(Dr(c,i,ui,!kr),g(c,0,!0)!==0)break e;Yi=i,c.timeoutHandle=$0(wm.bind(null,c,o,Kn,ql,Pf,i,ui,vs,ua,kr,h,"Throttled",-0,0),f);break e}wm(c,o,Kn,ql,Pf,i,ui,vs,ua,kr,h,null,-0,0)}}break}while(!0);Be(n)}function wm(n,i,o,c,f,h,M,F,K,ue,ge,Me,Ne,gt){n.timeoutHandle=ls;var Pt=i.subtreeFlags,Gr=(h&335544064)===h;if(Me=null,(Gr||Pt&8192||(Pt&16785408)===16785408)&&(Me=rx(),li=null,xm(i,h,Me),Gr&&sx(Me,n.containerInfo),Pt=(h&62914560)===h?jl-Yn():(h&4194048)===h?Pg-Yn():0,Pt=ax(Me,Pt),Pt!==null)){Yi=h,n.cancelPendingCommit=Pt(Um.bind(null,n,i,h,o,c,f,M,F,K,ue,ge,Me,null,Ne,gt)),Dr(n,h,M,!ue);return}Um(n,i,h,o,c,f,M,F,K,ue,ge,Me)}function M0(n){for(var i=n;;){var o=i.tag;if((o===0||o===11||o===15)&&i.flags&16384&&(o=i.updateQueue,o!==null&&(o=o.stores,o!==null)))for(var c=0;c<o.length;c++){var f=o[c],h=f.getSnapshot;f=f.value;try{if(!oi(h(),f))return!1}catch{return!1}}if(o=i.child,i.subtreeFlags&16384&&o!==null)o.return=i,i=o;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Dr(n,i,o,c){i=L(n,i),i&=~Cf,i&=~vs,n.suspendedLanes|=i,n.pingedLanes&=~i,c&&(n.warmLanes|=i),c=n.expirationTimes;for(var f=i;0<f;){var h=31-si(f),M=1<<h;c[h]=-1,f&=~M}o!==0&&C(n,o,i)}function Am(){return(xt&6)===0?(z(0),!1):!0}function zu(){if(St!==null){if(zt===0)var n=St.return;else n=St,pr=cs=null,xn(n),sa=null,xo=0,n=St;for(;n!==null;)Zp(n.alternate,n),n=n.return;St=null}}function Xs(n,i){var o=n.timeoutHandle;return o!==ls&&(n.timeoutHandle=ls,Z0(o)),o=n.cancelPendingCommit,o!==null&&(n.cancelPendingCommit=null,o()),Yi=0,zu(),Wt=n,St=o=ur(n.current,null),Mt=i,zt=0,ci=null,kr=!1,ca=R(n,i),Rf=!1,ua=ui=Cf=vs=Hr=rn=0,Kn=Mo=null,Pf=!1,gr=L(n,i),ss(),o}function Rm(n,i){ut=null,nt.H=zl,i===ra||i===Dl?(i=$a(),zt=3):i===Sf?(i=$a(),zt=4):zt=i===Ef?8:i!==null&&typeof i=="object"&&typeof i.then=="function"?6:1,ci=i,St===null&&(rn=1,rl(n,We(i,n.current)))}function Cm(){var n=Pn.current;return n===null?!0:(Mt&4194048)===Mt?Vn===null:(Mt&62914560)===Mt||(Mt&536870912)!==0?n===Vn:!1}function Pm(){var n=nt.H;return nt.H=zl,n===null?zl:n}function Lm(){var n=nt.A;return nt.A=VS,n}function vl(){rn=4,kr||(Mt&4194048)!==Mt&&Pn.current!==null||(ca=!0),(Hr&134217727)===0&&(vs&134217727)===0||Wt===null||Dr(Wt,Mt,ui,!1)}function Bu(n,i,o){var c=xt;xt|=2;var f=Pm(),h=Lm();(Wt!==n||Mt!==i)&&(ql=null,Xs(n,i)),i=!1;var M=rn;e:do try{if(zt!==0&&St!==null){var F=St,K=ci;switch(zt){case 8:zu(),M=6;break e;case 3:case 2:case 9:case 6:Pn.current===null&&(i=!0);var ue=zt;if(zt=0,ci=null,js(n,F,K,ue),o&&ca){M=0;break e}break;default:ue=zt,zt=0,ci=null,js(n,F,K,ue)}}E0(),M=rn;break}catch(ge){Rm(n,ge)}while(!0);return i&&n.shellSuspendCounter++,pr=cs=null,xt=c,nt.H=f,nt.A=h,St===null&&(Wt=null,Mt=0,ss()),M}function E0(){for(;St!==null;)Im(St)}function T0(n,i){var o=xt;xt|=2;var c=Pm(),f=Lm();Wt!==n||Mt!==i?(ql=null,Eo=Yn()+500,Xs(n,i)):ca=R(n,i);e:do try{if(zt!==0&&St!==null){i=St;var h=ci;t:switch(zt){case 1:zt=0,ci=null,js(n,i,h,1);break;case 2:case 9:if(Ya(h)){zt=0,ci=null,Dm(i);break}i=function(){zt!==2&&zt!==9||Wt!==n||(zt=7),Be(n)},h.then(i,i);break e;case 3:zt=7;break e;case 4:zt=5;break e;case 7:Ya(h)?(zt=0,ci=null,Dm(i)):(zt=0,ci=null,js(n,i,h,7));break;case 5:var M=null;switch(St.tag){case 26:M=St.memoizedState;case 5:case 27:var F=St,K=F.type,ue=F.pendingProps;if(M?vg(M):Jm(F.stateNode,K,ue)){zt=0,ci=null;var ge=F.sibling;if(ge!==null)St=ge;else{var Me=F.return;Me!==null?(St=Me,_l(Me)):St=null}break t}}zt=0,ci=null,js(n,i,h,5);break;case 6:zt=0,ci=null,js(n,i,h,6);break;case 8:zu(),rn=6;break e;default:throw Error(a(462))}}w0();break}catch(Ne){Rm(n,Ne)}while(!0);return pr=cs=null,nt.H=c,nt.A=f,xt=o,St!==null?0:(Wt=null,Mt=0,ss(),rn)}function w0(){for(;St!==null&&!CS();)Im(St)}function Im(n){var i=Xp(n.alternate,n,gr);n.memoizedProps=n.pendingProps,i===null?_l(n):St=i}function Dm(n){var i=n,o=i.alternate;switch(i.tag){case 15:case 0:i=zp(o,i,i.pendingProps,i.type,void 0,Mt);break;case 11:i=zp(o,i,i.pendingProps,i.type.render,i.ref,Mt);break;case 5:xn(i);var c=i;Rn&&c===yn&&(mt?(Qe(c),c.tag===5&&c.stateNode!=null&&(Kt=c.stateNode)):(Qe(c),mt=!0));default:Zp(o,i),i=St=Bm(i,gr),i=Xp(o,i,gr)}n.memoizedProps=n.pendingProps,i===null?_l(n):St=i}function js(n,i,o,c){pr=cs=null,xn(i),sa=null,xo=0;var f=i.return;try{if(m0(n,f,i,o,Mt)){rn=1,rl(n,We(o,n.current)),St=null;return}}catch(h){if(f!==null)throw St=f,h;rn=1,rl(n,We(o,n.current)),St=null;return}i.flags&32768?(mt||c===1?n=!0:ca||(Mt&536870912)!==0?n=!1:(kr=n=!0,(c===2||c===9||c===3||c===6)&&(c=Pn.current,c!==null&&c.tag===13&&(c.flags|=16384))),Nm(i,n)):_l(i)}function _l(n){var i=n;do{if((i.flags&32768)!==0){Nm(i,kr);return}n=i.return;var o=x0(i.alternate,i,gr);if(o!==null){St=o;return}if(i=i.sibling,i!==null){St=i;return}St=i=n}while(i!==null);rn===0&&(rn=5)}function Nm(n,i){do{var o=S0(n.alternate,n);if(o!==null){o.flags&=32767,St=o;return}if(o=n.return,o!==null&&(o.flags|=32768,o.subtreeFlags=0,o.deletions=null),!i&&(n=n.sibling,n!==null)){St=n;return}St=n=o}while(n!==null);rn=6,St=null}function Um(n,i,o,c,f,h,M,F,K,ue,ge,Me){n.cancelPendingCommit=null;do co();while(tn!==0);if((xt&6)!==0)throw Error(a(327));if(i!==null){if(i===n.current)throw Error(a(177));n===Wt&&(St=Wt=null,Mt=0),_s=i,Ai=n,Yi=o,If=f,Lg=c,A0(n,i,o,M,F,K,Me)}}function A0(n,i,o,c,f,h,M){var F=i.lanes|i.childLanes;if(Lf=F,F|=yf,H(n,o,F,c,f,h),da=null,(o&335544064)===o?(ha=_e(n),c=10262):(ha=null,c=10256),(i.subtreeFlags&c)!==0||(i.flags&c)!==0?(n.callbackNode=null,n.callbackPriority=0,D0(hf,function(){return Gu(),null})):(n.callbackNode=null,n.callbackPriority=0),Bl=!1,c=(i.flags&13878)!==0,(i.subtreeFlags&13878)!==0||c){c=nt.T,nt.T=null,f=dr(),Sn(2),h=xt,xt|=4;try{y0(n,i,o)}finally{xt=h,Sn(f),nt.T=c}}tn=1,Bl?fa=Ux(M,n.containerInfo,ha,ku,Hu,C0,Vu,Gu,R0,null,null):(ku(),Hu(),Vu())}function R0(n){if(tn!==0){var i=Ai.onRecoverableError;i(n,{componentStack:null})}}function C0(){tn===3&&(tn=0,vm(_s,Ai),tn=4)}function ku(){if(tn===1){tn=0;var n=Ai,i=_s,o=Yi,c=(i.flags&13878)!==0;if((i.subtreeFlags&13878)!==0||c){c=nt.T,nt.T=null;var f=dr();Sn(2);var h=xt;xt|=4;try{yo=kl=!1,mm(i,n,o),q0(n.containerInfo)}finally{xt=h,Sn(f),nt.T=c}}n.current=i,tn=2}}function Hu(){if(tn===2){tn=0;var n=Ai,i=_s,o=(i.flags&8772)!==0;if((i.subtreeFlags&8772)!==0||o){o=nt.T,nt.T=null;var c=dr();Sn(2);var f=xt;xt|=4;try{um(n,i.alternate,i)}finally{xt=f,Sn(c),nt.T=o}}tn=3}}function Vu(){if(tn===4||tn===3){tn=0;var n=fa;fa=null,PS();var i=Ai,o=_s,c=Yi,f=Lg,h=(c&335544064)===c?10262:10256;if((o.subtreeFlags&h)!==0||(o.flags&h)!==0?tn=5:(tn=0,_s=Ai=null,Fm(i,i.pendingLanes)),h=i.pendingLanes,h===0&&(Vr=null),q(c),o=o.stateNode,ai&&typeof ai.onCommitFiberRoot=="function")try{ai.onCommitFiberRoot(po,o,void 0,(o.current.flags&128)===128)}catch{}if(f!==null){o=nt.T,h=dr(),Sn(2),nt.T=null;try{for(var M=i.onRecoverableError,F=0;F<f.length;F++){var K=f[F];M(K.value,{componentStack:K.stack})}}finally{nt.T=o,Sn(h)}}if(f=da,M=ha,ha=null,f!==null&&(da=null,M===null&&(M=[]),n!==null))for(K=0;K<f.length;K++)o=(0,f[K])(M),o!==void 0&&Ox(n,o);(Yi&3)!==0&&co(),Be(i),h=i.pendingLanes,(c&261930)!==0&&(h&42)!==0?i===Yl?To++:(To=0,Yl=i):(To=0,Yl=null),Rn&&mS(),z(0)}}function Fm(n,i){(n.pooledCacheLanes&=i)===0&&(i=n.pooledCache,i!=null&&(n.pooledCache=null,Fe(i)))}function co(){return fa!==null&&(Fx(fa),fa=null),ku(),Hu(),Vu(),Gu()}function Gu(){if(tn!==5)return!1;var n=Ai,i=Lf;Lf=0;var o=q(Yi),c=32>o?32:o;o=nt.T;var f=dr();try{Sn(c),nt.T=null,c=If,If=null;var h=Ai,M=Yi;if(tn=0,_s=Ai=null,Yi=0,(xt&6)!==0)throw Error(a(331));var F=xt;if(xt|=4,ym(h.current),_m(h,h.current,M,c),xt=F,z(0,!1),ai&&typeof ai.onPostCommitFiberRoot=="function")try{ai.onPostCommitFiberRoot(po,h)}catch{}return!0}finally{Sn(f),nt.T=o,Fm(n,i)}}function Om(n,i,o){i=We(o,i),i=au(n.stateNode,i,2),n=J(n,i,2),n!==null&&(U(n,2),Be(n))}function Dt(n,i,o){if(n.tag===3)Om(n,n,o);else for(;i!==null;){if(i.tag===3){Om(i,n,o);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(Vr===null||!Vr.has(c))){n=We(o,n),o=Pp(2),c=J(i,o,2),c!==null&&(Lp(o,c,i,n),U(c,2),Be(c));break}}i=i.return}}function Wu(n,i,o){var c=n.pingCache;if(c===null){c=n.pingCache=new GS;var f=new Set;c.set(i,f)}else f=c.get(i),f===void 0&&(f=new Set,c.set(i,f));f.has(o)||(Rf=!0,f.add(o),n=P0.bind(null,n,i,o),i.then(n,n))}function P0(n,i,o){var c=n.pingCache;c!==null&&c.delete(i),n.pingedLanes|=n.suspendedLanes&o,n.warmLanes&=~o,Wt===n&&(Mt&o)===o&&((rn===4||rn===3&&(Mt&62914560)===Mt&&300>Yn()-jl)&&(xt&2)===0?Xs(n,0):Cf|=o,ua===Mt&&(ua=0)),Be(n)}function zm(n,i){i===0&&(i=N()),n=or(n,i),n!==null&&(U(n,i),Be(n))}function L0(n){var i=n.memoizedState,o=0;i!==null&&(o=i.retryLane),zm(n,o)}function I0(n,i){var o=0;switch(n.tag){case 31:case 13:var c=n.stateNode,f=n.memoizedState;f!==null&&(o=f.retryLane);break;case 19:c=n.stateNode;break;case 22:c=n.stateNode._retryCache;break;default:throw Error(a(314))}c!==null&&c.delete(i),zm(n,o)}function D0(n,i){return Rl(n,i)}function N0(n,i,o,c){this.tag=n,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Xu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function ur(n,i){var o=n.alternate;return o===null?(o=t(n.tag,i,n.key,n.mode),o.elementType=n.elementType,o.type=n.type,o.stateNode=n.stateNode,o.alternate=n,n.alternate=o):(o.pendingProps=i,o.type=n.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=n.flags&1206910976,o.childLanes=n.childLanes,o.lanes=n.lanes,o.child=n.child,o.memoizedProps=n.memoizedProps,o.memoizedState=n.memoizedState,o.updateQueue=n.updateQueue,i=n.dependencies,o.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},o.sibling=n.sibling,o.index=n.index,o.ref=n.ref,o.refCleanup=n.refCleanup,o}function Bm(n,i){n.flags&=1206910978;var o=n.alternate;return o===null?(n.childLanes=0,n.lanes=i,n.child=null,n.subtreeFlags=0,n.memoizedProps=null,n.memoizedState=null,n.updateQueue=null,n.dependencies=null,n.stateNode=null):(n.childLanes=o.childLanes,n.lanes=o.lanes,n.child=o.child,n.subtreeFlags=0,n.deletions=null,n.memoizedProps=o.memoizedProps,n.memoizedState=o.memoizedState,n.updateQueue=o.updateQueue,n.type=o.type,i=o.dependencies,n.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),n}function xl(n,i,o,c,f,h){var M=0;if(c=n,typeof c=="function")Xu(c)&&(M=1);else if(typeof c=="string")M=mi&&Jt?dg(n,o,Cn.current)?26:Sg(n)?27:5:mi?dg(n,o,Cn.current)?26:5:Jt&&Sg(n)?27:5;else e:switch(c){case tf:return n=t(31,o,i,f),n.elementType=tf,n.lanes=h,n;case Ys:return os(o.children,f,h,i);case jm:M=8,f|=24;break;case Zu:return n=t(12,o,i,f|2),n.elementType=Zu,n.lanes=h,n;case Qu:return n=t(13,o,i,f),n.elementType=Qu,n.lanes=h,n;case Ju:return n=t(19,o,i,f),n.elementType=Ju,n.lanes=h,n;case z0:case nf:return n=f|32,n=t(30,o,i,n),n.elementType=nf,n.lanes=h,n.stateNode={autoName:null,paired:null,clones:null,ref:null},n;default:if(typeof c=="object"&&c!==null)switch(c.$$typeof){case fr:M=10;break e;case qm:M=9;break e;case Ku:M=11;break e;case ef:M=14;break e;case Nr:M=16,c=null;break e}M=29,o=Error(a(130,n===null?"null":typeof n,"")),c=null}return i=t(M,o,i,f),i.elementType=n,i.type=c,i.lanes=h,i}function os(n,i,o,c){return n=t(7,n,c,i),n.lanes=o,n}function ju(n,i,o){return n=t(6,n,null,i),n.lanes=o,n}function km(n){var i=t(18,null,null,0);return i.stateNode=n,i}function qu(n,i,o){return i=t(4,n.children!==null?n.children:[],n.key,i),i.lanes=o,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function U0(n,i,o,c,f,h,M,F,K){this.tag=1,this.containerInfo=n,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=ls,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=I(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=I(0),this.hiddenUpdates=I(null),this.identifierPrefix=c,this.onUncaughtError=f,this.onCaughtError=h,this.onRecoverableError=M,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=K,this.transitionTypes=null,this.incompleteTransitions=new Map}function Hm(n,i,o,c,f,h,M,F,K,ue,ge,Me){return n=new U0(n,i,o,M,K,ue,ge,Me,F),i=1,h===!0&&(i|=24),h=t(3,null,null,i),n.current=h,h.stateNode=n,i=be(),i.refCount++,n.pooledCache=i,i.refCount++,h.memoizedState={element:c,isDehydrated:o,cache:i},Ja(h),n}function Vm(n){return n?(n=Qs,n):Qs}function Gm(n){var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(a(188)):(n=Object.keys(n).join(","),Error(a(268,n)));return n=u(i),n=n!==null?p(n):null,n===null?null:uo(n.stateNode)}function Wm(n,i,o,c,f,h){f=Vm(f),c.context===null?c.context=f:c.pendingContext=f,c=G(i),c.payload={element:o},h=h===void 0?null:h,h!==null&&(c.callback=h),o=J(n,c,i),o!==null&&(qn(o,n,i),te(o,n,i))}function Xm(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var o=n.retryLane;n.retryLane=o!==0&&o<i?o:i}}function Yu(n,i){Xm(n,i),(n=n.alternate)&&Xm(n,i)}var _t={},F0=$t,ri=jS,$u=Object.assign,O0=Symbol.for("react.element"),Sl=Symbol.for("react.transitional.element"),qs=Symbol.for("react.portal"),Ys=Symbol.for("react.fragment"),jm=Symbol.for("react.strict_mode"),Zu=Symbol.for("react.profiler"),qm=Symbol.for("react.consumer"),fr=Symbol.for("react.context"),Ku=Symbol.for("react.forward_ref"),Qu=Symbol.for("react.suspense"),Ju=Symbol.for("react.suspense_list"),ef=Symbol.for("react.memo"),Nr=Symbol.for("react.lazy"),tf=Symbol.for("react.activity"),z0=Symbol.for("react.legacy_hidden"),B0=Symbol.for("react.memo_cache_sentinel"),nf=Symbol.for("react.view_transition"),k0=Symbol.for("react.recoverable"),Ym=Symbol.iterator,$m=Symbol.for("react.optimistic_key"),H0=Symbol.for("react.client.reference"),yl=Array.isArray,nt=F0.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,V0=e.rendererVersion,G0=e.rendererPackageName,Zm=e.extraDevToolsConfig,uo=e.getPublicInstance,W0=e.getRootHostContext,X0=e.getChildHostContext,j0=e.prepareForCommit,q0=e.resetAfterCommit,Y0=e.createInstance;e.cloneMutableInstance;var rf=e.appendInitialChild,Km=e.finalizeInitialChildren,bl=e.shouldSetTextContent,Qm=e.createTextInstance;e.cloneMutableTextInstance;var $0=e.scheduleTimeout,Z0=e.cancelTimeout,ls=e.noTimeout,Hi=e.isPrimaryRenderer;e.warnsIfNotActing;var Qt=e.supportsMutation,Vi=e.supportsPersistence,Rn=e.supportsHydration,K0=e.getInstanceFromNode;e.beforeActiveInstanceBlur;var Q0=e.preparePortalMount;e.prepareScopeUpdate,e.getInstanceFromScope;var Sn=e.setCurrentUpdatePriority,dr=e.getCurrentUpdatePriority,J0=e.resolveUpdatePriority;e.trackSchedulerEvent,e.resolveEventType,e.resolveEventTimeStamp;var ex=e.shouldAttemptEagerTransition,tx=e.detachDeletedInstance;e.requestPostPaintCallback;var nx=e.maySuspendCommit,ix=e.maySuspendCommitOnUpdate,sf=e.maySuspendCommitInSyncRender,Jm=e.preloadInstance,rx=e.startSuspendingCommit,eg=e.suspendInstance,sx=e.suspendOnActiveViewTransition,ax=e.waitForCommitToBeReady;e.getSuspendedCommitReason;var $s=e.NotPendingTransition,hr=e.HostTransitionContext,ox=e.resetFormInstance;e.bindToConsole;var lx=e.supportsMicrotasks,cx=e.scheduleMicrotask,fo=e.supportsTestSelectors,ux=e.findFiberRoot,fx=e.getBoundingRect,dx=e.getTextContent,ho=e.isHiddenSubtree,hx=e.matchAccessibilityRole,px=e.setFocusIfFocusable,mx=e.setupIntersectionObserver,gx=e.appendChild,vx=e.appendChildToContainer,_x=e.commitTextUpdate,xx=e.commitMount,Sx=e.commitUpdate,yx=e.insertBefore,bx=e.insertInContainerBefore,Mx=e.removeChild,Ex=e.removeChildFromContainer,tg=e.resetTextContent,Tx=e.hideInstance,wx=e.hideTextInstance,Ax=e.unhideInstance,Rx=e.unhideTextInstance,ng=e.applyViewTransitionName,Cx=e.restoreViewTransitionName,Px=e.cancelViewTransitionName,Lx=e.cancelRootViewTransitionName,Ix=e.restoreRootViewTransitionName;e.cloneRootViewTransitionContainer,e.removeRootViewTransitionClone;var af=e.measureInstance;e.measureClonedInstance;var Ml=e.wasInstanceInViewport,Dx=e.hasInstanceChanged,Nx=e.hasInstanceAffectedParent,Ux=e.startViewTransition;e.startGestureTransition;var Fx=e.stopViewTransition,Ox=e.addViewTransitionFinishedListener;e.getCurrentGestureOffset;var ig=e.createViewTransitionInstance,zx=e.clearContainer,Bx=e.createFragmentInstance,kx=e.updateFragmentInstanceFiber,rg=e.commitNewChildToFragmentInstance,Hx=e.deleteChildFromFragmentInstance,Vx=e.cloneInstance,sg=e.createContainerChildSet,ag=e.appendChildToContainerChildSet,Gx=e.finalizeContainerChildren,og=e.replaceContainerChildren,lg=e.cloneHiddenInstance,cg=e.cloneHiddenTextInstance,of=e.isSuspenseInstancePending,lf=e.isSuspenseInstanceFallback,Wx=e.getSuspenseInstanceFallbackErrorDetails,Xx=e.registerSuspenseInstanceRetry,jx=e.canHydrateFormStateMarker,qx=e.isFormStateMarkerMatching,ug=e.getNextHydratableSibling,Yx=e.getNextHydratableSiblingAfterSingleton,$x=e.getFirstHydratableChild,Zx=e.getFirstHydratableChildWithinContainer,Kx=e.getFirstHydratableChildWithinActivityInstance,Qx=e.getFirstHydratableChildWithinSuspenseInstance,Jx=e.getFirstHydratableChildWithinSingleton,eS=e.canHydrateInstance,tS=e.canHydrateTextInstance,nS=e.canHydrateActivityInstance,iS=e.canHydrateSuspenseInstance,rS=e.hydrateInstance,sS=e.hydrateTextInstance,aS=e.hydrateActivityInstance,oS=e.hydrateSuspenseInstance,lS=e.getNextHydratableInstanceAfterActivityInstance,cS=e.getNextHydratableInstanceAfterSuspenseInstance,uS=e.commitHydratedInstance,fS=e.commitHydratedContainer,dS=e.commitHydratedActivityInstance,hS=e.commitHydratedSuspenseInstance,pS=e.finalizeHydratedChildren,mS=e.flushHydrationEvents;e.clearActivityBoundary;var gS=e.clearSuspenseBoundary;e.clearActivityBoundaryFromContainer;var vS=e.clearSuspenseBoundaryFromContainer,_S=e.hideDehydratedBoundary,xS=e.unhideDehydratedBoundary,fg=e.shouldDeleteUnhydratedTailInstances;e.diffHydratedPropsForDevWarnings,e.diffHydratedTextForDevWarnings,e.describeHydratableInstanceForDevWarnings;var SS=e.validateHydratableInstance,yS=e.validateHydratableTextInstance,mi=e.supportsResources,dg=e.isHostHoistableType,El=e.getHoistableRoot,hg=e.getResource,pg=e.acquireResource,mg=e.releaseResource,bS=e.hydrateHoistable,cf=e.mountHoistable,uf=e.unmountHoistable,gg=e.createHoistableInstance,MS=e.prepareToCommitHoistables,ES=e.mayResourceSuspendCommit,vg=e.preloadResource,TS=e.suspendResource,Jt=e.supportsSingletons,_g=e.resolveSingletonInstance,wS=e.acquireSingletonInstance,xg=e.releaseSingletonInstance,Sg=e.isHostSingletonType,Zs=e.isSingletonScope,ff=[],Ks=-1,Qs={},si=Math.clz32?Math.clz32:E,AS=Math.log,RS=Math.LN2,Tl=256,wl=262144,Al=4194304,Rl=ri.unstable_scheduleCallback,df=ri.unstable_cancelCallback,CS=ri.unstable_shouldYield,PS=ri.unstable_requestPaint,Yn=ri.unstable_now,yg=ri.unstable_ImmediatePriority,LS=ri.unstable_UserBlockingPriority,hf=ri.unstable_NormalPriority,IS=ri.unstable_IdlePriority,DS=ri.log,NS=ri.unstable_setDisableYieldValue,po=null,ai=null,US=0,oi=typeof Object.is=="function"?Object.is:Q,bg=typeof reportError=="function"?reportError:function(n){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var i=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof n=="object"&&n!==null&&typeof n.message=="string"?String(n.message):String(n),error:n});if(!window.dispatchEvent(i))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",n);return}console.error(n)},FS=Object.prototype.hasOwnProperty,pf,Mg,mf=!1,Eg=new WeakMap,Js=[],ea=0,Cl=null,mo=0,gi=[],vi=0,Ur=null,Gi=1,Wi="",Cn=x(null),go=x(null),Fr=x(null),Pl=x(null),yn=null,Kt=null,mt=!1,Or=null,_i=!1,gf=Error(a(519)),Ll=x(null),cs=null,pr=null,OS=typeof AbortController<"u"?AbortController:function(){var n=[],i=this.signal={aborted:!1,addEventListener:function(o,c){n.push(c)}};this.abort=function(){i.aborted=!0,n.forEach(function(o){return o()})}},zS=ri.unstable_scheduleCallback,BS=ri.unstable_NormalPriority,en={$$typeof:fr,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0},vo=null,ta=null,na=null,vf=!1,Il=!1,_f=!1,us=0,_o=null,xf=0,fs=0,ia=null,Tg=nt.S;nt.S=function(n,i){if(Pg=Yn(),typeof i=="object"&&i!==null&&typeof i.then=="function"&&ce(n,i),vo!==null)for(var o=ta;o!==null;)ke(o,vo),o=o.next;if(o=n.types,o!=null){for(var c=ta;c!==null;)ke(c,o),c=c.next;if(fs!==0){c=vo,c===null&&(c=vo=[]);for(var f=0;f<o.length;f++){var h=o[f];c.indexOf(h)===-1&&c.push(h)}}}Tg!==null&&Tg(n,i)};var ds=x(null),ra=Error(a(460)),Sf=Error(a(474)),Dl=Error(a(542)),Nl={then:function(){}},hs=null,sa=null,xo=0,ps=Ka(!0),wg=Ka(!1),xi=[],aa=0,yf=0,zr=!1,bf=!1,Br=x(null),Ul=x(0),Pn=x(null),Vn=null,Ln=x(0),mr=0,ut=null,kt=null,an=null,Fl=!1,oa=!1,ms=!1,Ol=0,So=0,la=null,kS=0,zl={readContext:le,use:Jo,useCallback:bt,useContext:bt,useEffect:bt,useImperativeHandle:bt,useLayoutEffect:bt,useInsertionEffect:bt,useMemo:bt,useReducer:bt,useRef:bt,useState:bt,useDebugValue:bt,useDeferredValue:bt,useTransition:bt,useSyncExternalStore:bt,useId:bt,useHostTransitionStatus:bt,useFormState:bt,useActionState:bt,useOptimistic:bt,useMemoCache:bt,useCacheRefresh:bt,useEffectEvent:bt},Ag={readContext:le,use:Jo,useCallback:function(n,i){return hn().memoizedState=[n,i===void 0?null:i],n},useContext:le,useEffect:fp,useImperativeHandle:function(n,i,o){o=o!=null?o.concat([n]):null,tl(4194308,4,mp.bind(null,i,n),o)},useLayoutEffect:function(n,i){return tl(4194308,4,n,i)},useInsertionEffect:function(n,i){tl(4,2,n,i)},useMemo:function(n,i){var o=hn();i=i===void 0?null:i;var c=n();if(ms){ne(!0);try{n()}finally{ne(!1)}}return o.memoizedState=[c,i],c},useReducer:function(n,i,o){var c=hn();if(o!==void 0){var f=o(i);if(ms){ne(!0);try{o(i)}finally{ne(!1)}}}else f=i;return c.memoizedState=c.baseState=f,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:f},c.queue=n,n=n.dispatch=p0.bind(null,ut,n),[c.memoizedState,n]},useRef:function(n){var i=hn();return n={current:n},i.memoizedState=n},useState:function(n){n=Qc(n);var i=n.queue,o=Ep.bind(null,ut,i);return i.dispatch=o,[n.memoizedState,o]},useDebugValue:tu,useDeferredValue:function(n,i){var o=hn();return nu(o,n,i)},useTransition:function(){var n=Qc(!1);return n=Sp.bind(null,ut,n.queue,!0,!1),hn().memoizedState=n,[!1,n]},useSyncExternalStore:function(n,i,o){var c=ut,f=hn();if(mt){if(o===void 0)throw Error(a(407));o=o()}else{if(o=i(),Wt===null)throw Error(a(349));(Mt&127)!==0||$h(c,i,o)}f.memoizedState=o;var h={value:o,getSnapshot:i};return f.queue=h,fp(Kh.bind(null,c,h,n),[n]),c.flags|=2048,Bs(9,{destroy:void 0},Zh.bind(null,c,h,o,i),null),o},useId:function(){var n=hn(),i=Wt.identifierPrefix;if(mt){var o=Wi,c=Gi;o=(c&~(1<<32-si(c)-1)).toString(32)+o,i="_"+i+"R_"+o,o=Ol++,0<o&&(i+="H"+o.toString(32)),i+="_"}else o=kS++,i="_"+i+"r_"+o.toString(32)+"_";return n.memoizedState=i},useHostTransitionStatus:iu,useFormState:ap,useActionState:ap,useOptimistic:function(n){var i=hn();i.memoizedState=i.baseState=n;var o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return i.queue=o,i=ru.bind(null,ut,!0,o),o.dispatch=i,[n,i]},useMemoCache:$c,useCacheRefresh:function(){return hn().memoizedState=h0.bind(null,ut)},useEffectEvent:function(n){var i=hn(),o={impl:n};return i.memoizedState=o,function(){if((xt&2)!==0)throw Error(a(440));return o.impl.apply(void 0,arguments)}}},Rg={readContext:le,use:Jo,useCallback:vp,useContext:le,useEffect:eu,useImperativeHandle:gp,useInsertionEffect:hp,useLayoutEffect:pp,useMemo:_p,useReducer:el,useRef:up,useState:function(){return el(lr)},useDebugValue:tu,useDeferredValue:function(n,i){var o=Ot();return xp(o,kt.memoizedState,n,i)},useTransition:function(){var n=el(lr)[0],i=Ot().memoizedState;return[typeof n=="boolean"?n:eo(n),i]},useSyncExternalStore:Yh,useId:bp,useHostTransitionStatus:iu,useFormState:op,useActionState:op,useOptimistic:function(n,i){var o=Ot();return ep(o,kt,n,i)},useMemoCache:$c,useCacheRefresh:Mp,useEffectEvent:dp},HS={readContext:le,use:Jo,useCallback:vp,useContext:le,useEffect:eu,useImperativeHandle:gp,useInsertionEffect:hp,useLayoutEffect:pp,useMemo:_p,useReducer:Kc,useRef:up,useState:function(){return Kc(lr)},useDebugValue:tu,useDeferredValue:function(n,i){var o=Ot();return kt===null?nu(o,n,i):xp(o,kt.memoizedState,n,i)},useTransition:function(){var n=Kc(lr)[0],i=Ot().memoizedState;return[typeof n=="boolean"?n:eo(n),i]},useSyncExternalStore:Yh,useId:bp,useHostTransitionStatus:iu,useFormState:cp,useActionState:cp,useOptimistic:function(n,i){var o=Ot();return kt!==null?ep(o,kt,n,i):(o.baseState=n,[n,o.queue.dispatch])},useMemoCache:$c,useCacheRefresh:Mp,useEffectEvent:dp},Mf={enqueueSetState:function(n,i,o){n=n._reactInternals;var c=ii(),f=G(c);f.payload=i,o!=null&&(f.callback=o),i=J(n,f,c),i!==null&&(qn(i,n,c),te(i,n,c))},enqueueReplaceState:function(n,i,o){n=n._reactInternals;var c=ii(),f=G(c);f.tag=1,f.payload=i,o!=null&&(f.callback=o),i=J(n,f,c),i!==null&&(qn(i,n,c),te(i,n,c))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var o=ii(),c=G(o);c.tag=2,i!=null&&(c.callback=i),i=J(n,c,o),i!==null&&(qn(i,n,o),te(i,n,o))}},Ef=Error(a(461)),on=!1,Tf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null},zn=!1,Bl=!1,li=null,Xi=null,$n=0,bn=!1,Ft=!1,ji=!1,wf=!1,Cg=typeof WeakSet=="function"?WeakSet:Set,Mn=null,qi=!1,yo=!1,kl=!1,Af=!1,ln=null,Zn=!1,wi=null,gs=8192,VS={getCacheForType:function(n){var i=le(en),o=i.data.get(n);return o===void 0&&(o=n(),i.data.set(n,o)),o},cacheSignal:function(){return le(en).controller.signal}},Hl=0,Vl=1,Gl=2,Wl=3,Xl=4;if(typeof Symbol=="function"&&Symbol.for){var bo=Symbol.for;Hl=bo("selector.component"),Vl=bo("selector.has_pseudo_class"),Gl=bo("selector.role"),Wl=bo("selector.test_id"),Xl=bo("selector.text")}var GS=typeof WeakMap=="function"?WeakMap:Map,xt=0,Wt=null,St=null,Mt=0,zt=0,ci=null,kr=!1,ca=!1,Rf=!1,gr=0,rn=0,Hr=0,vs=0,Cf=0,ui=0,ua=0,Mo=null,Kn=null,Pf=!1,jl=0,Pg=0,Eo=1/0,ql=null,Vr=null,tn=0,Ai=null,_s=null,Yi=0,Lf=0,If=null,Lg=null,fa=null,da=null,ha=null,To=0,Yl=null;return _t.attemptContinuousHydration=function(n){if(n.tag===13||n.tag===31){var i=or(n,67108864);i!==null&&qn(i,n,67108864),Yu(n,67108864)}},_t.attemptHydrationAtCurrentPriority=function(n){if(n.tag===13||n.tag===31){var i=ii();i=X(i);var o=or(n,i);o!==null&&qn(o,n,i),Yu(n,i)}},_t.attemptSynchronousHydration=function(n){switch(n.tag){case 3:if(n=n.stateNode,n.current.memoizedState.isDehydrated){var i=y(n.pendingLanes);if(i!==0){for(n.pendingLanes|=2,n.entangledLanes|=2;i;){var o=1<<31-si(i);n.entanglements[1]|=o,i&=~o}Be(n),(xt&6)===0&&(Eo=Yn()+500,z(0))}}break;case 31:case 13:i=or(n,2),i!==null&&qn(i,n,2),Am(),Yu(n,2)}},_t.batchedUpdates=function(n,i){return n(i)},_t.createComponentSelector=function(n){return{$$typeof:Hl,value:n}},_t.createContainer=function(n,i,o,c,f,h,M,F,K,ue){return Hm(n,i,!1,null,o,c,h,null,M,F,K,ue)},_t.createHasPseudoClassSelector=function(n){return{$$typeof:Vl,value:n}},_t.createHydrationContainer=function(n,i,o,c,f,h,M,F,K,ue,ge,Me,Ne,gt){var Pt;return n=Hm(o,c,!0,n,f,h,F,gt,K,ue,ge,Me),n.context=Vm(null),o=n.current,c=ii(),c=X(c),f=G(c),f.callback=(Pt=i)!=null?Pt:null,J(o,f,c),i=c,n.current.lanes=i,U(n,i),Be(n),n},_t.createPortal=function(n,i,o){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:qs,key:c==null?null:c===$m?$m:""+c,children:n,containerInfo:i,implementation:o}},_t.createRoleSelector=function(n){return{$$typeof:Gl,value:n}},_t.createTestNameSelector=function(n){return{$$typeof:Wl,value:n}},_t.createTextSelector=function(n){return{$$typeof:Xl,value:n}},_t.defaultOnCaughtError=function(n){console.error(n)},_t.defaultOnRecoverableError=function(n){bg(n)},_t.defaultOnUncaughtError=function(n){bg(n)},_t.deferredUpdates=function(n){var i=nt.T,o=dr();try{return Sn(32),nt.T=null,n()}finally{Sn(o),nt.T=i}},_t.discreteUpdates=function(n,i,o,c,f){var h=nt.T,M=dr();try{return Sn(2),nt.T=null,n(i,o,c,f)}finally{Sn(M),nt.T=h,xt===0&&(Eo=Yn()+500)}},_t.findAllNodes=Ou,_t.findBoundingRects=function(n,i){if(!fo)throw Error(a(363));i=Ou(n,i),n=[];for(var o=0;o<i.length;o++)n.push(fx(i[o]));for(i=n.length-1;0<i;i--){o=n[i];for(var c=o.x,f=c+o.width,h=o.y,M=h+o.height,F=i-1;0<=F;F--)if(i!==F){var K=n[F],ue=K.x,ge=ue+K.width,Me=K.y,Ne=Me+K.height;if(c>=ue&&h>=Me&&f<=ge&&M<=Ne){n.splice(i,1);break}else if(c!==ue||o.width!==K.width||Ne<h||Me>M){if(!(h!==Me||o.height!==K.height||ge<c||ue>f)){ue>c&&(K.width+=ue-c,K.x=c),ge<f&&(K.width=f-ue),n.splice(i,1);break}}else{Me>h&&(K.height+=Me-h,K.y=h),Ne<M&&(K.height=M-Me),n.splice(i,1);break}}}return n},_t.findHostInstance=Gm,_t.findHostInstanceWithNoPortals=function(n){return n=u(n),n=n!==null?m(n):null,n===null?null:uo(n.stateNode)},_t.findHostInstanceWithWarning=function(n){return Gm(n)},_t.flushPassiveEffects=co,_t.flushSyncFromReconciler=function(n){var i=xt;xt|=1;var o=nt.T,c=dr();try{if(Sn(2),nt.T=null,n)return n()}finally{Sn(c),nt.T=o,xt=i,(xt&6)===0&&z(0)}},_t.flushSyncWork=Am,_t.focusWithin=function(n,i){if(!fo)throw Error(a(363));for(n=Nu(n),i=Mm(n,i),i=Array.from(i),n=0;n<i.length;){var o=i[n++],c=o.tag;if(!ho(o)){if((c===5||c===26||c===27)&&px(o.stateNode))return!0;for(o=o.child;o!==null;)i.push(o),o=o.sibling}}return!1},_t.getFindAllNodesFailureDescription=function(n,i){if(!fo)throw Error(a(363));var o=0,c=[];n=[Nu(n),0];for(var f=0;f<n.length;){var h=n[f++],M=h.tag,F=n[f++],K=i[F];if((M!==5&&M!==26&&M!==27||!ho(h))&&(Uu(h,K)&&(c.push(Fu(K)),F++,F>o&&(o=F)),F<i.length))for(h=h.child;h!==null;)n.push(h,F),h=h.sibling}if(o<i.length){for(n=[];o<i.length;o++)n.push(Fu(i[o]));return`findAllNodes was able to match part of the selector:
  `+(c.join(" > ")+`

No matching component was found for:
  `)+n.join(" > ")}return null},_t.getPublicRootInstance=function(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 27:case 5:return uo(n.child.stateNode);default:return n.child.stateNode}},_t.injectIntoDevTools=function(){var n={bundleType:0,version:V0,rendererPackageName:G0,currentDispatcherRef:nt,reconcilerVersion:"19.3.0"};if(Zm!==null&&(n.rendererConfig=Zm),typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u")n=!1;else{var i=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(i.isDisabled||!i.supportsFiber)n=!0;else{try{po=i.inject(n),ai=i}catch{}n=!!i.checkDCE}}return n},_t.isAlreadyRendering=function(){return(xt&6)!==0},_t.observeVisibleRects=function(n,i,o,c){if(!fo)throw Error(a(363));n=Ou(n,i);var f=mx(n,o,c).disconnect;return{disconnect:function(){f()}}},_t.shouldError=function(){return null},_t.shouldSuspend=function(){return!1},_t.startHostTransition=function(n,i,o,c){if(n.tag!==5)throw Error(a(476));var f=yp(n).queue;Sp(n,f,i,$s,o===null?r:function(){var h=yp(n);return h.next===null&&(h=n.alternate.memoizedState),to(n,h.next.queue,{},ii()),o(c)})},_t.updateContainer=function(n,i,o,c){var f=i.current,h=ii();return Wm(f,h,n,i,o,c),h},_t.updateContainerSync=function(n,i,o,c){return Wm(i.current,2,n,i,o,c),2},_t},s.exports.default=s.exports,Object.defineProperty(s.exports,"__esModule",{value:!0})})(Yv)),Yv.exports}var Zv;function TA(){return Zv||(Zv=1,qv.exports=EA()),qv.exports}var wA=TA();const AA=MA(wA),Bc={};let RA=0;const Yc=s=>`${s[0].toUpperCase()}${s.slice(1)}`;function CA(s){return s in Bc}function Gh(s){return Bc[s]}function MR(s){if(typeof s=="function"){const e=`${RA++}`;return Bc[e]=s,e}else Object.assign(Bc,s)}function PA(s){const e=AA(s);return e.injectIntoDevTools(),e}const Q_=0,LA=/^three(?=[A-Z])/;function J_(s,e){const t=Yc(s),r=Gh(t);if(s!=="primitive"&&!r)throw new Error(`R3F: ${t} is not part of the THREE namespace! Did you forget to extend? See: https://docs.pmnd.rs/react-three-fiber/api/objects#using-3rd-party-objects-declaratively`);if(s==="primitive"&&!e.object)throw new Error("R3F: Primitives without 'object' are invalid!");if(e.args!==void 0&&!Array.isArray(e.args))throw new Error("R3F: The args prop must be an array!")}function IA(s,e,t){var r;return s=CA(Yc(s))?s:s.replace(LA,""),J_(s,e),s==="primitive"&&(r=e.object)!=null&&r.__r3f&&delete e.object.__r3f,Fc(e.object,t,s,e)}function DA(s){if(!s.isHidden){var e;s.props.attach&&(e=s.parent)!=null&&e.object?zc(s.parent,s):Qn(s.object)&&(s.previousVisible=s.object.visible,s.object.visible=!1),s.isHidden=!0,Zo(s)}}function e0(s){if(s.isHidden){var e;if(s.props.attach&&(e=s.parent)!=null&&e.object)Oc(s.parent,s);else if(Qn(s.object)){var t;s.object.visible=(t=s.previousVisible)!=null?t:!0}s.previousVisible=void 0,s.isHidden=!1,Zo(s)}}function Wh(s,e,t){const r=e.root.getState();if(!(!s.parent&&s.object!==r.scene)){if(!e.object){var a,l;const d=Gh(Yc(e.type));e.object=(a=e.props.object)!=null?a:new d(...(l=e.props.args)!=null?l:[]),e.object.__r3f=e}if(Ls(e.object,e.props),e.props.attach)Oc(s,e);else if(Qn(e.object)&&Qn(s.object)){const d=s.object.children.indexOf(t?.object);if(t&&d!==-1){const u=s.object.children.indexOf(e.object);if(u!==-1){s.object.children.splice(u,1);const p=u<d?d-1:d;s.object.children.splice(p,0,e.object)}else e.object.parent=s.object,s.object.children.splice(d,0,e.object),e.object.dispatchEvent({type:"added"}),s.object.dispatchEvent({type:"childadded",child:e.object})}else s.object.add(e.object)}for(const d of e.children)Wh(e,d);Zo(e)}}function md(s,e){if(e){if(e.parent===s){const t=s.children.indexOf(e);t!==-1&&s.children.splice(t,1)}e.parent=s,s.children.push(e),Wh(s,e)}}function Kv(s,e,t){if(!e||!t)return;if(e.parent===s){const a=s.children.indexOf(e);a!==-1&&s.children.splice(a,1)}e.parent=s;const r=s.children.indexOf(t);r!==-1?s.children.splice(r,0,e):s.children.push(e),Wh(s,e,t)}function t0(s){if(typeof s.dispose=="function"){const e=()=>{try{s.dispose()}catch{}};typeof IS_REACT_ACT_ENVIRONMENT<"u"?e():Kr.unstable_scheduleCallback(Kr.unstable_IdlePriority,e)}}function bh(s,e,t){if(!e)return;const r=!!e.parent;e.parent=null;const a=s.children.indexOf(e);a!==-1&&s.children.splice(a,1),e.props.attach?zc(s,e):Qn(e.object)&&Qn(s.object)&&(s.object.remove(e.object),aA(Bh(e),e.object));const l=e.props.dispose!==null&&t!==!1;for(let u=e.children.length-1;u>=0;u--){const p=e.children[u];bh(e,p,l)}if(e.children.length=0,delete e.object.__r3f,l&&e.type!=="primitive"&&e.object.type!=="Scene"&&t0(e.object),t===void 0&&r){var d;const u=(d=e.root)==null||d.getState==null?void 0:d.getState();u&&u.internal.frames===0&&u.invalidate()}}function NA(s,e){for(const t of[s,s.alternate])if(t!==null)if(typeof t.ref=="function"){t.refCleanup==null||t.refCleanup();const r=t.ref(e);typeof r=="function"&&(t.refCleanup=r)}else t.ref&&(t.ref.current=e)}const jo=[];function UA(){if(jo.length!==0)try{FA()}finally{jo.length=0}}function FA(){for(const[t]of jo){const r=t.parent;if(r){t.props.attach?zc(r,t):Qn(t.object)&&Qn(r.object)&&r.object.remove(t.object);for(const a of t.children)a.props.attach?zc(t,a):Qn(a.object)&&Qn(t.object)&&t.object.remove(a.object)}t.isHidden&&e0(t),t.object.__r3f&&delete t.object.__r3f,t.type!=="primitive"&&t0(t.object)}for(const[t,r,a]of jo){t.props=r;const l=t.parent;if(l){var s,e;const d=Gh(Yc(t.type)),u=t.object;t.object=(s=t.props.object)!=null?s:new d(...(e=t.props.args)!=null?e:[]),t.object.__r3f=t,NA(a,t.object),sA(Bh(t),u,t.object),Ls(t.object,t.props),t.props.attach?Oc(l,t):Qn(t.object)&&Qn(l.object)&&l.object.add(t.object);for(const p of t.children)p.props.attach?Oc(t,p):Qn(p.object)&&Qn(t.object)&&t.object.add(p.object);Zo(t)}}}const gd=()=>{},Qv={};let Sc=Q_;function OA(s){switch(s){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return jv;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return Xv;case"message":switch(Kr.unstable_getCurrentPriorityLevel()){case Kr.unstable_ImmediatePriority:return jv;case Kr.unstable_UserBlockingPriority:return Xv;case Kr.unstable_NormalPriority:case Kr.unstable_LowPriority:return Lc;case Kr.unstable_IdlePriority:return vA;default:return Lc}default:return Lc}}function zA(s){typeof queueMicrotask=="function"?queueMicrotask(s):typeof Promise<"u"?Promise.resolve().then(s).catch(e=>{setTimeout(()=>{throw e})}):setTimeout(s)}const Ua=PA({isPrimaryRenderer:!1,warnsIfNotActing:!1,supportsMutation:!0,supportsPersistence:!1,supportsHydration:!1,createInstance:IA,removeChild:bh,appendChild:md,appendInitialChild:md,insertBefore:Kv,appendChildToContainer(s,e){const t=s.getState().scene.__r3f;!e||!t||md(t,e)},removeChildFromContainer(s,e){const t=s.getState().scene.__r3f;!e||!t||bh(t,e)},insertInContainerBefore(s,e,t){const r=s.getState().scene.__r3f;!e||!t||!r||Kv(r,e,t)},getRootHostContext:()=>Qv,getChildHostContext:()=>Qv,commitUpdate(s,e,t,r,a){var l,d,u;J_(e,r);let p=!1;if((s.type==="primitive"&&t.object!==r.object||((l=r.args)==null?void 0:l.length)!==((d=t.args)==null?void 0:d.length)||(u=r.args)!=null&&u.some((m,v)=>{var _;return m!==((_=t.args)==null?void 0:_[v])}))&&(p=!0),p)jo.push([s,Sh(r),a]);else{const m=tA(s,r),v=s.props.attach;s.props=Sh(r),v!==void 0?s.props.attach=v:delete s.props.attach,Object.keys(m).length&&Ls(s.object,m)}},finalizeInitialChildren:()=>!1,commitMount(){},getPublicInstance:s=>s?.object,prepareForCommit:()=>null,preparePortalMount:s=>Fc(s.getState().scene,s,"",{}),resetAfterCommit:UA,shouldSetTextContent:()=>!1,clearContainer:()=>!1,hideInstance:DA,unhideInstance:e0,createTextInstance:gd,hideTextInstance:gd,unhideTextInstance:gd,supportsMicrotasks:!0,scheduleMicrotask:zA,scheduleTimeout:typeof setTimeout=="function"?setTimeout:void 0,cancelTimeout:typeof clearTimeout=="function"?clearTimeout:void 0,noTimeout:-1,getInstanceFromNode:()=>null,beforeActiveInstanceBlur(){},afterActiveInstanceBlur(){},detachDeletedInstance(){},prepareScopeUpdate(){},getInstanceFromScope:()=>null,shouldAttemptEagerTransition:()=>!1,trackSchedulerEvent:()=>{},resolveEventType:()=>null,resolveEventTimeStamp:()=>-1.1,requestPostPaintCallback(){},maySuspendCommit:()=>!1,preloadInstance:()=>!0,suspendInstance(){},waitForCommitToBeReady:()=>null,NotPendingTransition:null,HostTransitionContext:qe.createContext(null),setCurrentUpdatePriority(s){Sc=s},getCurrentUpdatePriority(){return Sc},resolveUpdatePriority(){var s;if(Sc!==Q_)return Sc;const e=typeof window<"u"?(s=window.event)==null?void 0:s.type:void 0;return e===void 0?Lc:OA(e)},resetFormInstance(){},rendererPackageName:"@react-three/fiber",rendererVersion:bA.version,applyViewTransitionName(s,e,t){},restoreViewTransitionName(s,e){},cancelViewTransitionName(s,e,t){},cancelRootViewTransitionName(s){},restoreRootViewTransitionName(s){},InstanceMeasurement:null,measureInstance:s=>null,wasInstanceInViewport:s=>!0,hasInstanceChanged:(s,e)=>!1,hasInstanceAffectedParent:(s,e)=>!1,suspendOnActiveViewTransition(s,e){},startViewTransition(s,e,t,r,a,l,d,u,p,m,v){return r(),a(),v?.(),d(),null},startGestureTransition(s,e,t,r,a,l,d,u,p,m){return d(),u(),m?.(),null},stopViewTransition(s){},addViewTransitionFinishedListener(s,e){e()},createViewTransitionInstance:s=>null,getCurrentGestureOffset(s){throw new Error("startGestureTransition is not yet supported in react-three-fiber.")},cloneMutableInstance(s,e){return s},cloneMutableTextInstance(s){return s},cloneRootViewTransitionContainer(s){throw new Error("Not implemented.")},removeRootViewTransitionClone(s,e){throw new Error("Not implemented.")},createFragmentInstance:s=>null,updateFragmentInstanceFiber(s,e){},commitNewChildToFragmentInstance(s,e){},deleteChildFromFragmentInstance(s,e){},measureClonedInstance:s=>null,maySuspendCommitOnUpdate:(s,e,t)=>!1,maySuspendCommitInSyncRender:(s,e)=>!1,startSuspendingCommit:()=>null,getSuspendedCommitReason:(s,e)=>null}),ns=new Map;function kc(s,e){const t=s.state;switch(e.type){case"use":return t.status==="disposed"?!1:(s.state={status:"open"},!0);case"unmount":return t.status==="disposed"?!1:(s.state={status:"closing",token:e.token},!0);case"dispose":return t.status!=="closing"||t.token!==e.token?!1:(s.state={status:"disposed"},!0)}}function BA(s){const e=ns.get(s),t=e?.fiber,r=e?.store;e&&console.warn("R3F.createRoot should only be called once!");const a=typeof reportError=="function"?reportError:console.error,l=r||pA(Xh,i0),d=t||Ua.createContainer(l,gA,null,!1,null,"",a,a,a,null),u=e||{fiber:d,store:l,state:{status:"open"},ready:lA(void 0),configuration:{},ownsRenderer:!1};e||ns.set(s,u);let p=!1;return{get ready(){return u.ready},configure(m={}){if(!kc(u,{type:"use"}))return cA(new Error("R3F: Cannot configure a root after disposal has started."));const v=u.ready,{promise:_,resolve:x,reject:S}=uA();u.ready=_;const b=y=>{const g=l.getState();g.gl||(u.ownsRenderer=!Vh(m.gl),g.set({gl:y})),SA(u,s,m),!u.unwatchDpr&&(m.dpr===void 0||Array.isArray(m.dpr))&&(u.unwatchDpr=yA(u)),x(this)},E=()=>{try{var y;const g=(y=l.getState().gl)!=null?y:fA(s,m.gl);Hh(g)?Promise.resolve(g).then(b).catch(S):b(g)}catch(g){S(g)}};return v.status==="pending"?v.then(E,S):E(),_},render(m){if(!kc(u,{type:"use"}))return l;if(!l.getState().gl&&u.ready.status==="fulfilled"&&this.configure(),u.ready.status==="rejected")throw u.ready.reason;const v=()=>{var _;if(u.state.status!=="open"||u.ready.status==="rejected")return;if(u.ready.status==="pending"){u.ready.then(v,a);return}const x=(_=u.configuration.previous)==null?void 0:_.onCreated,S=Hn.jsx(kA,{store:l,children:m,onCreated:x,rootElement:s});if(p){Ua.updateContainer(S,d,null,Vv);return}p=!0,Ua.updateContainerSync(S,d,null,Vv),Ua.flushSyncWork()};return v(),l},unmount(){ns.get(s)===u&&HA(s)}}}function kA({store:s,children:e,onCreated:t,rootElement:r}){return qa(()=>{const a=s.getState();a.set(l=>({internal:{...l.internal,active:!0}})),t&&t(a),s.getState().events.connected||a.events.connect==null||a.events.connect(r)},[]),Hn.jsx(Z_.Provider,{value:s,children:e})}function Po(s){try{return s()}catch(e){console.warn("[R3F] Error while unmounting root; teardown may be incomplete:",e)}}function HA(s,e){const t=ns.get(s),r=Symbol("unmount");if(!t||!kc(t,{type:"unmount",token:r}))return;const a=()=>{var l;if(t.ready.status==="pending"){t.ready.then(a,a);return}if(!kc(t,{type:"dispose",token:r}))return;ns.delete(s);const d=t.store.getState();d.internal.active=!1,Po(()=>t.unwatchDpr==null?void 0:t.unwatchDpr()),Po(()=>d.events.disconnect==null?void 0:d.events.disconnect()),(l=d.gl)!=null&&l.xr&&Po(()=>d.xr.disconnect()),d.scene&&Po(()=>Jw(d.scene));const u=Po(()=>hA(d.gl,t.ownsRenderer));Hh(u)&&u.then(()=>{})};Ua.updateContainer(null,t.fiber,null,()=>{t.state.status!=="closing"||t.state.token!==r||Ua.updateContainer(null,t.fiber,null,a)})}const VA=new Set,GA=new Set,WA=new Set;function vd(s,e){if(s.size)for(const{callback:t}of s.values())t(e)}function Oo(s,e){switch(s){case"before":return vd(VA,e);case"after":return vd(GA,e);case"tail":return vd(WA,e)}}let _d,xd;function Mh(s,e,t){let r=e.clock.getDelta();e.frameloop==="never"&&typeof s=="number"&&(r=s-e.clock.elapsedTime,e.clock.oldTime=e.clock.elapsedTime,e.clock.elapsedTime=s),_d=e.internal.subscribers;for(let a=0;a<_d.length;a++)xd=_d[a],xd.ref.current(xd.store.getState(),r,t);return!e.internal.priority&&e.gl.render&&e.gl.render(e.scene,e.camera),e.internal.frames=Math.max(0,e.internal.frames-1),e.frameloop==="always"?1:e.internal.frames}let Hc=!1,Eh=!1,Sd,Jv,Da;function n0(s){Jv=requestAnimationFrame(n0),Hc=!0,Sd=0,Oo("before",s),Eh=!0;for(const t of ns.values()){var e;Da=t.store.getState(),Da.internal.active&&(Da.frameloop==="always"||Da.internal.frames>0)&&!((e=Da.gl.xr)!=null&&e.isPresenting)&&(Sd+=Mh(s,Da))}if(Eh=!1,Oo("after",s),Sd===0)return Oo("tail",s),Hc=!1,cancelAnimationFrame(Jv)}function Xh(s,e=1){var t;if(!s)return ns.forEach(r=>Xh(r.store.getState(),e));(t=s.gl.xr)!=null&&t.isPresenting||!s.internal.active||s.frameloop==="never"||(e>1?s.internal.frames=Math.min(60,s.internal.frames+e):Eh?s.internal.frames=2:s.internal.frames=1,Hc||(Hc=!0,requestAnimationFrame(n0)))}function i0(s,e=!0,t,r){if(e&&Oo("before",s),t)Mh(s,t,r);else for(const a of ns.values())Mh(s,a.store.getState());e&&Oo("after",s)}const yd={onClick:["click",!1],onContextMenu:["contextmenu",!1],onDoubleClick:["dblclick",!1],onWheel:["wheel",!0],onPointerDown:["pointerdown",!0],onPointerUp:["pointerup",!0],onPointerLeave:["pointerleave",!0],onPointerMove:["pointermove",!0],onPointerCancel:["pointercancel",!0],onLostPointerCapture:["lostpointercapture",!0]};function XA(s){const{handlePointer:e}=oA(s);return{priority:1,enabled:!0,compute(t,r,a){r.pointer.set(t.offsetX/r.size.width*2-1,-(t.offsetY/r.size.height)*2+1),r.raycaster.setFromCamera(r.pointer,r.camera)},connected:void 0,handlers:Object.keys(yd).reduce((t,r)=>({...t,[r]:e(r)}),{}),update:()=>{var t;const{events:r,internal:a}=s.getState();(t=a.lastEvent)!=null&&t.current&&r.handlers&&r.handlers.onPointerMove(a.lastEvent.current)},connect:t=>{const{set:r,events:a}=s.getState();if(a.disconnect==null||a.disconnect(),r(l=>({events:{...l.events,connected:t}})),a.handlers)for(const l in a.handlers){const d=a.handlers[l],[u,p]=yd[l];t.addEventListener(u,d,{passive:p})}},disconnect:()=>{const{set:t,events:r}=s.getState();if(r.connected){if(r.handlers)for(const a in r.handlers){const l=r.handlers[a],[d]=yd[a];r.connected.removeEventListener(d,l)}t(a=>({events:{...a.events,connected:void 0}}))}}}}function e_(s,e){let t;return(...r)=>{window.clearTimeout(t),t=window.setTimeout(()=>s(...r),e)}}function jA({debounce:s,scroll:e,polyfill:t,offsetSize:r}={debounce:0,scroll:!1,offsetSize:!1}){const a=t||(typeof window>"u"?class{}:window.ResizeObserver);if(!a)throw new Error("This browser does not support ResizeObserver out of the box. See: https://github.com/react-spring/react-use-measure/#resize-observer-polyfills");const[l,d]=qe.useState({left:0,top:0,width:0,height:0,bottom:0,right:0,x:0,y:0}),u=qe.useRef({element:null,scrollContainers:null,resizeObserver:null,lastBounds:l,orientationHandler:null}),p=s?typeof s=="number"?s:s.scroll:null,m=s?typeof s=="number"?s:s.resize:null,v=qe.useRef(!1);qe.useEffect(()=>(v.current=!0,()=>{v.current=!1}));const[_,x,S]=qe.useMemo(()=>{const g=()=>{if(!u.current.element)return;const{left:R,top:L,width:A,height:N,bottom:I,right:U,x:H,y:C}=u.current.element.getBoundingClientRect(),T={left:R,top:L,width:A,height:N,bottom:I,right:U,x:H,y:C};u.current.element instanceof HTMLElement&&r&&(T.height=u.current.element.offsetHeight,T.width=u.current.element.offsetWidth),Object.freeze(T),v.current&&!ZA(u.current.lastBounds,T)&&d(u.current.lastBounds=T)};return[g,m?e_(g,m):g,p?e_(g,p):g]},[d,r,p,m]);function b(){u.current.scrollContainers&&(u.current.scrollContainers.forEach(g=>g.removeEventListener("scroll",S,!0)),u.current.scrollContainers=null),u.current.resizeObserver&&(u.current.resizeObserver.disconnect(),u.current.resizeObserver=null),u.current.orientationHandler&&("orientation"in screen&&"removeEventListener"in screen.orientation?screen.orientation.removeEventListener("change",u.current.orientationHandler):"onorientationchange"in window&&window.removeEventListener("orientationchange",u.current.orientationHandler))}function E(){u.current.element&&(u.current.resizeObserver=new a(S),u.current.resizeObserver.observe(u.current.element),e&&u.current.scrollContainers&&u.current.scrollContainers.forEach(g=>g.addEventListener("scroll",S,{capture:!0,passive:!0})),u.current.orientationHandler=()=>{S()},"orientation"in screen&&"addEventListener"in screen.orientation?screen.orientation.addEventListener("change",u.current.orientationHandler):"onorientationchange"in window&&window.addEventListener("orientationchange",u.current.orientationHandler))}const y=g=>{!g||g===u.current.element||(b(),u.current.element=g,u.current.scrollContainers=r0(g),E())};return YA(S,!!e),qA(x),qe.useEffect(()=>{b(),E()},[e,S,x]),qe.useEffect(()=>b,[]),[y,l,_]}function qA(s){qe.useEffect(()=>{const e=s;return window.addEventListener("resize",e),()=>{window.removeEventListener("resize",e)}},[s])}function YA(s,e){qe.useEffect(()=>{if(e){const t=s;return window.addEventListener("scroll",t,{capture:!0,passive:!0}),()=>{window.removeEventListener("scroll",t,!0)}}},[s,e])}function r0(s){const e=[];if(!s||s===document.body)return e;const{overflow:t,overflowX:r,overflowY:a}=window.getComputedStyle(s);return[t,r,a].some(l=>l==="auto"||l==="scroll")&&e.push(s),[...e,...r0(s.parentElement)]}const $A=["x","y","top","bottom","left","right","width","height"],ZA=(s,e)=>$A.every(t=>s[t]===e[t]);function KA({ref:s,children:e,fallback:t,resize:r,style:a,gl:l,events:d=XA,eventSource:u,eventPrefix:p,shadows:m,linear:v,flat:_,legacy:x,orthographic:S,frameloop:b,dpr:E,performance:y,raycaster:g,camera:R,scene:L,onPointerMissed:A,onCreated:N,...I}){const U=qw(),[H,C]=jA({scroll:!0,debounce:{scroll:50,resize:0},...r}),T=qe.useRef(null),B=qe.useRef(null);qe.useImperativeHandle(s,()=>T.current);const X=j_(A),q=qe.useCallback($e=>X.current==null?void 0:X.current($e),[X]),[ne,ie]=qe.useState(!1),[re,he]=qe.useState(!1);if(ne)throw ne;if(re)throw re;const Q=qe.useRef(null),[ve,Ee]=Xw(),Oe=qe.useRef(null),rt=()=>u?Zw(u)?u.current:u:B.current;qe.useInsertionEffect(()=>()=>{const $e=Q.current;Q.current=null,$e?.unmount()},[]),qa(()=>{const $e=T.current;C.width>0&&C.height>0&&$e&&(Q.current||(Q.current=BA($e)),Q.current.configure({gl:l,scene:L,events:d,shadows:m,linear:v,flat:_,legacy:x,orthographic:S,frameloop:b,dpr:E,performance:y,raycaster:g,camera:R,size:C,onPointerMissed:q,onCreated:Ke=>{var ae;Oe.current=Ke,Ke.events.connect==null||Ke.events.connect((ae=rt())!=null?ae:B.current),p&&Ke.setEvents({compute:(de,Re)=>{const Ge=de[p+"X"],Ie=de[p+"Y"];Re.pointer.set(Ge/Re.size.width*2-1,-(Ie/Re.size.height)*2+1),Re.raycaster.setFromCamera(Re.pointer,Re.camera)}}),N?.(Ke)}}).catch(he),Q.current.ready.status==="fulfilled"?Q.current.render(Hn.jsx(U,{children:Hn.jsx($w,{set:he,children:Hn.jsx(qe.Suspense,{fallback:Hn.jsx(Yw,{set:ie}),children:e??null})})})):Q.current.ready.status==="pending"&&Ee(Q.current.ready))}),qe.useEffect(()=>{var $e;const Ke=($e=Oe.current)==null?void 0:$e.get(),ae=rt();Ke&&ae&&Ke.events.connected!==ae&&(Ke.events.connect==null||Ke.events.connect(ae))}),qe.useEffect(()=>{const $e=T.current;return()=>{var Ke;$e.isConnected||(Ke=Q.current)==null||Ke.unmount()}},[]);const We=u?"none":"auto";return Hn.jsxs("div",{ref:B,style:{position:"relative",width:"100%",height:"100%",overflow:"hidden",pointerEvents:We,...a},...I,children:[Hn.jsx("div",{ref:H,style:{width:"100%",height:"100%"},children:Hn.jsx("canvas",{ref:T,style:{display:"block"},children:t})}),ve]})}function ER(s){return Hn.jsx(X_,{children:Hn.jsx(KA,{...s})})}const TR=[[0,-5.4706,-.8824],[522,-5.9387,.4254],[1044,-7.5577,.8],[1566,-7.3947,2.318],[2089,-5.7123,2.4508],[2611,-3.9685,2.3884],[3133,-2.2348,2.3121],[4700,2.7954,2.1888],[6267,7.171,1.6891],[7833,7.353,-2.2272],[9400,4.2934,-1.1974],[10967,3.1988,2.1876],[12534,-1.3868,2.3201],[14100,-6.6116,2.526],[15145,-7.3786,.6033],[16190,-5.4684,-.8818]];function wR(s,e=.06){const t=s.length,r=3,a=new Float32Array(t),l=new Float32Array(t);for(let b=0;b<t;b++){let E=0,y=0,g=0;for(let R=-9;R<=9;R++){const L=Math.exp(-R*R/(2*r*r)),A=s[Math.min(t-1,Math.max(0,b+R))];E+=A[0]*L,y+=A[2]*L,g+=L}a[b]=E/g,l[b]=y/g}const d=[a[0]],u=[l[0]];let p=e;for(let b=1;b<t;b++){const E=a[b]-a[b-1],y=l[b]-l[b-1],g=Math.hypot(E,y);let R=p;for(;g>0&&R<=g;)d.push(a[b-1]+E*R/g),u.push(l[b-1]+y*R/g),R+=e;p=R-g}const m=Float32Array.from(d),v=Float32Array.from(u),_=m.length,x=(_-1)*e;return{x:m,z:v,count:_,step:e,length:x,at:(b,E)=>{const y=(A,N)=>{const I=Math.min(_-1.001,Math.max(0,A/e)),U=Math.floor(I);return N[U]+(N[U+1]-N[U])*(I-U)};E.x=y(b,m),E.z=y(b,v);const g=y(b+.45,m)-y(b-.45,m),R=y(b+.45,v)-y(b-.45,v),L=Math.hypot(g,R)||1;return E.hx=g/L,E.hz=R/L,E}}}const Ic=[1,1,-1,-1],Do=[1,-1,1,-1],QA=[0,.5,.5,0],br=.213,bd=.1934,t_=.0465,JA=.0955,eR=13,AR=eR;function Md(s,e,t,r,a,l,d,u,p){const m=Math.cos(l),v=Math.sin(l);for(let _=0;_<3;_++){const x=t[r+_],S=t[r+4+_],b=t[r+8+_];a===0?(s[e+_]=x,s[e+4+_]=S*m+b*v,s[e+8+_]=-S*v+b*m):(s[e+_]=x*m-b*v,s[e+4+_]=S,s[e+8+_]=x*v+b*m),s[e+12+_]=x*d+S*u+b*p+t[r+12+_]}s[e+15]=1}function RR(s,e,t,r,a,l,d){const u=tR(l),p=.6,m=l>.01?Math.min(l/u*p,.3):0,v=2*Math.PI*a,_=2*v,x=Math.min(1,l/.25),S=.302+x*.006*Math.cos(_+.6)+(1-x)*.004*Math.sin(d*2.4),b=x*(-.02+.016*Math.sin(_+1.2)),E=x*.024*Math.sin(v+.4),y=x*.022*Math.sin(v+1.9),g=Math.cos(y),R=Math.sin(y),L=e.hx*g+e.hz*R,A=e.hz*g-e.hx*R,N=Math.cos(b),I=Math.sin(b),U=Math.cos(E),H=Math.sin(E),C=L*N,T=I,B=A*N,X=A,q=-L,ne=T*q,ie=B*X-C*q,re=-T*X,he=X*U+ne*H,Q=ie*H,ve=q*U+re*H,Ee=ne*U-X*H,Oe=ie*U,rt=re*U-q*H;s[0]=C*r,s[1]=T*r,s[2]=B*r,s[3]=0,s[4]=he*r,s[5]=Q*r,s[6]=ve*r,s[7]=0,s[8]=Ee*r,s[9]=Oe*r,s[10]=rt*r,s[11]=0,s[12]=e.x,s[13]=t+S*r,s[14]=e.z,s[15]=1;for(let We=0;We<4;We++){const $e=((a+QA[We])%1+1)%1;let Ke,ae=0;if($e<p)Ke=m*(.5-$e/p);else{const w=($e-p)/(1-p);Ke=m*(-.5+w-Math.sin(2*Math.PI*w)/(2*Math.PI)),ae=Math.pow(Math.sin(Math.PI*w),1.4)*.07*x}const de=bd*Ic[We]-.012+(Ke-.02)*x,Re=.142*Do[We],Ge=.022+ae-S,Ie=e.hx*de+e.hz*Re,ct=e.hz*de-e.hx*Re,Xt=Ie*C+Ge*T+ct*B,O=Ie*he+Ge*Q+ct*ve,Tt=Ie*Ee+Ge*Oe+ct*rt,Qe=Xt-bd*Ic[We],Ve=O-t_*Do[We],Ce=JA*Do[We],Et=Math.sqrt(Math.max(Ve*Ve+Tt*Tt-Ce*Ce,1e-4)),De=Math.atan2(Tt,Ve)-Math.atan2(-Et,Ce),Ze=Math.min(Math.hypot(Qe,Et),2*br*.995),wt=-Math.acos(Math.max(-1,Math.min(1,(Ze*Ze-2*br*br)/(2*br*br)))),Ut=Math.atan2(-Qe,Et)-Math.atan2(br*Math.sin(wt),br+br*Math.cos(wt)),D=(1+3*We)*16;Md(s,D,s,0,0,De,bd*Ic[We],t_*Do[We],0),Md(s,D+16,s,D,1,Ut,0,Ce,0),Md(s,D+32,s,D+16,1,wt,0,0,-br)}}const tR=s=>3.3*(1-Math.exp(-s/.95))+1e-4;function CR(s){const e=new DataView(s),t=e.getUint32(0,!0),r=[0,1,2,3].map(y=>e.getUint32(4+y*4,!0)),a=r.reduce((y,g)=>y+g,0);if(!t||t>65535||s.byteLength!==20+t*10+a*6)throw new Error("Invalid robot mesh");const l=new Int16Array(s,20,t*3),d=new Int8Array(s,20+t*6,t*3),u=new Uint8Array(s,20+t*9,t),p=y=>e.getUint16(20+t*10+y*2,!0),m=r[0]+4*(a-r[0]),v=[],_=[],x=[],S=new Uint16Array(m*3);let b=0;const E=(y,g,R,L,A)=>{const N=new Map;for(let I=0;I<g*3;I++){const U=p(y*3+I);let H=N.get(U);H===void 0&&(H=v.length/3,N.set(U,H),v.push(l[U*3]/32767*.4*L,l[U*3+1]/32767*.4*A,l[U*3+2]/32767*.4),_.push(d[U*3]*L,d[U*3+1]*A,d[U*3+2],0),x.push(R,u[U]>>5,Math.round((u[U]&31)/31*255),0)),S[b++]=H}};E(0,r[0],0,1,1);for(let y=0;y<4;y++){let g=r[0];for(let R=1;R<4;R++)E(g,r[R],R+3*y,R===1?Ic[y]:1,Do[y]),g+=r[R]}return{position:Float32Array.from(v),normal:Int8Array.from(_),info:Uint8Array.from(x),index:S}}const PR={value:[0,0,0,0]},LR={value:[0,0,1,0]};class IR{constructor(e,t=24){this.budgetMs=e,this.patience=t}budgetMs;patience;slow=0;seen=0;push(e){return e>400||++this.seen<20?!1:(this.slow=Math.max(0,this.slow+(e>this.budgetMs?1:-.5)),this.slow>this.patience)}}const s0=s=>Math.min(1,Math.max(0,s)),nR=s=>{const e=s0(s);return e*e*e*(e*(6*e-15)+10)},DR=s=>1-Math.pow(1-s0(s),4),n_=[[.185,.13],[0,.66],[.6,.84],[1,.55],[.775,.1],[.425,.02]];function NR(s,e){const t=qS(s,e),r=s<=520,{left:a,top:l,width:d,height:u}=t.box,p=r?Math.max(43,s*.13):Math.min(112,Math.max(76,d*.092)),m=Math.max(a,4)+p*.62,v=Math.min(a+d,s-10)-p*.62,_=r?202+p*.46:l+4+p*.52,x=r?Math.max(_+64,Math.min(_+150,l+u*.36)):Math.max(_+p*1.15,l+u*.455),S=s/2+t.offsetX,b=e/2+t.offsetY,E=n_.map(([g])=>m+(v-m)*g),y=n_.map(([,g])=>_+(x-_)*g);return{zoom:t.zoom,x:E.map(g=>(g-S)/t.zoom),y:y.map(g=>(b-g)/t.zoom),cardWidth:p/t.zoom,cardHeight:p/1.2/t.zoom}}const Th={first:.8,every:.55,photo:.85,relation:.6,draw:.6,verify:5.5,end:7.2},iR=s=>Th.first+s*Th.every;function UR(s,e){return iR(Math.max(e(s.from),e(s.to)))+Th.relation+(s.kind==="crosscheck"?.28:0)}const FR=(s,e)=>nR(s*1.3-e*.05),OR={x:0,z:0,height:1,presence:0};function qo(){return qo=Object.assign?Object.assign.bind():function(s){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var r in t)({}).hasOwnProperty.call(t,r)&&(s[r]=t[r])}return s},qo.apply(null,arguments)}const a0=parseInt(Vc.replace(/\D+/g,"")),o0=a0>=125?"uv1":"uv2";var rR=Object.defineProperty,sR=(s,e,t)=>e in s?rR(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t,aR=(s,e,t)=>(sR(s,e+"",t),t);class oR{constructor(){aR(this,"_listeners")}addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const a=this._listeners[e];if(a!==void 0){const l=a.indexOf(t);l!==-1&&a.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const a=r.slice(0);for(let l=0,d=a.length;l<d;l++)a[l].call(this,e);e.target=null}}}var lR=Object.defineProperty,cR=(s,e,t)=>e in s?lR(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t,et=(s,e,t)=>(cR(s,typeof e!="symbol"?e+"":e,t),t);const yc=new Wc,i_=new Qr,uR=Math.cos(70*(Math.PI/180)),r_=(s,e)=>(s%e+e)%e;let fR=class extends oR{constructor(e,t){super(),et(this,"object"),et(this,"domElement"),et(this,"enabled",!0),et(this,"target",new V),et(this,"minDistance",0),et(this,"maxDistance",1/0),et(this,"minZoom",0),et(this,"maxZoom",1/0),et(this,"minPolarAngle",0),et(this,"maxPolarAngle",Math.PI),et(this,"minAzimuthAngle",-1/0),et(this,"maxAzimuthAngle",1/0),et(this,"enableDamping",!1),et(this,"dampingFactor",.05),et(this,"enableZoom",!0),et(this,"zoomSpeed",1),et(this,"enableRotate",!0),et(this,"rotateSpeed",1),et(this,"enablePan",!0),et(this,"panSpeed",1),et(this,"screenSpacePanning",!0),et(this,"keyPanSpeed",7),et(this,"zoomToCursor",!1),et(this,"autoRotate",!1),et(this,"autoRotateSpeed",2),et(this,"reverseOrbit",!1),et(this,"reverseHorizontalOrbit",!1),et(this,"reverseVerticalOrbit",!1),et(this,"keys",{LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"}),et(this,"mouseButtons",{LEFT:pa.ROTATE,MIDDLE:pa.DOLLY,RIGHT:pa.PAN}),et(this,"touches",{ONE:ma.ROTATE,TWO:ma.DOLLY_PAN}),et(this,"target0"),et(this,"position0"),et(this,"zoom0"),et(this,"_domElementKeyEvents",null),et(this,"getPolarAngle"),et(this,"getAzimuthalAngle"),et(this,"setPolarAngle"),et(this,"setAzimuthalAngle"),et(this,"getDistance"),et(this,"getZoomScale"),et(this,"listenToKeyEvents"),et(this,"stopListenToKeyEvents"),et(this,"saveState"),et(this,"reset"),et(this,"update"),et(this,"connect"),et(this,"dispose"),et(this,"dollyIn"),et(this,"dollyOut"),et(this,"getScale"),et(this,"setScale"),this.object=e,this.domElement=t,this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this.getPolarAngle=()=>v.phi,this.getAzimuthalAngle=()=>v.theta,this.setPolarAngle=z=>{let $=r_(z,2*Math.PI),Se=v.phi;Se<0&&(Se+=2*Math.PI),$<0&&($+=2*Math.PI);let k=Math.abs($-Se);2*Math.PI-k<k&&($<Se?$+=2*Math.PI:Se+=2*Math.PI),_.phi=$-Se,r.update()},this.setAzimuthalAngle=z=>{let $=r_(z,2*Math.PI),Se=v.theta;Se<0&&(Se+=2*Math.PI),$<0&&($+=2*Math.PI);let k=Math.abs($-Se);2*Math.PI-k<k&&($<Se?$+=2*Math.PI:Se+=2*Math.PI),_.theta=$-Se,r.update()},this.getDistance=()=>r.object.position.distanceTo(r.target),this.listenToKeyEvents=z=>{z.addEventListener("keydown",se),this._domElementKeyEvents=z},this.stopListenToKeyEvents=()=>{this._domElementKeyEvents.removeEventListener("keydown",se),this._domElementKeyEvents=null},this.saveState=()=>{r.target0.copy(r.target),r.position0.copy(r.object.position),r.zoom0=r.object.zoom},this.reset=()=>{r.target.copy(r.target0),r.object.position.copy(r.position0),r.object.zoom=r.zoom0,r.object.updateProjectionMatrix(),r.dispatchEvent(a),r.update(),p=u.NONE},this.update=(()=>{const z=new V,$=new V(0,1,0),Se=new Us().setFromUnitVectors(e.up,$),k=Se.clone().invert(),fe=new V,xe=new Us,Pe=2*Math.PI;return function(){const ce=r.object.position;Se.setFromUnitVectors(e.up,$),k.copy(Se).invert(),z.copy(ce).sub(r.target),z.applyQuaternion(Se),v.setFromVector3(z),r.autoRotate&&p===u.NONE&&ne(X()),r.enableDamping?(v.theta+=_.theta*r.dampingFactor,v.phi+=_.phi*r.dampingFactor):(v.theta+=_.theta,v.phi+=_.phi);let Le=r.minAzimuthAngle,Ye=r.maxAzimuthAngle;isFinite(Le)&&isFinite(Ye)&&(Le<-Math.PI?Le+=Pe:Le>Math.PI&&(Le-=Pe),Ye<-Math.PI?Ye+=Pe:Ye>Math.PI&&(Ye-=Pe),Le<=Ye?v.theta=Math.max(Le,Math.min(Ye,v.theta)):v.theta=v.theta>(Le+Ye)/2?Math.max(Le,v.theta):Math.min(Ye,v.theta)),v.phi=Math.max(r.minPolarAngle,Math.min(r.maxPolarAngle,v.phi)),v.makeSafe(),r.enableDamping===!0?r.target.addScaledVector(S,r.dampingFactor):r.target.add(S),r.zoomToCursor&&C||r.object.isOrthographicCamera?v.radius=We(v.radius):v.radius=We(v.radius*x),z.setFromSpherical(v),z.applyQuaternion(k),ce.copy(r.target).add(z),r.object.matrixAutoUpdate||r.object.updateMatrix(),r.object.lookAt(r.target),r.enableDamping===!0?(_.theta*=1-r.dampingFactor,_.phi*=1-r.dampingFactor,S.multiplyScalar(1-r.dampingFactor)):(_.set(0,0,0),S.set(0,0,0));let yt=!1;if(r.zoomToCursor&&C){let ft=null;if(r.object instanceof Xn&&r.object.isPerspectiveCamera){const _n=z.length();ft=We(_n*x);const sn=_n-ft;r.object.position.addScaledVector(U,sn),r.object.updateMatrixWorld()}else if(r.object.isOrthographicCamera){const _n=new V(H.x,H.y,0);_n.unproject(r.object),r.object.zoom=Math.max(r.minZoom,Math.min(r.maxZoom,r.object.zoom/x)),r.object.updateProjectionMatrix(),yt=!0;const sn=new V(H.x,H.y,0);sn.unproject(r.object),r.object.position.sub(sn).add(_n),r.object.updateMatrixWorld(),ft=z.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),r.zoomToCursor=!1;ft!==null&&(r.screenSpacePanning?r.target.set(0,0,-1).transformDirection(r.object.matrix).multiplyScalar(ft).add(r.object.position):(yc.origin.copy(r.object.position),yc.direction.set(0,0,-1).transformDirection(r.object.matrix),Math.abs(r.object.up.dot(yc.direction))<uR?e.lookAt(r.target):(i_.setFromNormalAndCoplanarPoint(r.object.up,r.target),yc.intersectPlane(i_,r.target))))}else r.object instanceof za&&r.object.isOrthographicCamera&&(yt=x!==1,yt&&(r.object.zoom=Math.max(r.minZoom,Math.min(r.maxZoom,r.object.zoom/x)),r.object.updateProjectionMatrix()));return x=1,C=!1,yt||fe.distanceToSquared(r.object.position)>m||8*(1-xe.dot(r.object.quaternion))>m?(r.dispatchEvent(a),fe.copy(r.object.position),xe.copy(r.object.quaternion),yt=!1,!0):!1}})(),this.connect=z=>{r.domElement=z,r.domElement.style.touchAction="none",r.domElement.addEventListener("contextmenu",Fe),r.domElement.addEventListener("pointerdown",Ut),r.domElement.addEventListener("pointercancel",w),r.domElement.addEventListener("wheel",le)},this.dispose=()=>{var z,$,Se,k,fe,xe;r.domElement&&(r.domElement.style.touchAction="auto"),(z=r.domElement)==null||z.removeEventListener("contextmenu",Fe),($=r.domElement)==null||$.removeEventListener("pointerdown",Ut),(Se=r.domElement)==null||Se.removeEventListener("pointercancel",w),(k=r.domElement)==null||k.removeEventListener("wheel",le),(fe=r.domElement)==null||fe.ownerDocument.removeEventListener("pointermove",D),(xe=r.domElement)==null||xe.ownerDocument.removeEventListener("pointerup",w),r._domElementKeyEvents!==null&&r._domElementKeyEvents.removeEventListener("keydown",se)};const r=this,a={type:"change"},l={type:"start"},d={type:"end"},u={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let p=u.NONE;const m=1e-6,v=new cv,_=new cv;let x=1;const S=new V,b=new at,E=new at,y=new at,g=new at,R=new at,L=new at,A=new at,N=new at,I=new at,U=new V,H=new at;let C=!1;const T=[],B={};function X(){return 2*Math.PI/60/60*r.autoRotateSpeed}function q(){return Math.pow(.95,r.zoomSpeed)}function ne(z){r.reverseOrbit||r.reverseHorizontalOrbit?_.theta+=z:_.theta-=z}function ie(z){r.reverseOrbit||r.reverseVerticalOrbit?_.phi+=z:_.phi-=z}const re=(()=>{const z=new V;return function(Se,k){z.setFromMatrixColumn(k,0),z.multiplyScalar(-Se),S.add(z)}})(),he=(()=>{const z=new V;return function(Se,k){r.screenSpacePanning===!0?z.setFromMatrixColumn(k,1):(z.setFromMatrixColumn(k,0),z.crossVectors(r.object.up,z)),z.multiplyScalar(Se),S.add(z)}})(),Q=(()=>{const z=new V;return function(Se,k){const fe=r.domElement;if(fe&&r.object instanceof Xn&&r.object.isPerspectiveCamera){const xe=r.object.position;z.copy(xe).sub(r.target);let Pe=z.length();Pe*=Math.tan(r.object.fov/2*Math.PI/180),re(2*Se*Pe/fe.clientHeight,r.object.matrix),he(2*k*Pe/fe.clientHeight,r.object.matrix)}else fe&&r.object instanceof za&&r.object.isOrthographicCamera?(re(Se*(r.object.right-r.object.left)/r.object.zoom/fe.clientWidth,r.object.matrix),he(k*(r.object.top-r.object.bottom)/r.object.zoom/fe.clientHeight,r.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),r.enablePan=!1)}})();function ve(z){r.object instanceof Xn&&r.object.isPerspectiveCamera||r.object instanceof za&&r.object.isOrthographicCamera?x=z:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),r.enableZoom=!1)}function Ee(z){ve(x/z)}function Oe(z){ve(x*z)}function rt(z){if(!r.zoomToCursor||!r.domElement)return;C=!0;const $=r.domElement.getBoundingClientRect(),Se=z.clientX-$.left,k=z.clientY-$.top,fe=$.width,xe=$.height;H.x=Se/fe*2-1,H.y=-(k/xe)*2+1,U.set(H.x,H.y,1).unproject(r.object).sub(r.object.position).normalize()}function We(z){return Math.max(r.minDistance,Math.min(r.maxDistance,z))}function $e(z){b.set(z.clientX,z.clientY)}function Ke(z){rt(z),A.set(z.clientX,z.clientY)}function ae(z){g.set(z.clientX,z.clientY)}function de(z){E.set(z.clientX,z.clientY),y.subVectors(E,b).multiplyScalar(r.rotateSpeed);const $=r.domElement;$&&(ne(2*Math.PI*y.x/$.clientHeight),ie(2*Math.PI*y.y/$.clientHeight)),b.copy(E),r.update()}function Re(z){N.set(z.clientX,z.clientY),I.subVectors(N,A),I.y>0?Ee(q()):I.y<0&&Oe(q()),A.copy(N),r.update()}function Ge(z){R.set(z.clientX,z.clientY),L.subVectors(R,g).multiplyScalar(r.panSpeed),Q(L.x,L.y),g.copy(R),r.update()}function Ie(z){rt(z),z.deltaY<0?Oe(q()):z.deltaY>0&&Ee(q()),r.update()}function ct(z){let $=!1;switch(z.code){case r.keys.UP:Q(0,r.keyPanSpeed),$=!0;break;case r.keys.BOTTOM:Q(0,-r.keyPanSpeed),$=!0;break;case r.keys.LEFT:Q(r.keyPanSpeed,0),$=!0;break;case r.keys.RIGHT:Q(-r.keyPanSpeed,0),$=!0;break}$&&(z.preventDefault(),r.update())}function Xt(){if(T.length==1)b.set(T[0].pageX,T[0].pageY);else{const z=.5*(T[0].pageX+T[1].pageX),$=.5*(T[0].pageY+T[1].pageY);b.set(z,$)}}function O(){if(T.length==1)g.set(T[0].pageX,T[0].pageY);else{const z=.5*(T[0].pageX+T[1].pageX),$=.5*(T[0].pageY+T[1].pageY);g.set(z,$)}}function Tt(){const z=T[0].pageX-T[1].pageX,$=T[0].pageY-T[1].pageY,Se=Math.sqrt(z*z+$*$);A.set(0,Se)}function Qe(){r.enableZoom&&Tt(),r.enablePan&&O()}function Ve(){r.enableZoom&&Tt(),r.enableRotate&&Xt()}function Ce(z){if(T.length==1)E.set(z.pageX,z.pageY);else{const Se=Be(z),k=.5*(z.pageX+Se.x),fe=.5*(z.pageY+Se.y);E.set(k,fe)}y.subVectors(E,b).multiplyScalar(r.rotateSpeed);const $=r.domElement;$&&(ne(2*Math.PI*y.x/$.clientHeight),ie(2*Math.PI*y.y/$.clientHeight)),b.copy(E)}function Et(z){if(T.length==1)R.set(z.pageX,z.pageY);else{const $=Be(z),Se=.5*(z.pageX+$.x),k=.5*(z.pageY+$.y);R.set(Se,k)}L.subVectors(R,g).multiplyScalar(r.panSpeed),Q(L.x,L.y),g.copy(R)}function De(z){const $=Be(z),Se=z.pageX-$.x,k=z.pageY-$.y,fe=Math.sqrt(Se*Se+k*k);N.set(0,fe),I.set(0,Math.pow(N.y/A.y,r.zoomSpeed)),Ee(I.y),A.copy(N)}function Ze(z){r.enableZoom&&De(z),r.enablePan&&Et(z)}function wt(z){r.enableZoom&&De(z),r.enableRotate&&Ce(z)}function Ut(z){var $,Se;r.enabled!==!1&&(T.length===0&&(($=r.domElement)==null||$.ownerDocument.addEventListener("pointermove",D),(Se=r.domElement)==null||Se.ownerDocument.addEventListener("pointerup",w)),ke(z),z.pointerType==="touch"?He(z):Y(z))}function D(z){r.enabled!==!1&&(z.pointerType==="touch"?be(z):oe(z))}function w(z){var $,Se,k;_e(z),T.length===0&&(($=r.domElement)==null||$.releasePointerCapture(z.pointerId),(Se=r.domElement)==null||Se.ownerDocument.removeEventListener("pointermove",D),(k=r.domElement)==null||k.ownerDocument.removeEventListener("pointerup",w)),r.dispatchEvent(d),p=u.NONE}function Y(z){let $;switch(z.button){case 0:$=r.mouseButtons.LEFT;break;case 1:$=r.mouseButtons.MIDDLE;break;case 2:$=r.mouseButtons.RIGHT;break;default:$=-1}switch($){case pa.DOLLY:if(r.enableZoom===!1)return;Ke(z),p=u.DOLLY;break;case pa.ROTATE:if(z.ctrlKey||z.metaKey||z.shiftKey){if(r.enablePan===!1)return;ae(z),p=u.PAN}else{if(r.enableRotate===!1)return;$e(z),p=u.ROTATE}break;case pa.PAN:if(z.ctrlKey||z.metaKey||z.shiftKey){if(r.enableRotate===!1)return;$e(z),p=u.ROTATE}else{if(r.enablePan===!1)return;ae(z),p=u.PAN}break;default:p=u.NONE}p!==u.NONE&&r.dispatchEvent(l)}function oe(z){if(r.enabled!==!1)switch(p){case u.ROTATE:if(r.enableRotate===!1)return;de(z);break;case u.DOLLY:if(r.enableZoom===!1)return;Re(z);break;case u.PAN:if(r.enablePan===!1)return;Ge(z);break}}function le(z){r.enabled===!1||r.enableZoom===!1||p!==u.NONE&&p!==u.ROTATE||(z.preventDefault(),r.dispatchEvent(l),Ie(z),r.dispatchEvent(d))}function se(z){r.enabled===!1||r.enablePan===!1||ct(z)}function He(z){switch(Te(z),T.length){case 1:switch(r.touches.ONE){case ma.ROTATE:if(r.enableRotate===!1)return;Xt(),p=u.TOUCH_ROTATE;break;case ma.PAN:if(r.enablePan===!1)return;O(),p=u.TOUCH_PAN;break;default:p=u.NONE}break;case 2:switch(r.touches.TWO){case ma.DOLLY_PAN:if(r.enableZoom===!1&&r.enablePan===!1)return;Qe(),p=u.TOUCH_DOLLY_PAN;break;case ma.DOLLY_ROTATE:if(r.enableZoom===!1&&r.enableRotate===!1)return;Ve(),p=u.TOUCH_DOLLY_ROTATE;break;default:p=u.NONE}break;default:p=u.NONE}p!==u.NONE&&r.dispatchEvent(l)}function be(z){switch(Te(z),p){case u.TOUCH_ROTATE:if(r.enableRotate===!1)return;Ce(z),r.update();break;case u.TOUCH_PAN:if(r.enablePan===!1)return;Et(z),r.update();break;case u.TOUCH_DOLLY_PAN:if(r.enableZoom===!1&&r.enablePan===!1)return;Ze(z),r.update();break;case u.TOUCH_DOLLY_ROTATE:if(r.enableZoom===!1&&r.enableRotate===!1)return;wt(z),r.update();break;default:p=u.NONE}}function Fe(z){r.enabled!==!1&&z.preventDefault()}function ke(z){T.push(z)}function _e(z){delete B[z.pointerId];for(let $=0;$<T.length;$++)if(T[$].pointerId==z.pointerId){T.splice($,1);return}}function Te(z){let $=B[z.pointerId];$===void 0&&($=new at,B[z.pointerId]=$),$.set(z.pageX,z.pageY)}function Be(z){const $=z.pointerId===T[0].pointerId?T[1]:T[0];return B[$.pointerId]}this.dollyIn=(z=q())=>{Oe(z),r.update()},this.dollyOut=(z=q())=>{Ee(z),r.update()},this.getScale=()=>x,this.setScale=z=>{ve(z),r.update()},this.getZoomScale=()=>q(),t!==void 0&&this.connect(t),this.update()}};const s_=new rs,bc=new V;class jh extends Ob{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],r=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(r),this.setAttribute("position",new mn(e,3)),this.setAttribute("uv",new mn(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,r=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),r.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const r=new vh(t,6,1);return this.setAttribute("instanceStart",new es(r,3,0)),this.setAttribute("instanceEnd",new es(r,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e,t=3){let r;e instanceof Float32Array?r=e:Array.isArray(e)&&(r=new Float32Array(e));const a=new vh(r,t*2,1);return this.setAttribute("instanceColorStart",new es(a,t,0)),this.setAttribute("instanceColorEnd",new es(a,t,t)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Ib(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rs);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),s_.setFromBufferAttribute(t),this.boundingBox.union(s_))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wa),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const r=this.boundingSphere.center;this.boundingBox.getCenter(r);let a=0;for(let l=0,d=e.count;l<d;l++)bc.fromBufferAttribute(e,l),a=Math.max(a,r.distanceToSquared(bc)),bc.fromBufferAttribute(t,l),a=Math.max(a,r.distanceToSquared(bc));this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}}class l0 extends jh{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){const t=e.length-3,r=new Float32Array(2*t);for(let a=0;a<t;a+=3)r[2*a]=e[a],r[2*a+1]=e[a+1],r[2*a+2]=e[a+2],r[2*a+3]=e[a+3],r[2*a+4]=e[a+4],r[2*a+5]=e[a+5];return super.setPositions(r),this}setColors(e,t=3){const r=e.length-t,a=new Float32Array(2*r);if(t===3)for(let l=0;l<r;l+=t)a[2*l]=e[l],a[2*l+1]=e[l+1],a[2*l+2]=e[l+2],a[2*l+3]=e[l+3],a[2*l+4]=e[l+4],a[2*l+5]=e[l+5];else for(let l=0;l<r;l+=t)a[2*l]=e[l],a[2*l+1]=e[l+1],a[2*l+2]=e[l+2],a[2*l+3]=e[l+3],a[2*l+4]=e[l+4],a[2*l+5]=e[l+5],a[2*l+6]=e[l+6],a[2*l+7]=e[l+7];return super.setColors(a,t),this}fromLine(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}}class qh extends rr{constructor(e){super({type:"LineMaterial",uniforms:mh.clone(mh.merge([Ae.common,Ae.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new at(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,fragmentShader:`
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${a0>=154?"colorspace_fragment":"encodings_fragment"}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA="1":delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(t){this.uniforms.diffuse.value=t}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(t){this.uniforms.linewidth.value=t}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(t){!!t!="USE_DASH"in this.defines&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(t){this.uniforms.dashScale.value=t}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(t){this.uniforms.dashSize.value=t}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(t){this.uniforms.dashOffset.value=t}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(t){this.uniforms.gapSize.value=t}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(t){this.uniforms.opacity.value=t}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(t){this.uniforms.resolution.value.copy(t)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(t){!!t!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),t===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}}const Ed=new Vt,a_=new V,o_=new V,In=new Vt,Dn=new Vt,$i=new Vt,Td=new V,wd=new Zt,Nn=new Gb,l_=new V,Mc=new rs,Ec=new Wa,Zi=new Vt;let Ji,Is;function c_(s,e,t){return Zi.set(0,0,-e,1).applyMatrix4(s.projectionMatrix),Zi.multiplyScalar(1/Zi.w),Zi.x=Is/t.width,Zi.y=Is/t.height,Zi.applyMatrix4(s.projectionMatrixInverse),Zi.multiplyScalar(1/Zi.w),Math.abs(Math.max(Zi.x,Zi.y))}function dR(s,e){const t=s.matrixWorld,r=s.geometry,a=r.attributes.instanceStart,l=r.attributes.instanceEnd,d=Math.min(r.instanceCount,a.count);for(let u=0,p=d;u<p;u++){Nn.start.fromBufferAttribute(a,u),Nn.end.fromBufferAttribute(l,u),Nn.applyMatrix4(t);const m=new V,v=new V;Ji.distanceSqToSegment(Nn.start,Nn.end,v,m),v.distanceTo(m)<Is*.5&&e.push({point:v,pointOnLine:m,distance:Ji.origin.distanceTo(v),object:s,face:null,faceIndex:u,uv:null,[o0]:null})}}function hR(s,e,t){const r=e.projectionMatrix,l=s.material.resolution,d=s.matrixWorld,u=s.geometry,p=u.attributes.instanceStart,m=u.attributes.instanceEnd,v=Math.min(u.instanceCount,p.count),_=-e.near;Ji.at(1,$i),$i.w=1,$i.applyMatrix4(e.matrixWorldInverse),$i.applyMatrix4(r),$i.multiplyScalar(1/$i.w),$i.x*=l.x/2,$i.y*=l.y/2,$i.z=0,Td.copy($i),wd.multiplyMatrices(e.matrixWorldInverse,d);for(let x=0,S=v;x<S;x++){if(In.fromBufferAttribute(p,x),Dn.fromBufferAttribute(m,x),In.w=1,Dn.w=1,In.applyMatrix4(wd),Dn.applyMatrix4(wd),In.z>_&&Dn.z>_)continue;if(In.z>_){const L=In.z-Dn.z,A=(In.z-_)/L;In.lerp(Dn,A)}else if(Dn.z>_){const L=Dn.z-In.z,A=(Dn.z-_)/L;Dn.lerp(In,A)}In.applyMatrix4(r),Dn.applyMatrix4(r),In.multiplyScalar(1/In.w),Dn.multiplyScalar(1/Dn.w),In.x*=l.x/2,In.y*=l.y/2,Dn.x*=l.x/2,Dn.y*=l.y/2,Nn.start.copy(In),Nn.start.z=0,Nn.end.copy(Dn),Nn.end.z=0;const E=Nn.closestPointToPointParameter(Td,!0);Nn.at(E,l_);const y=Zy.lerp(In.z,Dn.z,E),g=y>=-1&&y<=1,R=Td.distanceTo(l_)<Is*.5;if(g&&R){Nn.start.fromBufferAttribute(p,x),Nn.end.fromBufferAttribute(m,x),Nn.start.applyMatrix4(d),Nn.end.applyMatrix4(d);const L=new V,A=new V;Ji.distanceSqToSegment(Nn.start,Nn.end,A,L),t.push({point:A,pointOnLine:L,distance:Ji.origin.distanceTo(A),object:s,face:null,faceIndex:x,uv:null,[o0]:null})}}}class c0 extends nr{constructor(e=new jh,t=new qh({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,r=e.attributes.instanceEnd,a=new Float32Array(2*t.count);for(let d=0,u=0,p=t.count;d<p;d++,u+=2)a_.fromBufferAttribute(t,d),o_.fromBufferAttribute(r,d),a[u]=u===0?0:a[u-1],a[u+1]=a[u]+a_.distanceTo(o_);const l=new vh(a,2,1);return e.setAttribute("instanceDistanceStart",new es(l,1,0)),e.setAttribute("instanceDistanceEnd",new es(l,1,1)),this}raycast(e,t){const r=this.material.worldUnits,a=e.camera;a===null&&!r&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const l=e.params.Line2!==void 0&&e.params.Line2.threshold||0;Ji=e.ray;const d=this.matrixWorld,u=this.geometry,p=this.material;Is=p.linewidth+l,u.boundingSphere===null&&u.computeBoundingSphere(),Ec.copy(u.boundingSphere).applyMatrix4(d);let m;if(r)m=Is*.5;else{const _=Math.max(a.near,Ec.distanceToPoint(Ji.origin));m=c_(a,_,p.resolution)}if(Ec.radius+=m,Ji.intersectsSphere(Ec)===!1)return;u.boundingBox===null&&u.computeBoundingBox(),Mc.copy(u.boundingBox).applyMatrix4(d);let v;if(r)v=Is*.5;else{const _=Math.max(a.near,Mc.distanceToPoint(Ji.origin));v=c_(a,_,p.resolution)}Mc.expandByScalar(v),Ji.intersectsBox(Mc)!==!1&&(r?dR(this,t):hR(this,a,t))}onBeforeRender(e){const t=this.material.uniforms;t&&t.resolution&&(e.getViewport(Ed),this.material.uniforms.resolution.value.set(Ed.z,Ed.w))}}class pR extends c0{constructor(e=new l0,t=new qh({color:Math.random()*16777215})){super(e,t),this.isLine2=!0,this.type="Line2"}}const BR=qe.forwardRef(function({points:e,color:t=16777215,vertexColors:r,linewidth:a,lineWidth:l,segments:d,dashed:u,...p},m){var v,_;const x=Mr(g=>g.size),S=qe.useMemo(()=>d?new c0:new pR,[d]),[b]=qe.useState(()=>new qh),E=(r==null||(v=r[0])==null?void 0:v.length)===4?4:3,y=qe.useMemo(()=>{const g=d?new jh:new l0,R=e.map(L=>{const A=Array.isArray(L);return L instanceof V||L instanceof Vt?[L.x,L.y,L.z]:L instanceof at?[L.x,L.y,0]:A&&L.length===3?[L[0],L[1],L[2]]:A&&L.length===2?[L[0],L[1],0]:L});if(g.setPositions(R.flat()),r){t=16777215;const L=r.map(A=>A instanceof Ct?A.toArray():A);g.setColors(L.flat(),E)}return g},[e,d,r,E]);return qe.useLayoutEffect(()=>{S.computeLineDistances()},[e,S]),qe.useLayoutEffect(()=>{u?b.defines.USE_DASH="":delete b.defines.USE_DASH,b.needsUpdate=!0},[u,b]),qe.useEffect(()=>()=>{y.dispose(),b.dispose()},[y]),qe.createElement("primitive",qo({object:S,ref:m},p),qe.createElement("primitive",{object:y,attach:"geometry"}),qe.createElement("primitive",qo({object:b,attach:"material",color:t,vertexColors:!!r,resolution:[x.width,x.height],linewidth:(_=a??l)!==null&&_!==void 0?_:1,dashed:u,transparent:E===4},p)))}),kR=qe.forwardRef(({makeDefault:s,camera:e,regress:t,domElement:r,enableDamping:a=!0,keyEvents:l=!1,onChange:d,onStart:u,onEnd:p,...m},v)=>{const _=Mr(I=>I.invalidate),x=Mr(I=>I.camera),S=Mr(I=>I.gl),b=Mr(I=>I.events),E=Mr(I=>I.setEvents),y=Mr(I=>I.set),g=Mr(I=>I.get),R=Mr(I=>I.performance),L=e||x,A=r||b.connected||S.domElement,N=qe.useMemo(()=>new fR(L),[L]);return mA(()=>{N.enabled&&N.update()},-1),qe.useEffect(()=>(l&&N.connect(l===!0?A:l),N.connect(A),()=>{N.dispose()}),[l,A,t,N,_]),qe.useEffect(()=>{const I=C=>{_(),t&&R.regress(),d&&d(C)},U=C=>{u&&u(C)},H=C=>{p&&p(C)};return N.addEventListener("change",I),N.addEventListener("start",U),N.addEventListener("end",H),()=>{N.removeEventListener("start",U),N.removeEventListener("end",H),N.removeEventListener("change",I)}},[d,u,p,N,_,E]),qe.useEffect(()=>{if(s){const I=g().controls;return y({controls:N}),()=>y({controls:I})}},[s,N]),qe.createElement("primitive",qo({ref:v,object:N,enableDamping:a},m))});export{IR as $,Dg as A,hi as B,KS as C,Er as D,SR as E,mn as F,yR as G,xR as H,A_ as I,U_ as J,O_ as K,Ps as L,Zy as M,Fa as N,Rd as O,$o as P,Us as Q,F_ as R,rr as S,ti as T,Xc as U,at as V,vR as W,nr as X,dc as Y,wR as Z,AR as _,V as a,tR as a0,RR as a1,CR as a2,iy as b,Jn as c,mA as d,Vt as e,s0 as f,NR as g,Th as h,OR as i,DR as j,UR as k,FR as l,ER as m,iR as n,za as o,kR as p,BR as q,TR as r,nR as s,Ni as t,Mr as u,LR as v,PR as w,Wa as x,_R as y,MR as z};
