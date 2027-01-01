var wd=Object.defineProperty,e=(e,t)=>{let n=Object.setPrototypeOf({},null);for(var r in e)wd(n,r,{get:e[r],enumerable:!0});return t&1||wd(n,Symbol.toStringTag,{value:`Module`}),t&2?n:Object.preventExtensions(n)},lm={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},wg={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},i=`attached`,a=`detached`,o=1e3,s=1001,c=1002,l=1003,u=1004,d=1004,f=1005,p=1005,m=1006,h=1007,g=1007,_=1008,v=1008,y=1009,b=1010,x=1011,S=1012,C=1013,w=1014,T=1015,E=1016,D=1017,O=1018,k=1020,A=35902,j=35899,M=1021,N=1022,P=1023,F=1026,ee=1027,I=1028,te=1029,ne=1030,re=1031,ie=1032,ae=1033,oe=33776,se=33777,ce=33778,le=33779,ue=35840,de=35841,fe=35842,pe=35843,me=36196,he=37492,ge=37496,_e=37488,ve=37489,ye=37490,be=37491,xe=37808,Se=37809,Ce=37810,we=37811,Te=37812,Ee=37813,et=37814,tt=37815,nt=37816,rt=37817,it=37818,at=37819,ot=37820,st=37821,ct=36492,L=36494,lt=36495,ut=36283,dt=36284,R=36285,ft=36286,pt=2200,mt=2201,ht=2202,gt=2300,_t=2301,vt=2302,yt=2303,bt=2400,xt=2401,St=2402,Ct=2500,wt=2501,Tt=3200,Et=3201,en=3202,tn=3203,nn=`srgb`,rn=`srgb-linear`,an=`linear`,on=`srgb`,sn=7680,cn=7681,ln=7682,un=7683,dn=34055,fn=34056,pn=5386,mn=35044,hn=35048,gn=35040,_n=35045,vn=35049,yn=35041,bn=35046,xn=35050,Sn=35042,Cn=`300 es`,wn=2e3,Tn=2001,En={COMPUTE:`compute`,RENDER:`render`},er={PERSPECTIVE:`perspective`,LINEAR:`linear`,FLAT:`flat`},tr={NORMAL:`normal`,CENTROID:`centroid`,SAMPLE:`sample`,FIRST:`first`,EITHER:`either`},nr={TEXTURE_COMPARE:`depthTextureCompare`},rr={NONE:0,SHARED:1,FULL:2};function ir(e,t){let n=e.length;for(e.push(t);n>0;){let r=n-1>>1;if(e[r]<=t)break;e[n]=e[r],n=r}e[n]=t}function ar(e){let t=e[0],n=e.pop(),r=e.length;if(r===0)return t;let i=0,a;for(;(a=2*i+1)<r&&(a+1<r&&e[a+1]<e[a]&&a++,!(e[a]>=n));)e[i]=e[a],i=a;return e[i]=n,t}var or={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<`u`&&(or.Float16Array=Float16Array);function sr(e,t){return new or[e](t)}function cr(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function lr(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function ur(){let e=lr(`canvas`);return e.style.display=`block`,e}var dr={},fr=null;function pr(e){fr=e}function mr(){return fr}function hr(...e){let t=`THREE.`+e.shift();fr?fr(`log`,t,...e):console.log(t,...e)}function gr(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=gr(e);let t=`THREE.`+e.shift();if(fr)fr(`warn`,t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=gr(e);let t=`THREE.`+e.shift();if(fr)fr(`error`,t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function _r(...e){let t=e.join(` `);t in dr||(dr[t]=!0,z(...e))}var vr={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},yr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},br=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),xr=1234567,Sr=Math.PI/180,Cr=180/Math.PI;function wr(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(br[e&255]+br[e>>8&255]+br[e>>16&255]+br[e>>24&255]+`-`+br[t&255]+br[t>>8&255]+`-`+br[t>>16&15|64]+br[t>>24&255]+`-`+br[n&63|128]+br[n>>8&255]+`-`+br[n>>16&255]+br[n>>24&255]+br[r&255]+br[r>>8&255]+br[r>>16&255]+br[r>>24&255]).toLowerCase()}function V(e,t,n){return Math.max(t,Math.min(n,e))}function Tr(e,t){return(e%t+t)%t}function Er(e,t,n){return(1-n)*e+n*t}function ei(e){return 2**Math.floor(Math.log2(e))}function ti(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function ni(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ti(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ri(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ti(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var ii={DEG2RAD:Sr,RAD2DEG:Cr,generateUUID:wr,clamp:V,euclideanModulo:Tr,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:Er,damp:function(e,t,n,r){return Er(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(Tr(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(xr=e);let t=xr+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*Sr},radToDeg:function(e){return e*Cr},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:ei,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:z(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:ri,denormalize:ni},H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ai=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(V(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(si.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(si.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return oi.copy(this).projectOnVector(e),this.sub(oi)}reflect(e){return this.sub(oi.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oi=new U,si=new ai,W=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return _r(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ci.makeScale(e,t)),this}rotate(e){return _r(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ci.makeRotation(-e)),this}translate(e,t){return _r(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ci.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ci=new W,li=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ui=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),di=function(){let e={enabled:!0,workingColorSpace:rn,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=fi(e.r),e.g=fi(e.g),e.b=fi(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=pi(e.r),e.g=pi(e.g),e.b=pi(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?an:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[rn]:{primaries:t,whitePoint:r,transfer:an,toXYZ:li,fromXYZ:ui,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:r,transfer:on,toXYZ:li,fromXYZ:ui,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),e}();function fi(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function pi(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var mi,hi=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mi===void 0&&(mi=lr(`canvas`)),mi.width=e.width,mi.height=e.height;let t=mi.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=mi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=lr(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=fi(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(fi(t[e]/255)*255):t[e]=fi(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},gi=0,_i=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gi++}),this.uuid=wr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(vi(r[t].image)):e.push(vi(r[t]))}else e=vi(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function vi(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?hi.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var yi=class extends _i{constructor(e=null){_r(`Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.`),super(e),this.isSource=!0}},bi=0,xi=new U,Si=class e extends yr{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=s,i=s,a=m,o=_,c=P,l=y,u=e.DEFAULT_ANISOTROPY,d=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bi++}),this.uuid=wr(),this.name=``,this.source=new _i(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=l,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xi).x}get height(){return this.source.getSize(xi).y}get depth(){return this.source.getSize(xi).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case o:e.x-=Math.floor(e.x);break;case s:e.x=e.x<0?0:1;break;case c:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case o:e.y-=Math.floor(e.y);break;case s:e.y=e.y<0?0:1;break;case c:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Si.DEFAULT_IMAGE=null,Si.DEFAULT_MAPPING=300,Si.DEFAULT_ANISOTROPY=1;var Ci=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=V(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this.w=V(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this.w=V(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wi=class extends yr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:m,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ci(0,0,e,t),this.scissorTest=!1,this.viewport=new Ci(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Si({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:m,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new _i(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ti=class extends wi{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ei=class extends Si{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=l,this.minFilter=l,this.wrapR=s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ea=class extends Ti{constructor(e=1,t=1,n=1,r={}){super(e,t,r),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Ei(null,e,t,n),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},ta=class extends Si{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=l,this.minFilter=l,this.wrapR=s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},na=class extends Ti{constructor(e=1,t=1,n=1,r={}){super(e,t,r),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new ta(null,e,t,n),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},G=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ra.setFromMatrixColumn(e,0).length(),i=1/ra.setFromMatrixColumn(e,1).length(),a=1/ra.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(aa,e,oa)}lookAt(e,t,n){let r=this.elements;return la.subVectors(e,t),la.lengthSq()===0&&(la.z=1),la.normalize(),sa.crossVectors(n,la),sa.lengthSq()===0&&(Math.abs(n.z)===1?la.x+=1e-4:la.z+=1e-4,la.normalize(),sa.crossVectors(n,la)),sa.normalize(),ca.crossVectors(la,sa),r[0]=sa.x,r[4]=ca.x,r[8]=la.x,r[1]=sa.y,r[5]=ca.y,r[9]=la.y,r[2]=sa.z,r[6]=ca.z,r[10]=la.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],ee=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*ee,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*ee,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*ee,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ra.set(r[0],r[1],r[2]).length(),o=ra.set(r[4],r[5],r[6]).length(),s=ra.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ia.copy(this);let c=1/a,l=1/o,u=1/s;return ia.elements[0]*=c,ia.elements[1]*=c,ia.elements[2]*=c,ia.elements[4]*=l,ia.elements[5]*=l,ia.elements[6]*=l,ia.elements[8]*=u,ia.elements[9]*=u,ia.elements[10]*=u,t.setFromRotationMatrix(ia),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=wn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=wn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ra=new U,ia=new G,aa=new U(0,0,0),oa=new U(1,1,1),sa=new U,ca=new U,la=new U,ua=new G,da=new ai,fa=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(V(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-V(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(V(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-V(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(V(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-V(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ua.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ua,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return da.setFromEuler(this),this.setFromQuaternion(da,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fa.DEFAULT_ORDER=`XYZ`;var pa=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ma=0,ha=new U,ga=new ai,_a=new G,va=new U,ya=new U,ba=new U,xa=new ai,Sa=new U(1,0,0),Ca=new U(0,1,0),wa=new U(0,0,1),Ta={type:`added`},Ea={type:`removed`},eo={type:`childadded`,child:null},to={type:`childremoved`,child:null},no=!0,ro=!0,io=class e extends yr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ma++}),this.uuid=wr(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new fa,r=new ai,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new G},normalMatrix:{value:new W}}),this.matrix=new G,this.matrixWorld=new G,this.matrixAutoUpdate=no,this.matrixWorldAutoUpdate=ro,this.matrixWorldNeedsUpdate=!1,this.layers=new pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ga.setFromAxisAngle(e,t),this.quaternion.multiply(ga),this}rotateOnWorldAxis(e,t){return ga.setFromAxisAngle(e,t),this.quaternion.premultiply(ga),this}rotateX(e){return this.rotateOnAxis(Sa,e)}rotateY(e){return this.rotateOnAxis(Ca,e)}rotateZ(e){return this.rotateOnAxis(wa,e)}translateOnAxis(e,t){return ha.copy(e).applyQuaternion(this.quaternion),this.position.add(ha.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sa,e)}translateY(e){return this.translateOnAxis(Ca,e)}translateZ(e){return this.translateOnAxis(wa,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_a.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?va.copy(e):va.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_a.lookAt(ya,va,this.up):_a.lookAt(va,ya,this.up),this.quaternion.setFromRotationMatrix(_a),r&&(_a.extractRotation(r.matrixWorld),ga.setFromRotationMatrix(_a),this.quaternion.premultiply(ga.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?B(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ta),eo.child=e,this.dispatchEvent(eo),eo.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ea),to.child=e,this.dispatchEvent(to),to.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_a.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_a.multiply(e.parent.matrixWorld)),e.applyMatrix4(_a),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ta),eo.child=e,this.dispatchEvent(eo),eo.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,e,ba),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,xa,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _r(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),no}static set DEFAULT_MATRIX_AUTO_UPDATE(e){_r(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),no=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _r(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ro}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){_r(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ro=e}};io.DEFAULT_UP=new U(0,1,0);var ao=class extends io{constructor(){super(),this.isGroup=!0,this.type=`Group`}},oo={type:`move`},so=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ao,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ao,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ao,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(oo)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ao;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},co={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},lo={h:0,s:0,l:0},uo={h:0,s:0,l:0};function fo(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,di.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=di.workingColorSpace){return this.r=e,this.g=t,this.b=n,di.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=di.workingColorSpace){if(e=Tr(e,1),t=V(t,0,1),n=V(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=fo(i,r,e+1/3),this.g=fo(i,r,e),this.b=fo(i,r,e-1/3)}return di.colorSpaceToWorking(this,r),this}setStyle(e,t=nn){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let n=co[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fi(e.r),this.g=fi(e.g),this.b=fi(e.b),this}copyLinearToSRGB(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return di.workingToColorSpace(po.copy(this),e),Math.round(V(po.r*255,0,255))*65536+Math.round(V(po.g*255,0,255))*256+Math.round(V(po.b*255,0,255))}getHexString(e=nn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=di.workingColorSpace){di.workingToColorSpace(po.copy(this),t);let n=po.r,r=po.g,i=po.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=di.workingColorSpace){return di.workingToColorSpace(po.copy(this),t),e.r=po.r,e.g=po.g,e.b=po.b,e}getStyle(e=nn){di.workingToColorSpace(po.copy(this),e);let t=po.r,n=po.g,r=po.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(lo),this.setHSL(lo.h+e,lo.s+t,lo.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(lo),e.getHSL(uo),lo.s===0&&(lo.h=uo.h),uo.s===0&&(uo.h=lo.h);let n=Er(lo.h,uo.h,t),r=Er(lo.s,uo.s,t),i=Er(lo.l,uo.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},po=new K;K.NAMES=co;var mo=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new K(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},ho=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new K(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},go=class extends io{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fa,this.environmentIntensity=1,this.environmentRotation=new fa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_o=new U,vo=new U,yo=new U,bo=new U,xo=new U,So=new U,Co=new U,wo=new U,To=new U,Eo=new U,es=new Ci,ts=new Ci,ns=new Ci,rs=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),_o.subVectors(e,t),r.cross(_o);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){_o.subVectors(r,t),vo.subVectors(n,t),yo.subVectors(e,t);let a=_o.dot(_o),o=_o.dot(vo),s=_o.dot(yo),c=vo.dot(vo),l=vo.dot(yo),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,bo)!==null&&bo.x>=0&&bo.y>=0&&bo.x+bo.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,bo)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,bo.x),s.addScaledVector(a,bo.y),s.addScaledVector(o,bo.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return es.setScalar(0),ts.setScalar(0),ns.setScalar(0),es.fromBufferAttribute(e,t),ts.fromBufferAttribute(e,n),ns.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(es,i.x),a.addScaledVector(ts,i.y),a.addScaledVector(ns,i.z),a}static isFrontFacing(e,t,n,r){return _o.subVectors(n,t),vo.subVectors(e,t),_o.cross(vo).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _o.subVectors(this.c,this.b),vo.subVectors(this.a,this.b),_o.cross(vo).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;xo.subVectors(r,n),So.subVectors(i,n),wo.subVectors(e,n);let s=xo.dot(wo),c=So.dot(wo);if(s<=0&&c<=0)return t.copy(n);To.subVectors(e,r);let l=xo.dot(To),u=So.dot(To);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(xo,a);Eo.subVectors(e,i);let f=xo.dot(Eo),p=So.dot(Eo);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(So,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Co.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Co,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(xo,a).addScaledVector(So,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},is=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(os.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(os.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=os.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,os):os.fromBufferAttribute(r,t),os.applyMatrix4(e.matrixWorld),this.expandByPoint(os);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ss.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ss.copy(e.boundingBox)),ss.applyMatrix4(e.matrixWorld),this.union(ss)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,os),os.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ms),hs.subVectors(this.max,ms),cs.subVectors(e.a,ms),ls.subVectors(e.b,ms),us.subVectors(e.c,ms),!ys(vs,cs,ls,us,hs)))return!1;ds.subVectors(ls,cs),fs.subVectors(us,ls),ps.subVectors(cs,us);let t=[0,-ds.z,ds.y,0,-fs.z,fs.y,0,-ps.z,ps.y,ds.z,0,-ds.x,fs.z,0,-fs.x,ps.z,0,-ps.x,-ds.y,ds.x,0,-fs.y,fs.x,0,-ps.y,ps.x,0];return ys(t,cs,ls,us,hs)?(gs.crossVectors(ds,fs),t=[gs.x,gs.y,gs.z],ys(t,cs,ls,us,hs)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,os).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(os).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(as)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},as=[new U,new U,new U,new U,new U,new U,new U,new U],os=new U,ss=new is,cs=new U,ls=new U,us=new U,ds=new U,fs=new U,ps=new U,ms=new U,hs=new U,gs=new U,_s=new U,vs=[1,0,0,0,1,0,0,0,1];function ys(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){_s.fromArray(e,a);let o=i.x*Math.abs(_s.x)+i.y*Math.abs(_s.y)+i.z*Math.abs(_s.z),s=t.dot(_s),c=n.dot(_s),l=r.dot(_s);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var bs=new U,xs=new H,Ss=0,Cs=class extends yr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ss++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=mn,this.updateRanges=[],this.gpuType=T,this.version=0,this._normalizationScale=e===void 0?void 0:ti(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xs.fromBufferAttribute(this,t),xs.applyMatrix3(e),this.setXY(t,xs.x,xs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bs.fromBufferAttribute(this,t),bs.applyMatrix3(e),this.setXYZ(t,bs.x,bs.y,bs.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bs.fromBufferAttribute(this,t),bs.applyMatrix4(e),this.setXYZ(t,bs.x,bs.y,bs.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bs.fromBufferAttribute(this,t),bs.applyNormalMatrix(e),this.setXYZ(t,bs.x,bs.y,bs.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bs.fromBufferAttribute(this,t),bs.transformDirection(e),this.setXYZ(t,bs.x,bs.y,bs.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ni(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ri(e,this.array):Math.round(e*t)}},ws=class extends Cs{constructor(e,t,n){super(new Int8Array(e),t,n)}},Ts=class extends Cs{constructor(e,t,n){super(new Uint8Array(e),t,n)}},Es=class extends Cs{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},ec=class extends Cs{constructor(e,t,n){super(new Int16Array(e),t,n)}},tc=class extends Cs{constructor(e,t,n){super(new Uint16Array(e),t,n)}},nc=class extends Cs{constructor(e,t,n){super(new Int32Array(e),t,n)}},rc=class extends Cs{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ic=class extends Cs{constructor(e,t,n){typeof Float16Array<`u`?super(new Float16Array(e),t,n):(_r(`Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array.`),super(new Float32Array(e),t,n)),this.isFloat16BufferAttribute=!0}},q=class extends Cs{constructor(e,t,n){super(new Float32Array(e),t,n)}},ac=new is,oc=new U,sc=new U,cc=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ac.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oc.subVectors(e,this.center);let t=oc.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(oc,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oc.copy(e.center).add(sc)),this.expandByPoint(oc.copy(e.center).sub(sc)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},lc=0,uc=new G,dc=new io,fc=new U,pc=new is,mc=new is,hc=new U,gc=new U,_c=new U,J=class e extends yr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lc++}),this.uuid=wr(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?rc:tc)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return uc.makeRotationFromQuaternion(e),this.applyMatrix4(uc),this}rotateX(e){return uc.makeRotationX(e),this.applyMatrix4(uc),this}rotateY(e){return uc.makeRotationY(e),this.applyMatrix4(uc),this}rotateZ(e){return uc.makeRotationZ(e),this.applyMatrix4(uc),this}translate(e,t,n){return uc.makeTranslation(e,t,n),this.applyMatrix4(uc),this}scale(e,t,n){return uc.makeScale(e,t,n),this.applyMatrix4(uc),this}lookAt(e){return dc.lookAt(e),dc.updateMatrix(),this.applyMatrix4(dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fc).negate(),this.translate(fc.x,fc.y,fc.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new q(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];pc.setFromBufferAttribute(n),this.morphTargetsRelative?(gc.addVectors(this.boundingBox.min,pc.min),_c.addVectors(this.boundingBox.max,pc.max),this.boundingBox.expandByPoint(gc),this.boundingBox.expandByPoint(_c)):(this.boundingBox.expandByPoint(pc.min),this.boundingBox.expandByPoint(pc.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(pc.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mc.setFromBufferAttribute(n),this.morphTargetsRelative?(gc.addVectors(pc.min,mc.min),_c.addVectors(pc.max,mc.max),pc.expandByPoint(gc),pc.expandByPoint(_c)):(pc.expandByPoint(mc.min),pc.expandByPoint(mc.max))}pc.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)hc.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(hc));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)hc.fromBufferAttribute(a,t),o&&(fc.fromBufferAttribute(e,t),hc.add(fc)),r=Math.max(r,n.distanceToSquared(hc))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Cs(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Cs(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hc.fromBufferAttribute(e,t),hc.normalize(),e.setXYZ(t,hc.x,hc.y,hc.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Cs(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},vc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=mn,this.updateRanges=[],this.version=0,this.uuid=wr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=yc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=yc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function yc(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=wr()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var bc=new U,xc=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:ti(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)bc.fromBufferAttribute(this,t),bc.applyMatrix4(e),this.setXYZ(t,bc.x,bc.y,bc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bc.fromBufferAttribute(this,t),bc.applyNormalMatrix(e),this.setXYZ(t,bc.x,bc.y,bc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bc.fromBufferAttribute(this,t),bc.transformDirection(e),this.setXYZ(t,bc.x,bc.y,bc.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){hr(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Cs(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){hr(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?ni(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ri(e,this.data.array):Math.round(e*t)}},Sc=new U,Cc=new U,wc=new W,Tc=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Sc.subVectors(n,t).cross(Cc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Sc),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wc.getNormalMatrix(e),r=this.coplanarPoint(Sc).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ec=0,el=class extends yr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ec++}),this.uuid=wr(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sn,this.stencilZFail=sn,this.stencilZPass=sn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new K().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Tc().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},tl=class extends el{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new K(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},nl,rl=new U,il=new U,al=new U,ol=new H,sl=new H,cl=new G,ll=new U,ul=new U,dl=new U,fl=new H,pl=new H,ml=new H,hl=class extends io{constructor(e=new tl){if(super(),this.isSprite=!0,this.type=`Sprite`,nl===void 0){nl=new J;let e=new vc(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);nl.setIndex([0,1,2,0,2,3]),nl.setAttribute(`position`,new xc(e,3,0,!1)),nl.setAttribute(`uv`,new xc(e,2,3,!1))}this.geometry=nl,this.material=e,this.center=new H(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&B(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),il.setFromMatrixScale(this.matrixWorld),cl.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),al.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&il.multiplyScalar(-al.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;gl(ll.set(-.5,-.5,0),al,a,il,r,i),gl(ul.set(.5,-.5,0),al,a,il,r,i),gl(dl.set(.5,.5,0),al,a,il,r,i),fl.set(0,0),pl.set(1,0),ml.set(1,1);let o=e.ray.intersectTriangle(ll,ul,dl,!1,rl);if(o===null&&(gl(ul.set(-.5,.5,0),al,a,il,r,i),pl.set(0,1),(o=e.ray.intersectTriangle(ll,dl,ul,!1,rl))===null))return;let s=e.ray.origin.distanceTo(rl);s<e.near||s>e.far||t.push({distance:s,point:rl.clone(),uv:rs.getInterpolation(rl,ll,ul,dl,fl,pl,ml,new H),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function gl(e,t,n,r,i,a){ol.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?sl.copy(ol):(sl.x=a*ol.x-i*ol.y,sl.y=i*ol.x+a*ol.y),e.copy(t),e.x+=sl.x,e.y+=sl.y,e.applyMatrix4(cl)}var _l=new U,vl=new U,yl=class extends io{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type=`LOD`,Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(e){super.copy(e,!1);let t=e.levels;for(let e=0,n=t.length;e<n;e++){let n=t[e];this.addLevel(n.object.clone(),n.distance,n.hysteresis)}return this.autoUpdate=e.autoUpdate,this.transition=e.transition,this}addLevel(e,t=0,n=0){t=Math.abs(t);let r=this.levels,i=0;for(;i<r.length&&!(t<r[i].distance);i++);return r.splice(i,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let e=t.splice(n,1);return this.remove(e[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,r;for(n=1,r=t.length;n<r;n++){let r=t[n].distance;if(t[n].object.visible&&this.transition===!1&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){_l.setFromMatrixPosition(this.matrixWorld);let n=e.ray.origin.distanceTo(_l);this.getObjectForDistance(n).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){_l.setFromMatrixPosition(e.matrixWorld),vl.setFromMatrixPosition(this.matrixWorld);let n=_l.distanceTo(vl)/e.zoom,r,i;for(t[0].object.visible=!0,r=1,i=t.length;r<i;r++){let e=t[r].distance;if(t[r].object.visible&&this.transition===!1&&(e-=e*t[r].hysteresis),n>=e)t[r-1].object.visible=!1,t[r].object.visible=!0;else break}if(this._currentLevel=r-1,this._transitionProgress=0,this.transition===!0&&r<i&&t[r].hysteresis>0){let e=t[r].distance,i=e*(1-Math.min(t[r].hysteresis,1));n>i&&(t[r].object.visible=!0,this._transitionProgress=(n-i)/(e-i),r++)}for(;r<i;r++)t[r].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.transition=this.transition,t.object.levels=[];let n=this.levels;for(let e=0,r=n.length;e<r;e++){let r=n[e];t.object.levels.push({object:r.object.uuid,distance:r.distance,hysteresis:r.hysteresis})}return t}},bl=new U,xl=new U,Sl=new U,Cl=new U,wl=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bl)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bl.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bl.copy(this.origin).addScaledVector(this.direction,t),bl.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){xl.copy(e).add(t).multiplyScalar(.5),Sl.copy(t).sub(e).normalize(),Cl.copy(this.origin).sub(xl);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Sl),o=Cl.dot(this.direction),s=-Cl.dot(Sl),c=Cl.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(xl).addScaledVector(Sl,d),f}intersectSphere(e,t){if(e.radius<0)return null;bl.subVectors(e.center,this.origin);let n=bl.dot(this.direction),r=bl.dot(bl)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,bl)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,ee=1/w,I=T-P*D,te=E-F*D,ne=O-P*A,re=k-F*A,ie=j-P*N,ae=M-F*N,oe=ie*re-ae*ne,se=I*ae-te*ie,ce=ne*te-re*I;if(r){if(oe<0||se<0||ce<0)return null}else if((oe<0||se<0||ce<0)&&(oe>0||se>0||ce>0))return null;let le=oe+se+ce;if(le===0)return null;let ue=ee*(oe*D+se*A+ce*N);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tl=class extends el{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fa,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},El=new G,eu=new wl,tu=new cc,nu=new U,ru=new U,iu=new U,au=new U,ou=new U,su=new U,cu=new U,lu=new H,uu=new H,du=new H,fu=new Ci,pu=new Ci,mu=new U,hu=new U,gu=class extends io{constructor(e=new J,t=new Tl){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){pu.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(fu.fromBufferAttribute(a[e],t),o?pu.addScaledVector(fu,r):pu.addScaledVector(fu.sub(n),r))}n.add(pu)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tu.copy(n.boundingSphere),tu.applyMatrix4(i),eu.copy(e.ray).recast(e.near),tu.containsPoint(eu.origin)===!1&&(eu.intersectSphere(tu,nu)===null||eu.origin.distanceToSquared(nu)>(e.far-e.near)**2)||(El.copy(i).invert(),eu.copy(e.ray).applyMatrix4(El),(n.boundingBox===null||eu.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,eu)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=_u(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=_u(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=_u(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=_u(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function _u(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ru),e.getVertexAttribute(`position`,c,iu),e.getVertexAttribute(`position`,l,au);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;hu.copy(s),hu.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(hu);return c<n.near||c>n.far?null:{distance:c,point:hu.clone(),object:e}}(e,t,n,r,ru,iu,au,mu);if(u){let t=new U;rs.getBarycoord(mu,ru,iu,au,t),i&&(e.getVertexAttribute(`uv`,s,lu),e.getVertexAttribute(`uv`,c,uu),e.getVertexAttribute(`uv`,l,du),u.uv=new H().addScaledVector(lu,t.x).addScaledVector(uu,t.y).addScaledVector(du,t.z)),a&&(e.getVertexAttribute(`uv1`,s,lu),e.getVertexAttribute(`uv1`,c,uu),e.getVertexAttribute(`uv1`,l,du),u.uv1=new H().addScaledVector(lu,t.x).addScaledVector(uu,t.y).addScaledVector(du,t.z)),o&&(e.getVertexAttribute(`normal`,s,ou),e.getVertexAttribute(`normal`,c,su),e.getVertexAttribute(`normal`,l,cu),u.normal=new U().addScaledVector(ou,t.x).addScaledVector(su,t.y).addScaledVector(cu,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new U,materialIndex:0};rs.getNormal(ru,iu,au,n.normal),u.face=n,u.barycoord=t}return u}var vu=new Ci,yu=new Ci,bu=new Ci,xu=new Ci,Su=new Ci,Cu=new U,wu=new cc,Tu=new G,Eu=new wl,ed=class extends gu{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=i,this.bindMatrix=new G,this.bindMatrixInverse=new G,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new is),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Cu),this.boundingBox.expandByPoint(Cu)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new cc),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Cu),this.boundingSphere.expandByPoint(Cu)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wu.copy(this.boundingSphere),wu.applyMatrix4(r),e.ray.intersectsSphere(wu)!==!1&&(Tu.copy(r).invert(),Eu.copy(e.ray).applyMatrix4(Tu),this.boundingBox===null||Eu.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Eu))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(Su.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Su),n.x=Su.x,n.y=Su.y,n.z=Su.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ci,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():z(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;yu.fromBufferAttribute(r.attributes.skinIndex,e),bu.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(vu.copy(t),t.set(0,0,0,0)):(vu.set(t.x,t.y,t.z,1),t.set(0,0,0)),vu.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=bu.getComponent(e);if(r!==0){let i=yu.getComponent(e);xu.copy(vu).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(xu,r)}}return t.isVector4&&(t.w=vu.w),t.applyMatrix4(this.bindMatrixInverse)}},td=class extends io{constructor(){super(),this.isBone=!0,this.type=`Bone`}},nd=class extends Si{constructor(e=null,t=1,n=1,r,i,a,o,s,c=l,u=l,d,f){super(null,a,o,s,c,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rd=new G,id=new G,ad=class e{constructor(e=[],t=[]){this.uuid=wr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){z(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new G)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new G;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:id;rd.multiplyMatrices(i,t[r]),rd.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new nd(t,e,e,P,T);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(z(`Skeleton: No bone found with UUID:`,r),i=new td),this.bones.push(i),this.boneInverses.push(new G().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},od=class extends Cs{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},sd=new G,cd=new G,ld=[],ud=new is,dd=new G,fd=new gu,pd=new cc,md=class extends gu{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new od(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,dd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new is),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sd),ud.copy(e.boundingBox).applyMatrix4(sd),this.boundingBox.union(ud)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new cc),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sd),pd.copy(e.boundingSphere).applyMatrix4(sd),this.boundingSphere.union(pd)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(fd.geometry=this.geometry,fd.material=this.material,fd.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pd.copy(this.boundingSphere),pd.applyMatrix4(n),e.ray.intersectsSphere(pd)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,sd),cd.multiplyMatrices(n,sd),fd.matrixWorld=cd,fd.raycast(e,ld);for(let e=0,n=ld.length;e<n;e++){let n=ld[e];n.instanceId=i,n.object=this,t.push(n)}ld.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new od(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new nd(new Float32Array(r*this.count),r,this.count,I,T));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},hd=new cc,gd=new H(.5,.5),_d=new U,vd=class{constructor(e=new Tc,t=new Tc,n=new Tc,r=new Tc,i=new Tc,a=new Tc){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hd.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hd.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hd)}intersectsSprite(e){return hd.center.set(0,0,0),hd.radius=.7071067811865476+gd.distanceTo(e.center),hd.applyMatrix4(e.matrixWorld),this.intersectsSphere(hd)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(_d.x=r.normal.x>0?e.max.x:e.min.x,_d.y=r.normal.y>0?e.max.y:e.min.y,_d.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(_d)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yd=new G,bd=class e{constructor(){this.coordinateSystem=wn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];yd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new vd),n[e].setFromProjectionMatrix(yd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new vd),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}};function xd(e,t){return e-t}function Sd(e,t){return e.z-t.z}function Cd(e,t){return t.z-e.z}var t=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let i=this.pool,a=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1,index:-1});let o=i[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},Td=new G,Ed=new K(1,1,1),ef=new vd,tf=new bd,nf=new is,rf=new cc,af=new U,of=new U,sf=new U,cf=new U,lf=new t,uf=new gu,df=[];function ff(e,t,n=0){let r=t.itemSize;if(e.isInterleavedBufferAttribute||e.array.constructor!==t.array.constructor){let i=e.count;for(let a=0;a<i;a++)for(let i=0;i<r;i++)t.setComponent(a+n,i,e.getComponent(a,i))}else t.array.set(e.array,n*r);t.needsUpdate=!0}function pf(e,t){if(e.constructor!==t.constructor){let n=Math.min(e.length,t.length);for(let r=0;r<n;r++)t[r]=e[r]}else{let n=Math.min(e.length,t.length);t.set(new e.constructor(e.buffer,0,n))}}var mf=class extends gu{constructor(e,t,n=t*2,r){super(new J,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(e){if(e===0)return this._indirectTexture;let t=this._indirectTextures,n=t[e-1];return n===void 0&&(n=this._createIndirectTexture(),t[e-1]=n),n}_createIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);return e=Math.ceil(e),new nd(new Uint32Array(e*e),e,e,te,w)}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new nd(new Float32Array(e*e*4),e,e,P,T);this._matricesTexture=t}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new nd(new Float32Array(e*e*4).fill(1),e,e,P,T);t.colorSpace=di.workingColorSpace,this._colorsTexture=t}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let{array:i,itemSize:a,normalized:o}=e.getAttribute(r),s=new Cs(new i.constructor(n*a),a,o);t.setAttribute(r,s)}if(e.getIndex()!==null){let e=n>65535?new Uint32Array(r):new Uint16Array(r);t.setIndex(new Cs(e,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw Error(`THREE.BatchedMesh: All geometries must consistently have "index".`);for(let n in t.attributes){if(!e.hasAttribute(n))throw Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let r=e.getAttribute(n),i=t.getAttribute(n);if(r.itemSize!==i.itemSize||r.normalized!==i.normalized)throw Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,r=t.length;n<r;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Td),this.getBoundingBoxAt(r,nf).applyMatrix4(Td),e.union(nf)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cc);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,r=t.length;n<r;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Td),this.getBoundingSphereAt(r,rf).applyMatrix4(Td),e.union(rf)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw Error(`THREE.BatchedMesh: Maximum item count reached.`);let t={visible:!0,active:!0,geometryIndex:e},n=null;this._availableInstanceIds.length>0?(n=ar(this._availableInstanceIds),this._instanceInfo[n]=t):(n=this._instanceInfo.length,this._instanceInfo.push(t));let r=this._matricesTexture;Td.identity().toArray(r.image.data,n*16),r.needsUpdate=!0;let i=this._colorsTexture;return i&&(Ed.toArray(i.image.data,n*4),i.needsUpdate=!0),this._visibilityChanged=!0,n}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},i=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=t===-1?e.getAttribute(`position`).count:t;let a=e.getIndex(),o;if(a!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=n===-1?a.count:n),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw Error(`THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.`);return this._availableGeometryIds.length>0?i[o=ar(this._availableGeometryIds)]=r:(o=this._geometryCount,this._geometryCount++,i.push(r)),this.setGeometryAt(o,e),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,o}setGeometryAt(e,t){if(e>=this._geometryCount)throw Error(`THREE.BatchedMesh: Maximum geometry count reached.`);this._validateGeometry(t);let n=this.geometry,r=n.getIndex()!==null,i=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(r&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw Error(`THREE.BatchedMesh: Reserved space not large enough for provided geometry.`);let s=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute(`position`).count;for(let e in n.attributes){let r=t.getAttribute(e),i=n.getAttribute(e);ff(r,i,s);let a=r.itemSize;for(let e=r.count,t=c;e<t;e++){let t=s+e;for(let e=0;e<a;e++)i.setComponent(t,e,0)}i.needsUpdate=!0,i.addUpdateRange(s*a,c*a)}if(r){let e=o.indexStart,n=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let t=0;t<a.count;t++)i.setX(e+t,s+a.getX(t));for(let t=a.count,r=n;t<r;t++)i.setX(e+t,s);i.needsUpdate=!0,i.addUpdateRange(e,o.reservedIndexCount)}return o.start=r?o.indexStart:o.vertexStart,o.count=r?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let t=0,r=n.length;t<r;t++)n[t].active&&n[t].geometryIndex===e&&this.deleteInstance(t);return t[e].active=!1,ir(this._availableGeometryIds,e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,ir(this._availableInstanceIds,e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,r=n.map((e,t)=>t).sort((e,t)=>n[e].vertexStart-n[t].vertexStart),i=this.geometry;for(let a=0,o=n.length;a<o;a++){let o=n[r[a]];if(o.active!==!1){if(i.index!==null){if(o.indexStart!==t){let{indexStart:n,vertexStart:r,reservedIndexCount:a}=o,s=i.index,c=s.array,l=e-r;for(let e=n;e<n+a;e++)c[e]=c[e]+l;s.array.copyWithin(t,n,n+a),s.addUpdateRange(t,a),s.needsUpdate=!0,o.indexStart=t}t+=o.reservedIndexCount}if(o.vertexStart!==e){let{vertexStart:t,reservedVertexCount:n}=o,r=i.attributes;for(let i in r){let a=r[i],{array:o,itemSize:s}=a;o.copyWithin(e*s,t*s,(t+n)*s),a.addUpdateRange(e*s,n*s),a.needsUpdate=!0}o.vertexStart=e}e+=o.reservedVertexCount,o.start=i.index?o.indexStart:o.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,r=this._geometryInfo[e];if(r.boundingBox===null){let e=new is,t=n.index,i=n.attributes.position;for(let n=r.start,a=r.start+r.count;n<a;n++){let r=n;t&&(r=t.getX(r)),e.expandByPoint(af.fromBufferAttribute(i,r))}r.boundingBox=e}return t.copy(r.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,r=this._geometryInfo[e];if(r.boundingSphere===null){let t=new cc;this.getBoundingBoxAt(e,nf),nf.getCenter(t.center);let i=n.index,a=n.attributes.position,o=0;for(let e=r.start,n=r.start+r.count;e<n;e++){let n=e;i&&(n=i.getX(n)),af.fromBufferAttribute(a,n),o=Math.max(o,t.center.distanceToSquared(af))}t.radius=Math.sqrt(o),r.boundingSphere=t}return t.copy(r.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,r=this._matricesTexture.image.data;return t.toArray(r,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t||(this._instanceInfo[e].visible=t,this._visibilityChanged=!0),this}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(xd);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let r=new Int32Array(e),i=new Int32Array(e);pf(this._multiDrawCounts,r),pf(this._multiDrawStarts,i),this._multiDrawCounts=r,this._multiDrawStarts=i;let a=new Int32Array(e),o=new Int32Array(e),s=new Int32Array(e);pf(this._mergedDrawCounts,a),pf(this._mergedDrawStarts,o),pf(this._mergedDrawInstanceCounts,s),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=s,this._maxInstanceCount=e;let c=this._indirectTexture,l=this._matricesTexture,u=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),pf(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),l.dispose(),this._initMatricesTexture(),pf(l.image.data,this._matricesTexture.image.data),u&&(u.dispose(),this._initColorsTexture(),pf(u.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(e=>e.active);if(Math.max(...n.map(e=>e.vertexStart+e.reservedVertexCount))>e)throw Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(e=>e.indexStart+e.reservedIndexCount))>t)throw Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new J,this._initializeGeometry(r));let i=this.geometry;r.index&&pf(r.index.array,i.index.array);for(let e in r.attributes)pf(r.attributes[e].array,i.attributes[e].array);this._visibilityChanged=!0}raycast(e,t){let n=this._instanceInfo,r=this._geometryInfo,i=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),rf.copy(this.boundingSphere),rf.applyMatrix4(i),e.ray.intersectsSphere(rf)!==!1){uf.material=this.material,uf.geometry.index=a.index,uf.geometry.attributes=a.attributes,uf.geometry.boundingBox===null&&(uf.geometry.boundingBox=new is),uf.geometry.boundingSphere===null&&(uf.geometry.boundingSphere=new cc);for(let a=0,o=n.length;a<o;a++){if(!n[a].visible||!n[a].active)continue;let o=n[a].geometryIndex,s=r[o];uf.geometry.setDrawRange(s.start,s.count),this.getMatrixAt(a,uf.matrixWorld).premultiply(i),this.getBoundingBoxAt(o,uf.geometry.boundingBox),this.getBoundingSphereAt(o,uf.geometry.boundingSphere),uf.raycast(e,df);for(let e=0,n=df.length;e<n;e++){let n=df[e];n.object=this,n.batchId=a,t.push(n)}df.length=0}uf.material=null,uf.geometry.index=null,uf.geometry.attributes={},uf.geometry.setDrawRange(0,1/0)}}copy(e,t){return super.copy(e,t),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this.customSort=e.customSort,this._geometryInfo=e._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox===null?null:e.boundingBox.clone(),boundingSphere:e.boundingSphere===null?null:e.boundingSphere.clone()})),this._instanceInfo=e._instanceInfo.map(e=>({...e})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._multiDrawCount=e._multiDrawCount,this._mergedDrawCount=e._mergedDrawCount,this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture===null?this._colorsTexture=null:(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let e of this._indirectTextures)e!==void 0&&e.dispose();this._indirectTextures=[]}_updateDrawParameters(e,t,n,r=`multiDraw`,i=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=t.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,s=1;n.wireframe&&(s=2,o=t.attributes.position.count>65535?4:2);let c=this._instanceInfo,l=this._multiDrawStarts,u=this._multiDrawCounts,d=this._mergedDrawStarts,f=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,m=this._geometryInfo,h=this.perObjectFrustumCulled,g=i.image.data,_=e.isArrayCamera?tf:ef;h&&(e.isArrayCamera?_.setFromArrayCamera(e):(Td.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),_.setFromProjectionMatrix(Td,e.coordinateSystem,e.reversedDepth)));let v=0,y=0;if(this.sortObjects){Td.copy(this.matrixWorld).invert(),of.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Td),sf.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(Td);for(let e=0,t=c.length;e<t;e++)if(c[e].visible&&c[e].active){let t=c[e].geometryIndex;this.getMatrixAt(e,Td),this.getBoundingSphereAt(t,rf).applyMatrix4(Td);let n=!1;if(h&&(n=!_.intersectsSphere(rf)),!n){let n=m[t],r=cf.subVectors(rf.center,of).dot(sf);lf.push(n.start,n.count,r,e)}}let t=lf.list,i=this.customSort;i===null?t.sort(n.transparent?Cd:Sd):i.call(this,t,e);for(let e=0,n=t.length;e<n;e++){let n=t[e],i=n.start*o*s,a=n.count*s;r===`merged`?y>0&&d[y-1]===i&&f[y-1]===a?p[y-1]++:(d[y]=i,f[y]=a,p[y]=1,y++):(l[v]=i,u[v]=a),g[v]=n.index,v++}lf.reset()}else for(let e=0,t=c.length;e<t;e++)if(c[e].visible&&c[e].active){let t=c[e].geometryIndex,n=!1;if(h&&(this.getMatrixAt(e,Td),this.getBoundingSphereAt(t,rf).applyMatrix4(Td),n=!_.intersectsSphere(rf)),!n){let n=m[t],i=n.start*o*s,a=n.count*s;r===`merged`?y>0&&d[y-1]===i&&f[y-1]===a?p[y-1]++:(d[y]=i,f[y]=a,p[y]=1,y++):(l[v]=i,u[v]=a),g[v]=e,v++}}i.needsUpdate=!0,this._multiDrawCount=v,this._mergedDrawCount=y,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(e,t,n,r,i){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,r,i)}onBeforeShadow(e,t,n,r,i,a){e.isWebGPURenderer!==!0&&this._updateDrawParameters(r,i,a)}},hf=class extends el{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},gf=new U,_f=new U,vf=new G,yf=new wl,bf=new cc,xf=new U,Sf=new U,Cf=class extends io{constructor(e=new J,t=new hf){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)gf.fromBufferAttribute(t,e-1),_f.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=gf.distanceTo(_f);e.setAttribute(`lineDistance`,new q(n,1))}else z(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bf.copy(n.boundingSphere),bf.applyMatrix4(r),bf.radius+=i,e.ray.intersectsSphere(bf)===!1)return;vf.copy(r).invert(),yf.copy(e.ray).applyMatrix4(vf);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=wf(this,e,yf,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=wf(this,e,yf,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=wf(this,e,yf,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=wf(this,e,yf,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function wf(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(gf.fromBufferAttribute(s,i),_f.fromBufferAttribute(s,a),n.distanceSqToSegment(gf,_f,xf,Sf)>r)return;xf.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(xf);if(!(c<t.near||c>t.far))return{distance:c,point:Sf.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Tf=new U,Ef=new U,ep=class extends Cf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Tf.fromBufferAttribute(t,e),Ef.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Tf.distanceTo(Ef);e.setAttribute(`lineDistance`,new q(n,1))}else z(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},tp=class extends Cf{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},np=class extends el{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new K(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rp=new G,ip=new wl,ap=new cc,op=new U,sp=class extends io{constructor(e=new J,t=new np){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ap.copy(n.boundingSphere),ap.applyMatrix4(r),ap.radius+=i,e.ray.intersectsSphere(ap)===!1)return;rp.copy(r).invert(),ip.copy(e.ray).applyMatrix4(rp);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);op.fromBufferAttribute(l,n),cp(op,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)op.fromBufferAttribute(l,a),cp(op,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function cp(e,t,n,r,i,a,o){let s=ip.distanceSqToPoint(e);if(s<n){let n=new U;ip.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var lp=class extends Si{constructor(e,t,n,r,i=m,a=m,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let l=this;function u(){l.needsUpdate=!0,l._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u)}`requestVideoFrameCallback`in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;!(`requestVideoFrameCallback`in e)&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},up=class extends lp{constructor(e,t,n,r,i,a,o,s){super({},e,t,n,r,i,a,o,s),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},dp=class extends Si{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=l,this.minFilter=l,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new _i(Object.assign({},e.image)),this}},fp=class extends Si{constructor(e=[],t,n,r,i,a,o,s,c,l,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},pp=class extends fp{constructor(e,t,n,r,i,a){super(e,t,n,i,a),this.isCompressedArrayTexture=!0,this.image.depth=r,this.wrapR=s,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},mp=class extends fp{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,301),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},hp=class extends Si{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gp=class extends Si{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_p=class extends Si{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let l=e?e.parentNode:null;l!==null&&`requestPaint`in l&&(l.onpaint=()=>{this.needsUpdate=!0},l.requestPaint())}dispose(){let e=this.image?this.image.parentNode:null;e!==null&&`onpaint`in e&&(e.onpaint=null),super.dispose()}},vp=class extends Si{constructor(e,t,n=w,r,i,a,o=l,s=l,c,u=F,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,a,o,s,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _i(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},yp=class extends vp{constructor(e,t=w,n=301,r,i,a=l,o=l,s,c=F){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,a,o,s,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},bp=class extends Si{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xp=class e extends J{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new q(c,3)),this.setAttribute(`normal`,new q(l,3)),this.setAttribute(`uv`,new q(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Sp=class e extends J{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new U,g=new U;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new q(o,3)),this.setAttribute(`normal`,new q(s,3)),this.setAttribute(`uv`,new q(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Cp=class e extends J{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new H;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new q(a,3)),this.setAttribute(`normal`,new q(o,3)),this.setAttribute(`uv`,new q(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},wp=class e extends J{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new q(u,3)),this.setAttribute(`normal`,new q(d,3)),this.setAttribute(`uv`,new q(f,2));function _(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Tp=class e extends wp{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ep=class e extends J{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new U,t=new U,n=new U,r=new U,o=new H,s=new H,c=new H;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new q(i,3)),this.setAttribute(`normal`,new q(i.slice(),3)),this.setAttribute(`uv`,new q(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},em=class e extends Ep{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},tm=new U,nm=new U,rm=new U,im=new rs,am=class extends J{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.cos(Sr*t),r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=[0,0,0],s=[`a`,`b`,`c`],c=[,,,],l=new Map,u=[];for(let e=0;e<a;e+=3){r?(o[0]=r.getX(e),o[1]=r.getX(e+1),o[2]=r.getX(e+2)):(o[0]=e,o[1]=e+1,o[2]=e+2);let{a:t,b:a,c:d}=im;if(t.fromBufferAttribute(i,o[0]),a.fromBufferAttribute(i,o[1]),d.fromBufferAttribute(i,o[2]),im.getNormal(rm),c[0]=`${Math.round(t.x*1e4)},${Math.round(t.y*1e4)},${Math.round(t.z*1e4)}`,c[1]=`${Math.round(a.x*1e4)},${Math.round(a.y*1e4)},${Math.round(a.z*1e4)}`,c[2]=`${Math.round(d.x*1e4)},${Math.round(d.y*1e4)},${Math.round(d.z*1e4)}`,c[0]!==c[1]&&c[1]!==c[2]&&c[2]!==c[0])for(let e=0;e<3;e++){let t=(e+1)%3,r=c[e],i=c[t],a=im[s[e]],d=im[s[t]],f=`${r}_${i}`,p=`${i}_${r}`,m=l.get(p);m?(rm.dot(m.normal)<=n&&(u.push(a.x,a.y,a.z),u.push(d.x,d.y,d.z)),l.set(p,null)):l.has(f)||l.set(f,{index0:o[e],index1:o[t],normal:rm.clone()})}}for(let e of l.values())if(e){let{index0:t,index1:n}=e;tm.fromBufferAttribute(i,t),nm.fromBufferAttribute(i,n),u.push(tm.x,tm.y,tm.z),u.push(nm.x,nm.y,nm.z)}this.setAttribute(`position`,new q(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},om=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){z(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new H:new U);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new G;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(V(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(V(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},sm=class extends om{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new H){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},cm=class extends sm{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function n(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var um=new U,dm=new U,fm=new n,pm=new n,mm=new n,hm=class extends om{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(dm.subVectors(n[0],n[1]).add(n[0]),s=dm);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(um.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=um),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),fm.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),pm.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),mm.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(fm.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),pm.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),mm.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(fm.calc(o),pm.calc(o),mm.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function gm(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function _m(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function vm(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var ym=class extends om{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(vm(e,n.x,r.x,i.x,a.x),vm(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bm=class extends om{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(vm(e,n.x,r.x,i.x,a.x),vm(e,n.y,r.y,i.y,a.y),vm(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xm=class extends om{constructor(e=new H,t=new H){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new H){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sm=class extends om{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new U){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cm=class extends om{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2;return t.set(_m(e,n.x,r.x,i.x),_m(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wm=class extends om{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=this.v0,r=this.v1,i=this.v2;return t.set(_m(e,n.x,r.x,i.x),_m(e,n.y,r.y,i.y),_m(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tm=class extends om{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new H){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(gm(a,o.x,s.x,c.x,l.x),gm(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this}},Em=Object.freeze({__proto__:null,ArcCurve:cm,CatmullRomCurve3:hm,CubicBezierCurve:ym,CubicBezierCurve3:bm,EllipseCurve:sm,LineCurve:xm,LineCurve3:Sm,QuadraticBezierCurve:Cm,QuadraticBezierCurve3:wm,SplineCurve:Tm}),eh=class extends om{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Em[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Em[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},th=class extends eh{constructor(e){super(),this.type=`Path`,this.currentPoint=new H,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new xm(this.currentPoint.clone(),new H(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Cm(this.currentPoint.clone(),new H(e,t),new H(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new ym(this.currentPoint.clone(),new H(e,t),new H(n,r),new H(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Tm([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new sm(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},nh=class extends th{constructor(e){super(e),this.uuid=wr(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new th().fromJSON(n))}return this}};function rh(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=ih(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=ih(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(hh(o))}i.sort(dh);for(let e=0;e<i.length;e++)n=fh(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return oh(a,o,n,s,c,l,0),o}function ih(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Eh(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Eh(i/r|0,e[i],e[i+1],a);return a&&bh(a,a.next)&&(eg(a),a=a.next),a}function ah(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(bh(n,n.next)||yh(n.prev,n,n.next)===0)){if(eg(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function oh(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=mh(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?ch(e,r,i,a):sh(e))t.push(c.i,e.i,l.i),eg(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=lh(ah(e),t),oh(e,t,n,r,i,a,2)):o===2&&uh(e,t,n,r,i,a):oh(ah(e),t,n,r,i,a,1);break}}}function sh(e){let t=e.prev,n=e.next;if(yh(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&_h(r,o,i,s,a,c,p.x,p.y)&&yh(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ch(e,t,n,r){let i=e.prev,a=e.next;if(yh(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=mh(f,p,t,n,r),_=mh(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&_h(o,l,s,u,c,d,v.x,v.y)&&yh(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&_h(o,l,s,u,c,d,y.x,y.y)&&yh(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&_h(o,l,s,u,c,d,v.x,v.y)&&yh(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&_h(o,l,s,u,c,d,y.x,y.y)&&yh(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function lh(e,t){let n=e;do{let r=n.prev,i=n.next.next;!bh(r,i)&&xh(r,n,n.next,i)&&wh(r,i)&&wh(i,r)&&(t.push(r.i,n.i,i.i),eg(n),eg(n.next),n=e=i),n=n.next}while(n!==e);return ah(n)}function uh(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&vh(o,e)){let s=Th(o,e);o=ah(o,o.next),s=ah(s,s.next),oh(o,t,n,r,i,a,0),oh(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function dh(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function fh(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(bh(e,n))return n;do{if(bh(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&gh(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);wh(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&ph(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=Th(n,e);return ah(r,r.next),ah(n,n.next)}function ph(e,t){return yh(e.prev,e,t.prev)<0&&yh(t.next,e,e.next)<0}function mh(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function hh(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function gh(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function _h(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&gh(e,t,n,r,i,a,o,s)}function vh(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&xh(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(wh(e,t)&&wh(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(yh(e.prev,e,t.prev)||yh(e,t.prev,t))||bh(e,t)&&yh(e.prev,e,e.next)>0&&yh(t.prev,t,t.next)>0)}function yh(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function bh(e,t){return e.x===t.x&&e.y===t.y}function xh(e,t,n,r){let i=Ch(yh(e,t,n)),a=Ch(yh(e,t,r)),o=Ch(yh(n,r,e)),s=Ch(yh(n,r,t));return!!(i!==a&&o!==s||i===0&&Sh(e,n,t)||a===0&&Sh(e,r,t)||o===0&&Sh(n,e,r)||s===0&&Sh(n,t,r))}function Sh(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Ch(e){return e>0?1:e<0?-1:0}function wh(e,t){return yh(e.prev,e,e.next)<0?yh(e,t,e.next)>=0&&yh(e,e.prev,t)>=0:yh(e,t,e.prev)<0||yh(e,e.next,t)<0}function Th(e,t){let n=tg(e.i,e.x,e.y),r=tg(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Eh(e,t,n,r){let i=tg(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function eg(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function tg(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var ng=class{static triangulate(e,t,n=2){return rh(e,t,n)}},rg=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ig(e),ag(n,e);let a=e.length;t.forEach(ig);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,ag(n,t[e]);let o=ng.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ig(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function ag(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var og=class e extends J{constructor(e=new nh([new H(.5,.5),new H(-.5,.5),new H(-.5,-.5),new H(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new q(r,3)),this.setAttribute(`uv`,new q(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?sg:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new U,b=new U,x=new U}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;rg.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];rg.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||B(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new H(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new H(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let F;if(p===0)F=rg.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ne(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);ne(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}F=rg.triangulateShape(e,t)}let ee=F.length,I=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],I):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ne(x.x,x.y,x.z)):ne(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],I):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ne(x.x,x.y,x.z)):ne(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ne(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?ne(i.x,i.y+g[s-1].y,g[s-1].x+n):ne(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<ee;e++){let n=F[e];re(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<ee;e++){let n=F[e];re(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ee;e++){let t=F[e];re(t[2],t[1],t[0])}for(let e=0;e<ee;e++){let t=F[e];re(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;te(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];te(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function te(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ie(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ne(e,t,n){a.push(e),a.push(t),a.push(n)}function re(e,t,i){ae(e),ae(t),ae(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);oe(o[0]),oe(o[1]),oe(o[2])}function ie(e,t,i,a){ae(e),ae(t),ae(a),ae(t),ae(i),ae(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);oe(s[0]),oe(s[1]),oe(s[3]),oe(s[1]),oe(s[2]),oe(s[3])}function ae(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function oe(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Em[i.type]().fromJSON(i)),new e(r,t.options)}},sg={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new H(a,o),new H(s,c),new H(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new H(o,1-c),new H(l,1-d),new H(f,1-m),new H(h,1-_)]:[new H(s,1-c),new H(u,1-d),new H(p,1-m),new H(g,1-_)]}},cg=class e extends Ep{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},lg=class e extends J{constructor(e=[new H(0,-.5),new H(.5,0),new H(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=V(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new U,d=new H,f=new U,p=new U,m=new U,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new q(a,3)),this.setAttribute(`uv`,new q(o,2)),this.setAttribute(`normal`,new q(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},ug=class e extends Ep{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},dg=class e extends J{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new q(p,3)),this.setAttribute(`normal`,new q(m,3)),this.setAttribute(`uv`,new q(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},fg=class e extends J{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new U,p=new H;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new q(s,3)),this.setAttribute(`normal`,new q(c,3)),this.setAttribute(`uv`,new q(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},pg=class e extends J{constructor(e=new nh([new H(0,.5),new H(-.5,-.5),new H(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new q(r,3)),this.setAttribute(`normal`,new q(i,3)),this.setAttribute(`uv`,new q(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;rg.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];rg.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=rg.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},mg=class e extends J{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new q(p,3)),this.setAttribute(`normal`,new q(m,3)),this.setAttribute(`uv`,new q(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},hg=class e extends Ep{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type=`TetrahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},gg=class e extends J{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new U,f=new U,p=new U;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new q(c,3)),this.setAttribute(`normal`,new q(l,3)),this.setAttribute(`uv`,new q(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},_g=class e extends J{constructor(e=1,t=.4,n=64,r=8,i=2,a=3){super(),this.type=`TorusKnotGeometry`,this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:i,q:a},n=Math.floor(n),r=Math.floor(r);let o=[],s=[],c=[],l=[],u=new U,d=new U,f=new U,p=new U,m=new U,h=new U,g=new U;for(let o=0;o<=n;++o){let v=o/n*i*Math.PI*2;_(v,i,a,e,f),_(v+.01,i,a,e,p),h.subVectors(p,f),g.addVectors(p,f),m.crossVectors(h,g),g.crossVectors(m,h),m.normalize(),g.normalize();for(let e=0;e<=r;++e){let i=e/r*Math.PI*2,a=-t*Math.cos(i),p=t*Math.sin(i);u.x=f.x+(a*g.x+p*m.x),u.y=f.y+(a*g.y+p*m.y),u.z=f.z+(a*g.z+p*m.z),s.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),l.push(o/n),l.push(e/r)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,s=(r+1)*(e-1)+t;o.push(n,i,s),o.push(i,a,s)}this.setIndex(o),this.setAttribute(`position`,new q(s,3)),this.setAttribute(`normal`,new q(c,3)),this.setAttribute(`uv`,new q(l,2));function _(e,t,n,r,i){let a=Math.cos(e),o=Math.sin(e),s=n/t*e,c=Math.cos(s);i.x=r*(2+c)*.5*a,i.y=r*(2+c)*o*.5,i.z=r*Math.sin(s)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},vg=class e extends J{constructor(e=new wm(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,s=new U,c=new H,l=new U,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new q(u,3)),this.setAttribute(`normal`,new q(d,3)),this.setAttribute(`uv`,new q(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new Em[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},yg=class extends J{constructor(e=null){if(super(),this.type=`WireframeGeometry`,this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new U,i=new U;if(e.index!==null){let a=e.attributes.position,o=e.index,s=e.groups;s.length===0&&(s=[{start:0,count:o.count,materialIndex:0}]);for(let e=0,c=s.length;e<c;++e){let c=s[e],l=c.start,u=c.count;for(let e=l,s=Math.min(o.count,l+u);e<s;e+=3)for(let s=0;s<3;s++){let c=o.getX(e+s),l=o.getX(e+(s+1)%3);r.fromBufferAttribute(a,c),i.fromBufferAttribute(a,l),bg(r,i,n)===!0&&(t.push(r.x,r.y,r.z),t.push(i.x,i.y,i.z))}}}else{let a=e.attributes.position;for(let e=0,o=a.count/3;e<o;e++)for(let o=0;o<3;o++){let s=3*e+o,c=3*e+(o+1)%3;r.fromBufferAttribute(a,s),i.fromBufferAttribute(a,c),bg(r,i,n)===!0&&(t.push(r.x,r.y,r.z),t.push(i.x,i.y,i.z))}}this.setAttribute(`position`,new q(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function bg(e,t,n){let r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`;return n.has(r)===!0||n.has(i)===!0?!1:(n.add(r),n.add(i),!0)}var xg=Object.freeze({__proto__:null,BoxGeometry:xp,CapsuleGeometry:Sp,CircleGeometry:Cp,ConeGeometry:Tp,CylinderGeometry:wp,DodecahedronGeometry:em,EdgesGeometry:am,ExtrudeGeometry:og,IcosahedronGeometry:cg,LatheGeometry:lg,OctahedronGeometry:ug,PlaneGeometry:dg,PolyhedronGeometry:Ep,RingGeometry:fg,ShapeGeometry:pg,SphereGeometry:mg,TetrahedronGeometry:hg,TorusGeometry:gg,TorusKnotGeometry:_g,TubeGeometry:vg,WireframeGeometry:yg}),Sg=class extends el{constructor(e){super(),this.isShadowMaterial=!0,this.type=`ShadowMaterial`,this.color=new K(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Cg(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Tg(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Tg(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function r(e){let t={};for(let n=0;n<e.length;n++){let r=Cg(e[n]);for(let e in r)t[e]=r[e]}return t}function Tg(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Eg(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:di.workingColorSpace}var e_={clone:Cg,merge:r},t_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,r_=class extends el{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=t_,this.fragmentShader=n_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cg(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new K().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Ci().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new G().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},i_=class extends r_{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},a_=class extends el{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new K(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fa,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},o_=class extends a_{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new H(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new K(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new K(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new K(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return V(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return _r(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){_r(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},s_=class extends el{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type=`MeshPhongMaterial`,this.color=new K(0xffffff),this.specular=new K(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fa,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},c_=class extends el{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new K(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},l_=class extends el{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type=`MeshNormalMaterial`,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},u_=class extends el{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fa,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},d_=class extends el{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Tt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},f_=class extends el{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},p_=class extends el{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:``},this.type=`MeshMatcapMaterial`,this.color=new K(0xffffff),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:``},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}},m_=class extends hf{constructor(e){super(),this.isLineDashedMaterial=!0,this.type=`LineDashedMaterial`,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function h_(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function g_(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function __(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function v_(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function y_(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}function b_(e,t,n,r,i=30){let a=e.clone();a.name=t;let o=[];for(let e=0;e<a.tracks.length;++e){let t=a.tracks[e],s=t.getValueSize(),c=[],l=[];for(let e=0;e<t.times.length;++e){let a=t.times[e]*i;if(!(a<n||a>=r)){c.push(t.times[e]);for(let n=0;n<s;++n)l.push(t.values[e*s+n])}}c.length!==0&&(t.times=h_(c,t.times.constructor),t.values=h_(l,t.values.constructor),o.push(t))}a.tracks=o;let s=1/0;for(let e=0;e<a.tracks.length;++e)s>a.tracks[e].times[0]&&(s=a.tracks[e].times[0]);for(let e=0;e<a.tracks.length;++e)a.tracks[e].shift(-1*s);return a.resetDuration(),a}function x_(e,t=0,n=e,r=30){r<=0&&(r=30);let i=n.tracks.length,a=t/r;for(let t=0;t<i;++t){let r=n.tracks[t],i=r.ValueTypeName;if(i===`bool`||i===`string`)continue;let o=e.tracks.find(function(e){return e.name===r.name&&e.ValueTypeName===i});if(o===void 0)continue;let s=0,c=r.getValueSize();r.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(s=c/3);let l=0,u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(l=u/3);let d=r.times.length-1,f;if(a<=r.times[0]){let e=s,t=c-s;f=r.values.slice(e,t)}else if(a>=r.times[d]){let e=d*c+s,t=e+c-s;f=r.values.slice(e,t)}else{let e=r.createInterpolant();e.evaluate(a),f=e.resultBuffer.slice()}i===`quaternion`&&new ai().fromArray(f).normalize().conjugate().toArray(f);let p=o.times.length;for(let e=0;e<p;++e)if(i===`quaternion`)for(let t=0;t<u;t+=4){let n=e*u+t;ai.multiplyQuaternionsFlat(o.values,n,f,0,o.values,n)}else{let t=e*u+l,n=u-l*2;for(let e=0;e<n;++e)o.values[t+e]-=f[e]}}return e.blendMode=wt,e}var S_=class{static convertArray(e,t){return h_(e,t)}static isTypedArray(e){return cr(e)}static hasTangents(e){return g_(e)}static getKeyframeOrder(e){return __(e)}static sortedArray(e,t,n){return v_(e,t,n)}static flattenJSON(e,t,n,r){y_(e,t,n,r)}static subclip(e,t,n,r,i=30){return b_(e,t,n,r,i)}static makeClipAdditive(e,t=0,n=e,r=30){return x_(e,t,n,r)}},C_=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},w_=class extends C_{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bt,endingEnd:bt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case xt:i=e,o=2*t-n;break;case St:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case xt:a=e,s=2*n-t;break;case St:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},T_=class extends C_{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},E_=class extends C_{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},e1=class extends C_{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=r1(n,t,g,y,r);i[p]=t1(x,o,_,b,m)}return i}};function t1(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function n1(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function r1(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=t1(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=n1(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var i1=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=h_(t,this.TimeBufferType),this.values=h_(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:h_(e.times,Array),values:h_(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),g_(e.settings)&&(n.settings={inTangents:h_(e.settings.inTangents,Array),outTangents:h_(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new E_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new T_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new w_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new e1(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case gt:t=this.InterpolantFactoryMethodDiscrete;break;case _t:t=this.InterpolantFactoryMethodLinear;break;case vt:t=this.InterpolantFactoryMethodSmooth;break;case yt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gt;case this.InterpolantFactoryMethodLinear:return _t;case this.InterpolantFactoryMethodSmooth:return vt;case this.InterpolantFactoryMethodBezier:return yt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;g_(this.settings)&&(a1(this.settings.inTangents,e),a1(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;g_(this.settings)&&(o1(this.settings.inTangents,e),o1(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&cr(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===vt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,g_(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function a1(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function o1(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}i1.prototype.ValueTypeName=``,i1.prototype.TimeBufferType=Float32Array,i1.prototype.ValueBufferType=Float32Array,i1.prototype.DefaultInterpolation=_t;var s1=class extends i1{constructor(e,t,n){super(e,t,n)}};s1.prototype.ValueTypeName=`bool`,s1.prototype.ValueBufferType=Array,s1.prototype.DefaultInterpolation=gt,s1.prototype.InterpolantFactoryMethodLinear=void 0,s1.prototype.InterpolantFactoryMethodSmooth=void 0;var c1=class extends i1{constructor(e,t,n,r){super(e,t,n,r)}};c1.prototype.ValueTypeName=`color`;var l1=class extends i1{constructor(e,t,n,r){super(e,t,n,r)}};l1.prototype.ValueTypeName=`number`;var u1=class extends C_{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ai.slerpFlat(i,0,a,c-o,a,c,s);return i}},d1=class extends i1{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new u1(this.times,this.values,this.getValueSize(),e)}};d1.prototype.ValueTypeName=`quaternion`,d1.prototype.InterpolantFactoryMethodSmooth=void 0;var f1=class extends i1{constructor(e,t,n){super(e,t,n)}};f1.prototype.ValueTypeName=`string`,f1.prototype.ValueBufferType=Array,f1.prototype.DefaultInterpolation=gt,f1.prototype.InterpolantFactoryMethodLinear=void 0,f1.prototype.InterpolantFactoryMethodSmooth=void 0;var p1=class extends i1{constructor(e,t,n,r){super(e,t,n,r)}};p1.prototype.ValueTypeName=`vector`;var m1=class{constructor(e=``,t=-1,n=[],r=Ct){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=wr(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(h1(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(i1.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=__(o);o=v_(o,1,c),s=v_(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new l1(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function h1(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=function(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return l1;case`vector`:case`vector2`:case`vector3`:case`vector4`:return p1;case`color`:return c1;case`quaternion`:return d1;case`bool`:case`boolean`:return s1;case`string`:return f1}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}(e.type),n;if(e.times===void 0){let t=[],n=[];y_(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),g_(e.settings)&&(n.settings={inTangents:h_(e.settings.inTangents,Float32Array),outTangents:h_(e.settings.outTangents,Float32Array)}),n}var g1={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(_1(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!_1(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function _1(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var v1=class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},y1=new v1,b1=class{constructor(e){this.manager=e===void 0?y1:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};b1.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var x1={},S1=class extends Error{constructor(e,t){super(e),this.response=t}},C1=class extends b1{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=g1.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(x1[e]!==void 0){x1[e].push({onLoad:t,onProgress:n,onError:r});return}x1[e]=[],x1[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&z(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=x1[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new S1(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{g1.add(`file:${e}`,t);let n=x1[e];delete x1[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=x1[e];if(n===void 0)throw this.manager.itemError(e),t;delete x1[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},w1=class extends b1{constructor(e){super(e)}load(e,t,n,r){let i=this,a=new C1(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(n){try{t(i.parse(JSON.parse(n)))}catch(t){r?r(t):B(t),i.manager.itemError(e)}},n,r)}parse(e){let t=[];for(let n=0;n<e.length;n++){let r=m1.parse(e[n]);t.push(r)}return t}},T1=class extends b1{constructor(e){super(e)}load(e,t,n,r){let i=this,a=[],o=new fp,s=new C1(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(i.withCredentials);let c=0;function l(l){s.load(e[l],function(e){let n=i.parse(e,!0);a[l]={width:n.width,height:n.height,format:n.format,mipmaps:n.mipmaps},(c+=1)===6&&(n.mipmapCount===1&&(o.minFilter=m),o.image=a,o.format=n.format,o.needsUpdate=!0,t&&t(o))},n,r)}if(Array.isArray(e))for(let t=0,n=e.length;t<n;++t)l(t);else s.load(e,function(e){let n=i.parse(e,!0);if(n.isCubemap){let e=n.mipmaps.length/n.mipmapCount;for(let t=0;t<e;t++){a[t]={mipmaps:[]};for(let e=0;e<n.mipmapCount;e++)a[t].mipmaps.push(n.mipmaps[t*n.mipmapCount+e]),a[t].format=n.format,a[t].width=n.width,a[t].height=n.height}o.image=a}else o.image.width=n.width,o.image.height=n.height,o.mipmaps=n.mipmaps;n.mipmapCount===1&&(o.minFilter=m),o.format=n.format,o.needsUpdate=!0,t&&t(o)},n,r);return o}},E1=new WeakMap,e0=class extends b1{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=g1.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=E1.get(a);e===void 0&&(e=[],E1.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=lr(`img`);function s(){l(),t&&t(this);let n=E1.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}E1.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),g1.remove(`image:${e}`);let n=E1.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}E1.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),g1.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},t0=class extends b1{constructor(e){super(e)}load(e,t,n,r){let i=new hp;i.colorSpace=nn;let a=new e0(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function s(n){a.load(e[n],function(e){i.images[n]=e,++o===6&&(i.needsUpdate=!0,t&&t(i))},void 0,r)}for(let t=0;t<e.length;++t)s(t);return i}},n0=class extends b1{constructor(e){super(e)}load(e,t,n,r){let i=this,a=new nd,o=new C1(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType(`arraybuffer`),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(i.withCredentials),o.load(e,function(e){let n;try{n=i.parse(e)}catch(e){r===void 0?B(e):r(e);return}i._applyTexData(a,n),t&&t(a,n)},n,r),a}createDataTexture(e){let t=new nd;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image===void 0?t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data):e.image=t.image,e.wrapS=t.wrapS===void 0?s:t.wrapS,e.wrapT=t.wrapT===void 0?s:t.wrapT,e.magFilter=t.magFilter===void 0?m:t.magFilter,e.minFilter=t.minFilter===void 0?m:t.minFilter,e.anisotropy=t.anisotropy===void 0?1:t.anisotropy,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=_),t.mipmapCount===1&&(e.minFilter=m),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},r0=class extends b1{constructor(e){super(e)}load(e,t,n,r){let i=new Si,a=new e0(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},i0=class extends io{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new K(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},a0=class extends i0{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(io.DEFAULT_UP),this.updateMatrix(),this.groundColor=new K(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},o0=new G,s0=new U,c0=new U,l0=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=y,this.map=null,this.mapPass=null,this.matrix=new G,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vd,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new Ci(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;s0.setFromMatrixPosition(e.matrixWorld),t.position.copy(s0),c0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(c0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){o0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(o0,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(o0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},u0=new U,d0=new ai,f0=new U,p0=class extends io{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new G,this.projectionMatrix=new G,this.projectionMatrixInverse=new G,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(u0,d0,f0),f0.x===1&&f0.y===1&&f0.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(u0,d0,f0.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(u0,d0,f0),f0.x===1&&f0.y===1&&f0.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(u0,d0,f0.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},m0=new U,h0=new H,g0=new H,_0=class extends p0{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Cr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cr*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){m0.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(m0.x,m0.y).multiplyScalar(-e/m0.z),m0.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(m0.x,m0.y).multiplyScalar(-e/m0.z)}getViewSize(e,t){return this.getViewBounds(e,h0,g0),t.subVectors(g0,h0)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},v0=class extends l0{constructor(){super(new _0(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Cr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},y0=class extends i0{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(io.DEFAULT_UP),this.updateMatrix(),this.target=new io,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new v0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},b0=class extends l0{constructor(){super(new _0(90,1,.5,500)),this.isPointLightShadow=!0}},x0=class extends i0{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new b0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},S0=class extends p0{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},C0=class extends l0{constructor(){super(new S0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},w0=class extends i0{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(io.DEFAULT_UP),this.updateMatrix(),this.target=new io,this.shadow=new C0}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},T0=class extends i0{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},E0=class extends i0{constructor(e,t,n=10,r=10){super(e,t),this.isRectAreaLight=!0,this.type=`RectAreaLight`,this.width=n,this.height=r}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e,t){return super.copy(e,t),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},ev=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new U)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,r=e.y,i=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.282095),t.addScaledVector(a[1],.488603*r),t.addScaledVector(a[2],.488603*i),t.addScaledVector(a[3],.488603*n),t.addScaledVector(a[4],n*r*1.092548),t.addScaledVector(a[5],r*i*1.092548),t.addScaledVector(a[6],.315392*(3*i*i-1)),t.addScaledVector(a[7],n*i*1.092548),t.addScaledVector(a[8],.546274*(n*n-r*r)),t}getIrradianceAt(e,t){let n=e.x,r=e.y,i=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.886227),t.addScaledVector(a[1],1.023328*r),t.addScaledVector(a[2],1.023328*i),t.addScaledVector(a[3],1.023328*n),t.addScaledVector(a[4],.858086*n*r),t.addScaledVector(a[5],.858086*r*i),t.addScaledVector(a[6],.743125*i*i-.247708),t.addScaledVector(a[7],.858086*n*i),t.addScaledVector(a[8],.429043*(n*n-r*r)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let r=0;r<9;r++)n[r].fromArray(e,t+r*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let r=0;r<9;r++)n[r].toArray(e,t+r*3);return e}static getBasisAt(e,t){let n=e.x,r=e.y,i=e.z;t[0]=.282095,t[1]=.488603*r,t[2]=.488603*i,t[3]=.488603*n,t[4]=1.092548*n*r,t[5]=1.092548*r*i,t[6]=.315392*(3*i*i-1),t[7]=1.092548*n*i,t[8]=.546274*(n*n-r*r)}},tv=class extends i0{constructor(e=new ev,t=1){super(void 0,t),_r(`LightProbe: "LightProbe" has been removed. Use "LightProbeGrid" or "Scene.environment" instead.`),this.isLightProbe=!0,this.type=`LightProbe`,this.sh=e}copy(e,t){return super.copy(e,t),this.sh.copy(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},nv={},rv=class e extends b1{constructor(e){super(e),this.textures={}}load(e,t,n,r){let i=this,a=new C1(i.manager);a.setPriority(i.priority),a.setCache(i.cache),a.setPath(i.path),a.setRequestHeader(i.requestHeader),a.setWithCredentials(i.withCredentials),a.load(e,function(n){try{t(i.parse(JSON.parse(n)))}catch(t){r?r(t):B(t),i.manager.itemError(e)}},n,r)}parse(e){let t=this.createMaterialFromType(e.type);return t.fromJSON(e,this.textures),t}setTextures(e){return this.textures=e,this}createMaterialFromType(t){return e.createMaterialFromType(t)}static createMaterialFromType(e){let t={ShadowMaterial:Sg,SpriteMaterial:tl,RawShaderMaterial:i_,ShaderMaterial:r_,PointsMaterial:np,MeshPhysicalMaterial:o_,MeshStandardMaterial:a_,MeshPhongMaterial:s_,MeshToonMaterial:c_,MeshNormalMaterial:l_,MeshLambertMaterial:u_,MeshDepthMaterial:d_,MeshDistanceMaterial:f_,MeshBasicMaterial:Tl,MeshMatcapMaterial:p_,LineDashedMaterial:m_,LineBasicMaterial:hf,Material:el,...nv}[e],n;return t===void 0?(_r(`MaterialLoader: Unknown material type "${e}". Use .registerMaterial() before starting the deserialization process.`),n=new el):n=new t,n}static registerMaterial(e,t){nv[e]=t}},iv=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},av=class extends J{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ov=class extends vc{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},sv=class extends b1{constructor(e){super(e)}load(e,t,n,r){let i=this,a=new C1(i.manager);a.setPriority(i.priority),a.setCache(i.cache),a.setPath(i.path),a.setRequestHeader(i.requestHeader),a.setWithCredentials(i.withCredentials),a.load(e,function(n){try{t(i.parse(JSON.parse(n)))}catch(t){r?r(t):B(t),i.manager.itemError(e)}},n,r)}parse(e){let t={},n={};function r(e,r){if(t[r]!==void 0)return t[r];let i=e.interleavedBuffers[r],a=function(e,t){if(n[t]!==void 0)return n[t];let r=e.arrayBuffers[t],i=new Uint32Array(r).buffer;return n[t]=i,i}(e,i.buffer),o=sr(i.type,a),s;return s=i.isInstancedInterleavedBuffer?new ov(o,i.stride,i.meshPerAttribute):new vc(o,i.stride),s.uuid=i.uuid,i.usage!==void 0&&s.setUsage(i.usage),t[r]=s,s}let i=e.isInstancedBufferGeometry?new av:new J;e.isInstancedBufferGeometry&&typeof e.instanceCount==`number`&&(i.instanceCount=e.instanceCount);let a=e.data.index;if(a!==void 0){let e=sr(a.type,a.array);i.setIndex(new Cs(e,1))}let o=e.data.attributes;for(let t in o){let n=o[t],a;if(n.isInterleavedBufferAttribute)a=new xc(r(e.data,n.data),n.itemSize,n.offset,n.normalized);else{let e=sr(n.type,n.array);a=n.isInstancedBufferAttribute?new od(e,n.itemSize,n.normalized,n.meshPerAttribute):new Cs(e,n.itemSize,n.normalized)}n.name!==void 0&&(a.name=n.name),n.usage!==void 0&&a.setUsage(n.usage),n.gpuType!==void 0&&(a.gpuType=n.gpuType),i.setAttribute(t,a)}let s=e.data.morphAttributes;if(s)for(let t in s){let n=s[t],a=[];for(let t=0,i=n.length;t<i;t++){let i=n[t],o;o=i.isInterleavedBufferAttribute?new xc(r(e.data,i.data),i.itemSize,i.offset,i.normalized):new Cs(sr(i.type,i.array),i.itemSize,i.normalized),i.name!==void 0&&(o.name=i.name),i.usage!==void 0&&o.setUsage(i.usage),i.gpuType!==void 0&&(o.gpuType=i.gpuType),a.push(o)}i.morphAttributes[t]=a}e.data.morphTargetsRelative&&(i.morphTargetsRelative=!0);let c=e.data.groups||e.data.drawcalls||e.data.offsets;if(c!==void 0)for(let e=0,t=c.length;e!==t;++e){let t=c[e],n=t.count===null?1/0:t.count;i.addGroup(t.start,n,t.materialIndex)}let l=e.data.boundingSphere;return l!==void 0&&(i.boundingSphere=new cc().fromJSON(l)),e.name&&(i.name=e.name),e.userData&&(i.userData=e.userData),i}},cv={},lv=class extends b1{constructor(e){super(e)}load(e,t,n,r){let i=this,a=this.path===``?iv.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||a;let o=new C1(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(n){let a=null;try{a=JSON.parse(n)}catch(t){r!==void 0&&r(t),B(`ObjectLoader: Can't parse `+e+`.`,t.message);return}let o=a.metadata;o===void 0||o.type===void 0||o.type.toLowerCase()===`geometry`?(r!==void 0&&r(Error(`THREE.ObjectLoader: Can't load `+e)),B(`ObjectLoader: Can't load `+e)):i.parse(a,t)},n,r)}async loadAsync(e,t){let n=this,r=this.path===``?iv.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||r;let i=new C1(this.manager);i.setPriority(this.priority),i.setCache(this.cache),i.setPath(this.path),i.setRequestHeader(this.requestHeader),i.setWithCredentials(this.withCredentials);let a=await i.loadAsync(e,t),o;try{o=JSON.parse(a)}catch(t){throw Error(`THREE.ObjectLoader: Can't parse `+e+`. `+t.message)}let s=o.metadata;if(s===void 0||s.type===void 0||s.type.toLowerCase()===`geometry`)throw Error(`THREE.ObjectLoader: Can't load `+e);return await n.parseAsync(o)}parse(e,t){let n=this.parseAnimations(e.animations),r=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,r),a=this.parseImages(e.images,function(){t!==void 0&&t(c)}),o=this.parseTextures(e.textures,a),s=this.parseMaterials(e.materials,o),c=this.parseObject(e.object,i,s,o,n),l=this.parseSkeletons(e.skeletons,c);if(this.bindSkeletons(c,l),this.bindLightTargets(c),t!==void 0){let e=!1;for(let t in a)if(a[t].data instanceof HTMLImageElement){e=!0;break}e===!1&&t(c)}return c}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,n),i=await this.parseImagesAsync(e.images),a=this.parseTextures(e.textures,i),o=this.parseMaterials(e.materials,a),s=this.parseObject(e.object,r,o,a,t),c=this.parseSkeletons(e.skeletons,s);return this.bindSkeletons(s,c),this.bindLightTargets(s),s}static registerGeometry(e,t){cv[e]=t}parseShapes(e){let t={};if(e!==void 0)for(let n=0,r=e.length;n<r;n++){let r=new nh().fromJSON(e[n]);t[r.uuid]=r}return t}parseSkeletons(e,t){let n={},r={};if(t.traverse(function(e){e.isBone&&(r[e.uuid]=e)}),e!==void 0)for(let t=0,i=e.length;t<i;t++){let i=new ad().fromJSON(e[t],r);n[i.uuid]=i}return n}parseGeometries(e,t){let n={};if(e!==void 0){let r=new sv;for(let i=0,a=e.length;i<a;i++){let a,o=e[i];switch(o.type){case`BufferGeometry`:case`InstancedBufferGeometry`:a=r.parse(o);break;default:o.type in xg?a=xg[o.type].fromJSON(o,t):o.type in cv?a=cv[o.type].fromJSON(o,t):z(`ObjectLoader: Unknown geometry type "${o.type}". Use .registerGeometry() before starting the deserialization process.`)}a.uuid=o.uuid,o.name!==void 0&&(a.name=o.name),o.userData!==void 0&&(a.userData=o.userData),n[o.uuid]=a}}return n}parseMaterials(e,t){let n={},r={};if(e!==void 0){let i=new rv;i.setTextures(t);for(let t=0,a=e.length;t<a;t++){let a=e[t];n[a.uuid]===void 0&&(n[a.uuid]=i.parse(a)),r[a.uuid]=n[a.uuid]}}return r}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let r=e[n],i=m1.parse(r);t[i.uuid]=i}return t}parseImages(e,t){let n=this,r={},i;function a(e){return typeof e==`string`?function(e){return e=n.manager.resolveURL(e),n.manager.itemStart(e),i.load(e,function(){n.manager.itemEnd(e)},void 0,function(){n.manager.itemError(e),n.manager.itemEnd(e)})}(/^(\/\/)|([a-z]+:(\/\/)?)/i.test(e)?e:n.resourcePath+e):e.data?{data:sr(e.type,e.data),width:e.width,height:e.height}:null}if(e!==void 0&&e.length>0){(i=new e0(new v1(t))).setPriority(this.priority),i.setCache(this.cache),i.setCrossOrigin(this.crossOrigin);for(let t=0,n=e.length;t<n;t++){let n=e[t],i=n.url;if(Array.isArray(i)){let e=[];for(let t=0,n=i.length;t<n;t++){let n=a(i[t]);n!==null&&(n instanceof HTMLImageElement?e.push(n):e.push(new nd(n.data,n.width,n.height)))}r[n.uuid]=new _i(e)}else{let e=a(n.url);r[n.uuid]=new _i(e)}}}return r}async parseImagesAsync(e){let t=this,n={},r;async function i(e){if(typeof e==`string`){let n=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(e)?e:t.resourcePath+e;return await r.loadAsync(n)}return e.data?{data:sr(e.type,e.data),width:e.width,height:e.height}:null}if(e!==void 0&&e.length>0){(r=new e0(this.manager)).setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let t=0,r=e.length;t<r;t++){let r=e[t],a=r.url;if(Array.isArray(a)){let e=[];for(let t=0,n=a.length;t<n;t++){let n=await i(a[t]);n!==null&&(n instanceof HTMLImageElement?e.push(n):e.push(new nd(n.data,n.width,n.height)))}n[r.uuid]=new _i(e)}else{let e=await i(r.url);n[r.uuid]=new _i(e)}}}return n}parseTextures(e,t){function n(e,t){return typeof e==`number`?e:(z(`ObjectLoader.parseTexture: Constant should be in numeric form.`,e),t[e])}let r={};if(e!==void 0)for(let i=0,a=e.length;i<a;i++){let a=e[i];a.image===void 0&&z(`ObjectLoader: No "image" specified for`,a.uuid),t[a.image]===void 0&&z(`ObjectLoader: Undefined image`,a.image);let o=t[a.image],s=o.data,c;Array.isArray(s)?(c=new hp,s.length===6&&(c.needsUpdate=!0)):(c=s&&s.data?new nd:new Si,s&&(c.needsUpdate=!0)),c.source=o,c.uuid=a.uuid,a.name!==void 0&&(c.name=a.name),a.mapping!==void 0&&(c.mapping=n(a.mapping,uv)),a.channel!==void 0&&(c.channel=a.channel),a.offset!==void 0&&c.offset.fromArray(a.offset),a.repeat!==void 0&&c.repeat.fromArray(a.repeat),a.center!==void 0&&c.center.fromArray(a.center),a.rotation!==void 0&&(c.rotation=a.rotation),a.wrap!==void 0&&(c.wrapS=n(a.wrap[0],dv),c.wrapT=n(a.wrap[1],dv)),a.format!==void 0&&(c.format=a.format),a.internalFormat!==void 0&&(c.internalFormat=a.internalFormat),a.type!==void 0&&(c.type=a.type),a.colorSpace!==void 0&&(c.colorSpace=a.colorSpace),a.minFilter!==void 0&&(c.minFilter=n(a.minFilter,fv)),a.magFilter!==void 0&&(c.magFilter=n(a.magFilter,fv)),a.anisotropy!==void 0&&(c.anisotropy=a.anisotropy),a.flipY!==void 0&&(c.flipY=a.flipY),a.generateMipmaps!==void 0&&(c.generateMipmaps=a.generateMipmaps),a.mipmapsAutoUpdate!==void 0&&(c.mipmapsAutoUpdate=a.mipmapsAutoUpdate),a.premultiplyAlpha!==void 0&&(c.premultiplyAlpha=a.premultiplyAlpha),a.unpackAlignment!==void 0&&(c.unpackAlignment=a.unpackAlignment),a.compareFunction!==void 0&&(c.compareFunction=a.compareFunction),a.normalized!==void 0&&(c.normalized=a.normalized),a.userData!==void 0&&(c.userData=a.userData),r[a.uuid]=c}return r}parseObject(e,t,n,r,i){let a,o,s;function c(e){return t[e]===void 0&&z(`ObjectLoader: Undefined geometry`,e),t[e]}function l(e){if(e!==void 0){if(Array.isArray(e)){let t=[];for(let r=0,i=e.length;r<i;r++){let i=e[r];n[i]===void 0&&z(`ObjectLoader: Undefined material`,i),t.push(n[i])}return t}return n[e]===void 0&&z(`ObjectLoader: Undefined material`,e),n[e]}}function u(e){return r[e]===void 0&&z(`ObjectLoader: Undefined texture`,e),r[e]}switch(e.type){case`Scene`:a=new go,e.background!==void 0&&(Number.isInteger(e.background)?a.background=new K(e.background):a.background=u(e.background)),e.environment!==void 0&&(a.environment=u(e.environment)),e.fog!==void 0&&(e.fog.type===`Fog`?a.fog=new ho(e.fog.color,e.fog.near,e.fog.far):e.fog.type===`FogExp2`&&(a.fog=new mo(e.fog.color,e.fog.density)),e.fog.name!==``&&(a.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(a.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(a.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&a.environmentRotation.fromArray(e.environmentRotation);break;case`PerspectiveCamera`:a=new _0(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(a.focus=e.focus),e.zoom!==void 0&&(a.zoom=e.zoom),e.filmGauge!==void 0&&(a.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(a.filmOffset=e.filmOffset),e.view!==void 0&&(a.view=Object.assign({},e.view)),a.updateProjectionMatrix();break;case`OrthographicCamera`:a=new S0(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(a.zoom=e.zoom),e.view!==void 0&&(a.view=Object.assign({},e.view)),a.updateProjectionMatrix();break;case`AmbientLight`:a=new T0(e.color,e.intensity);break;case`DirectionalLight`:a=new w0(e.color,e.intensity),a.target=e.target||``;break;case`PointLight`:a=new x0(e.color,e.intensity,e.distance,e.decay);break;case`RectAreaLight`:a=new E0(e.color,e.intensity,e.width,e.height);break;case`SpotLight`:a=new y0(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),a.target=e.target||``,e.map!==void 0&&(a.map=u(e.map));break;case`HemisphereLight`:a=new a0(e.color,e.groundColor,e.intensity);break;case`LightProbe`:a=new tv(new ev().fromArray(e.sh),e.intensity);break;case`SkinnedMesh`:o=c(e.geometry),s=l(e.material),a=new ed(o,s),e.bindMode!==void 0&&(a.bindMode=e.bindMode),e.bindMatrix!==void 0&&a.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(a.skeleton=e.skeleton);break;case`Mesh`:o=c(e.geometry),s=l(e.material),a=new gu(o,s);break;case`InstancedMesh`:o=c(e.geometry),s=l(e.material);let t=e.count,n=e.instanceMatrix,r=e.instanceColor;a=new md(o,s,t),a.instanceMatrix=new od(new Float32Array(n.array),16),r!==void 0&&(a.instanceColor=new od(new Float32Array(r.array),r.itemSize)),e.morphTexture!==void 0&&(a.morphTexture=u(e.morphTexture.uuid));break;case`BatchedMesh`:o=c(e.geometry),s=l(e.material),a=new mf(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,s),a.geometry=o,a.perObjectFrustumCulled=e.perObjectFrustumCulled,a.sortObjects=e.sortObjects,a._drawRanges=e.drawRanges,a._reservedRanges=e.reservedRanges,a._geometryInfo=e.geometryInfo.map(e=>{let t=null,n=null;return e.boundingBox!==void 0&&(t=new is().fromJSON(e.boundingBox)),e.boundingSphere!==void 0&&(n=new cc().fromJSON(e.boundingSphere)),{...e,boundingBox:t,boundingSphere:n}}),a._instanceInfo=e.instanceInfo,a._availableInstanceIds=e.availableInstanceIds.slice().sort((e,t)=>e-t),a._availableGeometryIds=e.availableGeometryIds.slice().sort((e,t)=>e-t),a._nextIndexStart=e.nextIndexStart,a._nextVertexStart=e.nextVertexStart,a._geometryCount=e.geometryCount,a._maxInstanceCount=e.maxInstanceCount,a._maxVertexCount=e.maxVertexCount,a._maxIndexCount=e.maxIndexCount,a._geometryInitialized=e.geometryInitialized,a._matricesTexture=u(e.matricesTexture.uuid),a._indirectTexture=u(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(a._colorsTexture=u(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(a.boundingSphere=new cc().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(a.boundingBox=new is().fromJSON(e.boundingBox));break;case`LOD`:a=new yl;break;case`Line`:a=new Cf(c(e.geometry),l(e.material));break;case`LineLoop`:a=new tp(c(e.geometry),l(e.material));break;case`LineSegments`:a=new ep(c(e.geometry),l(e.material));break;case`PointCloud`:case`Points`:a=new sp(c(e.geometry),l(e.material));break;case`Sprite`:a=new hl(l(e.material)),e.center!==void 0&&a.center.fromArray(e.center);break;case`Group`:a=new ao;break;case`Bone`:a=new td;break;default:a=new io}if(a.uuid=e.uuid,e.name!==void 0&&(a.name=e.name),e.pivot!==void 0&&(a.pivot=new U().fromArray(e.pivot)),e.matrix===void 0?(e.position!==void 0&&a.position.fromArray(e.position),e.rotation!==void 0&&a.rotation.fromArray(e.rotation),e.quaternion!==void 0&&a.quaternion.fromArray(e.quaternion),e.scale!==void 0&&a.scale.fromArray(e.scale)):(a.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=e.matrixAutoUpdate),a.matrixAutoUpdate&&(a.matrix.decompose(a.position,a.quaternion,a.scale),a.pivot!==null&&a.position.copy(a.pivot).applyMatrix4(a.matrix).sub(a.pivot))),e.matrixWorldAutoUpdate!==void 0&&(a.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate),e.up!==void 0&&a.up.fromArray(e.up),e.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),e.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=e.morphTargetInfluences.slice()),e.castShadow!==void 0&&(a.castShadow=e.castShadow),e.receiveShadow!==void 0&&(a.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(a.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(a.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(a.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(a.shadow.radius=e.shadow.radius),e.shadow.autoUpdate!==void 0&&(a.shadow.autoUpdate=e.shadow.autoUpdate),e.shadow.blurSamples!==void 0&&(a.shadow.blurSamples=e.shadow.blurSamples),e.shadow.focus!==void 0&&(a.shadow.focus=e.shadow.focus),e.shadow.aspect!==void 0&&(a.shadow.aspect=e.shadow.aspect),e.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.mapType!==void 0&&(a.shadow.mapType=e.shadow.mapType),e.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(a.visible=e.visible),e.frustumCulled!==void 0&&(a.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(a.renderOrder=e.renderOrder),e.static!==void 0&&(a.static=e.static),e.count!==void 0&&(a.count=e.count),e.userData!==void 0&&(a.userData=e.userData),e.layers!==void 0&&(a.layers.mask=e.layers),e.children!==void 0){let o=e.children;for(let e=0;e<o.length;e++)a.add(this.parseObject(o[e],t,n,r,i))}if(e.animations!==void 0){let t=e.animations;for(let e=0;e<t.length;e++){let n=t[e];a.animations.push(i[n])}}if(e.type===`LOD`){e.autoUpdate!==void 0&&(a.autoUpdate=e.autoUpdate),e.transition!==void 0&&(a.transition=e.transition);let t=e.levels;for(let e=0;e<t.length;e++){let n=t[e],r=a.getObjectByProperty(`uuid`,n.object);r!==void 0&&a.addLevel(r,n.distance,n.hysteresis)}}return a}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(e){if(e.isSkinnedMesh===!0&&e.skeleton!==void 0){let n=t[e.skeleton];n===void 0?z(`ObjectLoader: No skeleton found with UUID:`,e.skeleton):e.bind(n,e.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,r=e.getObjectByProperty(`uuid`,n);t.target=r===void 0?new io:r}})}},uv={UVMapping:300,CubeReflectionMapping:301,CubeRefractionMapping:302,EquirectangularReflectionMapping:303,EquirectangularRefractionMapping:304},dv={RepeatWrapping:o,ClampToEdgeWrapping:s,MirroredRepeatWrapping:c},fv={NearestFilter:l,NearestMipmapNearestFilter:u,NearestMipmapLinearFilter:f,LinearFilter:m,LinearMipmapNearestFilter:h,LinearMipmapLinearFilter:_},pv=new WeakMap,mv=class extends b1{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&z(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&z(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=g1.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{pv.has(a)===!0?(r&&r(pv.get(a)),i.manager.itemError(e)):t&&t(n),i.manager.itemEnd(e)});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return g1.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),pv.set(s,t),g1.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});g1.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},hv,gv=class{static getContext(){return hv===void 0&&(hv=new(window.AudioContext||window.webkitAudioContext)),hv}static setContext(e){hv=e}},_v=class extends b1{constructor(e){super(e)}load(e,t,n,r){let i=this,a=new C1(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType(`arraybuffer`),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(n){try{let r=n.slice(0),a=gv.getContext(),s=e+`#decode`;i.manager.itemStart(s),a.decodeAudioData(r,function(e){t(e),i.manager.itemEnd(s)}).catch(function(e){o(e),i.manager.itemEnd(s)})}catch(e){o(e)}},n,r);function o(t){r?r(t):B(t),i.manager.itemError(e)}}},vv=new G,yv=new G,bv=new G,xv=class{constructor(){this.type=`StereoCamera`,this.aspect=1,this.eyeSep=.064,this.cameraL=new _0,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new _0,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,bv.copy(e.projectionMatrix);let n=t.eyeSep/2,r=n*t.near/t.focus,i=t.near*Math.tan(Sr*t.fov*.5)/t.zoom,a,o;yv.elements[12]=-n,vv.elements[12]=n,a=-i*t.aspect+r,o=i*t.aspect+r,bv.elements[0]=2*t.near/(o-a),bv.elements[8]=(o+a)/(o-a),this.cameraL.projectionMatrix.copy(bv),a=-i*t.aspect-r,o=i*t.aspect-r,bv.elements[0]=2*t.near/(o-a),bv.elements[8]=(o+a)/(o-a),this.cameraR.projectionMatrix.copy(bv)}this.cameraL.matrix.copy(e.matrixWorld).multiply(yv),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(e.matrixWorld).multiply(vv),this.cameraR.matrixWorldNeedsUpdate=!0}},Sv=-90,Cv=1,wv=class extends io{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new _0(Sv,Cv,e,t);r.layers=this.layers,this.add(r);let i=new _0(Sv,Cv,e,t);i.layers=this.layers,this.add(i);let a=new _0(Sv,Cv,e,t);a.layers=this.layers,this.add(a);let o=new _0(Sv,Cv,e,t);o.layers=this.layers,this.add(o);let s=new _0(Sv,Cv,e,t);s.layers=this.layers,this.add(s);let c=new _0(Sv,Cv,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Tv=class extends _0{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ev=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=ey.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function ey(){this._document.hidden===!1&&this.reset()}var ty=new U,ny=new ai,ry=new U,iy=new U,ay=new U,oy=class extends io{constructor(){super(),this.type=`AudioListener`,this.context=gv.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new Ev}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter===null?this.gain.disconnect(this.context.destination):(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e),this._timer.update();let t=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(ty,ny,ry),iy.set(0,0,-1).applyQuaternion(ny),ay.set(0,1,0).applyQuaternion(ny),t.positionX){let e=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(ty.x,e),t.positionY.linearRampToValueAtTime(ty.y,e),t.positionZ.linearRampToValueAtTime(ty.z,e),t.forwardX.linearRampToValueAtTime(iy.x,e),t.forwardY.linearRampToValueAtTime(iy.y,e),t.forwardZ.linearRampToValueAtTime(iy.z,e),t.upX.linearRampToValueAtTime(ay.x,e),t.upY.linearRampToValueAtTime(ay.y,e),t.upZ.linearRampToValueAtTime(ay.z,e)}else t.setPosition(ty.x,ty.y,ty.z),t.setOrientation(iy.x,iy.y,iy.z,ay.x,ay.y,ay.z)}},sy=class extends io{constructor(e){super(),this.type=`Audio`,this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType=`empty`,this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType=`audioNode`,this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType=`mediaNode`,this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType=`mediaStreamNode`,this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType=`buffer`,this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){z(`Audio: Audio is already playing.`);return}if(this.hasPlaybackControl===!1){z(`Audio: this Audio has no playback control.`);return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1)z(`Audio: this Audio has no playback control.`);else return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress%=this.duration||this.buffer.duration),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1)z(`Audio: this Audio has no playback control.`);else return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||=[],this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1)z(`Audio: this Audio has no playback control.`);else return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(z(`Audio: this Audio has no playback control.`),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1)z(`Audio: this Audio has no playback control.`);else return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType===`buffer`?(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice()):z(`Audio: Audio source type cannot be copied.`),this}clone(e){return new this.constructor(this.listener).copy(this,e)}},cy=new U,ly=new ai,uy=new U,dy=new U,fy=class extends sy{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel=`HRTF`,this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(cy,ly,uy),dy.set(0,0,1).applyQuaternion(ly);let t=this.panner;if(t.positionX){let e=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(cy.x,e),t.positionY.linearRampToValueAtTime(cy.y,e),t.positionZ.linearRampToValueAtTime(cy.z,e),t.orientationX.linearRampToValueAtTime(dy.x,e),t.orientationY.linearRampToValueAtTime(dy.y,e),t.orientationZ.linearRampToValueAtTime(dy.z,e)}else t.setPosition(cy.x,cy.y,cy.z),t.setOrientation(dy.x,dy.y,dy.z)}},py=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},my=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,i,a;switch(t){case`quaternion`:r=this._slerp,i=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case`string`:case`bool`:r=this._select,i=this._select,a=this._setAdditiveIdentityOther,this.buffer=Array(n*5);break;default:r=this._lerp,i=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=i,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,i=e*r+r,a=this.cumulativeWeight;if(a===0){for(let e=0;e!==r;++e)n[i+e]=n[e];a=t}else{a+=t;let e=t/a;this._mixBufferRegion(n,i,0,e,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,i=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,i<1){let e=t*this._origIndex;this._mixBufferRegion(n,r,e,1-i,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let e=t,i=t+t;e!==i;++e)if(n[e]!==n[e+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let e=n,i=r;e!==i;++e)t[e]=t[r+e%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,i){if(r>=.5)for(let r=0;r!==i;++r)e[t+r]=e[n+r]}_slerp(e,t,n,r){ai.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,i){let a=this._workIndex*i;ai.multiplyQuaternionsFlat(e,a,e,t,e,n),ai.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,i){let a=1-r;for(let o=0;o!==i;++o){let i=t+o;e[i]=e[i]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,i){for(let a=0;a!==i;++a){let i=t+a;e[i]=e[i]+e[n+a]*r}}},hy=RegExp(`[\\[\\]\\.:\\/]`,`g`),gy=`[^\\[\\]\\.:\\/]`,_y=`((?:WC+[\\/:])*)`.replace(`WC`,gy),vy=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,gy),yy=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,gy),by=RegExp(`^`+_y+`([^\\[\\]:\\/]+)?`+vy+yy+`$`),xy=[`material`,`materials`,`bones`,`map`],Sy=[`__proto__`,`constructor`,`prototype`],Cy=class{constructor(e,t,n){let r=n||wy.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wy=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(hy,``)}static parseTrackName(e){let t=by.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);xy.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(Sy.includes(r)||Sy.includes(n.objectIndex)||Sy.includes(i)||Sy.includes(a)){B(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){B(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wy.Composite=Cy,wy.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},wy.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},wy.prototype.GetterByBindingType=[wy.prototype._getValue_direct,wy.prototype._getValue_array,wy.prototype._getValue_arrayElement,wy.prototype._getValue_toArray],wy.prototype.SetterByBindingTypeAndVersioning=[[wy.prototype._setValue_direct,wy.prototype._setValue_direct_setNeedsUpdate,wy.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wy.prototype._setValue_array,wy.prototype._setValue_array_setNeedsUpdate,wy.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wy.prototype._setValue_arrayElement,wy.prototype._setValue_arrayElement_setNeedsUpdate,wy.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wy.prototype._setValue_fromArray,wy.prototype._setValue_fromArray_setNeedsUpdate,wy.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ty=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=wr(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let t=0,n=arguments.length;t!==n;++t)e[arguments[t].uuid]=t;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,r=this._parsedPaths,i=this._bindings,a=i.length,o,s=e.length,c=this.nCachedObjects_;for(let l=0,u=arguments.length;l!==u;++l){let u=arguments[l],d=u.uuid,f=t[d];if(f===void 0){f=s++,t[d]=f,e.push(u);for(let e=0,t=a;e!==t;++e)i[e].push(new wy(u,n[e],r[e]))}else if(f<c){o=e[f];let s=--c,l=e[s];t[l.uuid]=f,e[f]=l,t[d]=s,e[s]=u;for(let e=0,t=a;e!==t;++e){let t=i[e],a=t[s],o=t[f];t[f]=a,o===void 0&&(o=new wy(u,n[e],r[e])),t[s]=o}}else e[f]!==o&&B(`AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.`)}this.nCachedObjects_=c}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,r=n.length,i=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let o=arguments[a],s=o.uuid,c=t[s];if(c!==void 0&&c>=i){let a=i++,l=e[a];t[l.uuid]=c,e[c]=l,t[s]=a,e[a]=o;for(let e=0,t=r;e!==t;++e){let t=n[e],r=t[a],i=t[c];t[c]=r,t[a]=i}}}this.nCachedObjects_=i}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,r=n.length,i=this.nCachedObjects_,a=e.length;for(let o=0,s=arguments.length;o!==s;++o){let s=arguments[o].uuid,c=t[s];if(c!==void 0){if(delete t[s],c<i){let o=--i,s=e[o],l=--a,u=e[l];c!==o&&(t[s.uuid]=c),e[c]=s,o!==l&&(t[u.uuid]=o),e[o]=u,e.pop();for(let e=0,t=r;e!==t;++e){let t=n[e],r=t[o],i=t[l];t[c]=r,t[o]=i,t.pop()}}else{let i=--a,o=e[i];c!==i&&(t[o.uuid]=c),e[c]=o,e.pop();for(let e=0,t=r;e!==t;++e){let t=n[e];t[c]=t[i],t.pop()}}}}this.nCachedObjects_=i}subscribe_(e,t){let n=this._bindingsIndicesByPath,r=n[e],i=this._bindings;if(r!==void 0)return i[r];let a=this._paths,o=this._parsedPaths,s=this._objects,c=s.length,l=this.nCachedObjects_,u=Array(c);r=i.length,n[e]=r,a.push(e),o.push(t),i.push(u);for(let n=l,r=s.length;n!==r;++n){let r=s[n];u[n]=new wy(r,e,t)}return u}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let e=this._paths,r=this._parsedPaths,i=this._bindings,a=i.length-1,o=i[a],s=e[a];t[s]=n,i[n]=o,i.pop(),r[n]=r[a],r.pop(),e[n]=e[a],e.pop()}}},Ey=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let i=t.tracks,a=i.length,o=Array(a),s={endingStart:bt,endingEnd:bt};for(let e=0;e!==a;++e){let t=i[e].createInterpolant(null);o[e]=t,t.settings=s}this._interpolantSettings=s,this._interpolants=o,this._propertyBindings=Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=mt,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let n=this._clip.duration,r=e._clip.duration,i=r/n,a=n/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,i,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,i=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let s=o.parameterPositions,c=o.sampleValues;return s[0]=i,s[1]=i+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let i=this._startTime;if(i!==null){let r=(e-i)*n;r<0||n===0?t=0:(this._startTime=null,t=n*r)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let e=this._interpolants,t=this._propertyBindings;switch(this.blendMode){case wt:for(let n=0,r=e.length;n!==r;++n)e[n].evaluate(a),t[n].accumulateAdditive(o);break;case Ct:default:for(let n=0,i=e.length;n!==i;++n)e[n].evaluate(a),t[n].accumulate(r,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,i=this._loopCount,a=n===ht;if(e===0)return i===-1?r:a&&(i&1)==1?t-r:r;if(n===2200){i===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e<0?-1:1})}}else{if(i===-1&&(e>=0?(i=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let n=Math.floor(r/t);r-=t*n,i+=Math.abs(n);let o=this.repetitions-i;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e>0?1:-1});else{if(o===1){let t=e<0;this._setEndings(t,!t,a)}else this._setEndings(!1,!1,a);this._loopCount=i,this.time=r,this._mixer.dispatchEvent({type:`loop`,action:this,loopDelta:n})}}else this._loopCount=i,this.time=r;if(a&&(i&1)==1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings,i=r.endingStart,a=r.endingEnd;if(n?(r.endingStart=xt,r.endingEnd=xt):(r.endingStart=e?this.zeroSlopeAtStart?xt:bt:St,r.endingEnd=t?this.zeroSlopeAtEnd?xt:bt:St),r.endingStart!==i||r.endingEnd!==a){let e=this._interpolants;for(let t=0,n=e.length;t!==n;++t)e[t]._cachedIndex=0}}_scheduleFading(e,t,n){let r=this._mixer,i=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,s=a.sampleValues;return o[0]=i,s[0]=t,o[1]=i+e,s[1]=n,this}},e2=new Float32Array(1),t2=class extends yr{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,i=r.length,a=e._propertyBindings,o=e._interpolants,s=n.uuid,c=this._bindingsByRootAndName,l=c.get(s);l===void 0&&(l=new Map,c.set(s,l));for(let e=0;e!==i;++e){let i=r[e],c=i.name,u=l.get(c);if(u!==void 0)++u.referenceCount,a[e]=u;else{if((u=a[e])!==void 0){u._cacheIndex===null&&(++u.referenceCount,this._addInactiveBinding(u,s,c));continue}let r=t&&t._propertyBindings[e].binding.parsedPath;u=new my(wy.create(n,c,r),i.ValueTypeName,i.getValueSize()),++u.referenceCount,this._addInactiveBinding(u,s,c),a[e]=u}o[e].resultBuffer=u.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let t=(e._localRoot||this._root).uuid,n=e._clip.uuid,r=this._actionsByClip.get(n);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,n,t)}let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];n.useCount++===0&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.useCount===0&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,i=this._actionsByClip,a=i.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,i.set(t,a);else{let t=a.knownActions;e._byClipCacheIndex=t.length,t.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let i=e._clip.uuid,a=this._actionsByClip,o=a.get(i),s=o.knownActions,c=s[s.length-1],l=e._byClipCacheIndex;c._byClipCacheIndex=l,s[l]=c,s.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;u.delete(d),s.length===0&&a.delete(i),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.referenceCount===0&&this._removeInactiveBinding(n)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,i=this._bindings,a=r.get(t);a===void 0&&(a=new Map,r.set(t,a)),a.set(n,e),e._cacheIndex=i.length,i.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,i=n.path,a=this._bindingsByRootAndName,o=a.get(r),s=t[t.length-1],c=e._cacheIndex;s._cacheIndex=c,t[c]=s,t.pop(),o.delete(i),o.size===0&&a.delete(r)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new T_(new Float32Array(2),new Float32Array(2),1,e2),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,i=t[r];e.__cacheIndex=r,t[r]=e,i.__cacheIndex=n,t[n]=i}clipAction(e,t,n){let r=t||this._root,i=r.uuid,a=typeof e==`string`?m1.findByName(r,e):e,o=a===null?e:a.uuid,s=this._actionsByClip.get(o),c=null;if(n===void 0&&(n=a===null?Ct:a.blendMode),s!==void 0){let e=s.actionByRoot.get(i);if(e!==void 0&&e.blendMode===n)return e;c=s.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let l=new Ey(this,a,t,n);return this._bindAction(l,c),this._addInactiveAction(l,o,i),l}existingAction(e,t){let n=t||this._root,r=n.uuid,i=typeof e==`string`?m1.findByName(n,e):e,a=i?i.uuid:e,o=this._actionsByClip.get(a);return o===void 0?null:o.actionByRoot.get(r)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,i=Math.sign(e),a=this._accuIndex^=1;for(let o=0;o!==n;++o)t[o]._update(r,e,i,a);let o=this._bindings,s=this._nActiveBindings;for(let e=0;e!==s;++e)o[e].apply(a);return this}setTime(e){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,i=r.get(n);if(i!==void 0){let e=i.knownActions;for(let n=0,r=e.length;n!==r;++n){let r=e[n];this._deactivateAction(r);let i=r._cacheIndex,a=t[t.length-1];r._cacheIndex=null,r._byClipCacheIndex=null,a._cacheIndex=i,t[i]=a,t.pop(),this._removeInactiveBindingsForAction(r)}r.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let e of n.values()){let n=e.actionByRoot.get(t);n!==void 0&&(this._deactivateAction(n),this._removeInactiveAction(n))}let r=this._bindingsByRootAndName.get(t);if(r!==void 0)for(let e of r.values())e.restoreOriginalState(),this._removeInactiveBinding(e)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},n2=class extends wi{constructor(e=1,t=1,n=1,r={}){super(e,t,r),this.isRenderTarget3D=!0,this.depth=n;for(let r=0;r<this.textures.length;r++){let i=new ta(null,e,t,n);i.isRenderTargetTexture=!0,i.renderTarget=this,this.textures[r]=i}this._setTextureOptions(r)}},r2=class e{constructor(e){this.value=e}clone(){return new e(this.value.clone===void 0?this.value:this.value.clone())}},i2=0,a2=class extends yr{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:i2++}),this.name=``,this.usage=mn,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:`dispose`})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let e=0,n=t.length;e<n;e++){let n=t[e];Array.isArray(n)?this.uniforms.push(n.map(e=>e.clone())):this.uniforms.push(n.clone())}return this}clone(){return new this.constructor().copy(this)}},o2=class{constructor(e,t,n,r,i,a=!1){this.isGLBufferAttribute=!0,this.name=``,this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=r,this.count=i,this.normalized=a,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},s2=new G,c2=class{constructor(e,t,n=0,r=1/0){this.ray=new wl(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new pa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):B(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return s2.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(s2),this}intersectObject(e,t=!0,n=[]){return u2(e,this,n,t),n.sort(l2),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)u2(e[r],this,n,t);return n.sort(l2),n}};function l2(e,t){return e.distance-t.distance}function u2(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)u2(r[e],t,n,!0)}}var d2=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,z(`Clock: This module has been deprecated. Please use THREE.Timer instead.`)}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},f2=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=V(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(V(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},p2=class{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},m2=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},h2=new H,g2=class{constructor(e=new H(1/0,1/0),t=new H(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=h2.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,h2).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},_2=new U,v2=new U,y2=new U,b2=new U,x2=new U,S2=new U,C2=new U,w2=class{constructor(e=new U,t=new U){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){_2.subVectors(e,this.start),v2.subVectors(this.end,this.start);let n=v2.dot(v2);if(n===0)return 0;let r=v2.dot(_2)/n;return t&&(r=V(r,0,1)),r}closestPointToPoint(e,t,n){let r=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=S2,n=C2){let r=1e-8*1e-8,i,a,o=this.start,s=e.start,c=this.end,l=e.end;y2.subVectors(c,o),b2.subVectors(l,s),x2.subVectors(o,s);let u=y2.dot(y2),d=b2.dot(b2),f=b2.dot(x2);if(u<=r&&d<=r)return t.copy(o),n.copy(s),t.distanceToSquared(n);if(u<=r)i=0,a=f/d,a=V(a,0,1);else{let e=y2.dot(x2);if(d<=r)a=0,i=V(-e/u,0,1);else{let t=y2.dot(b2),n=u*d-t*t;i=n===0?0:V((t*f-e*d)/n,0,1),(a=(t*i+f)/d)<0?(a=0,i=V(-e/u,0,1)):a>1&&(a=1,i=V((t-e)/u,0,1))}}return t.copy(o).addScaledVector(y2,i),n.copy(s).addScaledVector(b2,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},T2=new U,E2=class extends io{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type=`SpotLightHelper`;let n=new J,r=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let e=0,t=1;e<32;e++,t++){let n=e/32*Math.PI*2,i=t/32*Math.PI*2;r.push(Math.cos(n),Math.sin(n),1,Math.cos(i),Math.sin(i),1)}n.setAttribute(`position`,new q(r,3));let i=new hf({fog:!1,toneMapped:!1});this.cone=new ep(n,i),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),T2.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(T2),this.color===void 0?this.cone.material.color.copy(this.light.color):this.cone.material.color.set(this.color)}},e4=new U,t4=new G,n4=new G,r4=class extends ep{constructor(e){let t=i4(e),n=new J,r=[],i=[];for(let e=0;e<t.length;e++){let n=t[e];n.parent&&n.parent.isBone&&(r.push(0,0,0),r.push(0,0,0),i.push(0,0,0),i.push(0,0,0))}n.setAttribute(`position`,new q(r,3)),n.setAttribute(`color`,new q(i,3));let a=new hf({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type=`SkeletonHelper`,this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let o=new K(255),s=new K(65280);this.setColors(o,s)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,r=n.getAttribute(`position`);n4.copy(this.root.matrixWorld).invert();for(let e=0,n=0;e<t.length;e++){let i=t[e];i.parent&&i.parent.isBone&&(t4.multiplyMatrices(n4,i.matrixWorld),e4.setFromMatrixPosition(t4),r.setXYZ(n,e4.x,e4.y,e4.z),t4.multiplyMatrices(n4,i.parent.matrixWorld),e4.setFromMatrixPosition(t4),r.setXYZ(n+1,e4.x,e4.y,e4.z),n+=2)}n.getAttribute(`position`).needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let n=this.geometry.getAttribute(`color`);for(let r=0;r<n.count;r+=2)n.setXYZ(r,e.r,e.g,e.b),n.setXYZ(r+1,t.r,t.g,t.b);return n.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function i4(e){let t=[];e.isBone===!0&&t.push(e);for(let n=0;n<e.children.length;n++)t.push(...i4(e.children[n]));return t}var a4=class extends gu{constructor(e,t,n){let r=new mg(t,4,2),i=new Tl({wireframe:!0,fog:!1,toneMapped:!1});super(r,i),this.light=e,this.color=n,this.type=`PointLightHelper`,this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color===void 0?this.material.color.copy(this.light.color):this.material.color.set(this.color)}},o4=new U,s4=new K,c4=new K,l4=class extends io{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type=`HemisphereLightHelper`;let r=new ug(t);r.rotateY(Math.PI*.5),this.material=new Tl({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let i=r.getAttribute(`position`),a=new Float32Array(i.count*3);r.setAttribute(`color`,new Cs(a,3)),this.add(new gu(r,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute(`color`);s4.copy(this.light.color),c4.copy(this.light.groundColor);for(let e=0,n=t.count;e<n;e++){let r=e<n/2?s4:c4;t.setXYZ(e,r.r,r.g,r.b)}t.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),e.lookAt(o4.setFromMatrixPosition(this.light.matrixWorld).negate())}},u4=class extends ep{constructor(e=10,t=10,n=4473924,r=8947848){n=new K(n),r=new K(r);let i=t/2,a=e/t,o=e/2,s=[],c=[];for(let e=0,l=0,u=-o;e<=t;e++,u+=a){s.push(-o,0,u,o,0,u),s.push(u,0,-o,u,0,o);let t=e===i?n:r;t.toArray(c,l),l+=3,t.toArray(c,l),l+=3,t.toArray(c,l),l+=3,t.toArray(c,l),l+=3}let l=new J;l.setAttribute(`position`,new q(s,3)),l.setAttribute(`color`,new q(c,3));let u=new hf({vertexColors:!0,toneMapped:!1});super(l,u),this.type=`GridHelper`}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},d4=class extends ep{constructor(e=10,t=16,n=8,r=64,i=4473924,a=8947848){i=new K(i),a=new K(a);let o=[],s=[];if(t>1)for(let n=0;n<t;n++){let r=n/t*(Math.PI*2),c=Math.sin(r)*e,l=Math.cos(r)*e;o.push(0,0,0),o.push(c,0,l);let u=n&1?i:a;s.push(u.r,u.g,u.b),s.push(u.r,u.g,u.b)}for(let t=0;t<n;t++){let c=t&1?i:a,l=e-e/n*t;for(let e=0;e<r;e++){let t=e/r*(Math.PI*2),n=Math.sin(t)*l,i=Math.cos(t)*l;o.push(n,0,i),s.push(c.r,c.g,c.b),t=(e+1)/r*(Math.PI*2),n=Math.sin(t)*l,i=Math.cos(t)*l,o.push(n,0,i),s.push(c.r,c.g,c.b)}}let c=new J;c.setAttribute(`position`,new q(o,3)),c.setAttribute(`color`,new q(s,3));let l=new hf({vertexColors:!0,toneMapped:!1});super(c,l),this.type=`PolarGridHelper`}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},f4=new U,p4=new U,m4=new U,h4=class extends io{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type=`DirectionalLightHelper`,t===void 0&&(t=1);let r=new J;r.setAttribute(`position`,new q([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let i=new hf({fog:!1,toneMapped:!1});this.lightPlane=new Cf(r,i),this.add(this.lightPlane),(r=new J).setAttribute(`position`,new q([0,0,0,0,0,1],3)),this.targetLine=new Cf(r,i),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),f4.setFromMatrixPosition(this.light.matrixWorld),p4.setFromMatrixPosition(this.light.target.matrixWorld),m4.subVectors(p4,f4),this.lightPlane.lookAt(p4),this.color===void 0?(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)):(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)),this.targetLine.lookAt(p4),this.targetLine.scale.z=m4.length()}},g4=new U,_4=new p0,v4=class extends ep{constructor(e){let t=new J,n=new hf({color:0xffffff,vertexColors:!0,toneMapped:!1}),r=[],i=[],a={};function o(e,t){s(e),s(t)}function s(e){r.push(0,0,0),i.push(0,0,0),a[e]===void 0&&(a[e]=[]),a[e].push(r.length/3-1)}o(`n1`,`n2`),o(`n2`,`n4`),o(`n4`,`n3`),o(`n3`,`n1`),o(`f1`,`f2`),o(`f2`,`f4`),o(`f4`,`f3`),o(`f3`,`f1`),o(`n1`,`f1`),o(`n2`,`f2`),o(`n3`,`f3`),o(`n4`,`f4`),o(`p`,`n1`),o(`p`,`n2`),o(`p`,`n3`),o(`p`,`n4`),o(`u1`,`u2`),o(`u2`,`u3`),o(`u3`,`u1`),o(`c`,`t`),o(`p`,`c`),o(`cn1`,`cn2`),o(`cn3`,`cn4`),o(`cf1`,`cf2`),o(`cf3`,`cf4`),t.setAttribute(`position`,new q(r,3)),t.setAttribute(`color`,new q(i,3)),super(t,n),this.type=`CameraHelper`,this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new K(0xffaa00),l=new K(0xff0000),u=new K(43775),d=new K(0xffffff),f=new K(3355443);this.setColors(c,l,u,d,f)}setColors(e,t,n,r,i){let a=this.geometry.getAttribute(`color`);return a.setXYZ(0,e.r,e.g,e.b),a.setXYZ(1,e.r,e.g,e.b),a.setXYZ(2,e.r,e.g,e.b),a.setXYZ(3,e.r,e.g,e.b),a.setXYZ(4,e.r,e.g,e.b),a.setXYZ(5,e.r,e.g,e.b),a.setXYZ(6,e.r,e.g,e.b),a.setXYZ(7,e.r,e.g,e.b),a.setXYZ(8,e.r,e.g,e.b),a.setXYZ(9,e.r,e.g,e.b),a.setXYZ(10,e.r,e.g,e.b),a.setXYZ(11,e.r,e.g,e.b),a.setXYZ(12,e.r,e.g,e.b),a.setXYZ(13,e.r,e.g,e.b),a.setXYZ(14,e.r,e.g,e.b),a.setXYZ(15,e.r,e.g,e.b),a.setXYZ(16,e.r,e.g,e.b),a.setXYZ(17,e.r,e.g,e.b),a.setXYZ(18,e.r,e.g,e.b),a.setXYZ(19,e.r,e.g,e.b),a.setXYZ(20,e.r,e.g,e.b),a.setXYZ(21,e.r,e.g,e.b),a.setXYZ(22,e.r,e.g,e.b),a.setXYZ(23,e.r,e.g,e.b),a.setXYZ(24,t.r,t.g,t.b),a.setXYZ(25,t.r,t.g,t.b),a.setXYZ(26,t.r,t.g,t.b),a.setXYZ(27,t.r,t.g,t.b),a.setXYZ(28,t.r,t.g,t.b),a.setXYZ(29,t.r,t.g,t.b),a.setXYZ(30,t.r,t.g,t.b),a.setXYZ(31,t.r,t.g,t.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,r.r,r.g,r.b),a.setXYZ(39,r.r,r.g,r.b),a.setXYZ(40,i.r,i.g,i.b),a.setXYZ(41,i.r,i.g,i.b),a.setXYZ(42,i.r,i.g,i.b),a.setXYZ(43,i.r,i.g,i.b),a.setXYZ(44,i.r,i.g,i.b),a.setXYZ(45,i.r,i.g,i.b),a.setXYZ(46,i.r,i.g,i.b),a.setXYZ(47,i.r,i.g,i.b),a.setXYZ(48,i.r,i.g,i.b),a.setXYZ(49,i.r,i.g,i.b),a.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,n,r;if(_4.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)n=1,r=0;else if(this.camera.coordinateSystem===2e3)n=-1,r=1;else if(this.camera.coordinateSystem===2001)n=0,r=1;else throw Error(`THREE.CameraHelper.update(): Invalid coordinate system: `+this.camera.coordinateSystem);y4(`c`,t,e,_4,0,0,n),y4(`t`,t,e,_4,0,0,r),y4(`n1`,t,e,_4,-1,-1,n),y4(`n2`,t,e,_4,1,-1,n),y4(`n3`,t,e,_4,-1,1,n),y4(`n4`,t,e,_4,1,1,n),y4(`f1`,t,e,_4,-1,-1,r),y4(`f2`,t,e,_4,1,-1,r),y4(`f3`,t,e,_4,-1,1,r),y4(`f4`,t,e,_4,1,1,r),y4(`u1`,t,e,_4,.7,1.1,n),y4(`u2`,t,e,_4,-.7,1.1,n),y4(`u3`,t,e,_4,0,2,n),y4(`cf1`,t,e,_4,-1,0,r),y4(`cf2`,t,e,_4,1,0,r),y4(`cf3`,t,e,_4,0,-1,r),y4(`cf4`,t,e,_4,0,1,r),y4(`cn1`,t,e,_4,-1,0,n),y4(`cn2`,t,e,_4,1,0,n),y4(`cn3`,t,e,_4,0,-1,n),y4(`cn4`,t,e,_4,0,1,n),e.getAttribute(`position`).needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function y4(e,t,n,r,i,a,o){g4.set(i,a,o).unproject(r);let s=t[e];if(s!==void 0){let e=n.getAttribute(`position`);for(let t=0,n=s.length;t<n;t++)e.setXYZ(s[t],g4.x,g4.y,g4.z)}}var b4=new is,x4=class extends ep{constructor(e,t=0xffff00){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new Float32Array(24),i=new J;i.setIndex(new Cs(n,1)),i.setAttribute(`position`,new Cs(r,3)),super(i,new hf({color:t,toneMapped:!1})),this.object=e,this.type=`BoxHelper`,this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&b4.setFromObject(this.object),b4.isEmpty())return;let e=b4.min,t=b4.max,n=this.geometry.attributes.position,r=n.array;r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=e.x,r[4]=t.y,r[5]=t.z,r[6]=e.x,r[7]=e.y,r[8]=t.z,r[9]=t.x,r[10]=e.y,r[11]=t.z,r[12]=t.x,r[13]=t.y,r[14]=e.z,r[15]=e.x,r[16]=t.y,r[17]=e.z,r[18]=e.x,r[19]=e.y,r[20]=e.z,r[21]=t.x,r[22]=e.y,r[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},S4=class extends ep{constructor(e,t=0xffff00){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],i=new J;i.setIndex(new Cs(n,1)),i.setAttribute(`position`,new q(r,3)),super(i,new hf({color:t,toneMapped:!1})),this.box=e,this.type=`Box3Helper`,this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},C4=class extends Cf{constructor(e,t=1,n=0xffff00){let r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],i=new J;i.setAttribute(`position`,new q(r,3)),i.computeBoundingSphere(),super(i,new hf({color:n,toneMapped:!1})),this.type=`PlaneHelper`,this.plane=e,this.size=t;let a=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],o=new J;o.setAttribute(`position`,new q(a,3)),o.computeBoundingSphere(),this.add(new gu(o,new Tl({color:n,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},w4=new U,T4,E4,e3=class extends io{constructor(e=new U(0,0,1),t=new U(0,0,0),n=1,r=0xffff00,i=n*.2,a=i*.2){super(),this.type=`ArrowHelper`,T4===void 0&&((T4=new J).setAttribute(`position`,new q([0,0,0,0,1,0],3)),(E4=new Tp(.5,1,5,1)).translate(0,-.5,0)),this.position.copy(t),this.line=new Cf(T4,new hf({color:r,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new gu(E4,new Tl({color:r,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,i,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{w4.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(w4,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},t3=class extends ep{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],r=new J;r.setAttribute(`position`,new q(t,3)),r.setAttribute(`color`,new q(n,3));let i=new hf({vertexColors:!0,toneMapped:!1});super(r,i),this.type=`AxesHelper`}setColors(e,t,n){let r=new K,i=this.geometry.attributes.color.array;return r.set(e),r.toArray(i,0),r.toArray(i,3),r.set(t),r.toArray(i,6),r.toArray(i,9),r.set(n),r.toArray(i,12),r.toArray(i,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},n3=class{constructor(){this.type=`ShapePath`,this.color=new K,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new th,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,r){return this.currentPath.quadraticCurveTo(e,t,n,r),this}bezierCurveTo(e,t,n,r,i,a){return this.currentPath.bezierCurveTo(e,t,n,r,i,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(e,t){let n=!1,r=t.length;for(let i=0,a=r-1;i<r;a=i++){let r=t[i],o=t[a];r.y>e.y!=o.y>e.y&&e.x<(o.x-r.x)*(e.y-r.y)/(o.y-r.y)+r.x&&(n=!n)}return n}function t(t,n){let r=n.getCenter(new H);if(e(r,t))return r;let i=r.y,a=[],o=t.length;for(let e=0;e<o;e++){let n=t[e],r=t[(e+1)%o];if(n.y>i!=r.y>i){let e=n.x+(i-n.y)*(r.x-n.x)/(r.y-n.y);a.push(e)}}return a.length>1&&(a.sort((e,t)=>e-t),r.x=(a[0]+a[1])/2),r}let n=this.userData.style&&this.userData.style.fillRule||`nonzero`;n!==`nonzero`&&n!==`evenodd`&&(z(`Fill-rule "`+n+`" is not supported, falling back to "nonzero".`),n=`nonzero`);let r=n===`nonzero`?(e=>e!==0):(e=>!!(e&1)),i=[];for(let e of this.subPaths){let n=e.getPoints();if(n.length<3)continue;let r=rg.area(n);if(r===0)continue;let a=new g2;for(let e=0;e<n.length;e++)a.expandByPoint(n[e]);i.push({subPath:e,points:n,boundingBox:a,interiorPoint:t(n,a),absArea:Math.abs(r),winding:r<0?-1:1,container:null,exclude:!1,role:null})}i.sort((e,t)=>t.absArea-e.absArea);for(let t=0;t<i.length;t++){let n=i[t],a=0;for(let r=t-1;r>=0;r--){let t=i[r];if(t.boundingBox.containsBox(n.boundingBox)&&e(n.interiorPoint,t.points)){n.container=t.exclude?t.container:t,a=t.winding,n.winding+=a;break}}r(n.winding)===r(a)&&(n.exclude=!0)}for(let e of i)e.exclude||(e.role=e.container===null||e.container.role===`hole`?`outer`:`hole`);let a=[],o=new Map;for(let e of i){if(e.exclude||e.role!==`outer`)continue;let t=new nh;t.curves=e.subPath.curves,a.push(t),o.set(e,t)}for(let e of i){if(e.exclude||e.role!==`hole`)continue;let t=o.get(e.container);if(!t)continue;let n=new th;n.curves=e.subPath.curves,t.holes.push(n)}return a}},r3=class extends yr{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}},i3=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}(),a3=class{static toHalfFloat(e){return function(e){Math.abs(e)>65504&&z(`DataUtils.toHalfFloat(): Value out of range.`),e=V(e,-65504,65504),i3.floatView[0]=e;let t=i3.uint32View[0],n=t>>23&511;return i3.baseTable[n]+((t&8388607)>>i3.shiftTable[n])}(e)}static fromHalfFloat(e){return function(e){let t=e>>10;return i3.uint32View[0]=i3.mantissaTable[i3.offsetTable[t]+(e&1023)]+i3.exponentTable[t],i3.floatView[0]}(e)}};function o3(e,t,n,r){let i=function(e){switch(e){case y:case b:return{byteLength:1,components:1};case S:case x:case E:return{byteLength:2,components:1};case D:case O:return{byteLength:2,components:4};case w:case C:case T:return{byteLength:4,components:1};case A:case j:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case M:return e*t;case I:case te:return e*t/i.components*i.byteLength;case ne:case re:return e*t*2/i.components*i.byteLength;case N:return e*t*3/i.components*i.byteLength;case P:case ae:return e*t*4/i.components*i.byteLength;case oe:case se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case de:case pe:return Math.max(e,16)*Math.max(t,8)/4;case ue:case fe:return Math.max(e,8)*Math.max(t,8)/2;case me:case he:case _e:case ve:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ge:case ye:case be:case xe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Se:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Ce:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Te:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ee:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case et:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case tt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case nt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case rt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case it:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case at:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ot:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case st:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ct:case L:case lt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ut:case dt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case R:case ft:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}var s3=class{static contain(e,t){return function(e,t){let n=e.image&&e.image.width?e.image.width/e.image.height:1;return n>t?(e.repeat.x=1,e.repeat.y=n/t,e.offset.x=0,e.offset.y=(1-e.repeat.y)/2):(e.repeat.x=t/n,e.repeat.y=1,e.offset.x=(1-e.repeat.x)/2,e.offset.y=0),e}(e,t)}static cover(e,t){return function(e,t){let n=e.image&&e.image.width?e.image.width/e.image.height:1;return n>t?(e.repeat.x=t/n,e.repeat.y=1,e.offset.x=(1-e.repeat.x)/2,e.offset.y=0):(e.repeat.x=1,e.repeat.y=n/t,e.offset.x=0,e.offset.y=(1-e.repeat.y)/2),e}(e,t)}static fill(e){return e.repeat.x=1,e.repeat.y=1,e.offset.x=0,e.offset.y=0,e}static getByteLength(e,t,n,r){return o3(e,t,n,r)}};typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);var c3=e({ACESFilmicToneMapping:()=>4,AddEquation:()=>100,AddOperation:()=>2,AdditiveAnimationBlendMode:()=>wt,AdditiveBlending:()=>2,AgXToneMapping:()=>6,AlphaFormat:()=>M,AlwaysCompare:()=>519,AlwaysDepth:()=>1,AlwaysStencilFunc:()=>519,AmbientLight:()=>T0,AnimationAction:()=>Ey,AnimationClip:()=>m1,AnimationLoader:()=>w1,AnimationMixer:()=>t2,AnimationObjectGroup:()=>Ty,AnimationUtils:()=>S_,ArcCurve:()=>cm,ArrayCamera:()=>Tv,ArrowHelper:()=>e3,AttachedBindMode:()=>i,Audio:()=>sy,AudioAnalyser:()=>py,AudioContext:()=>gv,AudioListener:()=>oy,AudioLoader:()=>_v,AxesHelper:()=>t3,BackSide:()=>1,BasicDepthPacking:()=>Tt,BasicShadowMap:()=>0,BatchedMesh:()=>mf,BezierInterpolant:()=>e1,Bone:()=>td,BooleanKeyframeTrack:()=>s1,Box2:()=>g2,Box3:()=>is,Box3Helper:()=>S4,BoxGeometry:()=>xp,BoxHelper:()=>x4,BufferAttribute:()=>Cs,BufferGeometry:()=>J,BufferGeometryLoader:()=>sv,ByteType:()=>b,Cache:()=>g1,Camera:()=>p0,CameraHelper:()=>v4,CanvasTexture:()=>gp,CapsuleGeometry:()=>Sp,CatmullRomCurve3:()=>hm,CineonToneMapping:()=>3,CircleGeometry:()=>Cp,ClampToEdgeWrapping:()=>s,Clock:()=>d2,Color:()=>K,ColorKeyframeTrack:()=>c1,ColorManagement:()=>di,Compatibility:()=>nr,CompressedArrayTexture:()=>pp,CompressedCubeTexture:()=>mp,CompressedTexture:()=>fp,CompressedTextureLoader:()=>T1,ConeGeometry:()=>Tp,ConstantAlphaFactor:()=>213,ConstantColorFactor:()=>211,Controls:()=>r3,CubeCamera:()=>wv,CubeDepthTexture:()=>yp,CubeReflectionMapping:()=>301,CubeRefractionMapping:()=>302,CubeTexture:()=>hp,CubeTextureLoader:()=>t0,CubicBezierCurve:()=>ym,CubicBezierCurve3:()=>bm,CubicInterpolant:()=>w_,CullFaceBack:()=>1,CullFaceFront:()=>2,CullFaceFrontBack:()=>3,CullFaceNone:()=>0,Curve:()=>om,CurvePath:()=>eh,CustomBlending:()=>5,CustomToneMapping:()=>5,CylinderGeometry:()=>wp,Cylindrical:()=>p2,Data3DTexture:()=>ta,DataArrayTexture:()=>Ei,DataTexture:()=>nd,DataTextureLoader:()=>n0,DataUtils:()=>a3,DecrementStencilOp:()=>un,DecrementWrapStencilOp:()=>fn,DefaultLoadingManager:()=>y1,DepthFormat:()=>F,DepthStencilFormat:()=>ee,DepthTexture:()=>vp,DetachedBindMode:()=>a,DirectionalLight:()=>w0,DirectionalLightHelper:()=>h4,DiscreteInterpolant:()=>E_,DodecahedronGeometry:()=>em,DoubleSide:()=>2,DstAlphaFactor:()=>206,DstColorFactor:()=>208,DynamicCopyUsage:()=>xn,DynamicDrawUsage:()=>hn,DynamicReadUsage:()=>vn,EdgesGeometry:()=>am,EllipseCurve:()=>sm,EqualCompare:()=>514,EqualDepth:()=>4,EqualStencilFunc:()=>514,EquirectangularReflectionMapping:()=>303,EquirectangularRefractionMapping:()=>304,Euler:()=>fa,EventDispatcher:()=>yr,ExternalTexture:()=>bp,ExtrudeGeometry:()=>og,FileLoader:()=>C1,Float16BufferAttribute:()=>ic,Float32BufferAttribute:()=>q,FloatType:()=>T,Fog:()=>ho,FogExp2:()=>mo,FramebufferTexture:()=>dp,FrontSide:()=>0,Frustum:()=>vd,FrustumArray:()=>bd,GLBufferAttribute:()=>o2,GLSL1:()=>`100`,GLSL3:()=>Cn,GreaterCompare:()=>516,GreaterDepth:()=>6,GreaterEqualCompare:()=>518,GreaterEqualDepth:()=>5,GreaterEqualStencilFunc:()=>518,GreaterStencilFunc:()=>516,GridHelper:()=>u4,Group:()=>ao,HTMLTexture:()=>_p,HalfFloatType:()=>E,HemisphereLight:()=>a0,HemisphereLightHelper:()=>l4,IcosahedronGeometry:()=>cg,ImageBitmapLoader:()=>mv,ImageLoader:()=>e0,ImageUtils:()=>hi,IncrementStencilOp:()=>ln,IncrementWrapStencilOp:()=>dn,InstancedBufferAttribute:()=>od,InstancedBufferGeometry:()=>av,InstancedInterleavedBuffer:()=>ov,InstancedMesh:()=>md,Int16BufferAttribute:()=>ec,Int32BufferAttribute:()=>nc,Int8BufferAttribute:()=>ws,IntType:()=>C,InterleavedBuffer:()=>vc,InterleavedBufferAttribute:()=>xc,Interpolant:()=>C_,InterpolateBezier:()=>yt,InterpolateDiscrete:()=>gt,InterpolateLinear:()=>_t,InterpolateSmooth:()=>vt,InterpolationSamplingMode:()=>tr,InterpolationSamplingType:()=>er,InvertStencilOp:()=>pn,KeepStencilOp:()=>sn,KeyframeTrack:()=>i1,LOD:()=>yl,LatheGeometry:()=>lg,Layers:()=>pa,LessCompare:()=>513,LessDepth:()=>2,LessEqualCompare:()=>515,LessEqualDepth:()=>3,LessEqualStencilFunc:()=>515,LessStencilFunc:()=>513,Light:()=>i0,LightProbe:()=>tv,LightShadow:()=>l0,Line:()=>Cf,Line3:()=>w2,LineBasicMaterial:()=>hf,LineCurve:()=>xm,LineCurve3:()=>Sm,LineDashedMaterial:()=>m_,LineLoop:()=>tp,LineSegments:()=>ep,LinearFilter:()=>m,LinearInterpolant:()=>T_,LinearMipMapLinearFilter:()=>v,LinearMipMapNearestFilter:()=>g,LinearMipmapLinearFilter:()=>_,LinearMipmapNearestFilter:()=>h,LinearSRGBColorSpace:()=>rn,LinearToneMapping:()=>1,LinearTransfer:()=>an,Loader:()=>b1,LoaderUtils:()=>iv,LoadingManager:()=>v1,LoopOnce:()=>pt,LoopPingPong:()=>ht,LoopRepeat:()=>mt,MOUSE:()=>lm,Material:()=>el,MaterialBlending:()=>6,MaterialLoader:()=>rv,MathUtils:()=>ii,Matrix2:()=>m2,Matrix3:()=>W,Matrix4:()=>G,MaxEquation:()=>104,Mesh:()=>gu,MeshBasicMaterial:()=>Tl,MeshDepthMaterial:()=>d_,MeshDistanceMaterial:()=>f_,MeshLambertMaterial:()=>u_,MeshMatcapMaterial:()=>p_,MeshNormalMaterial:()=>l_,MeshPhongMaterial:()=>s_,MeshPhysicalMaterial:()=>o_,MeshStandardMaterial:()=>a_,MeshToonMaterial:()=>c_,MinEquation:()=>103,MirroredRepeatWrapping:()=>c,MixOperation:()=>1,MultiplyBlending:()=>4,MultiplyOperation:()=>0,NearestFilter:()=>l,NearestMipMapLinearFilter:()=>p,NearestMipMapNearestFilter:()=>d,NearestMipmapLinearFilter:()=>f,NearestMipmapNearestFilter:()=>u,NeutralToneMapping:()=>7,NeverCompare:()=>512,NeverDepth:()=>0,NeverStencilFunc:()=>512,NoBlending:()=>0,NoColorSpace:()=>``,NoNormalPacking:()=>``,NoToneMapping:()=>0,NormalAnimationBlendMode:()=>Ct,NormalBlending:()=>1,NormalGAPacking:()=>`ga`,NormalRGPacking:()=>`rg`,NotEqualCompare:()=>517,NotEqualDepth:()=>7,NotEqualStencilFunc:()=>517,NumberKeyframeTrack:()=>l1,Object3D:()=>io,ObjectLoader:()=>lv,ObjectSpaceNormalMap:()=>1,OctahedronGeometry:()=>ug,OneFactor:()=>201,OneMinusConstantAlphaFactor:()=>214,OneMinusConstantColorFactor:()=>212,OneMinusDstAlphaFactor:()=>207,OneMinusDstColorFactor:()=>209,OneMinusSrcAlphaFactor:()=>205,OneMinusSrcColorFactor:()=>203,OrthographicCamera:()=>S0,PCFShadowMap:()=>1,PCFSoftShadowMap:()=>2,PMREMGenerator:()=>d6,Path:()=>th,PerspectiveCamera:()=>_0,Plane:()=>Tc,PlaneGeometry:()=>dg,PlaneHelper:()=>C4,PointLight:()=>x0,PointLightHelper:()=>a4,Points:()=>sp,PointsMaterial:()=>np,PolarGridHelper:()=>d4,PolyhedronGeometry:()=>Ep,PositionalAudio:()=>fy,PropertyBinding:()=>wy,PropertyMixer:()=>my,QuadraticBezierCurve:()=>Cm,QuadraticBezierCurve3:()=>wm,Quaternion:()=>ai,QuaternionKeyframeTrack:()=>d1,QuaternionLinearInterpolant:()=>u1,R11_EAC_Format:()=>_e,RED_GREEN_RGTC2_Format:()=>R,RED_RGTC1_Format:()=>ut,REVISION:()=>`188`,RG11_EAC_Format:()=>ye,RGBADepthPacking:()=>Et,RGBAFormat:()=>P,RGBAIntegerFormat:()=>ae,RGBA_ASTC_10x10_Format:()=>at,RGBA_ASTC_10x5_Format:()=>nt,RGBA_ASTC_10x6_Format:()=>rt,RGBA_ASTC_10x8_Format:()=>it,RGBA_ASTC_12x10_Format:()=>ot,RGBA_ASTC_12x12_Format:()=>st,RGBA_ASTC_4x4_Format:()=>xe,RGBA_ASTC_5x4_Format:()=>Se,RGBA_ASTC_5x5_Format:()=>Ce,RGBA_ASTC_6x5_Format:()=>we,RGBA_ASTC_6x6_Format:()=>Te,RGBA_ASTC_8x5_Format:()=>Ee,RGBA_ASTC_8x6_Format:()=>et,RGBA_ASTC_8x8_Format:()=>tt,RGBA_BPTC_Format:()=>ct,RGBA_ETC2_EAC_Format:()=>ge,RGBA_PVRTC_2BPPV1_Format:()=>pe,RGBA_PVRTC_4BPPV1_Format:()=>fe,RGBA_S3TC_DXT1_Format:()=>se,RGBA_S3TC_DXT3_Format:()=>ce,RGBA_S3TC_DXT5_Format:()=>le,RGBDepthPacking:()=>en,RGBFormat:()=>N,RGBIntegerFormat:()=>ie,RGB_BPTC_SIGNED_Format:()=>L,RGB_BPTC_UNSIGNED_Format:()=>lt,RGB_ETC1_Format:()=>me,RGB_ETC2_Format:()=>he,RGB_PVRTC_2BPPV1_Format:()=>de,RGB_PVRTC_4BPPV1_Format:()=>ue,RGB_S3TC_DXT1_Format:()=>oe,RGDepthPacking:()=>tn,RGFormat:()=>ne,RGIntegerFormat:()=>re,RawShaderMaterial:()=>i_,Ray:()=>wl,Raycaster:()=>c2,RectAreaLight:()=>E0,RedFormat:()=>I,RedIntegerFormat:()=>te,ReinhardToneMapping:()=>2,RenderObjectRefreshType:()=>rr,RenderTarget:()=>wi,RenderTarget3D:()=>n2,RepeatWrapping:()=>o,ReplaceStencilOp:()=>cn,ReverseSubtractEquation:()=>102,RingGeometry:()=>fg,SIGNED_R11_EAC_Format:()=>ve,SIGNED_RED_GREEN_RGTC2_Format:()=>ft,SIGNED_RED_RGTC1_Format:()=>dt,SIGNED_RG11_EAC_Format:()=>be,SRGBColorSpace:()=>nn,SRGBTransfer:()=>on,Scene:()=>go,ShaderChunk:()=>Y,ShaderLib:()=>x3,ShaderMaterial:()=>r_,ShadowMaterial:()=>Sg,Shape:()=>nh,ShapeGeometry:()=>pg,ShapePath:()=>n3,ShapeUtils:()=>rg,ShortType:()=>x,Skeleton:()=>ad,SkeletonHelper:()=>r4,SkinnedMesh:()=>ed,Source:()=>yi,Sphere:()=>cc,SphereGeometry:()=>mg,Spherical:()=>f2,SphericalHarmonics3:()=>ev,SplineCurve:()=>Tm,SpotLight:()=>y0,SpotLightHelper:()=>E2,Sprite:()=>hl,SpriteMaterial:()=>tl,SrcAlphaFactor:()=>204,SrcAlphaSaturateFactor:()=>210,SrcColorFactor:()=>202,StaticCopyUsage:()=>bn,StaticDrawUsage:()=>mn,StaticReadUsage:()=>_n,StereoCamera:()=>xv,StreamCopyUsage:()=>Sn,StreamDrawUsage:()=>gn,StreamReadUsage:()=>yn,StringKeyframeTrack:()=>f1,SubtractEquation:()=>101,SubtractiveBlending:()=>3,TOUCH:()=>wg,TangentSpaceNormalMap:()=>0,TetrahedronGeometry:()=>hg,Texture:()=>Si,TextureLoader:()=>r0,TextureSource:()=>_i,TextureUtils:()=>s3,Timer:()=>Ev,TimestampQuery:()=>En,TorusGeometry:()=>gg,TorusKnotGeometry:()=>_g,Triangle:()=>rs,TriangleFanDrawMode:()=>2,TriangleStripDrawMode:()=>1,TrianglesDrawMode:()=>0,TubeGeometry:()=>vg,UVMapping:()=>300,Uint16BufferAttribute:()=>tc,Uint32BufferAttribute:()=>rc,Uint8BufferAttribute:()=>Ts,Uint8ClampedBufferAttribute:()=>Es,Uniform:()=>r2,UniformsGroup:()=>a2,UniformsLib:()=>X,UniformsUtils:()=>e_,UnsignedByteType:()=>y,UnsignedInt101111Type:()=>j,UnsignedInt248Type:()=>k,UnsignedInt5999Type:()=>A,UnsignedIntType:()=>w,UnsignedShort4444Type:()=>D,UnsignedShort5551Type:()=>O,UnsignedShortType:()=>S,VSMShadowMap:()=>3,Vector2:()=>H,Vector3:()=>U,Vector4:()=>Ci,VectorKeyframeTrack:()=>p1,VideoFrameTexture:()=>up,VideoTexture:()=>lp,WebGL3DRenderTarget:()=>na,WebGLArrayRenderTarget:()=>ea,WebGLCoordinateSystem:()=>wn,WebGLCubeRenderTarget:()=>d3,WebGLRenderTarget:()=>Ti,WebGLRenderer:()=>i7,WebGLUtils:()=>b5,WebGPUCoordinateSystem:()=>Tn,WebXRController:()=>so,WireframeGeometry:()=>yg,WrapAroundEnding:()=>St,ZeroCurvatureEnding:()=>bt,ZeroFactor:()=>200,ZeroSlopeEnding:()=>xt,ZeroStencilOp:()=>0,createCanvasElement:()=>ur,error:()=>B,getConsoleFunction:()=>mr,log:()=>hr,setConsoleFunction:()=>pr,warn:()=>z,warnOnce:()=>_r});function l3(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function u3(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},d3=class extends Ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new hp(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new xp(5,5,5),i=new r_({name:`CubemapFromEquirect`,uniforms:Cg(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new gu(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=m),new wv(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},f3=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new wv(1,10,null),this._boxMesh=new gu(new xp(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=g3(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=h3(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=g3(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=h3(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function p3(e,t,n){return new d3(e,{minFilter:_,generateMipmaps:t,type:E,colorSpace:rn,depthBuffer:n})}function m3(e,t,n){return new r_({name:e,uniforms:t,vertexShader:Y.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function h3(e){return m3(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function g3(e){return m3(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var _3=256,v3=256,y3=512,b3=class{constructor(e){this._cubeMapGenerator=new f3(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ei(6/i),16),_3),o=Math.min(2*a,v3),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=p3(a,!1,!1),n.texture.minFilter=m);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=m3(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ei(n),v3),y3);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=p3(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},X={common:{diffuse:{value:new K(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new K(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new K(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},x3={basic:{uniforms:r([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:r([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:r([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:r([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:r([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new K(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:r([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:r([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:r([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:r([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:r([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:r([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:r([X.common,X.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:r([X.lights,X.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};x3.physical={uniforms:r([x3.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var S3={r:0,b:0,g:0},C3=new G,w3=new W;w3.set(-1,0,0,0,1,0,0,0,1);function T3(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new b3(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(S3,Eg(e)),n.buffers.color.setClear(S3.r,S3.g,S3.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new gu(new xp(1,1,1),new r_({name:`BackgroundCubeMaterial`,uniforms:Cg(x3.backgroundCube.uniforms),vertexShader:x3.backgroundCube.vertexShader,fragmentShader:x3.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(C3.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(w3),l.material.toneMapped=di.getTransfer(i.colorSpace)!==on,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new gu(new dg(2,2),new r_({name:`BackgroundMaterial`,uniforms:Cg(x3.background.uniforms),vertexShader:x3.background.vertexShader,fragmentShader:x3.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=di.getTransfer(i.colorSpace)!==on,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function E3(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function e6(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function t6(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(z(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function n6(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Tc,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var r6=256,i6=3,a6=20,o6=256,s6=16,c6=3,l6=new U,u6=new K,d6=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new f3(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=l6}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(u6));let h=new wv(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(r6,ei(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?r6:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=p3(e,!1,!1),n=Math.log2(e)-i6;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=p3(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=m3(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${o6}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=m3(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:s6}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/s6);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-c6)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(o6*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=m3(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${a6}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function f6(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new d6(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new d6(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new d3(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function p6(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&_r(`WebGLRenderer: `+e+` extension not supported.`),t}}}function m6(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?rc:tc)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function h6(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function g6(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}}}function _6(e,t,n){let r=new WeakMap,i=new Ci;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Ei(h,p,m,u);g.type=T,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new H(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function v6(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var y6={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function b6(e,t,n,r,i,a){let o=new Ti(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new J;u.setAttribute(`position`,new q([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new q([0,2,0,0,2,0],2));let d=new i_({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new gu(u,d),p=new S0(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Ti(t,n,{type:E,depthBuffer:!1,stencilBuffer:!1}),c=new Ti(t,n,{type:E,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new vp(t,n),a===!0&&(l.format=ee,l.type=k)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},di.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=y6[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var x6=new Si,S6=new vp(1,1),C6=new yp(1),w6=new Ei,T6=new ta,E6=new hp,eb=[],tb=[],nb=new Float32Array(16),rb=new Float32Array(9),ib=new Float32Array(4);function ab(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=eb[i];if(a===void 0&&(a=new Float32Array(i),eb[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ob(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function sb(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function cb(e,t){let n=tb[t];n===void 0&&(n=new Int32Array(t),tb[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function lb(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ub(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ob(n,t))return;e.uniform2fv(this.addr,t),sb(n,t)}}function db(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ob(n,t))return;e.uniform3fv(this.addr,t),sb(n,t)}}function fb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ob(n,t))return;e.uniform4fv(this.addr,t),sb(n,t)}}function pb(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ob(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),sb(n,t)}else{if(ob(n,r))return;ib.set(r),e.uniformMatrix2fv(this.addr,!1,ib),sb(n,r)}}function mb(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ob(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),sb(n,t)}else{if(ob(n,r))return;rb.set(r),e.uniformMatrix3fv(this.addr,!1,rb),sb(n,r)}}function hb(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ob(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),sb(n,t)}else{if(ob(n,r))return;nb.set(r),e.uniformMatrix4fv(this.addr,!1,nb),sb(n,r)}}function gb(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function _b(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ob(n,t))return;e.uniform2iv(this.addr,t),sb(n,t)}}function vb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ob(n,t))return;e.uniform3iv(this.addr,t),sb(n,t)}}function yb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ob(n,t))return;e.uniform4iv(this.addr,t),sb(n,t)}}function bb(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function xb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ob(n,t))return;e.uniform2uiv(this.addr,t),sb(n,t)}}function Sb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ob(n,t))return;e.uniform3uiv(this.addr,t),sb(n,t)}}function Cb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ob(n,t))return;e.uniform4uiv(this.addr,t),sb(n,t)}}function wb(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Tb(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?wb(S6):x6,n.setTexture2D(t||a,i)}function Eb(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||T6,i)}function e8(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?wb(C6):E6,n.setTextureCube(t||a,i)}function t8(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||w6,i)}function n8(e,t){e.uniform1fv(this.addr,t)}function r8(e,t){let n=ab(t,this.size,2);e.uniform2fv(this.addr,n)}function i8(e,t){let n=ab(t,this.size,3);e.uniform3fv(this.addr,n)}function a8(e,t){let n=ab(t,this.size,4);e.uniform4fv(this.addr,n)}function o8(e,t){let n=ab(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function s8(e,t){let n=ab(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function c8(e,t){let n=ab(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function l8(e,t){e.uniform1iv(this.addr,t)}function u8(e,t){e.uniform2iv(this.addr,t)}function d8(e,t){e.uniform3iv(this.addr,t)}function f8(e,t){e.uniform4iv(this.addr,t)}function p8(e,t){e.uniform1uiv(this.addr,t)}function m8(e,t){e.uniform2uiv(this.addr,t)}function h8(e,t){e.uniform3uiv(this.addr,t)}function g8(e,t){e.uniform4uiv(this.addr,t)}function _8(e,t,n){let r=this.cache,i=t.length,a=cb(n,i),o;ob(r,a)||(e.uniform1iv(this.addr,a),sb(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?wb(S6):x6;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function v8(e,t,n){let r=this.cache,i=t.length,a=cb(n,i);ob(r,a)||(e.uniform1iv(this.addr,a),sb(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||T6,a[e])}function y8(e,t,n){let r=this.cache,i=t.length,a=cb(n,i),o;ob(r,a)||(e.uniform1iv(this.addr,a),sb(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?wb(C6):E6;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function b8(e,t,n){let r=this.cache,i=t.length,a=cb(n,i);ob(r,a)||(e.uniform1iv(this.addr,a),sb(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||w6,a[e])}var x8=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return lb;case 35664:return ub;case 35665:return db;case 35666:return fb;case 35674:return pb;case 35675:return mb;case 35676:return hb;case 5124:case 35670:return gb;case 35667:case 35671:return _b;case 35668:case 35672:return vb;case 35669:case 35673:return yb;case 5125:return bb;case 36294:return xb;case 36295:return Sb;case 36296:return Cb;case 35678:case 36198:case 36298:case 36306:case 35682:return Tb;case 35679:case 36299:case 36307:return Eb;case 35680:case 36300:case 36308:case 36293:return e8;case 36289:case 36303:case 36311:case 36292:return t8}}(t.type)}},S8=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return n8;case 35664:return r8;case 35665:return i8;case 35666:return a8;case 35674:return o8;case 35675:return s8;case 35676:return c8;case 5124:case 35670:return l8;case 35667:case 35671:return u8;case 35668:case 35672:return d8;case 35669:case 35673:return f8;case 5125:return p8;case 36294:return m8;case 36295:return h8;case 36296:return g8;case 35678:case 36198:case 36298:case 36306:case 35682:return _8;case 35679:case 36299:case 36307:return v8;case 35680:case 36300:case 36308:case 36293:return y8;case 36289:case 36303:case 36311:case 36292:return b8}}(t.type)}},C8=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},w8=/(\w+)(\])?(\[|\.)?/g;function T8(e,t){e.seq.push(t),e.map[t.id]=t}function E8(e,t,n){let r=e.name,i=r.length;for(w8.lastIndex=0;;){let a=w8.exec(r),o=w8.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){T8(n,l===void 0?new x8(s,e,t):new S8(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new C8(s),T8(n,e)),n=e}}}var ex=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);E8(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function tx(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var nx=37297,rx=0,ix=new W;function ax(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var ox={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},sx=new U;function cx(e){return e!==``}function lx(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ux(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dx=/^[ \t]*#include +<([\w\d./]+)>/gm;function fx(e){return e.replace(dx,px)}function px(e,t){let n=Y[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return fx(n)}var mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hx(e){return e.replace(mx,gx)}function gx(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function _x(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var vx={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},yx={302:`ENVMAP_MODE_REFRACTION`},bx={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function xx(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return vx[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:yx[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:bx[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(cx).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(cx).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(cx).join(`
`)).length>0&&(g+=`
`)):(h=[_x(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(cx).join(`
`),g=[_x(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=ox[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,function(e,t){let n=function(e){di._getMatrix(ix,di.workingColorSpace,e);let t=`mat3( ${ix.elements.map(e=>e.toFixed(4))} )`;switch(di.getTransfer(e)){case an:return[t,`LinearTransferOETF`];case on:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(di.getLuminanceCoefficients(sx),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${sx.x.toFixed(4)}, ${sx.y.toFixed(4)}, ${sx.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(cx).join(`
`)),o=fx(o),o=lx(o,n),o=ux(o,n),s=fx(s),s=lx(s,n),s=ux(s,n),o=hx(o),s=hx(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=tx(i,i.VERTEX_SHADER,v),x=tx(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=ax(i,b,`vertex`),n=ax(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ex(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,nx)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=rx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Sx=0,Cx=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wx(e),t.set(e,n)),n}},wx=class{constructor(e){this.id=Sx++,this.code=e,this.usedTimes=0}};function Tx(e,t,n,r,i,a){let o=new pa,s=new Cx,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=x3[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,ee=!!i.matcap,I=!!x,te=I&&x.isPMREMTexture===!0,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,Se=fe&&!!i.diffuseRoughnessMap,Ce=he&&!!i.iridescenceMap,we=he&&!!i.iridescenceThicknessMap,Te=ge&&!!i.sheenColorMap,Ee=ge&&!!i.sheenRoughnessMap,et=!!i.specularMap,tt=!!i.specularColorMap,nt=!!i.specularIntensityMap,rt=_e&&!!i.transmissionMap,it=_e&&!!i.thicknessMap,at=!!i.gradientMap,ot=!!i.alphaMap,st=i.alphaTest>0,ct=!!i.alphaHash,L=!!i.extensions,lt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(lt=e.toneMapping);let ut=te?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,dt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:di.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:ee,envMap:I,envMapMode:I&&x.mapping,envMapPMREM:te,envMapMaxLod:te?ut.length-1:null,envMapSize:te?ut[0].width:null,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:ae,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:et,specularColorMap:tt,specularIntensityMap:nt,transmission:_e,transmissionMap:rt,thicknessMap:it,gradientMap:at,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ot,alphaTest:st,alphaHash:ct,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:ae&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:et&&p(i.specularMap.channel),specularColorMapUv:tt&&p(i.specularColorMap.channel),specularIntensityMapUv:nt&&p(i.specularIntensityMap.channel),transmissionMapUv:rt&&p(i.transmissionMap.channel),thicknessMapUv:it&&p(i.thicknessMap.channel),alphaMapUv:ot&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ae||ue),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||ot),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:lt,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&di.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&di.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:L&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(L&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=x3[t];n=e_.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new xx(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function Ex(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function e5(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function t5(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function n5(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||e5),r.length>1&&r.sort(t||t5),i.length>1&&i.sort(t||t5)}}}function r5(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new n5,e.set(t,[i])):n>=r.length?(i=new n5,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function i5(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new K};break;case`SpotLight`:n={position:new U,direction:new U,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}var a5=0;function o5(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function s5(e){let t=new i5,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,a=new G,o=new G;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(o5);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=a5++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function c5(e){let t=new s5(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function l5(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new c5(e),t.set(n,[a])):r>=i.length?(a=new c5(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var u5=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d5=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,f5=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],p5=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],m5=new G,h5=new U,g5=new U;function _5(e,t,n){let r=new vd,i=new H,a=new H,o=new Ci,s=new d_,c=new f_,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new r_({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:u5,fragmentShader:d5}),h=p.clone();h.defines.HORIZONTAL_PASS=1;let g=new J;g.setAttribute(`position`,new Cs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new gu(g,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let h=y!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,u=t.length;c<u;c++){let u=t[c],f=u.shadow;if(f===void 0){z(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let g=f.getFrameExtents();i.multiply(g),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/g.x),i.x=a.x*g.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/g.y),i.y=a.y*g.y,f.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=_,f.map===null||h===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new Ti(i.x,i.y,{format:ne,type:E,minFilter:m,magFilter:m,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new vp(i.x,i.y,T),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=F,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=l,f.map.depthTexture.magFilter=l}else u.isPointLight?(f.map=new d3(i.x),f.map.depthTexture=new yp(i.x,w)):(f.map=new Ti(i.x,i.y),f.map.depthTexture=new vp(i.x,i.y,w)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=F,this.type===1?(f.map.depthTexture.compareFunction=_?518:515,f.map.depthTexture.minFilter=m,f.map.depthTexture.magFilter=m):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=l,f.map.depthTexture.magFilter=l);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let v=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,s);let y=f.camera.layers.mask&0xfffffffe?f.camera.layers:s.layers;for(let t=0;t<v;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),h5.setFromMatrixPosition(u.matrixWorld),e.position.copy(h5),g5.copy(e.position),g5.add(f5[t]),e.up.copy(p5[t]),e.lookAt(g5),e.updateMatrixWorld(),n.makeTranslation(-h5.x,-h5.y,-h5.z),m5.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(m5,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(o)}r=f.getFrustum(t),S(n,s,i,u,y,this.type)}f.isPointLightShadow!==!0&&this.type===3&&b(f,s),f.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,u,f)};function b(n,r){let a=t.update(_);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new Ti(i.x,i.y,{format:ne,type:E}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,_,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,_,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function v5(e,t){let n=new function(){let t=!1,n=new Ci,r=null,i=new Ci(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ie(e.DEPTH_TEST):ae(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=vr[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ie(e.STENCIL_TEST):ae(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),I=new Ci().fromArray(F),te=new Ci().fromArray(ee);function ne(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let re={};re[e.TEXTURE_2D]=ne(e.TEXTURE_2D,e.TEXTURE_2D,1),re[e.TEXTURE_CUBE_MAP]=ne(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[e.TEXTURE_2D_ARRAY]=ne(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),re[e.TEXTURE_3D]=ne(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ie(e.DEPTH_TEST),r.setFunc(3),le(!1),ue(1),ie(e.CULL_FACE),ce(0);function ie(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ae(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let oe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};oe[103]=e.MIN,oe[104]=e.MAX;let se={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ce(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ae(e.BLEND),p=!1);else if(p===!1&&(ie(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(oe[n],oe[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(se[r],se[i],se[o],se[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function le(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ue(t){t===0?ae(e.CULL_FACE):(ie(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function de(t,n,i){t?(ie(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ae(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ie,disable:ae,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ce,setMaterial:function(t,a){t.side===2?ae(e.CULL_FACE):ie(e.CULL_FACE);let o=t.side===1;a&&(o=!o),le(o),t.blending===1&&t.transparent===!1?ce(0):ce(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ie(e.SAMPLE_ALPHA_TO_COVERAGE):ae(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:le,setCullFace:ue,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:de,setScissorTest:function(t){t?ie(e.SCISSOR_TEST):ae(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||re[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},scissor:function(t){I.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),I.copy(t))},viewport:function(t){te.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),te.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,I.set(0,0,e.canvas.width,e.canvas.height),te.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function y5(e,t,n,r,i,a,d){let p=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,g=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new H,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):lr(`canvas`)}function D(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?an:di.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function P(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function F(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function I(e){ne(e.target)}function te(e){re(e.target)}function ne(e){e.removeEventListener(`dispose`,I),F(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ie(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function re(t){t.removeEventListener(`dispose`,te),F(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ne(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function ie(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],d.memory.textures--}let ae=0;function oe(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function se(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=fe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=di.getPrimaries(di.workingColorSpace),r=o.colorSpace===``?null:di.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Se(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=N(o,h),C;if(de(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=M(o.format===ee,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=Ce(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ce={[o]:e.REPEAT,[s]:e.CLAMP_TO_EDGE,[c]:e.MIRRORED_REPEAT},le={[l]:e.NEAREST,[u]:e.NEAREST_MIPMAP_NEAREST,[f]:e.NEAREST_MIPMAP_LINEAR,[m]:e.LINEAR,[h]:e.LINEAR_MIPMAP_NEAREST,[_]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&_r(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=l,s=s!==1003&&s!==1006&&a.mipmaps.length>0?u:l),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,I),P(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ie(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=fe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=di.getPrimaries(di.workingColorSpace),r=o.colorSpace===``?null:di.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=D(o.image,!1,i.maxTextureSize);r=Se(o,r);let f=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=j(o.internalFormat,f,p,o.normalized,o.colorSpace,o.isVideoTexture);de(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,v=d.__version===void 0||l===!0,y=u.dataReady,x=N(o,r);if(o.isDepthTexture)m=M(o.format===ee,o.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(o.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);o.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),y&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,i=g.length;t<i;t++)if(h=g[t],o.format!==1023){if(f!==null){if(_){if(y){if(o.layerUpdates.size>0){let r=o3(h.width,h.height,o.format,o.type);for(let i of o.layerUpdates){let a=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,f,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],o.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),y){if(o.layerUpdates.size>0){let t=o3(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,f,p,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(o.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(o.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),b.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(v||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=Ce(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);o.generateMipmaps=!1}else if(_){if(v){let t=Ce(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function he(t,i,o,s,c,l){let u=a.convert(o.format,o.colorSpace),d=a.convert(o.type),f=j(o.internalFormat,u,d,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>l),r=Math.max(1,i.height>>l);c===e.TEXTURE_3D||c===e.TEXTURE_2D_ARRAY?n.texImage3D(c,l,f,t,r,i.depth,0,u,d,null):n.texImage2D(c,l,f,t,r,0,u,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),xe(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,c,h.__webglTexture,0,be(i)):(c===e.TEXTURE_2D||c>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,c,h.__webglTexture,l),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xe(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],s=a.convert(o.format,o.colorSpace),c=a.convert(o.type),l=j(o.internalFormat,s,c,o.normalized,o.colorSpace);xe(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),l,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),l,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,l,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?se(i.depthTexture,0):oe(i.depthTexture,0);let l=s.__webglTexture,u=be(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)xe(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)xe(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ye=[];function be(e){return Math.min(i.maxSamples,e.samples)}function xe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(di.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=ae;return e>=i.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ae+=1,e},this.resetTextureUnits=function(){ae=0},this.getTextureUnits=function(){return ae},this.setTextureUnits=function(e){ae=e},this.setTexture2D=oe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=se,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ve(t)},this.setupRenderTarget=function(t){let i=t.texture,o=r.get(t),s=r.get(i);t.addEventListener(`dispose`,te),P(t);let c=t.textures,l=t.isWebGLCubeRenderTarget===!0,u=c.length>1;if(u||(s.__webglTexture===void 0&&(s.__webglTexture=e.createTexture()),s.__version=i.version,d.memory.textures++),l){o.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){o.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)o.__webglFramebuffer[t][n]=e.createFramebuffer()}else o.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){o.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)o.__webglFramebuffer[t]=e.createFramebuffer()}else o.__webglFramebuffer=e.createFramebuffer();if(u)for(let t=0,n=c.length;t<n;t++){let n=r.get(c[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&xe(t)===!1){o.__webglMultisampledFramebuffer=e.createFramebuffer(),o.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,o.__webglMultisampledFramebuffer);for(let n=0;n<c.length;n++){let r=c[n];o.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,o.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),s=a.convert(r.type),l=j(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=be(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,l,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,o.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(o.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(o.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(l){n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture),de(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(o.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(o.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(u){for(let i=0,a=c.length;i<a;i++){let a=c[i],s=r.get(a),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,s.__webglTexture),de(l,a),he(o.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,l,0),O(a)&&k(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,s.__webglTexture),de(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(o.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(o.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ve(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(xe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),g===!0&&(ye.length=0,ye.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ye.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&g){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=xe,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?re(t):ne(t))}C.clear(),b.clear()}}function b5(e,t){return{convert:function(n,r=``){let i,a=di.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var x5=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S5=`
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

}`,C5=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new bp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new r_({vertexShader:x5,fragmentShader:S5,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gu(new dg(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},w5=class extends yr{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new C5,g={},_=t.getContextAttributes(),v=null,b=null,x=[],S=[],C=new H,T=null,E=null,D=new _0;D.viewport=new Ci;let O=new _0;O.viewport=new Ci;let A=[D,O],j=new Tv,M=null,N=null;function I(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function te(){r.removeEventListener(`select`,I),r.removeEventListener(`selectstart`,I),r.removeEventListener(`selectend`,I),r.removeEventListener(`squeeze`,I),r.removeEventListener(`squeezestart`,I),r.removeEventListener(`squeezeend`,I),r.removeEventListener(`end`,te),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}M=null,N=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,b=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(C.width,C.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new so,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new so,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new so,x[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,I),r.addEventListener(`selectstart`,I),r.addEventListener(`selectend`,I),r.addEventListener(`squeeze`,I),r.addEventListener(`squeezestart`,I),r.addEventListener(`squeezeend`,I),r.addEventListener(`end`,te),r.addEventListener(`inputsourceschange`,ne),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(C),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ee:F,a=_.stencil?k:w);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Ti(d.textureWidth,d.textureHeight,{format:P,type:y,depthTexture:new vp(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Ti(f.framebufferWidth,f.framebufferHeight,{format:P,type:y,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ae.setContext(r),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),j.near=O.near=D.near=t,j.far=O.far=D.far=n,(M!==j.near||N!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),M=j.near,N=j.far),j.layers.mask=e.layers.mask|6,D.layers.mask=j.layers.mask&-5,O.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;re(j,i);for(let e=0;e<a.length;e++)re(a[e],i);j.projectionMatrix.copy(D.projectionMatrix),j.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Cr*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,j,i)},this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(j)},this.getCameraTexture=function(e){return g[e]};let ie=null,ae=new l3;ae.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=A[n];o===void 0&&(o=new _0,o.layers.enable(n),o.viewport=new Ci,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new bp,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ie&&ie(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ie=e},this.dispose=function(){}}},T5=new G,E5=new W;E5.set(-1,0,0,0,1,0,0,0,1);function e7(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(T5.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(E5),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Eg(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function t7(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var n7=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),r7=null,i7=class{constructor(e={}){let{canvas:t=ur(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u=`default`,failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=y}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);h=n.getContextAttributes().alpha}else h=a;let g=p,v=new Set([ae,re,te]),b=new Set([y,w,S,k,D,O]),x=new Uint32Array(4),C=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,j=null,M=[],N=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,ee=!1,I=null,ie=null,oe=null,se=null;this._outputColorSpace=nn;let ce=0,le=0,ue=null,de=-1,fe=null,pe=new Ci,me=new Ci,he=null,ge=new K(0),_e=0,ve=t.width,ye=t.height,be=1,xe=null,Se=null,Ce=new Ci(0,0,ve,ye),we=new Ci(0,0,ve,ye),Te=!1,Ee=new vd,et=new bd,tt=!1,nt=!1,rt=new G,it=new U,at=new Ci,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function ct(){return ue===null?be:1}let L=n;function lt(e,n){return t.getContext(e,n)}let ut,dt,R,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,rn,an,on;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ln,!1),t.addEventListener(`webglcontextrestored`,un,!1),t.addEventListener(`webglcontextcreationerror`,dn,!1),L===null){let t=`webgl2`;if((L=lt(t,e))===null)throw lt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}sn()}catch(e){throw t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),B(`WebGLRenderer: `+e.message),e}function sn(){ut=new p6(L),ut.init(),rn=new b5(L,ut),dt=new t6(L,ut,e,rn),R=new v5(L,ut),dt.reversedDepthBuffer&&f&&R.buffers.depth.setReversed(!0),ie=L.createFramebuffer(),oe=L.createFramebuffer(),se=L.createFramebuffer(),ft=new g6(L),pt=new Ex,mt=new y5(L,ut,R,pt,dt,rn,ft),ht=new f6(F),gt=new u3(L),an=new E3(L,gt),_t=new m6(L,gt,ft,an),vt=new v6(L,_t,gt,an,ft),Et=new _6(L,dt,mt),Ct=new n6(pt),yt=new Tx(F,ht,ut,dt,an,Ct),bt=new e7(F,pt),xt=new r5,St=new l5(ut),Tt=new T3(F,ht,R,vt,h,c),wt=new _5(F,vt,dt),on=new t7(L,ft,dt,R),en=new e6(L,ut,ft),tn=new h6(L,ut,ft),ft.programs=yt.programs,F.capabilities=dt,F.extensions=ut,F.properties=pt,F.renderLists=xt,F.shadowMap=wt,F.state=R,F.info=ft}g!==1009&&(P=new b6(g,t.width,t.height,o,r,i));let cn=new w5(F,L);function ln(e){e.preventDefault(),hr(`WebGLRenderer: Context Lost.`),ee=!0}function un(){hr(`WebGLRenderer: Context Restored.`),ee=!1;let e=ft.autoReset,t=wt.enabled,n=wt.autoUpdate,r=wt.needsUpdate,i=wt.type;sn(),ft.autoReset=e,wt.enabled=t,wt.autoUpdate=n,wt.needsUpdate=r,wt.type=i}function dn(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function fn(e){let t=e.target;t.removeEventListener(`dispose`,fn),function(e){(function(e){let t=pt.get(e).programs;t!==void 0&&(t.forEach(function(e){yt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&yt.releaseShaderCache(e)})(e),pt.remove(e)}(t)}function pn(e,t,n,r){I!==null&&e.isNodeMaterial&&I.setObject(r,e),tt===!0&&Ct.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tn(e,t,r),e.side=0,e.needsUpdate=!0,Tn(e,t,r),e.side=2):Tn(e,t,r)}this.xr=cn,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(e){e!==void 0&&e!==be&&(be=e,this.setSize(ve,ye,!1))},this.getSize=function(e){return e.set(ve,ye)},this.setSize=function(e,n,r=!0){cn.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,ye=n,t.width=Math.floor(e*be),t.height=Math.floor(n*be),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*be,ye*be).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,ye=n,be=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(g===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}P.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),R.viewport(pe.copy(Ce).multiplyScalar(ct()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),R.scissor(me.copy(we).multiplyScalar(ct()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){R.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ue!==null){let t=ue.texture.format;e=v.has(t)}if(e){let e=ue.texture.type,t=b.has(e),n=Tt.getClearColor(),r=Tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(x[0]=i,x[1]=a,x[2]=o,x[3]=r,L.clearBufferuiv(L.COLOR,0,x)):(C[0]=i,C[1]=a,C[2]=o,C[3]=r,L.clearBufferiv(L.COLOR,0,C))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),I=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),P!==null&&P.dispose(),Tt.dispose(),xt.dispose(),St.dispose(),mt.dispose(),pt.dispose(),ht.dispose(),vt.dispose(),_t.dispose(),an.dispose(),on.dispose(),yt.dispose(),cn.dispose(),cn.removeEventListener(`sessionstart`,hn),cn.removeEventListener(`sessionend`,gn),_n.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ot);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=ot),mt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=ue===null?F.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:di.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=ht.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,h=!!n.morphAttributes.normal,g=!!n.morphAttributes.color,_=0;r.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(_=F.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=pt.get(r),x=j.state.lights;if(tt===!0&&(nt===!0||e!==fe)){let t=e===fe&&r.id===de;Ct.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==Ct.numPlanes||b.numIntersection!==Ct.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===h&&b.morphColors===g&&b.morphTargetsCount===y&&b.numLightProbeGrids===Cn(j.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=pt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):Tn(r,t,i),I&&r.isNodeMaterial&&I.onUpdateProgram(r,w,b));let D=!1,O=!1,k=!1,A=w.getUniforms(),M=b.uniforms;if(R.useProgram(w.program)&&(k=O=D=!0),r.id!==de&&(de=r.id,O=!0),D||fe!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(L,`projectionMatrix`,e.projectionMatrix),A.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(L,it.setFromMatrixPosition(e.matrixWorld)),dt.logarithmicDepthBuffer&&A.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,k=O=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&A.setValue(L,`sunShadowMap`,x.state.sunShadowMap,mt),x.state.directionalShadowMap.length>0&&A.setValue(L,`directionalShadowMap`,x.state.directionalShadowMap,mt),x.state.spotShadowMap.length>0&&A.setValue(L,`spotShadowMap`,x.state.spotShadowMap,mt),x.state.pointShadowMap.length>0&&A.setValue(L,`pointShadowMap`,x.state.pointShadowMap,mt)),i.isSkinnedMesh){A.setOptional(L,i,`bindMatrix`),A.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(L,`boneTexture`,e.boneTexture,mt))}i.isBatchedMesh&&(A.setOptional(L,i,`batchingTexture`),A.setValue(L,`batchingTexture`,i._matricesTexture,mt),A.setOptional(L,i,`batchingIdTexture`),A.setValue(L,`batchingIdTexture`,i._indirectTexture,mt),A.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(L,`batchingColorTexture`,i._colorsTexture,mt));let N=n.morphAttributes;if((N.position!==void 0||N.normal!==void 0||N.color!==void 0)&&Et.update(i,n,w),(O||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,A.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(M.envMapIntensity.value=t.environmentIntensity),M.dfgLUT!==void 0&&(M.dfgLUT.value=(r7===null&&(r7=new nd(n7,16,16,ne,E),r7.name=`DFG_LUT`,r7.minFilter=m,r7.magFilter=m,r7.wrapS=s,r7.wrapT=s,r7.generateMipmaps=!1,r7.needsUpdate=!0),r7)),O){if(A.setValue(L,`toneMappingExposure`,F.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(M,k),a&&r.fog===!0&&bt.refreshFogUniforms(M,a),bt.refreshMaterialUniforms(M,r,be,ye,j.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=T,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;M.probesSH.value=e.textures,M.probesMin.value=e.min,M.probesMax.value=e.max,M.probesResolution.value=e.resolution,M.probesIntensity.value=e.intensity}ex.upload(L,En(b),M,mt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ex.upload(L,En(b),M,mt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(L,`center`,i.center),A.setValue(L,`modelViewMatrix`,i.modelViewMatrix),A.setValue(L,`normalMatrix`,i.normalMatrix),A.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];on.update(n,w),on.bind(n,w)}}return w}(e,t,n,r,i);R.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=_t.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,h=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),h=Math.min(h,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),h=Math.min(h,f.count)):(p=Math.max(p,0),h=Math.min(h,l.count));let g=h-p;if(g<0||g===1/0)return;an.setup(i,r,c,n,l);let _,v=en;if(l!==null&&(_=gt.get(l),(v=tn).setIndex(_)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*ct()),v.setMode(L.LINES)):v.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*ct()),i.isLineSegments?v.setMode(L.LINES):i.isLineLoop?v.setMode(L.LINE_LOOP):v.setMode(L.LINE_STRIP)}else i.isPoints?v.setMode(L.POINTS):i.isSprite&&v.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(ut.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?gt.get(l).bytesPerElement:1,o=pt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,g,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,g,t)}else v.render(p,g)},this.compile=function(e,t,n=null){n===null&&(n=e),I!==null&&I.renderStart(e,t,n),j=St.get(n),j.init(t),N.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),I!==null&&I.updateLights(j.state.lightsArray),nt=this.localClippingEnabled,(tt=Ct.init(this.clippingPlanes,nt))===!0&&Ct.setGlobalState(this.clippingPlanes,t),I!==null&&wt.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pn(o,n,t,e),r.add(o)}else pn(i,n,t,e),r.add(i)}}),j=N.pop(),I!==null&&I.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=pt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ut.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mn=null;function hn(){_n.stop()}function gn(){_n.start()}let _n=new l3;function vn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&at.setFromMatrixPosition(e.matrixWorld).applyMatrix4(rt);let i=vt.update(e),a=e.material;a.visible&&A.push(e,i,a,n,at.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=vt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),at.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),at.copy(e.boundingSphere.center)),at.applyMatrix4(e.matrixWorld).applyMatrix4(rt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&A.push(e,i,c,n,at.z,s,t)}}else a.visible&&A.push(e,i,a,n,at.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vn(i[e],t,n,r)}function yn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),tt===!0&&Ct.setGlobalState(F.clippingPlanes,n),r&&R.viewport(pe.copy(r)),i.length>0&&xn(i,t,n),a.length>0&&xn(a,t,n),o.length>0&&xn(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function bn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=ut.has(`EXT_color_buffer_half_float`)||ut.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new Ti(1,1,{generateMipmaps:!0,type:e?E:y,minFilter:_,samples:Math.max(4,dt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:di.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||pe;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),c=F.getActiveCubeFace(),l=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(ge),(_e=F.getClearAlpha())<1&&F.setClearColor(0xffffff,.5),F.clear(),st&&Tt.render(n);let u=F.toneMapping;F.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),tt===!0&&Ct.setGlobalState(F.clippingPlanes,r),xn(e,n,r),mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a),ut.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Sn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a))}F.setRenderTarget(s,c,l),F.setClearColor(ge,_e),d!==void 0&&(r.viewport=d),F.toneMapping=u}function xn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Sn(o,t,n,s,l,c)}}function Sn(e,t,n,r,i,a){I!==null&&i.isNodeMaterial&&I.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function Cn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tn(e,t,n){t.isScene!==!0&&(t=ot);let r=pt.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=yt.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=yt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ht.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,fn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return er(e,s),d}else s.uniforms=yt.getUniforms(e),I!==null&&e.isNodeMaterial&&I.build(e,n,s),e.onBeforeCompile(s,F),d=yt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ct.uniform),er(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Cn(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function En(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ex.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function er(e,t){let n=pt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function tr(e){let t=pt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=dt.textureFormatReadable(e.format),t.__typeReadable=dt.textureTypeReadable(e.type)),t}_n.setAnimationLoop(function(e){mn&&mn(e)}),typeof self<`u`&&_n.setContext(self),this.setAnimationLoop=function(e){mn=e,cn.setAnimationLoop(e),e===null?_n.stop():_n.start()},cn.addEventListener(`sessionstart`,hn),cn.addEventListener(`sessionend`,gn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ee===!0)return;I!==null&&I.renderStart(e,t);let n=cn.enabled===!0&&cn.isPresenting===!0,r=P!==null&&(ue===null||n)&&P.begin(F,ue);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),cn.enabled===!0&&cn.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(cn.cameraAutoUpdate===!0&&cn.updateCamera(t),t=cn.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,ue),j=St.get(e,N.length),j.init(t),j.state.textureUnits=mt.getTextureUnits(),N.push(j),rt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?et.setFromArrayCamera(t):Ee.setFromProjectionMatrix(rt,wn,t.reversedDepth),nt=this.localClippingEnabled,tt=Ct.init(this.clippingPlanes,nt),A=xt.get(e,M.length),A.init(),M.push(A),this.info.render.frame++,cn.enabled===!0&&cn.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&vn(e,t,-1/0,F.sortObjects)}vn(e,t,0,F.sortObjects),A.finish(),I!==null&&I.updateLights(j.state.lightsArray),F.sortObjects===!0&&A.sort(xe,Se),(st=cn.enabled===!1||cn.isPresenting===!1||cn.hasDepthSensing()===!1)&&Tt.addToRenderList(A,e),this.info.autoReset===!0&&this.info.reset(),tt===!0&&Ct.beginShadows();let i=j.state.shadowsArray;if(wt.render(i,e,t),tt===!0&&Ct.endShadows(),(r&&P.hasRenderPass())===!1){let n=A.opaque,r=A.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)bn(n,r,e,i[t]);st&&Tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yn(A,e,n,n.viewport)}}else r.length>0&&bn(n,r,e,t),st&&Tt.render(e),yn(A,e,t)}ue!==null&&le===0&&(mt.updateMultisampleRenderTarget(ue),mt.updateRenderTargetMipmap(ue)),r&&P.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),an.resetDefaultState(),de=-1,fe=null,N.pop(),N.length>0?(j=N[N.length-1],mt.setTextureUnits(j.state.textureUnits),tt===!0&&Ct.setGlobalState(F.clippingPlanes,j.state.camera)):j=null,M.pop(),A=M.length>0?M[M.length-1]:null,I!==null&&I.renderEnd()},this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(e,t,n){let r=pt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),pt.get(e.texture).__webglTexture=t,pt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=pt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ue=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=pt.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,R.viewport(pe),R.scissor(me),R.setScissorTest(he),de=-1;return}if(o.__webglFramebuffer===void 0)mt.setupRenderTarget(e);else if(o.__hasExternalTextures)mt.rebindTextures(e,pt.get(e.texture).__webglTexture,pt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&pt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);mt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=pt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&mt.useMultisampledRTT(e)===!1?pt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else pe.copy(Ce).multiplyScalar(be).round(),me.copy(we).multiplyScalar(be).round(),he=Te;if(n!==0&&(r=ie),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(pe),R.scissor(me),R.setScissorTest(he),i){let r=pt.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=pt.get(e.textures[r]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=pt.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}de=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=pt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=tr(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,rn.convert(c),rn.convert(l),a)}finally{R.bindFramebuffer(L.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=pt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let f=tr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,rn.convert(u),rn.convert(d),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),R.bindFramebuffer(L.READ_FRAMEBUFFER,o);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(p),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;mt.setTexture2D(e,0),R.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=rn.convert(t.format),_=rn.convert(t.type),v;t.isData3DTexture?(mt.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(mt.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(mt.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=pt.get(e),r=pt.get(t),h=pt.get(n.__renderTarget),g=pt.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,pt.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,pt.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||pt.has(e)){let n=pt.get(e),r=pt.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,oe),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){pt.get(e).__webglFramebuffer===void 0&&mt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?mt.setTextureCube(e,0):e.isData3DTexture?mt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?mt.setTexture2DArray(e,0):mt.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){ce=0,le=0,ue=null,R.reset(),an.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=di._getDrawingBufferColorSpace(e),t.unpackColorSpace=di._getUnpackColorSpace()}},a7=[400,1500],o7=class extends Error{};async function s7(e,t=e=>new Promise(t=>setTimeout(t,e))){for(let n=0;;n++)try{return await e()}catch(e){if(n===a7.length||e instanceof o7)throw e;await t(a7[n])}}var c7=(e,t)=>s7(async()=>{let t=await fetch(e);if(t.ok)return t;let n=`${e}: ${t.status}`;throw t.status===404?new o7(n):Error(n)},t);function l7(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new J;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=u7(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=u7(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function u7(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?T:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Cs(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var d7=new Float64Array(1),f7=new Int32Array(d7.buffer);function p7(e,t=1e-4){t=Math.max(t,2**-52);let n=e.getIndex(),r=Object.values(e.attributes),i=0;for(let e of r)i+=e.itemSize;let a=r.length>0?r[0].count:0,o=n?n.count:a,s=t*.5,c=10**Math.log10(1/t),l=s*c,u=new Float64Array(a*i),d=0;for(let e of r){let t=e.itemSize;for(let n=0;n<a;n++)for(let r=0;r<t;r++){let t=Math.trunc(e.getComponent(n,r)*c+l)+0;u[n*i+d+r]=t===t?t:.5}d+=t}let f=1;for(;f<a*2;)f<<=1;let p=f-1,m=new Uint32Array(f).fill(0xffffffff),h=new Uint32Array(a).fill(0xffffffff),g=new Uint32Array(a),_=new Uint32Array(o),v=0;for(let e=0;e<o;e++){let t=n?n.getX(e):e,r=h[t];if(r===0xffffffff){let e=t*i,n=-0x7ee3623b;for(let t=0;t<i;t++)d7[0]=u[e+t],n^=f7[0]^f7[1],n=Math.imul(n,0x9e3779b1),n^=n>>>16;n=Math.imul(n,0x85ebca6b),n^=n>>>13,n=Math.imul(n,0xc2b2ae35),n^=n>>>16;let a=n&p;for(;;){let n=m[a];if(n===0xffffffff){g[v]=t,r=v++,m[a]=t;break}let o=n*i,s=!0;for(let t=0;t<i;t++)if(u[o+t]!==u[e+t]){s=!1;break}if(s){r=h[n];break}a=a+1&p}h[t]=r}_[e]=r}let y=g.subarray(0,v),b=new Map,x=e.clone();for(let t in e.attributes)x.setAttribute(t,h7(e.attributes[t],y,b));for(let t in e.morphAttributes)x.morphAttributes[t]=e.morphAttributes[t].map(e=>h7(e,y,b));return x.setIndex(v>65535?new rc(_.buffer,1):new tc(_,1)),x}function m7(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function h7(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];(o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute)).setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}function g7(e){let t=new gp(e);return t.onUpdate=()=>{e.width=e.height=0,t.onUpdate=null},t}var _7={renderer:null};async function v7(e,t=0){for(let n of new Set(e.flatMap(e=>[e.map,e.normalMap,e.roughnessMap,e.metalnessMap,e.aoMap]))){let e=n?.image;n&&e&&(t&&e.width>t&&(n.image=await createImageBitmap(e,{resizeWidth:t,resizeHeight:Math.round(e.height*t/e.width),resizeQuality:`high`,premultiplyAlpha:`none`,colorSpaceConversion:`none`}),`close`in e&&e.close()),n.onUpdate=()=>{n.image.close?.(),n.onUpdate=null},_7.renderer?.initTexture(n))}}function y7(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}function b7(...e){let t=0x811c9dc5;for(let n of e.join(`|`))t=Math.imul(t^n.charCodeAt(0),16777619);return t>>>0}var x7=(e,t)=>t[Math.floor(e()*t.length)],S7=(e,t,n)=>t+e()*(n-t),C7=241800,w7=486200,T7=(e,t)=>[e-C7,w7-t],E7=(e,t)=>[e+C7,w7-t],e9=(e,t)=>[Math.floor(e/256),Math.floor(t/256)],t9=52.1551744,n9=5.38720621,r9=[[0,1,3235.65389],[2,0,-32.58297],[0,2,-.2475],[2,1,-.84978],[0,3,-.0655],[2,2,-.01709],[1,0,-.00738],[4,0,.0053],[2,3,-39e-5],[4,1,33e-5],[1,1,-12e-5]],i9=[[1,0,5260.52916],[1,1,105.94684],[1,2,2.45656],[3,0,-.81885],[1,3,.05594],[3,1,-.05607],[0,1,.01199],[3,2,-.00256],[1,4,.00128],[0,2,22e-5],[2,0,-22e-5],[5,0,26e-5]],a9=(e,t,n)=>e.reduce((e,[r,i,a])=>e+a*t**r*n**i,0);function o9(e,t){let n=(e-155e3)*1e-5,r=(t-463e3)*1e-5;return[t9+a9(r9,n,r)/3600,n9+a9(i9,n,r)/3600]}var s9=e=>(-e*180/Math.PI%360+360)%360,c9=-32768,l9=512;function u9(e,t,n){let r=(t,n)=>e[Math.min(l9-1,Math.max(0,n))*l9+Math.min(l9-1,Math.max(0,t))],i=r(Math.floor(t*2),Math.floor(n*2));if(i===-32768)return null;let a=t*2-.5,o=n*2-.5,s=Math.floor(a),c=Math.floor(o),l=a-s,u=o-c,[d,f,p,m]=[r(s,c),r(s+1,c),r(s,c+1),r(s+1,c+1)].map(e=>Math.abs(e-i)<40?e:i);return((d*(1-l)+f*l)*(1-u)+(p*(1-l)+m*l)*u)/100}[[-140.5,533.45,9.06,11.02,10.99],[-139.79,538.91,8.97,11.04,11.01],[-139.02,544.86,8.89,11.04,11.02],[-138.25,550.81,8.7,11.06,11.06],[-137.48,556.76,8.55,11.08,11.09],[-136.7,562.71,8.41,11.1,11.1],[-135.93,568.66,8.26,11.11,11.11],[-135.16,574.61,8.11,11.13,11.13],[-134.39,580.56,7.97,11.13,11.13],[-133.62,586.51,7.83,11.13,11.13],[-132.84,592.46,7.68,11.13,11.14],[-132.06,598.41,7.53,11.13,11.14],[-131.28,604.36,7.39,11.13,11.14],[-130.5,610.31,7.23,11.14,11.16],[-129.72,616.26,7.07,11.14,11.19],[-128.94,622.21,6.92,11.14,11.16],[-128.16,628.16,6.77,11.14,11.07],[-127.39,634.1,6.61,11.14,10.96],[-126.61,640.05,6.47,11.13,10.84],[-125.84,646,6.35,11.12,11.08],[-125.07,651.95,6.25,11.13,11.2],[-124.3,657.9,6.18,11.16,11.34],[-123.53,663.85,6.13,11.29,11.5],[-122.75,669.81,6.1,11.6,11.62],[-121.98,675.76,6.08,11.85,11.39],[-121.21,681.71,6.05,12.12,11.43],[-120.44,687.66,6.02,12.32,11.63],[-119.66,693.61,6,12.42,11.79],[-118.89,699.56,5.97,12.35,12.01],[-118.12,705.51,5.94,12.3,12.2],[-117.35,711.46,5.92,12.09,12.15],[-116.57,717.41,5.89,11.88,11.91],[-115.8,723.36,5.86,11.65,11.69],[-115.02,729.3,5.84,11.39,11.46],[-114.25,735.25,5.83,11.12,11.24],[-113.47,741.2,5.82,10.95,11.13],[-112.69,747.15,5.82,10.84,11.11],[-111.92,753.1,5.82,10.73,11.11],[-111.14,759.05,5.83,10.67,11.09],[-110.37,765,5.83,10.66,11.09],[-109.59,770.95,5.84,10.65,11.09],[-108.82,776.9,5.85,10.63,11.09],[-108.04,782.85,5.85,10.63,11.09],[-107.26,788.8,5.86,10.62,11.09],[-106.49,794.75,5.87,10.61,11.1],[-105.71,800.7,5.87,10.61,11.11],[-104.94,806.65,5.88,10.62,11.12],[-104.16,812.6,5.89,10.63,11.12],[-103.39,818.55,5.89,10.64,11.11],[-102.61,824.5,5.9,10.67,11.1],[-101.83,830.45,5.9,10.69,11.1],[-101.06,836.4,5.91,10.73,11.09],[-100.28,842.35,5.91,10.75,11.08],[-99.51,848.3,5.92,10.76,11.08],[-98.73,854.25,5.93,10.77,11.09],[-97.96,860.2,5.93,10.78,11.1],[-97.18,866.15,5.94,10.77,11.1],[-96.4,872.1,5.94,10.78,11.1],[-95.63,878.05,5.95,10.78,11.1],[-94.85,884,5.95,10.78,11.1],[-94.08,889.95,5.96,10.79,11.09],[-93.31,895.9,5.97,10.79,11.09],[-92.53,901.85,5.98,10.8,11.09],[-91.76,907.8,5.99,10.8,11.09],[-90.99,913.75,5.99,10.8,10.92],[-90.21,919.7,6,10.81,10.89],[-89.44,925.65,6,10.81,10.9],[-88.67,931.6,6.01,10.8,10.91],[-87.89,937.55,6.01,10.81,10.92],[-87.12,943.5,6.02,10.82,11.11],[-86.35,949.45,6.03,10.81,11.14],[-85.57,955.4,6.04,10.81,11.14],[-84.8,961.34,6.04,10.8,11.14],[-84.03,967.29,6.04,10.81,11.14],[-83.25,973.24,6.05,10.81,11.13],[-82.48,979.19,6.06,10.81,11.13],[-81.7,985.14,6.06,10.81,11.12],[-80.93,991.09,6.07,10.81,11.12],[-80.16,997.04,6.07,10.81,11.1],[-79.38,1002.99,6.08,10.82,11.1],[-78.61,1008.94,6.09,10.82,11.1],[-77.84,1014.9,6.09,10.81,11.1],[-77.07,1020.85,6.1,10.83,11.1],[-76.31,1026.8,6.11,10.85,11.1],[-75.54,1032.75,6.12,10.85,11.1],[-74.76,1038.69,6.12,10.86,11.1],[-73.96,1044.63,6.13,10.86,11.11],[-73.16,1050.58,6.14,10.87,11.12],[-72.36,1056.53,6.14,10.87,11.13],[-71.56,1062.46,6.15,10.87,11.13],[-70.72,1068.4,6.16,10.88,11.15],[-69.85,1074.32,6.17,10.9,11.17],[-68.95,1080.25,6.18,10.93,11.18],[-68,1086.15,6.19,10.98,11.18],[-67.01,1092.06,6.2,11.01,11.17],[-66.01,1097.94,6.21,11.02,11.15],[-64.91,1103.84,6.21,11.01,11.23],[-63.76,1109.7,6.22,10.96,11.5],[-62.54,1115.54,6.23,10.87,11.81],[-61.28,1121.41,6.24,10.77,12.2],[-59.99,1127.21,6.25,10.56,12.57],[-58.54,1133.02,6.26,10.33,12.83],[-57.03,1138.77,6.27,10.24,12.91],[-55.44,1144.56,6.28,10.04,12.95],[-53.86,1150.35,6.29,9.97,12.89],[-52.11,1156.01,6.3,10.19,12.87],[-50.28,1161.72,6.31,10.25,12.87],[-48.45,1167.44,6.32,10.16,12.65],[-46.63,1173.15,6.33,10.29,12.37],[-44.76,1178.78,6.34,10.37,12.08],[-42.72,1184.38,6.35,10.3,11.78],[-40.59,1189.99,6.37,10.48,11.42],[-38.43,1195.56,6.39,10.73,11.29],[-36.23,1201.07,6.44,10.88,11.21],[-33.89,1206.6,6.5,10.97,11.11],[-31.53,1212.12,6.58,11.02,11.05],[-29.1,1217.55,6.68,11.08,11.01],[-26.58,1222.96,6.79,11.09,10.98],[-24,1228.37,6.92,11.09,10.98],[-21.36,1233.73,7.05,11.11,10.99],[-18.69,1239.06,7.19,11.14,10.98],[-15.89,1244.36,7.33,11.12,10.98],[-13.08,1249.61,7.46,11.11,10.97],[-10.18,1254.87,7.6,11.1,10.92],[-7.23,1260.03,7.74,11.09,10.92],[-4.19,1265.2,7.88,11.08,10.93],[-1.14,1270.31,8.02,11.08,10.95],[2.02,1275.42,8.16,11.07,10.97],[5.2,1280.44,8.3,11.06,10.97],[8.5,1285.45,8.44,11.06,10.96],[11.82,1290.38,8.58,11.07,10.95],[15.21,1295.33,8.72,11.08,10.96],[18.66,1300.24,8.86,11.09,10.97],[22.15,1305.04,9,11.11,10.99],[25.72,1309.82,9.14,11.11,11.01],[29.37,1314.59,9.28,11.11,11.02],[33.02,1319.3,9.42,11.1,11.03],[36.79,1323.96,9.56,11.09,11.03],[40.55,1328.58,9.7,11.07,11.04],[44.4,1333.18,9.84,10.98,11.03],[48.31,1337.67,9.98,10.89,11.02],[52.28,1342.17,10.12,10.81,11.01],[56.3,1346.57,10.26,10.77,11.01],[60.35,1350.93,10.4,10.75,11.03],[64.49,1355.27,10.47,10.78,11.04],[68.66,1359.58,10.53,10.84,11.06]].filter(e=>e.length===5);var d9={street:0,window:1,christmas:2,shop:3,late:4},f9={brick:0,oldBrick:1,plaster:2,concrete:3,metal:4,wood:5,stone:6,darkBrick:7},p9={bitumen:0,pantile:1,concreteTile:2,slate:3,metal:4,gravel:5,solar:6,sedum:7},m9={home:0,shop:1,office:2,stair:3,frosted:4,hall:5,cafe:6},h9=[1,1,1],g9=[0,0,0,0],_9=[1,3,9,7],v9=class{at;length=0;constructor(e){this.at=e}push(e,t,n,r){if(this.length+4>this.at.length){let e=new this.at.constructor(this.at.length*2);e.set(this.at),this.at=e}let{at:i}=this;i[this.length++]=e,i[this.length++]=t,n!==void 0&&(i[this.length++]=n),r!==void 0&&(i[this.length++]=r)}take=()=>this.at.slice(0,this.length);keep(e){this.at.set(e),this.length=e.length}},y9=()=>new v9(new Float32Array(1024)),b9=class{material;p=y9();n=y9();t=y9();c=y9();d=y9();i=new v9(new Uint32Array(1024));constructor(e){this.material=e}get empty(){return this.i.length===0}vertex(e,t,n,r,i=h9,a=g9){let o=this.p.length/3;return this.p.push(e[0],e[1],e[2]),this.n.push(t[0],t[1],t[2]),this.t.push(n,r),this.c.push(i[0],i[1],i[2]),this.d.push(a[0],a[1],a[2],a[3]),o}tri(e,t,n){this.i.push(e,t,n)}quad(e,t,n,r,i,a=[0,0,1,1],o=h9,s=g9){let c=this.vertex(e,i,a[0],a[1],o,s);this.vertex(t,i,a[2],a[1],o,s),this.vertex(n,i,a[2],a[3],o,s),this.vertex(r,i,a[0],a[3],o,s),this.i.push(c,c+1,c+2,c),this.i.push(c+2,c+3)}ease(e=_9){this.material===`trim`&&e.forEach((e,t)=>{this.d.at[this.d.length-13+t*4]=e})}box(e,t,n,r,i=h9,a=g9,o=``){let s=(i,a,o)=>[e[0]+t[0]*i+n[0]*a+r[0]*o,e[1]+t[1]*i+n[1]*a+r[1]*o,e[2]+t[2]*i+n[2]*a+r[2]*o],c=(e,t)=>{let n=Math.hypot(...e)||1;return[e[0]/n*t,e[1]/n*t,e[2]/n*t]},l=Math.hypot(...t),u=Math.hypot(...n),d=Math.hypot(...r),f=(...e)=>{this.quad(...e),this.ease()};o.includes(`w+`)||f(s(0,0,1),s(1,0,1),s(1,1,1),s(0,1,1),c(r,1),[0,0,l,u],i,a),o.includes(`w-`)||f(s(1,0,0),s(0,0,0),s(0,1,0),s(1,1,0),c(r,-1),[0,0,l,u],i,a),o.includes(`u+`)||f(s(1,0,1),s(1,0,0),s(1,1,0),s(1,1,1),c(t,1),[0,0,d,u],i,a),o.includes(`u-`)||f(s(0,0,0),s(0,0,1),s(0,1,1),s(0,1,0),c(t,-1),[0,0,d,u],i,a),o.includes(`v+`)||f(s(0,1,1),s(1,1,1),s(1,1,0),s(0,1,0),c(n,1),[0,0,l,d],i,a),o.includes(`v-`)||f(s(0,0,0),s(1,0,0),s(1,0,1),s(0,0,1),c(n,-1),[0,0,l,d],i,a)}build(){return{material:this.material,position:this.p.take(),normal:this.n.take(),uv:this.t.take(),color:this.c.take(),data:this.d.take(),index:this.i.take()}}},x9=class{map=new Map;get(e){let t=this.map.get(e);return t||this.map.set(e,t=new b9(e)),t}build(){return[...this.map.values()].filter(e=>!e.empty).map(e=>e.build())}},S9=class{map=new Map;add(e,t,n,r,i=0,a=1,o=[1,1,1,0]){let s=this.map.get(e);s||this.map.set(e,s={m:[],t:[]});let[c,l,u]=typeof a==`number`?[a,a,a]:a,d=Math.cos(i),f=Math.sin(i);s.m.push(d*c,0,-f*c,0,0,l,0,0,f*u,0,d*u,0,t,n,r,1),s.t.push(...o)}build(){return[...this.map].map(([e,t])=>({prop:e,matrix:new Float32Array(t.m),tint:new Float32Array(t.t)}))}},C9=class{l=[];add(e,t,n,r,i,a=d9.street){this.l.push(e,t,n,r[0],r[1],r[2],i,a)}build(){return new Float32Array(this.l)}},w9=(e,t,n)=>{let r=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4;return[r(e/255),r(t/255),r(n/255)]};w9(255,236,205);var{y:T9,east:E9,west:eS}={y:17.9,east:{a:[488,162.4],b:[492.7,138.7],from:1.6,to:14.2},west:{a:[481,150],b:[479.4,158.1],from:0,to:8.26}};[E9,eS].map(e=>({id:`0141100000007946`,y:T9,from:e.from,to:e.to,a:[...e.a],b:[...e.b]}));var tS=268,nS=[[-78.55,253.56,10.06,11.26],[-76,253.1,10.12,11.26],[-73.5,252.7,10.18,11.25],[-71.5,252.8,10.24,11.24],[-69.5,253.5,10.32,11.22],[-66,254.8,10.42,11.18],[-62.5,256.1,10.5,11.05],[-58.7,257.5,10.58,10.95]];nS.map((e,t)=>nS.slice(1,t+1).reduce((e,t,n)=>e+Math.hypot(t[0]-nS[n][0],t[1]-nS[n][1]),tS));var rS={asphalt:0,redbike:1,brickroad:2,sidewalk:3,pedzone:4,parking:5,grass:6,shrub:7,forest:8,dirt:9,gravel:10,yard:11,water:12,concrete:13,field:14,building:15,platform:16,buslane:17,driveway:18,bank:19},iS={blocked:0,walk:1,cycle:2,road:3,soft:4,private:5},aS=e=>typeof e[1]==`number`;function oS(e,t,n,r=e.height){let i=Math.min(255.9999,Math.max(0,t)),a=Math.min(255.9999,Math.max(0,n)),o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s,u=r[s*257+o]*(1-c)+r[s*257+o+1]*c,d=r[(s+1)*257+o]*(1-c)+r[(s+1)*257+o+1]*c;return(u*(1-l)+d*l)/100}var sS={half:0,cross:1,english:2,flemish:3,wild:4,stack:5,chain:6,upright:7},cS={masonry:0,render:1,panels:2,boards:3,planks:4,sheet:5,pebble:6,cast:7},lS=[.22,.0615],uS=[.22,.0765],dS=[.3,.05],fS=[.225,.058],pS=[150,146,138],mS=[186,180,168],hS=[74,70,67],gS=[170,154,126],_S=[48,46,45],vS=1.8,Z=({spread:e=.16,...t})=>({mode:`masonry`,bond:`half`,size:lS,joint:.011,relief:.5,rough:.9,mortar:pS,porous:.55,...t,spread:Math.min(.36,e*vS)}),yS=(e,t,n,r={})=>({mode:`render`,size:[1,1],joint:0,relief:t,rough:e,spread:0,mortar:pS,porous:.25,tints:n,...r}),bS=(e,t,n,r,i,a={})=>({mode:`panels`,size:[e,t],joint:.012,relief:.3,rough:n,spread:.03,mortar:[30,30,31],metal:r,porous:.05,tints:i,...a}),xS=(e,t,n,r={})=>({mode:e,size:[3.2,t],joint:.006,relief:.6,rough:.72,spread:.12,mortar:[28,24,20],porous:.35,tints:n,...r}),SS=(e,t,n,r={})=>({mode:`cast`,size:[3.6,2.8],joint:.015,relief:t,rough:e,spread:.05,mortar:[92,90,86],porous:.5,tints:n,...r}),CS={handRed:Z({bond:`cross`,size:fS,relief:.75,spread:.24,odd:[.72,.66,.7],share:.22,tints:[[128,68,50],[138,76,54],[118,64,50]]}),handDarkRed:Z({bond:`cross`,size:fS,relief:.75,spread:.26,mortar:hS,odd:[.66,.64,.74],share:.3,tints:[[116,58,48],[124,64,52],[106,56,50]]}),handOrange:Z({bond:`english`,size:fS,relief:.7,spread:.22,mortar:mS,odd:[.82,.74,.7],share:.2,tints:[[158,92,62],[166,100,68]]}),handBrown:Z({bond:`flemish`,size:fS,relief:.75,spread:.24,mortar:gS,odd:[1.22,1.12,1],share:.2,tints:[[112,80,62],[122,88,68]]}),reclaimed:Z({bond:`wild`,size:fS,relief:.95,spread:.34,mortar:mS,odd:[1.3,1.24,1.2],share:.24,tints:[[126,82,64],[134,90,70]]}),mottled:Z({bond:`cross`,relief:.6,spread:.3,odd:[.5,.5,.58],share:.36,tints:[[130,76,58],[122,76,60]]}),purpleBrown:Z({bond:`wild`,relief:1,spread:.22,mortar:_S,odd:[.78,.7,.92],share:.3,tints:[[98,60,56],[106,66,60]]}),burgundy:Z({bond:`flemish`,relief:.9,spread:.18,mortar:_S,tints:[[92,48,44],[84,46,44]]}),chocolate:Z({bond:`chain`,relief:.95,spread:.2,mortar:hS,odd:[1.25,1.12,1],share:.15,tints:[[88,60,50],[82,58,50]]}),redBrown:Z({bond:`chain`,relief:.8,spread:.2,mortar:hS,odd:[.8,.76,.78],share:.25,tints:[[134,76,58],[126,72,58]]}),red:Z({relief:.4,spread:.12,tints:[[134,70,54],[142,76,58],[126,68,54]]}),warmOrange:Z({relief:.4,spread:.13,mortar:mS,tints:[[166,98,64],[174,108,72]]}),lightOrange:Z({relief:.4,spread:.12,mortar:mS,tints:[[182,128,92],[188,136,100]]}),terracotta:Z({relief:.3,spread:.08,tints:[[156,88,66],[148,82,62]]}),darkBrown:Z({relief:.55,spread:.18,mortar:hS,odd:[1.3,1.16,1.05],share:.12,tints:[[82,62,54],[90,68,58]]}),lightBrown:Z({relief:.45,spread:.16,tints:[[158,124,96],[166,132,104]]}),mediumBrown:Z({relief:.5,spread:.17,tints:[[128,92,72],[136,98,78]]}),mixedBrown:Z({relief:.5,spread:.26,odd:[1.28,1.06,.92],share:.32,tints:[[118,86,70],[128,90,72]]}),yellow:Z({relief:.4,spread:.12,mortar:gS,tints:[[206,178,120],[198,168,108]]}),sand:Z({relief:.45,spread:.13,mortar:mS,tints:[[206,188,150],[196,178,142]]}),cream:Z({relief:.35,spread:.08,mortar:mS,tints:[[222,210,182],[216,204,178]]}),beige:Z({relief:.45,spread:.14,tints:[[186,168,142],[178,160,136]]}),yellowGrey:Z({relief:.4,spread:.2,odd:[.78,.78,.82],share:.25,tints:[[186,172,140],[176,164,136]]}),grey:Z({relief:.45,spread:.14,tints:[[142,138,132],[150,146,140]]}),darkGrey:Z({relief:.5,spread:.16,mortar:hS,tints:[[96,94,92],[104,101,98]]}),limeWhite:Z({size:uS,joint:.01,relief:.25,spread:.05,mortar:mS,tints:[[214,212,204],[206,204,196]]}),limeGrey:Z({size:uS,joint:.01,relief:.25,spread:.06,tints:[[178,178,172],[186,184,178]]}),dikRed:Z({size:uS,relief:.35,spread:.11,tints:[[138,76,58],[130,72,58]]}),dikYellow:Z({size:uS,relief:.35,spread:.11,mortar:gS,tints:[[198,172,122],[206,182,134]]}),dikBrown:Z({size:uS,relief:.4,spread:.18,mortar:hS,odd:[.76,.74,.76],share:.3,tints:[[116,84,68],[108,78,64]]}),smoothRed:Z({relief:.2,spread:.06,joint:.009,mortar:pS,follow:.7,tints:[[128,66,52],[120,62,50]]}),anthracite:Z({relief:.5,spread:.16,mortar:_S,odd:[1.3,1.26,1.2],share:.14,tints:[[66,66,68],[74,72,72]]}),black:Z({relief:.4,spread:.12,mortar:_S,tints:[[44,44,46],[50,49,50]]}),slurry:Z({bond:`wild`,relief:.7,spread:.24,mortar:mS,odd:[.74,.68,.64],share:.24,tints:[[198,186,168],[190,176,158]]}),slurryGrey:Z({bond:`wild`,relief:.7,spread:.24,odd:[1.3,1.28,1.24],share:.26,tints:[[142,134,126],[152,142,132]]}),water:Z({bond:`wild`,relief:.8,spread:.26,mortar:gS,odd:[.72,.68,.7],share:.3,tints:[[146,102,80],[156,112,86]]}),longBrown:Z({bond:`wild`,size:dS,joint:.007,relief:.8,spread:.2,mortar:_S,tints:[[108,84,72],[96,78,68]]}),longGrey:Z({bond:`wild`,size:dS,joint:.007,relief:.8,spread:.18,mortar:hS,tints:[[148,142,134],[160,152,142]]}),longBlack:Z({bond:`wild`,size:dS,joint:.007,relief:.8,spread:.18,mortar:_S,tints:[[58,56,56]]}),stacked:Z({bond:`stack`,size:dS,joint:.009,relief:.6,spread:.12,mortar:hS,tints:[[120,112,104],[84,80,78]]}),soldier:Z({bond:`upright`,size:[.0615,.22],relief:.5,spread:.16,tints:[[130,78,62]]}),glazedGreen:Z({relief:.3,spread:.14,rough:.28,mortar:mS,porous:0,tints:[[38,84,66]]}),glazedWhite:Z({relief:.3,spread:.05,rough:.25,mortar:mS,porous:0,tints:[[224,224,216]]}),glazedBlack:Z({relief:.3,spread:.08,rough:.22,mortar:_S,porous:0,tints:[[34,34,38]]}),paintedWhite:Z({relief:.55,spread:.02,rough:.68,mortar:pS,follow:.9,porous:.12,tints:[[230,229,222],[224,222,212]]}),paintedCream:Z({relief:.55,spread:.02,rough:.7,mortar:pS,follow:.9,porous:.12,tints:[[226,214,184]]}),paintedGrey:Z({relief:.55,spread:.02,rough:.68,mortar:pS,follow:.9,porous:.12,tints:[[166,168,168],[128,132,134]]}),paintedDark:Z({relief:.55,spread:.02,rough:.62,mortar:pS,follow:.9,porous:.08,tints:[[54,57,62]]}),paintedWorn:Z({bond:`cross`,size:fS,relief:.8,spread:.05,rough:.82,mortar:pS,follow:.82,odd:[.84,.7,.62],share:.07,porous:.3,tints:[[214,208,194]]}),plasterWhite:yS(.82,.18,[[236,235,229],[232,230,222]]),plasterWarm:yS(.84,.2,[[234,226,210],[230,220,202]]),plasterCream:yS(.85,.22,[[228,214,182],[222,206,172]]),plasterBeige:yS(.86,.24,[[208,194,170],[200,184,160]]),plasterGrey:yS(.85,.2,[[196,196,192],[178,179,177]]),plasterPink:yS(.86,.26,[[232,216,206],[228,210,198]]),stuccoSmooth:yS(.72,.05,[[240,239,234]]),stuccoCoarse:yS(.95,.9,[[222,218,206],[206,200,186]],{porous:.4}),renderMineral:yS(.92,.5,[[212,206,192],[188,182,170]],{porous:.45}),renderInsulated:yS(.8,.12,[[234,232,226],[206,204,198],[120,122,124]]),limePlaster:yS(.93,.6,[[226,216,194],[214,200,172]],{porous:.5}),concreteRaw:SS(.9,.5,[[168,164,156]]),concreteLight:SS(.86,.3,[[198,196,188]]),concreteDark:SS(.88,.35,[[112,111,108]]),concretePainted:SS(.72,.2,[[226,225,218],[204,206,206]],{porous:.12}),concretePanel:SS(.84,.25,[[186,180,168],[176,174,168]],{size:[5.4,2.8],joint:.02}),pebbleBrown:{mode:`pebble`,size:[.012,.012],joint:.02,relief:.9,rough:.92,spread:.45,mortar:[150,128,98],porous:.35,tints:[[164,138,104],[150,126,96]]},pebbleGrey:{mode:`pebble`,size:[.014,.014],joint:.02,relief:.9,rough:.92,spread:.45,mortar:[150,148,142],porous:.35,tints:[[158,154,146],[136,134,130]]},panelWhite:bS(1.2,2.8,.45,0,[[232,233,231]]),panelGrey:bS(1.2,2.8,.45,0,[[170,173,175],[120,124,128]]),panelDark:bS(1.2,.6,.42,0,[[58,61,66]]),aluminium:bS(1.25,1.25,.34,.75,[[178,181,184]]),composite:bS(2.4,1.2,.5,0,[[200,198,190],[148,92,62],[96,100,104]]),ceramic:bS(.9,.3,.55,0,[[176,104,78],[150,146,140]],{spread:.08,joint:.008}),naturalStone:bS(.9,.6,.5,0,[[196,188,172],[128,128,126],[62,62,64]],{spread:.14,joint:.004,porous:.3}),zinc:{mode:`sheet`,size:[.43,3],joint:.025,relief:.5,rough:.5,spread:.05,mortar:[96,100,104],metal:.6,porous:0,tints:[[136,142,146],[112,118,122]]},sheetVertical:{mode:`sheet`,size:[.2,6],joint:.05,relief:1,rough:.45,spread:0,mortar:[60,62,64],metal:.2,porous:0,tints:[[188,192,194],[92,104,116],[196,194,182]]},sandwich:bS(6,1,.42,.1,[[206,209,210],[150,156,160],[78,88,100]],{joint:.02}),boardsWhite:xS(`boards`,.16,[[232,231,224]],{spread:.03,porous:.05}),boardsGreen:xS(`boards`,.16,[[44,72,56]],{spread:.04,porous:.05}),boardsBlack:xS(`boards`,.18,[[42,41,40]],{spread:.1,porous:.1}),hardwood:xS(`boards`,.14,[[142,94,60],[158,108,70]]),weathered:xS(`planks`,.15,[[146,140,130],[128,122,112]],{spread:.2}),planksBrown:xS(`planks`,.14,[[118,84,58],[104,76,54]]),planksBlack:xS(`planks`,.16,[[48,45,43]]),thermoWood:xS(`planks`,.12,[[112,76,52],[130,92,66]],{joint:.008})},wS=CS,TS=Object.keys(CS),ES=Object.keys(f9).length,eC=new Map(TS.map((e,t)=>[e,ES+t])),tC=e=>eC.get(e),nC=e=>TS[e-ES]??Object.keys(f9)[e]??`?`,rC=e=>(wS[TS[e-ES]]?.follow??0)>.8,iC=e=>e<ES?e===f9.brick||e===f9.oldBrick||e===f9.darkBrick:wS[TS[e-ES]].mode===`masonry`,aC=e=>e<=10?e/3294.6:((e/255+.055)/1.055)**2.4,oC={lamp4:{height:4.2,reach:.3,radius:12,power:.6},lamp6:{height:6,reach:.45,radius:16,power:1},lamp8:{height:8,reach:.6,radius:20,power:1.5},lamp_old:{height:4,reach:0,radius:12,power:.7},lamp_cup:{height:4.8,reach:0,radius:13,power:.8}},sC={x:136.4,z:26,r:1.6,height:5},cC={car_city:[3.6,1.65,1.5],car_hatch:[4.1,1.78,1.46],car_sedan:[4.7,1.83,1.43],car_estate:[4.72,1.83,1.49],car_suv:[4.5,1.88,1.68],car_mpv:[4.45,1.84,1.66],van:[5.3,2,2.45]},lC=[`B1`,`B6`,`B7`,`C1`,`C2`,`E1`,`G5`,`G11`,`L2`,`A30`,`D2`,`H1`,`P`,`info`];[...Object.keys(oC),...Object.keys(cC),...lC.map(e=>`sign_${e}`)];var uC=new Set([`shop_board`,`shop_rail`,`shop_bin`,`shop_flag`]);function dC(e,t,n){let r=[];for(let i=0;i<t;i++){let a=i/(t-1),o=2.6*(1-a)**.85+.35,s=n(a);for(let t=0;t<s;t++){let n=(t+e()*.45)/s*Math.PI*2+i*1.1;r.push({y:.95+a*10+S7(e,-.32,.32),az:n,len:o*S7(e,.75,1.12),sag:.42-.45*a,roll:S7(e,-.35,.35)})}}return r}var fC=()=>dC(y7(77),19,e=>e<.75?9:7),pC=({y:e,az:t,len:n,sag:r},i)=>[Math.cos(t)*n*i,e-r*n*Math.sin(i*2.2),Math.sin(t)*n*i],mC=.9834,hC=-.1816,gC=163.04,_C=3.285,vC=[157.7,224],yC=(e,t)=>[e*mC-(t+gC)*hC,e*hC+(t+gC)*mC],bC=2.75,xC=1.87,SC=.3,CC=[vC[0]-3.12-xC,vC[1]+3.02+xC].map((e,t)=>({u:e,d:_C,inward:t?-1:1,piers:[[-1,-1],[-1,1],[1,-1],[1,1]].map(([t,n])=>[e+t*xC,_C+n*xC])})).flatMap(e=>e.piers.map(([e,t])=>[...yC(e,t),SC])),wC=[vC[0]-.15,vC[1]+.15].flatMap(e=>[.15,6.42].map(t=>[...yC(e,t),.15])),TC={ids:[],rooms:[],posts:[...CC,...wC]};CC.map(([e,t])=>[e,t,.8]);function EC(e,t=0){let n=17.579725/(2*bC),r=Math.asin(3.165/n);return Array.from({length:e+1},(i,a)=>{let o=-r+2*r*a/e;return[_C+Math.sin(o)*(n+t),4.803686363636364+Math.cos(o)*(n+t)]})}var ew=Math.PI/180,tw=52.356,nw=[[-14,[.0022,.0026,.0038],[.0062,.0054,.0052]],[-9,[.008,.0112,.021],[.0185,.0178,.0215]],[-6,[.026,.038,.072],[.046,.053,.078]],[-3,[.092,.122,.19],[.145,.165,.215]],[0,[.27,.32,.41],[.4,.41,.44]],[6,[.62,.68,.77],[.74,.76,.78]],[15,[.94,.99,1.06],[.95,.97,1]]],rw=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},iw=e=>e[0]*.2126+e[1]*.7152+e[2]*.0722;function aw(e){let t=Math.min(15,Math.max(-14,e)),n=Math.max(1,nw.findIndex(e=>e[0]>=t)),[r,i,a]=nw[n-1],[o,s,c]=nw[n],l=(t-r)/(o-r),u=(e,t)=>e.map((e,n)=>Math.exp(Math.log(e)*(1-l)+Math.log(t[n])*l)),d=u(i,s),f=u(a,c);return{zenith:d,horizon:f,luminance:iw(d)*.6+iw(f)*.4,night:rw(1.5,-8,e),day:rw(-1,6,e)}}var ow=e=>Math.min(5.6,.92*e**-.55);function sw(e,t){let n=Math.cos(e*ew);return[Math.sin(t*ew)*n,Math.sin(e*ew),-Math.cos(t*ew)*n]}function cw(e){let t=(e/3600-12.65+6.6-e/86400*.8)*15*ew,n=-5*ew,r=tw*ew,i=Math.asin(Math.sin(r)*Math.sin(n)+Math.cos(r)*Math.cos(n)*Math.cos(t)),a=Math.atan2(-Math.sin(t)*Math.cos(n),Math.sin(n)*Math.cos(r)-Math.cos(n)*Math.sin(r)*Math.cos(t));return{elevation:i/ew,azimuth:(a/ew%360+360)%360}}var lw=[[0,0,.3,.0014,2,.3],[9,0,.24,.0011,2,.75],[14,0,.12,8e-4,4,.85],[15.8,0,.16,9e-4,4,.8],[16.7,.25,.65,.0013,4,.4],[18.5,.35,.95,.0016,3,.05],[20,.02,.7,.002,3,.15],[21.5,0,.42,.0022,2,.4],[24,0,.26,.0026,1,.35],[26,0,.3,.0034,1,.3],[30,0,.35,.003,0,.3],[33,0,.3,.0018,1,.7],[36,0,.18,.0012,3,.75]];function uw(e){let t=/^\d{4}-\d\d-\d\d$/.test(e??``)?(Date.parse(`${e}T00:00Z`)-Date.UTC(2026,11,31))/864e5:NaN;return Number.isFinite(t)?t:null}function dw(e){let t=Math.min(36,Math.max(0,e/3600)),n=Math.max(1,lw.findIndex(e=>e[0]>=t)),r=lw[n-1],i=lw[n],a=(t-r[0])/(i[0]-r[0]),o=e=>r[e]+(i[e]-r[e])*a;return{rain:o(1),wetness:o(2),fog:o(3),temperature:o(4),clear:o(5)}}function fw(e){let t=/^(\d{1,2}):(\d{2})$/.exec(e??``);if(!t||Number(t[1])>23||Number(t[2])>59)return null;let n=Number(t[1])*3600+Number(t[2])*60;return n<43200?n+86400:n}var pw=[[7,.05,.1,.05,.9,.05,.2,.1],[9.5,.2,.95,.6,.5,.12,.25,.7],[15,.24,.97,.55,.5,.14,.3,1],[16.6,.5,.97,.4,.95,.25,.5,1],[17.3,.62,.6,.2,1,.3,.6,1],[18.5,.7,.42,.1,1,.3,.6,1],[22,.7,.38,.06,1,.28,.6,1],[24.7,.66,.35,.05,1,.3,.6,1],[26.5,.22,.3,.05,1,.12,.35,.5],[29,.04,.3,.05,1,.04,.2,.05],[32,.08,.3,.05,.9,.08,.2,.1],[34,.2,.25,.04,.5,.12,.25,.5]];function mw(e){let t=Math.min(34,Math.max(7,e)),n=Math.max(1,pw.findIndex(e=>e[0]>=t)),r=pw[n-1],i=pw[n],a=(t-r[0])/(i[0]-r[0]);return r.slice(1).map((e,t)=>e+(i[t+1]-e)*a)}var hw=e=>1-.67*Math.min(1,Math.max(0,(e-23)*6)),gw=(e,t,n)=>Math.round(e*9973)*.6180339%1<n[t],_w={uLattice:{value:(()=>{let e=y7(2027),t=new nd(Uint16Array.from({length:65536},()=>a3.toHalfFloat(e())),256,256,I,E);return t.wrapS=t.wrapT=o,t.magFilter=t.minFilter=m,t.needsUpdate=!0,t})()},uTime:{value:0},uStir:{value:new Ci},uWet:{value:.7},uRain:{value:0},uNight:{value:0},uWind:{value:new H},uLate:{value:1},uCalm:{value:0},uLit:{value:[0,0,0,0,0,0,0]},uSky:{value:new K},uHistory:{value:null},uPastView:{value:new G},uPastProjection:{value:new G},uTrace:{value:new Ci},uRoof:{value:null},uRoofView:{value:new G},uView:{value:0},uBrick:{value:new Ci(1,1,1,1)}},vw=[``,`albedo`,`normal`,`roughness`,`metal`,`ao`,`moisture`,`stones`,`height`,`slope`,`diffuse`,`specular`,`sky`,`reflection`,`direct`,`indirect`,`occlusion`,`depth`,`skyseen`,`clay`,`clayflat`,`wireframe`,`shadow`],yw={rain:6e3,lamps:8},bw=3e4,xw=`
uniform highp sampler2D uHistory;
uniform mat4 uPastView, uPastProjection;
uniform vec4 uTrace;
/** The farther of the nearest and the blended depth: seen flat, one row of water spans metres and would otherwise reflect itself. */
float pastDepth(vec2 uv) {
  return max(texelFetch(uHistory, ivec2(uv * uTrace.yz), 0).a, textureLod(uHistory, uv, 0.0).a);
}
/** steady is for panes: their mirror image is sharp and upright, so there grain shows as a dotted screen. */
vec4 traced(vec3 eye, vec3 n, float rough, bool steady) {
  if (uTrace.x < 1.0) return vec4(0.0);
  vec3 world = ((vec4(eye, 1.0) - viewMatrix[3]) * viewMatrix).xyz;
  vec3 dir = (vec4(reflect(normalize(eye), n), 0.0) * viewMatrix).xyz;
  vec4 from = uPastProjection * uPastView * vec4(world, 1.0), step4 = uPastProjection * uPastView * vec4(dir, 0.0);
  // Shifting the samples per pixel turns bands into fine grain.
  float reach = length(eye), grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))), t = 0.0, last = 0.0;
  if (steady) grain = 0.5;
  // Seen from the street an upper window shows the sky, and what little the picture holds of it breaks up into specks.
  float sure = steady ? 1.0 - smoothstep(0.02, 0.2, dir.y) : 1.0;
  if (sure <= 0.0) return vec4(0.0);
  vec2 uv = vec2(0.0), front = vec2(-1.0);
  float hit = 0.0;
  for (int i = 0; i < 64; i++) {
    if (float(i) >= uTrace.x) break;
    // Equal steps on the screen all the way to the horizon. A ray that stops short leaves a speckled border on far buildings.
    float s = (float(i) + 0.3 + 0.7 * grain) / uTrace.x * 0.985;
    t = reach * s / (1.0 - s);
    vec4 q = from + step4 * t;
    uv = q.xy / q.w * 0.5 + 0.5;
    if (q.w < 0.05 || uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) break;
    float gap = q.w - pastDepth(uv);
    if (gap > 0.0) {
      // Far behind what the picture shows there is no telling what the ray meets. Fading that out avoids a speckled border.
      float solid = abs(step4.w) * (t - last) + 0.6 + 0.04 * q.w;
      hit = 1.0 - smoothstep(solid, solid * 2.5, gap);
      // The ray went just behind something thin and met nothing after it: the thing itself is a better guess than the sky probe,
      // which would show as specks around legs and branches. Far behind it, its colour would hang below as a curtain.
      // A pane does without: twigs in front of it would come and go from one pixel to the next.
      if (steady && hit < 0.5) return vec4(0.0);
      if (hit <= 0.0 && front.x >= 0.0) return vec4(textureLod(uHistory, front, 0.0).rgb, 1.0);
      if (hit <= 0.0) {
        if (front.x < 0.0 && gap < 2.0) front = uv;
        last = t;
        continue;
      }
      float a = last, b = t;
      for (int k = 0; k < 7; k++) {
        float m = 0.5 * (a + b);
        q = from + step4 * m;
        uv = q.xy / q.w * 0.5 + 0.5;
        if (q.w > pastDepth(uv)) b = m; else a = m;
      }
      t = b;
      break;
    }
    last = t;
  }
  if (hit <= 0.0) {
    // Nothing in the way: the sky itself, if it is in the picture.
    if (step4.w < 0.01) return vec4(0.0);
    uv = step4.xy / step4.w * 0.5 + 0.5;
    if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0 || texelFetch(uHistory, ivec2(uv * uTrace.yz), 0).a < 5000.0) return vec4(0.0);
    t = 1000.0;
    hit = 1.0;
  }
  // A rough film smears the image, and mostly up and down because we look along the street.
  float spread = rough * rough * uPastProjection[1][1] * 0.6 * t / (t + reach);
  float lod = max(0.0, log2(max(1.0, spread * uTrace.z * 0.9)));
  vec3 sum = vec3(0.0);
  for (int i = -2; i <= 2; i++)
    sum += min(textureLod(uHistory, uv + vec2(0.0, float(i) * spread * 0.9), lod).rgb, vec3(20.0)) * (i == 0 ? 0.3 : abs(i) == 1 ? 0.225 : 0.125);
  vec2 edge = smoothstep(vec2(0.0), vec2(0.1, 0.06), min(uv, 1.0 - uv));
  return vec4(sum, sure * hit * edge.x * edge.y * (1.0 - smoothstep(0.38, 0.55, rough)));
}
`,Sw=`
uniform highp sampler2D uRoof;
uniform mat4 uRoofView;
/** 0 below a roof, 1 in the open. */
float open(vec3 world) {
  vec2 uv = (uRoofView * vec4(world, 1.0)).xy * 0.5 + 0.5;
  return uv == clamp(uv, 0.0, 1.0) ? step(textureLod(uRoof, uv, 0.0).r, world.y) : 1.0;
}
`,Cw=`
float h12(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
vec2 h22(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.xx + q.yz) * q.zy);
}
uniform highp sampler2D uLattice;
float vnoise(vec2 p) {
  vec2 i = floor(p), f = p - i;
  return textureLod(uLattice, (mod(i, 256.0) + f * f * (3.0 - 2.0 * f) + 0.5) / 256.0, 0.0).r;
}
float fbm3(vec2 p) {
  // Each octave is turned, otherwise the lattice shows up on walls as a tartan.
  const mat2 turn = mat2(0.8, 0.6, -0.6, 0.8);
  p = turn * p;
  float sum = vnoise(p) * 0.55;
  p = turn * p * 2.13 + 7.7;
  sum += vnoise(p) * 0.3;
  p = turn * p * 2.02 + 3.1;
  return sum + vnoise(p) * 0.15;
}
`,ww=`
/** Planed wood and folded metal have no razor edge: a few millimetres along an arris lean over and catch the light of the other side. */
vec3 eased(vec3 eye, vec3 N) {
  vec3 px = dFdx(eye), py = dFdy(eye);
  vec2 cx = dFdx(vCorner), cy = dFdy(vCorner);
  float det = cx.x * cy.y - cy.x * cx.y;
  if (abs(det) < 1e-14) return N;
  vec3 S = (px * cy.y - py * cx.y) / det, T = (py * cx.x - px * cy.x) / det;
  vec2 size = vec2(length(S), length(T)), r = min(vec2(0.007), size * 0.25);
  vec2 k = (1.0 - smoothstep(vec2(0.0), r, min(vCorner, 1.0 - vCorner) * size)) * clamp(1.6 - max(length(px), length(py)) / 0.007, 0.0, 1.0);
  return normalize(N + S / size.x * sign(vCorner.x - 0.5) * k.x + T / size.y * sign(vCorner.y - 0.5) * k.y);
}
`;Y.fog_pars_vertex=`
#ifdef USE_FOG
  varying vec3 vFogRay;
#endif`,Y.fog_vertex=`
#ifdef USE_FOG
  vFogRay = mvPosition.xyz * mat3(viewMatrix);
#endif`,Y.fog_pars_fragment=`
#ifdef USE_FOG
  uniform vec3 fogColor;
  varying vec3 vFogRay;
  #ifdef FOG_EXP2
    uniform float fogDensity;
  #else
    uniform float fogNear;
    uniform float fogFar;
  #endif
  #define FOG_GROUND 12.0
  #define FOG_HEIGHT 55.0
#endif`,Y.fog_fragment=`
#ifdef USE_FOG
  #ifdef FOG_EXP2
    float fogRise = clamp(vFogRay.y / FOG_HEIGHT, -4.0, 8.0);
    float fogMean = abs(fogRise) < 1e-3 ? 1.0 : (1.0 - exp(-fogRise)) / fogRise;
    float fogStart = exp(-max(cameraPosition.y - FOG_GROUND, 0.0) / FOG_HEIGHT);
    float fogFactor = 1.0 - exp(-fogDensity * length(vFogRay) * fogMean * fogStart);
  #else
    float fogFactor = smoothstep(fogNear, fogFar, length(vFogRay));
  #endif
  gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, fogFactor);
#endif`;var Tw=2,Ew=new Ci(-1,-1,-1,-1);Ew.clone=()=>Ew;var eT=new Ci;eT.clone=()=>eT;var tT=Array.from({length:4},()=>new G);for(let e of tT)e.clone=()=>e;var nT=new vp(1024,1024,T);nT.compareFunction=515,nT.minFilter=nT.magFilter=m,nT.clone=()=>nT;for(let e of[`standard`,`physical`,`lambert`])Object.assign(x3[e].uniforms,{uShadeRow:{value:Ew},uShadeAmount:{value:eT},uShadeView:{value:tT},uShadeMap:{value:nT}});Y.lights_pars_begin+=`
#if defined( STANDARD ) || defined( LAMBERT )
uniform vec4 uShadeRow, uShadeAmount;
uniform mat4 uShadeView[4];
uniform highp sampler2DShadow uShadeMap;
/** 1 = the lamp in this row of the table reaches the point. */
float lampShade(int row, vec3 at, vec3 n) {
  vec4 same = vec4(equal(ivec4(uShadeRow), ivec4(row))) * uShadeAmount;
  if (same.x + same.y + same.z + same.w <= 0.0) return 1.0;
  int k = same.x > 0.0 ? 0 : same.y > 0.0 ? 1 : same.z > 0.0 ? 2 : 3;
  vec4 p = uShadeView[k] * vec4(at + n * 0.035, 1.0);
  if (p.w <= 0.0) return 1.0;
  vec3 q = p.xyz / p.w * 0.5 + 0.5;
  float rim = smoothstep(0.0, 0.05, min(min(q.x, 1.0 - q.x), min(q.y, 1.0 - q.y)));
  if (rim <= 0.0 || q.z >= 1.0) return 1.0;
  // A lantern is as big as a head, so its shadows are soft. Turning the samples per pixel hides that there are only six.
  float turn = 6.2832 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))), lit = 0.0;
  for (int i = 0; i < 6; i++) {
    float a = turn + float(i) * 2.39996, r = sqrt((float(i) + 0.5) / 6.0) * 0.0032;
    vec2 uv = clamp(q.xy + vec2(cos(a), sin(a)) * r, 0.002, 0.998);
    lit += textureLod(uShadeMap, vec3((uv + vec2(k & 1, k >> 1)) * 0.5, q.z - 0.0004), 0.0);
  }
  return 1.0 - rim * dot(same, vec4(1.0)) * (1.0 - lit / 6.0);
}
#endif
`;var rT=e=>`${e.x.toFixed(1)},${e.y.toFixed(1)},${e.z.toFixed(1)}`,iT=class{renderer;target=null;camera=new Tv(Array.from({length:4},()=>new _0(138,1,.8,30)));material=new Tl({colorWrite:!1,side:2,fog:!1,polygonOffset:!0,polygonOffsetFactor:1.5,polygonOffsetUnits:2});slots=Array.from({length:4},()=>({lamp:null,key:``,amount:0,drawn:!1}));size=0;sorted=0;half=0;all;constructor(e){this.renderer=e,this.all=this.camera.cameras,this.resize(1024);for(let e of this.all)e.matrixAutoUpdate=!1;this.camera.layers.set(Tw)}resize(e){e!==this.size&&(this.size=e,this.target?.dispose(),nT.dispose(),nT.image={width:e,height:e},this.target=new Ti(e,e,{depthTexture:nT,format:I,type:y}),this.renderer.setRenderTarget(this.target),this.renderer.clear(),this.renderer.setRenderTarget(null),this.all.forEach((t,n)=>t.viewport=new Ci((n&1)*e/2,(n>>1)*e/2,e/2,e/2)))}render(e,t,n,r,i,a,o){if(!o||a<=0)return void Ew.set(-1,-1,-1,-1);this.resize(o);let{x:s,y:c,z:l}=t.position,u=t.matrixWorld.elements,d=s-u[8]*7,f=l-u[10]*7,p=[],m=new Map;n.forEach((e,t)=>{if(!e)return;let n=function(e,t,n,r){let i=Math.max(e.r,e.g,e.b);if(e.y>n+14)return e.kind===d9.christmas?i/((e.x-t)**2+(e.y-n)**2+(e.z-r)**2)*60:0;if(e.kind===d9.christmas||e.kind===d9.late||e.y<n-1)return 0;let a=(e.x-t)**2+(e.z-r)**2;return a>2304?0:i/(12+a)}(e,d,c,f);if(n<=.012)return;let r=this.slots.findIndex(t=>t.lamp&&t.key===rT(e));r>=0&&m.set(this.slots[r].key,t),p.push({l:e,row:t,w:r>=0?n*1.5:n})}),p.sort((e,t)=>t.w-e.w);let h=p.slice(0,4);for(let e of this.slots)e.lamp&&(m.has(e.key)?h.some(t=>rT(t.l)===e.key)?e.amount=Math.min(1,e.amount+i*3):(e.amount-=i*3)<=0&&(e.lamp=null):Object.assign(e,{lamp:null,amount:0}));for(let{l:e,row:t}of h){let n=rT(e),r=this.slots.find(e=>!e.lamp);r&&!this.slots.some(e=>e.lamp&&e.key===n)&&(Object.assign(r,{lamp:e,key:n,amount:+(e.y>c+14),drawn:!1}),m.set(n,t))}this.slots.some((e,t)=>e.lamp&&t>>1!==this.half)||(this.half^=1),this.half^=1;let g=this.slots.map((e,t)=>e.lamp&&t>>1===this.half?t:-1).filter(e=>e>=0);for(let e of g)this.aim(e,this.slots[e].lamp,s,c,l),this.slots[e].drawn=!0;if(this.slots.forEach((e,t)=>{Ew.setComponent(t,e.lamp&&e.drawn?m.get(e.key):-1),eT.setComponent(t,e.amount)}),!g.length)return;this.sort(e,r,i),this.camera.cameras=g.map(e=>this.all[e]),this.target.scissor.set(0,this.half*o/2,o,o/2),this.target.scissorTest=!0;let _=r.detail.group.children,v=_.map(e=>e.count);for(let e of _)e.count=e.userData.lamplit??e.count;let{renderer:y}=this,b=y.getRenderTarget(),x=e.overrideMaterial;e.overrideMaterial=this.material,y.setRenderTarget(this.target),y.render(e,this.camera),y.setRenderTarget(b),e.overrideMaterial=x,_.forEach((e,t)=>e.count=v[t])}aim(e,t,n,r,i){let a=this.all[e];if(a.position.set(t.x,t.y,t.z),t.y>r+14){let e=Math.hypot(t.x-n,t.y-r,t.z-i);a.fov=Math.atan(24/e)*360/Math.PI,a.near=Math.max(1,e-45),a.far=e+60,a.up.set(0,0,1),a.lookAt(n,r-1.6,i)}else t.nx||t.nz?(Object.assign(a,{fov:125,near:.3,far:24}),a.up.set(0,1,0),a.lookAt(t.x+t.nx,t.y-.25,t.z+t.nz)):(Object.assign(a,{fov:138,near:.8,far:26}),a.up.set(0,0,-1),a.lookAt(t.x,t.y-1,t.z));a.updateProjectionMatrix(),a.updateMatrix(),a.updateMatrixWorld(),tT[e].multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse)}sort(e,t,n){if(this.sorted-=n,this.sorted>0)return;this.sorted=.5;let r=e=>{if(e===t.group)return r(t.detail.group);e.castShadow&&e.layers.enable(Tw);for(let t of e.children)r(t)};r(e)}},aT=30,oT=.55,sT=(e,t)=>{let n=e/(t*t),r=1-n*n;return r<=0?0:r*r/Math.max(e,.25)};function cT(e,t,n,r,i,a=0){r.fill(0),i.fill(0),e.forEach((e,o)=>{let s=Math.max(e.r,e.g,e.b),c=Math.max(0,Math.floor((e.x-e.radius-t)/4)),l=Math.min(127,Math.floor((e.x+e.radius-t)/4)),u=Math.max(0,Math.floor((e.z-e.radius-n)/4)),d=Math.min(127,Math.floor((e.z+e.radius-n)/4));for(let f=u;f<=d;f++)for(let u=c;u<=l;u++){let c=t+u*4,l=n+f*4,d=Math.max(c-e.x,0,e.x-c-4),p=Math.max(l-e.z,0,e.z-l-4),m=s*sT(d*d+p*p+4,e.radius);if(m<=0)continue;let h=(f*128+u)*8,g=7;if(!(i[h+g]>=m)){for(;g>0&&i[h+g-1]<m;g--)i[h+g]=i[h+g-1],r[h+g]=r[h+g-1];i[h+g]=m,r[h+g]=a+o+1}}})}function lT(e){return e.clone=()=>e,e}var uT=(e,t)=>lT(new nd(new Float32Array(e*t*4),e,t,P,T)),dT=uT(256,128),fT=uT(3,4096),pT=lT(new Ci(0,0,0,0)),mT=lT(new Ci(1,8,0,0));for(let e of[`standard`,`physical`,`lambert`])Object.assign(x3[e].uniforms,{uLampCells:{value:dT},uLamps:{value:fT},uLampPlace:{value:pT},uLampKey:{value:mT}});Y.lights_pars_begin+=`
#if defined( STANDARD ) || defined( LAMBERT )
uniform highp sampler2D uLampCells, uLamps;
uniform vec4 uLampPlace, uLampKey;
/** Direction in world space, irradiance on a facing surface. */
void lampAt(int row, vec3 at, out vec3 dir, out vec3 light) {
  vec4 a = texelFetch(uLamps, ivec2(0, row), 0), b = texelFetch(uLamps, ivec2(1, row), 0), c = texelFetch(uLamps, ivec2(2, row), 0);
  vec3 to = a.xyz - at;
  float d2 = dot(to, to), q = d2 / (a.w * a.w), w = max(0.0, 1.0 - q * q);
  dir = to * inversesqrt(max(d2, 1e-6));
  light = b.rgb * w * w / max(d2 + c.z * 0.5, 0.25);
  // Street lanterns throw their light down; the roofs above them stay dark.
  if (b.a < 0.5) light *= 0.12 + 0.88 * smoothstep(-0.15, 0.35, dir.y);
  else if (b.a < 1.5 || b.a > 2.5 && b.a < 3.5) light *= max(0.0, -dot(dir.xz, c.xy));
}
#endif
`,Y.lights_fragment_begin+=`
#if (defined( STANDARD ) || defined( LAMBERT )) && defined( RE_Direct )
{
  reflectedLight.directSpecular *= uLampKey.x;
  #ifdef STANDARD
    // Glass shows the bright patch of cloud before the sun, not its disc: that bloomed into a white blob in one window.
    if (material.roughness < 0.06) reflectedLight.directSpecular = min(reflectedLight.directSpecular, directLight.color * 0.05);
  #endif
  vec3 lampPos = ((vec4(geometryPosition, 1.0) - viewMatrix[3]) * viewMatrix).xyz;
  vec3 lampDir, lampFace = (vec4(geometryNormal, 0.0) * viewMatrix).xyz;
  // What the lit street and walls throw back, also where the lamp itself does not reach. Most comes from below.
  float lampBack = 0.1 * (0.6 - 0.4 * lampFace.y);
  #ifdef STANDARD
    // A lantern is a ball of light, not a point. Without this a puddle shows one flickering pixel.
    float lampKeep = material.roughness;
    // A window pane is flat and shows that ball as it is; water and polished stone smear it.
    material.roughness = max(lampKeep, metalnessFactor > 0.9 && lampKeep < 0.06 ? 0.075 : 0.17);
  #endif
  for (int i = 0; i < int(uLampPlace.z); i++) {
    lampAt(i, lampPos, lampDir, directLight.color);
    irradiance += directLight.color * lampBack;
    directLight.color *= lampShade(i, lampPos, lampFace);
    directLight.direction = (viewMatrix * vec4(lampDir, 0.0)).xyz;
    directLight.visible = true;
    RE_Direct(directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
  }
  ivec2 lampCell = ivec2(floor((lampPos.xz - uLampPlace.xy) / ${4 .toFixed(1)}));
  // Pools of light fade out before the grid ends, or they would switch on in blocks while walking.
  float lampFade = uLampPlace.w * (1.0 - smoothstep(180.0, 230.0, length(geometryPosition)));
  if (lampFade > 0.0 && all(greaterThanEqual(lampCell, ivec2(0))) && all(lessThan(lampCell, ivec2(128)))) {
    for (int i = 0; i < int(uLampKey.y); i++) {
      int lampRow = int(texelFetch(uLampCells, ivec2(lampCell.x * 2 + i / 4, lampCell.y), 0)[i % 4]) - 1;
      if (lampRow < 0) break;
      lampAt(lampRow, lampPos, lampDir, directLight.color);
      irradiance += directLight.color * lampFade * lampBack;
      directLight.color *= lampFade * lampShade(lampRow, lampPos, lampFace);
      directLight.direction = (viewMatrix * vec4(lampDir, 0.0)).xyz;
      directLight.visible = true;
      RE_Direct(directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
    }
  }
  #ifdef STANDARD
    material.roughness = lampKeep;
  #endif
}
#endif
`;var hT={[m9.home]:[1,.6,.3],[m9.shop]:[2.2,1.75,1.25],[m9.cafe]:[1.7,1.15,.65],[m9.office]:[1.1,1.05,.9],[m9.hall]:[.8,.5,.26]},gT=class{tiles=new Map;weights=new Float32Array(131072);moving=[];at=[NaN,NaN];clock=NaN;stale=!0;count=0;table=[];addDynamic(e){let t={...e};return this.moving.push(t),{set:e=>void Object.assign(t,e),remove:()=>{this.moving=this.moving.filter(e=>e!==t)}}}update(e,t,n,r,i,a){mT.x=a,mT.y=yw.lamps,pT.w=i,pT.z=Math.min(8,this.moving.length);for(let e=0;e<8;e++){let t=this.moving[e];this.table[e]=t&&{...t,r:t.color[0]*t.intensity,g:t.color[1]*t.intensity,b:t.color[2]*t.intensity,kind:d9.christmas,nx:0,nz:0,area:0},t&&_T(e,this.table[e])}pT.z&&(fT.needsUpdate=!0),e&&this.follow(e,t,n,r)}follow(e,t,n,r){let i=e=>Math.abs(e.x-t)<256+e.radius&&Math.abs(e.z-n)<256+e.radius,a=Math.hypot(t-this.at[0],n-this.at[1]);a<24&&Math.floor(r*12)===this.clock||(this.stale=!0);for(let t of this.tiles.keys())e.loaded.has(t)||this.tiles.delete(t);for(let[t,n]of e.loaded){if(this.tiles.has(t))continue;let r={lamps:vT(n),panes:yT(n,(t,n)=>e.collision.ground(t,n)?.y??-1/0)};if(this.tiles.set(t,r),this.stale||=r.lamps.some(i)||r.panes.some(i),a<48)return}if(!this.stale)return;this.stale=!1,this.at=[t,n],this.clock=Math.floor(r*12),pT.x=Math.round(t/4)*4-256,pT.y=Math.round(n/4)*4-256;let o=[],s=mw(r),c=hw(r);for(let e of this.tiles.values())for(let t of e.lamps)i(t)&&o.push(t.late?{...t,r:t.r*c,g:t.g*c,b:t.b*c}:t);for(let e of this.tiles.values())for(let t of e.panes){if(!i(t)||!gw(t.seed,t.glass,s))continue;let e=hT[t.glass],n=oT*Math.min(t.area,9);o.push({...t,r:e[0]*n,g:e[1]*n,b:e[2]*n})}o.length=Math.min(o.length,4088),this.count=o.length,o.forEach((e,t)=>_T(8+t,e)),this.table.splice(8,1/0,...o),cT(o,pT.x,pT.y,dT.image.data,this.weights,8),dT.needsUpdate=fT.needsUpdate=!0}};function _T(e,t){fT.image.data.set([t.x,t.y,t.z,t.radius,t.r,t.g,t.b,t.kind,t.nx,t.nz,t.area,0],e*12)}function vT(e){let t=[];for(let n=0;n<e.lights.length;n+=8){let[r,i,a,o,s,c,l,u]=e.lights.subarray(n,n+8),d=Math.max(o,s,c)*.42;t.push({x:r+e.grid.tx*256,y:i,z:a+e.grid.tz*256,r:(o*.58+d)*aT,g:(s*.58+d)*aT,b:(c*.58+d)*aT,radius:l*1.4,kind:u===d9.street?u:d9.christmas,nx:0,nz:0,area:0,late:u===d9.late})}return t}function yT(e,t){let n=e.group.children.find(e=>e instanceof gu&&e.name===`glass`);if(!n)return[];let r=n.geometry,i=r.getAttribute(`position`),a=r.getAttribute(`normal`),o=r.getAttribute(`data`),s=r.index,c=new Map,l=new U,u=new U,d=new U,f=new U;for(let e=0;e<s.count;e+=3){let t=s.getX(e),n=o.getX(t),r=Math.round(o.getW(t));if(!hT[r]||Math.abs(a.getY(t))>.3)continue;l.fromBufferAttribute(i,t),u.fromBufferAttribute(i,s.getX(e+1)).sub(l),d.fromBufferAttribute(i,s.getX(e+2)).sub(l),f.copy(l).addScaledVector(u,1/3).addScaledVector(d,1/3);let p=u.cross(d).length()/2,m=((Math.round(n*1e4)*32+Math.round(a.getX(t)*10)+10)*32+Math.round(a.getZ(t)*10)+10)*256+Math.round(l.y/3)+64,h=c.get(m);h?(h.x+=f.x*p,h.y+=f.y*p,h.z+=f.z*p,h.area+=p):c.set(m,{x:f.x*p,y:f.y*p,z:f.z*p,radius:r===m9.shop||r===m9.cafe?14:9,kind:d9.window,nx:a.getX(t),nz:a.getZ(t),area:p,seed:n,glass:r})}let p=[];for(let n of c.values()){let r=n.x/n.area+n.nx*.05+e.grid.tx*256,i=n.y/n.area,a=n.z/n.area+n.nz*.05+e.grid.tz*256;n.area>.7&&i-t(r+n.nx,a+n.nz)<3.2&&p.push({...n,x:r,y:i,z:a})}return p}var bT=`./tex/`,xT;async function ST(e){return createImageBitmap(await(await c7(bT+e)).blob())}async function CT(e,t,n){xT??=c7(`${bT}index.json`).then(e=>e.json());let r=await xT,i=t*t*4,a=new Uint8Array(i*e.length),s=new Uint8Array(i*e.length),c=new OffscreenCanvas(t,t).getContext(`2d`,{willReadFrequently:!0}),l=(e,n,r,i)=>(c.drawImage(e,n,r,i,i,0,0,t,t),c.getImageData(0,0,t,t).data);await Promise.all(e.map(async(e,n)=>{let[r,o]=await Promise.all([ST(`${e}_c.webp`),ST(`${e}_d.webp`)]),c=o.width/2,u=(e,r,a,o)=>{for(let s=0;s<t;s++)for(let c=0,l=s*t*4,u=n*i+(t-1-s)*t*4+o;c<t;c++,l+=4,u+=4)for(let t=0;t<a;t++)r[u+t]=e[l+t]};u(l(r,0,0,r.width),a,3,0),u(l(o,c,c,c),a,1,3),u(l(o,0,0,c),s,1,0),u(l(o,c,0,c),s,1,1),u(l(o,0,c,c),s,1,2),r.close(),o.close()}));let u=(r,i)=>{let a=new Ei(r,t,t,e.length);return a.format=P,a.colorSpace=i,a.wrapS=a.wrapT=o,a.minFilter=_,a.magFilter=m,a.generateMipmaps=!0,a.anisotropy=n,a.needsUpdate=!0,a};return{color:u(a,nn),detail:u(s,``),layers:e.map(e=>r[e])}}var wT=[`asphalt`,`tile30`,`herring`,`clinker`,`grass`,`soil`,`leaf`,`gravel`,`slab`,`hedge`],TT=[`brick`,`oldBrick`,`plaster`,`concrete`,`metal`,`wood`,`stone`,`darkBrick`],ET=[`bitumen`,`pantile`,`concreteTile`,`slate`,`sheetRoof`,`gravel`,`solar`,`grass`],eE={mix:0,tiles:1,laid:2,setts:3,slabs:4},tE={asphalt:[`asphalt`,`mix`,0,.5,1],redbike:[`asphalt`,`mix`,0,.45,.8],brickroad:[`herring`,`laid`,45,.5,.8],sidewalk:[`tile30`,`tiles`,0,.45,.7],pedzone:[`herring`,`laid`,45,.5,.65],parking:[`herring`,`laid`,0,.5,.9],grass:[`grass`,`mix`,0,.3,.25],shrub:[`leaf`,`mix`,0,.45,0],forest:[`leaf`,`mix`,0,.45,.15],dirt:[`soil`,`mix`,0,.6,.9],gravel:[`gravel`,`mix`,0,.5,.4],yard:[`tile30`,`tiles`,0,.45,.5],water:[`slab`,`mix`,0,0,0],concrete:[`slab`,`mix`,0,.5,.9],field:[`grass`,`mix`,0,.3,.5],building:[`slab`,`mix`,0,.5,.3],platform:[`tile30`,`tiles`,0,.45,.5],buslane:[`slab`,`mix`,0,.5,.8],driveway:[`clinker`,`laid`,0,.5,.6],bank:[`grass`,`mix`,0,.3,0],setts:[`slab`,`setts`,0,.45,.5],spray:[`slab`,`slabs`,0,.3,1]},nE=e=>e.toFixed(5),rE=e=>`vec4[${e.length}](${e.map(e=>`vec4(${e.map(nE).join(`,`)})`).join(`,`)})`,iE=e=>`
const vec2 SIZE[${e.layers.length}] = vec2[${e.layers.length}](${e.layers.map(e=>`vec2(${nE(e.size[0])},${nE(e.size[1])})`).join(`,`)});
const vec3 MEAN[${e.layers.length}] = vec3[${e.layers.length}](${e.layers.map(e=>`vec3(${e.mean.map(nE).join(`,`)})`).join(`,`)});`,aE=`
if ((uView > 0 && uView < 19) || uView > 20) {
  vec3 world = (vec4(s.n, 0.0) * viewMatrix).xyz, v = vec3(0.0);
  if (uView == 1) v = s.color;
  else if (uView == 2) v = world * 0.5 + 0.5;
  else if (uView == 3) v = vec3(s.rough);
  else if (uView == 4) v = vec3(s.metal);
  else if (uView == 5) v = vec3(s.ao);
  else if (uView == 6) v = vec3(s.moist);
  else if (uView == 7) v = s.note.rgb;
  else if (uView == 8) v = vec3(s.note.a);
  // Slope ten times as steep as it is, to see how single stones lie.
  else if (uView == 9) v = vec3(world.x, -world.z, 0.0) * 5.0 + 0.5;
  else if (uView == 10) v = reflectedLight.directDiffuse;
  else if (uView == 11) v = reflectedLight.directSpecular;
  else if (uView == 12) v = reflectedLight.indirectDiffuse;
  else if (uView == 13) v = reflectedLight.indirectSpecular;
  else if (uView == 14) v = reflectedLight.directDiffuse + reflectedLight.directSpecular;
  else if (uView == 15) v = reflectedLight.indirectDiffuse + reflectedLight.indirectSpecular;
  else if (uView == 18) v = vec3(skyDebug);
  else if (uView == 21) v = vec3(1.0);
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
  else if (uView == 22) v = vec3(getShadow(directionalShadowMap[0], directionalLightShadows[0].shadowMapSize, directionalLightShadows[0].shadowIntensity, directionalLightShadows[0].shadowBias, directionalLightShadows[0].shadowRadius, vDirectionalShadowCoord[0]));
#endif
  gl_FragColor = vec4(v, uView == 16 ? gl_FragColor.a : 1.0);
}
`,oE=`
varying vec4 vData;
varying vec2 vMetric;
varying vec3 vPos;
/** Place within the tile, and where the tile lies: seven kilometres from the middle of town a float no longer holds the width of a joint. */
varying vec3 vNear;
flat varying vec2 vHome;
uniform float uTime, uWet, uRain, uNight;
uniform vec2 uWind;
uniform int uView;
${Cw}
${Sw}

float spread(vec3 n) {
  vec3 x = dFdx(n), y = dFdy(n);
  return min(0.5 * (dot(x, x) + dot(y, y)), 0.2);
}

/** cavity dims direct light in joints; mirror = how much of the slope bends the picture in it; moist and note only feed the debug views */
struct Surface { vec3 color; vec3 n; float rough; float metal; float ao; vec3 glow; float cavity; float mirror; float moist; vec4 note; };
struct Texel { vec3 c; float h; vec3 n; float r; };
#ifdef LAYERS
uniform sampler2DArray uColorMap, uDetailMap;
Texel texel(float layer, vec2 uv, vec2 gx, vec2 gy) {
  vec4 a = textureGrad(uColorMap, vec3(uv, layer), gx, gy);
  vec4 b = textureGrad(uDetailMap, vec3(uv, layer), gx, gy);
  vec2 n = b.xy * 2.0 - 1.0;
  return Texel(a.rgb, a.a, vec3(n, sqrt(max(0.05, 1.0 - dot(n, n)))), b.z);
}
Texel blend(Texel a, Texel b, float t) {
  return Texel(mix(a.c, b.c, t), mix(a.h, b.h, t), mix(a.n, b.n, t), mix(a.r, b.r, t));
}
/** Two copies shifted by a hash that changes slowly over the ground, so no patch comes back at a regular distance. */
Texel shuffled(float layer, vec2 uv, vec2 p) {
  vec2 gx = dFdx(uv), gy = dFdy(uv);
  float k = vnoise(p * 0.27) * 8.0;
  float i = floor(k), t = fract(k);
  Texel a = texel(layer, uv + h22(vec2(i, 3.7)), gx, gy);
  Texel b = texel(layer, uv + h22(vec2(i + 1.0, 3.7)), gx, gy);
  return blend(a, b, smoothstep(0.25, 0.75, t - 0.35 * (a.h - b.h)));
}
#endif
/** Vertex colour is the average albedo the surface should end up with; pure white means the material's own colour. */
vec3 tinted(vec3 tex, vec3 mean, vec3 target) {
  float own = step(0.97, min(target.r, min(target.g, target.b)));
  return mix(tex / mean * target, tex, own);
}
mat3 metricFrame(vec3 eye, vec3 N, vec2 uv) {
  vec3 q0 = dFdx(eye), q1 = dFdy(eye);
  vec2 s = dFdx(uv), t = dFdy(uv);
  vec3 q1p = cross(q1, N), q0p = cross(N, q0);
  vec3 T = q1p * s.x + q0p * t.x, B = q1p * s.y + q0p * t.y;
  float d = max(dot(T, T), dot(B, B));
  // Pixels at the edge of a mesh can have derivatives next to zero, whose inverse root overflows.
  float k = d < 1e-14 ? 0.0 : inversesqrt(d);
  return mat3(T * k, B * k, N);
}
/** Rings of raindrops on standing water, as a slope. */
vec2 ripples(vec2 p, float rain) {
  vec2 sum = vec2(0.0);
  for (int l = 0; l < 2; l++) {
    vec2 q = p * (3.1 + float(l) * 1.7) + float(l) * 17.3, cell = floor(q);
    float clock = uTime * 1.3 + h12(cell + float(l) * 9.0), age = fract(clock);
    vec2 to = q - cell - 0.5 - (h22(cell + floor(clock)) - 0.5) * 0.5;
    float d = length(to), ring = d - age * 0.42;
    float on = step(h12(cell + floor(clock) * 1.7), rain * 1.6);
    sum += on * normalize(to + 1e-4) * sin(ring * 60.0) * exp(-ring * ring * 420.0) * (1.0 - age);
  }
  // The ground is in the map itself; the slack keeps it from sheltering its own puddles.
  return sum * open(vPos + vec3(0.0, 0.4, 0.0));
}
`;function sE(e,t,n={}){let r=new a_({vertexColors:!0,shadowSide:2,...n});return r.name=e,r.customProgramCacheKey=()=>`almelo-${e}`,r.onBeforeCompile=e=>{Object.assign(e.uniforms,_w,t.uniforms),t.layers&&(e.uniforms.uColorMap={value:t.layers.color},e.uniforms.uDetailMap={value:t.layers.detail}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 data;
varying vec4 vData;
varying vec2 vMetric;
varying vec3 vPos;
varying vec3 vNear;
flat varying vec2 vHome;
${t.corners?`varying vec2 vCorner;`:``}
${t.sway?`uniform float uTime; uniform vec2 uWind;`:``}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vData = data;
vMetric = uv;
${t.corners?`vCorner = data.w < 0.5 ? vec2(0.5) : vec2(mod(data.w - 1.0, 3.0), floor((data.w - 0.5) / 3.0)) * 0.5;`:``}
${t.sway?`transformed.xz += uWind * 0.006 * data.${t.sway} * (sin(uTime * 2.3 + position.x * 1.7 + position.z * 2.1 + data.y * 6.28) + 0.5 * sin(uTime * 5.1 + position.y * 4.0));`:``}
vPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
vNear = mat3(modelMatrix) * transformed;
vHome = modelMatrix[3].xz;`),e.fragmentShader=e.fragmentShader.replace(`#include <color_pars_fragment>`,`#include <color_pars_fragment>
${t.layers?`#define LAYERS
${iE(t.layers)}`:``}
${oE}
${t.mirror===void 0&&!t.layers?``:xw}
${t.surface}`).replace(`#include <map_fragment>`,`
Surface s = Surface(vec3(0.5), normalize(vNormal), 0.8, 0.0, 1.0, vec3(0.0), 1.0, ${nE(t.mirror??1)}, 0.0, vec4(0.0));
surface(s, -vViewPosition, normalize(vNormal));
// Clay shows whether light alone makes the shapes; the flat one also leaves out what only the shader draws.
if (uView == 19 || uView == 20) { s.color = vec3(0.45); s.rough = 0.9; s.metal = 0.0; s.moist = 0.0; s.glow *= 0.3; if (uView == 20) { s.n = normalize(vNormal); s.ao = 1.0; s.cavity = 1.0; } }
diffuseColor.rgb = s.color;`).replace(`#include <color_fragment>`,``).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = s.rough;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = s.metal;`).replace(`#include <normal_fragment_maps>`,`normal = s.n;`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance = s.glow;`).replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>
${t.mirror===void 0?``:`if (material.roughness < 0.55) {
  // The boost for lamp light on walls does not belong in a mirror of the sky: where the trace ends it would turn pale. Eased in, so a drying puddle shows no rim.
  #ifdef USE_ENVMAP
  radiance /= mix(max(envMapIntensity, 1.0), 1.0, smoothstep(0.35, 0.55, material.roughness));
  #endif
  vec4 image = traced(geometryPosition, normalize(mix(normalize(vNormal), s.n, s.mirror)), material.roughness, ${t.steady??!1});
  radiance = mix(radiance, image.rgb, image.a);
}`}`).replace(`#include <aomap_fragment>`,`
reflectedLight.directDiffuse *= s.cavity;
reflectedLight.directSpecular *= s.cavity;
reflectedLight.indirectDiffuse *= s.ao;
reflectedLight.indirectSpecular *= mix(s.ao, 1.0, 0.3);`).replace(`#include <opaque_fragment>`,`#include <opaque_fragment>
#ifdef OPAQUE
// Alpha says how much of this light came straight from the sun or a lamp: 1 for none, which is also what every other material writes.
float straight = dot(reflectedLight.directDiffuse + reflectedLight.directSpecular, vec3(0.3333));
gl_FragColor.a = 1.0 - 0.5 * straight / max(dot(outgoingLight, vec3(0.3333)), 1e-4);
#endif
${aE}`)},r}var cE=`
/** Water fills the pores (darker, more saturated) and then lies as a film on top (smoother). */
void soak(inout Surface s, float amount, float porous) {
  s.color *= mix(vec3(1.0), pow(max(s.color, 1e-4), vec3(0.25)) * 0.95, amount * porous * 1.25);
  s.rough = mix(s.rough, s.rough * 0.18 + 0.05, smoothstep(0.28, 0.75, amount) * (1.0 - porous * 0.25));
}
`,lE=`
uniform vec4 uBrick;
/** 0 = herringbone (keper at 45 degrees to the road, elleboog along it), 1 = running (halfsteens), 2 = pairs that turn (blok); number of the first stone; size; joint; width of the worn edge; its drop; largest tilt; how round the top is */
struct Bond { int kind; vec2 base; vec2 size; float gap; float rim; float drop; float tilt; float bulge; };
/** at is measured from the middle, x along the stone; turn = cosine and sine of the stone in its bond */
struct Stone { vec2 id; vec2 at; vec2 turn; };
Stone stoneAt(vec2 q, Bond b) {
  if (b.kind == 0) {
    // Bricks twice as long as wide step one width sideways per row: of every four cells two lie flat and two stand up.
    vec2 c = q / b.size.y, i = floor(c);
    float r = mod(i.x - i.y, 4.0);
    if (r < 2.0) {
      vec2 id = vec2(i.x - r, i.y);
      return Stone(id + b.base, (c - id - vec2(1.0, 0.5)) * b.size.y, vec2(1.0, 0.0));
    }
    vec2 id = vec2(i.x, r < 2.5 ? i.y - 1.0 : i.y), d = (c - id - vec2(0.5, 1.0)) * b.size.y;
    return Stone(id + b.base + 0.5, vec2(d.y, -d.x), vec2(0.0, 1.0));
  }
  if (b.kind == 2) {
    vec2 c = q / b.size.y, cell = floor(c * 0.5), d = c - cell * 2.0;
    if (mod(cell.x + cell.y, 2.0) < 0.5) {
      float n = step(1.0, d.y);
      return Stone(cell * 2.0 + vec2(0.0, n) + b.base, (d - vec2(1.0, n + 0.5)) * b.size.y, vec2(1.0, 0.0));
    }
    float n = step(1.0, d.x);
    d = (d - vec2(n + 0.5, 1.0)) * b.size.y;
    return Stone(cell * 2.0 + vec2(n, 0.0) + b.base + 0.5, vec2(d.y, -d.x), vec2(0.0, 1.0));
  }
  float row = floor(q.y / b.size.y), x = q.x / b.size.x + 0.5 * mod(row, 2.0) + (b.bulge > 0.05 ? 0.3 * h12(vec2(row + b.base.y, 5.0)) : 0.0), col = floor(x);
  return Stone(vec2(col, row) + b.base, vec2((x - col - 0.5) * b.size.x, q.y - (row + 0.5) * b.size.y), vec2(1.0, 0.0));
}
/** How far the sand in the joints lies below the edge of the stones; rain and sweepers take more away in one place than in another. */
float bed = 0.004;
/** Height in metres against the average top, the slope of the worn edge, and the distance to the edge (positive in the joint). */
float profile(Stone k, Bond b, vec2 r1, vec2 r2, out vec2 lean, out float gap) {
  float wear = b.rim * (0.7 + 0.8 * r1.y), corner = b.rim * 1.3;
  // No two are cut alike, and the layer never put them quite straight.
  vec2 room = b.size * 0.5 - b.gap * (0.35 + 0.35 * r2) - corner, at = k.at + (r1 - 0.5) * b.gap * 0.4;
  at += (vec2(vnoise(k.at.yx * 75.0 + r1 * 40.0), vnoise(k.at * 75.0 + r2 * 40.0)) - 0.5) * b.rim * 0.5;
  vec2 e = abs(at) - room, o = max(e, 0.0);
  float len = length(o);
  gap = len + min(max(e.x, e.y), 0.0) - corner;
  // One in eight has lost a corner.
  float luck = fract(r1.x * 7.31 + r2.x * 5.17);
  if (luck > 0.875) gap = max(gap, dot(at * vec2(r1.y < 0.5 ? -1.0 : 1.0, r2.y < 0.5 ? -1.0 : 1.0) - room - corner, vec2(0.7071)) + 0.006 + 0.09 * (luck - 0.875));
  vec2 way = len > 1e-5 ? o / len : e.x > e.y ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  float t = clamp(1.0 + gap / wear, 0.0, 1.0);
  lean = sign(at) * way * 2.0 * t * b.drop / wear * step(gap, 0.0);
  // One in thirty has sunk or come up.
  float lie = (r2.x - 0.5) * 0.003 - (step(0.97, r1.x) - step(0.985, r2.y)) * 0.003;
  return lie - b.drop * t * t - (gap > 0.0 ? bed : 0.0);
}
/** Follows the ray into the joints, so near bricks have sides. */
vec2 sunk(vec2 q, Bond b, vec2 way, float amount) {
  float deep = (b.drop + bed) * amount, near = 0.0, far = deep;
  // Five steps find the side of the brick, three halvings put the hit on it to a quarter of a millimetre; without those the side shows its steps.
  for (int i = 1; i <= 8; i++) {
    bool walking = far == deep && i <= 5;
    float d = walking ? deep * float(i) / 5.0 : 0.5 * (near + far), gap;
    vec2 at = q + way * d, lean;
    Stone k = stoneAt(at, b);
    if (-profile(k, b, h22(k.id * 1.37 + 3.1), h22(k.id * 2.11 + 41.7), lean, gap) * amount < d) far = min(d, deep * 0.9999);
    else near = d;
    if (i >= 5 && far == deep) break;
  }
  return q + way * far;
}
vec2 hollow(vec2 p) {
  const float e = 0.35;
  float a = vnoise(p);
  return vec2(vnoise(p + vec2(e, 0.0)) - a, vnoise(p + vec2(0.0, e)) - a) / e;
}
`,uE=`
${cE}

uniform highp sampler2D uWalls;
/** Share of the pixel that lies in a joint of width w at distance d from its middle; units repeat every p metres. */
float jointed(float d, float w, float p, float foot) {
  float c = clamp((0.5 * (w + foot) - d) / max(foot, 0.0015), 0.0, 1.0) * min(1.0, w / max(foot, 1e-4));
  return mix(c, w / p, smoothstep(0.35 * p, 0.9 * p, foot));
}
struct Unit { vec2 at; vec2 size; vec2 id; };
/** The unit of the bond that p lies in: place within it, its size and its number. Only what the Dutch bonds are made of: courses of stretchers and heads. */
Unit unitAt(vec2 p, vec2 b, int bond) {
  if (bond == ${sS.upright}) return Unit(mod(p, b), b, floor(p / b));
  float row = floor(p.y / b.y), y = p.y - row * b.y, head = 0.5 * b.x, x = p.x;
  if (bond == ${sS.stack}) return Unit(vec2(mod(x, b.x), y), b, vec2(floor(x / b.x), row));
  if (bond == ${sS.half}) { x += 0.5 * b.x * mod(row, 2.0); return Unit(vec2(mod(x, b.x), y), b, vec2(floor(x / b.x), row)); }
  if (bond == ${sS.cross} || bond == ${sS.english}) {
    if (mod(row, 2.0) > 0.5) { x += 0.25 * b.x; return Unit(vec2(mod(x, head), y), vec2(head, b.y), vec2(floor(x / head) + 0.5, row)); }
    x += bond == ${sS.cross} ? 0.5 * b.x * mod(row * 0.5, 2.0) : 0.0;
    return Unit(vec2(mod(x, b.x), y), b, vec2(floor(x / b.x), row));
  }
  // A number of stretchers and one head; wild bond draws the shift of every course.
  float n = bond == ${sS.flemish} ? 1.0 : bond == ${sS.chain} ? 2.0 : 1.0 + floor(3.0 * h12(vec2(row, 5.1)));
  float span = n * b.x + head;
  x += bond == ${sS.wild} ? span * h12(vec2(row, 1.7)) : 0.5 * span * mod(row, 2.0);
  float k = floor(x / span), u = x - k * span;
  if (u > n * b.x) return Unit(vec2(u - n * b.x, y), vec2(head, b.y), vec2(k * 4.0 + 3.5, row));
  return Unit(vec2(mod(u, b.x), y), b, vec2(k * 4.0 + floor(u / b.x), row));
}
/** Fills colour, relief and roughness of a wall; returns how readily it takes up water. way is how far the eye moves along the wall for every metre it goes in. */
float laid(inout Surface s, int row, vec2 m, vec3 target, float seed, bool stacked, vec2 way, out vec3 n) {
  vec4 a = texelFetch(uWalls, ivec2(0, row), 0), b = texelFetch(uWalls, ivec2(1, row), 0), c = texelFetch(uWalls, ivec2(2, row), 0), d = texelFetch(uWalls, ivec2(3, row), 0);
  int mode = int(a.x + 0.5);
  float joint = b.x, relief = b.y, spreading = b.w, porous = texelFetch(uWalls, ivec2(4, row), 0).x, follow = texelFetch(uWalls, ivec2(4, row), 0).y;
  vec2 gx = dFdx(m), gy = dFdy(m);
  float foot = max(length(gx), length(gy));
  vec3 gap = follow > 0.0 ? target * follow : c.rgb;
  vec2 lift = vec2(0.0);
  s.rough = b.z;
  s.metal = d.a;
  s.ao = 1.0;
  s.color = target;
  // Grain of fired clay, sand and cement: the concrete scan at three scales of size, turned per material so two walls never share it.
  vec2 g = vec2(m.x + 0.37 * m.y, m.y - 0.29 * m.x) / SIZE[3] * (mode == ${cS.render} ? 0.9 : 2.7) + seed * 5.0;
  vec2 ggx = vec2(gx.x + 0.37 * gx.y, gx.y - 0.29 * gx.x) / SIZE[3] * 2.7, ggy = vec2(gy.x + 0.37 * gy.y, gy.y - 0.29 * gy.x) / SIZE[3] * 2.7;
  Texel t = texel(3.0, g, ggx, ggy);
  float grain = dot(t.c, vec3(0.333)) / dot(MEAN[3], vec3(0.333));
  if (mode == ${cS.masonry} || mode == ${cS.panels} || mode == ${cS.cast} || mode == ${cS.boards}) {
    int bond = mode == ${cS.masonry} && !stacked ? int(a.y + 0.5) : mode == ${cS.boards} ? ${sS.half} : ${sS.stack};
    Unit u = unitAt(m, a.zw, bond);
    // A joint is a straight groove, so one step is enough: where the eye meets its bottom, or the side of the brick that is in the way.
    float flank = 0.0;
    bool across = false;
    way *= 1.0 - smoothstep(0.0008, 0.0022, foot);
    if (mode == ${cS.masonry} && way != vec2(0.0)) {
      vec2 e = min(u.at, u.size - u.at) + (vnoise(m * 34.0) - 0.5) * joint * relief * 0.7;
      if (min(e.x, e.y) < 0.5 * joint) {
        across = e.x < 0.5 * joint;
        m += way * 0.009 * relief;
        u = unitAt(m, a.zw, bond);
        e = min(u.at, u.size - u.at);
        flank = smoothstep(-0.5, 0.5, (min(e.x, e.y) - 0.5 * joint) / max(foot, 1e-4));
        // Thinner than a few pixels it would break up into dashes.
        flank *= smoothstep(1.5, 4.0, (across ? abs(way.x) : abs(way.y)) * 0.009 * relief / max(foot, 1e-4));
      }
    }
    vec2 r = h22(u.id * vec2(1.37, 2.11) + floor(seed * 91.0)), q = h22(u.id * vec2(3.31, 1.73) + 17.0);
    float seen = 1.0 - smoothstep(0.25, 0.8, foot / u.size.y);
    // Hand-made stones are not quite level nor all the same size.
    vec2 wob = mode == ${cS.masonry} ? (vnoise(m * 34.0) - 0.5) * joint * relief * vec2(0.7) : vec2(0.0);
    vec2 edge = min(u.at, u.size - u.at) + wob;
    float gaps = max(jointed(edge.x, joint, u.size.x, foot), jointed(edge.y, joint, u.size.y, foot));
    // One brick in nine of an uneven kind has lost a corner.
    if (mode == ${cS.masonry} && q.x > 0.89) {
      vec2 corner = vec2(q.y < 0.5 ? u.at.x : u.size.x - u.at.x, r.x < 0.5 ? u.at.y : u.size.y - u.at.y);
      gaps = max(gaps, relief * clamp((joint + 0.006 + 0.13 * (q.x - 0.89) + 0.012 * (vnoise(m * 160.0) - 0.5) - corner.x - corner.y) / max(foot, 0.0015), 0.0, 1.0) * seen);
    }
    gaps *= 1.0 - flank;
    if (mode == ${cS.boards}) gaps = max(jointed(edge.y, joint, u.size.y, foot), 0.5 * jointed(edge.x, 0.002, u.size.x, foot));
    float odd = mix(c.a, step(r.y, c.a), seen);
    vec3 face = target * (1.0 + spreading * 2.0 * (r.x - 0.5) * seen) * mix(vec3(1.0), d.rgb, odd);
    if (mode == ${cS.masonry}) face *= 1.0 + vec3(0.45, 0.0, -0.45) * (q.y - 0.5) * spreading * seen;
    // The share of odd stones is part of the colour that was read, so it may not shift the average.
    face /= mix(vec3(1.0), d.rgb, c.a);
    face *= mix(1.0, grain, (mode == ${cS.panels} ? 0.12 : 0.55) * (0.35 + relief * 0.65));
    // Where single stones are too small to tell apart, groups of them still differ: patches of a few pixels, a size larger at every doubling of the distance.
    if (mode == ${cS.masonry} && seen < 1.0) {
      float lod = max(0.0, log2(foot / a.w * 2.2)), whole = floor(lod), k = a.w * exp2(whole);
      vec2 fine = vec2(max(a.z, 1.5 * k), k), wide = vec2(max(a.z, 3.0 * k), 2.0 * k);
      float patchy = mix((vnoise(m / fine + seed * 13.0) - 0.5) * pow(0.8, whole), (vnoise(m / wide + seed * 13.0) - 0.5) * pow(0.8, whole + 1.0), lod - whole);
      float differ = 0.58 * spreading + sqrt(c.a * (1.0 - c.a)) * abs(1.0 - dot(d.rgb, vec3(0.333)));
      face *= 1.0 + 7.0 * differ * patchy * (1.0 - seen);
    }
    // Sand and soot in the pores of single stones.
    if (mode == ${cS.masonry}) face *= 1.0 - 0.22 * relief * seen * smoothstep(0.55, 0.85, vnoise(m * vec2(60.0, 90.0) + r * 40.0));
    s.color = mix(face, gap * (0.75 + 0.5 * grain * 0.5), gaps);
    s.metal *= 1.0 - gaps;
    s.rough = clamp(b.z + (q.x - 0.5) * 0.12 * seen + 0.08 * (grain - 1.0), 0.12, 1.0);
    s.ao = 1.0 - max(gaps * (0.25 + 0.35 * relief), 0.35 * flank) * mix(0.6, 1.0, seen);
    s.color *= 1.0 - 0.25 * flank;
    float fine = 1.0 - smoothstep(0.002, 0.012, foot), rim = 0.5 * joint + 0.007;
    vec2 side = sign(u.at - 0.5 * u.size), slope = (1.0 - smoothstep(vec2(0.5 * joint), vec2(rim), edge)) * step(vec2(0.0), edge);
    // The side of a brick is one plane that faces the joint.
    slope = mix(slope, across ? vec2(1.2, 0.0) : vec2(0.0, 1.2), flank);
    // Rounded arrises into the joint, and every stone a trifle askew: that is what low sun picks out.
    lift = side * slope * (0.3 + 0.7 * relief) * fine + (q - 0.5) * (mode == ${cS.masonry} ? 0.07 : 0.015) * relief * seen * (1.0 - gaps);
    if (mode == ${cS.boards}) { float w = vnoise(vec2(m.x * 2.0, m.y * 130.0) + r * 60.0); s.color *= mix(1.0, 0.82 + 0.36 * w, relief * fine * step(0.05, spreading)); }
    if (mode == ${cS.cast}) {
      // Two holes of the formwork ties per lift.
      vec2 tie = abs(u.at - vec2(u.size.x * 0.5, u.size.y * 0.5)) - vec2(u.size.x * 0.25, 0.0);
      float ring = length(tie);
      s.color *= 1.0 - 0.5 * relief * (1.0 - smoothstep(0.011, 0.011 + max(foot, 0.002), ring));
      s.color *= 0.9 + 0.2 * vnoise(m * vec2(0.8, 2.3) + r * 7.0);
    }
    lift += t.n.xy * (mode == ${cS.panels} ? 0.04 : 0.22) * relief;
  } else if (mode == ${cS.planks} || mode == ${cS.sheet}) {
    float w = mode == ${cS.sheet} ? a.z : a.w, id = floor(m.x / w), x = m.x - id * w, e = min(x, w - x), r = h12(vec2(id, 3.0 + floor(seed * 91.0)));
    float gaps = jointed(e, joint, w, foot), seen = 1.0 - smoothstep(0.25, 0.8, foot / w), fine = 1.0 - smoothstep(0.004, 0.03, foot);
    s.color = target * (1.0 + spreading * 2.0 * (r - 0.5) * seen);
    if (mode == ${cS.planks}) {
      s.color *= mix(1.0, (0.8 + 0.4 * vnoise(vec2(m.x * 130.0, m.y * 2.0) + r * 60.0)) * mix(1.0, grain, 0.3), relief * fine);
      s.color = mix(s.color, gap, gaps);
      lift.x = sign(x - 0.5 * w) * (1.0 - smoothstep(0.5 * joint, 0.5 * joint + 0.006, e)) * 0.7 * fine;
    } else {
      // Ribs of folded steel: a flat trough, a slope of a few centimetres, a flat crown.
      float k = smoothstep(0.24 * w, 0.32 * w, e);
      s.color *= mix(1.0 - 0.18 * relief * (1.0 - k), 1.0 - 0.1 * relief, 1.0 - seen);
      lift.x = sign(x - 0.5 * w) * step(0.24 * w, e) * step(e, 0.32 * w) * -0.75 * relief * seen;
      if (relief < 0.8) { s.color = mix(target * (1.0 + spreading * 2.0 * (r - 0.5) * seen), s.color * 0.6, gaps); lift.x = sign(x - 0.5 * w) * (1.0 - smoothstep(0.0, joint, e)) * -0.5 * seen; }
    }
    s.ao = 1.0 - 0.45 * gaps;
    lift += t.n.xy * 0.05;
  } else if (mode == ${cS.pebble}) {
    vec2 p = m / a.zw, i = floor(p), f0 = fract(p);
    float near = 9.0;
    vec2 to = vec2(0.0), who = i;
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
      vec2 o = vec2(float(x), float(y)), e = o + 0.15 + 0.7 * h22(i + o) - f0;
      float l = dot(e, e);
      if (l < near) { near = l; to = e; who = i + o; }
    }
    float seen = 1.0 - smoothstep(0.3, 1.1, foot / a.z), stone = 1.0 - smoothstep(0.16, 0.3, near);
    vec2 r = h22(who * 1.7 + 9.0);
    vec3 pebble = target * (1.0 + spreading * 2.0 * (r.x - 0.5)) * mix(vec3(1.0), vec3(1.12, 1.0, 0.86), r.y);
    s.color = mix(target, mix(gap * 0.75, pebble, stone), seen) * mix(1.0, grain, 0.4);
    s.ao = mix(0.92, 0.6 + 0.4 * stone, seen);
    lift = -to * 1.1 * stone * seen * (1.0 - smoothstep(0.004, 0.012, foot));
  } else {
    // Render: trowel marks and sand. Its colour is even; what shows is light along the wall.
    float fine = 1.0 - smoothstep(0.003, 0.02, foot);
    s.color *= mix(1.0, grain, 0.1 + 0.25 * relief) * (1.0 + 0.05 * (vnoise(m * 1.9 + seed * 7.0) - 0.5));
    vec2 k = m * 210.0;
    lift = t.n.xy * (0.1 + 0.5 * relief) + (vec2(vnoise(k), vnoise(k + 31.0)) - 0.5) * relief * 0.9 * fine;
    s.rough = clamp(b.z + 0.1 * (grain - 1.0), 0.3, 1.0);
    // Render shrinks and the house settles: on three houses in ten a few hair cracks wander over the wall, mostly upwards.
    if (mode == ${cS.render} && h12(vec2(floor(seed * 911.0), 3.0)) > 0.7) {
      vec2 w = m * vec2(0.75, 0.32) + 0.16 * vec2(vnoise(m * 2.7), vnoise(m * 2.7 + 19.0)) + 0.03 * vec2(vnoise(m * 14.0), 0.0) + seed * 57.0;
      float v = vnoise(w), steep = length(vec2(vnoise(w + vec2(0.02, 0.0)) - v, vnoise(w + vec2(0.0, 0.02)) - v) * vec2(37.5, 16.0));
      float line = abs(v - 0.5) / max(steep, 0.05), width = 0.0011;
      float crack = clamp(0.5 + (width - line) / max(foot, 0.0008), 0.0, 1.0) * min(1.0, width * 2.0 / max(foot, 1e-4)) * smoothstep(0.5, 0.66, vnoise(m * 0.45 + seed * 23.0)) * smoothstep(0.12, 0.35, steep);
      s.color *= 1.0 - 0.6 * crack;
      s.ao *= 1.0 - 0.4 * crack;
    }
  }
  n = normalize(vec3(lift, 1.0));
  return porous;
}

void surface(inout Surface s, vec3 eye, vec3 N) {
  int id = int(vData.x + 0.5), kind = min(id, 7);
  bool made = id >= ${ES}, masonry = !made && (kind < 2 || kind == 7);
  bool stacked = vData.y < 0.0;
  float seed = abs(vData.y), grime = vData.z, above = max(vData.w, 0.0);
  // Neighbours start elsewhere in the scan. Whole pairs of courses keep the bond running through.
  vec2 m = vMetric + vec2(seed * 37.0, floor(seed * 40.0) * 0.124);
  vec2 uv = m / SIZE[kind];
  Texel t = Texel(vec3(0.5), 1.0, vec3(0.0, 0.0, 1.0), 0.8);
  const vec3 LUMA = vec3(0.2126, 0.7152, 0.0722);
  if (made) kind = 3;
  else if (kind == 2 || kind == 3) t = shuffled(float(kind), uv, m);
  else {
    t = texel(float(kind), uv, dFdx(uv), dFdy(uv));
    // Stains larger than a few bricks come back with every repeat and draw a grid on long walls. The noise below replaces them.
    // Far away the scan itself is as blurred as this; dividing by more than it still shows would print the stains in reverse.
    float size = log2(float(textureSize(uColorMap, 0).x));
    vec2 ex = dFdx(uv), ey = dFdy(uv);
    vec3 stain = textureLod(uColorMap, vec3(uv, float(kind)), size + max(-2.0, 0.5 * log2(max(dot(ex, ex), dot(ey, ey)) + 1e-12))).rgb;
    t.c *= mix(1.0, dot(MEAN[kind], LUMA) / max(dot(stain, LUMA), 0.01), 0.85);
  }
  // Dividing by a red mean turns grey mortar cyan and light bricks orange, so most of the variation is kept in brightness only, and on yellow or grey brick nearly all.
  if (masonry) t.c = MEAN[kind] * mix(vec3(dot(t.c, LUMA) / dot(MEAN[kind], LUMA)), t.c / MEAN[kind], 0.1 + 0.35 * smoothstep(1.2, 2.0, vColor.r / max(vColor.g, 0.001)));
  // Cladding is sawn into slabs and polished; the scan is of a rubble wall and only lends its grain.
  if (kind == 6) {
    const vec2 SLAB = vec2(1.2, 0.6);
    vec2 cell = vMetric / SLAB, away = (0.5 - abs(fract(cell) - 0.5)) * SLAB;
    float foot = max(length(dFdx(vMetric)), length(dFdy(vMetric)));
    float joint = (1.0 - smoothstep(0.003, 0.003 + max(foot, 0.002), min(away.x, away.y))) * min(1.0, 0.006 / max(foot, 0.006));
    t = Texel(mix(MEAN[kind], t.c, 0.15) * (0.94 + 0.12 * h12(floor(cell) + floor(seed * 90.0))) * (1.0 - 0.6 * joint), 1.0, vec3(0.0, 0.0, 1.0), 0.42 + 0.4 * joint);
  }
  // Render in the street is painted; the scan is of a bare, stained wall.
  if (kind == 2) t = Texel(mix(MEAN[kind], t.c, 0.35), mix(1.0, t.h, 0.4), t.n, t.r);
  float broad = fbm3(m * 0.16 + seed * 9.0), mid = fbm3(m * vec2(0.9, 0.6) + 13.0);
  vec3 target = masonry ? mix(vec3(dot(vColor.rgb, vec3(0.3333))), vColor.rgb, 0.8) : vColor.rgb;
  s.color = tinted(t.c, MEAN[kind], target);
  if (masonry) {
    // Mortar keeps its own sandy colour whatever the brick is.
    float joint = 1.0 - smoothstep(0.1, 0.3, t.h);
    s.color = mix(s.color, vec3(0.2, 0.185, 0.16) * (0.7 + 0.6 * t.r), joint * 0.65);
  }
  s.rough = t.r;
  s.metal = 0.0;
  s.ao = 0.6 + 0.4 * smoothstep(0.05, 0.5, t.h);
  float porous = masonry ? 0.55 : 0.3;
  mat3 frame = metricFrame(eye, N, vMetric);
  vec3 look = normalize(eye) * frame;
  vec2 way = length(eye) < 4.0 ? look.xy / max(-look.z, 0.25) * (1.0 - smoothstep(2.5, 4.0, length(eye))) : vec2(0.0);
  if (made) porous = laid(s, id - ${ES}, vec2(vMetric.x + (stacked ? 0.0 : floor(seed * 37.0) * 0.22), vMetric.y), vColor.rgb, seed, stacked, way, t.n);
  s.color *= (0.92 + 0.16 * broad) * (0.95 + 0.1 * mid);
  float low = grime > 0.0 ? exp(-above * 1.4) : 0.0;
  // Every streak starts at its own height, otherwise the noise lattice shows as level bands.
  float start = 9.0 * vnoise(vec2(m.x * 1.7, 3.0));
  float run = vnoise(vec2(m.x * 7.0, m.y * 0.35 + start)) * vnoise(vec2(m.x * 19.0 + 4.0, m.y * 0.8 + start));
  float streak = smoothstep(0.3, 0.62, run) * (0.08 + grime * 0.8);
  // Under the ends of the window sills, see drips in builders/facade/openings.ts.
  float drip = max(0.0, vData.x - float(id)) / 0.45 * (0.35 + 1.1 * vnoise(vec2(m.x * 70.0, m.y * 1.5)));
  s.color *= 1.0 - min(streak * 0.2 + drip * 0.55, 0.6);
  s.color = mix(s.color, s.color * vec3(0.5, 0.52, 0.42), low * grime * (0.5 + mid));
  s.color = mix(s.color, vec3(0.045, 0.055, 0.03), low * low * grime * smoothstep(0.45, 0.8, mid) * 0.55);
  // The sun never dries the foot of a wall that faces north. Patches only: the colour of the bricks was read from photos.
  float north = smoothstep(0.35, 0.95, -(vec4(N, 0.0) * viewMatrix).z) * grime;
  float algae = north * smoothstep(0.5, 0.68, mid) * exp(-above * 1.1);
  s.color = mix(s.color, s.color * vec3(0.5, 0.72, 0.36), algae);
  // Under a canopy or a balcony the rain does not reach the wall.
  soak(s, uWet * (0.22 + low * 0.55 + streak * 0.5 + drip * 0.4) * mix(0.35, 1.0, open(vPos + (vec4(N, 0.0) * viewMatrix).xyz * 0.7)), porous);
  vec3 n = t.n;
  if (!made && kind == 2) n = normalize(vec3(n.xy * 0.45, n.z));
  s.n = normalize(frame * n);
}
`,dE=`
${cE}
void surface(inout Surface s, vec3 eye, vec3 N) {
  int kind = clamp(int(vData.x + 0.5), 0, 7);
  float seed = vData.y;
  vec2 m = vMetric + seed * vec2(13.0, 0.0);
  vec2 uv = m / SIZE[kind];
  Texel t;
  if (kind == 5 || kind == 7) t = shuffled(float(kind), uv, m);
  else t = texel(float(kind), uv, dFdx(uv), dFdy(uv));
  // The scan shows bare, crazed felt. From above its cracks come back every few metres, so only a trace of it stays.
  if (kind == 0) t = Texel(mix(MEAN[0], t.c, 0.3), mix(1.0, t.h, 0.2), normalize(vec3(t.n.xy * 0.3, t.n.z)), t.r);
  float broad = fbm3(m * 0.2 + seed * 9.0), mid = fbm3(m * 1.1 + 5.0);
  s.color = kind == 6 ? t.c : tinted(mix(MEAN[kind], t.c, 0.65), MEAN[kind], vColor.rgb);
  if (kind != 6) s.color *= (0.8 + 0.4 * broad) * (0.85 + 0.3 * mid);
  s.rough = t.r;
  s.ao = 0.5 + 0.5 * smoothstep(0.0, 0.55, t.h);
  if (kind >= 1 && kind <= 3) {
    // Moss starts in the overlaps, on the shaded lower half of each tile.
    float moss = smoothstep(0.55, 0.8, mid * 0.7 + broad * 0.35 + (1.0 - t.h) * 0.2);
    s.color = mix(s.color, vec3(0.06, 0.07, 0.03), moss * 0.55);
    s.rough = mix(s.rough, 0.95, moss);
  }
  if (kind == 0) {
    // The aerial photo shows felt and gravel in full sun; taken as they are, they read as snow.
    s.color *= 0.2 / (0.2 + dot(s.color, vec3(0.2126, 0.7152, 0.0722)));
    // Flat roofs hold shallow pools long after the rain. A pale rim around them reads as a net of cracks from above.
    float pool = smoothstep(0.52, 0.7, broad);
    s.color *= 1.0 - 0.35 * pool * uWet;
    s.rough = mix(s.rough, 0.12, pool * uWet * 0.8);
  }
  // Rough felt and gravel hold the water in their grain, so outside the pools no film mirrors the sky.
  soak(s, uWet * (kind == 0 ? 0.35 : 0.7), kind == 6 ? 0.0 : 0.4);
  s.n = normalize(metricFrame(eye, N, vMetric) * t.n);
}
`,fE=`
${cE}
void surface(inout Surface s, vec3 eye, vec3 N) {
  const int slab = ${wT.indexOf(`slab`)};
  vec2 uv = vMetric / SIZE[slab] + h22(floor(vPos.xz * 0.05));
  Texel t = texel(float(slab), uv, dFdx(vMetric) / SIZE[slab], dFdy(vMetric) / SIZE[slab]);
  float along = abs(fract(vMetric.x) - 0.5);
  float joint = smoothstep(0.494, 0.5, along) * (1.0 - smoothstep(0.02, 0.2, fwidth(vMetric.x)));
  float mid = fbm3(vMetric * vec2(1.7, 3.0) + vPos.xz * 0.3);
  s.color = tinted(mix(vec3(1.0), t.c / MEAN[slab], 0.45) * vec3(0.3, 0.29, 0.265), vec3(0.3, 0.29, 0.265), vColor.rgb);
  s.color *= (0.72 + 0.5 * mid) * (1.0 - joint * 0.65);
  // Tyres and gutter water leave a dark line at the foot of the side.
  s.color *= 1.0 - vData.x * 0.5 * (1.0 - smoothstep(0.015, 0.07 + 0.04 * mid, vMetric.y));
  QUAY
  s.rough = 0.88;
  s.ao = 0.9 - joint * 0.4;
  soak(s, uWet, 0.45);
  s.n = normalize(metricFrame(eye, N, vMetric) * vec3(t.n.xy * 0.3, t.n.z));
}
`,pE=`
varying vec2 vCorner;
${ww}
void surface(inout Surface s, vec3 eye, vec3 N) {
  float gloss = vData.x;
  float dust = fbm3(vMetric * 3.0 + vPos.xz);
  s.color = vColor.rgb * (0.88 + 0.2 * dust);
  s.rough = mix(0.82, 0.16, gloss) + (dust - 0.5) * 0.14;
  s.rough *= 1.0 - uWet * 0.25;
  s.metal = max(vData.y, 0.0);
  s.n = eased(eye, N);
  // Dark fences and railings are painted iron, which rusts where the paint has come off; zinc and aluminium are pale here.
  if (vData.y > 0.65 && max(vColor.r, max(vColor.g, vColor.b)) < 0.09) {
    float old = smoothstep(0.54, 0.7, vnoise(vPos.xz * 0.05 + 31.0));
    vec2 q = vPos.xz + vec2(vPos.y * 0.8, -vPos.y * 0.6);
    float rust = old * smoothstep(0.69, 0.77, 0.5 * fbm3(vMetric * 70.0) + 0.6 * vnoise(q * 6.0 + 7.0));
    s.color = mix(s.color, mix(vec3(0.1, 0.038, 0.017), vec3(0.05, 0.021, 0.012), vnoise(vMetric * 150.0)), rust * 0.85);
    s.rough = mix(s.rough, 0.92, rust);
    s.metal *= 1.0 - rust;
  }
  if (vData.y < -0.5) {
    // Road paint wears off the stones first and goes in patches where the wheels run.
    vec2 q = vMetric;
    float gone = smoothstep(0.64, 0.78, fbm3(q * 1.7 + 4.0) + 0.3 * (vnoise(q * 45.0) - 0.5) * (1.0 - smoothstep(0.004, 0.02, length(fwidth(q)))));
    s.color = mix(s.color * (0.82 + 0.18 * vnoise(q * 9.0)), vec3(0.085, 0.087, 0.09), gone * 0.8);
    s.rough = mix(s.rough, 0.9, gone);
  }
}
`,mE=`
uniform float uLate, uCalm;
void surface(inout Surface s, vec3 eye, vec3 N) {
  float dusk = smoothstep(0.12, 0.4, uNight + vData.y * 0.12);
  float on = vData.x < 0.5 ? dusk : vData.x < 1.5 ? 1.0 : vData.x > 2.5 ? dusk * uLate
    : 0.35 + 0.65 * max(uCalm, smoothstep(-0.3, 0.5, sin(uTime * (1.4 + vData.y * 2.0) + vData.y * 40.0)));
  // A light box is a pale sheet by day; a bulb is mostly glass.
  s.color = vColor.rgb * max(0.25, vData.z);
  s.rough = 0.35;
  s.n = N;
  // The eye opens up at night, so a lamp needs less radiance to look equally bright.
  s.glow = vColor.rgb * on * mix(1.6, 0.55, uNight);
  // The small bulbs on a string are bare filament, without a shade to spread it.
  if (vData.x > 1.5) s.glow *= 1.0 + 1.6 * uNight;
}
`,hE=`
${cE}
void surface(inout Surface s, vec3 eye, vec3 N) {
  const int leaf = ${wT.indexOf(`hedge`)};
  float bare = vData.z, tip = vData.w;
  // The scan shows leaves of 3 to 5 cm; clipped hedges carry smaller ones.
  vec2 uv = vMetric * 1.8;
  Texel t = shuffled(float(leaf), uv / SIZE[leaf], uv * 2.0 + vData.y * 50.0);
  float broad = fbm3(vMetric * 1.3 + vData.y * 20.0);
  // Shoots of the year stand up through the leaves and show where the hedge has thinned.
  vec2 q = vMetric + 0.03 * vec2(vnoise(vMetric * 9.0), vnoise(vMetric.yx * 9.0 + 4.0));
  float line = min(abs(vnoise(vec2(q.x * 34.0, q.y * 4.0)) - 0.5), abs(vnoise(vec2(q.x * 27.0 + q.y * 17.0, q.y * 5.0 - q.x * 3.0) + 7.0) - 0.5));
  float shoot = (1.0 - smoothstep(0.02, 0.06 + fwidth(line), line)) * bare;
  if (tip > 0.0 && t.h < tip * 0.95 && shoot < tip * 0.8) discard;
  float gap = bare * smoothstep(0.42, 0.75, 0.6 * vnoise(vMetric * 4.0 + vData.y * 31.0) + 0.4 * vnoise(vMetric * 17.0));
  // Where it has thinned the leaves are gone and the twigs stay, with here and there a view right through.
  float hole = step(t.h, gap * 0.75) * (1.0 - shoot);
  if (hole > 0.5 && gap > 0.5 && t.h < 0.3) discard;
  float lum = dot(t.c / MEAN[leaf], vec3(0.333));
  s.color = mix(tinted(t.c, MEAN[leaf], vColor.rgb), vColor.rgb * lum, 0.7 * step(0.001, bare)) * (0.65 + 0.7 * broad);
  s.ao = 0.25 + 0.75 * smoothstep(0.05, 0.85, t.h);
  s.color *= (0.5 + 0.5 * s.ao) * (1.0 - 0.2 * gap) * (1.0 - 0.45 * hole);
  s.color = mix(s.color, vec3(0.2, 0.165, 0.13) * (0.6 + 0.8 * broad), shoot * max(gap, 0.35));
  soak(s, uWet, 0.45);
  // Drops on single leaves glint, but a hedge as a whole never shines.
  s.rough = max(t.r, 0.72);
  s.n = normalize(metricFrame(eye, N, vMetric) * vec3(t.n.xy * 1.2, t.n.z));
}
`,gE={furrowed:0,plane:1,birch:2,pine:3,spruce:4};function _E(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey();return e.customProgramCacheKey=()=>`${n}-windy`,e.onBeforeCompile=(n,r)=>{t.call(e,n,r),Object.assign(n.uniforms,{uTime:_w.uTime,uWind:_w.uWind}),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uTime;
uniform vec2 uWind;`).replace(`#include <project_vertex>`,`#ifdef USE_INSTANCING
{
  mat3 turn = mat3(instanceMatrix);
  vec2 foot = instanceMatrix[3].xz;
  float tall = max(0.0, position.y * length(turn[1]) - 0.2);
  float gust = sin(uTime * 0.9 + dot(foot, vec2(0.21, 0.17))), quick = sin(uTime * 2.7 + dot(foot, vec2(1.3, 2.1)) + dot(position, vec3(0.8, 0.6, 0.5)));
  vec2 push = uWind * 0.0022 * tall * sqrt(tall) * (0.6 + 0.6 * gust + 0.3 * quick);
  transformed += transpose(turn) * vec3(push.x, 0.0, push.y) / dot(turn[0], turn[0]);
}
#endif
#include <project_vertex>`)},e}function vE(e,t,n,r,i=!1){let a=new a_({vertexColors:!0,roughness:n,side:2,alphaTest:.3,alphaToCoverage:!0});if(a.name=e,a.customProgramCacheKey=()=>`almelo-${e}`,a.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
#ifdef USE_MAP
diffuseColor.rgb /= max(sampledDiffuseColor.a, 0.04);
#endif`).replace(`#include <alphatest_fragment>`,`#ifdef USE_MAP
vec2 texels = fwidth(vMapUv) * ${(t*2).toFixed(1)};
// Crisp where the drawing is magnified, true coverage once a pixel holds several twigs.
float small = max(0.0, log2(max(texels.x, texels.y))), soft = min(small * 0.5, 1.0)${i?` * smoothstep(5.0, 16.0, length(vViewPosition))`:``};
diffuseColor.a = smoothstep(mix(0.32, 0.06, soft), mix(0.5, 0.62, soft), diffuseColor.a * (1.0 + 0.16 * small));
#endif
if (diffuseColor.a < 0.04) discard;`).replace(`#include <normal_fragment_begin>`,`float faceDirection = 1.0;
vec3 normal = normalize(vNormal);
vec3 nonPerturbedNormal = normal;`)},typeof document>`u`)return a;let o=document.createElement(`canvas`);o.width=o.height=t*2;let s=o.getContext(`2d`),c=7,l=()=>(c=c*16807%0x7fffffff)/0x7fffffff;return r.forEach((e,n)=>{s.save(),s.translate(n%2*t,Math.floor(n/2)*t),s.beginPath(),s.rect(4,4,t-8,t-4),s.clip(),s.lineCap=`round`,e(s,l,t),s.restore()}),a.map=g7(o),a.map.colorSpace=nn,a.map.anisotropy=4,a}var yE=(e,t,n,r=1)=>`rgb(${e*r},${t*r},${n*r})`,bE=e=>(t,n,r)=>{let i=(e,i,a)=>{t.save(),t.translate(e,i),t.rotate(a+Math.PI*(.6+n()*.8)),t.fillStyle=yE(116,82,52,.7+n()*.5),t.beginPath(),t.ellipse(0,-r*.014,r*.007,r*.016,0,0,7),t.fill(),t.restore()},a=(o,s,c,l,u,d)=>{let f=yE(78,66,55,.8+n()*.4),p=n()<.5?1:-1;for(let e=0;e<9;e++){let i=o+Math.sin(c)*l/9,m=s-Math.cos(c)*l/9;t.strokeStyle=f,t.lineWidth=Math.max(r*.0021,u*(1-.75*e/9)),t.beginPath(),t.moveTo(o,s),t.lineTo(i,m),t.stroke(),o=i,s=m,c+=(n()-.5)*.2,d<2&&e>0&&(a(o,s,c+p*(.5+n()*.4),l*(d?.3:.42)*(1.1-.7*e/9)*(.7+n()*.5),u*.5,d+1),p=-p)}d&&n()<e&&i(o,s,c)};for(let e of[-.42,.05,.45])a(r/2,r*.995,e+(n()-.5)*.15,r*(.72+n()*.14),r*.011,0)};function xE(e,t,n,r,i,a,o,s){e.strokeStyle=yE(70,52,38),e.lineWidth=o*.16,e.beginPath(),e.moveTo(n,r),e.lineTo(n+Math.sin(i)*a,r-Math.cos(i)*a),e.stroke(),e.lineWidth=Math.max(1.2,o*.1);for(let c=0;c<a;c+=o*.3){let l=n+Math.sin(i)*c,u=r-Math.cos(i)*c;e.strokeStyle=yE(50,66,42,s*(.75+.5*t())*(.8+.35*c/a));for(let n of[-1,1]){let r=i+n*(.55+t()*.6),s=o*(.75+t()*.4)*Math.min(1,.3+.25*(a-c)/o);e.beginPath(),e.moveTo(l,u),e.lineTo(l+Math.sin(r)*s,u-Math.cos(r)*s),e.stroke()}}}var SE=(e,t,n)=>{let r=n*.0125;for(let i=0;i<40;i++){let a=i/40,o=i%2?1:-1,s=n*(.45*(1-a)**.8+.04)*(.55+t()*.5),c=n*(.97-a*.88),l=.65+.6*t(),u=o*(.7+t()*.35),d=n/2,f=c;for(let n=0;n<4;n++)if(xE(e,t,d,f,u,s/4+r,r,l),d+=Math.sin(u)*s/4,f-=Math.cos(u)*s/4,u-=o*(.02+t()*.14),n<3)for(let i of[-1,1])xE(e,t,d,f,u+i*(.5+t()*.3),s*(.36-.08*n)*(.6+t()*.6),r,l*(.85+.3*t()))}xE(e,t,n/2,n*.99,0,n*.95,r*1.2,1.1)},CE=(e,t,n)=>{for(let r=0;r<64;r++){let r=n*(.03+.94*t()),i=n*(.12+.8*t()**1.6)*(1.08-.65*r/n);xE(e,t,r,n*.02,Math.PI+(t()-.5)*.4-.12,i,n*.017,.5+.7*t())}},wE=(e,t,n)=>{for(let r=0;r<9;r++){let i=(r/8-.5)*1.9,a=n*(.3+.32*t())*(1.1-Math.abs(i)*.3),o=n/2+Math.sin(i)*a,s=n*.98-Math.cos(i)*a;e.strokeStyle=yE(92,66,46),e.lineWidth=n*.008,e.beginPath(),e.moveTo(n/2,n*.99),e.lineTo(o,s),e.stroke();for(let r=0;r<150;r++){let r=t()*n*.13,a=i+(t()-.5)*2.5,c=n*(.05+.05*t()),l=o-Math.sin(i)*r,u=s+Math.cos(i)*r;e.strokeStyle=yE(74,94,66,.55+.7*t()),e.lineWidth=n*.0026,e.beginPath(),e.moveTo(l,u),e.lineTo(l+Math.sin(a)*c,u-Math.cos(a)*c),e.stroke()}}},TE=(e,t,n)=>{for(let r=0;r<26;r++){let i=(t()-.5)*1.7,a=n*(.5+.42*t())*(1-Math.abs(i)*.3),o=r/26,s=n/2+(t()-.5)*n*.12,c=n*.99,l=i,u=Math.floor(a/(n*.021));for(let r=0;r<u;r++){let i=s+Math.sin(l)*n*.021,a=c-Math.cos(l)*n*.021;if(e.strokeStyle=yE(74,60,42),e.lineWidth=n*.004,e.beginPath(),e.moveTo(s,c),e.lineTo(i,a),e.stroke(),s=i,c=a,l+=(t()-.5)*.16,r<3)continue;let u=n*(.015+.008*t()),d=(.4+.65*o)*(.75+.5*t()),f=t()<.05;e.save(),e.translate(s,c),e.rotate(l+(r%2?1:-1)*(.6+t()*.6)),e.fillStyle=f?yE(120,92,50,d):yE(66+t()*16,88,52,d),e.beginPath(),e.ellipse(0,-u,u*(.36+.12*t()),u,0,0,7),e.fill(),e.strokeStyle=yE(126,134,88,d),e.lineWidth=n*.0014,e.beginPath(),e.moveTo(0,0),e.lineTo(0,-u*1.7),e.stroke(),e.restore()}}},EE={bough:0,curtain:1,pine:2,evergreen:3},eD=`
/** Height of short wind waves: long crests across the wind, broken up so they never line up. */
float waves(vec2 p) {
  vec2 w = normalize(uWind), q = vec2(dot(p, w), dot(p, vec2(-w.y, w.x)));
  q.x += 0.35 * vnoise(q.yx * 0.6);
  return vnoise(q * vec2(1.3, 0.45) - vec2(uTime * 0.55, 0.0)) * 0.5 + vnoise(q * vec2(3.1, 1.2) - vec2(uTime * 1.1, 3.0)) * 0.26
    + vnoise(q * vec2(7.3, 3.4) - vec2(uTime * 2.1, uTime * 0.3)) * 0.12 + vnoise(q * vec2(17.0, 9.0) - vec2(uTime * 3.6, 0.0)) * 0.05;
}
void surface(inout Surface s, vec3 eye, vec3 N) {
  vec2 p = vPos.xz;
  float dist = length(eye), fade = 1.0 / (1.0 + dist * 0.045);
  // Gusts travel over the canal as darker, rougher patches between nearly smooth water.
  float gust = smoothstep(0.3, 0.75, fbm3(p * 0.045 - uWind * uTime * 0.03));
  float e = 0.03 + dist * 0.002, h = waves(p);
  vec2 slope = vec2(waves(p + vec2(e, 0.0)) - h, waves(p + vec2(0.0, e)) - h) / e * (0.02 + 0.055 * gust) * fade;
  if (uRain > 0.01) slope += ripples(p, uRain) * (1.0 - smoothstep(5.0, 25.0, dist)) * 0.13;
  // Peat water: hardly any light comes back, and what does is brown green.
  s.color = vec3(0.011, 0.014, 0.009);
  // Waves smaller than a pixel still scatter the reflection.
  s.rough = 0.07 + (0.1 + 0.12 * gust) * (1.0 - fade);
  s.n = normalize(N - mat3(viewMatrix) * vec3(slope.x, 0.0, slope.y));
}
`,tD=`
uniform float uLit[7];
uniform vec3 uSky;
uniform vec4 uStir;
float id;
float pick(float k) { return h12(vec2(id * 0.137, k)); }
float inside(vec2 p, vec2 a, vec2 b) { vec2 q = step(a, p) * step(p, b); return q.x * q.y; }
vec3 paint(float k) {
  float r = pick(k), v = 0.5 + 0.2 * pick(k + 0.5);
  if (r < 0.5) return vec3(0.74, 0.71, 0.65) * (v + 0.35);
  if (r < 0.7) return vec3(0.55, 0.51, 0.45) * v;
  if (r < 0.82) return vec3(0.3, 0.38, 0.33) * v;
  if (r < 0.92) return vec3(0.22, 0.29, 0.36) * v;
  return vec3(0.52, 0.27, 0.17) * v;
}
/** Colours that sell in winter: charcoal, navy, camel, wine, moss and off-white. */
vec3 cloth(float r) {
  return r < 0.24 ? vec3(0.06, 0.06, 0.065) : r < 0.42 ? vec3(0.05, 0.07, 0.12) : r < 0.58 ? vec3(0.34, 0.24, 0.14)
    : r < 0.7 ? vec3(0.17, 0.045, 0.05) : r < 0.82 ? vec3(0.12, 0.14, 0.09) : vec3(0.55, 0.52, 0.46);
}
/** Rows of goods: cartons, clothes or bottles. */
vec3 goods(vec2 p, float k) {
  float row = floor(p.y / 0.42), wide = 0.09 + 0.16 * h12(vec2(row, id + k)), col = floor(p.x / wide);
  vec2 q = vec2(fract(p.x / wide), fract(p.y / 0.42));
  // A shelf holds the same article side by side, eight or so at a time.
  vec2 lot = vec2(floor(col / 8.0) + 0.5, row + id + k);
  vec3 r = vec3(h12(lot), h12(lot + 3.1), h12(lot + 8.3));
  vec3 c = cloth(r.y) * (0.85 + 0.3 * h12(vec2(col, row + 8.3)));
  float tall = 0.5 + 0.32 * h12(vec2(row, id + 5.0)) + 0.05 * r.x, edge = smoothstep(0.03, 0.12, q.x) * smoothstep(0.99, 0.9, q.x);
  return mix(vec3(0.16, 0.13, 0.11), c * (0.7 + 0.3 * edge), step(q.y, tall) * step(0.05, q.x) * step(0.1, q.y));
}
/** Garments on two rails, nine or so of the same colour together. */
vec3 rails(vec2 p, float k) {
  float low = step(p.y, 1.0), y = p.y - mix(1.08, 0.1, low), col = floor(p.x / 0.07), lot = floor(col / 9.0) + 0.5, x = fract(p.x / 0.07);
  float len = 0.5 + 0.28 * h12(vec2(lot, id + k + low));
  vec3 c = cloth(h12(vec2(lot, id + k + low * 7.0))) * (0.75 + 0.5 * h12(vec2(col, low + k))) * (0.5 + 0.5 * sin(x * 3.1416));
  vec3 back = mix(vec3(0.62, 0.6, 0.55), vec3(0.06), step(abs(y - 0.86), 0.014));
  return mix(back, c, step(0.84 - len, y) * step(y, 0.83));
}
float shoe(vec2 q, float r) {
  return inside(q, vec2(0.03, 0.0), vec2(0.28, mix(0.13 + 0.14 * step(0.7, r), 0.055, smoothstep(0.1, 0.19, q.x))));
}
vec3 shoes(vec2 p, float k) {
  vec2 cell = vec2(0.31, 0.34), n = floor(p / cell), q = p - n * cell;
  float r = h12(n + id + k);
  vec3 c = mix(vec3(0.66, 0.64, 0.6), cloth(fract(r * 7.3)), shoe(q - vec2(0.0, 0.03), r));
  return mix(c, vec3(0.42, 0.31, 0.2), step(q.y, 0.028));
}
/** Spectacles on a pale wall. */
vec3 frames(vec2 p) {
  vec2 cell = vec2(0.2, 0.17), n = floor(p / cell), q = p - (n + 0.5) * cell;
  float rim = step(abs(length(vec2(abs(q.x) - 0.04, q.y * 1.15)) - 0.03), 0.006) + step(abs(q.x), 0.012) * step(abs(q.y - 0.008), 0.004);
  return mix(vec3(0.84, 0.84, 0.81), cloth(h12(n + id)) * 0.8, min(rim, 1.0));
}
/** Small printed articles: books, toys, bottles, boxes. */
vec3 wares(vec2 p, float k) {
  float row = floor(p.y / 0.31), wide = 0.045 + 0.09 * h12(vec2(row, id + k)), col = floor(p.x / wide), lot = floor(col / 4.0) + 0.5;
  vec2 q = vec2(fract(p.x / wide), fract(p.y / 0.31));
  vec3 hue = 0.5 + 0.5 * cos(6.2832 * (h12(vec2(lot, row + id + k)) + vec3(0.0, 0.33, 0.67)));
  hue = mix(hue, vec3(dot(hue, vec3(0.33))), 0.55 + 0.35 * h12(vec2(lot + 5.0, row))) * mix(vec3(1.0), vec3(1.05, 0.95, 0.8), 0.7) * (0.12 + 0.6 * h12(vec2(lot + 9.0, row + k)));
  hue = mix(hue, vec3(0.7), 0.6 * inside(q, vec2(0.2, 0.3), vec2(0.8, 0.46)));
  float tall = 0.55 + 0.3 * h12(vec2(lot, row + 3.0));
  return mix(vec3(0.52, 0.5, 0.46), hue, step(0.09, q.y) * step(q.y, tall) * step(0.07, q.x));
}
/** Round and long loaves on slanting wooden boards. */
vec3 bread(vec2 p) {
  float row = floor(p.y / 0.36), wide = 0.16 + 0.16 * h12(vec2(row, id)), col = floor(p.x / wide);
  vec2 q = vec2((fract(p.x / wide) - 0.5) * wide, fract(p.y / 0.36) * 0.36 - 0.04);
  float dome = q.x * q.x / (wide * wide * 0.21) + q.y * q.y / (0.012 + 0.012 * h12(vec2(row, id + 2.0)));
  vec3 crust = mix(vec3(0.42, 0.2, 0.065), vec3(0.2, 0.09, 0.035), h12(vec2(floor(col / 4.0), row + id))) * (1.35 - 0.7 * dome);
  crust = mix(crust, vec3(0.6, 0.46, 0.27), 0.7 * step(abs(fract((q.x + q.y * 0.6) / 0.06) - 0.5), 0.09) * step(dome, 0.6));
  return mix(vec3(0.3, 0.19, 0.1) * (q.y < 0.0 ? 1.3 : 0.55), crust, step(dome, 1.0) * step(0.0, q.y));
}
/** Backs of books, close together and never the same height. */
vec3 spines(vec2 p, float k) {
  float row = floor(p.y / 0.32), col = floor(p.x / 0.034);
  vec2 q = vec2(fract(p.x / 0.034), fract(p.y / 0.32)), at = vec2(col, row + id + k);
  vec3 hue = 0.5 + 0.5 * cos(6.2832 * (h12(at) + vec3(0.0, 0.33, 0.67)));
  hue = mix(hue, vec3(0.45), 0.45) * (0.1 + 0.75 * h12(at + 4.7)) * (0.6 + 0.4 * sin(q.x * 3.1416));
  hue = mix(hue, vec3(0.7, 0.66, 0.55), 0.6 * inside(q, vec2(0.25, 0.4), vec2(0.75, 0.6)));
  return mix(vec3(0.3, 0.2, 0.12) * (q.y < 0.08 ? 1.0 : 0.3), hue, step(0.08, q.y) * step(q.y, 0.66 + 0.26 * h12(at + 9.1)));
}
/** Bottles with a label, six or so of the same. */
vec3 bottles(vec2 p, float k) {
  float row = floor(p.y / 0.36), col = floor(p.x / 0.085), lot = floor(col / 6.0) + 0.5, r = h12(vec2(lot, row + id + k));
  vec2 q = vec2(abs(fract(p.x / 0.085) - 0.5) * 0.085, fract(p.y / 0.36) * 0.36 - 0.025);
  float neck = step(q.x, 0.011) * step(q.y, 0.29), body = step(q.x, 0.034) * step(q.y, 0.185 + 0.03 * r) * step(0.0, q.y);
  vec3 c = r < 0.3 ? vec3(0.02, 0.07, 0.03) : r < 0.55 ? vec3(0.34, 0.15, 0.03) : r < 0.75 ? vec3(0.09, 0.015, 0.025) : vec3(0.42, 0.45, 0.44);
  c *= 0.7 + 1.1 * smoothstep(0.012, 0.004, abs(q.x - 0.016));
  c = mix(c, mix(vec3(0.7, 0.66, 0.54), cloth(fract(r * 9.0)), step(0.6, fract(r * 5.0))), body * inside(q, vec2(0.0, 0.05), vec2(0.03, 0.13)));
  return mix(vec3(0.3, 0.2, 0.12) * (q.y < 0.0 ? 1.2 : 0.35), c, max(neck * step(0.0, q.y), body));
}
/** Boxes in loud colours with a picture on the front. */
vec3 toys(vec2 p, float k) {
  float row = floor(p.y / 0.4), wide = 0.18 + 0.16 * h12(vec2(row, id + k)), col = floor(p.x / wide);
  vec2 q = vec2(fract(p.x / wide), fract(p.y / 0.4)), at = vec2(floor(col / 2.0), row + id + k);
  vec3 hue = 0.5 + 0.5 * cos(6.2832 * (h12(at) + vec3(0.0, 0.33, 0.67)));
  vec3 c = hue * hue * 0.75 + 0.03;
  c = mix(c, vec3(0.75) - 0.6 * hue, smoothstep(0.24, 0.2, length((q - vec2(0.5, 0.36)) * vec2(1.0, 1.3))));
  c = mix(c, vec3(0.8, 0.72, 0.2), inside(q, vec2(0.15, 0.62), vec2(0.85, 0.7)));
  return mix(vec3(0.62), c, step(0.06, q.y) * step(q.y, 0.74 + 0.16 * h12(at + 3.0)) * step(0.05, q.x));
}
/** Tubes and trays full of sweets, one colour each. */
vec3 sweets(vec2 p, float k) {
  vec2 cell = floor(p / vec2(0.2, 0.42)), q = fract(p / vec2(0.2, 0.42)), dot_ = fract(p / 0.03) - 0.5;
  float r = h12(cell + id + k);
  vec3 hue = 0.5 + 0.5 * cos(6.2832 * (r + vec3(0.0, 0.33, 0.67)));
  vec3 c = mix(hue * 0.8, vec3(0.75, 0.72, 0.66), step(0.55, h12(floor(p / 0.03) + r)) * 0.7) * (0.55 + 0.6 * smoothstep(0.5, 0.1, length(dot_)));
  return mix(vec3(0.72, 0.7, 0.68), c, step(0.1, q.y) * step(q.y, 0.7 + 0.2 * r) * step(0.07, q.x) * step(q.x, 0.93));
}
/** Heads of flowers over leaves, one kind to a bunch. */
vec3 bloom(vec2 p, float bunch) {
  vec2 cell = floor(p / 0.055), q = fract(p / 0.055) - 0.5 - (h22(cell + bunch) - 0.5) * 0.4;
  float r = h12(vec2(bunch, id));
  vec3 c = r < 0.25 ? vec3(0.62, 0.04, 0.06) : r < 0.45 ? vec3(0.75, 0.3, 0.42) : r < 0.65 ? vec3(0.78, 0.55, 0.08) : r < 0.82 ? vec3(0.75, 0.73, 0.66) : vec3(0.32, 0.12, 0.48);
  return mix(vec3(0.03, 0.1, 0.025) * (0.6 + 0.9 * vnoise(p * 40.0)), c * (0.6 + 0.5 * smoothstep(0.4, 0.05, length(q))), step(length(q), 0.36) * step(0.35, h12(cell + bunch + 2.0)));
}
float rod(vec2 q, vec2 a, vec2 b) {
  vec2 v = b - a;
  return step(length(q - a - v * clamp(dot(q - a, v) / dot(v, v), 0.0, 1.0)), 0.024);
}
/** A town bike from the side, 1.75 m long: x from the middle, y from the floor. */
float bike(vec2 q, out float tyre) {
  float l = length(q - vec2(-0.53, 0.35)), r = length(q - vec2(0.55, 0.35));
  tyre = step(abs(min(l, r) - 0.325), 0.022);
  float seat = inside(q, vec2(-0.35, 0.9), vec2(-0.12, 0.96)), bars = rod(q, vec2(0.36, 0.8), vec2(0.3, 1.08)) + rod(q, vec2(0.3, 1.08), vec2(0.14, 1.06));
  float tubes = rod(q, vec2(-0.53, 0.35), vec2(-0.08, 0.33)) + rod(q, vec2(-0.08, 0.33), vec2(-0.23, 0.9)) + rod(q, vec2(-0.08, 0.33), vec2(0.36, 0.72)) + rod(q, vec2(-0.18, 0.62), vec2(0.36, 0.8)) + rod(q, vec2(0.36, 0.8), vec2(0.55, 0.35)) + rod(q, vec2(-0.53, 0.35), vec2(-0.2, 0.7));
  return min(1.0, tyre + seat + bars + tubes);
}
/** What stands along the walls of a shop; the numbers are those of TRADES in the facade builder. */
vec3 stock(vec2 p, float k, int trade) {
  if (trade == 1) return rails(p, k);
  if (trade == 2) return shoes(p, k);
  if (trade == 3) return frames(p);
  if (trade == 5) return wares(p, k);
  if (trade == 6) return vec3(0.72, 0.72, 0.7) * (0.8 + 0.2 * step(0.06, min(fract(p.x / 0.15), fract(p.y / 0.15))));
  if (trade == 8) return mix(vec3(0.6, 0.6, 0.62), wares(p * vec2(0.6, 0.9), k) * 0.6, step(p.y, 0.9));
  if (trade == 11) return p.y > 0.9 ? bread(p) : vec3(0.3, 0.2, 0.12);
  if (trade == 12) return spines(p, k);
  if (trade == 13) return mix(wares(p * vec2(1.3, 1.0), k) * 1.25, vec3(0.72, 0.74, 0.73), 0.2);
  if (trade == 14) return toys(p, k);
  if (trade == 15) return sweets(p, k);
  if (trade == 16) return bottles(p, k);
  if (trade == 17) return mix(vec3(0.6, 0.6, 0.57), vec3(0.03), step(abs(length(vec2(fract(p.x / 0.8) * 0.8 - 0.4, p.y - 1.5)) - 0.32), 0.02));
  if (trade == 18) return p.y > 0.55 && p.y < 1.7 ? bloom(p, floor(p.x / 0.4)) : vec3(0.2, 0.22, 0.18);
  if (trade == 4 || trade == 7 || trade == 9 || trade == 10) return paint(3.0);
  return goods(p, k);
}
void surface(inout Surface s, vec3 eye, vec3 N) {
  vec3 wall = normalize((vec4(N, 0.0) * viewMatrix).xyz), ray = normalize(vPos - cameraPosition);
  vec3 side = normalize(vec3(wall.z, 0.0, -wall.x));
  id = floor(vData.x * 9973.0 + 0.5);
  int kind = clamp(int(vData.w + 0.5), 0, 6);
  int trade = int((vData.w - float(kind)) * 40.0 + 0.5);
  float w = max(vData.y, 0.3), h = max(vData.z, 0.3), on = step(fract(id * 0.6180339), uLit[kind]);
  // A takeaway keeps the hours of a cafe and looks like a shop.
  if (trade > 0) kind = 1;
  // Closed, a shop still has its night lamp and what the street throws in.
  if (kind == 1) on = max(on, 0.05 + 0.1 * pick(6.0));
  // A pane that sticks out of its room would look at the box from outside, where the daylight term explodes.
  vec3 o = vec3(clamp(vMetric, vec2(0.01), vec2(w, h) - 0.01), 0.0), d = vec3(dot(ray, side), ray.y, max(-dot(ray, wall), 0.03));
  // Two panes of float glass throw back about an eighth of the light; as a dielectric it would be 4 % and the window a black hole.
  // Coated glass mirrors about four times as much, in its own colour.
  vec3 tint = vColor.rgb;
  s.color = tint.r + tint.g + tint.b > 2.95 ? vec3(0.12, 0.13, 0.13) : tint * 0.5;
  s.metal = 1.0;
  // Evenly smooth: patches of dirt tear the glint of the sun into white rags.
  s.rough = 0.035;
  s.n = N;
  vec3 warm = mix(vec3(1.0, 0.5, 0.2), vec3(1.0, 0.68, 0.38), pick(1.0));
  // Beyond this distance a room is a few pixels and its details would only flicker.
  float fine = 1.0 - smoothstep(35.0, 90.0, length(eye));

  if (kind == 4) {
    float bright = 0.6 + 0.4 * exp(-1.2 * length(o.xy - vec2(w * 0.5, h * 0.75)));
    s.color = vec3(0.22, 0.24, 0.24);
    s.metal = 0.0;
    s.rough = 0.3;
    s.glow = warm * bright * 0.2 * on;
    return;
  }

  float deep = kind == 1 ? 8.0 : kind == 6 ? 7.0 : kind == 2 ? 6.0 : kind == 5 ? 4.5 : kind == 3 ? 2.6 : 3.6 + 2.2 * pick(2.0);
  // Level rays get a small slope before a side of the box is chosen; choosing first sends the hit kilometres out of the window.
  d = mix(vec3(1e-4), d, step(vec3(1e-4), abs(d)));
  vec3 far = vec3(d.x > 0.0 ? w : 0.0, d.y > 0.0 ? h : 0.0, deep);
  vec3 tt = (far - o) / d;
  float t = min(tt.x, min(tt.y, tt.z));
  vec3 p = o + d * t, c, n, own = vec3(0.0);
  if (t == tt.z) {
    n = vec3(0.0, 0.0, -1.0);
    c = paint(3.0);
    if (trade > 0) {
      c = p.y < 2.05 ? stock(p.xy, 1.0, trade) : paint(3.0);
      vec2 q = vec2(fract(p.x / 1.5) * 1.5 - 0.75, p.y);
      if (trade == 4) {
        // Mirrors with light around them, one per chair.
        float glass = inside(abs(q - vec2(0.0, 1.45)), vec2(0.0), vec2(0.36, 0.55)), rim = inside(abs(q - vec2(0.0, 1.45)), vec2(0.0), vec2(0.4, 0.59)) - glass;
        c = mix(c, vec3(0.3, 0.33, 0.35), glass);
        c = mix(c, vec3(0.1), inside(q, vec2(-0.5, 0.74), vec2(0.5, 0.78)));
        own += vec3(1.0, 0.85, 0.62) * rim * on * 0.9;
      } else if (trade == 6) {
        // Lit menu boards above the counter.
        vec2 board = vec2(fract(p.x / 1.1) * 1.1, p.y - 1.85), line = vec2(board.x, fract(board.y / 0.085));
        float lit = inside(board, vec2(0.04, 0.0), vec2(1.06, 0.62)), text = inside(line, vec2(0.12, 0.3), vec2(0.45 + 0.4 * h12(vec2(floor(board.y / 0.085), floor(p.x / 1.1) + id)), 0.62)) * fine;
        c = mix(c, vec3(0.05), lit);
        own += lit * mix(vec3(0.9, 0.82, 0.64), vec3(0.12, 0.07, 0.05), text) * on * 0.55;
      } else if (trade == 7 || trade == 9 || trade == 10) {
        vec2 a = abs(q - vec2(0.0, 1.55));
        vec3 tone = mix(vec3(pick(7.0), pick(8.0), pick(9.0)), vec3(0.6, 0.5, 0.4), 0.5) * (0.35 + 0.6 * vnoise(p.xy * 3.0 + id));
        c = mix(c, vec3(0.12), inside(a, vec2(0.0), vec2(0.47, 0.35)));
        c = mix(c, tone, inside(a, vec2(0.0), vec2(0.44, 0.32)));
      } else if (trade == 8) {
        vec2 cell = floor(vec2(p.x / 0.95, (p.y - 0.95) / 0.6)), v = vec2(fract(p.x / 0.95) * 0.95 - 0.475, fract((p.y - 0.95) / 0.6) * 0.6 - 0.3);
        float set = inside(abs(v), vec2(0.0), vec2(0.43, 0.25)) * step(0.95, p.y) * step(p.y, 2.15);
        c = mix(c, vec3(0.015), set);
        own += set * mix(vec3(0.15, 0.35, 0.75), vec3(0.8, 0.45, 0.25), h12(cell + floor(uTime * 0.2 + id))) * (0.25 + 0.75 * vnoise(v * 7.0 + cell * 5.0 + floor(uTime * 0.2))) * on * 0.7;
      }
    } else if (kind == 1) c = pick(22.0) < 0.55 && p.y < 2.1 ? goods(p.xy, 1.0) : mix(paint(3.0), vec3(pick(7.0), pick(8.0), pick(9.0)) * 0.35, inside(p.xy, vec2(w * 0.3, 1.5), vec2(w * 0.7, 2.3)));
    else if (kind == 6) {
      // The bar: a dark front with a pale top, and bottles on lit shelves behind it.
      vec2 bottle = vec2(fract(p.x / 0.11), fract((p.y - 1.35) / 0.38)), lot = floor(vec2(p.x / 0.11, (p.y - 1.35) / 0.38));
      float rack = inside(p.xy, vec2(w * 0.12, 1.35), vec2(w * 0.88, 2.49)), r = h12(lot + id);
      float glass = step(abs(bottle.x - 0.5), bottle.y < 0.5 ? 0.32 : 0.13) * step(0.06, bottle.y) * step(bottle.y, 0.62 + 0.2 * r);
      vec3 brew = r < 0.35 ? vec3(0.32, 0.15, 0.04) : r < 0.6 ? vec3(0.06, 0.16, 0.06) : r < 0.8 ? vec3(0.5, 0.46, 0.38) : vec3(0.3, 0.05, 0.04);
      c = mix(c * 0.7, mix(vec3(0.42, 0.27, 0.13), brew, glass), rack);
      c = mix(c, vec3(0.13, 0.075, 0.04) * (0.75 + 0.25 * step(0.06, fract(p.x / 0.6))), step(p.y, 1.06));
      c = mix(c, vec3(0.5, 0.36, 0.2), step(abs(p.y - 1.09), 0.03));
    } else if (kind == 0 || kind == 2) {
      // A door, and a picture on the wall.
      float at = w * (0.15 + 0.5 * pick(4.0));
      c = mix(c, vec3(0.62, 0.6, 0.55), inside(p.xy, vec2(at, 0.0), vec2(at + 0.85, 2.05)));
      vec2 art = vec2(w * (0.3 + 0.4 * pick(5.0)), 1.6), size = vec2(0.35 + 0.3 * pick(6.0), 0.3);
      c = mix(c, vec3(0.1), inside(p.xy, art - size - 0.03, art + size + 0.03));
      c = mix(c, vec3(pick(7.0), pick(8.0), pick(9.0)) * 0.6, inside(p.xy, art - size, art + size));
    }
  } else if (t == tt.x) {
    n = vec3(-sign(d.x), 0.0, 0.0);
    c = kind == 1 && p.y < 1.9 ? stock(p.zy, 2.0, trade) : paint(pick(10.0) < 0.6 ? 3.0 : 11.0);
    if (kind == 0) {
      // Bookcase along one of the side walls.
      float shelf = inside(p.zy, vec2(1.2, 0.0), vec2(2.6, 1.9)) * step(0.4, pick(12.0)) * step(0.0, d.x);
      c = mix(c, goods(p.zy * vec2(2.2, 1.2), 3.0) * 0.8, shelf);
    }
  } else {
    n = vec3(0.0, -sign(d.y), 0.0);
    c = d.y > 0.0 ? vec3(0.78, 0.77, 0.74) : kind == 1 || kind == 3 ? vec3(0.34, 0.33, 0.31) : vec3(0.36, 0.24, 0.14) * (0.8 + 0.4 * h12(vec2(floor(p.x / 0.19), id)));
    if (kind == 2 && d.y > 0.0) c += on * 6.0 * inside(fract(p.xz / vec2(2.4, 1.8)), vec2(0.3, 0.35), vec2(0.7, 0.65));
    if (kind == 1 && d.y > 0.0) c += on * 9.0 * (1.0 - smoothstep(0.05, 0.1, length(fract(p.xz / 1.2) - 0.5)));
  }

  // Furniture stands on cards at fixed depths; the nearest one the ray meets wins.
  float screen = 0.0;
  if (kind == 0) {
    vec2 q = o.xy + d.xy / d.z * (deep - 0.9);
    float a = w * (0.2 + 0.25 * pick(13.0)), sofa = max(inside(q, vec2(a, 0.0), vec2(a + 1.9, 0.5)), inside(q, vec2(a + 0.08, 0.0), vec2(a + 1.82, 0.85)));
    if (p.z > deep - 0.9 && sofa > 0.5) { p = vec3(q, deep - 0.9); c = paint(14.0) * (q.y > 0.5 ? 0.75 : 0.6); n = vec3(0.0, 0.0, -1.0); }
    float tv = step(0.72, pick(15.0)), scene = floor(uTime * 0.45 + id);
    // The picture lights the room, and jumps with every cut.
    screen = tv * on * (0.25 + 0.75 * h12(vec2(scene, id + 3.0)));
    vec2 v = o.xy + d.xy / d.z * (deep - 0.3) - vec2(w * 0.72, 1.1);
    if (p.z > deep - 0.3 && tv * inside(v, vec2(-0.6, -0.34), vec2(0.6, 0.34)) > 0.5) {
      c = vec3(0.01);
      own = mix(vec3(0.25, 0.4, 0.75), vec3(h12(vec2(scene, id)), 0.5, 0.6), 0.4) * (0.3 + 0.7 * vnoise(v * 5.0 + scene * 3.0)) * on * 0.5;
    }
    // Somebody is at home and walks about.
    float stroll = w * (0.5 + 0.3 * sin(uTime * (0.1 + 0.1 * pick(24.0)) + id)) + 0.35 * sin(uTime * 0.5 + id);
    q = o.xy + d.xy / d.z * 1.7 - vec2(stroll, 0.0);
    float body = inside(vec2(abs(q.x), q.y), vec2(0.0), vec2(0.13 + 0.09 * smoothstep(0.8, 1.35, q.y) * smoothstep(1.5, 1.42, q.y), 1.48)), head = step(length(vec2(q.x, (q.y - 1.62) * 0.8)), 0.1);
    if (p.z > 1.7 && step(pick(23.0), 0.3) * max(body, head) > 0.5) {
      p = vec3(q + vec2(stroll, 0.0), 1.7);
      c = head > 0.5 ? (q.y > 1.66 ? vec3(0.09, 0.06, 0.04) : vec3(0.4, 0.28, 0.21)) : cloth(pick(q.y > 0.85 ? 25.0 : 26.0)) + 0.04;
      n = vec3(0.0, 0.0, -1.0);
    }
    float tree = step(pick(16.0), 0.2);
    q = o.xy + d.xy / d.z * 1.1 - vec2(w * 0.76, 0.0);
    float cone = tree * step(abs(q.x), (1.9 - q.y) * 0.34 * (0.72 + 0.28 * fract(q.y * 3.4 + 0.3))) * step(0.15, q.y);
    if (p.z > 1.1 && cone > 0.5) {
      p = vec3(q + vec2(w * 0.76, 0.0), 1.1);
      c = vec3(0.03, 0.07, 0.03) * (0.6 + 0.8 * vnoise(q * 24.0));
      vec2 cell = floor(q * 9.0), at = fract(q * 9.0) - 0.5 - (h22(cell + id) - 0.5) * 0.5;
      own = vec3(1.0, 0.6, 0.25) * step(0.35, h12(cell)) * (1.0 - smoothstep(0.06, 0.16, length(at))) * 2.2 * fine;
      own += vec3(1.0, 0.6, 0.25) * 0.08 * (1.0 - fine);
      n = vec3(0.0, 0.0, -1.0);
    }
  } else if (trade > 1) {
    // One row of things to sell stands behind the pane, further back where a customer sits or orders.
    float at = trade == 4 ? 2.3 : trade == 6 || trade == 11 ? 2.6 : trade == 7 ? 1.4 : trade == 8 ? 1.5 : trade == 9 ? 0.16 : trade == 17 ? 1.1 : 0.8;
    float wide = trade == 4 ? 1.5 : trade == 7 ? 3.4 : trade == 8 ? 1.7 : trade == 9 ? 0.34 : trade == 3 ? 1.3 : trade == 17 ? 1.95 : trade == 18 ? 0.42 : 0.55;
    vec2 q = o.xy + d.xy / d.z * at;
    float bay = floor(q.x / wide), x = (fract(q.x / wide) - 0.5) * wide, a = abs(x), r = h12(vec2(bay, id)), hit = 0.0;
    vec3 k = vec3(0.7, 0.69, 0.66), light = vec3(0.0);
    if (trade == 2) {
      float top = 0.2 + 0.28 * floor(r * 3.0);
      hit = inside(vec2(a, q.y), vec2(0.0), vec2(0.23, top));
      float pair = shoe(vec2(x + 0.155, q.y - top), h12(vec2(bay, 4.0)));
      if (pair > 0.5) k = cloth(h12(vec2(bay, 5.0 + id))) + 0.02;
      hit = max(hit, pair);
    } else if (trade == 3) {
      // Tall prints between low white blocks.
      float print = step(r, 0.55) * inside(vec2(a, q.y), vec2(0.0, 0.7), vec2(0.36, 1.9));
      hit = max(print, inside(vec2(a, q.y), vec2(0.0), vec2(0.4, 0.55)));
      if (print > 0.5) k = mix(vec3(0.2, 0.36, 0.42), vec3(0.75, 0.62, 0.5), smoothstep(0.8, 1.8, q.y + 0.4 * vnoise(q * 3.0 + bay))) * 0.8;
    } else if (trade == 4) {
      float seat = inside(vec2(a, q.y), vec2(0.0, 0.48), vec2(0.27, 0.62)), back = inside(vec2(a, q.y), vec2(0.0, 0.62), vec2(0.22, 1.08));
      float foot = max(inside(vec2(a, q.y), vec2(0.0), vec2(0.035, 0.48)), inside(vec2(a, q.y), vec2(0.0), vec2(0.25, 0.04)));
      hit = max(max(seat, back), foot);
      k = foot > 0.5 && q.y < 0.48 ? vec3(0.5) : vec3(0.035) + 0.05 * back * (1.0 - a * 3.0);
    } else if (trade == 5) {
      float top = 0.45 + 0.5 * r;
      hit = inside(vec2(a, q.y), vec2(0.0), vec2(0.25, top));
      k = wares(q * 1.15, 5.0 + bay);
    } else if (trade == 13) {
      // Low white shelves, with a poster on every third.
      float top = 0.8 + 0.2 * floor(r * 2.0), poster = step(0.66, r) * inside(vec2(a, q.y), vec2(0.0, 1.05), vec2(0.21, 1.65));
      hit = max(inside(vec2(a, q.y), vec2(0.0), vec2(0.26, top)), poster);
      k = poster > 0.5 ? mix(vec3(0.75, 0.72, 0.7), vec3(0.2, 0.45, 0.42), smoothstep(1.2, 1.5, q.y + 0.2 * vnoise(q * 6.0))) : mix(wares(q * vec2(1.4, 1.2), 5.0 + bay) * 1.25, vec3(0.74), 0.15);
    } else if (trade == 14) {
      // Stacked boxes, and now and then a ball.
      float top = 0.38 + 0.4 * floor(r * 3.0), ball = step(0.7, h12(vec2(bay, id + 1.0))) * step(length(vec2(x, q.y - top - 0.14)), 0.14);
      hit = max(inside(vec2(a, q.y), vec2(0.0), vec2(0.24, top)), ball);
      k = ball > 0.5 ? mix(vec3(0.7, 0.08, 0.06), vec3(0.75, 0.72, 0.65), step(0.0, sin((x + q.y) * 34.0))) : toys(vec2(q.x, q.y + 0.02), 5.0);
    } else if (trade == 15) {
      // Open bins, heaped.
      hit = inside(vec2(a, q.y), vec2(0.0), vec2(0.26, 0.72 + 0.12 * (1.0 - a * a * 14.0)));
      k = q.y < 0.62 ? mix(vec3(0.7, 0.68, 0.66), vec3(0.55, 0.06, 0.16), step(0.5, fract(q.x * 9.0))) : sweets(vec2(bay * 0.2 + 0.1, 0.15) + vec2(x * 0.16, fract(q.y * 4.0) * 0.1), 3.0) * (0.8 + 0.4 * vnoise(q * 40.0));
    } else if (trade == 16) {
      // Cases with bottles on top.
      float top = 0.3 * floor(1.0 + 2.9 * r);
      vec2 v = vec2(q.x, q.y - top + 0.025);
      vec3 b = bottles(vec2(v.x, clamp(v.y, 0.0, 0.33)), 4.0);
      hit = max(inside(vec2(a, q.y), vec2(0.0), vec2(0.25, top)), inside(vec2(abs(fract(q.x / 0.085) - 0.5) * 0.085, v.y), vec2(0.0), vec2(v.y > 0.21 ? 0.011 : 0.034, 0.31)) * step(a, 0.24));
      k = q.y < top ? vec3(0.36, 0.25, 0.14) * (0.6 + 0.4 * step(0.06, fract(q.y / 0.15))) : b;
    } else if (trade == 17) {
      float tyre;
      hit = bike(vec2(r < 0.5 ? x : -x, q.y), tyre);
      k = tyre > 0.5 ? vec3(0.02) : r < 0.35 ? vec3(0.02) : r < 0.6 ? vec3(0.03, 0.07, 0.16) : r < 0.8 ? vec3(0.05, 0.14, 0.09) : vec3(0.35, 0.04, 0.04);
    } else if (trade == 18) {
      // Zinc buckets with bunches of different height.
      float top = 0.34 + 0.3 * step(0.5, r), full = top + 0.3 + 0.12 * fract(r * 5.0);
      float bunch = inside(vec2(a, q.y), vec2(0.0, top), vec2(0.13 + 0.25 * (q.y - top), full + 0.05 * vnoise(vec2(q.x * 20.0, bay)))), pot = inside(vec2(a, q.y), vec2(0.0, top - 0.3), vec2(0.1 + 0.1 * (q.y - top + 0.3), top));
      hit = max(max(bunch, pot), inside(vec2(a, q.y), vec2(0.0), vec2(0.2, top - 0.3)));
      k = bunch > 0.5 ? bloom(q, bay) : pot > 0.5 ? vec3(0.34, 0.36, 0.37) * (0.7 + 0.5 * smoothstep(0.1, 0.0, a)) : vec3(0.3, 0.2, 0.11);
    } else if (trade == 12) {
      // Piles of the same title on low tables.
      float pile = floor(q.x / 0.18), top = 0.72 + 0.03 * floor(1.0 + 6.0 * h12(vec2(pile, id)));
      hit = inside(vec2(fract(q.x / 0.18), q.y), vec2(0.08, 0.72), vec2(0.92, top));
      k = hit > 0.5 ? mix(vec3(0.7, 0.67, 0.58), 0.12 + 0.5 * vec3(h12(vec2(pile, 1.0)), h12(vec2(pile, 2.0)), h12(vec2(pile, 3.0))), step(0.45, fract(q.y / 0.03))) : vec3(0.32, 0.22, 0.13);
      hit = max(hit, max(inside(vec2(a, q.y), vec2(0.0, 0.66), vec2(0.275, 0.72)), inside(vec2(a, q.y), vec2(0.2, 0.0), vec2(0.24, 0.66))));
    } else if (trade == 6 || trade == 11) {
      hit = step(q.y, 1.2);
      float tray = floor(q.x / 0.28);
      vec3 food = mix(vec3(0.5, 0.27, 0.09), h12(vec2(tray, id)) < 0.4 ? vec3(0.2, 0.32, 0.08) : vec3(0.5, 0.1, 0.05), 0.6 * h12(vec2(tray, 2.0)));
      // Pastry instead of meat and salad: cream, pink icing and chocolate.
      if (trade == 11) food = mix(vec3(0.68, 0.56, 0.38), h12(vec2(tray, id)) < 0.35 ? vec3(0.62, 0.27, 0.3) : vec3(0.13, 0.06, 0.035), step(0.5, h12(vec2(tray, 2.0))));
      float show = inside(vec2(fract(q.x / 0.28), q.y), vec2(0.06, 0.8), vec2(0.94, 1.12));
      k = q.y > 1.15 ? vec3(0.45) : mix(vec3(0.3, 0.31, 0.32), food * (0.6 + 0.7 * vnoise(q * 26.0)), show * step(q.y, 0.96));
      light = k * show * on * 0.7;
    } else if (trade == 7) {
      // A sofa with cushions, a side table with a vase and a standing lamp.
      float sofa = max(inside(vec2(abs(x + 0.35), q.y), vec2(0.0, 0.12), vec2(1.0, 0.46)), max(inside(vec2(abs(x + 0.35), q.y), vec2(0.0, 0.12), vec2(0.85, 0.82)), inside(vec2(abs(x + 0.35), q.y), vec2(0.85, 0.12), vec2(1.0, 0.62))));
      float cushion = inside(abs(vec2(abs(x + 0.35) - 0.55, q.y - 0.62)), vec2(0.0), vec2(0.19, 0.17));
      float shade_ = inside(vec2(abs(x - 1.15), q.y), vec2(0.0, 1.35), vec2(0.27 - 0.35 * (q.y - 1.35), 1.68)), pole = inside(vec2(abs(x - 1.15), q.y), vec2(0.0), vec2(0.015, 1.36));
      hit = max(max(sofa, cushion), max(shade_, pole));
      k = shade_ > 0.5 ? vec3(0.7, 0.62, 0.48) : pole > 0.5 ? vec3(0.05) : cushion > 0.5 ? cloth(h12(vec2(bay, 2.0 + id))) * 1.4 : (cloth(h12(vec2(bay, 8.0 + id))) * 0.8 + 0.08) * (q.y > 0.46 ? 0.85 : 1.0);
      light = vec3(1.0, 0.66, 0.34) * shade_ * on * 0.9;
    } else if (trade == 8) {
      float slab = inside(vec2(fract(q.x / 0.24) * 0.24, q.y), vec2(0.06, 0.94), vec2(0.18, 1.08));
      hit = max(inside(vec2(a, q.y), vec2(0.0, 0.86), vec2(0.72, 0.92)), max(inside(vec2(a, q.y), vec2(0.6, 0.0), vec2(0.66, 0.86)), slab * step(a, 0.7)));
      if (slab > 0.5) { k = vec3(0.02); light = mix(vec3(0.2, 0.5, 0.9), vec3(0.9, 0.5, 0.6), h12(vec2(floor(q.x / 0.24), id))) * on * 0.4; }
    } else if (trade == 9) {
      // Printed cards on wires behind the glass.
      vec2 v = vec2(a, fract((q.y - 0.75) / 0.42) * 0.42);
      float row = floor((q.y - 0.75) / 0.42);
      hit = inside(v, vec2(0.0, 0.03), vec2(0.145, 0.39)) * step(0.0, row) * step(row, 2.0) * step(0.2, h12(vec2(floor(bay / 4.0), id)));
      vec3 view = mix(vec3(0.3, 0.45, 0.6), vec3(0.42, 0.24, 0.17), smoothstep(0.32, 0.26, v.y + 0.05 * h12(vec2(bay, row)))) * (0.7 + 0.5 * vnoise(q * 18.0));
      k = v.y > 0.19 ? mix(vec3(0.75), view, inside(v, vec2(0.0, 0.2), vec2(0.13, 0.375))) : vec3(0.78) * (1.0 - 0.6 * fine * step(v.x, 0.1) * step(0.55, fract(v.y / 0.035)));
    } else {
      // Velvet stands with something that glitters.
      float top = 0.75 + 0.12 * floor(r * 3.0), bust = inside(vec2(a, q.y), vec2(0.0, top), vec2(0.1 - 0.25 * (q.y - top - 0.08), top + 0.24));
      hit = max(inside(vec2(a, q.y), vec2(0.0), vec2(0.25, top)), bust);
      k = bust > 0.5 ? vec3(0.05, 0.045, 0.06) : vec3(0.36, 0.3, 0.26);
      float chain = bust * step(abs(length(vec2(x, q.y - top - 0.2)) - 0.09), 0.008);
      k = mix(k, vec3(0.9, 0.66, 0.26), chain);
      light = vec3(1.0, 0.8, 0.45) * chain * on * 0.6 * fine;
    }
    if (hit > 0.5 && p.z > at && q.x > 0.0 && q.x < w && q.y > 0.0) {
      p = vec3(q, at);
      n = vec3(0.0, 0.0, -1.0);
      c = k;
      own = light;
    }
  } else if (kind == 1) {
    vec2 q = o.xy + d.xy / d.z * 1.3;
    float bay = floor(q.x / 1.5), x = fract(q.x / 1.5) * 1.5 - 0.75, r = h12(vec2(bay, id));
    // Window dressing: a tailor's bust on a stand or a plinth with goods, one per bay.
    float hem = 0.62 + 0.24 * h12(vec2(bay, 9.0 + id));
    float girth = 0.125 + 0.05 * smoothstep(1.12, 1.32, q.y) + 0.06 * smoothstep(1.1, 0.8, q.y);
    girth = mix(girth, 0.045, smoothstep(1.4, 1.5, q.y));
    float torso = inside(vec2(abs(x), q.y), vec2(0.0, hem), vec2(girth, 1.56));
    float figure = max(torso, max(inside(vec2(abs(x), q.y), vec2(0.0), vec2(0.014, 1.0)), inside(vec2(abs(x), q.y), vec2(0.0), vec2(0.15, 0.025))));
    float plinth = inside(vec2(abs(x), q.y), vec2(0.0), vec2(0.45, 0.65 + 0.4 * r)), dressed = trade == 1 ? 0.8 : 0.5;
    if (p.z > 1.3 && q.x > 0.0 && q.x < w && (r < dressed ? figure : plinth) > 0.5) {
      p = vec3(q, 1.3);
      n = vec3(0.0, 0.0, -1.0);
      if (r >= dressed) c = q.y > 0.6 ? goods(q * 1.7, 5.0) : vec3(0.65);
      else if (torso < 0.5) c = vec3(0.09, 0.06, 0.04);
      else {
        float round_ = clamp(x / girth, -1.0, 1.0), coat = h12(vec2(bay, 3.0 + id));
        // An open collar shows the second garment, and so does what hangs below the jacket.
        float under = max(step(abs(x), (q.y - 1.16) * 0.2), step(q.y, 0.92));
        c = q.y > 1.5 ? vec3(0.42, 0.33, 0.24) : cloth(mix(coat, fract(coat + 0.45), under));
        float fold = vnoise(vec2(x * 34.0, q.y * 4.0) + bay * 7.0);
        c *= (0.4 + 0.6 * sqrt(1.0 - round_ * round_)) * (0.8 + 0.35 * fold) * (1.0 - 0.4 * step(abs(abs(x) - (q.y - 1.16) * 0.2), 0.006) * step(1.16, q.y));
        n = normalize(vec3(round_ * 0.8, 0.0, -1.0));
      }
    }
  } else if (kind == 6) {
    // Two rows of tables with chairs; a candle on some of them.
    for (int row = 0; row < 2; row++) {
      float at = row == 0 ? 1.2 : 3.4;
      vec2 q = o.xy + d.xy / d.z * at;
      float bay = floor(q.x / 1.9), x = fract(q.x / 1.9) * 1.9 - 0.95, r = h12(vec2(bay, id + float(row)));
      float top = inside(vec2(abs(x), q.y), vec2(0.0, 0.71), vec2(0.38, 0.75)), leg = inside(vec2(abs(x), q.y), vec2(0.0), vec2(0.03, 0.71));
      float back = inside(vec2(abs(x), q.y), vec2(0.6, 0.42), vec2(0.64, 0.9)), seat = inside(vec2(abs(x), q.y), vec2(0.28, 0.42), vec2(0.64, 0.46));
      float feet = max(inside(vec2(abs(x), q.y), vec2(0.3, 0.0), vec2(0.325, 0.42)), inside(vec2(abs(x), q.y), vec2(0.61, 0.0), vec2(0.64, 0.42)));
      float jar = inside(vec2(abs(x), q.y), vec2(0.0, 0.75), vec2(0.035, 0.84)) * step(r, 0.6);
      float chair = max(back, max(seat, feet));
      if (q.x > 0.0 && q.x < w && p.z > at && max(max(top, leg), max(chair, jar)) > 0.5) {
        p = vec3(q, at);
        n = vec3(0.0, 0.0, -1.0);
        c = chair > 0.5 ? vec3(0.1, 0.06, 0.035) : vec3(0.34, 0.21, 0.11);
        if (jar > 0.5) own = vec3(1.0, 0.5, 0.16) * on * 0.9;
      }
    }
  } else if (kind == 2) {
    vec2 q = o.xy + d.xy / d.z * 2.2;
    float x = fract(q.x / 1.7) * 1.7;
    float desk = max(inside(vec2(x, q.y), vec2(0.1, 0.7), vec2(1.6, 0.75)), inside(vec2(x, q.y), vec2(0.55, 0.85), vec2(1.15, 1.22)));
    if (p.z > 2.2 && desk > 0.5) { p = vec3(q, 2.2); c = q.y > 0.8 ? vec3(0.02) : vec3(0.5, 0.45, 0.38); n = vec3(0.0, 0.0, -1.0); }
  } else if (kind == 3) {
    // Flights of stairs run diagonally behind the window.
    vec2 q = o.xy + d.xy / d.z * 1.4;
    float rail = abs(q.y - 0.9 - q.x / w * h * 0.8);
    if (rail < 0.12) { p = vec3(q, 1.4); c = vec3(0.4); }
    if (rail > 0.5 && rail < 0.53) c = vec3(0.12);
  }

  vec3 bulb = vec3(w * 0.5, h - (kind == 0 ? 0.75 : 0.3), deep * 0.45), to = bulb - p;
  float d2 = dot(to, to);
  vec3 tone = kind == 1 ? mix(warm, vec3(1.0, 0.9, 0.76), 0.75) : kind == 2 || kind == 3 ? vec3(1.0, 0.93, 0.8) : warm;
  float level = kind == 1 ? 0.6 : kind == 6 ? 0.42 : kind == 2 ? 0.45 : kind == 3 ? 0.3 : 0.16 + 0.34 * pick(17.0) * pick(17.5);
  // One lamp plus what the walls throw back; corners and the space under the furniture stay darker.
  float corner = smoothstep(0.0, 0.5, min(min(p.x, w - p.x), min(p.y, h - p.y)));
  float lamp = (0.28 + (kind == 1 || kind == 2 || kind == 6 ? 0.7 : 1.5) * max(0.15, dot(n, to) / sqrt(d2 + 0.01)) / (0.8 + d2)) * (0.65 + 0.35 * corner);
  vec3 daylight = uSky * 0.5 * exp(-p.z * 0.6) * (0.5 + 0.5 * corner);
  vec3 light = tone * level * on * lamp + vec3(0.2, 0.34, 0.7) * screen * 0.12 + daylight;
  vec3 seen = c * light + own;
  if (kind == 0 && pick(18.0) < 0.75) {
    // The shade of the hanging lamp above the table.
    vec3 m = bulb - o;
    float near = length(m - d * dot(m, d) / dot(d, d));
    seen = mix(seen, tone * (0.25 + 1.3 * on), (1.0 - smoothstep(0.13, 0.17, near)) * step(bulb.z, p.z));
  }

  if (kind == 0) {
    // Curtains and blinds hang just behind the glass. After dark about a third of the rooms have closed them.
    float type = pick(19.0), shut = step(pick(20.0), mix(0.06, 0.38, uNight));
    vec2 q = o.xy + d.xy / d.z * 0.14;
    float fold = 0.5 + 0.5 * sin(q.x * 46.0 + 3.0 * sin(q.x * 9.0 + id));
    vec3 cloth = paint(21.0), behind = (tone * level * on * 0.3 + uSky * 0.35);
    float cover = 0.0;
    // Somebody behind it heard a noise: closed curtains part a little, open ones sway.
    float stir = uStir.w * (1.0 - smoothstep(3.0, 4.5, distance(vPos, uStir.xyz)));
    if (type < 0.6) {
      float drawn = shut > 0.5 ? (stir > 0.0 ? w * (0.5 - 0.09 * stir) : w) : w * (0.13 + 0.12 * stir * (0.5 + 0.5 * sin(uTime * 4.0)));
      cover = max(step(q.x, drawn), step(w - drawn, q.x));
      cloth *= mix(0.8, 0.55 + 0.6 * fold, fine);
    } else if (type < 0.8) {
      // Net curtain: the room is a blur behind it.
      cover = 0.5 * (1.0 - step(0.001, stir) * step(abs(q.x - w * 0.35), 0.1 * w * stir));
      cloth = vec3(0.6) * mix(0.85, 0.7 + 0.3 * fold, fine);
    } else if (type < 0.92) {
      // Slats close to the size of a pixel would beat against the grid of the screen.
      float slat = fract(q.y / 0.05), apart = fine * (1.0 - smoothstep(0.12, 0.3, fwidth(vMetric.y) / 0.05));
      cover = mix(0.75, smoothstep(0.2, 0.3, slat), apart) * max(shut, step(h * 0.55, q.y));
      cloth = vec3(0.72) * mix(0.75, 0.5 + 0.5 * slat, apart);
    } else cover = step(mix(h * 0.78, 0.0, shut), q.y);
    seen = mix(seen, cloth * behind, cover);
  }
  // Dust and dried rain catch daylight without blurring the reflection. Shops wash their windows and so do most homes.
  float dust = kind == 1 || kind == 6 ? 0.25 : pick(27.0) < 0.66 ? 0.25 : 0.7;
  float runs = smoothstep(0.5, 0.85, vnoise(vec2(vMetric.x * 55.0 + 0.7 * vnoise(vMetric * 4.0), vMetric.y * 2.1) + id)) * vnoise(vMetric * vec2(2.0, 1.1) + id);
  float film = dust * fine * (0.1 * smoothstep(0.3, 0.75, fbm3(vMetric * vec2(1.7, 1.2) + id)) + 0.06 * runs);
  s.glow = mix(seen * 0.9 * (tint / max(tint.r, max(tint.g, tint.b))), uSky * 0.45, film);
}
`,nD=class e{map;constructor(e,t,n){let r=fE.replace(`QUAY`,``),i=fE.replace(`QUAY`,`s.color = mix(s.color, vec3(0.05, 0.06, 0.035), (1.0 - smoothstep(0.1, 0.9, vMetric.y)) * (0.4 + 0.5 * mid));`),a=function(){let e=new Float32Array(TS.length*20);return TS.forEach((t,n)=>{let r=wS[t],i=r.odd??[1,1,1];e.set([cS[r.mode],sS[r.bond??`half`],...r.size,r.joint,r.relief,r.rough,r.spread,...r.mortar.map(aC),r.share??0,...i,r.metal??0,r.porous,r.follow??0,0,0],n*20)}),{data:e,width:5,height:TS.length}}(),o=new nd(a.data,a.width,a.height,P,T);o.needsUpdate=!0,this.map=new Map([sE(`ground`,{surface:`
const vec4 LAID[22] = ${rE(Object.values(tE).map(([e,t,n])=>[wT.indexOf(e),eE[t],n*Math.PI/180,+(e===`grass`)]))};
const vec4 WATER[22] = ${rE(Object.entries(tE).map(([e,[,,,t,n]])=>[t,n,+(e===`spray`),0]))};
${cE}
${lE}
void surface(inout Surface s, vec3 eye, vec3 N) {
  int cls = clamp(int(vData.x + 0.5), 0, 21);
  vec4 laid = LAID[cls];
  int layer = int(laid.x), mode = int(laid.y);
  // East and north, so the paving angle has its usual sense.
  vec2 p = vec2(vPos.x, -vPos.z);
  float angle = mode == 0 ? 0.0 : vData.y + laid.z;
  vec2 T = vec2(cos(angle), sin(angle)), B = vec2(-T.y, T.x);
  vec2 pn = vec2(vNear.x, -vNear.z), home = vec2(vHome.x, -vHome.y);
  vec2 near = vec2(dot(pn, T), dot(pn, B)), origin = vec2(dot(home, T), dot(home, B)), q = near + origin, qx = dFdx(near), qy = dFdy(near);
  float broad = fbm3(p * 0.09), mid = fbm3(p * 0.55 + 31.0), away = length(eye);
  // Settled ground: a few millimetres over a metre, a centimetre over four. This is what bends a reflection far away.
  vec2 sag = 0.0035 * hollow(p * 0.9) * 0.9 + 0.011 * hollow(p * 0.23 + 7.0) * 0.23;
  float flatness = smoothstep(0.985, 0.9995, normalize((vec4(N, 0.0) * viewMatrix).xyz).y);
  float basin = fbm3(p * 0.23 + 3.0) * 0.72 + vnoise(p * 1.3) * 0.28;
  // Awnings and canopies keep the ground below them dry, with a ragged edge.
  vec3 above = vPos + vec3((mid - 0.5) * 0.5, 0.4, (broad - 0.5) * 0.5);
  float shelter = 0.25 * (open(above + vec3(0.2, 0.0, 0.1)) + open(above + vec3(-0.2, 0.0, 0.15)) + open(above + vec3(0.1, 0.0, -0.2)) + open(above + vec3(-0.15, 0.0, -0.2)));
  // Below the jets it never dries.
  float water = max(uWet * mix(0.3, 1.0, shelter), WATER[cls].z);
  // Open on one side and covered on the other: the foot of a wall below its eaves. Rain splashes up there, nobody walks and no sun dries it.
  float foot_ = 0.0;
  if (away < 26.0) {
    vec3 up = vPos + vec3((mid - 0.5) * 0.5, 1.2, (broad - 0.5) * 0.5);
    float roofed = 1.0 - 0.25 * (open(up + vec3(0.6, 0.0, 0.0)) + open(up - vec3(0.6, 0.0, 0.0)) + open(up + vec3(0.0, 0.0, 0.6)) + open(up - vec3(0.0, 0.0, 0.6)));
    foot_ = min(1.0, 5.0 * roofed * (1.0 - roofed)) * (0.35 + 0.65 * smoothstep(0.3, 0.7, vnoise(p * 2.3 + 5.0))) * (1.0 - smoothstep(18.0, 26.0, away));
  }
  // Round a tree, see buildRoots in builders/gutter.ts.
  float root = clamp(vData.z - 1.0, 0.0, 1.0), damp = max(foot_, root * (0.5 + 0.5 * vnoise(p * 3.1 + 2.0)));
  water = min(1.0, water + 0.22 * damp * smoothstep(0.03, 0.25, water));
  // Along the kerb, see builders/gutter.ts: water stays there longest and leaves its dirt.
  float gutter = vData.w * (0.55 + 0.9 * vnoise(p * 1.7 + 11.0)) * smoothstep(0.0, 0.25, vData.w);
  water = min(1.0, water + 0.4 * gutter * smoothstep(0.05, 0.3, water));
  basin += 0.22 * gutter;
  // Wheel paths, see buildTracks: a few millimetres lower and smoother. Tyres throw the damp out of them, but in the rain they fill first.
  float track = smoothstep(0.0, 0.8, -vData.w) * (0.6 + 0.4 * mid);
  water *= 1.0 - 0.45 * track * (1.0 - smoothstep(0.45, 0.75, water));
  basin += 0.12 * track * smoothstep(0.6, 0.8, water);
  vec2 slope;
  float porous = WATER[cls].x, soaked, film, relief;

  if (mode > 0) {
    Bond bond = Bond(layer == ${wT.indexOf(`herring`)} ? 0 : 1, vec2(0.0), vec2(0.21, 0.105), 0.007, 0.007, 0.006, 0.024, 0.02);
    // One driveway in three; the direction is the only number that stays the same over a whole driveway.
    if (layer == ${wT.indexOf(`clinker`)} && int(vData.y * 81.169 + 0.5) % 3 == 0) bond.kind = 2;
    if (mode == 1) bond = Bond(1, vec2(0.0), vec2(0.3), 0.004, 0.004, 0.004, 0.007, 0.004);
    if (mode == 3) bond = Bond(1, vec2(0.0), vec2(0.13, 0.11), 0.014, 0.022, 0.012, 0.03, 0.09);
    if (mode == 4) bond = Bond(1, vec2(0.0), vec2(1.0, 0.8), 0.005, 0.004, 0.003, 0.003, 0.001);
    bond.tilt *= uBrick.y * (1.0 + 2.0 * root);
    bed = mix(0.002, 0.01, smoothstep(0.25, 0.8, vnoise(p * 0.9 + 43.0)) * (1.0 - damp)) * min(1.0, bond.gap / 0.007);
    bond.bulge *= uBrick.y;
    // Count whole repeats of the bond up to this tile, and only measure the rest.
    vec2 lap = bond.kind == 1 ? vec2(1.0, 2.0) : vec2(4.0), period = lap * (bond.kind == 1 ? bond.size : bond.size.yy), laps = floor(origin / period);
    bond.base = laps * lap;
    q = near + (origin - laps * period);
    // How much ground one pixel covers, and whether a single stone can still be told from its neighbours.
    float foot = max(length(qx), length(qy)), seen = 1.0 - smoothstep(0.35, 1.3, foot / bond.size.y), rims = 1.0 - smoothstep(0.15, 0.9, foot / bond.rim);
    vec3 look = (vec4(normalize(eye), 0.0) * viewMatrix).xyz;
    if (away < 5.0 && uTrace.x > 0.0) q = sunk(q, bond, vec2(dot(vec2(look.x, -look.z), T), dot(vec2(look.x, -look.z), B)) / max(-look.y, 0.12), uBrick.w * (1.0 - smoothstep(3.0, 5.0, away)));
    Stone k = stoneAt(q, bond);
    vec2 r1 = h22(k.id * 1.37 + 3.1), r2 = h22(k.id * 2.11 + 41.7);
    vec2 lean;
    float gap, high = profile(k, bond, r1, r2, lean, gap);
    // Beyond the size of a joint its share of the surface is what counts.
    float share = 1.0 - (1.0 - bond.gap / bond.size.x) * (1.0 - bond.gap / bond.size.y);
    float joint = mix(share, clamp(0.5 + gap / max(foot, 0.0012), 0.0, 1.0), 1.0 - smoothstep(0.3, 1.0, foot / bond.size.y));

    // Grain of fired clay or cast concrete from a scan of one: every stone takes its own piece of it.
    vec2 cut = vec2(k.at.x * k.turn.x - k.at.y * k.turn.y, k.at.x * k.turn.y + k.at.y * k.turn.x) + r1 * 5.0;
    const float grainSize = 0.55;
    Texel g = texel(float(${wT.indexOf(`asphalt`)}), cut / grainSize, qx / grainSize, qy / grainSize);
    float speck = dot(g.c, vec3(0.3333)) / dot(MEAN[${wT.indexOf(`asphalt`)}], vec3(0.3333));
    float pits = smoothstep(0.68, 0.86, vnoise(cut * 560.0) * 0.6 + vnoise(cut * 230.0) * 0.4) * (1.0 - smoothstep(0.0008, 0.004, foot));

    vec3 base = vColor.rgb;
    if (min(base.r, min(base.g, base.b)) > 0.97) base = MEAN[layer];
    // Out of one kiln come pink, purple-grey and yellow-brown bricks; concrete tiles only differ in brightness.
    float clay = mode == 2 ? 1.0 : mode == 3 ? 0.5 : 0.12;
    vec3 hue = r2.x < 0.45 ? vec3(1.07, 0.95, 0.92) : r2.x < 0.75 ? vec3(0.86, 0.9, 1.02) : r2.x < 0.92 ? vec3(1.08, 1.0, 0.78) : vec3(0.72, 0.68, 0.72);
    float tone = mix(0.74, 1.28, r1.x * 0.65 + r2.y * 0.35);
    // A slab or brick that was replaced last year.
    tone *= mode == 1 || mode == 4 ? mix(0.95, 1.0, tone) / max(tone, 0.01) * (0.92 + 0.16 * r1.x + 0.2 * step(0.965, r2.y)) : 1.0;
    s.color = base * mix(vec3(1.0), mix(vec3(1.0), hue, clay) * tone, mix(0.25, 1.0, seen)) * mix(1.0, speck, 0.55) * (1.0 - 0.3 * pits);
    s.color *= (0.84 + 0.32 * broad) * (0.88 + 0.24 * mid);
    // Edges wear pale, and tyres and soles polish the middle of the way.
    float worn = smoothstep(0.35, 0.75, fbm3(p * 0.35 + 17.0)), rim = smoothstep(-bond.rim * 1.6, 0.0, gap) * (1.0 - joint);
    s.color *= 1.0 + 0.22 * rim * rims;
    s.rough = clamp(0.86 + uBrick.z * ((r1.y - 0.5) * 0.2 + (speck - 1.0) * 0.1 + 0.08 * pits - worn * 0.13 * r2.x - 0.09 * rim * rims), 0.5, 0.97);

    // Sand lies in the joints, with moss where nobody treads and dirt elsewhere.
    float sand = vnoise(pn * 420.0) * 0.6 + vnoise(pn * 170.0) * 0.4, moss = smoothstep(0.56, 0.72, fbm3(p * 0.8 + 5.0) + 0.15 * (r1.x - 0.5)) * (1.0 - 0.7 * worn);
    moss = max(moss, 0.9 * damp);
    vec3 sandy = mix(vec3(0.17, 0.14, 0.105) * (0.55 + 0.75 * sand), vec3(0.05, 0.065, 0.022) * (0.6 + 0.8 * sand), moss);
    // Grit that rolled in and never came out: pale and dark crumbs, and bits of last autumn.
    float close = 1.0 - smoothstep(0.0012, 0.0035, foot);
    vec2 crumb = pn * 170.0, which = floor(crumb) + mod(floor(home * 170.0), 4096.0);
    float lump = step(0.72, h12(which)) * (1.0 - smoothstep(0.25, 0.48, length(fract(crumb) - 0.5))), sort_ = h12(which + 5.0);
    sandy = mix(sandy, sort_ < 0.5 ? vec3(0.3, 0.28, 0.25) : sort_ < 0.8 ? vec3(0.09, 0.055, 0.025) : vec3(0.03), lump * close);
    s.color = mix(s.color, sandy, joint * 0.92);
    if (mode == 1 || mode == 4) {
      // One slab in fifty broke under a van.
      float turn = r1.x * 6.2832, off = dot(k.at, vec2(cos(turn), sin(turn))) + (r2.x - 0.5) * 0.12 + (vnoise(k.at * 22.0 + r1 * 30.0) - 0.5) * 0.035;
      s.color *= 1.0 - 0.75 * step(0.98, h12(k.id + 23.0)) * (1.0 - smoothstep(0.0012, 0.003 + foot, abs(off))) * min(1.0, 0.004 / max(foot, 0.001));
    }
    s.rough = mix(s.rough, 0.96, joint);

    // What the pixel can no longer show as slope it shows as roughness, so far bricks do not turn into polished floor.
    vec2 tilt = (r2 + h22(k.id * 3.7 + 9.0) - 1.0) * bond.tilt;
    vec2 local = (tilt + k.at / bond.size * bond.bulge * 2.0) * seen + uBrick.x * lean * rims * (1.0 - joint * 0.6);
    vec2 grit = uBrick.x * (g.n.xy * 0.34 * (1.0 - joint) + joint * (vec2(vnoise(pn * 300.0), vnoise(pn * 300.0 + 71.0)) - 0.5) * 0.9 * rims);
    // From the frame of the stone to that of the bond.
    local = vec2(local.x * k.turn.x - local.y * k.turn.y, local.x * k.turn.y + local.y * k.turn.x) + grit;
    slope = local.x * T + local.y * B;
    relief = bond.tilt * bond.tilt * 2.0 * (1.0 - seen) + 0.012 * (1.0 - rims) * bond.rim / 0.007;

    // Each brick drinks at its own rate; the joints stay wet longest.
    float wetness = water * 1.25 + (basin - 0.5) * 0.75 * smoothstep(0.05, 0.35, water) + uBrick.z * (r1.y - 0.5) * 0.75 * seen * smoothstep(0.02, 0.2, water) + joint * 0.12 - high * 12.0 * rims;
    soaked = smoothstep(0.22, 0.75, wetness);
    film = smoothstep(0.72, 1.15, wetness) * (1.0 - joint * 0.7);
    s.ao = mix(1.0, 0.45, joint) * (1.0 - 0.2 * pits);
    s.cavity = mix(1.0, 0.4, joint);
    s.note = vec4(h12(k.id), h12(k.id + 5.0), h12(k.id + 11.0), clamp(0.5 + high * 60.0, 0.0, 1.0));
  } else {
    vec2 uv = q / SIZE[layer];
    Texel t = shuffled(laid.x, uv, p);
    if (layer == ${wT.indexOf(`slab`)}) {
      // The scan is a badly worn floor; street concrete is much more even.
      t.c = mix(MEAN[layer], t.c, 0.35);
      t.n = normalize(vec3(t.n.xy * 0.4, t.n.z));
    }
    s.color = tinted(t.c, MEAN[layer], vColor.rgb);
    bool tar = layer == ${wT.indexOf(`asphalt`)};
    s.color *= tar ? (0.88 + 0.24 * broad) * (0.93 + 0.14 * mid) : (0.78 + 0.44 * broad) * (0.86 + 0.28 * mid);
    s.rough = max(t.r, 0.7);
    if (tar) {
      // Broken stone of half a centimetre, worn bare on top, in darker bitumen. Too small to show from further off than a few metres.
      float foot = max(length(qx), length(qy)), chips = 1.0 - smoothstep(0.0015, 0.007, foot);
      vec2 cell = pn * 150.0 + 0.8 * vec2(vnoise(pn * 210.0), vnoise(pn * 210.0 + 9.0));
      vec2 id = floor(cell) + mod(floor(home * 150.0), 4096.0), d = fract(cell) - 0.5;
      float stone = (1.0 - smoothstep(0.24, 0.5, length(d))) * step(0.25, h12(id)), tone = h12(id + 7.0);
      s.color *= mix(1.0, mix(0.72, 0.85 + 0.65 * tone * tone, stone), chips);
      s.rough = mix(s.rough, stone > 0.5 ? 0.72 : 0.95, chips * 0.6);
      t.n = normalize(vec3(t.n.xy + d * stone * chips * 0.5, t.n.z));
      // Where the road was cut open and closed again the new bitumen is darker, with a sealed seam around it.
      vec2 way = vec2(cos(vData.y), sin(vData.y)), road = vec2(dot(p, way), dot(p, vec2(-way.y, way.x)));
      vec2 plot = floor(road / vec2(17.0, 11.0)), w = road - plot * vec2(17.0, 11.0), pick = h22(plot + 3.0);
      vec2 edge = abs(w - vec2(8.5, 5.5) - (pick - 0.5) * 4.0) - vec2(1.0 + 2.6 * pick.y, 0.7 + 0.8 * pick.x);
      float out_ = max(edge.x, edge.y) + 0.03 * (vnoise(p * 5.0) - 0.5), mended = step(0.72, h12(plot + 11.0));
      // Old bitumen splits in long wandering lines, and only on some stretches.
      float split = abs(vnoise(p * 0.55 + 0.3 * vec2(vnoise(p * 3.1), vnoise(p * 3.1 + 17.0))) - 0.5) / 0.6;
      s.color *= 1.0 - 0.55 * (1.0 - smoothstep(0.002, 0.007 + foot, split)) * smoothstep(0.55, 0.68, vnoise(p * 0.06 + 5.0)) * (0.007 / (0.007 + foot));
      s.color *= 1.0 - mended * (0.2 * (1.0 - smoothstep(-0.01, 0.01, out_)) + 0.4 * (1.0 - smoothstep(0.02, 0.035 + foot, abs(out_))));
    }
    s.color *= 1.0 - 0.32 * track;
    s.rough -= 0.16 * track;
    s.ao = 0.55 + 0.45 * smoothstep(0.0, 0.5, t.h);
    if (laid.w > 0.5) {
      // A December lawn: worn, yellowed and muddy in patches.
      float bare = smoothstep(0.6, 0.78, fbm3(p * 0.4 + 11.0));
      s.color = mix(s.color * mix(vec3(1.12, 1.0, 0.8), vec3(0.9, 1.0, 0.92), mid), vec3(0.075, 0.058, 0.038) * (0.6 + t.h), bare * 0.6);
      s.rough = max(s.rough, 0.75);
    } else s.color *= mix(vec3(1.0), vec3(0.72, 0.74, 0.62), smoothstep(0.5, 0.75, fbm3(p * 0.8 + 5.0)) * 0.6);
    slope = t.n.xy / max(t.n.z, 0.3);
    relief = 0.0;
    float wetness = water * 1.25 + (basin - 0.5) * 0.75 * smoothstep(0.05, 0.35, water) + (0.5 - t.h) * 0.3;
    soaked = smoothstep(0.22, 0.75, wetness);
    // Blades of grass and leaves break the film; only standing water shines there.
    film = laid.w > 0.5 || layer == ${wT.indexOf(`leaf`)} ? 0.0 : smoothstep(0.72, 1.15, wetness);
    s.note.w = t.h;
  }
  slope += uBrick.w * sag * flatness;
  s.color *= 1.0 - 0.38 * min(1.0, gutter);
  // Algae and dirt, thickest where it stays damp.
  s.color *= mix(vec3(1.0), vec3(0.66, 0.71, 0.58), damp * (laid.w > 0.5 ? 0.0 : 0.8));

  // Water in the pores darkens; a film smooths the grain but follows the stone; only a puddle is level.
  s.color *= mix(vec3(1.0), pow(max(s.color, 1e-4), vec3(0.25)) * 0.95, soaked * porous * 1.25);
  s.rough = mix(s.rough, s.rough * 0.78, soaked);
  s.rough = mix(s.rough, 0.14 + 0.3 * s.rough, film);
  float level = 1.02 - 0.42 * water * WATER[cls].y;
  float pool = smoothstep(level - 0.04, level + 0.05, basin * 1.1) * flatness * step(0.01, WATER[cls].y) * smoothstep(0.45, 0.7, water);
  s.color *= 1.0 - pool * 0.55;
  s.rough = mix(s.rough, 0.05, smoothstep(0.2, 0.9, pool));
  s.ao = mix(s.ao, 1.0, pool);
  s.cavity = mix(s.cavity, 1.0, pool);
  s.mirror = mix(1.0, 0.2, pool);
  s.moist = max(max(soaked * 0.4, film * 0.75), pool);
  vec2 rings = max(uRain, WATER[cls].z) > 0.01 ? ripples(p, max(uRain, WATER[cls].z)) * (1.0 - smoothstep(6.0, 22.0, away)) * 0.22 : vec2(0.0);
  // The vector runs along east and north; world z points south.
  slope = mix(slope, rings, pool);
  s.n = normalize(N + mat3(viewMatrix) * vec3(slope.x, 0.0, -slope.y));
  s.rough = sqrt(sqrt(min(1.0, pow(s.rough, 4.0) + relief * (1.0 - pool) + spread(s.n) * (1.0 - pool))));
}
`,layers:e,mirror:.25}),sE(`water`,{surface:eD,mirror:1}),sE(`kerb`,{surface:r,layers:e,mirror:.1}),sE(`quay`,{surface:i,layers:e}),sE(`wall`,{surface:uE,layers:t,uniforms:{uWalls:{value:o}}}),sE(`roof`,{surface:dE,layers:n}),sE(`trim`,{surface:pE,sway:`z`,corners:!0}),sE(`glass`,{surface:tD,mirror:1,steady:!0}),sE(`emissive`,{surface:mE}),sE(`foliage`,{surface:hE,layers:e,sway:`x`},{side:2})].map(e=>[e.name,e]))}static async load(t,n=1024){let r=Math.min(8,t.capabilities.getMaxAnisotropy()),i=Math.min(1024,n);return new e(...await Promise.all([CT(wT,i,r),CT(TT,n,r),CT(ET,i,r)]))}material(e){return this.map.get(e)||(console.error(`unknown material "${e}", drawn as trim`),this.map.set(e,this.map.get(`trim`)),this.map.get(e))}},Q=(e,t=.6,n=0,r=0)=>({color:e,rough:t,metal:n,tint:r});function rD(){let e=new a_({vertexColors:!0,roughness:.3,emissive:0xffffff,emissiveIntensity:2.5});return e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance *= vColor.rgb;`)},e}var iD={paint:function(){let e=new a_({vertexColors:!0});return e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 surf;
varying vec3 vSurf;
varying vec2 vCorner;`).replace(`#include <color_vertex>`,`#include <color_vertex>
vSurf = surf;
vCorner = uv;
#ifdef USE_INSTANCING_COLOR
vColor.rgb = color.rgb * mix(vec3(1.0), instanceColor.rgb, surf.z);
#endif`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vSurf;
varying vec2 vCorner;
${ww}`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
normal = eased(-vViewPosition, normal);`).replace(`#include <color_fragment>`,`diffuseColor.rgb *= max(vColor.rgb, 0.0);`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = clamp(vSurf.x, 0.0, 1.0);`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = clamp(vSurf.y, 0.0, 1.0);`)},e}(),glow:rD(),signal:rD(),art:new a_({vertexColors:!0,roughness:.45,alphaTest:.5}),twig:_E(vE(`twig`,512,.95,[bE(0),bE(0),bE(0),bE(.16)])),leaf:_E(function(e){let t=new a_({vertexColors:!0,roughness:.95,side:2,alphaTest:.3});if(typeof document>`u`)return t;let n=document.createElement(`canvas`);n.width=n.height=512;let r=7;return e(n.getContext(`2d`),()=>(r=r*16807%0x7fffffff)/0x7fffffff),t.map=g7(n),t.map.colorSpace=nn,t.map.anisotropy=4,t}(function(e,t){e.lineCap=`round`;let n=(n,r,i,a)=>{for(let o=0;o<a;o+=5){let a=n+Math.sin(i)*o,s=r-Math.cos(i)*o;e.strokeStyle=`rgb(${34+t()*34},${54+t()*38},${30+t()*20})`,e.lineWidth=3.5;for(let n of[-1,1]){let r=i+n*(.7+t()*.5);e.beginPath(),e.moveTo(a,s),e.lineTo(a+Math.sin(r)*24,s-Math.cos(r)*24),e.stroke()}}};n(256,505,0,450);for(let e=0;e<16;e++)n(256,460-e*24,(e%2?1:-1)*(.8+t()*.5),190*(1-e/22))})),tuft:function(){let e=new a_({vertexColors:!0,roughness:.95});return e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
#ifdef USE_INSTANCING
transformed *= 1.0 - smoothstep(24.0, 32.0, distance((modelMatrix * instanceMatrix[3]).xyz, cameraPosition));
#endif`)},e}(),bark:_E(sE(`bark`,{surface:`
float h13(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.zyx + 31.32);
  return fract((p.x + p.y) * p.z);
}
float solid(vec3 p) {
  vec3 i = floor(p), k = fract(p);
  k = k * k * (3.0 - 2.0 * k);
  vec2 o = vec2(0.0, 1.0);
  return mix(
    mix(mix(h13(i), h13(i + o.yxx), k.x), mix(h13(i + o.xyx), h13(i + o.yyx), k.x), k.y),
    mix(mix(h13(i + o.xxy), h13(i + o.yxy), k.x), mix(h13(i + o.xyy), h13(i + o.yyy), k.x), k.y), k.z);
}
void surface(inout Surface s, vec3 eye, vec3 N) {
  // Metres in the straightened branch: across the trunk in xy and along it in z, so the grain has no seam and follows every bend.
  vec3 p = vData.xyz;
  float r = max(vMetric.x, 0.004), y = vMetric.y, thick = smoothstep(0.02, 0.14, r);
  // Detail smaller than a pixel would crawl.
  float px = max(length(fwidth(p)), 1e-4), mid = 1.0 - smoothstep(0.015, 0.06, px), fine = 1.0 - smoothstep(0.004, 0.016, px);
  float grain = mix(0.5, solid(p * vec3(150.0, 150.0, 45.0)), fine), broad = solid(p * vec3(6.0, 6.0, 1.7) + 9.0);
  vec3 q = p + 0.018 * (solid(p * vec3(14.0, 14.0, 9.0)) - 0.5);
  vec3 c = vColor.rgb;
  float h, depth;
  s.rough = 0.92;
  if (vData.w > 0.5 && vData.w < 1.5) {
    // Plane: plates flake off and leave pale patches with a thin dark rim.
    float a = solid(q * vec3(13.0, 13.0, 7.0)), b = solid(q * vec3(19.0, 19.0, 10.0) + 40.0);
    float pale = smoothstep(0.53, 0.56, a), young = smoothstep(0.6, 0.63, b);
    c = mix(c, vec3(0.43, 0.41, 0.33), pale * 0.8);
    c = mix(c, vec3(0.25, 0.25, 0.18), young * 0.7);
    float rim = (1.0 - smoothstep(0.0, 0.025, abs(a - 0.53))) * mid;
    c *= (1.0 - 0.35 * rim) * (0.8 + 0.4 * grain);
    h = 1.0 - 0.5 * pale - 0.3 * young + 0.15 * grain;
    depth = 0.004;
    s.rough = 0.82;
  } else if (vData.w > 1.5 && vData.w < 2.5) {
    // Birch: papery white with breathing pores across the stem, black fissures at the foot and on old branch scars, brown twigs.
    float pore = smoothstep(0.66, 0.74, solid(q * vec3(9.0, 9.0, 62.0))) * mid;
    float scar = smoothstep(0.7, 0.76, solid(q * vec3(11.0, 11.0, 13.0) + 3.0) + 0.17 * (1.0 - smoothstep(0.1, 1.4, y)));
    c *= 0.82 + 0.25 * broad + 0.1 * grain;
    c = mix(c, vec3(0.07, 0.06, 0.052), max(pore * 0.75, scar * 0.92));
    c = mix(vec3(0.1, 0.065, 0.05), c, smoothstep(0.018, 0.05, r));
    h = 1.0 - 0.7 * scar + 0.1 * grain * scar;
    depth = 0.008;
    s.rough = 0.78;
  } else if (vData.w > 3.5) {
    // Spruce: thin round scales of a centimetre or two, grey where they weather and brown where one has come off.
    float a = solid(q * vec3(85.0, 85.0, 48.0)), b = solid(q * vec3(38.0, 38.0, 20.0) + 13.0);
    float scale_ = mix(0.6, smoothstep(0.25, 0.6, a), mid);
    c = mix(c, vec3(0.12, 0.075, 0.05), smoothstep(0.62, 0.74, b) * 0.6 * mid);
    c *= (0.62 + 0.5 * scale_) * (0.75 + 0.3 * grain + 0.25 * broad);
    h = 0.4 + 0.6 * scale_ + 0.1 * grain;
    depth = 0.006;
  } else {
    bool pine = vData.w > 2.5;
    float flat_ = pine ? 0.8 : 1.0;
    // Ridges join and part along the stem: the furrow is where slow noise crosses its middle.
    float a = abs(solid(q * vec3(34.0 * flat_, 34.0 * flat_, pine ? 11.0 : 3.4)) - 0.5) * 2.0;
    float b = abs(solid(q * vec3(62.0, 62.0, 13.0) + 21.0) - 0.5) * 2.0;
    float ridge = smoothstep(0.02, 0.4, a) * (0.7 + 0.3 * smoothstep(0.0, 0.35, b));
    ridge = mix(0.72, ridge, mix(0.35, 1.0, mid) * mix(0.35, 1.0, thick));
    if (pine) c = mix(c, vec3(0.36, 0.15, 0.065), smoothstep(4.0, 8.0, y + broad * 2.0) * 0.8);
    // The plates of a pine lie flatter than the ridges of an oak.
    c *= (pine ? 0.7 + 0.35 * ridge : 0.42 + 0.75 * ridge) * (0.72 + 0.35 * grain + 0.25 * broad);
    h = ridge + 0.12 * grain;
    depth = 0.016;
  }
  vec3 world = normalize((vec4(N, 0.0) * viewMatrix).xyz);
  // Green algae and moss keep to the shaded north side and the top of leaning limbs; the rain runs down the south-west.
  float shade = smoothstep(-0.1, 0.9, dot(world, normalize(vec3(-0.25, 0.3, -0.9))));
  float moss = shade * smoothstep(0.34, 0.7, broad + 0.25 * (1.0 - smoothstep(0.2, 2.5, y))) * (1.0 - 0.75 * smoothstep(2.0, 7.0, y)) * thick;
  if (vData.w > 1.5 && vData.w < 2.5) moss *= 0.5;
  // A plane sheds its bark and the algae with it.
  if (vData.w > 0.5 && vData.w < 1.5) moss *= 0.33 * (1.0 - smoothstep(0.5, 1.3, y));
  c = mix(c, vec3(0.075, 0.095, 0.03) * (0.6 + 0.8 * grain), moss * 0.75);
  float damp = uWet * smoothstep(0.1, 0.9, dot(world, vec3(-0.75, 0.25, 0.6)) + 0.6 * solid(p * vec3(9.0, 9.0, 0.6)));
  s.color = max(c, 0.0) * (1.0 - 0.38 * damp) * mix(0.6, 1.0, smoothstep(-0.05, 0.5, y));
  s.rough = clamp(s.rough - 0.3 * damp * (1.0 - moss) + (grain - 0.5) * 0.1, 0.3, 1.0);
  s.ao = mix(0.55, 1.0, clamp(h, 0.0, 1.0));
  // The bump comes from screen derivatives of the height, since a branch carries no tangents.
  float height = h * depth * thick * mid;
  vec3 dx = dFdx(eye), dy = dFdy(eye), r1 = cross(dy, N), r2 = cross(N, dx);
  float det = dot(dx, r1);
  s.n = normalize(max(abs(det), 1e-12) * N - sign(det) * clamp(vec3(dFdx(height)) * r1 + vec3(dFdy(height)) * r2, -2.0 * abs(det), 2.0 * abs(det)));
}
`})),sprig:_E(vE(`sprig`,1024,.88,[SE,CE,wE,TE],!0))},aD=new U(0,1,0),oD=class{slots={};coarse=null;add(e,t,n=[0,0,0],r=[0,0,0],i=`paint`){let a=e.index?e.toNonIndexed():e;a.applyMatrix4(new G().compose(new U(...n),new ai().setFromEuler(new fa(...r)),new U(1,1,1)));let o=a.getAttribute(`position`).count;i===`paint`&&e.type!==`BoxGeometry`&&a.setAttribute(`uv`,new Cs(new Float32Array(o*2).fill(.5),2));let s=new K(t.color),c=new Float32Array(o*3),l=new Float32Array(o*3);for(let e=0;e<o;e++)c.set([s.r,s.g,s.b],e*3),l.set([t.rough,t.metal,t.tint],e*3);return a.setAttribute(`color`,new Cs(c,3)),a.setAttribute(`surf`,new Cs(l,3)),a.clearGroups(),(this.slots[i]??=[]).push(a),this}box(e,t,n,r,i,a,o=0,s){if(!o)return this.add(new xp(e,t,n),i,r,a,s);let c=e/2-o,l=t/2-o,u=new og(new nh([new H(-c,-l),new H(c,-l),new H(c,l),new H(-c,l)]),{depth:n-o*2,bevelSize:o,bevelThickness:o,bevelSegments:2});return u.translate(0,0,-n/2+o),this.add(u,i,r,a,s)}cyl(e,t,n,r,i,a=10,o,s){return this.add(new wp(e,t,n,a),i,r,o,s)}ball(e,t,n,r=[1,1,1],i=10,a,o){return this.add(new mg(e,i,Math.max(5,i-3)).scale(...r),n,t,a,o)}tube(e,t,n,r,i=6){let a=new U(...e),o=new U(...t).sub(a),s=new wp(n,n,o.length(),i);return s.applyQuaternion(new ai().setFromUnitVectors(aD,o.clone().normalize())),s.translate(a.x+o.x/2,a.y+o.y/2,a.z+o.z/2),this.add(s,r)}path(e,t,n,r=6){for(let i=1;i<e.length;i++)this.tube(e[i-1],e[i],t,n,r);return this}profile(e,t,n,r=.04,i){let a=new og(e,{depth:t-r*2,bevelSize:r,bevelThickness:r,bevelSegments:2,bevelOffset:-r,curveSegments:8});if(a.rotateY(-Math.PI/2).translate(t/2-r,0,0),i){let e=a.getAttribute(`position`);for(let t=0;t<e.count;t++){let n=Math.min(1,Math.max(0,(e.getY(t)-i.from)/(i.to-i.from)));e.setX(t,e.getX(t)*(1-i.k*n))}a.computeVertexNormals()}return this.add(a,n)}transform(e){for(let t of Object.values(this.slots))for(let n of t)n.applyMatrix4(e);return this}build(e){let t=this.coarse?.build(e);return Object.keys(this.slots).map((n,r)=>{let i=l7(this.slots[n]);i.computeBoundingBox(),i.computeBoundingSphere(),t&&(i.userData.coarse=t[r].geometry);let a=new gu(i,iD[n]);return a.name=e,a.castShadow=n!==`glow`&&n!==`signal`&&i.boundingBox.max.y>.25,a.receiveShadow=!0,a})}},sD=e=>new nh(e.map(([e,t])=>new H(e,t))),cD=256,lD=5,uD=[...lC,`poster`,`livery`,`timetable`,`townmap`];function dD(e,t,n){let r=new dg(t,n),[i,a,o,s]=function(e){let t=uD.indexOf(e),n=t%lD,r=Math.floor(t/lD);return[n/lD,1-(r+1)/lD,(n+1)/lD,1-r/lD]}(e),c=r.getAttribute(`uv`);for(let e=0;e<c.count;e++)c.setXY(e,i+c.getX(e)*(o-i),a+c.getY(e)*(s-a));return r}var fD=`#c4161c`,pD=`#154889`,mD=`#f4f4f0`,hD=`#f6c700`,gD=`#111`,_D=!1,vD=Q(9146774,.5,.55),$=Q(2764080,.55,.3),yD=Q(2043688,.5,.35),bD=Q(9407621,.9),xD=Q(7031340,.8),SD=Q(0xaeb3b7,.35,.8),CD=Q(0xe4e4df,.5),wD=Q(0xa8181c,.45),TD=Q(1184532,.7),ED=Q(8229532,.08,.5),eO=Q(0xffc47a),tO=e=>t=>{let{height:n,reach:r}=oC[e],i=.035+n*.008;t.cyl(.042,i,n-.12,[0,(n-.12)/2,0],vD,10),t.cyl(i*1.25,i*1.3,.12,[0,.06,0],$),t.box(.07,.34,.02,[0,.75,i-.006],$),t.tube([0,n-.14,0],[0,n-.04,r*.55],.032,vD),t.box(.26,.09,.56,[0,n,r],$,[-.05,0,0],.03),t.box(.18,.02,.36,[0,n-.052,r+.02],eO,[-.05,0,0],0,`glow`)},nO=e=>{e.box(.56,1.16,.02,[0,2.95,.05],CD),e.box(.5,1.1,.024,[0,2.95,.05],TD),e.box(.3,.86,.2,[0,2.95,.13],$,void 0,.05);for(let t of[3.21,2.95,2.69])e.add(new wp(.115,.115,.12,12,1,!0,-Math.PI/2,Math.PI),$,[0,t+.005,.29],[-Math.PI/2,0,0]),e.cyl(.095,.095,.02,[0,t,.232],TD,14,[Math.PI/2,0,0])},rO=e=>{for(let t=0;t<6;t++)e.cyl(.06,.06,.55,[0,.275+t*.55,0],t%2?CD:TD);nO(e)},iO=e=>{for(let t=0;t<6;t++)e.cyl(.11,.11,.3,[0,.15+t*.3,0],t%2?CD:TD);e.cyl(.085,.105,4.2,[0,3.9,0],vD,12),e.box(.26,.26,.26,[0,5.9,0],vD,void 0,.02)},aO=e=>{let t=Q(0xffffff,.55,0,1);e.add(new wp(.41,.33,.9,4,1).rotateY(Math.PI/4).scale(1,1,1.22),t,[0,.55,0]),e.tube([-.27,1.04,-.4],[.27,1.04,-.4],.018,t),e.box(.5,.05,.05,[0,.93,.34],t);for(let t of[-.27,.27])e.cyl(.1,.1,.06,[t,.1,-.27],TD,12,[0,0,Math.PI/2]),e.box(.06,.1,.08,[t*.75,.05,.19],TD)},oO=e=>e.box(.62,.075,.74,[0,1.035,.01],Q(0xffffff,.55,0,1),[.03,0,0],.025),sO=(e,t,n,r)=>i=>{i.cyl(n,n,.012,[0,e,t],Q(r),14,[Math.PI/2,0,0],`signal`)},cO=e=>{e.cyl(.045,.05,2.25,[.001,1.125,0],vD),e.box(.2,.44,.13,[0,2.25,.09],$,void 0,.035),e.box(.11,.2,.1,[0,1.05,.09],Q(0xe0a100,.45),void 0,.025),e.cyl(.028,.028,.03,[0,1.01,.15],SD,10,[Math.PI/2,0,0])},lO=e=>t=>{let n=e===`info`||e===`H1`?.95:.6;t.cyl(.03,.03,2.6500000000000004,[0,1.3250000000000002,0],vD,8),t.add(dD(e,n,n),Q(0xffffff),[0,2.45,.036],void 0,`art`),t.add(dD(e,n,n),Q(4869456),[0,2.45,.032],[0,Math.PI,0],`art`)};function uO(e,t,n,r,i,a,o,s,c=1){let l=2*t*Math.tan(i/a)*c;for(let c=0;c<a;c++){let u=Math.PI+((c+.5)/a-.5)*2*i;e.box(l,r-n,o,[Math.sin(u)*t,(n+r)/2,Math.cos(u)*t],s,[0,u,0])}}var dO=e=>{for(let t of[-.17,.17])for(let n of[-.17,.17])e.box(.33,.07,.33,[t,.035,n],bD);e.cyl(.04,.04,.32,[0,.2,0],$,10)},fO={front:[0,0,256,400],back:[256,0,256,400],flag:[0,404,400,104],card:[404,404,72,104]};function pO([e,t,n,r],i,a){return[(e+i*n)/512,1-(t+(1-a)*r)/512]}function mO(e,t,n){let r=new dg(t,n),i=r.getAttribute(`uv`);for(let t=0;t<i.count;t++)i.setXY(t,...pO(fO[e],i.getX(t),i.getY(t)));return r}function hO(e){let t=[],n=[],r=(r,i)=>{let a=r/14,o=.56*Math.sqrt(1-Math.max(0,(a-.6)/.42)**2)*(.8+.2*Math.min(1,a*5));t.push(.02+i*o,.5+a*2.05,Math.sin(a*5)*.05*i+e*.002),n.push(...pO(fO.flag,a,e>0?1-i*o/.56:i*o/.56))};for(let t=0;t<14;t++)for(let[n,i]of[[0,0],[0,1],[1,1],[0,0],[1,1],[1,0]])r(t+n,e>0?i:1-i);let i=new J;return i.setAttribute(`position`,new q(t,3)),i.setAttribute(`uv`,new q(n,2)),i.computeVertexNormals(),i}var gO={shop_board:e=>{for(let t of[1,-1]){let n=-.2*t,r=.125*t;e.box(.6,1.02,.018,[0,.52,r],$,[n,0,0],.004);for(let t of[-.29,.29])e.box(.03,1.04,.03,[t,.52,r],SD,[n,0,0]);for(let i of[-.5,.5])e.box(.6,.03,.03,[0,.52+i*.98,r-i*.198*t],SD,[n,0,0]);e.add(mO(t>0?`front`:`back`,.54,.92),Q(0xffffff,.5,0,1),[0,.522,r+t*.012],[n,t>0?0:Math.PI,0],`art`)}e.cyl(.02,.02,.56,[0,1.035,0],SD,8,[0,0,Math.PI/2])},shop_rail:e=>{for(let t of[-.72,.72]){e.tube([t,.09,0],[t,1.5,0],.014,SD,8).tube([t,.1,-.26],[t,.1,.26],.014,SD,6);for(let n of[-.25,.25])e.cyl(.04,.04,.025,[t,.04,n],TD,10,[0,0,Math.PI/2])}e.tube([-.74,1.5,0],[.74,1.5,0],.014,SD,8).tube([-.72,.12,0],[.72,.12,0],.01,SD,6);let t=[2303531,4869973,9206371,2899029,7023150,0xb8b2a6];for(let n=0;n<16;n++){let r=-.62+n*.081,i=.62+n*7%5*.09,a=.035+n*3%3*.011,o=new og(sD([[-.06,0],[.06,0],[.2,-.07],[.27,-.55],[.205,-.56],[.18,-.24],[.2,-i],[-.2,-i],[-.18,-.24],[-.205,-.56],[-.27,-.55],[-.2,-.07]]),{depth:a,bevelEnabled:!1}).translate(0,0,-a/2).rotateY(-Math.PI/2+(n*5%7-3)*.045);e.add(o,n%3?Q(t[n*5%6],.95):Q(0xffffff,.95,0,1),[r,1.38,0]),e.path([[r,1.3699999999999999,0],[r,1.5,.012],[r,1.522,0]],.004,SD,3)}e.box(.006,.2,.26,[.735,1.32,0],Q(0xb01c20,.5)).box(.002,.05,.18,[.74,1.35,0],CD).box(.002,.03,.13,[.74,1.28,0],CD)},shop_bin:e=>{let t=Q(0xffffff,.5,0,1);for(let t of[-.4,.4])for(let n of[-.23,.23])e.tube([t,0,n],[t,.62,n],.014,$,6);for(let n of[-.26,.26])e.box(.9,.24,.02,[0,.66,n],t);for(let n of[-.44,.44])e.box(.02,.24,.52,[n,.66,0],t);e.box(.88,.02,.52,[0,.55,0],$).box(.8,.02,.46,[0,.16,0],SD);for(let t of[-.27,.27])e.box(.92,.025,.03,[0,.79,t],$);let n=[9187123,3100026,0xd8d2c2,3959626,0xc89a34,5593180];for(let t=0;t<40;t++){let r=-.38+t%8*.108+t*7%3*.012,i=-.19+Math.floor(t/8)*.095,a=.75+.07*Math.cos(r*3.4)*Math.cos(i*5)+t*11%4*.008,o=Q(n[t*5%6],.9),s=[t*3%5*.2,t*1.7,t*7%5*.2];t%3?e.cyl(.042,.042,.11,[r,a,i],o,7,[Math.PI/2,t*1.7,0]):e.box(.1,.06,.07,[r,a,i],o,s)}e.box(.36,.13,.36,[-.15,.24,0],Q(0x9a7b55,.9),[0,.2,0]),e.tube([.3,.78,-.26],[.3,1.2,-.26],.008,SD,5);for(let t of[1,-1])e.add(mO(`card`,.2,.29),Q(0xf4d23c,.5),[.3,1.2,-.26+t*.006],[0,t>0?0:Math.PI,0],`art`)},shop_flag:e=>{for(let t of[.78,2.35])e.box(.72,.02,.05,[0,.012,0],$,[0,t,0]);e.cyl(.2,.22,.07,[0,.055,0],TD,16).cyl(.017,.017,.4,[0,.25,0],SD,8),e.tube([0,.4,0],[0,1.9,0],.011,$,6).path([[0,1.9,0],[.05,2.35,.01],[.2,2.56,.02],[.32,2.54,.02]],.007,$,5);for(let t of[1,-1])e.add(hO(t),Q(0xffffff,.8,0,1),[0,0,0],[0,0,0],`art`)},rollcage:e=>{e.box(.72,.03,.62,[0,.17,0],SD);for(let t of[-.3,.3])for(let n of[-.25,.25])e.cyl(.055,.055,.03,[t,.055,n],TD,10,[0,0,Math.PI/2]).box(.05,.09,.05,[t,.12,n],$);for(let t of[-.36,.36]){for(let n of[-.3,.3])e.tube([t,.17,n],[t,1.68,n],.012,SD,6);for(let n=0;n<9;n++)e.tube([t,.3+n*.172,-.3],[t,.3+n*.172,.3],.005,SD,4);for(let n of[-.15,0,.15])e.tube([t,.17,n],[t,1.68,n],.005,SD,4)}for(let t=0;t<9;t++)e.tube([-.36,.3+t*.172,-.3],[.36,.3+t*.172,-.3],.005,SD,4);for(let t=0;t<4;t++){let n=.19+t*.17,r=Q(t===3?2775700:0x9a2a24,.6);e.box(.6,.02,.44,[0,n+.01,.05],r);for(let t of[-.16,.26])e.box(.6,.14,.015,[0,n+.08,t],r).box(.14,.03,.004,[0,n+.11,t+.009],TD);for(let t of[-.295,.295])e.box(.015,.14,.42,[t,n+.08,.05],r)}for(let t=0;t<3;t++)e.box(.56,1.1-t*.12,.012,[.02-t*.03,.75-t*.05,-.27+t*.022],Q(t%2?9400392:0xa5845a,.95),[0,0,.03*t])},garden_bench:e=>{let t=Q(9075302,.85);for(let n=0;n<4;n++)e.box(1.3,.025,.09,[0,.43,.2-n*.105],t,void 0,.006);for(let n of[-.62,.62])e.box(.055,.6,.055,[n,.3,.22],t).box(.055,.88,.055,[n,.44,-.2],t,[-.09,0,0]),e.box(.06,.03,.5,[n,.615,.02],t).box(.04,.06,.42,[n,.385,.01],t);for(let n of[.55,.85])e.box(1.24,.06,.03,[0,n,-.21-(n-.55)*.09],t);for(let n=0;n<11;n++)e.box(.05,.26,.018,[-.5+n*.1,.7,-.224],t,[-.09,0,0])},island_post:e=>{let t=Q(0xd9dad6,.45);e.cyl(.17,.18,.04,[0,.02,0],$,14).cyl(.1,.14,.62,[0,.35,0],t,14).cyl(.075,.1,.12,[0,.72,0],t,14).cyl(.075,.075,.42,[0,.98,0],t,14);for(let t of[.22,.46])e.cyl(.126-t*.03,.134-t*.03,.09,[0,t,0],Q(1855388,.4),14);e.cyl(.21,.21,.03,[0,1.12,.09],CD,22,[Math.PI/2,0,0]).cyl(.195,.195,.034,[0,1.12,.09],Q(1394825,.4),22,[Math.PI/2,0,0]),e.box(.045,.24,.006,[-.01,1.13,.11],CD,[0,0,Math.PI/4]);for(let[t,n,r]of[[.045,1.045,0],[.09,1.09,Math.PI/2]])e.box(.13,.04,.006,[t,n,.11],CD,[0,0,r])},terrace_chair:e=>{let t=Q(0xffffff,.72,0,1),n=Q(0xb4b0a8,.8,0,1),r=Q(4864812,.6);e.box(.45,.045,.43,[0,.4275,0],t,void 0,.018);for(let[t,n]of[[-.19,.18],[.19,.18]])e.tube([t,.42,n],[t*1.12,0,n*1.14],.014,r,5);for(let t of[-1,1])e.tube([t*.215,0,-.24],[t*.17,.42,-.17],.014,r,5),e.tube([t*.17,.42,-.17],[t*.155,.86,-.2],.013,r,5),e.tube([t*.205,.2,.19],[t*.19,.2,-.205],.008,r,4);uO(e,.245,.5,.84,1.2,9,.012,t,.86);for(let t of[.56,.64,.72,.8])uO(e,.247,t-.012,t+.012,1.2,7,.02,n);uO(e,.247,.84,.87,1.24,9,.03,r)},terrace_table:e=>{e.cyl(.35,.35,.022,[0,.735,0],Q(5916212,.45),24).cyl(.356,.356,.014,[0,.728,0],SD,24),e.cyl(.028,.028,.7,[0,.37,0],$,10).cyl(.05,.05,.05,[0,.06,0],$,10);for(let t=0;t<4;t++){let n=t/4*Math.PI*2+.4;e.tube([0,.055,0],[Math.sin(n)*.27,.02,Math.cos(n)*.27],.017,$,5)}e.cyl(.055,.045,.028,[.17,.76,.08],TD,12).cyl(.04,.04,.004,[.17,.775,.08],Q(7828332,1),10),e.tube([.165,.782,.1],[.215,.792,.115],.004,Q(0xd8b98a,.9),4),e.tube([.15,.78,.07],[.12,.787,.03],.004,CD,4),e.cyl(.036,.03,.03,[-.1,.761,-.06],Q(5904916,.15),10).cyl(.034,.034,.045,[-.1,.798,-.06],Q(0xff9c3c),10,void 0,`glow`),e.box(.09,.025,.03,[-.04,.758,.17],xD).box(.1,.15,.004,[-.04,.835,.17],Q(0xe6dfcf,.8),[-.08,0,0])},terrace_screen:e=>{let t=Q(0xffffff,.75,0,1);e.box(.022,.66,1.4,[0,.45,0],t);for(let t of[-.725,0,.725])e.box(.035,t?1.36:.7,.035,[0,t?.7:.45,t],vD);for(let t of[.105,.795])e.box(.032,.03,1.44,[0,t,0],vD);e.box(.026,.026,1.44,[0,1.367,0],SD);for(let t of[-.725,.725])e.box(.42,.018,.09,[0,.009,t],$)},terrace_planter:e=>{let t=new wp(.33,.25,.52,4,1).rotateY(Math.PI/4).toNonIndexed();t.computeVertexNormals(),e.add(t,Q(0xffffff,.4,0,1),[0,.26,0]).box(.4,.01,.4,[0,.523,0],Q(2826264,1));let n=new mg(.255,18,12),r=n.getAttribute(`position`);for(let e=0;e<r.count;e++){let[t,n,i]=[r.getX(e),r.getY(e),r.getZ(e)],a=1+.05*Math.sin(t*41+n*17)*Math.sin(i*37-n*23);r.setXYZ(e,t*a,n*a,i*a)}n.computeVertexNormals(),e.add(n,Q(1846807,1),[0,.76,0]);for(let t=0;t<420;t++){let n=1-(t+.5)/420*1.9,r=t*2.39996,i=Math.sqrt(1-n*n),a=.262+t*7%5*.006,o=new dg(.044,.026).rotateZ(t).rotateX((t*13%7-3)*.16-Math.asin(n)).rotateY(r+(t*11%7-3)*.16);e.add(o,Q([2902560,3627560,2375708,4614191][t%4],.8),[Math.sin(r)*i*a,.76+n*a,Math.cos(r)*i*a])}},parasol:e=>{dO(e),e.cyl(.024,.024,2.78,[0,1.45,0],Q(8018490,.6),10);let t=Q(0xffffff,.85,0,1),n=[0,2.82,0],r=[];for(let e=0;e<8;e++){let t=e/8*Math.PI*2+Math.PI/4,n=e%2?1.5:1.5*Math.SQRT2;r.push([Math.sin(t)*n,e%2?2.36:2.3,Math.cos(t)*n])}let i=e=>r[(e+1)%8],a=([e,t,n])=>[e,t-.17,n];{let o=r.flatMap((e,t)=>[[n,e,i(t)],[e,a(e),i(t)],[i(t),a(e),a(i(t))]]),s=new J;s.setAttribute(`position`,new q(o.flatMap(([e,t,n])=>[...e,...t,...n,...e,...n,...t]),3)),s.setAttribute(`uv`,new q(new Float32Array(o.length*12),2)),s.computeVertexNormals(),e.add(s,t)}for(let t of r)e.tube([0,2.77,0],[t[0],t[1]-.015,t[2]],.009,xD,4),e.tube([0,2.2,0],[t[0]*.45,2.77+(t[1]-2.82)*.45,t[2]*.45],.008,xD,4);e.cyl(.045,.045,.09,[0,2.2,0],$,10).ball(.035,[0,2.86,0],xD,[1,1,1],8)},parasol_folded:e=>{dO(e),e.cyl(.024,.024,2.78,[0,1.45,0],Q(8018490,.6),10);let t=new wp(1,1,1.72,32,4,!0),n=t.getAttribute(`position`);for(let e=0;e<n.count;e++){let t=.5-n.getY(e)/1.72,r=Math.atan2(n.getX(e),n.getZ(e)),i=Math.abs(t-.5)<.1?.62:1,a=(.035+.115*t)*i*(1+.24*Math.cos(r*16));n.setXYZ(e,Math.sin(r)*a,n.getY(e)+(t>.9?.05*Math.cos(r*4):0),Math.cos(r)*a)}t.computeVertexNormals(),e.add(t,Q(0xffffff,.85,0,1),[0,1.92,0]),e.cyl(.074,.076,.05,[0,1.92,0],$,12).ball(.035,[0,2.84,0],xD,[1,1,1],8)},fleece:e=>{let t=new dg(1,1,12,10),n=t.getAttribute(`position`);for(let e=0;e<n.count;e++){let t=n.getX(e)*2,r=.5-n.getY(e),i=Math.PI+t*.66,a=Math.min(1,Math.max(-1,(r-.56)/.07)),o=Math.max(0,Math.abs(r-.56)-.07),s=.007*Math.sin(t*9+r*2)*Math.min(1,o*8),c=.249-a*.026+(a<0?1:-1)*s-(a<0?0:o*.03);n.setXYZ(e,Math.sin(i)*c,.888-.012*a*a-o*.74-.012*Math.abs(t)*o,Math.cos(i)*c)}t.computeVertexNormals();let r=t.clone(),i=r.getAttribute(`normal`),a=r.index.array;for(let e=0;e<i.count;e++)i.setXYZ(e,-i.getX(e),-i.getY(e),-i.getZ(e));for(let e=0;e<a.length;e+=3)[a[e],a[e+1]]=[a[e+1],a[e]];e.add(t,Q(0xffffff,1,0,1)).add(r,Q(0xffffff,1,0,1))},menu_board:e=>{for(let t of[-.3,.3])e.box(.04,1.16,.035,[t,.6,0],xD).box(.05,.035,.44,[t,.0175,0],xD,void 0,.008);for(let t of[.4,1.165])e.box(.6,.05,.035,[0,t,0],xD);e.box(.57,.74,.026,[0,.78,0],Q(1645595,.9))},patio_heater:e=>{e.cyl(.25,.27,.05,[0,.025,0],$,20).cyl(.18,.2,.72,[0,.41,0],SD,20).cyl(.06,.18,.08,[0,.81,0],SD,20),e.cyl(.028,.028,1.05,[0,1.35,0],SD,10).cyl(.1,.06,.05,[0,1.85,0],$,14),e.cyl(.075,.075,.2,[0,1.975,0],Q(0xff5a12,.6),14,void 0,`signal`);for(let t=0;t<8;t++){let n=t/8*Math.PI*2,r=Math.sin(n)*.092,i=Math.cos(n)*.092;e.tube([r,1.87,i],[r,2.09,i],.005,$,4)}e.cyl(.07,.4,.1,[0,2.14,0],SD,24)},lamp4:tO(`lamp4`),lamp6:tO(`lamp6`),lamp8:tO(`lamp8`),lamp_old:e=>{e.cyl(.11,.15,.5,[0,.25,0],yD,8),e.cyl(.045,.085,2.95,[0,1.95,0],yD,8);for(let t of[.52,1,3.38])e.cyl(.085,.085,.05,[0,t,0],yD,8);e.tube([-.26,3.3,0],[.26,3.3,0],.014,yD),e.cyl(.19,.12,.42,[0,3.68,0],Q(0xffd9a0),6,void 0,`glow`);for(let t=0;t<6;t++){let n=t/6*Math.PI*2+Math.PI/6;e.tube([Math.sin(n)*.125,3.46,Math.cos(n)*.125],[Math.sin(n)*.196,3.9,Math.cos(n)*.196],.012,yD,4)}e.cyl(.04,.27,.18,[0,3.98,0],yD,6),e.ball(.045,[0,4.1,0],yD)},lamp_cup:e=>{let t=Q(1316118,.42,.4);e.cyl(.055,.075,4.3,[0,2.15,0],t,14).cyl(.085,.09,.7,[0,.35,0],t,14),e.box(.05,.12,.012,[0,1.7,.066],Q(0xd8a818,.5)),e.cyl(.05,.06,.1,[0,4.32,0],t,14),e.cyl(.2,.052,.36,[0,4.54,0],Q(0xc3ccce,.15),20,void 0,`glow`);for(let n=0;n<3;n++){let r=n/3*Math.PI*2;e.tube([Math.sin(r)*.055,4.36,Math.cos(r)*.055],[Math.sin(r)*.206,4.72,Math.cos(r)*.206],.008,t,4)}e.cyl(.255,.255,.028,[0,4.735,0],t,24).ball(.245,[0,4.745,0],t,[1,.3,1],18)},carillon:e=>{let t=Q(1382170,.45,.35),n=Q(4674396,.45,.4),r=Q(3820103,.5,.6);e.cyl(1.32,1.12,.55,[0,.275,0],t,6).cyl(1.36,1.32,1.3,[0,1.2,0],Q(1712164,.12,.3),6),e.cyl(1.9,1.62,.14,[0,1.97,0],t,6).cyl(.7,1.9,.42,[0,2.25,0],Q(2303786,.7),6);for(let n=0;n<6;n++){let r=n/6*Math.PI*2,i=r+Math.PI/6,a=(e,t,n=r)=>[Math.sin(n)*e,t,Math.cos(n)*e];e.tube(a(1.33,.5),a(1.38,1.92),.045,t,6),e.box(1.02,.86,.01,a(1.185,1.24,i),Q(4864550),[0,i,0],0,`glow`);for(let[t,r]of[.9,1.26].entries()){e.box(1,.02,.03,a(1.2,r,i),Q(9407104,.4),[0,i,0]);for(let a=0;a<5;a++){let o=-.38+a*.19,s=.07+(a*3+n+t)%3*.025,c=.1+(a*5+n*2+t)%4*.03,l=Math.sin(i)*1.2+Math.cos(i)*o,u=Math.cos(i)*1.2-Math.sin(i)*o;e.box(s,c,.02,[l,r+.01+c/2,u],Q([2106412,0xc9c2b2,5905442][(a+n+t)%3],.5),[0,i,0]),e.box(s*.4,.025,.024,[l,r+c*.7,u],Q(0xd9c27a,.25,.8),[0,i,0])}}}let i=[0,1,2,3].map(e=>[Math.sin(e*1.5708+.785)*.42,2.3,Math.cos(e*1.5708+.785)*.42]);for(let[t,r,a]of i)e.tube([t,r,a],[t*.5,9.2+t*.9,a*.5],.055,n,10);for(let t of[3.3,5.1,6.6,8.1])e.cyl(.36-t*.02,.36-t*.02,.05,[0,t,0],n,12);for(let n of[-.62,.62]){e.cyl(.52,.52,.46,[n,3.35,0],Q(921360,.6),24);for(let r of[-1,1])e.cyl(.4,.4,.07,[n*.62,4.35,r*.34],t,28,[Math.PI/2,0,0]).cyl(.36,.36,.075,[n*.62,4.35,r*.34],Q(0xe9e6da,.5),28,[Math.PI/2,0,0]),e.box(.025,.2,.006,[n*.62+.05,4.42,r*.381],TD,[0,0,-.5]).box(.018,.3,.006,[n*.62-.06,4.48,r*.381],TD,[0,0,.4])}for(let t=0;t<7;t++){let i=5.35+t*.62,a=.72-t*.05,o=.19-t*.014;for(let s=0;s<5;s++){let c=s/5*Math.PI*2+t*.63,l=Math.sin(c)*a,u=Math.cos(c)*a;e.tube([l*.25,i+.12,u*.25],[l,i+.12,u],.016,n,5),e.cyl(o*.5,o*.62,o,[l,i,u],r,12).cyl(o*.62,o,o*.7,[l,i-o*.82,u],r,12).ball(o*.5,[l,i+o*.5,u],r,[1,.5,1],10)}}},perch:e=>{e.box(.1,.42,.1,[0,.21,0],$).box(.62,.02,.2,[0,.42,0],$);for(let t of[-.11,0,.11])e.box(.72,.07,.1,[0,.465,t],Q(9077106,.85),void 0,.01)},fingerpost:e=>{e.cyl(.05,.06,3.5,[0,1.75,0],$,12).ball(.055,[0,3.5,0],$);let t=(t,n,r)=>{let i=Math.cos(n),a=Math.sin(n),o=(e,n=0)=>[i*e+a*n,t,-a*e+i*n];e.box(.74,.15,.02,o(.43),CD,[0,n,0]).box(.1,.15,.022,o(.83),Q(1916820,.5),[0,n,0]);for(let i of[-.0125,.0125])for(let a=0;a<r;a++){let[r,,s]=o(.4-a*.05,i);e.box(.5-a*.1,.022,.002,[r,t+.03-a*.055,s],Q(2306126,.6),[0,n,0])}};t(3.3,2.3,1);for(let[e,n]of[3.1,2.9,2.7].entries())t(n,.15,e?2:1);for(let e of[2.95,2.75])t(e,Math.PI+.15,2)},corten_planter:e=>{let t=new wp(.72,.6,.95,4,1,!0).rotateY(Math.PI/4).toNonIndexed();t.computeVertexNormals(),e.add(t,Q(5909530,.85,.15),[0,.475,0]).box(.96,.02,.96,[0,.88,0],Q(2826264,1));for(let t of[-.5,.5])e.box(1.04,.05,.03,[0,.93,t],Q(6566686,.85,.15)).box(.03,.05,1.04,[t,.93,0],Q(6566686,.85,.15));for(let t=0;t<11;t++){let n=t*2.39996,r=.06+t%4*.05,i=.25+t%3*.14,a=1.5+t*7%5*.2,o=[Math.sin(n)*r,.88,Math.cos(n)*r],s=[Math.sin(n)*(r+i),.88+a,Math.cos(n)*(r+i)];e.tube(o,s,.012,Q(5982776,.9),5);for(let t=1;t<6;t++){let r=.35+t*.12,i=n+t*2.1,c=[o[0]+(s[0]-o[0])*r,.88+a*r,o[2]+(s[2]-o[2])*r];e.tube(c,[c[0]+Math.sin(i)*.24,c[1]+.26,c[2]+Math.cos(i)*.24],.005,Q(5982776,.9),3)}}for(let t=0;t<90;t++){let n=t*2.39996,r=.46*Math.sqrt((t+.5)/90);e.add(new dg(.11,.08),Q(t%3?2373148:3953200,.8),[Math.sin(n)*r,.93+t%5*.015,Math.cos(n)*r],[-1.2+t%4*.2,n,0])}},bin:e=>{e.cyl(.07,.07,.5,[0,.25,-.1],$).cyl(.17,.18,.025,[0,.012,-.04],$),e.cyl(.24,.2,.68,[0,.62,.03],Q(2898484,.55,.3),14);for(let t=0;t<14;t++){let n=t/14*Math.PI*2;e.tube([Math.sin(n)*.205,.3,.03+Math.cos(n)*.205],[Math.sin(n)*.245,.93,.03+Math.cos(n)*.245],.008,$,4)}e.ball(.26,[0,.98,.03],$,[1,.42,1],14),e.box(.2,.08,.05,[0,.96,.26],TD),e.cyl(.253,.25,.03,[0,.945,.03],SD,14).cyl(.252,.25,.012,[0,.9,.03],SD,14),e.cyl(.014,.014,.012,[.09,.8,.265],SD,8,[Math.PI/2,0,0]).box(.1,.03,.05,[0,1.07,.13],SD,[.5,0,0]),e.box(.13,.17,.006,[0,.66,.268],CD,[.06,0,0]).box(.1,.06,.008,[0,.69,.27],Q(2059071,.5),[.06,0,0]).box(.1,.012,.008,[0,.62,.266],TD,[.06,0,0])},bin_pair:e=>{e.cyl(.04,.04,1.2,[0,.6,0],$).cyl(.13,.14,.025,[0,.012,0],$),e.box(.5,.05,.05,[0,1,0],$);for(let t of[-.27,.27])e.cyl(.2,.17,.62,[t,.68,0],Q(1513754,.45,.35),18).cyl(.207,.207,.03,[t,.98,0],SD,18),e.ball(.205,[t,.99,0],Q(1513754,.45,.35),[1,.5,1],14).box(.2,.075,.05,[t,.93,.18],TD),e.box(.1,.13,.006,[t,.7,.193],CD)},slat_table:e=>{for(let t=0;t<5;t++)e.box(.5,.025,.085,[0,.45,-.2+t*.1],xD,void 0,.005);for(let t of[-.21,.21])for(let n of[-.2,.2])e.box(.045,.44,.045,[t,.22,n],xD);for(let t of[-.21,.21])e.box(.03,.05,.4,[t,.41,0],xD)},container:e=>{e.box(1.7,.03,1.7,[0,.015,0],Q(6974831,.5,.7)).box(1.62,.012,1.62,[0,.032,0],Q(5527386,.55,.6));for(let t=0;t<49;t++)e.box(.11,.004,.018,[-.69+t%7*.23,.04,-.69+Math.floor(t/7)*.23],Q(8224898,.4,.8),[0,t%2?.78:-.78,0]);let t=Q(4014662,.45,.45),n=Q(0xffffff,.45,0,1);e.profile(sD([[-.32,.04],[.32,.04],[.32,.94],[.2,1.3],[.02,1.42],[-.22,1.42],[-.32,1.3]]),.72,t,.025),e.box(.735,.34,.655,[0,.6,0],n,void 0,.012),e.box(.75,.06,.67,[0,.07,0],SD),e.box(.5,.3,.03,[0,1.12,.262],SD,[-.32,0,0],.01).box(.42,.22,.03,[0,1.12,.27],TD,[-.32,0,0]),e.cyl(.12,.12,.41,[0,1.11,.19],Q(9146516,.35,.8),14,[0,0,Math.PI/2]),e.path([[-.15,1.17,.29],[-.15,1.19,.35],[.15,1.19,.35],[.15,1.17,.29]],.011,SD,6),e.box(.09,.13,.03,[.27,.86,.325],TD,void 0,.008).box(.05,.02,.01,[.27,.89,.342],Q(4177762,.4)),e.box(.3,.24,.006,[-.12,.6,.331],CD).box(.24,.05,.008,[-.12,.675,.332],TD).box(.09,.1,.008,[-.17,.57,.332],Q(3111494,.5)).box(.09,.1,.008,[-.06,.57,.332],Q(0xb0262a,.5));for(let t=0;t<4;t++)e.box(.4,.012,.005,[0,.68-t*.045,-.33],CD);e.box(.26,.09,.02,[0,.16,.345],$,[.25,0,0])},wheelie:e=>{aO(e),oO(e)},garden_gate:e=>{let t=Q(0xffffff,.45,.4,1);for(let n of[.16,.74])e.box(1.06,.035,.03,[.55,n,0],t,void 0,.006);for(let n of[.03,1.07])e.box(.035,.86,.035,[n,.5,0],t,void 0,.006);for(let n=1;n<9;n++)e.cyl(.008,.008,.72+.1*Math.sin(n/9*Math.PI),[.03+n*.1155,.5+.05*Math.sin(n/9*Math.PI),0],t,6);e.box(.1,.03,.05,[1.03,.6,.02],SD,void 0,.006)},bench:e=>{for(let t=0;t<3;t++)e.box(1.8,.035,.12,[0,.45,.13-t*.14],xD,void 0,.008);for(let t=0;t<3;t++)e.box(1.8,.11,.035,[0,.58+t*.13,-.22-t*.028],xD,[-.21,0,0],.008);for(let t of[-.75,.75])e.path([[t,0,.17],[t,.43,.15],[t,.43,-.19],[t,0,-.24]],.03,$),e.tube([t,.43,-.19],[t,.9,-.31],.028,$),e.path([[t,.43,.15],[t,.63,.12],[t,.64,-.23]],.022,$)},bikerack:e=>{e.tube([-1.4,.06,-.25],[1.4,.06,-.25],.03,vD),e.tube([-1.4,.06,.25],[1.4,.06,.25],.03,vD);for(let t=0;t<7;t++){let n=-1.35+t*.45;for(let t of[-.035,.035])e.path([[n+t,.06,-.25],[n+t,.34,.05],[n+t,.3,.25],[n+t,.06,.25]],.009,vD,5)}},bollard:e=>{e.cyl(.055,.065,.9,[0,.45,0],$,10),e.ball(.062,[0,.9,0],$),e.cyl(.061,.061,.08,[0,.78,0],CD,10)},busshelter:e=>{for(let t of[-1.6,1.6])for(let n of[-.7,.6])e.box(.07,2.4,.07,[t,1.2,n],$);e.box(3.5,.1,1.7,[0,2.45,0],$,void 0,.035);for(let t of[-1.07,0,1.07])e.box(1,1.75,.012,[t,1.25,-.71],ED),e.box(1.02,.09,.018,[t,1.35,-.71],CD);e.box(.09,1.85,1.25,[1.6,1.25,-.05],$,void 0,.02);for(let t of[-1,1])e.add(dD(`poster`,1.1,1.65),Q(0xffffff),[1.6+t*.05,1.25,-.05],[0,t*Math.PI/2,0],`art`);for(let t=0;t<3;t++)e.box(2.1,.035,.09,[-.35,.48,-.55+t*.11],xD,void 0,.008);for(let t of[-1.2,.5])e.box(.06,.48,.3,[t,.24,-.45],$);e.box(2.8,.03,.12,[0,2.385,.55],Q(0xffe2b8),void 0,0,`glow`)},busstop:e=>{e.cyl(.04,.045,2.75,[0,1.37,0],vD),e.box(.46,.46,.05,[0,2.9,0],Q(1394825,.4),void 0,.02);for(let t of[.03,-.03]){e.box(.3,.17,.006,[0,2.93,t],CD),e.box(.26,.06,.008,[0,2.95,t],ED);for(let n of[-.09,.09])e.cyl(.03,.03,.008,[n,2.84,t],CD,10,[Math.PI/2,0,0])}e.box(.32,.46,.04,[0,1.5,.06],CD,void 0,.012),e.add(dD(`timetable`,.27,.4),Q(0xffffff),[0,1.5,.082],void 0,`art`)},townmap:e=>{for(let t of[-.5,.5])e.box(.09,2,.09,[t,1,0],xD,void 0,.01);e.box(.92,1,.05,[0,1.42,0],Q(1866298,.5),void 0,.01),e.add(dD(`townmap`,.84,.92),Q(0xffffff),[0,1.42,.028],void 0,`art`)},traffic_light:rO,traffic_light_red:sO(3.21,.246,.09,0xff2b17),traffic_light_amber:sO(2.95,.246,.09,0xffa200),traffic_light_green:sO(2.69,.246,.09,1965946),signal_head:nO,signal_mast:iO,signal_arm:e=>e.box(1,.14,.14,[-.5,5.9,0],vD),ped_light:cO,ped_light_red:sO(2.355,.163,.06,0xff2b17),ped_light_green:sO(2.145,.163,.06,1965946),streetsign_post:e=>{e.cyl(.032,.032,2.5,[0,1.25,0],vD,8),e.tube([0,2.45,0],[0,2.8,0],.012,vD)},waymark:e=>{for(let t of[-.62,.62])e.cyl(.035,.035,2.5,[t,1.25,0],vD,8);e.box(1.8,.84,.03,[0,2.1,.05],CD,void 0,.012),e.box(1.74,.78,.034,[0,2.1,.05],Q(671636,.5),void 0,.012),e.box(1.74,.78,.01,[0,2.1,.03],Q(6975605,.6))},drain:e=>{e.box(.42,.014,.3,[0,.005,0],Q(2500650,.55,.7));for(let t=0;t<5;t++)e.box(.035,.004,.22,[-.14+t*.07,.013,0],Q(328965,1))},manhole:e=>{e.cyl(.36,.36,.012,[0,.004,0],Q(2829615,.55,.7),24);for(let t of[.31,.2,.09])e.add(new gg(t,.008,3,24),Q(4869198,.45,.8),[0,.01,0],[Math.PI/2,0,0]);for(let t=0;t<8;t++)e.box(.62,.004,.012,[0,.011,0],Q(4211268,.5,.8),[0,t*Math.PI/8,0])},cabinet:e=>{e.box(.9,.1,.36,[0,.05,0],bD),e.box(.86,1,.32,[0,.6,0],Q(8226172,.6,.25),void 0,.03),e.box(.92,.07,.38,[0,1.13,0],Q(7107692,.6,.25),void 0,.025),e.box(.008,.92,.01,[0,.6,.166],TD);for(let t of[-.08,.08])e.box(.03,.09,.02,[t,.66,.172],SD);for(let t=0;t<6;t++)for(let n of[-.22,.22])e.box(.24,.008,.006,[n,.98+t*.018,.163],TD);e.cyl(.075,.075,.004,[-.27,.82,.162],Q(0xe5b400,.4),3,[Math.PI/2,0,Math.PI]).box(.012,.045,.004,[-.27,.815,.166],TD,[0,0,.35]),e.box(.12,.05,.004,[.28,.84,.162],CD).box(.08,.014,.004,[.28,.84,.164],TD);for(let[t,n,r,i,a,o]of[[-.31,.56,.09,.09,0xb4242a,.1],[-.2,.49,.12,.05,0xe8e4d8,-.14],[.17,.6,.07,.1,1974050,.06],[.3,.52,.1,.07,3039912,-.2],[.24,.42,.06,.06,0xd9a22a,.3]])e.box(r,i,.003,[t,n,.162],Q(a,.55),[0,0,o]).box(r*.65,i*.2,.003,[t,n,.164],CD,[0,0,o])},charger:e=>{e.box(.26,1.35,.2,[0,.67,0],Q(0xdadcda,.4,.2),void 0,.07),e.box(.2,.3,.012,[0,1.05,.102],TD),e.box(.18,.025,.014,[0,1.25,.104],Q(3199072),void 0,0,`signal`);for(let t of[-.06,.06])e.cyl(.035,.035,.03,[t,.78,.11],$,10,[Math.PI/2,0,0]);e.path([[.06,.78,.12],[.18,.5,.14],[.14,.3,.1],[.13,.72,.02]],.014,TD)},letterbox:e=>{let t=Q(0xe86a10,.4,.15);e.box(.14,.45,.14,[0,.22,0],$),e.box(.62,.78,.42,[0,.83,0],t,void 0,.07);for(let n of[-.14,.14])e.box(.22,.035,.012,[n,1.06,.212],TD),e.box(.25,.018,.04,[n,1.09,.22],t),e.box(.2,.1,.006,[n,.92,.212],CD)},adcolumn:e=>{e.cyl(.62,.66,.35,[0,.175,0],yD,20),e.cyl(.55,.55,2.4,[0,1.55,0],Q(0xd8d2c4,.8),20);for(let t=0;t<3;t++){let n=t/3*Math.PI*2;e.add(dD(`poster`,.85,1.5),Q(0xffffff),[Math.sin(n)*.56,1.55,Math.cos(n)*.56],[0,n,0],`art`)}e.cyl(.68,.68,.14,[0,2.82,0],yD,20),e.ball(.58,[0,2.89,0],yD,[1,.45,1],18)},planter:e=>{e.box(1.1,.5,.5,[0,.25,0],bD,void 0,.04),e.box(1,.03,.4,[0,.5,0],Q(2826264,1));for(let t=0;t<26;t++){let n=-.44+t%13*.073,r=t<13?-.09:.1;e.add(new Tp(.075,.2+t*7%5*.04,6),Q(t%3?2901033:4348464,.9),[n,.6,r+t*3%4*.02],[(t%5-2)*.15,t,(t%3-1)*.2])}},swing:e=>{let t=Q(0x9c2b22,.45,.3);for(let n of[-1.6,1.6])for(let r of[-.9,.9])e.tube([n,0,r],[n,2.4,0],.045,t);e.tube([-1.65,2.4,0],[1.65,2.4,0],.055,t);for(let t of[-.65,.65]){for(let n of[-.2,.2])e.tube([t+n,2.4,0],[t+n,.5,0],.008,SD,4);e.box(.46,.05,.18,[t,.48,0],TD,void 0,.015)}},slide:e=>{for(let t of[-.3,.3])e.tube([t,0,-1.3],[t,1.5,-.55],.03,vD),e.tube([t,0,-.2],[t,2.1,-.35],.035,Q(1923983,.45,.3));for(let t=1;t<=5;t++)e.box(.6,.03,.09,[0,t*.25,-1.3+t*.125],vD);e.box(.66,.05,.55,[0,1.45,-.3],xD),e.box(.5,.03,1.95,[0,.9,.82],SD,[.62,0,0]);for(let t of[-.27,.27])e.box(.04,.14,1.95,[t,.96,.82],Q(0xc99a16,.45),[.62,0,0],.012);e.box(.5,.03,.4,[0,.32,1.8],SD)},springrider:e=>{for(let t=0;t<5;t++)e.add(new gg(.11,.022,6,16),$,[0,.05+t*.07,0],[Math.PI/2,0,0]);let t=sD([[-.42,.45],[.2,.42],[.32,.78],[.5,.8],[.46,.95],[.22,.95],[.08,.66],[-.3,.68],[-.46,.6]]);e.profile(t,.14,Q(2980422,.5),.035),e.tube([-.22,.82,.24],[.22,.82,.24],.018,$);for(let t of[-.16,.16])e.box(.14,.03,.12,[t,.44,.1],$)},picnic:e=>{for(let t=0;t<5;t++)e.box(1.8,.04,.13,[0,.76,-.3+t*.15],xD,void 0,.008);for(let t of[-.68,.68])for(let n of[-.07,.07])e.box(1.8,.04,.12,[0,.45,t+n],xD,void 0,.008);for(let t of[-.7,.7]){for(let n of[-1,1])e.tube([t,0,n*.62],[t,.74,n*.22],.045,xD);e.box(.07,.09,1.55,[t,.4,0],xD)}},flagpole:e=>{e.cyl(.035,.07,7,[0,3.5,0],CD,10),e.ball(.075,[0,7.04,0],Q(0xc9a23a,.3,.8)),e.box(.02,.1,.06,[.06,1.2,0],SD),e.tube([.07,1.2,0],[.045,6.95,0],.004,CD,3)},fountain:e=>{let t=Q(7828331,.85);e.add(new lg([[1.55,0],[1.7,.1],[1.68,.45],[1.78,.52],[1.5,.55],[1.45,.2],[0,.2]].map(([e,t])=>new H(e,t)),24),t),e.cyl(1.47,1.47,.02,[0,.27,0],Q(1845806,.05,.4),24),e.cyl(.18,.28,.9,[0,.65,0],t,12),e.add(new lg([[0,0],[.55,.14],[.62,.22],[.5,.2],[0,.16]].map(([e,t])=>new H(e,t)),20),t,[0,1.05,0]),e.ball(.14,[0,1.36,0],t)},stone_fountain:e=>{let t=Q(6249042,.95),n=[7038043,5788236,8024163,6511189].map(e=>Q(e,.8)),r=(t,r,i,a)=>{for(let o=0;o<i;o++){let s=(o+Math.round(r*10)%2/2)/i*Math.PI*2;e.box(...a,[Math.sin(s)*t,r,Math.cos(s)*t],n[(o*7+i)%4],[0,s,0],.02)}};e.cyl(2.3,2.35,.13,[0,.065,0],t,40),e.cyl(1.75,1.8,.13,[0,.195,0],t,36),r(2.24,.08,56,[.23,.13,.2]),r(1.7,.21,42,[.23,.13,.2]),e.add(new lg([[1.12,.2],[1.12,.78],[.92,.78],[.9,.45],[0,.45]].map(([e,t])=>new H(e,t)),32),t);for(let e of[.36,.52,.68])r(1.1,e,30,[.2,.14,.12]);r(1.02,.79,28,[.21,.07,.26]),e.cyl(.91,.91,.02,[0,.62,0],Q(1845806,.05,.4),28),e.cyl(.2,.42,1.35,[0,1.1,0],t,16);for(let e=0;e<9;e++)r(.41-e*.024,.68+e*.145,12-Math.floor(e/2),[.17,.12,.1]);e.ball(.2,[0,1.8,0],n[1]);let i=Q(0xc9d6da,.08,.1);for(let t=0;t<4;t++){let[n,r]=[Math.sin(t*Math.PI/2),Math.cos(t*Math.PI/2)];e.path([[n*.28,1.5,r*.28],[n*.48,1.48,r*.48],[n*.62,1.2,r*.62],[n*.68,.63,r*.68]],.012,i,5)}},cart:e=>{let t=SD,n=[-.42,.45],r=[.55,.98];for(let i of[-1,1]){e.path([[i*.22,r[0],n[0]],[i*.27,r[1],n[0]-.03],[i*.29,r[1],n[1]],[i*.2,r[0],n[1]-.1],[i*.22,r[0],n[0]]],.012,t,5);for(let a=1;a<8;a++)e.tube([i*.22,r[0],n[0]+a*.095],[i*.28,r[1],n[0]+a*.108],.004,t,3);e.path([[i*.22,r[0],n[0]],[i*.24,.14,-.38],[i*.24,.14,.34],[i*.2,r[0],.1]],.014,t,5);for(let t of[-.38,.34])e.cyl(.062,.062,.035,[i*.24,.062,t],TD,10,[0,0,Math.PI/2])}for(let i=0;i<6;i++)e.tube([-.2+i*.08,r[0],n[0]],[-.2+i*.08,r[0],n[1]-.1],.004,t,3);for(let i=0;i<7;i++){let a=-.24+i*.08;e.tube([a*.9,r[0],n[1]-.1],[a*1.15,r[1],n[1]],.004,t,3)}for(let[i,a]of[[r[1],n[0]-.03],[r[1],n[1]],[r[0],n[1]-.1]])e.tube([-.27,i,a],[.27,i,a],.009,t,4);e.tube([-.3,1.04,-.53],[.3,1.04,-.53],.022,Q(1927738,.5));for(let n of[-.27,.27])e.tube([n,.98,-.45],[n,1.04,-.53],.012,t,4)},paymachine:e=>{e.box(.42,1.55,.32,[0,.775,0],Q(3360860,.45,.35),void 0,.05),e.box(.3,.2,.012,[0,1.22,.162],Q(9425151),void 0,0,`signal`),e.box(.3,.3,.014,[0,.9,.162],$),e.box(.5,.05,.42,[0,1.7,0],Q(1714782,.3,.6)),e.tube([0,1.55,0],[0,1.7,0],.03,$)},barrier_arm:e=>{e.box(.34,1.05,.34,[0,.52,0],wD,void 0,.04);for(let t=0;t<8;t++)e.box(.45,.09,.05,[.4+t*.45,.95,.2],t%2?wD:CD)},fence_barrier:e=>{for(let t=0;t<8;t++)for(let n of[.55,.92])e.box(.25,.2,.03,[-.875+t*.25,n,0],(t+ +(n>.6))%2?wD:CD);for(let t of[-.95,.95])e.box(.05,1.05,.05,[t,.52,0],vD),e.box(.14,.09,.6,[t,.045,0],TD)},monument:e=>{e.box(1.3,.18,1.3,[0,.09,0],bD,void 0,.03),e.box(.75,.95,.75,[0,.65,0],Q(7301988,.75),void 0,.04);let t=Q(5195058,.4,.75);e.add(new _g(.34,.09,64,8,2,3),t,[0,1.62,0],[.5,0,.2]),e.cyl(.06,.09,.3,[0,1.25,0],t)},kingfisher:e=>{let t=Q(0xb9b2a2,.85),n=Q(1923700,.45,.2),r=Q(4166573,.45,.2),i=Q(0xa9592f,.55),a=Q(1513756,.4);e.cyl(.13,.2,2.6,[0,1.3,0],t,9).cyl(.2,.12,.3,[0,2.7,0],t,9),e.ball(.32,[0,3.35,.02],n,[.8,1.45,.85],14).ball(.29,[0,3.28,.09],i,[.8,1.35,.85],14),e.ball(.23,[0,3.88,.1],n,[.95,.9,1.1],14).ball(.12,[0,3.77,.22],Q(0xe6e0d2,.6),[1,.7,1],10),e.add(new Tp(.055,.55,8),a,[0,3.86,.58],[Math.PI/2,0,0]);for(let t of[-1,1])e.ball(.25,[t*.2,3.28,-.08],r,[.36,1.5,.75],10),e.ball(.03,[t*.18,3.93,.25],a,[1,1,1],8).ball(.06,[t*.19,3.86,.14],i,[.6,.8,1.4],8),e.cyl(.03,.03,.14,[t*.08,2.88,.08],i,6);e.box(.16,.42,.05,[0,2.85,-.2],n,[.25,0,0])},hectometer:e=>{e.box(.12,.6,.06,[0,.3,0],CD,void 0,.015),e.box(.14,.18,.07,[0,.68,0],Q(2059071,.5),void 0,.01)}};for(let e of lC)gO[`sign_${e}`]=lO(e);var _O=gO,vO=Q(0xffffff,.28,.25,1),yO=Q(1315860,.92),bO=Q(1776670,.65),xO=Q(0xb9bdc1,.3,.8),SO=Q(0xd9dee2,.12,.5),CO=Q(9178898,.2,.1),wO=Q(526602,.16),TO=Q(328965,1),EO=Q(460551,1),ek=Q(1710878,.9),tk=Q(0x9a9ea3,.32,.7),nk=Q(6052439,.45,.8),rk=Q(0xe8b400,.4),ik=Q(1120027,.1,.2),ak=Q(4014662,.15,.3),ok=Q(4869457,.35,.6),sk=Q(0xc42a2c,.25),ck=(e,t,n)=>Q(e,t,n),lk=ck(0xffffff,1,2),uk=`
vec4 beads(vec3 p, float amount) {
  vec3 cell = floor(p), q = fract(p) - 0.5;
  vec3 h = fract(sin(vec3(dot(cell, vec3(127.1, 311.7, 74.7)), dot(cell, vec3(269.5, 183.3, 246.1)), dot(cell, vec3(113.5, 271.9, 124.6)))) * 43758.5453);
  vec3 d = q - (h - 0.5) * 0.5;
  float r = 0.12 + 0.2 * h.x, in1 = step(h.y, amount) * smoothstep(r, r * 0.7, length(d));
  return vec4(d / r * in1, in1);
}
`,dk=new o_({vertexColors:!0,clearcoat:1,clearcoatRoughness:.05});dk.customProgramCacheKey=()=>`car-paint`,dk.onBeforeCompile=(e,t)=>{iD.paint.onBeforeCompile(e,t),e.uniforms.uWet=_w.uWet,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vLocal;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vLocal = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vLocal;
uniform float uWet;
${uk}`).replace(`float metalnessFactor = clamp(vSurf.y, 0.0, 1.0);`,`
      float coat = step(0.5, vSurf.z);
      // White and red are sold as solid colours, the greys, blacks and blues as metallics.
      vec3 base = diffuseColor.rgb;
      float solid = max(smoothstep(0.55, 0.75, base.g), smoothstep(2.5, 4.0, base.r / max(base.b, 0.001)));
      float metalnessFactor = mix(clamp(vSurf.y, 0.0, 1.0), 0.5 * (1.0 - solid), coat);
      float grime = coat * smoothstep(0.7, 0.2, vLocal.y) * 0.45;
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.045, 0.042, 0.038), grime);
      roughnessFactor = mix(roughnessFactor, coat > 0.5 ? 0.3 : roughnessFactor * 0.55, uWet);
      vec4 drops = beads(vLocal * 70.0, uWet * 0.75) * smoothstep(9.0, 2.0, length(vViewPosition)) * coat;`).replace(`#include <clearcoat_normal_fragment_maps>`,`#include <clearcoat_normal_fragment_maps>
clearcoatNormal = normalize(clearcoatNormal + mat3(viewMatrix) * drops.xyz * 0.5);`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
material.clearcoat *= coat * (1.0 - grime);`)};var fk=new a_({vertexColors:!0,roughness:.07,transparent:!0,depthWrite:!1});fk.customProgramCacheKey=()=>`car-glass`,fk.onBeforeCompile=e=>{e.uniforms.uWet=_w.uWet,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 surf;
varying vec3 vSurf, vLocal;
varying float vCar;`).replace(`#include <color_vertex>`,`vColor.rgb = color.rgb;
      vSurf = surf; vLocal = position; vCar = 0.5;
      #ifdef USE_INSTANCING
        vCar = fract(dot(instanceMatrix[3].xz, vec2(0.371, 0.719)));
      #endif`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vSurf, vLocal;
varying float vCar;
uniform float uWet;
${uk}`).replace(`#include <color_fragment>`,`
      bool ground = vSurf.y > 1.5;
      diffuseColor = vec4(vColor.rgb, vSurf.x);
      float cold = ground ? 0.0 : vSurf.y * (0.35 + 0.65 * vCar);
      // Fog hangs thickest low on the pane and leaves clear patches that differ per car.
      float patches = sin(vLocal.z * 5.0 + vCar * 40.0) * sin(vLocal.x * 4.0 + vLocal.y * 7.0 + vCar * 17.0);
      float dew = cold * smoothstep(-0.7, 0.9, patches + (1.15 - vLocal.y) * 1.5);
      float close = smoothstep(8.0, 1.5, length(vViewPosition));
      vec4 drops = ground ? vec4(0.0) : beads(vLocal * 95.0, max(uWet * 0.7, dew * 0.8) * step(0.01, vSurf.y)) * close;
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.1, 0.125, 0.14), dew);
      diffuseColor.a = mix(diffuseColor.a, 0.9, dew * (1.0 - drops.w * 0.6));`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = mix(roughness, 0.42, dew * (1.0 - drops.w));`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
normal = normalize(normal + mat3(viewMatrix) * drops.xyz * 0.45);`).replace(`#include <opaque_fragment>`,`
      if (ground) { outgoingLight = vec3(0.0); diffuseColor.a = vColor.r; }
      else {
        diffuseColor.a = mix(diffuseColor.a, 1.0, pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 5.0));
        outgoingLight = totalDiffuse + totalSpecular / max(diffuseColor.a, 0.1);
      }
      #include <opaque_fragment>`)};var pk=class extends oD{glass=new oD;far=null;build(e){let t=super.build(e);for(let e of t)e.material===iD.paint&&(e.material=dk);let n=this.glass.build(e);for(let e of n)e.material=fk,e.castShadow=!1;let r=[...t,...n];return this.far?.build(e).forEach((e,t)=>r[t].geometry.userData.far=e.geometry),r}},mk=ii.lerp,hk=(e,t,n)=>[mk(e[0],t[0],n),mk(e[1],t[1],n),mk(e[2],t[2],n)],gk=(e,t,n)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],_k=(e,t,n,r)=>{let[i,a,o]=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],[s,c,l]=[r[0]-n[0],r[1]-n[1],r[2]-n[2]];return[a*l-o*c,o*s-i*l,i*c-a*s]},vk=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]};function yk(e,t){let n=1;for(;n<e.length-1&&e[n][0]<t;)n++;let[r,i]=[e[n-1],e[n]];return mk(r[1],i[1],ii.clamp((t-r[0])/(i[0]-r[0]),0,1))}function bk(e){let t=e.map(e=>e.map(()=>[0,0,0]));for(let n=0;n+1<e.length;n++)for(let r=0;r+1<e[n].length;r++){let i=_k(e[n][r],e[n+1][r+1],e[n+1][r],e[n][r+1]);for(let[e,a]of[[n,r],[n+1,r],[n,r+1],[n+1,r+1]])for(let n=0;n<3;n++)t[e][a][n]+=i[n]}return t.map((t,n)=>t.map((t,r)=>vk(Math.abs(e[n][r][0])<1e-4?[0,t[1],t[2]]:t)))}var xk=class{sets=new Map;quad(e,t,n,r){let i=this.sets.get(t);i||this.sets.set(t,i={p:[],n:[],a:[]});let a=vk(_k(e[0],e[2],e[1],e[3])),o=(t,o,s)=>{if(!(Math.hypot(..._k(e[t],e[o],e[t],e[s]))<1e-8))for(let[c,l]of[[1,[t,o,s]],[-1,[t,s,o]]])for(let t of l){let[o,s,l]=e[t],u=n?.[t]??a;i.p.push(o*c,s,l),i.n.push(u[0]*c,u[1],u[2]),i.a.push(r?.[t]??1)}};o(0,1,2),o(0,2,3)}sheet(e,t,n=bk(e),r=0){for(let i=0;i+1<e.length;i++)for(let a=0;a+1<e[i].length;a++){let o=t(i,a);if(!o)continue;let s=[[i,a],[i+1,a],[i+1,a+1],[i,a+1]],c=s.map(([e,t])=>n[e][t]);this.quad(s.map(([t,n],i)=>gk(e[t][n],c[i],r)),o,c)}}into(e){for(let[t,{p:n,n:r,a:i}]of this.sets){let a=new J;a.setAttribute(`position`,new Cs(new Float32Array(n),3)),a.setAttribute(`normal`,new Cs(new Float32Array(r),3)),a.setAttribute(`uv`,new Cs(new Float32Array(n.length/3*2),2)),e.add(a,t),t===lk&&i.forEach((e,t)=>a.getAttribute(`color`).setX(t,e))}}},Sk={car_city:{hood:.89,belt:.99,tail:1.02,cabin:[1.02,.4,-1.52,-1.69],r:.3,axle:[.7,.62],pillar:-.25,clad:.1,lamp:[.76,.72,.98],wheel:`cover`},car_hatch:{hood:.86,belt:.98,tail:1.03,cabin:[.98,.15,-1.62,-1.89],r:.33,axle:[.8,.7],pillar:-.42,clad:.1,lamp:[.58,.8,.96],wheel:`twin`},car_sedan:{hood:.84,belt:.95,tail:1.03,cabin:[1.02,.15,-1.1,-1.86],r:.33,axle:[.82,.92],pillar:-.38,clad:.08,lamp:[.5,.83,.96],wheel:`star`},car_estate:{hood:.86,belt:.97,tail:1.02,cabin:[1.02,.15,-1.98,-2.22],r:.33,axle:[.82,.92],pillar:-.34,third:-1.3,clad:.08,lamp:[.58,.81,.96],wheel:`twin`,rails:!0},car_suv:{hood:1,belt:1.12,tail:1.16,cabin:[1,.32,-1.78,-2.08],r:.36,axle:[.82,.82],pillar:-.34,third:-1.24,clad:.24,lamp:[.56,.92,1.08],wheel:`star`,rails:!0},car_mpv:{hood:.93,belt:1.05,tail:1.1,cabin:[1.36,.55,-1.9,-2.08],r:.33,axle:[.8,.8],pillar:-.2,third:-1.15,clad:.1,lamp:[.78,.8,1.06],wheel:`star`},van:{hood:1,belt:1.18,tail:1.2,cabin:[2.2,1.25,-2.6,-2.64],r:.35,axle:[.95,1.05],pillar:.55,clad:.12,lamp:[.86,.84,1.26],wheel:`cover`}};function Ck(e){let[t,n]=cC[e],{r,axle:i}=Sk[e];return{r,z:[-t/2+i[1],t/2-i[0]],x:n/2-(e===`van`?.14:.13)}}var wk=[[0,.05],[.1,.014],[.3,.004],[.52,.008],[.72,0],[.77,.014],[.92,.022],[.975,.04],[1,.075]],Tk=[[0,.08],[.1,.03],[.3,0],[.52,.008],[.72,.035],[.77,.045],[.92,.08],[.975,.11],[1,.17]],Ek=[[0,.07],[.1,.015],[.3,0],[.52,.004],[.72,.022],[.77,.026],[.92,.04],[.975,.055],[1,.09]],eA=[[0,.05],[.1,.01],[.3,.002],[.52,0],[.72,0],[.77,0],[.92,.004],[.975,.006],[1,.008]],tA=wk.map(([e])=>e),nA=[0,.1,.72,1],rA=class{name;m;h;w;R;sill;axles;rim=[];grid=[];normals;rows;level;constructor(e,t,n){this.name=e,this.m=t;let[r,i]=cC[e];this.rows=n?tA:nA,this.h=r/2,this.w=i/2,this.axles=Ck(e),this.R=t.r+.06,this.sill=e===`car_suv`?.26:e===`van`?.27:.21;let{h:a,axles:o,R:s}=this,[c,,,l]=t.cabin;this.level=[[-a,t.tail-.02],[Math.max(l,-a+.05),t.tail],[l+.6,t.belt+.02],[c,t.belt],[a-.35,t.hood],[a,t.hood-.05]];let u=n?[0,.3,.52,.7,.83,.92]:[0,.6,.9],d=new Set(n?[c,l,a-.3,-a+.27,t.pillar,(c+t.pillar)/2]:[c,l]),f=n?8:3;for(let e of o.z)for(let t=1;t<f;t++)d.add(e+s*Math.cos(t/f*Math.PI));let p=o.z.flatMap(e=>[e+s,e-s]),m=(e,t)=>{this.rim.push(e),this.grid.push(this.section(e,t,n))};for(let e of u)m(this.outline(e,1),this.sill);let[h,g]=[this.rim.at(-1).z,this.outline(u.at(-1),-1).z];for(let e of[...d,...p].filter(e=>e<h-.02&&e>g+.02).sort((e,t)=>t-e)){let n=p.indexOf(e);if(n<0)m(this.flank(e),this.low(e));else for(let r of n%2?[t.r,this.sill]:[this.sill,t.r])m(this.flank(e),r)}for(let e of[...u].reverse())m(this.outline(e,-1),this.sill);this.normals=bk(this.grid)}corner(e){return this.name===`van`?e>0?.5:.1:e>0?.55:.42}outline(e,t){let n=this.corner(t),r=(1-e**3.2)**.3125,[i,,a]=vk([e**2.2/this.w,0,t*r**2.2/n]);return{x:e*this.w,z:t*(this.h-n*(1-r)),nx:i,nz:a}}flank(e){let t=Math.sign(e),n=this.corner(t),r=Math.max(0,(Math.abs(e)-this.h+n)/n);return{...this.outline((1-r**3.2)**.3125,t),z:e}}low(e){for(let t of this.axles.z)if(Math.abs(e-t)<this.R)return this.m.r+Math.sqrt(this.R**2-(e-t)**2);return this.sill}shoulder(e){return yk(this.level,e)}section(e,t,n){let r=this.shoulder(e.z),i=this.name===`van`?eA:null,a=[],o=[0,0,0];for(let n of this.rows){let s=mk(t,r,n),c=(s-this.sill)/(r-this.sill),l=mk(yk(i??wk,c),yk(e.nz>0?Tk:i??Ek,c),e.nz**2);a.push(o=[Math.max(0,e.x-e.nx*l),s,e.z-e.nz*l])}for(let e of n?[.86,0]:[0])a.push([o[0]*e,r+.04*(1-e*e)*(o[0]/this.w),o[2]]);return a}atZ(e){let t=Math.max(0,this.rim.findIndex((t,n)=>t.z>=e&&(this.rim[n+1]?.z??-1/0)<e)),n=this.rim[t],r=this.rim[t+1]??n;return t+(n.z===r.z?0:(n.z-e)/(n.z-r.z))}atX(e,t){let n=e*this.w,r=this.rim.length;for(let e=0;e+1<r;e++){let i=t>0?e:r-2-e,a=this.rim[i].x,o=this.rim[i+1].x;if(a!==o&&n>=Math.min(a,o)&&n<=Math.max(a,o))return i+(n-a)/(o-a)}return t>0?0:r-1}at(e,t,n){let r=Math.min(this.grid.length-2,Math.floor(e)),i=e=>{let r=this.grid[e],i=1;for(;i<this.rows.length-1&&r[i][1]<t;)i++;let[a,o]=[r[i-1],r[i]],s=ii.clamp((t-a[1])/(o[1]-a[1]),0,1);return gk(hk(a,o,s),vk(hk(this.normals[e][i-1],this.normals[e][i],s)),n)};return hk(i(r),i(r+1),e-r)}patch(e,t,n,r,i,a,o,s=2){let c=[t];for(let e=Math.floor(t)+1;e<n-.02;e++)e>t+.02&&c.push(e);c.push(n),e.sheet(c.map(e=>{let o=(e-t)/(n-t);return Array.from({length:s+1},(t,n)=>this.at(e,mk(r(o),i(o),n/s),a))}),()=>o)}raised(e,t,n,r,i,a,o,s=[e,o],c=0){let l=new Set([0,1]);for(let e=1;e<c;e++)l.add(e/c);for(let e=Math.ceil(t+.05);e<n-.05;e++)l.add((e-t)/(n-t));let u=[...l].sort((e,t)=>e-t).map(e=>{let o=mk(t,n,e),s=(e,t)=>this.at(o,e,t);return{low:s(r(e),0),high:s(i(e),0),lowOut:s(r(e),a),highOut:s(i(e),a)}});s[0].sheet(u.map(e=>[e.lowOut,e.highOut]),()=>s[1]);for(let t=1;t<u.length;t++){let[n,r]=[u[t-1],u[t]];e.quad([n.highOut,r.highOut,r.high,n.high],o),e.quad([n.low,r.low,r.lowOut,n.lowOut],o)}let[d,f]=[u[0],u.at(-1)];t>.05&&e.quad([d.low,d.lowOut,d.highOut,d.high],o),n<this.grid.length-1.05&&e.quad([f.low,f.high,f.highOut,f.lowOut],o)}turned(e,t,n,r,i){let a=this.at(t,n,0),o=vk(hk(a,this.at(t,n,1),1).map((e,t)=>e-a[t]));for(let t of[-1,1]){let n=new lg(r.map(([e,t])=>new H(e,t)),10);n.applyQuaternion(new ai().setFromUnitVectors(new U(0,1,0),new U(o[0]*t,o[1],o[2]))),e.add(n,i,[a[0]*t,a[1],a[2]])}}seam(e,t,n=.0035){for(let r=1;r<t.length;r++){let[i,a]=t[r-1],[o,s]=t[r],c=Math.max(1,Math.round(Math.hypot(o-i,s-a)/.22)),l=Math.hypot(o-i,s-a),[u,d]=[-(s-a)/l*n,(o-i)/l*n],f=(e,t)=>this.at(this.atZ(mk(i,o,e/c)+u*t),mk(a,s,e/c)+d*t,.006);for(let t=0;t<c;t++)e.quad([f(t,1),f(t+1,1),f(t+1,-1),f(t,-1)],TO)}}};function iA(e,t,n,r,i){let{name:a,m:o,w:s}=e,c=cC[a][2],l=a===`van`,[u,d,f,p]=o.cabin,m=s-(l?.012:.09),h=l?.07:.15,g=l?.74:1,_=c-(l?.1:.115),v=l?.3:.24,y=l?.1:.2,b=e=>(1-e**4)**.25,x=[],S=(e,t,n)=>x.push({z:(n,r,i)=>t>0?r-v*(1-b(e)):i+y*(1-b(e)),q:e,end:t,to:n}),C=(e,t)=>x.push({z:e,to:t}),w=e=>e+y+.06,T=(e,t)=>{if(r)for(let n of[0,.5])C((r,i,a)=>mk(e(r,i,a),t(r,i,a),n),`glass`);else C(e,`glass`)};for(let e of r?[0,.35,.65]:[0,.5])S(e,1,`glass`);S(.87,1,`paint`),r&&S(.96,1,`paint`);let E=o.pillar,D=o.third;if(T((e,t)=>t-v-.05,()=>E),C(()=>E,l?`paint`:`post`),l)for(let e of[-.5,-1.6])C(()=>e,`paint`);else D===void 0?T(()=>E-.09,(e,t,n)=>w(n)):(T(()=>E-.09,()=>D),C(()=>D,`post`),T(()=>D-.07,(e,t,n)=>w(n)));if(C((e,t,n)=>w(n),`paint`),r&&S(.96,-1,`paint`),l)S(.84,-1,`glass`),S(.1,-1,`paint`);else if(S(.84,-1,`glass`),r)for(let e of[.6,.3])S(e,-1,`glass`);S(0,-1,`paint`);let O=l?.72:.9,k=r?[-.12,.05,O*.35,O*.7,O,1]:[-.1,.05,O,1],A=r?[.965,.84,.5,0]:[0],j=(t,n)=>{let r=Math.max(0,n),i=mk(u,d,Math.min(1,r/g))-Math.max(0,r-g)*.9,a=mk(p,f,r),o=m-h*r**1.3,s=t.z(r,i,a);return[t.q===void 0?o:o*t.q,mk(e.shoulder(s),_,n),s]},M=(d+f)/2,N=x.map(e=>{let t=k.map(t=>j(e,t)),[n,r,i]=t.at(-1),a=(c-_-.005)*(e=>Math.max(0,1-Math.abs((e-M)/(Math.max(d-(1-g)*.9,M)-M))**2.4))(i);for(let e of A)t.push([n*e,r+a*(1-e*e)**.75,i]);return t}),P=bk(N),F=r?4:2,ee=(e,t)=>e>=0&&x[e]?.to===`glass`&&t>=1&&t<F,I=k.length-1;if(t.sheet(N,(e,t)=>e===x.length-1?null:ee(e,t)?r?null:ik:t===0?bO:x[e].to===`post`&&t<I?wO:vO,P),!r)return N;let te=ck(461066,.5,i),ne=ck(263430,.74,i);n.sheet(N,(e,t)=>ee(e,t)?N[e][0][2]<o.pillar-.05?ne:te:null,P,-.009);let re=(e,t)=>gk(N[e][t],P[e][t],-.012);for(let e=0;e+1<x.length;e++)for(let n=1;n<F;n++){if(!ee(e,n))continue;let r=(e,n)=>t.quad([N[e[0]][e[1]],N[n[0]][n[1]],re(...n),re(...e)],wO);ee(e,n-1)||r([e,n],[e+1,n]),ee(e,n+1)||r([e+1,n+1],[e,n+1]),e>0&&!ee(e-1,n)&&r([e,n+1],[e,n]),!ee(e+1,n)&&e+2<x.length&&r([e+1,n],[e+1,n+1])}return N}function aA(e,t,n,r,i,a){let o=Math.sign(t),s=(i,s,c=a?20:9)=>e.add(new lg(i.map(([e,t])=>new H(e*r,t)),c),s,[t,r,n],[0,0,-o*Math.PI/2]);if(!a){s([[1,-.06],[1,.08],[.72,.1]],yO),e.add(new Cp(r*.72,7),Q(5593180,.5,.4),[t+o*.1,r,n],[0,o*Math.PI/2,0]);return}if(s([[.93,-.102],[1,-.07],[1,.07],[.93,.1],[.73,.103]],yO),i===`cover`){s([[.74,.1],[.66,.088],[.3,.1],[0,.102]],tk);for(let i=0;i<9;i++){let a=i/9*Math.PI*2;e.box(.006,r*.26,r*.1,[t+o*.097,r+Math.cos(a)*r*.48,n+Math.sin(a)*r*.48],EO,[a,0,0])}return}s([[.74,.1],[.69,.1],[.665,.086]],tk),s([[.665,.086],[.62,0],[0,0]],EO,14),e.add(new Cp(r*.47,14),nk,[t+o*.02,r,n],[0,o*Math.PI/2,0]);let c=i===`twin`?[0,1,2,3,4].flatMap(e=>[e-.13,e+.13]):[0,1,2,3,4,5,6].map(e=>e*5/7);for(let a of c){let s=new xp(.03,r*.6,r*(i===`twin`?.085:.13)),c=s.getAttribute(`position`);for(let e=0;e<c.count;e++)c.getX(e)*o>0&&c.setZ(e,c.getZ(e)*.55),c.getY(e)<0&&c.setX(e,c.getX(e)-o*.018);s.translate(0,r*.38,0),s.computeVertexNormals();let l=Array.from(s.index.array);s.setIndex([...l.slice(o>0?0:6,o>0?6:12),...l.slice(24)]),e.add(s,tk,[t+o*.075,r,n],[a*Math.PI*2/5,0,0])}s([[.19,.03],[.17,.076],[0,.08]],tk,10)}function oA(e){let{h:t,m:n}=e,r=e.name===`van`,i=r||e.name===`car_suv`?.82:.7,[a,o,s]=n.lamp;return{head:{from:e.atX(r?.6:.5,1),to:e.atZ(t-(r?.36:.34)),low:e=>i-.055+.045*e,high:e=>i+(r?.1:.04)+.05*e},tail:{from:e.atZ(-t+(r?.09:.2)),to:e.atX(a,-1),low:e=>o+.03*(1-e),high:e=>s}}}function sA(e){let t=Sk[e],n=new rA(e,t,!0),r=oA(n),i=({from:e,to:t,low:r,high:i},a,o)=>{let s=new xk,c=new oD,l=t-e,u=e=>t=>mk(r(t),i(t),e);return n.patch(s,e+l*.12,t-l*.2,u(a),u(o),.028,bO),s.into(c),c.build(`lamp`)[0].geometry},a=new xk,o=new oD;for(let[{from:e,to:t,low:i,high:o},s,c,l,u]of[[r.head,.5,.97,.02,.5],[r.tail,.05,.62,.26,.72]]){let r=e=>t=>mk(i(t),o(t),e);n.patch(a,e+(t-e)*s,e+(t-e)*c,r(l),r(u),.037,bO)}a.into(o);for(let r of[-1,1])o.box(.09,.022,.03,[r*(n.w+.13),t.belt+.09,t.cabin[0]-(e===`van`?.62:.5)+.05],bO);return{head:i(r.head,.3,.75),tail:i(r.tail,.2,.75),blink:o.build(`lamp`)[0].geometry}}function cA(e,t=!1){let n=uA(e,t,!0);return t||(n.far=uA(e,!1,!1)),n}var lA=(e=!1)=>cA(`van`,e);function uA(e,t,n){let r=Sk[e],i=new rA(e,r,n),a=e===`van`,{h:o,w:s,sill:c,grid:l,rim:u,axles:d}=i,f=cC[e][2],[p,m,,h]=r.cabin,g=new pk,_=new xk,v=new xk,y=i.rows.length,b=(e,t,n)=>u[e].z<=t&&u[e+1].z>=n;_.sheet(l,(t,n)=>n<y-1?Math.max(l[t][n+1][1],l[t+1][n+1][1])<mk(c,i.shoulder(u[t].z),r.clad)+.005||n===0&&e===`car_suv`?bO:vO:b(t,p+.02,h-.02)?b(t,p-.35,h+.2)&&n>=y?null:bO:vO,i.normals);let x=iA(i,_,v,n,t?.12:1);(function(e,t,n,r){let{h:i,w:a,R:o,sill:s,axles:{r:c,z:l}}=e,u=a-.33,d=r?8:3;for(let n of l){let i=(t,r)=>{let i=t<0?-.35:t>d?Math.PI+.35:t/d*Math.PI,a=c+Math.sin(i)*o,s=n+Math.cos(i)*o;return[r?e.at(e.atZ(s),a,-.004)[0]:u,a,s]};for(let e=-1;e<=d;e++)t.quad([i(e,!1),i(e+1,!1),i(e+1,!0),i(e,!0)],EO),r&&t.quad([[u,c,n],[u,c,n],i(e+1,!1),i(e,!1)],EO)}if(n.box(u*2,.03,i*2-.25,[0,s+.04,0],EO),r)for(let e of[-1,1])n.box(.33,.03,l[1]-l[0]-o*2,[e*(u+.13),s+.04,(l[0]+l[1])/2],EO)})(i,_,g,n),function(e,t,n){let r=n?8:4,{h:i,w:a}=e,o=(e,t)=>{let n=e/r*Math.PI,o=e=>Math.sign(e)*Math.abs(e)**.45;return[Math.max(0,o(Math.sin(n)))*(a+t),.018,o(Math.cos(n))*(i+t)]};for(let e=0;e<r;e++)t.quad([o(e,-.22),o(e+1,-.22),[0,.018,0],[0,.018,0]],lk,void 0,[.9,.9,.9,.9]),t.quad([o(e,.2),o(e+1,.2),o(e+1,-.22),o(e,-.22)],lk,void 0,[0,0,.9,.9])}(i,v,n);let{head:S,tail:C}=oA(i),w=e=>()=>e,T=e=>i.atX(e,1),E=e=>i.atX(e,-1);n||(i.patch(_,S.from,S.to,S.low,S.high,.004,ak,1),i.patch(_,C.from,C.to,C.low,C.high,.006,CO,1)),i.patch(_,0,T(.62),w(c+.06),w(.4),.008,bO,n?3:1),i.patch(_,E(.8),E(0),w(c+.02),w(a?.55:.42),.008,bO,n?3:1);let D=a?[.62,.9]:e===`car_suv`?[.62,.86]:[.57,.73];if(i.patch(_,0,T(a?.52:.44),w(D[0]),w(D[1]),.004,wO),a)for(let e of[-1,1]){let t=dD(`livery`,2.7,1.45),n=t.getAttribute(`position`);for(let e=0;e<n.count;e++)n.setZ(e,n.getY(e)>0?-.045:0);g.add(t,Q(0xffffff,.35),[e*(s+.004),1.45,-.75],[0,e*Math.PI/2,0],`art`)}for(let e of[-1,1])for(let t of d.z)aA(g,e*d.x,t,d.r,r.wheel,n);g.box(.52,.11,.012,[0,.48,o+.004],rk),g.box(.52,.11,.012,[0,.72,-o-.004],rk);let O=[s+.07,r.belt+.09,p-(a?.62:.5)];for(let e of[-1,1])n?g.ball(.1,[e*O[0],O[1],O[2]],a?bO:vO,a?[.85,1.7,.6]:[1.05,.72,.62],8):g.box(.18,a?.3:.12,.1,[e*O[0],O[1],O[2]],a?bO:vO);if(n&&(function(e,t,n,r,i,a,o){let{m:s,h:c,w:l,sill:u,R:d,axles:f,name:p}=e,m=p===`van`,[h,,,g]=s.cabin,{head:_,tail:v}=oA(e),y=e=>()=>e,b=t=>e.atX(t,1),x=t=>e.atX(t,-1),S=t=>e.shoulder(t)-.012,C=Math.min(h-.16,f.z[1]-d-.03),w=f.z[0]+d,T=Math.max(g+.42,f.z[0]+.1),E=u+.09,D=s.pillar-.045;e.seam(t,[[C,S(C)],[C,E]]),e.seam(t,[[D,S(D)],[D,E]]),m?(e.seam(t,[[C,E],[D,E]]),e.seam(t,[[-.72,S(0)],[-.72,E],[D,E]])):(e.seam(t,[[T,S(T)],[T,.78],[w+.05,.5],[w+.05,E]]),e.seam(t,[[C,E],[w+.05,E]]));for(let t of m?[D+.16]:[D+.17,T+.19]){let n=e.at(e.atZ(t),s.belt-.13,.012);for(let e of[-1,1])r.box(.018,.026,.17,[e*n[0],n[1],n[2]],m?bO:vO)}e.patch(t,0,b(.9),e=>S(c-.2*e)-.012,e=>S(c-.2*e)-.005,.003,TO,1),e.seam(t,[[c-.24,S(c-.24)-.008],[h-.1,S(h-.1)]]),m?e.patch(t,x(.012),x(0),y(.5),y(1.18),.004,TO):(e.patch(t,x(.8),x(0),y(.56),y(.566),.003,TO,1),e.patch(t,x(.32),x(0),y(.795),y(.83),.006,bO,1));let O=({low:e,high:t},n=0)=>{let r=r=>{let i=Math.min(1,Math.min(r,1-r)/.2);return((t(r)-e(r))/2-n)*(.45+.55*Math.sqrt(1-(1-i)**2))},i=n=>(e(n)+t(n))/2;return[e=>i(e)-r(e),e=>i(e)+r(e)]},k=_.to-_.from,[A,j]=O(_);e.patch(t,_.from,_.to,A,j,.004,wO,1),e.raised(t,_.from,_.to,A,j,.024,wO,[n,ck(2106922,.16,0)],8);let M=m?.05:.036;for(let t of[.26,.54])e.turned(r,_.from+k*t,mk(_.low(t),_.high(t),.58),[[M,.019],[M*.86,.019],[M*.6,.008],[0,.005]],xO);e.patch(t,_.from+k*.08,_.to-k*.1,e=>mk(_.low(e),_.high(e),.1),e=>mk(_.low(e),_.high(e),.2),.013,SO,1);let N=v.to-v.from,[P,F]=O(v),ee=(n,r,i,a,o)=>e.patch(t,v.from+N*n,v.from+N*r,e=>mk(v.low(e),v.high(e),i),e=>mk(v.low(e),v.high(e),a),.01,o,1);e.patch(t,v.from,v.to,P,F,.004,Q(3802374,.3),1),e.raised(t,v.from,v.to,P,F,.022,Q(3802374,.2),[n,ck(7997964,.42,0)],7),ee(.08,.92,.68,.84,sk),ee(.08,.6,.42,.56,sk),ee(.08,.6,.16,.3,sk),ee(.66,.9,.2,.52,SO),e.patch(t,x(.86),x(.66),y(.36),y(.385),.01,CO,1),e.patch(t,b(.7),b(.86),y(.3),y(.4),.008,bO,1),e.turned(r,b(.78),.35,[[.036,.008],[.036,.02],[.03,.02],[.026,.01]],wO),e.turned(r,b(.78),.35,[[.028,.01],[0,.012]],xO);let[I,te,ne]=m?[.62,.9,.52]:p===`car_suv`?[.62,.86,.44]:[.57,.73,.44],re=m?bO:xO;e.raised(t,0,b(ne),y(te-.012),y(te),.028,re),e.raised(t,0,b(ne),y(I),y(I+.012),.028,re),e.raised(t,b(ne-.02),b(ne),y(I),y(te),.028,re);let ie=Math.round((te-I)/.036);for(let n=1;n<ie;n++){let r=mk(I,te,n/ie);e.raised(t,0,b(ne-.025),y(r-.005),y(r+.005),.013,ok)}for(let n of[.31,.36])e.patch(t,0,b(.58),y(n-.005),y(n+.005),.01,wO,1);for(let e of[-1,1])r.box(.13,.03,.05,[e*(l-.02),a[1]-.05,a[2]],bO),r.box(.15,m?.24:.09,.006,[e*a[0],a[1],a[2]-(m?.055:.057)],xO);if(!o)for(let{foot:t,tip:n}of dA(e,i))r.tube(t,n,.007,bO,4);if(!m&&p!==`car_sedan`){let[e,t]=[i.at(-1)[1],i.at(-1)[2]];r.tube([0,e[1]+.02,e[2]-.012],[.3,mk(e[1],t[1],.4),mk(e[2],t[2],.4)-.004],.006,bO,4)}m||r.tube([-l*.55,u+.03,-c+.2],[-l*.55,u+.03,-c+.02],.028,nk,6)}(i,_,v,g,x,O,t),function(e,t,n,r,i){let{m:a,w:o,name:s}=e,[c,,,l]=a.cabin,u=s===`van`,d=o-.17,f=u?a.pillar-.2:l+.25,p=a.belt-.03,m=Math.min(a.pillar+.12,i+.05);t.quad([[d,.32,c],[d,.32,f],[d,p,f],[d,p,c]].reverse(),ek),n.box(d*2,.3,.42,[0,p-.14,c-.5],ek),n.box(d*2,.03,c-f,[0,.33,(c+f)/2],ek),u&&n.box(d*2,1.7,.03,[0,1.2,f],ek);let h=cC[s][2]-(u?2.2:1.46);for(let e of[-1,1])n.box(.48,.62,.13,[e*o*.42,.78+h,m-.12],ek,[-.2,0,0]),n.box(.25,.16,.09,[e*o*.42,1.17+h,m-.22],ek,[-.15,0,0]),n.box(.48,.16,.46,[e*o*.42,.5+h,m+.14],ek);u||(n.box(o*1.45,.56,.14,[0,.74+h,Math.max(l+.42,a.pillar-1.02)],ek,[-.25,0,0]),n.box(d*2,.03,.4,[0,p-.02,l+.32],ek));let g=o*.42;if(r||n.add(new gg(.175,.014,3,12),bO,[g,.95+h,c-.78],[.45,0,0]),n.box(.2,.05,.02,[0,cC[s][2]-(u?.42:.2),i+(u?.2:.04)],bO),r){n.box(.42,.52,.24,[g,.84+h,m+.05],fA,[-.16,0,0],.09);let e=c-.8,t=mk(m,e,.45);for(let r of[-1,1]){let i=[g+r*.25,.8+h,t];n.tube([g+r*.2,1+h,m+.06],i,.05,fA,6).tube(i,[g+r*.17,.95+h,e-.03],.04,fA,6)}}}(i,_,g,t,m),r.rails))for(let e of[-1,1])g.path([[e*(s-.27),f-.07,m-.25],[e*(s-.27),f-.015,m-.4],[e*(s-.27),f-.015,r.cabin[2]+.35],[e*(s-.27),f-.07,r.cabin[2]+.2]],.014,bO,4);return _.into(g),v.into(g.glass),g}function dA({w:e},t){let n=(n,r)=>{let i=t.findIndex(t=>t[1][0]>=n*e)||1,[a,o]=[t[i-1],t[i]],s=(n*e-a[1][0])/(o[1][0]-a[1][0]);return gk(hk(hk(a[1],o[1],s),hk(a[2],o[2],s),r),[0,.7,.7],.012)},[r,i]=[n(.1,0),n(.1,1)],a=Math.hypot(i[1]-r[1],i[2]-r[2]);return[.08,.62].map(e=>{let t=n(e,.02),o=n(Math.abs(e-.52),e>.5?.24:.12),s=e>.5?1:-1;return{foot:[s*t[0],t[1],t[2]],tip:[s*o[0],o[1],o[2]],out:[0,(r[2]-i[2])/a,(i[1]-r[1])/a]}})}var fA=Q(2304565,.95),pA=Q(0x9a705a,.7);function mA(){let e=new oD,t=new oD;e.ball(.1,[0,.12,.02],pA,[.85,1.15,.95],10).ball(.108,[0,.155,.002],Q(0xffffff,.9,0,1),[.88,1.05,.92],10),e.cyl(.05,.055,.12,[0,.02,0],pA,8).ball(.02,[0,.105,.115],pA,[.8,1.2,1],6),t.add(new gg(.175,.014,5,20),bO),t.box(.32,.03,.02,[0,0,.01],bO).cyl(.05,.05,.03,[0,0,.01],bO,10,[Math.PI/2,0,0]);for(let e of[-1,1])t.ball(.042,[e*.17,.02,-.01],pA,[.8,1.2,1],7);return{head:e,wheel:t}}function hA(e){let t=Sk[e],n=new rA(e,t,!0),r=e===`van`,[i,a]=t.cabin,o=cC[e][2]-(r?2.2:1.46),s=n.w*.42,c=Math.min(t.pillar+.12,a+.05),l=iA(n,new xk,new xk,!0,0);return{head:[s,1.09+o,c-.02],wheel:[s,.95+o,i-.78],wipers:dA(n,l)}}function gA(e,t,n,r){e.add(new gg(n-r,r,4,16),yO,[0,n,t],[0,Math.PI/2,0]),e.add(new gg(n-r*2.1,.008,3,14),xO,[0,n,t],[0,Math.PI/2,0]);for(let i=0;i<4;i++)e.box(.003,(n-r*2)*2,.003,[0,n,t],xO,[i*Math.PI/4,0,0]);e.cyl(.025,.025,.09,[0,n,t],xO,6,[0,0,Math.PI/2])}var _A=Q(0xffffff,.4,.2,1);function vA(e){let t=new oD,n=e===`fat`,r=n?.31:.345,i=n?.055:.022,a=-.56,o=e===`cargo`?1.15:.56,s=e===`cargo`?.26:r,c=n?.032:.018;gA(t,a,r,i),gA(t,o,s,i);let l=[0,.29,-.1],u=[0,n?.72:.8,-.25],d=[0,.86,e===`cargo`?.2:.36],f=[0,.6,d[2]+.07];t.path([[0,r,a],l,u,[0,r,a]],c*.8,_A,4),t.path([l,f,d],c,_A,4),t.tube(u,n?d:[0,.62,d[2]-.02],c,_A,4);let p=[0,n?.98:1.08,d[2]-.06];t.tube(d,p,.014,xO,4),t.path([[-.29,p[1]+.02,p[2]-.14],[-.2,p[1],p[2]],[.2,p[1],p[2]],[.29,p[1]+.02,p[2]-.14]],.013,xO,4);for(let e of[-.29,.29])t.cyl(.019,.019,.12,[e,p[1]+.02,p[2]-.14],yO,6,[Math.PI/2,0,0]);if(e===`cargo`){t.path([f,[0,.24,.35],[0,.24,.9],[0,s,o]],.024,_A);let e=Q(7229232,.8);t.box(.56,.035,.74,[0,.29,.6],e);for(let n of[-.29,.29])t.box(.03,.33,.76,[n,.47,.6],e,[0,0,-n*.2],.008);for(let n of[.23,.97])t.box(.56,.33,.03,[0,.47,n],e,void 0,.008);t.tube(p,[0,.55,.3],.014,bO)}else{for(let e of[-.05,.05])t.tube(f,[e,s,o],c*.7,_A,4);t.tube(d,f,c,_A,4)}t.tube(u,[0,u[1]+.12,u[2]-.03],.012,xO,4),t.box(n?.14:.11,.05,n?.55:.26,[0,u[1]+.14,u[2]-(n?.14:.04)],bO,void 0,.018),t.cyl(.085,.085,.012,[.055,l[1],l[2]],xO,8,[0,0,Math.PI/2]);for(let e of[-1,1])t.tube([e*.08,l[1],l[2]],[e*.08,l[1]-e*.16,l[2]+e*.03],.01,bO,4),t.box(.09,.02,.06,[e*.12,l[1]-e*.16,l[2]+e*.03],bO);if(n)t.box(.09,.14,.34,[0,.52,.12],bO,[.6,0,0],.025),t.ball(.06,[0,.9,.48],SO,[1,1,.6]);else{for(let[e,n]of[[a,r],[o,s]])t.add(new gg(n+.012,.012,3,9,Math.PI*.85),_A,[0,n,e],[0,Math.PI/2,0]);t.path([[0,r,a],[0,.73,-.5800000000000001],[0,.73,-.28]],.01,bO,4),t.box(.14,.015,.36,[0,.735,-.48000000000000004],bO)}return t.tube([-.02,l[1],-.22],[-.2,.01,-.3],.011,bO,4),t}function yA(){let e=new oD;for(let t of[-.6,.62])e.add(new gg(.17,.065,8,18),yO,[0,.235,t],[0,Math.PI/2,0]),e.cyl(.11,.11,.1,[0,.235,t],xO,12,[0,0,Math.PI/2]);e.profile(sD([[-.92,.55],[-.75,.3],[-.2,.3],[-.05,.24],[.3,.24],[.25,.4],[-.1,.45],[-.2,.74],[-.85,.72]]),.34,vO,.07),e.profile(sD([[.26,.24],[.46,.3],[.6,.85],[.5,1.05],[.38,.95],[.4,.6]]),.36,vO,.07),e.box(.26,.09,.62,[0,.78,-.48],bO,void 0,.035),e.box(.2,.07,.3,[0,.5,.63],vO,void 0,.03),e.tube([0,.95,.46],[0,1.1,.4],.035,bO),e.tube([-.33,1.1,.4],[.33,1.1,.4],.018,bO),e.ball(.07,[0,1.02,.54],SO,[1,1,.6]),e.box(.16,.11,.012,[0,.62,-.945],Q(2052e3,.4));for(let t of[-.3,.3])e.ball(.04,[t,1.22,.38],xO,[1.3,1,.4]).tube([t,1.1,.4],[t,1.21,.38],.006,bO);return e}var bA=new U(0,1,0);function xA(e,t,n,r,i,a,o,s){let c=[],l=[],u=[],d=[],f=new U(1,0,0);Math.abs(n.at(-1).clone().sub(n[0]).normalize().x)>.7&&f.set(0,0,1);let p=t()*6.28,m=s?0:t()*40;n.forEach((e,o)=>{o&&(m+=e.distanceTo(n[o-1]));let h=n[Math.min(o+1,n.length-1)].clone().sub(n[Math.max(o-1,0)]).normalize(),g=f.clone().addScaledVector(h,-f.dot(h)).normalize(),_=h.clone().cross(g);for(let n=0;n<i;n++){let f=n/i*Math.PI*2,h=r[o],v=h*(1+(s?.[o]??0)*(.6+.3*Math.cos(f*3+p)+.2*Math.cos(f*2+p*2))+(h>.03?S7(t,-.05,.05):0)),y=Math.cos(f),b=Math.sin(f),x=e.clone().addScaledVector(g,y*v).addScaledVector(_,b*v);if(c.push(x.x,x.y,x.z),l.push(h,x.y),u.push(y*h,b*h,m,a),o){let e=c.length/3-1-n,t=e-i,r=(n+1)%i;d.push(t+n,t+r,e+n,t+r,e+r,e+n)}}});let h=new J;h.setAttribute(`position`,new q(c,3)),h.setAttribute(`uv`,new q(l,2)),h.setAttribute(`data`,new q(u,4)),h.setIndex(d),h.computeVertexNormals(),e.add(h,Q(o,.95),[0,0,0],[0,0,0],`bark`)}function SA(e,t,n,r,i,a){let o=t.getAttribute(`uv`),s=t.getAttribute(`position`),c=t.getAttribute(`normal`),l=new U;for(let e=0;e<o.count;e++)o.setXY(e,(o.getX(e)+r%2)/2,(o.getY(e)+ +(r<2))/2),l.fromBufferAttribute(s,e).sub(a).normalize().addScaledVector(bA,.45).normalize(),c.setXYZ(e,l.x,l.y,l.z);e.add(t,Q(i),[0,0,0],[0,0,0],n)}function CA(e,t,n,r,i,a,o,s,c=0xffffff,l=2){let u=new ai().setFromUnitVectors(bA,r.clone().normalize()),d=t()*Math.PI;for(let t=0;t<l;t++)SA(e,new dg(i,i).translate(0,i*.49,0).rotateY(d+t*Math.PI/2).applyQuaternion(u).translate(n.x,n.y,n.z),a,o,c,s)}var wA={oak:{height:14,trunk:.33,base:.22,spread:5.5,limbs:13,angle:1.15,belly:.4,twig:1.9,bark:5919047,kind:gE.furrowed,cells:[0,3,1]},linden:{height:13,trunk:.24,base:.26,spread:3.6,limbs:16,angle:.75,belly:.35,twig:1.6,bark:6380110,kind:gE.furrowed,cells:[0,1,2]},plane:{height:16,trunk:.34,base:.25,spread:5.8,limbs:13,angle:.95,belly:.45,twig:2,bark:8223330,kind:gE.plane,cells:[1,2]},birch:{height:12,trunk:.14,base:.3,spread:2.4,limbs:16,angle:.7,belly:.35,twig:1.4,bark:0xcfcabd,kind:gE.birch,cells:[2,0]},poplar:{height:20,trunk:.3,base:.12,spread:1.9,limbs:24,angle:.28,belly:.4,twig:1.7,bark:6511952,kind:gE.furrowed,cells:[1,0]}};function TA(e,t,n){let r=y7(n),i=t.height,a=new U(0,i*(t.base+.3),0),o=()=>t.cells[Math.floor(r()*t.cells.length)],s=(n,i,a)=>xA(e,r,n,i,a,t.kind,t.bark),c=[new U],l=t.trunk*.35;for(let e=1;e<=9;e++)c.push(new U(S7(r,-l,l)*(e/3),i*.9*e/9,S7(r,-l,l)*(e/3)));let u=e=>t.trunk*(1-e*.85),d=e=>{let t=Math.min(8.999,Math.max(0,e/(i*.9)*9)),n=Math.floor(t);return c[n].clone().lerp(c[n+1],t-n)},f=[-.25,.04,t.trunk*.9,t.trunk*2.6];xA(e,r,[...f.map(e=>new U(0,e,0)),...c.slice(2)],[...f.map(e=>u(Math.max(0,e)/i)),...c.slice(2).map((e,t)=>t+2===9?.012:u((t+2)/9))],8,t.kind,t.bark,[.75,.42,.18,.05]),CA(e,r,c[9],bA,t.twig*1.3,`twig`,o(),a);for(let n=0;n<t.limbs;n++){let c=(n+r()*.8)/t.limbs,l=d(i*(t.base+c*(.86-t.base))),f=n*2.4+r()*.6,p=c<t.belly?.65+.35*c/t.belly:1-.75*((c-t.belly)/(1-t.belly)),m=t.angle*(1.1-.5*c)+S7(r,-.12,.12),h=Math.min(t.spread*p/Math.max(.3,Math.sin(m)),(i-l.y)*.95)*S7(r,.8,1.05),g=new U(Math.cos(f)*Math.sin(m),Math.cos(m),Math.sin(f)*Math.sin(m)),_=l.clone().addScaledVector(g,h*.55),v=_.clone().addScaledVector(g.clone().lerp(bA,.3).normalize(),h*.45),y=u(l.y/(i*.9)),b=y*.5;s([l,l.clone().addScaledVector(g,Math.min(h*.2,y*2.2)),_,v],[Math.min(y*.9,b*1.6),b,b*.55,.01],c<.45?5:4),CA(e,r,v.clone().lerp(_,.06),g.clone().lerp(bA,.3),t.twig,`twig`,o(),a);for(let n=0;n<(c<.6?3:2);n++){let i=.45+n*.45,c=i<1?l.clone().lerp(_,i):_.clone().lerp(v,(i-1)*1.1),u=g.clone().add(new U(S7(r,-.8,.8),S7(r,-.2,.8),S7(r,-.8,.8))).normalize(),d=c.clone().addScaledVector(u,h*S7(r,.22,.38));s([c,d],[b*.32,.008],3),CA(e,r,d.clone().lerp(c,.08),u,t.twig*S7(r,.75,1.05),`twig`,o(),a,0xffffff,n<2?1:2)}}}function EA(e,t,n,r){let{az:i,len:a,roll:o}=n,s=new U(-Math.sin(i),0,Math.cos(i)),c=new U(0,n.y-.8,0),l=e=>new U(...pC(n,e)),u=(t,n)=>{let r=new dg(1,1,1,t.length-1),i=r.getAttribute(`position`),a=r.getAttribute(`uv`);t.forEach(([e,t,r,o,s],c)=>{i.setXYZ(c*2,e.x,e.y,e.z),i.setXYZ(c*2+1,t.x,t.y,t.z),n===EE.bough?(a.setXY(c*2,o,r),a.setXY(c*2+1,s,r)):(a.setXY(c*2,r,o),a.setXY(c*2+1,r,s))}),SA(e,r,`sprig`,n,0xd8d8d8,c)},d=Math.min(.75,a*.3),f=(e,t,n)=>u([e,t].map(e=>[l(e).setY(l(e).y+.03),l(e).setY(l(e).y-n),e,1,0]),EE.curtain);if(r){for(let e of[-1,1]){let n=a*S7(t,.34,.54),r=S7(t,.2,.85)+e*o*.5,i=s.clone().multiplyScalar(e*Math.cos(r)*n).setY(-Math.sin(r)*n),c=t()<.5?0:1;u((a>1.5?[0,.55,1]:[0,1]).map(e=>[l(e),l(e).add(i),e,.5,c]),EE.bough)}a>1.2&&t()<.5&&f(S7(t,.1,.4),S7(t,.65,1),d*S7(t,.45,1.1))}else{let e=s.multiplyScalar(a*.46).setY(o*a*.4);u((a>.9?[0,.5,1]:[0,1]).map(t=>[l(t).sub(e),l(t).add(e),t,0,1]),EE.bough),a>.9&&f(.12,1,d)}}function ej(e,t=!0){let n=y7(71);xA(e,n,[-.25,.04,.35,5,11.4].map(e=>new U(0,e,0)),[.2,.2,.19,.12,.01],7,t?gE.spruce:gE.furrowed,t?6971480:5917246,[.6,.45,.1]),dC(n,16,e=>e<.6?5:4).forEach((r,i)=>{t&&i%4==3||EA(e,n,r,t)}),CA(e,n,new U(0,10.7,0),bA,1.3,`sprig`,EE.bough,new U(0,10,0)),t&&ej(e.coarse=new oD,!1)}function tj(e,t){let n=y7(t?83:81),r=new U(0,.1,0);for(let i=0;i<(t?15:8);i++){let a=i*2.4,o=new U(Math.cos(a)*S7(n,.3,1),S7(n,.6,1.3),Math.sin(a)*S7(n,.3,1));CA(e,n,new U(Math.cos(a)*.2,t?S7(n,-.1,.3):-.03,Math.sin(a)*.2),o,S7(n,.7,1.1),t?`sprig`:`twig`,t?EE.evergreen:i%4,r,t?0xffffff:0xe0c4b4)}}function nj(e,t,n,r,i,a,o,s){for(let c=0;c<n;c++){let n=S7(t,-r,r),l=S7(t,-r,r),u=S7(t,...i),d=n*.6+S7(t,-.12,.12)*u,f=l*.6+S7(t,-.12,.12)*u,p=t()*Math.PI,m=Math.cos(p)*a/2,h=Math.sin(p)*a/2,g=new J,_=[n+d,u,l+f];g.setAttribute(`position`,new q([n-m,0,l-h,n+m,0,l+h,..._,n+m,0,l+h,n-m,0,l-h,..._],3)),g.setAttribute(`normal`,new q(Array.from({length:6},()=>[0,1,0]).flat(),3)),g.setAttribute(`uv`,new q(Array.from({length:12},()=>0),2)),e.add(g,Q(o[c%o.length],.95),[0,0,0],[0,0,0],s)}}var rj={tree_oak:e=>TA(e,wA.oak,11),tree_linden:e=>TA(e,wA.linden,23),tree_plane:e=>TA(e,wA.plane,37),tree_birch:e=>TA(e,wA.birch,41),tree_poplar:e=>TA(e,wA.poplar,53),tree_young:function(e){TA(e,{height:4.5,trunk:.055,base:.5,spread:.9,limbs:7,angle:.65,belly:.4,twig:.75,bark:6971474,kind:gE.furrowed,cells:[0,1]},61);for(let t of[-.35,.35])e.cyl(.04,.045,1.7,[t,.85,0],Q(9071688,.85),7);for(let t of[1.45,1.58])e.box(.74,.07,.025,[0,t,.045],Q(9071688,.85));e.cyl(.075,.075,.09,[0,1.52,0],Q(1907997,.8),8)},tree_spruce:e=>ej(e),tree_christmas:function(e){let t=y7(79);xA(e,t,[-.25,.04,.35,5,11.4].map(e=>new U(0,e,0)),[.16,.16,.155,.1,.01],9,gE.spruce,6971480);for(let n of fC())EA(e,t,n,!0);CA(e,t,new U(0,10.7,0),bA,1.3,`sprig`,EE.bough,new U(0,10,0))},tree_pine:function(e){let t=y7(73),n=new U(.25,8.5,0);xA(e,t,[[0,-.25],[0,.04],[0,.4],[.06,2.5],[.2,7],[.26,9.5],[.35,12]].map(([e,t])=>new U(e,t,0)),[.24,.24,.235,.215,.165,.11,.03],9,gE.pine,6970448,[.5,.35,.1]);for(let r=0;r<26;r++){let i=r/26,a=new U(.2+i*.13,7+i*4.9,0),o=r*2.4,s=a.clone().add(new U(Math.cos(o)*(2.6-i*1.8),S7(t,.1,.7),Math.sin(o)*(2.6-i*1.8)));xA(e,t,[a,s],[.055,.012],3,gE.pine,6970448);for(let r=0;r<3;r++)CA(e,t,s.clone().lerp(a,.1+r*.12),new U(S7(t,-1,1),S7(t,0,1),S7(t,-1,1)),1.25,`sprig`,EE.pine,n)}},shrub_bare:e=>tj(e,!1),shrub_green:e=>tj(e,!0),reeds:function(e){let t=y7(91);nj(e,t,30,.45,[.8,1.9],.045,[0xb59a62,0xa08550,0xc6ae78,8810559],`paint`);for(let n=0;n<7;n++){let n=S7(t,-.35,.35),r=S7(t,-.35,.35),i=S7(t,1.4,2);e.tube([n,0,r],[n*1.3,i,r*1.3],.006,Q(0x9a8250,.95),3),e.cyl(.02,.014,.2,[n*1.3,i,r*1.3],Q(4861984,1),5)}},tuft:e=>nj(e,y7(95),7,.14,[.08,.2],.032,[7240252,9077840,5597231,0x9c9060],`tuft`),pallet:e=>{let t=Q(0x9a7c52,.9);for(let n=0;n<7;n++)e.box(1.2,.022,.095,[0,.133,-.35+n*.117],t);for(let n of[-.35,0,.35])for(let r of[-.53,0,.53])e.box(.1,.1,.1,[r,.072,n],t);for(let n of[-.35,0,.35])e.box(1.2,.022,.1,[0,.011,n],t)}},ij=Q(1381653,.8),aj=(e,t)=>(Math.sin(e*127.1+t*311.7)*43758.5453%1+1)%1;function oj(e,t,n,r,i,a){e.ball(.085*t,[0,.12*t,0],Q(n,.85),[.85,.85,1.5],8);for(let n of[-1,1])e.ball(.07*t,[n*.052*t,.135*t,-.03*t],Q(r,.85),[.35,.65,1.7],7),e.tube([n*.03*t,.07*t,0],[n*.032*t,0,.01*t],.006*t,Q(0x9a4038,.7),4);e.ball(.042*t,[0,.215*t,.11*t],Q(i,.7),[1,1,1],7),e.ball(.042*t,[0,.17*t,.085*t],Q(i,.6,.2),[1,1.5,1],7),e.add(new Tp(.012*t,.05*t,6),Q(a,.6),[0,.21*t,.165*t],[Math.PI/2,0,0]),e.add(new Tp(.045*t,.16*t,6).scale(1,1,.3),Q(r,.9),[0,.12*t,-.17*t],[-Math.PI/2,0,0])}function sj(e,t,n){let r=new cg(e,1),i=r.getAttribute(`position`);for(let r=0;r<i.count;r++){let a=.65+aj(Math.round(i.getX(r)*900)+Math.round(i.getY(r)*500)+Math.round(i.getZ(r)*700),n)*.7;i.setXYZ(r,i.getX(r)*a,Math.max(0,i.getY(r)*a*t+e*t*.8),i.getZ(r)*a)}return r.computeVertexNormals(),r}function cj(e,t){let n=t?0xb3161a:0xe9ecef;e.ball(.36,[0,.34,0],Q(n,.45),[1,.95,.95],16),e.ball(.26,[0,.8,0],Q(n,.45),[1,1,.95],16),e.ball(.17,[0,1.15,0],Q(t?0xd9a58a:0xe9ecef,.45),[1,1,1],14);for(let t of[-.06,.06])e.ball(.022,[t,1.19,.15],ij);for(let t=0;t<3;t++)e.ball(.03,[0,.92-t*.14,.255-t*.004],ij);for(let r of[-1,1])e.ball(.09,[r*.3,.84,0],Q(n,.45),[1.6,.8,.8],10,[0,0,r*.6]),e.ball(.12,[r*.19,.06,.2],Q(t?1381653:0xe9ecef,.5),[1,.55,1.4]),e.tube([r*.35,.3,0],[r*.62,0,0],.005,ij,3);t?(e.ball(.14,[0,1.03,.09],Q(0xeeeeea,.8),[1,.95,.65]),e.add(new Tp(.17,.3,14),Q(0xb3161a,.5),[.02,1.39,-.02],[-.15,0,-.2]),e.add(new gg(.15,.035,8,18),Q(0xeeeeea,.8),[0,1.27,0],[Math.PI/2,0,0]),e.ball(.05,[.07,1.53,-.05],Q(0xeeeeea,.8)),e.add(new gg(.29,.035,8,24),Q(1315860,.5),[0,.58,0],[Math.PI/2,0,0])):(e.add(new Tp(.04,.17,8),Q(0xe0701a,.5),[0,1.14,.23],[Math.PI/2,0,0]),e.add(new gg(.17,.045,8,20),Q(1927738,.6),[0,1.01,0],[Math.PI/2,0,0]),e.cyl(.11,.11,.18,[0,1.38,0],ij,14),e.cyl(.18,.18,.02,[0,1.29,0],ij,16))}var lj={pigeon:e=>oj(e,1,7830918,5593699,4147797,3815994),gull:e=>oj(e,1.6,0xdcdfe0,9147548,0xe8e8e6,0xd8a018),can:e=>{e.cyl(.033,.033,.155,[0,.033,0],Q(2055220,.3,.8),12,[0,0,Math.PI/2]);for(let t of[-.08,.08])e.cyl(.028,.028,.008,[t,.033,0],Q(0xbfc3c6,.3,.9),12,[0,0,Math.PI/2])},bottle:e=>{let t=Q(3824164,.08,.5);e.cyl(.036,.036,.17,[-.03,.036,0],t,10,[0,0,Math.PI/2]),e.cyl(.013,.036,.05,[.08,.036,0],t,10,[0,0,-Math.PI/2]),e.cyl(.013,.013,.06,[.135,.036,0],t,8,[0,0,Math.PI/2])},paper:e=>{e.add(sj(.07,.6,3),Q(0xcfccc2,.9)),e.box(.21,.004,.29,[.22,.006,.1],Q(0xbdbab0,.9),[0,.7,0])},bag:e=>{e.add(sj(.16,.65,7),Q(0xd5d9dc,.35));for(let t of[-.05,.05])e.add(new gg(.04,.008,4,10),Q(0xd5d9dc,.35),[t,.17,.02],[.5,0,t*8])},leaves:e=>{let t=[5913370,7227932,4862488,8018466];for(let n=0;n<70;n++){let r=Math.sqrt(aj(n,1))*.6,i=aj(n,2)*6.28;e.add(new Cp(.035+aj(n,3)*.025,5).rotateX(-Math.PI/2).scale(1,1,.65),Q(t[n%4],.45),[Math.cos(i)*r,.006+aj(n,4)*.02,Math.sin(i)*r],[(aj(n,5)-.5)*.4,i*3,(aj(n,6)-.5)*.4])}},firework:e=>{for(let t=0;t<90;t++){let n=aj(t,1)**1.5*.8,r=aj(t,2)*6.28;e.add(new dg(.015+aj(t,3)*.03,.012+aj(t,4)*.02).rotateX(-Math.PI/2),Q(t%5?0x9e1f1a:0xc7bda8,.85),[Math.cos(r)*n,.004+aj(t,5)*.008,Math.sin(r)*n],[0,r*5,0])}e.tube([-.3,.008,.1],[.25,.008,-.15],.006,Q(0x9a7a4a,.9),4),e.cyl(.028,.028,.14,[.25,.03,-.15],Q(2047882,.6),8,[0,.45,Math.PI/2])},xmastree:e=>{e.tube([0,.2,-.95],[0,.1,.85],.03,Q(4863008,.95));for(let t=0;t<150;t++){let n=aj(t,1),r=-.65+n*1.5,i=.5*(1-n)+.08,a=aj(t,2)*6.28,o=.2-n*.1;e.tube([0,o,r],[Math.cos(a)*i,Math.max(.02,o+Math.sin(a)*i*.6),r+.14],.012,ij,3),e.add(new Tp(.06,i*.9,4),Q(t%7?1979168:4866596,.95),[Math.cos(a)*i*.65,Math.max(.05,o+Math.sin(a)*i*.4),r+.09],[Math.sin(a)*.5+.9,0,-Math.cos(a)*1.1])}},wrapping:e=>{let t=[0xa81c22,1927738,0xc9a227,2771610];for(let n=0;n<4;n++)e.add(sj(.1+aj(n,1)*.07,.55,n+11),Q(t[n],.35,.3),[(aj(n,2)-.5)*.7,0,(aj(n,3)-.5)*.7]);e.box(.46,.035,.32,[.3,.018,-.25],Q(0x9a7b55,.9),[0,.5,0])},aftermath:e=>{for(let t=0;t<260;t++){let n=Math.sqrt(aj(t,11))*1.5,r=aj(t,12)*6.28;e.add(new dg(.025+aj(t,13)*.04,.02+aj(t,14)*.03).rotateX(-Math.PI/2),Q(t%7?0xa3201b:0xc7bda8,.85),[Math.cos(r)*n,.005+aj(t,15)*.012,Math.sin(r)*n],[0,r*7,0])}for(let[t,n,r]of[[.6,.4,.3],[-.8,.1,2.1],[.1,-.7,4]])e.cyl(.033,.033,.155,[t,.033,n],Q(2055220,.3,.8),10,[0,r,Math.PI/2]);e.box(.34,.2,.28,[-.35,.1,-.45],Q(0x9c1f22,.6),[0,.9,0]),e.box(.12,.202,.282,[-.35,.1,-.45],Q(1847150,.6),[0,.9,0])},toy:e=>{let t=Q(0xffffff,.4,0,1),n=Q(2105892,.8);for(let[t,r,i]of[[0,.27,.14],[-.17,-.2,.1],[.17,-.2,.1]])e.add(new gg(i-.018,.018,5,14),n,[t,i,r],[0,Math.PI/2,0]),e.cyl(i-.03,i-.03,.022,[t,i,r],Q(0xe0ddd2,.5),12,[0,0,Math.PI/2]);e.tube([-.17,.1,-.2],[.17,.1,-.2],.012,t).path([[0,.1,-.2],[0,.24,.02],[0,.34,.2]],.017,t);for(let n of[-.03,.03])e.tube([n,.14,.27],[n*.4,.34,.2],.009,t);e.tube([0,.32,.21],[0,.5,.15],.012,Q(0xaeb3b7,.35,.8)).tube([-.17,.5,.12],[.17,.5,.12],.011,Q(0xaeb3b7,.35,.8));for(let t of[-.15,.15])e.tube([t*.8,.5,.12],[t*1.25,.5,.12],.016,n);e.box(.15,.03,.17,[0,.31,-.08],n,void 0,.012).tube([0,.22,-.02],[0,.3,-.07],.012,t);for(let t of[-1,1])e.box(.06,.015,.04,[t*.07,.14+t*.05,.27],n)},trampoline:e=>{let t=Q(0x9a9fa3,.4,.75);e.cyl(1.19,1.19,.012,[0,.73,0],ij,28),e.add(new fg(1.18,1.5,28,1).rotateX(-Math.PI/2),Q(1989270,.6),[0,.765,0]),e.add(new wp(1.5,1.5,.07,28,1,!0),Q(1591674,.6),[0,.73,0]),e.add(new gg(1.45,.022,5,28),t,[0,.72,0],[Math.PI/2,0,0]);for(let n=0;n<3;n++){let r=(e,t,n=1.45)=>[Math.sin(e)*n,t,Math.cos(e)*n],i=n/3*Math.PI*2;e.path([r(i-.35,.72),r(i-.35,.02),r(i+.35,.02),r(i+.35,.72)],.02,t)}for(let t=0;t<26;t++){let n=Math.sqrt(aj(t,21))*1.1,r=aj(t,22)*6.28;e.add(new Cp(.04,5).rotateX(-Math.PI/2).scale(1,1,.65),Q([5913370,7227932,4862488][t%3],.6),[Math.cos(r)*n,.742,Math.sin(r)*n],[0,r*3,0])}},snowman:e=>cj(e,!1),santa:e=>cj(e,!0)},uj=18,dj=null;function fj(){if(dj)return dj;let e=[];for(let t=0;t<uj;t++)for(let[n,r]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])e.push(n,r,t/uj);let t=new J;t.setAttribute(`position`,new q(e,3)),t.boundingSphere=new cc(new U,1.8),t.boundingBox=new is(new U(-1,-1,0),new U(1,1,1));let n=new gu(t,new r_({name:`smoke`,transparent:!0,depthWrite:!1,uniforms:{uTime:_w.uTime,uWind:_w.uWind,uSky:_w.uSky},vertexShader:`
uniform float uTime;
uniform vec2 uWind;
varying vec2 vAt;
varying float vShare, vSeed;
void main() {
  vec3 flue = instanceMatrix[3].xyz;
  float own = fract(dot(flue.xz, vec2(0.371, 0.713))), clock = uTime * (0.07 + 0.03 * own) + position.z + own, age = pow(fract(clock), 1.6);
  vSeed = own + floor(clock) * 0.37 + position.z;
  // Close together at the flue, where it moves fastest, or the plume starts as a string of beads. Warm vapour shoots up, cools and then goes with the wind.
  vec3 at = flue + vec3(uWind.x * age * age * 5.0, 3.6 * (1.0 - exp(-2.4 * age)), uWind.y * age * age * 5.0);
  at.xz += 0.35 * age * vec2(sin(vSeed * 40.0 + uTime * 0.6), cos(vSeed * 57.0 + uTime * 0.5));
  vec4 eye = viewMatrix * vec4(at, 1.0);
  eye.xy += position.xy * (0.26 + 1.25 * age);
  vAt = position.xy;
  vShare = smoothstep(0.0, 0.05, age) * pow(1.0 - age, 1.6) * (1.0 - smoothstep(150.0, 220.0, -eye.z));
  gl_Position = projectionMatrix * eye;
}`,fragmentShader:`
uniform vec3 uSky;
varying vec2 vAt;
varying float vShare, vSeed;
float dice(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f *= f * (3.0 - 2.0 * f);
  return mix(mix(dice(i), dice(i + vec2(1.0, 0.0)), f.x), mix(dice(i + vec2(0.0, 1.0)), dice(i + 1.0), f.x), f.y);
}
void main() {
  // vSeed grows without end, and the dice need small numbers
  vec2 p = vAt * 1.8 + fract(vSeed * 0.137) * 60.0;
  float body = max(0.0, 1.0 - dot(vAt, vAt)), wisp = 0.65 * noise(p) + 0.35 * noise(p * 2.3);
  gl_FragColor = vec4(uSky * 2.4, 0.5 * vShare * body * smoothstep(0.1, 0.8, body * 0.7 + wisp * 0.6));
}`}));return n.name=`smoke`,dj=[n]}var pj=new a_({color:0xcfdde0,roughness:.06,metalness:.1,transparent:!0,opacity:.2,depthWrite:!1}),mj=null;function hj(){(function(){if(_D||typeof document>`u`)return;_D=!0;let e=document.createElement(`canvas`);e.width=e.height=cD*lD;let t=e.getContext(`2d`);uD.forEach((e,n)=>{t.save(),t.translate(n%lD*cD,Math.floor(n/lD)*cD),function(e,t){let n=(t,n)=>{e.beginPath(),e.arc(128,128,t,0,Math.PI*2),e.fillStyle=n,e.fill()},r=(t,n)=>{e.beginPath();for(let n=0;n<t.length;n+=2)e.lineTo(t[n],t[n+1]);e.closePath(),e.fillStyle=n,e.fill()},i=(t,n,r,i,a)=>{e.fillStyle=a,e.font=`bold ${i}px Arial, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(t,n,r)},a=t=>{e.fillStyle=mD,e.fillRect(6,6,244,244),e.fillStyle=t,e.fillRect(14,14,228,228)},o=(t,n,r)=>{e.beginPath();for(let n=0;n<t.length;n+=2)e.lineTo(t[n],t[n+1]);e.strokeStyle=r,e.lineWidth=n,e.lineCap=e.lineJoin=`round`,e.stroke()},s=(t,n)=>{for(let r of[80,176])e.beginPath(),e.arc(r,t,34,0,Math.PI*2),e.strokeStyle=n,e.lineWidth=9,e.stroke();o([80,t,112,t-46,160,t-46,128,t,80,t],9,n),o([112,t-46,128,t],9,n),o([176,t,154,t-66,172,t-68],9,n),o([104,t-60,122,t-60],10,n)},c=(t,n,r,i)=>{e.beginPath(),e.arc(t+4*r,n-46*r,11*r,0,Math.PI*2),e.fillStyle=i,e.fill(),o([t,n-30*r,t-4*r,n+8*r,t-24*r,n+46*r],13*r,i),o([t-4*r,n+8*r,t+14*r,n+22*r,t+20*r,n+46*r],13*r,i),o([t-22*r,n,t,n-24*r,t+22*r,n-4*r],9*r,i)};switch(t){case`B1`:r([128,2,254,128,128,254,2,128],mD),r([128,14,242,128,128,242,14,128],gD),r([128,20,236,128,128,236,20,128],mD),r([128,52,204,128,128,204,52,128],hD);break;case`B6`:r([4,22,252,22,128,240],fD),r([46,46,210,46,128,192],mD);break;case`B7`:r([76,4,180,4,252,76,252,180,180,252,76,252,4,180,4,76],fD),i(`STOP`,128,130,82,mD);break;case`C1`:n(124,fD),n(92,mD);break;case`C2`:n(124,fD),e.fillStyle=mD,e.fillRect(44,104,168,48);break;case`E1`:n(124,fD),n(96,pD),o([60,60,196,196],28,fD);break;case`G11`:n(124,mD),n(116,pD),s(150,mD);break;case`G5`:a(pD),r([20,120,64,78,108,120,108,186,20,186],mD),c(150,160,1.1,mD),c(208,182,.7,mD);break;case`L2`:a(pD),r([128,36,226,214,30,214],mD),c(130,156,1,gD);for(let e=60;e<200;e+=36)o([e,210,e+14,210],6,gD);break;case`A30`:e.fillStyle=mD,e.fillRect(20,4,216,248),n(98,fD),n(78,mD),i(`30`,128,132,92,gD),i(`ZONE`,128,240,26,gD);break;case`D2`:n(124,mD),n(116,pD),o([150,60,110,190],26,mD),r([74,154,100,224,154,178],mD);break;case`H1`:case`info`:e.fillStyle=pD,e.fillRect(4,60,248,136),e.strokeStyle=mD,e.lineWidth=6,e.strokeRect(14,70,228,116),i(t===`H1`?`Almelo`:`Centrum  →`,128,130,t===`H1`?66:40,mD);break;case`P`:a(pD),i(`P`,128,138,180,mD);break;case`poster`:{let t=e.createLinearGradient(0,0,0,256);t.addColorStop(0,`#0b1a3a`),t.addColorStop(1,`#3b2a55`),e.fillStyle=t,e.fillRect(0,0,256,256);for(let[e,t,n]of[[70,70,45],[180,48,340],[150,112,190]])for(let r=0;r<18;r++){let i=r/18*Math.PI*2;o([e+Math.cos(i)*12,t+Math.sin(i)*12,e+Math.cos(i)*38,t+Math.sin(i)*38],3,`hsl(${n} 90% 68%)`)}i(`OLIEBOLLEN`,128,170,34,`#ffd774`),i(`vers gebakken · 31 december`,128,202,15,mD),i(`Kraam op het plein`,128,226,15,mD);break}case`timetable`:e.fillStyle=mD,e.fillRect(0,0,256,256),e.fillStyle=pD,e.fillRect(0,0,256,42),i(`Vertrektijden`,128,22,26,mD);for(let t=0;t<14;t++){t%2&&(e.fillStyle=`#dfe5ec`,e.fillRect(8,50+t*14,240,14)),i(String(t+7),24,57+t*14,12,pD);for(let e=0;e<(t<12?4:2);e++)i(String((t*7+e*(t<12?15:30))%60).padStart(2,`0`),76+e*46,57+t*14,11,gD)}break;case`townmap`:e.fillStyle=`#dfe8cf`,e.fillRect(0,0,256,256),o([0,214,70,170,96,140,150,132,256,150],9,`#8fc3e6`),o([0,118,90,134,170,176,256,190],3,gD),e.beginPath(),e.ellipse(134,150,74,62,.2,0,Math.PI*2),e.strokeStyle=`#e3a13a`,e.lineWidth=6,e.stroke();for(let e of[[134,150,134,48],[134,150,30,72],[134,150,240,96],[134,150,214,250],[134,150,60,250]])o(e,4,mD);for(let[t,n,r]of[[134,150,51],[40,80,48],[228,102,54],[204,238,61],[66,240,82],[20,150,50]])e.beginPath(),e.arc(t,n,12,0,Math.PI*2),e.fillStyle=`#1c7a3a`,e.fill(),i(String(r),t,n+1,13,mD);e.fillStyle=`#1c7a3a`,e.fillRect(0,0,256,38),i(`Fietsen in Almelo`,128,20,24,mD);break;case`livery`:e.fillStyle=mD,e.fillRect(0,0,256,256),r([0,190,256,130,256,172,0,232],`#e8731a`),r([0,232,256,172,256,196,0,256],`#1d3f72`),i(`TwenteKoerier`,128,84,31,`#1d3f72`),i(`pakket op tijd`,128,122,22,`#e8731a`)}}(t,e),t.restore()});let n=g7(e);n.colorSpace=nn,n.anisotropy=8,iD.art.map=n,iD.art.needsUpdate=!0})();let e=new Map;return t=>{let n=e.get(t);return t===`smoke`?fj():(n===void 0&&(n=function(e){let t={..._O,...lj,...rj},n=Object.hasOwn(t,e)?t[e]:void 0;if(n){let e=new oD;return n(e),e}return e===`van`?lA():Object.hasOwn(cC,e)?cA(e):e===`bike`?vA(`city`):e===`fatbike`?vA(`fat`):e===`cargobike`?vA(`cargo`):e===`bike_down`?vA(`city`).transform(new G().makeTranslation(0,.09,0).multiply(new G().makeRotationZ(1.47))):e===`scooter`?yA():null}(t)?.build(t)??null,t===`terrace_screen`&&n.push(function(e){let t=new xp(.008,.54,1.41).translate(0,1.083,0);t.computeBoundingBox(),t.computeBoundingSphere();let n=new gu(t,pj);return n.name=e,n}(t)),t===`galerij_glass`&&(n=[function(e){let t=EC(12),n=new J;n.setAttribute(`position`,new q(t.flatMap(([e,t])=>[0,t,e,1,t,e]),3)),n.setIndex(t.slice(1).flatMap((e,t)=>[t*2,t*2+1,t*2+3,t*2,t*2+3,t*2+2])),n.computeVertexNormals();let r=new gu(n,pj);return r.name=e,r}(t)]),/^shop_(board|bin|flag)$/.test(t)&&(n=function(e){let[t,n]=e,r=t.geometry.getAttribute(`uv`);for(let e=0;e<r.count;e++)r.setXY(e,.98,.02);return t.geometry=l7([t.geometry,n.geometry]),t.geometry.computeBoundingBox(),t.geometry.computeBoundingSphere(),t.material=mj??=function(){let e=iD.paint.clone();if(e.onBeforeCompile=iD.paint.onBeforeCompile,typeof document>`u`)return e;let t=document.createElement(`canvas`);t.width=t.height=512;let n=t.getContext(`2d`);n.fillStyle=`#fff`,n.fillRect(0,0,512,512),n.textAlign=`center`,n.textBaseline=`middle`;let r=(e,t,r,i,a=`#17181a`)=>{let[o,s,c]=fO[e];n.fillStyle=a,n.font=`bold ${i}px Arial, sans-serif`,n.fillText(t,o+c/2,s+r,c-16)},i=(e,t,r,i)=>{let[a,o,s]=fO[e];n.fillStyle=i,n.fillRect(a+12,o+t,s-24,r)};return i(`front`,16,74,`#8e1518`),r(`front`,`EINDEJAARS`,40,34,`#fff`),r(`front`,`OPRUIMING`,71,34,`#fff`),r(`front`,`30%`,172,118,`#8e1518`),r(`front`,`korting op de`,254,27),r(`front`,`wintercollectie`,286,27),i(`front`,318,3,`#17181a`),r(`front`,`Vandaag open`,344,25),r(`front`,`tot 17.00 uur`,374,25),r(`back`,`KOM`,62,84),r(`back`,`BINNEN`,136,58),i(`back`,178,4,`#17181a`),r(`back`,`het is hier warm`,214,27),r(`back`,`en droog`,246,27),r(`back`,`Laatste dag`,306,32,`#8e1518`),r(`back`,`van het jaar!`,342,32,`#8e1518`),r(`flag`,`OPEN`,56,88),r(`card`,`2 voor`,26,20),r(`card`,`€ 5`,66,44,`#8e1518`),e.map=g7(t),e.map.colorSpace=nn,e.map.anisotropy=8,e}(),[t]}(n)),t===`fleece`&&(n[0].castShadow=!1),e.set(t,n)),n)}}export{d9 as $,c2 as $n,q as $t,ow as A,G as An,c3 as At,sC as B,l1 as Bn,s as Bt,Sw as C,_ as Cn,p1 as Cr,s7 as Ct,_w as D,iv as Dn,x3 as Dt,yw as E,b1 as En,Y as Et,aw as F,a_ as Fn,Cs as Ft,tC as G,dg as Gn,wp as Gt,TS as H,S0 as Hn,di as Ht,dw as I,c as In,J as It,iS as J,np as Jn,w0 as Jt,nC as K,x0 as Kn,nd as Kt,TC as L,l as Ln,gp as Lt,mw as M,Tl as Mn,td as Mt,cw as N,u_ as Nn,is as Nt,uw as O,el as On,d3 as Ot,fw as P,o_ as Pn,xp as Pt,S9 as Q,P as Qn,C1 as Qt,cC as R,f as Rn,hm as Rt,Cw as S,m as Sn,Ci as Sr,m7 as St,vw as T,rn as Tn,Ti as Tr,d6 as Tt,iC as U,th as Un,Tp as Ut,wS as V,io as Vn,K as Vt,rC as W,_0 as Wn,wv as Wt,oS as X,ai as Xn,fa as Xt,aS as Y,wy as Yn,hn as Yt,m9 as Z,d1 as Zn,og as Zt,Q as _,lg as _n,gg as _r,_7 as _t,cA as a,cg as an,r_ as ar,w9 as at,gT as b,tp as bn,H as br,l7 as bt,sA as c,av as cn,ad as cr,o9 as ct,lA as d,vc as dn,mg as dr,E7 as dt,T as en,I as er,C9 as et,_O as f,xc as fn,y0 as fr,s9 as ft,iD as g,yl as gn,r0 as gr,S7 as gt,oD as h,_t as hn,Si as hr,x7 as ht,Ck as i,E as in,go as ir,f9 as it,hw as j,gu as jn,m1 as jt,sw as k,ii as kn,i7 as kt,ck as l,ov as ln,ed as lr,T7 as lt,aO as m,gt as mn,tl as mr,y7 as mt,fA as n,vd as nn,fg as nr,x9 as nt,mA as o,mv as on,nh as or,c9 as ot,oO as p,C_ as pn,hl as pr,b7 as pt,rS as q,sp as qn,vp as qt,pk as r,ao as rn,nn as rr,p9 as rt,hA as s,od as sn,pg as sr,u9 as st,hj as t,mo as tn,o as tr,b9 as tt,yA as u,md as un,cc as ur,e9 as ut,sD as v,Cf as vn,vg as vr,g7 as vt,bw as w,h as wn,na as wr,c7 as wt,iT as x,ep as xn,U as xr,p7 as xt,nD as y,hf as yn,y as yr,v7 as yt,uC as z,u as zn,Cp as zt};