(()=>{var Hh=0,jl=1,Gh=2;var Er=1,oo=2,zs=3,Ln=0,Ne=1,Ue=2,Ke=0,Nn=1,je=2,Ql=3,tc=4,lo=5;var Ci=100,Vh=101,Wh=102,Xh=103,qh=104,es=200,Yh=201,Zh=202,Kh=203,ec=204,ic=205,Tr=206,Jh=207,wr=208,$h=209,jh=210,Qh=211,tu=212,eu=213,iu=214,Ia=0,Da=1,La=2,Ts=3,Na=4,Ua=5,Fa=6,Oa=7,nc=0,nu=1,su=2,Zi=0,Ar=1,Rr=2,Cr=3,is=4,Pr=5,Ir=6,Dr=7;var sc=300,ns=301,ks=302,co=303,ho=304,Ai=1e3,Xi=1001,Ba=1002,Le=1003,ru=1004;var Lr=1005;var ui=1006,uo=1007;var pn=1008;var oi=1009,rc=1010,ac=1011,Hs=1012,fo=1013,Bi=1014,zi=1015,ke=1016,po=1017,mo=1018,mn=1020,oc=35902,lc=35899,cc=1021,hc=1022,Ei=1023,un=1026,ki=1027,uc=1028,go=1029,Un=1030,xo=1031;var vo=1033,Nr=33776,Ur=33777,Fr=33778,Or=33779,yo=35840,_o=35841,Mo=35842,So=35843,bo=36196,Eo=37492,To=37496,wo=37488,Ao=37489,Br=37490,Ro=37491,Co=37808,Po=37809,Io=37810,Do=37811,Lo=37812,No=37813,Uo=37814,Fo=37815,Oo=37816,Bo=37817,zo=37818,ko=37819,Ho=37820,Go=37821,Vo=36492,Wo=36494,Xo=36495,qo=36283,Yo=36284,zr=36285,Zo=36286;var rr=2300,za=2301,Ca=2302,Hl=2303,Gl=2400,Vl=2401,Wl=2402;var au=3200;var kr=0,ou=1,gn="",Re="srgb",ar="srgb-linear",or="linear",ue="srgb";var Pa=7680;var lu=519,cu=512,hu=513,uu=514,dc=515,du=516,fu=517,fc=518,pc=519,mc=35044;var gc="300 es",wi=2e3,ws=2001;function pd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function md(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function lr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function pu(){let s=lr("canvas");return s.style.display="block",s}var ah={},As=null;function cr(...s){let t="THREE."+s.shift();As?As("log",t,...s):console.log(t,...s)}function mu(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Bt(...s){s=mu(s);let t="THREE."+s.shift();if(As)As("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Ht(...s){s=mu(s);let t="THREE."+s.shift();if(As)As("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function qn(...s){let t=s.join(" ");t in ah||(ah[t]=!0,Bt(...s))}function gu(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var xu={[Ia]:Ia,[La]:Fa,[Na]:Na,[Ts]:Ua,[Da]:Da,[Fa]:La,[Oa]:Oa,[Ua]:Ts},qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},ri=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],oh=1234567,nr=Math.PI/180,Yn=180/Math.PI;function Fn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ri[s&255]+ri[s>>8&255]+ri[s>>16&255]+ri[s>>24&255]+"-"+ri[t&255]+ri[t>>8&255]+"-"+ri[t>>16&15|64]+ri[t>>24&255]+"-"+ri[e&63|128]+ri[e>>8&255]+"-"+ri[e>>16&255]+ri[e>>24&255]+ri[i&255]+ri[i>>8&255]+ri[i>>16&255]+ri[i>>24&255]).toLowerCase()}function te(s,t,e){return Math.max(t,Math.min(e,s))}function xc(s,t){return(s%t+t)%t}function gd(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function xd(s,t,e){return s!==t?(e-s)/(t-s):0}function sr(s,t,e){return(1-e)*s+e*t}function vd(s,t,e,i){return sr(s,t,1-Math.exp(-e*i))}function yd(s,t=1){return t-Math.abs(xc(s,t*2)-t)}function _d(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Md(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Sd(s,t){return s+Math.floor(Math.random()*(t-s+1))}function bd(s,t){return s+Math.random()*(t-s)}function Ed(s){return s*(.5-Math.random())}function Td(s){s!==void 0&&(oh=s);let t=oh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function wd(s){return s*nr}function Ad(s){return s*Yn}function Rd(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Cd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function vc(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Pd(s,t,e,i,n){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),f=r((i-t)/2),p=a((i-t)/2);switch(n){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*f,o*h,o*c);break;default:Bt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Ko(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yc(s,t){if(t.constructor===Float32Array)return s;let e=Ko(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function _c(s,t){if(t.constructor===Float32Array)return s;let e=Ko(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Hi={DEG2RAD:nr,RAD2DEG:Yn,generateUUID:Fn,clamp:te,euclideanModulo:xc,mapLinear:gd,inverseLerp:xd,lerp:sr,damp:vd,pingpong:yd,smoothstep:_d,smootherstep:Md,randInt:Sd,randFloat:bd,randFloatSpread:Ed,seededRandom:Td,degToRad:wd,radToDeg:Ad,isPowerOfTwo:Rd,ceilPowerOfTwo:Cd,floorPowerOfTwo:vc,setQuaternionFromProperEuler:Pd,normalize:_c,denormalize:yc},Tc=class Tc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Tc.prototype.isVector2=!0;var Tt=Tc,Mi=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),E=Math.sin(y);g=Math.sin(g*y)/E,o=Math.sin(o*y)/E,l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+x*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+x*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),d=l(i/2),f=l(n/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},wc=class wc{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return yl.copy(this).projectOnVector(t),this.sub(yl)}reflect(t){return this.sub(yl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};wc.prototype.isVector3=!0;var I=wc,yl=new I,lh=new Mi,Ac=class Ac{constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],x=n[0],m=n[3],g=n[6],y=n[1],E=n[4],_=n[7],T=n[2],w=n[5],v=n[8];return r[0]=a*x+o*y+l*T,r[3]=a*m+o*E+l*w,r[6]=a*g+o*_+l*v,r[1]=c*x+h*y+u*T,r[4]=c*m+h*E+u*w,r[7]=c*g+h*_+u*v,r[2]=d*x+f*y+p*T,r[5]=d*m+f*E+p*w,r[8]=d*g+f*_+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=e*u+i*d+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(n*c-h*i)*x,t[2]=(o*i-n*a)*x,t[3]=d*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_l.makeScale(t,e)),this}rotate(t){return qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_l.makeRotation(-t)),this}translate(t,e){return qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_l.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ac.prototype.isMatrix3=!0;var Gt=Ac,_l=new Gt,ch=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hh=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Id(){let s={enabled:!0,workingColorSpace:ar,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ue&&(n.r=hn(n.r),n.g=hn(n.g),n.b=hn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ue&&(n.r=Es(n.r),n.g=Es(n.g),n.b=Es(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===gn?or:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[ar]:{primaries:t,whitePoint:i,transfer:or,toXYZ:ch,fromXYZ:hh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:i,transfer:ue,toXYZ:ch,fromXYZ:hh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),s}var Qt=Id();function hn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Es(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var os,ka=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{os===void 0&&(os=lr("canvas")),os.width=t.width,os.height=t.height;let n=os.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=os}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=lr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=hn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(hn(e[i]/255)*255):e[i]=hn(e[i]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Dd=0,Rs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=Fn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Ml(n[a].image)):r.push(Ml(n[a]))}else r=Ml(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ml(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ka.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var Ld=0,Sl=new I,di=class s extends qi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Xi,n=Xi,r=ui,a=pn,o=Ei,l=oi,c=s.DEFAULT_ANISOTROPY,h=gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=Fn(),this.name="",this.source=new Rs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sl).x}get height(){return this.source.getSize(Sl).y}get depth(){return this.source.getSize(Sl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ai:t.x=t.x-Math.floor(t.x);break;case Xi:t.x=t.x<0?0:1;break;case Ba:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ai:t.y=t.y-Math.floor(t.y);break;case Xi:t.y=t.y<0?0:1;break;case Ba:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};di.DEFAULT_IMAGE=null;di.DEFAULT_MAPPING=sc;di.DEFAULT_ANISOTROPY=1;var Rc=class Rc{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,_=(f+1)/2,T=(g+1)/2,w=(h+d)/4,v=(u+x)/4,b=(p+m)/4;return E>_&&E>T?E<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(E),n=w/i,r=v/i):_>T?_<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(_),i=w/n,r=b/n):T<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(T),i=v/r,n=b/r),this.set(i,n,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Rc.prototype.isVector4=!0;var Ce=Rc,Ha=class extends qi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new di({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ui,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Rs(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ie=class extends Ha{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},hr=class extends di{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Le,this.minFilter=Le,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ga=class extends di{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Le,this.minFilter=Le,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ao=class ao{constructor(t,e,i,n,r,a,o,l,c,h,u,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,u,d,f,p,x,m)}set(t,e,i,n,r,a,o,l,c,h,u,d,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ao().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/ls.setFromMatrixColumn(t,0).length(),r=1/ls.setFromMatrixColumn(t,1).length(),a=1/ls.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d+x*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nd,t,Ud)}lookAt(t,e,i){let n=this.elements;return yi.subVectors(t,e),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),yn.crossVectors(i,yi),yn.lengthSq()===0&&(Math.abs(i.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),yn.crossVectors(i,yi)),yn.normalize(),ia.crossVectors(yi,yn),n[0]=yn.x,n[4]=ia.x,n[8]=yi.x,n[1]=yn.y,n[5]=ia.y,n[9]=yi.y,n[2]=yn.z,n[6]=ia.z,n[10]=yi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],x=i[6],m=i[10],g=i[14],y=i[3],E=i[7],_=i[11],T=i[15],w=n[0],v=n[4],b=n[8],P=n[12],R=n[1],D=n[5],L=n[9],F=n[13],C=n[2],B=n[6],V=n[10],H=n[14],it=n[3],W=n[7],$=n[11],J=n[15];return r[0]=a*w+o*R+l*C+c*it,r[4]=a*v+o*D+l*B+c*W,r[8]=a*b+o*L+l*V+c*$,r[12]=a*P+o*F+l*H+c*J,r[1]=h*w+u*R+d*C+f*it,r[5]=h*v+u*D+d*B+f*W,r[9]=h*b+u*L+d*V+f*$,r[13]=h*P+u*F+d*H+f*J,r[2]=p*w+x*R+m*C+g*it,r[6]=p*v+x*D+m*B+g*W,r[10]=p*b+x*L+m*V+g*$,r[14]=p*P+x*F+m*H+g*J,r[3]=y*w+E*R+_*C+T*it,r[7]=y*v+E*D+_*B+T*W,r[11]=y*b+E*L+_*V+T*$,r[15]=y*P+E*F+_*H+T*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],y=l*f-c*d,E=o*f-c*u,_=o*d-l*u,T=a*f-c*h,w=a*d-l*h,v=a*u-o*h;return e*(x*y-m*E+g*_)-i*(p*y-m*T+g*w)+n*(p*E-x*T+g*v)-r*(p*_-x*w+m*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],y=e*o-i*a,E=e*l-n*a,_=e*c-r*a,T=i*l-n*o,w=i*c-r*o,v=n*c-r*l,b=h*x-u*p,P=h*m-d*p,R=h*g-f*p,D=u*m-d*x,L=u*g-f*x,F=d*g-f*m,C=y*F-E*L+_*D+T*R-w*P+v*b;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/C;return t[0]=(o*F-l*L+c*D)*B,t[1]=(n*L-i*F-r*D)*B,t[2]=(x*v-m*w+g*T)*B,t[3]=(d*w-u*v-f*T)*B,t[4]=(l*R-a*F-c*P)*B,t[5]=(e*F-n*R+r*P)*B,t[6]=(m*_-p*v-g*E)*B,t[7]=(h*v-d*_+f*E)*B,t[8]=(a*L-o*R+c*b)*B,t[9]=(i*R-e*L-r*b)*B,t[10]=(p*w-x*_+g*y)*B,t[11]=(u*_-h*w-f*y)*B,t[12]=(o*P-a*D-l*b)*B,t[13]=(e*D-i*P+n*b)*B,t[14]=(x*E-p*T-m*y)*B,t[15]=(h*T-u*E+d*y)*B,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,x=a*h,m=a*u,g=o*u,y=l*c,E=l*h,_=l*u,T=i.x,w=i.y,v=i.z;return n[0]=(1-(x+g))*T,n[1]=(f+_)*T,n[2]=(p-E)*T,n[3]=0,n[4]=(f-_)*w,n[5]=(1-(d+g))*w,n[6]=(m+y)*w,n[7]=0,n[8]=(p+E)*v,n[9]=(m-y)*v,n[10]=(1-(d+x))*v,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=ls.set(n[0],n[1],n[2]).length(),o=ls.set(n[4],n[5],n[6]).length(),l=ls.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Ii.copy(this);let c=1/a,h=1/o,u=1/l;return Ii.elements[0]*=c,Ii.elements[1]*=c,Ii.elements[2]*=c,Ii.elements[4]*=h,Ii.elements[5]*=h,Ii.elements[6]*=h,Ii.elements[8]*=u,Ii.elements[9]*=u,Ii.elements[10]*=u,e.setFromRotationMatrix(Ii),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=wi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===wi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ws)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=wi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===wi)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===ws)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};ao.prototype.isMatrix4=!0;var ne=ao,ls=new I,Ii=new ne,Nd=new I(0,0,0),Ud=new I(1,1,1),yn=new I,ia=new I,yi=new I,uh=new ne,dh=new Mi,Ui=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return uh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dh.setFromEuler(this),this.setFromQuaternion(dh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ui.DEFAULT_ORDER="XYZ";var Cs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Fd=0,fh=new I,cs=new Mi,sn=new ne,na=new I,Ks=new I,Od=new I,Bd=new Mi,ph=new I(1,0,0),mh=new I(0,1,0),gh=new I(0,0,1),xh={type:"added"},zd={type:"removed"},hs={type:"childadded",child:null},bl={type:"childremoved",child:null},me=class s extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new I,e=new Ui,i=new Mi,n=new I(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ne},normalMatrix:{value:new Gt}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.multiply(cs),this}rotateOnWorldAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.premultiply(cs),this}rotateX(t){return this.rotateOnAxis(ph,t)}rotateY(t){return this.rotateOnAxis(mh,t)}rotateZ(t){return this.rotateOnAxis(gh,t)}translateOnAxis(t,e){return fh.copy(t).applyQuaternion(this.quaternion),this.position.add(fh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ph,t)}translateY(t){return this.translateOnAxis(mh,t)}translateZ(t){return this.translateOnAxis(gh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(sn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?na.copy(t):na.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sn.lookAt(Ks,na,this.up):sn.lookAt(na,Ks,this.up),this.quaternion.setFromRotationMatrix(sn),n&&(sn.extractRotation(n.matrixWorld),cs.setFromRotationMatrix(sn),this.quaternion.premultiply(cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xh),hs.child=t,this.dispatchEvent(hs),hs.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zd),bl.child=t,this.dispatchEvent(bl),bl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),sn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),sn.multiply(t.parent.matrixWorld)),t.applyMatrix4(sn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xh),hs.child=t,this.dispatchEvent(hs),hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,t,Od),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,Bd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};me.DEFAULT_UP=new I(0,1,0);me.DEFAULT_MATRIX_AUTO_UPDATE=!0;me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wt=class extends me{constructor(){super(),this.isGroup=!0,this.type="Group"}},kd={type:"move"},Ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kd)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Wt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_n={h:0,s:0,l:0},sa={h:0,s:0,l:0};function El(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Lt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Qt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Qt.workingColorSpace){if(t=xc(t,1),e=te(e,0,1),i=te(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=El(a,r,t+1/3),this.g=El(a,r,t),this.b=El(a,r,t-1/3)}return Qt.colorSpaceToWorking(this,n),this}setStyle(t,e=Re){function i(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Re){let i=vu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hn(t.r),this.g=hn(t.g),this.b=hn(t.b),this}copyLinearToSRGB(t){return this.r=Es(t.r),this.g=Es(t.g),this.b=Es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Re){return Qt.workingToColorSpace(ai.copy(this),t),Math.round(te(ai.r*255,0,255))*65536+Math.round(te(ai.g*255,0,255))*256+Math.round(te(ai.b*255,0,255))}getHexString(t=Re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.workingToColorSpace(ai.copy(this),e);let i=ai.r,n=ai.g,r=ai.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.workingToColorSpace(ai.copy(this),e),t.r=ai.r,t.g=ai.g,t.b=ai.b,t}getStyle(t=Re){Qt.workingToColorSpace(ai.copy(this),t);let e=ai.r,i=ai.g,n=ai.b;return t!==Re?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(_n),this.setHSL(_n.h+t,_n.s+e,_n.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(_n),t.getHSL(sa);let i=sr(_n.h,sa.h,e),n=sr(_n.s,sa.s,e),r=sr(_n.l,sa.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ai=new Lt;Lt.NAMES=vu;var ur=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Lt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Zn=class extends me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Di=new I,rn=new I,Tl=new I,an=new I,us=new I,ds=new I,vh=new I,wl=new I,Al=new I,Rl=new I,Cl=new Ce,Pl=new Ce,Il=new Ce,cn=class s{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Di.subVectors(t,e),n.cross(Di);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Di.subVectors(n,e),rn.subVectors(i,e),Tl.subVectors(t,e);let a=Di.dot(Di),o=Di.dot(rn),l=Di.dot(Tl),c=rn.dot(rn),h=rn.dot(Tl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,an)===null?!1:an.x>=0&&an.y>=0&&an.x+an.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,an)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,an.x),l.addScaledVector(a,an.y),l.addScaledVector(o,an.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return Cl.setScalar(0),Pl.setScalar(0),Il.setScalar(0),Cl.fromBufferAttribute(t,e),Pl.fromBufferAttribute(t,i),Il.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Cl,r.x),a.addScaledVector(Pl,r.y),a.addScaledVector(Il,r.z),a}static isFrontFacing(t,e,i,n){return Di.subVectors(i,e),rn.subVectors(t,e),Di.cross(rn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Di.subVectors(this.c,this.b),rn.subVectors(this.a,this.b),Di.cross(rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;us.subVectors(n,i),ds.subVectors(r,i),wl.subVectors(t,i);let l=us.dot(wl),c=ds.dot(wl);if(l<=0&&c<=0)return e.copy(i);Al.subVectors(t,n);let h=us.dot(Al),u=ds.dot(Al);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(us,a);Rl.subVectors(t,r);let f=us.dot(Rl),p=ds.dot(Rl);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(ds,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return vh.subVectors(r,n),o=(u-h)/(u-h+(f-p)),e.copy(n).addScaledVector(vh,o);let g=1/(m+x+d);return a=x*g,o=d*g,e.copy(i).addScaledVector(us,a).addScaledVector(ds,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},En=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Li):Li.fromBufferAttribute(r,a),Li.applyMatrix4(t.matrixWorld),this.expandByPoint(Li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ra.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ra.copy(i.boundingBox)),ra.applyMatrix4(t.matrixWorld),this.union(ra)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Li),Li.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Js),aa.subVectors(this.max,Js),fs.subVectors(t.a,Js),ps.subVectors(t.b,Js),ms.subVectors(t.c,Js),Mn.subVectors(ps,fs),Sn.subVectors(ms,ps),Gn.subVectors(fs,ms);let e=[0,-Mn.z,Mn.y,0,-Sn.z,Sn.y,0,-Gn.z,Gn.y,Mn.z,0,-Mn.x,Sn.z,0,-Sn.x,Gn.z,0,-Gn.x,-Mn.y,Mn.x,0,-Sn.y,Sn.x,0,-Gn.y,Gn.x,0];return!Dl(e,fs,ps,ms,aa)||(e=[1,0,0,0,1,0,0,0,1],!Dl(e,fs,ps,ms,aa))?!1:(oa.crossVectors(Mn,Sn),e=[oa.x,oa.y,oa.z],Dl(e,fs,ps,ms,aa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(on[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),on[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),on[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),on[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),on[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),on[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),on[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),on[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(on),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},on=[new I,new I,new I,new I,new I,new I,new I,new I],Li=new I,ra=new En,fs=new I,ps=new I,ms=new I,Mn=new I,Sn=new I,Gn=new I,Js=new I,aa=new I,oa=new I,Vn=new I;function Dl(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Vn.fromArray(s,r);let o=n.x*Math.abs(Vn.x)+n.y*Math.abs(Vn.y)+n.z*Math.abs(Vn.z),l=t.dot(Vn),c=e.dot(Vn),h=i.dot(Vn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Oe=new I,la=new Tt,Hd=0,De=class extends qi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=mc,this.updateRanges=[],this.gpuType=zi,this.version=0,this._normalizationScale=t!==void 0?Ko(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)la.fromBufferAttribute(this,e),la.applyMatrix3(t),this.setXY(e,la.x,la.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):yc(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_c(t,this.array)}};var dr=class extends De{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var fr=class extends De{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var se=class extends De{constructor(t,e,i){super(new Float32Array(t),e,i)}},Gd=new En,$s=new I,Ll=new I,Tn=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Gd.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$s.subVectors(t,this.center);let e=$s.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector($s,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ll.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($s.copy(t.center).add(Ll)),this.expandByPoint($s.copy(t.center).sub(Ll))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Vd=0,Ti=new ne,Nl=new me,gs=new I,_i=new En,js=new En,Ye=new I,be=class s extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Fn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pd(t)?fr:dr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Gt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ti.makeRotationFromQuaternion(t),this.applyMatrix4(Ti),this}rotateX(t){return Ti.makeRotationX(t),this.applyMatrix4(Ti),this}rotateY(t){return Ti.makeRotationY(t),this.applyMatrix4(Ti),this}rotateZ(t){return Ti.makeRotationZ(t),this.applyMatrix4(Ti),this}translate(t,e,i){return Ti.makeTranslation(t,e,i),this.applyMatrix4(Ti),this}scale(t,e,i){return Ti.makeScale(t,e,i),this.applyMatrix4(Ti),this}lookAt(t){return Nl.lookAt(t),Nl.updateMatrix(),this.applyMatrix4(Nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new se(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];_i.setFromBufferAttribute(r),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,_i.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let i=this.boundingSphere.center;if(_i.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];js.setFromBufferAttribute(o),this.morphTargetsRelative?(Ye.addVectors(_i.min,js.min),_i.expandByPoint(Ye),Ye.addVectors(_i.max,js.max),_i.expandByPoint(Ye)):(_i.expandByPoint(js.min),_i.expandByPoint(js.max))}_i.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Ye.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Ye));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ye.fromBufferAttribute(o,c),l&&(gs.fromBufferAttribute(t,c),Ye.add(gs)),n=Math.max(n,i.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new De(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new I,l[P]=new I;let h=new I,u=new I,d=new I,f=new Tt,p=new Tt,x=new Tt,m=new I,g=new I;function y(P,R,D){c[P]=c[R]=c[D]=1,h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,D),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,D),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let L=1/(p.x*x.y-x.x*p.y);isFinite(L)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(L),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(L),o[P].add(m),o[R].add(m),o[D].add(m),l[P].add(g),l[R].add(g),l[D].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let P=0,R=E.length;P<R;++P){let D=E[P],L=D.start,F=D.count;for(let C=L,B=L+F;C<B;C+=3)y(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let _=new I,T=new I,w=new I,v=new I;function b(P){w.fromBufferAttribute(n,P),v.copy(w);let R=o[P];_.copy(R),_.sub(w.multiplyScalar(w.dot(R))).normalize(),T.crossVectors(v,R);let L=T.dot(l[P])<0?-1:1;a.setXYZW(P,_.x,_.y,_.z,L)}for(let P=0,R=i.count;P<R;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new De(d,h,u)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},pr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=mc,this.updateRanges=[],this.version=0,this.uuid=Fn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=yh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=yh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function yh(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Fn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var hi=new I,Is=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?Ko(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)hi.fromBufferAttribute(this,e),hi.applyMatrix4(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)hi.fromBufferAttribute(this,e),hi.applyNormalMatrix(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)hi.fromBufferAttribute(this,e),hi.transformDirection(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){cr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new De(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){cr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):yc(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_c(t,this.data.array)}},Ul=new I,Wd=new I,Xd=new Gt,Ni=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Ul.subVectors(i,e).cross(Wd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Ul),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Xd.getNormalMatrix(t),n=this.coplanarPoint(Ul).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},qd=0,Ri=class extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Fn(),this.name="",this.type="Material",this.blending=Nn,this.side=Ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ec,this.blendDst=ic,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pa,this.stencilZFail=Pa,this.stencilZPass=Pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ni().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Tt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},wn=class extends Ri{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},xs,Qs=new I,vs=new I,ys=new I,_s=new Tt,tr=new Tt,yu=new ne,ca=new I,er=new I,ha=new I,_h=new Tt,Fl=new Tt,Mh=new Tt,Kn=class extends me{constructor(t=new wn){if(super(),this.isSprite=!0,this.type="Sprite",xs===void 0){xs=new be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new pr(e,5);xs.setIndex([0,1,2,0,2,3]),xs.setAttribute("position",new Is(i,3,0,!1)),xs.setAttribute("uv",new Is(i,2,3,!1))}this.geometry=xs,this.material=t,this.center=new Tt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ht('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),vs.setFromMatrixScale(this.matrixWorld),yu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ys.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&vs.multiplyScalar(-ys.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let a=this.center;ua(ca.set(-.5,-.5,0),ys,a,vs,n,r),ua(er.set(.5,-.5,0),ys,a,vs,n,r),ua(ha.set(.5,.5,0),ys,a,vs,n,r),_h.set(0,0),Fl.set(1,0),Mh.set(1,1);let o=t.ray.intersectTriangle(ca,er,ha,!1,Qs);if(o===null&&(ua(er.set(-.5,.5,0),ys,a,vs,n,r),Fl.set(0,1),o=t.ray.intersectTriangle(ca,ha,er,!1,Qs),o===null))return;let l=t.ray.origin.distanceTo(Qs);l<t.near||l>t.far||e.push({distance:l,point:Qs.clone(),uv:cn.getInterpolation(Qs,ca,er,ha,_h,Fl,Mh,new Tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function ua(s,t,e,i,n,r){_s.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(tr.x=r*_s.x-n*_s.y,tr.y=n*_s.x+r*_s.y):tr.copy(_s),s.copy(t),s.x+=tr.x,s.y+=tr.y,s.applyMatrix4(yu)}var ln=new I,Ol=new I,da=new I,fa=new I,Jn=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ln.copy(this.origin).addScaledVector(this.direction,e),ln.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Ol.copy(t).add(e).multiplyScalar(.5),da.copy(e).sub(t).normalize(),fa.copy(this.origin).sub(Ol);let r=t.distanceTo(e)*.5,a=-this.direction.dot(da),o=fa.dot(this.direction),l=-fa.dot(da),c=fa.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Ol).addScaledVector(da,d),f}intersectSphere(t,e){if(t.radius<0)return null;ln.subVectors(t.center,this.origin);let i=ln.dot(this.direction),n=ln.dot(ln)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,ln)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=i.x-a.x,y=i.y-a.y,E=i.z-a.z,_=Math.abs(l),T=Math.abs(c),w=Math.abs(h),v,b,P,R,D,L,F,C,B,V,H,it;if(_>=T&&_>=w?(P=l,L=u,B=p,it=g,l>=0?(v=c,b=h,R=d,D=f,F=x,C=m,V=y,H=E):(v=h,b=c,R=f,D=d,F=m,C=x,V=E,H=y)):T>=w?(P=c,L=d,B=x,it=y,c>=0?(v=h,b=l,R=f,D=u,F=m,C=p,V=E,H=g):(v=l,b=h,R=u,D=f,F=p,C=m,V=g,H=E)):(P=h,L=f,B=m,it=E,h>=0?(v=l,b=c,R=u,D=d,F=p,C=x,V=g,H=y):(v=c,b=l,R=d,D=u,F=x,C=p,V=y,H=g)),P===0)return null;let W=v/P,$=b/P,J=1/P,at=R-W*L,wt=D-$*L,q=F-W*B,lt=C-$*B,yt=V-W*it,bt=H-$*it,ut=yt*lt-bt*q,Nt=at*bt-wt*yt,he=q*wt-lt*at;if(n){if(ut<0||Nt<0||he<0)return null}else if((ut<0||Nt<0||he<0)&&(ut>0||Nt>0||he>0))return null;let Ut=ut+Nt+he;if(Ut===0)return null;let Q=J*(ut*L+Nt*B+he*it);return(Ut>0?Q<0:Q>0)?null:this.at(Q/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},re=class extends Ri{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Sh=new ne,Wn=new Jn,pa=new Tn,bh=new I,ma=new I,ga=new I,xa=new I,Bl=new I,va=new I,Eh=new I,ya=new I,st=class extends me{constructor(t=new be,e=new re){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){va.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Bl.fromBufferAttribute(u,t),a?va.addScaledVector(Bl,h):va.addScaledVector(Bl.sub(e),h))}e.add(va)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pa.copy(i.boundingSphere),pa.applyMatrix4(r),Wn.copy(t.ray).recast(t.near),!(pa.containsPoint(Wn.origin)===!1&&(Wn.intersectSphere(pa,bh)===null||Wn.origin.distanceToSquared(bh)>(t.far-t.near)**2))&&(Sh.copy(r).invert(),Wn.copy(t.ray).applyMatrix4(Sh),!(i.boundingBox!==null&&Wn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Wn)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],y=Math.max(m.start,f.start),E=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,T=E;_<T;_+=3){let w=o.getX(_),v=o.getX(_+1),b=o.getX(_+2);n=_a(this,g,t,i,c,h,u,w,v,b),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let y=o.getX(m),E=o.getX(m+1),_=o.getX(m+2);n=_a(this,a,t,i,c,h,u,y,E,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],y=Math.max(m.start,f.start),E=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,T=E;_<T;_+=3){let w=_,v=_+1,b=_+2;n=_a(this,g,t,i,c,h,u,w,v,b),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let y=m,E=m+1,_=m+2;n=_a(this,a,t,i,c,h,u,y,E,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function Yd(s,t,e,i,n,r,a,o){let l;if(t.side===Ne?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===Ln,o),l===null)return null;ya.copy(o),ya.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ya);return c<e.near||c>e.far?null:{distance:c,point:ya.clone(),object:s}}function _a(s,t,e,i,n,r,a,o,l,c){s.getVertexPosition(o,ma),s.getVertexPosition(l,ga),s.getVertexPosition(c,xa);let h=Yd(s,t,e,i,ma,ga,xa,Eh);if(h){let u=new I;cn.getBarycoord(Eh,ma,ga,xa,u),n&&(h.uv=cn.getInterpolatedAttribute(n,o,l,c,u,new Tt)),r&&(h.uv1=cn.getInterpolatedAttribute(r,o,l,c,u,new Tt)),a&&(h.normal=cn.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};cn.getNormal(ma,ga,xa,d.normal),h.face=d,h.barycoord=u}return h}var An=class extends di{constructor(t=null,e=1,i=1,n,r,a,o,l,c=Le,h=Le,u,d){super(null,a,o,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xn=new Tn,Zd=new Tt(.5,.5),Ma=new I,Rn=class{constructor(t=new Ni,e=new Ni,i=new Ni,n=new Ni,r=new Ni,a=new Ni){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=wi,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],E=r[13],_=r[14],T=r[15];if(n[0].setComponents(c-a,f-h,g-p,T-y).normalize(),n[1].setComponents(c+a,f+h,g+p,T+y).normalize(),n[2].setComponents(c+o,f+u,g+x,T+E).normalize(),n[3].setComponents(c-o,f-u,g-x,T-E).normalize(),i)n[4].setComponents(l,d,m,_).normalize(),n[5].setComponents(c-l,f-d,g-m,T-_).normalize();else if(n[4].setComponents(c-l,f-d,g-m,T-_).normalize(),e===wi)n[5].setComponents(c+l,f+d,g+m,T+_).normalize();else if(e===ws)n[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xn)}intersectsSprite(t){Xn.center.set(0,0,0);let e=Zd.distanceTo(t.center);return Xn.radius=.7071067811865476+e,Xn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Ma.x=n.normal.x>0?t.max.x:t.min.x,Ma.y=n.normal.y>0?t.max.y:t.min.y,Ma.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Ma)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Th=new ne,Va=class s{constructor(){this.coordinateSystem=wi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];Th.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Rn),i[n].setFromProjectionMatrix(Th,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Rn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Ds=class extends Ri{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Wa=new I,Xa=new I,wh=new ne,ir=new Jn,Sa=new Tn,zl=new I,Ah=new I,qa=class extends me{constructor(t=new be,e=new Ds){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)Wa.fromBufferAttribute(e,n-1),Xa.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Wa.distanceTo(Xa);t.setAttribute("lineDistance",new se(i,1))}else Bt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Sa.copy(i.boundingSphere),Sa.applyMatrix4(n),Sa.radius+=r,t.ray.intersectsSphere(Sa)===!1)return;wh.copy(n).invert(),ir.copy(t.ray).applyMatrix4(wh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=c){let g=h.getX(x),y=h.getX(x+1),E=ba(this,t,ir,l,g,y,x);E&&e.push(E)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(f),g=ba(this,t,ir,l,x,m,p-1);g&&e.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=c){let g=ba(this,t,ir,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=ba(this,t,ir,l,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ba(s,t,e,i,n,r,a){let o=s.geometry.attributes.position;if(Wa.fromBufferAttribute(o,n),Xa.fromBufferAttribute(o,r),e.distanceSqToSegment(Wa,Xa,zl,Ah)>i)return;zl.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(zl);if(!(c<t.near||c>t.far))return{distance:c,point:Ah.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Rh=new I,Ch=new I,mr=class extends qa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)Rh.fromBufferAttribute(e,n),Ch.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Rh.distanceTo(Ch);t.setAttribute("lineDistance",new se(i,1))}else Bt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ls=class extends Ri{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ph=new ne,Xl=new Jn,Ea=new Tn,Ta=new I,$n=class extends me{constructor(t=new be,e=new Ls){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ea.copy(i.boundingSphere),Ea.applyMatrix4(n),Ea.radius+=r,t.ray.intersectsSphere(Ea)===!1)return;Ph.copy(n).invert(),Xl.copy(t.ray).applyMatrix4(Ph);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,x=f;p<x;p++){let m=c.getX(p);Ta.fromBufferAttribute(u,m),Ih(Ta,m,l,n,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,x=f;p<x;p++)Ta.fromBufferAttribute(u,p),Ih(Ta,p,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ih(s,t,e,i,n,r,a){let o=Xl.distanceSqToPoint(s);if(o<e){let l=new I;Xl.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var gr=class extends di{constructor(t=[],e=ns,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Si=class extends di{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fi=class extends di{constructor(t,e,i=Bi,n,r,a,o=Le,l=Le,c,h=un,u=1){if(h!==un&&h!==ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Rs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},xr=class extends Fi{constructor(t,e=Bi,i=ns,n,r,a=Le,o=Le,l,c=un){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},vr=class extends di{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Xt=class s extends be{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(u,2));function p(x,m,g,y,E,_,T,w,v,b,P){let R=_/v,D=T/b,L=_/2,F=T/2,C=w/2,B=v+1,V=b+1,H=0,it=0,W=new I;for(let $=0;$<V;$++){let J=$*D-F;for(let at=0;at<B;at++){let wt=at*R-L;W[x]=wt*y,W[m]=J*E,W[g]=C,c.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[g]=w>0?1:-1,h.push(W.x,W.y,W.z),u.push(at/v),u.push(1-$/b),H+=1}}for(let $=0;$<b;$++)for(let J=0;J<v;J++){let at=d+J+B*$,wt=d+J+B*($+1),q=d+(J+1)+B*($+1),lt=d+(J+1)+B*$;l.push(at,wt,lt),l.push(wt,q,lt),it+=6}o.addGroup(f,it,P),f+=it,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Be=class s extends be{constructor(t=1,e=1,i=4,n=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,p=i*2+r,x=n+1,m=new I,g=new I;for(let y=0;y<=p;y++){let E=0,_=0,T=0,w=0;if(y<=i){let P=y/i,R=P*Math.PI/2;_=-h-t*Math.cos(R),T=t*Math.sin(R),w=-t*Math.cos(R),E=P*u}else if(y<=i+r){let P=(y-i)/r;_=-h+P*e,T=t,w=0,E=u+P*d}else{let P=(y-i-r)/i,R=P*Math.PI/2;_=h+t*Math.sin(R),T=t*Math.cos(R),w=t*Math.sin(R),E=u+d+P*u}let v=Math.max(0,Math.min(1,E/f)),b=0;y===0?b=.5/n:y===p&&(b=-.5/n);for(let P=0;P<=n;P++){let R=P/n,D=R*Math.PI*2,L=Math.sin(D),F=Math.cos(D);g.x=-T*F,g.y=_,g.z=T*L,o.push(g.x,g.y,g.z),m.set(-T*F,w,T*L),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+b,v)}if(y>0){let P=(y-1)*x;for(let R=0;R<n;R++){let D=P+R,L=P+R+1,F=y*x+R,C=y*x+R+1;a.push(D,L,F),a.push(L,C,F)}}}this.setIndex(a),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ns=class s extends be{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new I,h=new Tt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(o,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},_e=class s extends be{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],m=i/2,g=0;y(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(d,3)),this.setAttribute("uv",new se(f,2));function y(){let _=new I,T=new I,w=0,v=(e-t)/i;for(let b=0;b<=r;b++){let P=[],R=b/r,D=R*(e-t)+t;for(let L=0;L<=n;L++){let F=L/n,C=F*l+o,B=Math.sin(C),V=Math.cos(C);T.x=D*B,T.y=-R*i+m,T.z=D*V,u.push(T.x,T.y,T.z),_.set(B,v,V).normalize(),d.push(_.x,_.y,_.z),f.push(F,1-R),P.push(p++)}x.push(P)}for(let b=0;b<n;b++)for(let P=0;P<r;P++){let R=x[P][b],D=x[P+1][b],L=x[P+1][b+1],F=x[P][b+1];(t>0||P!==0)&&(h.push(R,D,F),w+=3),(e>0||P!==r-1)&&(h.push(D,L,F),w+=3)}c.addGroup(g,w,0),g+=w}function E(_){let T=p,w=new Tt,v=new I,b=0,P=_===!0?t:e,R=_===!0?1:-1;for(let L=1;L<=n;L++)u.push(0,m*R,0),d.push(0,R,0),f.push(.5,.5),p++;let D=p;for(let L=0;L<=n;L++){let C=L/n*l+o,B=Math.cos(C),V=Math.sin(C);v.x=P*V,v.y=m*R,v.z=P*B,u.push(v.x,v.y,v.z),d.push(0,R,0),w.x=B*.5+.5,w.y=V*.5*R+.5,f.push(w.x,w.y),p++}for(let L=0;L<n;L++){let F=T+L,C=D+L;_===!0?h.push(C,C+1,F):h.push(C+1,C,F),b+=3}c.addGroup(g,b,_===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},dn=class s extends _e{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ee=class s extends be{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let y=g*d-a;for(let E=0;E<c;E++){let _=E*u-r;p.push(_,-y,0),x.push(0,0,1),m.push(E/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let E=y+c*g,_=y+c*(g+1),T=y+1+c*(g+1),w=y+1+c*g;f.push(E,_,w),f.push(_,T,w)}this.setIndex(f),this.setAttribute("position",new se(p,3)),this.setAttribute("normal",new se(x,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},fn=class s extends be{constructor(t=.5,e=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/n,f=new I,p=new Tt;for(let x=0;x<=n;x++){for(let m=0;m<=i;m++){let g=r+m/i*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<n;x++){let m=x*(i+1);for(let g=0;g<i;g++){let y=g+m,E=y,_=y+i+1,T=y+i+2,w=y+1;o.push(E,_,w),o.push(_,T,w)}}this.setIndex(o),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ze=class s extends be{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,d=new I,f=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let y=[],E=g/i,_=a+E*o,T=t*Math.cos(_),w=Math.sqrt(t*t-T*T),v=0;g===0&&a===0?v=.5/e:g===i&&l===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){let P=b/e,R=n+P*r;u.x=-w*Math.cos(R),u.y=T,u.z=w*Math.sin(R),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(P+v,1-E),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<e;y++){let E=h[g][y+1],_=h[g][y],T=h[g+1][y],w=h[g+1][y+1];(g!==0||a>0)&&f.push(E,_,w),(g!==i-1||l<Math.PI)&&f.push(_,T,w)}this.setIndex(f),this.setAttribute("position",new se(p,3)),this.setAttribute("normal",new se(x,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Us=class s extends be{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],u=[],d=new I,f=new I,p=new I;for(let x=0;x<=i;x++){let m=a+x/i*o;for(let g=0;g<=n;g++){let y=g/n*r;f.x=(t+e*Math.cos(m))*Math.cos(y),f.y=(t+e*Math.cos(m))*Math.sin(y),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/n),u.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=n;m++){let g=(n+1)*x+m-1,y=(n+1)*(x-1)+m-1,E=(n+1)*(x-1)+m,_=(n+1)*x+m;l.push(g,y,_),l.push(y,E,_)}this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ss(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Dh(n))n.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Dh(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function li(s){let t={};for(let e=0;e<s.length;e++){let i=ss(s[e]);for(let n in i)t[n]=i[n]}return t}function Dh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Kd(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Mc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var pi={clone:ss,merge:li},Jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$d=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,le=class extends Ri{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jd,this.fragmentShader=$d,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ss(t.uniforms),this.uniformsGroups=Kd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Lt().setHex(n.value);break;case"v2":this.uniforms[i].value=new Tt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new I().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Ce().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Gt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ne().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Fs=class extends le{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Vt=class extends Ri{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kr,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Yi=class extends Vt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Tt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return te(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Lt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Lt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Lt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return qn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){qn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var yr=class extends Ri{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kr,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}};var Ya=class extends Ri{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=au,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Za=class extends Ri{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ms(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function wa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Cn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ka=class extends Cn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gl,endingEnd:Gl}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vl:r=t,o=2*e-i;break;case Wl:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Vl:a=t,l=2*i-e;break;case Wl:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(n-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,E=(-1-f)*m+(1.5+f)*x+.5*p,_=f*m-f*x;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+y*a[c+T]+E*a[l+T]+_*a[u+T];return r}},Ja=class extends Cn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},$a=class extends Cn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},ja=class extends Cn{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(n-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=f*d+p*2,y=u[g],E=u[g+1],_=t*d+p*2,T=h[_],w=h[_+1],v=Qd(i,e,y,T,n);r[p]=_u(v,x,E,w,m)}return r}};function _u(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function jd(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function Qd(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=_u(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=jd(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var bi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ms(e,this.TimeBufferType),this.values=Ms(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ms(t.times,Array),values:Ms(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),wa(t.settings)&&(i.settings={inTangents:Ms(t.settings.inTangents,Array),outTangents:Ms(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new $a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ja(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case rr:e=this.InterpolantFactoryMethodDiscrete;break;case za:e=this.InterpolantFactoryMethodLinear;break;case Ca:e=this.InterpolantFactoryMethodSmooth;break;case Hl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Bt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rr;case this.InterpolantFactoryMethodLinear:return za;case this.InterpolantFactoryMethodSmooth:return Ca;case this.InterpolantFactoryMethodBezier:return Hl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;wa(this.settings)&&(Lh(this.settings.inTangents,t),Lh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;wa(this.settings)&&(Nh(this.settings.inTangents,t),Nh(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ht("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ht("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&md(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Ht("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Ca,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,wa(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Lh(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Nh(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}bi.prototype.ValueTypeName="";bi.prototype.TimeBufferType=Float32Array;bi.prototype.ValueBufferType=Float32Array;bi.prototype.DefaultInterpolation=za;var Pn=class extends bi{constructor(t,e,i){super(t,e,i)}};Pn.prototype.ValueTypeName="bool";Pn.prototype.ValueBufferType=Array;Pn.prototype.DefaultInterpolation=rr;Pn.prototype.InterpolantFactoryMethodLinear=void 0;Pn.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends bi{constructor(t,e,i,n){super(t,e,i,n)}};Qa.prototype.ValueTypeName="color";var to=class extends bi{constructor(t,e,i,n){super(t,e,i,n)}};to.prototype.ValueTypeName="number";var eo=class extends Cn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)Mi.slerpFlat(r,0,a,c-o,a,c,l);return r}},_r=class extends bi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new eo(this.times,this.values,this.getValueSize(),t)}};_r.prototype.ValueTypeName="quaternion";_r.prototype.InterpolantFactoryMethodSmooth=void 0;var In=class extends bi{constructor(t,e,i){super(t,e,i)}};In.prototype.ValueTypeName="string";In.prototype.ValueBufferType=Array;In.prototype.DefaultInterpolation=rr;In.prototype.InterpolantFactoryMethodLinear=void 0;In.prototype.InterpolantFactoryMethodSmooth=void 0;var io=class extends bi{constructor(t,e,i,n){super(t,e,i,n)}};io.prototype.ValueTypeName="vector";var no=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Mu=new no,so=class{constructor(t){this.manager=t!==void 0?t:Mu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};so.DEFAULT_MATERIAL_NAME="__DEFAULT";var jn=class extends me{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Qn=class extends jn{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},kl=new ne,Uh=new I,Fh=new I,Os=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rn,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Uh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Uh),Fh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){kl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(kl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===ws||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(kl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Aa=new I,Ra=new Mi,Wi=new I,Mr=class extends me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Aa,Ra,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ra,Wi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Aa,Ra,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ra,Wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},bn=new I,Oh=new Tt,Bh=new Tt,Ze=class extends Mr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Yn*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(nr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Yn*2*Math.atan(Math.tan(nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bn.x,bn.y).multiplyScalar(-t/bn.z),bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(bn.x,bn.y).multiplyScalar(-t/bn.z)}getViewSize(t,e){return this.getViewBounds(t,Oh,Bh),e.subVectors(Bh,Oh)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(nr*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ql=class extends Os{constructor(){super(new Ze(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=Yn*2*t.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||n!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=n,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Oi=class extends jn{constructor(t,e,i=0,n=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.distance=i,this.angle=n,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ql}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Yl=class extends Os{constructor(){super(new Ze(90,1,.5,500)),this.isPointLightShadow=!0}},fi=class extends jn{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Yl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ts=class extends Mr{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zl=class extends Os{constructor(){super(new ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Dn=class extends jn{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.shadow=new Zl}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ss=-90,bs=1,Bs=class extends me{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ze(Ss,bs,t,e);n.layers=this.layers,this.add(n);let r=new Ze(Ss,bs,t,e);r.layers=this.layers,this.add(r);let a=new Ze(Ss,bs,t,e);a.layers=this.layers,this.add(a);let o=new Ze(Ss,bs,t,e);o.layers=this.layers,this.add(o);let l=new Ze(Ss,bs,t,e);l.layers=this.layers,this.add(l);let c=new Ze(Ss,bs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===wi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ws)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},ro=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Sr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=tf.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function tf(){this._document.hidden===!1&&this.reset()}var Sc="\\[\\]\\.:\\/",ef=new RegExp("["+Sc+"]","g"),bc="[^"+Sc+"]",nf="[^"+Sc.replace("\\.","")+"]",sf=/((?:WC+[\/:])*)/.source.replace("WC",bc),rf=/(WCOD+)?/.source.replace("WCOD",nf),af=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bc),of=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bc),lf=new RegExp("^"+sf+rf+af+of+"$"),cf=["material","materials","bones","map"],Kl=class{constructor(t,e,i){let n=i||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ae=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ef,"")}static parseTrackName(t){let e=lf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);cf.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=Kl;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fx=new Float32Array(1);var zh=new ne,br=class{constructor(t,e,i=0,n=1/0){this.ray=new Jn(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new Cs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ht("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return zh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zh),this}intersectObject(t,e=!0,i=[]){return Jl(t,this,i,e),i.sort(kh),i}intersectObjects(t,e=!0,i=[]){for(let n=0,r=t.length;n<r;n++)Jl(t[n],this,i,e);return i.sort(kh),i}};function kh(s,t){return s.distance-t.distance}function Jl(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Jl(r[a],t,e,!0)}}var Cc=class Cc{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};Cc.prototype.isMatrix2=!0;var $l=Cc;function Ec(s,t,e,i){let n=hf(i);switch(e){case cc:return s*t;case uc:return s*t/n.components*n.byteLength;case go:return s*t/n.components*n.byteLength;case Un:return s*t*2/n.components*n.byteLength;case xo:return s*t*2/n.components*n.byteLength;case hc:return s*t*3/n.components*n.byteLength;case Ei:return s*t*4/n.components*n.byteLength;case vo:return s*t*4/n.components*n.byteLength;case Nr:case Ur:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Fr:case Or:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case _o:case So:return Math.max(s,16)*Math.max(t,8)/4;case yo:case Mo:return Math.max(s,8)*Math.max(t,8)/2;case bo:case Eo:case wo:case Ao:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case To:case Br:case Ro:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Co:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Po:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Io:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Do:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Lo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case No:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Fo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Oo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case zo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ko:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ho:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Go:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Vo:case Wo:case Xo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case qo:case Yo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case zr:case Zo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hf(s){switch(s){case oi:case rc:return{byteLength:1,components:1};case Hs:case ac:case ke:return{byteLength:2,components:1};case po:case mo:return{byteLength:2,components:4};case Bi:case fo:case zi:return{byteLength:4,components:1};case oc:case lc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Vu(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function gf(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var xf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vf=`#ifdef USE_ALPHAHASH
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
#endif`,yf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_f=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bf=`#ifdef USE_AOMAP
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
#endif`,Ef=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tf=`#ifdef USE_BATCHING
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
#endif`,wf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Af=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pf=`#ifdef USE_IRIDESCENCE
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
#endif`,If=`#ifdef USE_BUMPMAP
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
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ff=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Of=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,kf=`#define PI 3.141592653589793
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
} // validated`,Hf=`vec3 transformedNormal = objectNormal;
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
#endif`,Gf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zf=`#ifdef USE_ENVMAP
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
#endif`,Kf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jf=`#ifdef USE_ENVMAP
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
#endif`,$f=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jf=`#ifdef USE_ENVMAP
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
#endif`,Qf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ep=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ip=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,np=`#ifdef USE_GRADIENTMAP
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
}`,sp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,op=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,lp=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,cp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,up=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fp=`PhysicalMaterial material;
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
#endif`,pp=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,mp=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,gp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,xp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_p=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ep=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wp=`#if defined( USE_POINTS_UV )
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
#endif`,Ap=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ip=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dp=`#ifdef USE_MORPHTARGETS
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
#endif`,Lp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Np=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Up=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zp=`#ifdef USE_NORMALMAP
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
#endif`,kp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$p=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,em=`float getShadowMask() {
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
}`,im=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nm=`#ifdef USE_SKINNING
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
#endif`,sm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rm=`#ifdef USE_SKINNING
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
#endif`,am=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,om=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hm=`#ifdef USE_TRANSMISSION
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
#endif`,um=`#ifdef USE_TRANSMISSION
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xm=`uniform sampler2D t2D;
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
}`,vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ym=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`#include <common>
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
}`,bm=`#if DEPTH_PACKING == 3200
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
}`,Em=`#define DISTANCE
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
}`,Tm=`#define DISTANCE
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Am=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`uniform float scale;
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
}`,Cm=`uniform vec3 diffuse;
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
}`,Pm=`#include <common>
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
}`,Im=`uniform vec3 diffuse;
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
}`,Dm=`#define LAMBERT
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
}`,Lm=`#define LAMBERT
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
}`,Nm=`#define MATCAP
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
}`,Um=`#define MATCAP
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
}`,Fm=`#define NORMAL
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
}`,Om=`#define NORMAL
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
}`,Bm=`#define PHONG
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
}`,zm=`#define PHONG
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
}`,km=`#define STANDARD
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
}`,Hm=`#define STANDARD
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
}`,Gm=`#define TOON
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
}`,Vm=`#define TOON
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
}`,Wm=`uniform float size;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,qm=`#include <common>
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
}`,Ym=`uniform vec3 color;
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
}`,Zm=`uniform float rotation;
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
}`,Km=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:xf,alphahash_pars_fragment:vf,alphamap_fragment:yf,alphamap_pars_fragment:_f,alphatest_fragment:Mf,alphatest_pars_fragment:Sf,aomap_fragment:bf,aomap_pars_fragment:Ef,batching_pars_vertex:Tf,batching_vertex:wf,begin_vertex:Af,beginnormal_vertex:Rf,bsdfs:Cf,iridescence_fragment:Pf,bumpmap_pars_fragment:If,clipping_planes_fragment:Df,clipping_planes_pars_fragment:Lf,clipping_planes_pars_vertex:Nf,clipping_planes_vertex:Uf,color_fragment:Ff,color_pars_fragment:Of,color_pars_vertex:Bf,color_vertex:zf,common:kf,defaultnormal_vertex:Hf,displacementmap_pars_vertex:Gf,displacementmap_vertex:Vf,emissivemap_fragment:Wf,emissivemap_pars_fragment:Xf,colorspace_fragment:qf,colorspace_pars_fragment:Yf,envmap_fragment:Zf,envmap_common_pars_fragment:Kf,envmap_pars_fragment:Jf,envmap_pars_vertex:$f,envmap_physical_pars_fragment:lp,envmap_vertex:jf,fog_vertex:Qf,fog_pars_vertex:tp,fog_fragment:ep,fog_pars_fragment:ip,gradientmap_pars_fragment:np,lightmap_pars_fragment:sp,lights_lambert_fragment:rp,lights_lambert_pars_fragment:ap,lights_pars_begin:op,lights_toon_fragment:cp,lights_toon_pars_fragment:hp,lights_phong_fragment:up,lights_phong_pars_fragment:dp,lights_physical_fragment:fp,lights_physical_pars_fragment:pp,lights_fragment_begin:mp,lights_fragment_maps:gp,lights_fragment_end:xp,lightprobes_pars_fragment:vp,logdepthbuf_fragment:yp,logdepthbuf_pars_fragment:_p,logdepthbuf_pars_vertex:Mp,logdepthbuf_vertex:Sp,map_fragment:bp,map_pars_fragment:Ep,map_particle_fragment:Tp,map_particle_pars_fragment:wp,metalnessmap_fragment:Ap,metalnessmap_pars_fragment:Rp,morphinstance_vertex:Cp,morphcolor_vertex:Pp,morphnormal_vertex:Ip,morphtarget_pars_vertex:Dp,morphtarget_vertex:Lp,normal_fragment_begin:Np,normal_fragment_maps:Up,normal_pars_fragment:Fp,normal_pars_vertex:Op,normal_vertex:Bp,normalmap_pars_fragment:zp,clearcoat_normal_fragment_begin:kp,clearcoat_normal_fragment_maps:Hp,clearcoat_pars_fragment:Gp,iridescence_pars_fragment:Vp,opaque_fragment:Wp,packing:Xp,premultiplied_alpha_fragment:qp,project_vertex:Yp,dithering_fragment:Zp,dithering_pars_fragment:Kp,roughnessmap_fragment:Jp,roughnessmap_pars_fragment:$p,shadowmap_pars_fragment:jp,shadowmap_pars_vertex:Qp,shadowmap_vertex:tm,shadowmask_pars_fragment:em,skinbase_vertex:im,skinning_pars_vertex:nm,skinning_vertex:sm,skinnormal_vertex:rm,specularmap_fragment:am,specularmap_pars_fragment:om,tonemapping_fragment:lm,tonemapping_pars_fragment:cm,transmission_fragment:hm,transmission_pars_fragment:um,uv_pars_fragment:dm,uv_pars_vertex:fm,uv_vertex:pm,worldpos_vertex:mm,background_vert:gm,background_frag:xm,backgroundCube_vert:vm,backgroundCube_frag:ym,cube_vert:_m,cube_frag:Mm,depth_vert:Sm,depth_frag:bm,distance_vert:Em,distance_frag:Tm,equirect_vert:wm,equirect_frag:Am,linedashed_vert:Rm,linedashed_frag:Cm,meshbasic_vert:Pm,meshbasic_frag:Im,meshlambert_vert:Dm,meshlambert_frag:Lm,meshmatcap_vert:Nm,meshmatcap_frag:Um,meshnormal_vert:Fm,meshnormal_frag:Om,meshphong_vert:Bm,meshphong_frag:zm,meshphysical_vert:km,meshphysical_frag:Hm,meshtoon_vert:Gm,meshtoon_frag:Vm,points_vert:Wm,points_frag:Xm,shadow_vert:qm,shadow_frag:Ym,sprite_vert:Zm,sprite_frag:Km},St={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Ji={basic:{uniforms:li([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:li([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:li([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:li([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:li([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Lt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:li([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:li([St.points,St.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:li([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:li([St.common,St.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:li([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:li([St.sprite,St.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:li([St.common,St.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:li([St.lights,St.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Ji.physical={uniforms:li([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Jo={r:0,b:0,g:0},Jm=new ne,Wu=new Gt;Wu.set(-1,0,0,0,1,0,0,0,1);function $m(s,t,e,i,n,r){let a=new Lt(0),o=n===!0?0:1,l,c,h=null,u=0,d=null;function f(y){let E=y.isScene===!0?y.background:null;if(E&&E.isTexture){let _=y.backgroundBlurriness>0;E=t.get(E,_)}return E}function p(y){let E=!1,_=f(y);_===null?m(a,o):_&&_.isColor&&(m(_,1),E=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(y,E){let _=f(E);_&&_.isCubeTexture?(c===void 0&&(c=new st(new Xt(1,1,1),new le({name:"BackgroundCubeMaterial",uniforms:ss(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:Ne,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,w,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Jm.makeRotationFromEuler(E.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Wu),c.material.toneMapped=Qt.getTransfer(_.colorSpace)!==ue,(h!==_||u!==_.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new st(new Ee(2,2),new le({name:"BackgroundMaterial",uniforms:ss(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Qt.getTransfer(_.colorSpace)!==ue,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,E){y.getRGB(Jo,Mc(s)),e.buffers.color.setClear(Jo.r,Jo.g,Jo.b,E,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,E=1){a.set(y),o=E,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:p,addToRenderList:x,dispose:g}}function jm(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(D,L,F,C,B){let V=!1,H=u(D,C,F,L);r!==H&&(r=H,c(r.object)),V=f(D,C,F,B),V&&p(D,C,F,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,_(D,L,F,C),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return s.createVertexArray()}function c(D){return s.bindVertexArray(D)}function h(D){return s.deleteVertexArray(D)}function u(D,L,F,C){let B=C.wireframe===!0,V=i[L.id];V===void 0&&(V={},i[L.id]=V);let H=D.isInstancedMesh===!0?D.id:0,it=V[H];it===void 0&&(it={},V[H]=it);let W=it[F.id];W===void 0&&(W={},it[F.id]=W);let $=W[B];return $===void 0&&($=d(l()),W[B]=$),$}function d(D){let L=[],F=[],C=[];for(let B=0;B<e;B++)L[B]=0,F[B]=0,C[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:C,object:D,attributes:{},index:null}}function f(D,L,F,C){let B=r.attributes,V=L.attributes,H=0,it=F.getAttributes();for(let W in it)if(it[W].location>=0){let J=B[W],at=V[W];if(at===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(at=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(at=D.instanceColor)),J===void 0||J.attribute!==at||at&&J.data!==at.data)return!0;H++}return r.attributesNum!==H||r.index!==C}function p(D,L,F,C){let B={},V=L.attributes,H=0,it=F.getAttributes();for(let W in it)if(it[W].location>=0){let J=V[W];J===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(J=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(J=D.instanceColor));let at={};at.attribute=J,J&&J.data&&(at.data=J.data),B[W]=at,H++}r.attributes=B,r.attributesNum=H,r.index=C}function x(){let D=r.newAttributes;for(let L=0,F=D.length;L<F;L++)D[L]=0}function m(D){g(D,0)}function g(D,L){let F=r.newAttributes,C=r.enabledAttributes,B=r.attributeDivisors;F[D]=1,C[D]===0&&(s.enableVertexAttribArray(D),C[D]=1),B[D]!==L&&(s.vertexAttribDivisor(D,L),B[D]=L)}function y(){let D=r.newAttributes,L=r.enabledAttributes;for(let F=0,C=L.length;F<C;F++)L[F]!==D[F]&&(s.disableVertexAttribArray(F),L[F]=0)}function E(D,L,F,C,B,V,H){H===!0?s.vertexAttribIPointer(D,L,F,B,V):s.vertexAttribPointer(D,L,F,C,B,V)}function _(D,L,F,C){x();let B=C.attributes,V=F.getAttributes(),H=L.defaultAttributeValues;for(let it in V){let W=V[it];if(W.location>=0){let $=B[it];if($===void 0&&(it==="instanceMatrix"&&D.instanceMatrix&&($=D.instanceMatrix),it==="instanceColor"&&D.instanceColor&&($=D.instanceColor)),$!==void 0){let J=$.normalized,at=$.itemSize,wt=t.get($);if(wt===void 0)continue;let q=wt.buffer,lt=wt.type,yt=wt.bytesPerElement,bt=lt===s.INT||lt===s.UNSIGNED_INT||$.gpuType===fo;if($.isInterleavedBufferAttribute){let ut=$.data,Nt=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,he=$.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let Ut=0;Ut<W.locationSize;Ut++)g(W.location+Ut,ut.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Ut=0;Ut<W.locationSize;Ut++)m(W.location+Ut);s.bindBuffer(s.ARRAY_BUFFER,q);for(let Ut=0;Ut<W.locationSize;Ut++)E(W.location+Ut,at/W.locationSize,lt,J,Nt*yt,(he+at/W.locationSize*Ut)*yt,bt)}else{if($.isInstancedBufferAttribute){for(let ut=0;ut<W.locationSize;ut++)g(W.location+ut,$.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ut=0;ut<W.locationSize;ut++)m(W.location+ut);s.bindBuffer(s.ARRAY_BUFFER,q);for(let ut=0;ut<W.locationSize;ut++)E(W.location+ut,at/W.locationSize,lt,J,at*yt,at/W.locationSize*ut*yt,bt)}}else if(H!==void 0){let J=H[it];if(J!==void 0)switch(J.length){case 2:s.vertexAttrib2fv(W.location,J);break;case 3:s.vertexAttrib3fv(W.location,J);break;case 4:s.vertexAttrib4fv(W.location,J);break;default:s.vertexAttrib1fv(W.location,J)}}}}y()}function T(){P();for(let D in i){let L=i[D];for(let F in L){let C=L[F];for(let B in C){let V=C[B];for(let H in V)h(V[H].object),delete V[H];delete C[B]}}delete i[D]}}function w(D){if(i[D.id]===void 0)return;let L=i[D.id];for(let F in L){let C=L[F];for(let B in C){let V=C[B];for(let H in V)h(V[H].object),delete V[H];delete C[B]}}delete i[D.id]}function v(D){for(let L in i){let F=i[L];for(let C in F){let B=F[C];if(B[D.id]===void 0)continue;let V=B[D.id];for(let H in V)h(V[H].object),delete V[H];delete B[D.id]}}}function b(D){for(let L in i){let F=i[L],C=D.isInstancedMesh===!0?D.id:0,B=F[C];if(B!==void 0){for(let V in B){let H=B[V];for(let it in H)h(H[it].object),delete H[it];delete B[V]}delete F[C],Object.keys(F).length===0&&delete i[L]}}}function P(){R(),a=!0,r!==n&&(r=n,c(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Qm(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function t0(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(v){return!(v!==Ei&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let b=v===ke&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==oi&&v!==zi&&!b&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Bt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:_,maxSamples:T,samples:w}}function e0(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Ni,o=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!n||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,E=y*4,_=g.clippingState||null;l.value=_,_=h(p,d,E,f);for(let T=0;T!==E;++T)_[T]=e[T];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let E=0,_=f;E!==x;++E,_+=4)a.copy(u[E]).applyMatrix4(y,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Vr=class extends Ie{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new gr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Xt(5,5,5),r=new le({name:"CubemapFromEquirect",uniforms:ss(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ne,blending:Ke});r.uniforms.tEquirect.value=e;let a=new st(n,r),o=e.minFilter;return e.minFilter===pn&&(e.minFilter=ui),new Bs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Su=256,i0=3,n0=20,Xu=256,qu=16,s0=3,r0=new I,a0=new Lt,Vs=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Bs(1,10,null),this._boxMesh=new st(new Xt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=r0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(a0));let m=new Bs(i,n,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Su,vc(t))}_fromTexture(t,e){t.mapping===ns||t.mapping===ks?this._setSize(t.image.length===0?Su:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=bu(t,!1,!1),i=Math.log2(t)-i0;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=bu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ns||t.mapping===ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Eu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=o0(),this._integrationMaterial=l0());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/qu);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-s0)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Xu*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=c0());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function bu(s,t,e){return new Vr(s,{minFilter:pn,generateMipmaps:t,type:ke,colorSpace:ar,depthBuffer:e})}function Wr(s,t,e){return new le({name:s,uniforms:t,vertexShader:jt.cube_vert,fragmentShader:e,side:Ne,blending:Ke,depthTest:!1,depthWrite:!1})}function o0(){return Wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xu}u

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
	`)}function l0(){return Wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qu}},`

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
	`)}function c0(){return Wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${n0}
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
	`)}function Eu(){return Wr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Tu(){return Wr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function h0(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===co||f===ho)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Vr(p.height);return x.fromEquirectangularTexture(s,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===co||f===ho,x=f===ns||f===ks;if(p||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Vs(s)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return p&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new Vs(s)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===co?d.mapping=ns:f===ho&&(d.mapping=ks),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function u0(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&qn("WebGLRenderer: "+i+" extension not supported."),n}}}function d0(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete n[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.array.length:m.array.length/3-1,E=m.count>=65535?fr:dr,_=new E(Math.ceil(y/3)*6,1),T=_.array;if(x!==null){let v=x.array;g=x.version;for(let b=0,P=0;b<y;b+=3){let R=v[b+0],D=v[b+1],L=v[b+2];T[P++]=R,T[P++]=D,T[P++]=D,T[P++]=L,T[P++]=L,T[P++]=R}}else{g=m.version;for(let v=0,b=0;v<y;v+=3){let P=v+0,R=v+1,D=v+2;T[b++]=P,T[b++]=R,T[b++]=R,T[b++]=D,T[b++]=D,T[b++]=P}}_.version=g;let w=r.get(p);w&&t.remove(w),r.set(p,_)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in n){let x=n[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function f0(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];e.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function p0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Ht("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function m0(s,t,e){let i=new WeakMap,n=new Ce;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let P=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],E=0;f===!0&&(E=1),p===!0&&(E=2),x===!0&&(E=3);let _=o.attributes.position.count*E,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*T*4*u),v=new hr(w,_,T,u);v.type=zi,v.needsUpdate=!0;let b=E*4;for(let R=0;R<u;R++){let D=m[R],L=g[R],F=y[R],C=_*T*4*R;for(let B=0;B<D.count;B++){let V=B*b;f===!0&&(n.fromBufferAttribute(D,B),w[C+V+0]=n.x,w[C+V+1]=n.y,w[C+V+2]=n.z,w[C+V+3]=0),p===!0&&(n.fromBufferAttribute(L,B),w[C+V+4]=n.x,w[C+V+5]=n.y,w[C+V+6]=n.z,w[C+V+7]=0),x===!0&&(n.fromBufferAttribute(F,B),w[C+V+8]=n.x,w[C+V+9]=n.y,w[C+V+10]=n.z,w[C+V+11]=F.itemSize===4?n.w:1)}}d={count:u,texture:v,size:new Tt(_,T)},i.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function g0(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var x0={[Ar]:"LINEAR_TONE_MAPPING",[Rr]:"REINHARD_TONE_MAPPING",[Cr]:"CINEON_TONE_MAPPING",[is]:"ACES_FILMIC_TONE_MAPPING",[Ir]:"AGX_TONE_MAPPING",[Dr]:"NEUTRAL_TONE_MAPPING",[Pr]:"CUSTOM_TONE_MAPPING"};function v0(s,t,e,i,n,r){let a=new Ie(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new be;h.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new se([0,2,0,0,2,0],2));let u=new Fs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new st(h,u),f=new ts(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,y=null,E=[],_=!1;this.setSize=function(T,w){a.setSize(T,w),o!==null&&o.setSize(T,w),l!==null&&l.setSize(T,w);for(let v=0;v<E.length;v++){let b=E[v];b.setSize&&b.setSize(T,w)}},this.setEffects=function(T){E=T,_=E.length>0&&E[0].isRenderPass===!0;let w=a.width,v=a.height;E.length>0&&o===null&&(o=new Ie(w,v,{type:ke,depthBuffer:!1,stencilBuffer:!1}),l=new Ie(w,v,{type:ke,depthBuffer:!1,stencilBuffer:!1}));let b=n===!0&&E.some(P=>P.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new Fi(w,v),r===!0&&(c.format=ki,c.type=mn)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let P=0;P<E.length;P++){let R=E[P];R.setSize&&R.setSize(w,v),b&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(T,w){if(m||T.toneMapping===Zi&&E.length===0)return!1;if(y=w,w!==null){let v=w.width,b=w.height;(a.width!==v||a.height!==b)&&this.setSize(v,b)}return _===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=Zi,!0},this.hasRenderPass=function(){return _},this.end=function(T,w){T.toneMapping=g,m=!0;let v=a,b=o;for(let P=0;P<E.length;P++){let R=E[P];R.enabled!==!1&&(R.render(T,b,v,w),R.needsSwap!==!1&&(v=b,b=b===o?l:o))}if(p!==T.outputColorSpace||x!==T.toneMapping){p=T.outputColorSpace,x=T.toneMapping,u.defines={},Qt.getTransfer(p)===ue&&(u.defines.SRGB_TRANSFER="");let P=x0[x];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(y),T.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Yu=new di,Zu=new Fi(1,1),Ku=new xr(1),Ju=new hr,$u=new Ga,ju=new gr,wu=[],Au=[],Ru=new Float32Array(16),Cu=new Float32Array(9),Pu=new Float32Array(4);function Ws(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=wu[n];if(r===void 0&&(r=new Float32Array(n),wu[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ge(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Ve(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Qo(s,t){let e=Au[t];e===void 0&&(e=new Int32Array(t),Au[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function y0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function _0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;s.uniform2fv(this.addr,t),Ve(e,t)}}function M0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;s.uniform3fv(this.addr,t),Ve(e,t)}}function S0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;s.uniform4fv(this.addr,t),Ve(e,t)}}function b0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,i))return;Pu.set(i),s.uniformMatrix2fv(this.addr,!1,Pu),Ve(e,i)}}function E0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,i))return;Cu.set(i),s.uniformMatrix3fv(this.addr,!1,Cu),Ve(e,i)}}function T0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,i))return;Ru.set(i),s.uniformMatrix4fv(this.addr,!1,Ru),Ve(e,i)}}function w0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function A0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;s.uniform2iv(this.addr,t),Ve(e,t)}}function R0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;s.uniform3iv(this.addr,t),Ve(e,t)}}function C0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;s.uniform4iv(this.addr,t),Ve(e,t)}}function P0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function I0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;s.uniform2uiv(this.addr,t),Ve(e,t)}}function D0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;s.uniform3uiv(this.addr,t),Ve(e,t)}}function L0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;s.uniform4uiv(this.addr,t),Ve(e,t)}}function tl(s){return s.version===0&&(s.compareFunction=pc,s.needsUpdate=!0),s}function N0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=tl(Zu):r=Yu,e.setTexture2D(t||r,n)}function U0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||$u,n)}function F0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=tl(Ku):r=ju,e.setTextureCube(t||r,n)}function O0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Ju,n)}function B0(s){switch(s){case 5126:return y0;case 35664:return _0;case 35665:return M0;case 35666:return S0;case 35674:return b0;case 35675:return E0;case 35676:return T0;case 5124:case 35670:return w0;case 35667:case 35671:return A0;case 35668:case 35672:return R0;case 35669:case 35673:return C0;case 5125:return P0;case 36294:return I0;case 36295:return D0;case 36296:return L0;case 35678:case 36198:case 36298:case 36306:case 35682:return N0;case 35679:case 36299:case 36307:return U0;case 35680:case 36300:case 36308:case 36293:return F0;case 36289:case 36303:case 36311:case 36292:return O0}}function z0(s,t){s.uniform1fv(this.addr,t)}function k0(s,t){let e=Ws(t,this.size,2);s.uniform2fv(this.addr,e)}function H0(s,t){let e=Ws(t,this.size,3);s.uniform3fv(this.addr,e)}function G0(s,t){let e=Ws(t,this.size,4);s.uniform4fv(this.addr,e)}function V0(s,t){let e=Ws(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function W0(s,t){let e=Ws(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function X0(s,t){let e=Ws(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function q0(s,t){s.uniform1iv(this.addr,t)}function Y0(s,t){s.uniform2iv(this.addr,t)}function Z0(s,t){s.uniform3iv(this.addr,t)}function K0(s,t){s.uniform4iv(this.addr,t)}function J0(s,t){s.uniform1uiv(this.addr,t)}function $0(s,t){s.uniform2uiv(this.addr,t)}function j0(s,t){s.uniform3uiv(this.addr,t)}function Q0(s,t){s.uniform4uiv(this.addr,t)}function tg(s,t,e){let i=this.cache,n=t.length,r=Qo(e,n);Ge(i,r)||(s.uniform1iv(this.addr,r),Ve(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=tl(Zu):a=Yu;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function eg(s,t,e){let i=this.cache,n=t.length,r=Qo(e,n);Ge(i,r)||(s.uniform1iv(this.addr,r),Ve(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||$u,r[a])}function ig(s,t,e){let i=this.cache,n=t.length,r=Qo(e,n);Ge(i,r)||(s.uniform1iv(this.addr,r),Ve(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=tl(Ku):a=ju;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function ng(s,t,e){let i=this.cache,n=t.length,r=Qo(e,n);Ge(i,r)||(s.uniform1iv(this.addr,r),Ve(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Ju,r[a])}function sg(s){switch(s){case 5126:return z0;case 35664:return k0;case 35665:return H0;case 35666:return G0;case 35674:return V0;case 35675:return W0;case 35676:return X0;case 5124:case 35670:return q0;case 35667:case 35671:return Y0;case 35668:case 35672:return Z0;case 35669:case 35673:return K0;case 5125:return J0;case 36294:return $0;case 36295:return j0;case 36296:return Q0;case 35678:case 36198:case 36298:case 36306:case 35682:return tg;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return ig;case 36289:case 36303:case 36311:case 36292:return ng}}var Dc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=B0(e.type)}},Lc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sg(e.type)}},Nc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Pc=/(\w+)(\])?(\[|\.)?/g;function Iu(s,t){s.seq.push(t),s.map[t.id]=t}function rg(s,t,e){let i=s.name,n=i.length;for(Pc.lastIndex=0;;){let r=Pc.exec(i),a=Pc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Iu(e,c===void 0?new Dc(o,s,t):new Lc(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Nc(o),Iu(e,u)),e=u}}}var Gs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);rg(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function Du(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var ag=37297,og=0;function lg(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Lu=new Gt;function cg(s){Qt._getMatrix(Lu,Qt.workingColorSpace,s);let t=`mat3( ${Lu.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(s)){case or:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Nu(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+lg(s.getShaderSource(t),o)}else return r}function hg(s,t){let e=cg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ug={[Ar]:"Linear",[Rr]:"Reinhard",[Cr]:"Cineon",[is]:"ACESFilmic",[Ir]:"AgX",[Dr]:"Neutral",[Pr]:"Custom"};function dg(s,t){let e=ug[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $o=new I;function fg(){Qt.getLuminanceCoefficients($o);let s=$o.x.toFixed(4),t=$o.y.toFixed(4),e=$o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gr).join(`
`)}function mg(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function gg(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Gr(s){return s!==""}function Uu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Fu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uc(s){return s.replace(xg,vg)}function vg(s,t){let e=jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Uc(e)}var yg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ou(s){return s.replace(yg,_g)}function _g(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Bu(s){let t=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Mg={[Er]:"SHADOWMAP_TYPE_PCF",[zs]:"SHADOWMAP_TYPE_VSM"};function Sg(s){return Mg[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bg={[ks]:"ENVMAP_MODE_REFRACTION"};function Eg(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":bg[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Tg={[nc]:"ENVMAP_BLENDING_MULTIPLY",[nu]:"ENVMAP_BLENDING_MIX",[su]:"ENVMAP_BLENDING_ADD"};function wg(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Tg[s.combine]||"ENVMAP_BLENDING_NONE"}function Ag(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Sg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Eg(e),u=wg(e),d=pg(e),f=mg(r),p=n.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Gr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Gr).join(`
`),m.length>0&&(m+=`
`)):(x=[Bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gr).join(`
`),m=[Bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zi?"#define TONE_MAPPING":"",e.toneMapping!==Zi?jt.tonemapping_pars_fragment:"",e.toneMapping!==Zi?dg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,hg("linearToOutputTexel",e.outputColorSpace),fg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gr).join(`
`)),a=Uc(a),a=Uu(a,e),a=Fu(a,e),o=Uc(o),o=Uu(o,e),o=Fu(o,e),a=Ou(a),o=Ou(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+a,E=g+m+o,_=Du(n,n.VERTEX_SHADER,y),T=Du(n,n.FRAGMENT_SHADER,E);n.attachShader(p,_),n.attachShader(p,T),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function w(R){if(s.debug.checkShaderErrors){let D=n.getProgramInfoLog(p)||"",L=n.getShaderInfoLog(_)||"",F=n.getShaderInfoLog(T)||"",C=D.trim(),B=L.trim(),V=F.trim(),H=!0,it=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,_,T);else{let W=Nu(n,_,"vertex"),$=Nu(n,T,"fragment");Ht("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+W+`
`+$)}else C!==""?Bt("WebGLProgram: Program Info Log:",C):(B===""||V==="")&&(it=!1);it&&(R.diagnostics={runnable:H,programLog:C,vertexShader:{log:B,prefix:x},fragmentShader:{log:V,prefix:m}})}n.deleteShader(_),n.deleteShader(T),v=new Gs(n,p),b=gg(n,p)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=n.getProgramParameter(p,ag)),P},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=og++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=T,this}var Rg=0,Fc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Oc(t),e.set(t,i)),i}},Oc=class{constructor(t){this.id=Rg++,this.code=t,this.usedTimes=0}};function Cg(s){return s===Un||s===Br||s===zr}function Pg(s,t,e,i,n,r){let a=new Cs,o=new Fc,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,b,P,R,D,L){let F=R.fog,C=D.geometry,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,H=t.get(v.envMap||B,V),it=d[v.type],W=i.precision;v.precision!==null&&(W=i.getMaxPrecision(v.precision),W!==v.precision&&Bt("WebGLProgram.getParameters:",v.precision,"not supported, using",W,"instead."));let $=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,J=$!==void 0?$.length:0,at=0;C.morphAttributes.position!==void 0&&(at=1),C.morphAttributes.normal!==void 0&&(at=2),C.morphAttributes.color!==void 0&&(at=3);let wt,q,lt,yt;if(it){let Mt=Ji[it];wt=Mt.vertexShader,q=Mt.fragmentShader}else{wt=v.vertexShader,q=v.fragmentShader;let Mt=o.getVertexShaderStage(v),pe=o.getFragmentShaderStage(v);o.update(v,Mt,pe),lt=Mt.id,yt=pe.id}let bt=s.getRenderTarget(),ut=s.state.buffers.depth.getReversed(),Nt=D.isInstancedMesh===!0,he=D.isBatchedMesh===!0,Ut=!!v.map,Q=!!v.matcap,_t=!!H,mt=_t&&H.isPMREMTexture===!0,Ot=!!v.aoMap,kt=!!v.lightMap,Me=!!v.bumpMap&&v.wireframe===!1,Jt=!!v.normalMap,Je=!!v.displacementMap,Te=!!v.emissiveMap,Qe=!!v.metalnessMap,ti=!!v.roughnessMap,ei=v.anisotropy>0,O=v.clearcoat>0,ii=v.diffuseRoughness>0,ge=v.dispersion>0,xe=v.retroreflectivity>0,ft=v.iridescence>0,we=v.sheen>0,It=v.transmission>0,zt=ei&&!!v.anisotropyMap,A=O&&!!v.clearcoatMap,M=O&&!!v.clearcoatNormalMap,z=O&&!!v.clearcoatRoughnessMap,nt=ii&&!!v.diffuseRoughnessMap,tt=ft&&!!v.iridescenceMap,ot=ft&&!!v.iridescenceThicknessMap,dt=we&&!!v.sheenColorMap,Y=we&&!!v.sheenRoughnessMap,K=!!v.specularMap,ct=!!v.specularColorMap,N=!!v.specularIntensityMap,j=It&&!!v.transmissionMap,Z=It&&!!v.thicknessMap,gt=!!v.gradientMap,ht=!!v.alphaMap,pt=v.alphaTest>0,Dt=!!v.alphaHash,$t=!!v.extensions,rt=Zi;v.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(rt=s.toneMapping);let Ft=mt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Kt={shaderID:it,shaderType:v.type,shaderName:v.name,vertexShader:wt,fragmentShader:q,defines:v.defines,customVertexShaderID:lt,customFragmentShaderID:yt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:W,batching:he,batchingColor:he&&D._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&D.instanceColor!==null,instancingMorph:Nt&&D.morphTexture!==null,outputColorSpace:bt===null?s.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:Qt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ut,matcap:Q,envMap:_t,envMapMode:_t&&H.mapping,envMapPMREM:mt,envMapMaxLod:mt?Ft.length-1:null,envMapSize:mt?Ft[0].width:null,aoMap:Ot,lightMap:kt,bumpMap:Me,normalMap:Jt,displacementMap:Je,emissiveMap:Te,normalMapObjectSpace:Jt&&v.normalMapType===ou,normalMapTangentSpace:Jt&&v.normalMapType===kr,packedNormalMap:Jt&&v.normalMapType===kr&&Cg(v.normalMap.format),metalnessMap:Qe,roughnessMap:ti,anisotropy:ei,anisotropyMap:zt,clearcoat:O,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:z,diffuseRoughness:ii,diffuseRoughnessMap:nt,dispersion:ge,retroreflection:xe,iridescence:ft,iridescenceMap:tt,iridescenceThicknessMap:ot,sheen:we,sheenColorMap:dt,sheenRoughnessMap:Y,specularMap:K,specularColorMap:ct,specularIntensityMap:N,transmission:It,transmissionMap:j,thicknessMap:Z,gradientMap:gt,opaque:v.transparent===!1&&v.blending===Nn&&v.alphaToCoverage===!1,alphaMap:ht,alphaTest:pt,alphaHash:Dt,combine:v.combine,mapUv:Ut&&f(v.map.channel),aoMapUv:Ot&&f(v.aoMap.channel),lightMapUv:kt&&f(v.lightMap.channel),bumpMapUv:Me&&f(v.bumpMap.channel),normalMapUv:Jt&&f(v.normalMap.channel),displacementMapUv:Je&&f(v.displacementMap.channel),emissiveMapUv:Te&&f(v.emissiveMap.channel),metalnessMapUv:Qe&&f(v.metalnessMap.channel),roughnessMapUv:ti&&f(v.roughnessMap.channel),anisotropyMapUv:zt&&f(v.anisotropyMap.channel),clearcoatMapUv:A&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(v.sheenRoughnessMap.channel),specularMapUv:K&&f(v.specularMap.channel),specularColorMapUv:ct&&f(v.specularColorMap.channel),specularIntensityMapUv:N&&f(v.specularIntensityMap.channel),transmissionMapUv:j&&f(v.transmissionMap.channel),thicknessMapUv:Z&&f(v.thicknessMap.channel),alphaMapUv:ht&&f(v.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Jt||ei),vertexNormals:!!C.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!C.attributes.uv&&(Ut||ht),fog:!!F,useFog:v.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||C.attributes.normal===void 0&&Jt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ut,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:at,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:L.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:rt,decodeVideoTexture:Ut&&v.map.isVideoTexture===!0&&Qt.getTransfer(v.map.colorSpace)===ue,decodeVideoTextureEmissive:Te&&v.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(v.emissiveMap.colorSpace)===ue,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ue,flipSided:v.side===Ne,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:$t&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&v.extensions.multiDraw===!0||he)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Kt.vertexUv1s=l.has(1),Kt.vertexUv2s=l.has(2),Kt.vertexUv3s=l.has(3),l.clear(),Kt}function x(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)b.push(P),b.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(m(b,v),g(b,v),b.push(s.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function m(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function g(v,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){let b=d[v.type],P;if(b){let R=Ji[b];P=pi.clone(R.uniforms)}else P=v.uniforms;return P}function E(v,b){let P=h.get(b);return P!==void 0?++P.usedTimes:(P=new Ag(s,b,v,n),c.push(P),h.set(b,P)),P}function _(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:E,releaseProgram:_,releaseShaderCache:T,programs:c,dispose:w}}function Ig(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function Dg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function zu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ku(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,m,g){let y=s[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},s[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=a(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=m,y.group=g),t++,y}function l(d,f,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);let E=o(d,f,p,x,m,g);p.transmission>0?i.push(E):p.transparent===!0?n.push(E):e.push(E)}function c(d,f,p,x,m,g){let y=o(d,f,p,x,m,g);p.transmission>0?i.unshift(y):p.transparent===!0?n.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||Dg),i.length>1&&i.sort(f||zu),n.length>1&&n.sort(f||zu)}function u(){for(let d=t,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function Lg(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new ku,s.set(i,[a])):n>=r.length?(a=new ku,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Ng(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new Lt};break;case"SpotLight":e={position:new I,direction:new I,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function Ug(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Fg=0;function Og(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Bg(s){let t=new Ng,e=Ug(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);let n=new I,r=new ne,a=new ne;function o(c){let h=0,u=0,d=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,y=0,E=0,_=0,T=0,w=0,v=0,b=0,P=0,R=0;c.sort(Og);for(let L=0,F=c.length;L<F;L++){let C=c[L],B=C.color,V=C.intensity,H=C.distance,it=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Un?it=C.shadow.map.texture:it=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=B.r*V,u+=B.g*V,d+=B.b*V;else if(C.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(C.sh.coefficients[W],V);R++}else if(C.isSunLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let $=C.shadow,J=e.get(C);J.shadowIntensity=$.intensity,J.shadowBias=$.bias,J.shadowNormalBias=$.normalBias,J.shadowRadius=$.radius,J.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[p]=J,i.sunShadowMap[p]=it;let at=$.getViewportCount();for(let wt=0;wt<at;wt++)i.sunShadowMatrix[x+wt]=$.getMatrix(wt),i.sunShadowCascade[x+wt]=$._cascadeData[wt];x+=at,p++}i.sun[f]=W,f++}else if(C.isDirectionalLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let $=C.shadow,J=e.get(C);J.shadowIntensity=$.intensity,J.shadowBias=$.bias,J.shadowNormalBias=$.normalBias,J.shadowRadius=$.radius,J.shadowMapSize=$.mapSize,i.directionalShadow[m]=J,i.directionalShadowMap[m]=it,i.directionalShadowMatrix[m]=C.shadow.matrix,T++}i.directional[m]=W,m++}else if(C.isSpotLight){let W=t.get(C);W.position.setFromMatrixPosition(C.matrixWorld),W.color.copy(B).multiplyScalar(V),W.distance=H,W.coneCos=Math.cos(C.angle),W.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),W.decay=C.decay,i.spot[y]=W;let $=C.shadow;if(C.map&&(i.spotLightMap[b]=C.map,b++,$.updateMatrices(C),C.castShadow&&P++),i.spotLightMatrix[y]=$.matrix,C.castShadow){let J=e.get(C);J.shadowIntensity=$.intensity,J.shadowBias=$.bias,J.shadowNormalBias=$.normalBias,J.shadowRadius=$.radius,J.shadowMapSize=$.mapSize,i.spotShadow[y]=J,i.spotShadowMap[y]=it,v++}y++}else if(C.isRectAreaLight){let W=t.get(C);W.color.copy(B).multiplyScalar(V),W.halfWidth.set(C.width*.5,0,0),W.halfHeight.set(0,C.height*.5,0),i.rectArea[E]=W,E++}else if(C.isPointLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),W.distance=C.distance,W.decay=C.decay,C.castShadow){let $=C.shadow,J=e.get(C);J.shadowIntensity=$.intensity,J.shadowBias=$.bias,J.shadowNormalBias=$.normalBias,J.shadowRadius=$.radius,J.shadowMapSize=$.mapSize,J.shadowCameraNear=$.camera.near,J.shadowCameraFar=$.camera.far,i.pointShadow[g]=J,i.pointShadowMap[g]=it,i.pointShadowMatrix[g]=C.shadow.matrix,w++}i.point[g]=W,g++}else if(C.isHemisphereLight){let W=t.get(C);W.skyColor.copy(C.color).multiplyScalar(V),W.groundColor.copy(C.groundColor).multiplyScalar(V),i.hemi[_]=W,_++}}E>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let D=i.hash;(D.sunLength!==f||D.directionalLength!==m||D.pointLength!==g||D.spotLength!==y||D.rectAreaLength!==E||D.hemiLength!==_||D.numSunShadows!==p||D.numDirectionalShadows!==T||D.numPointShadows!==w||D.numSpotShadows!==v||D.numSpotMaps!==b||D.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=m,i.spot.length=y,i.rectArea.length=E,i.point.length=g,i.hemi.length=_,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+b-P,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=R,D.sunLength=f,D.directionalLength=m,D.pointLength=g,D.spotLength=y,D.rectAreaLength=E,D.hemiLength=_,D.numSunShadows=p,D.numDirectionalShadows=T,D.numPointShadows=w,D.numSpotShadows=v,D.numSpotMaps=b,D.numLightProbes=R,i.version=Fg++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let y=0,E=c.length;y<E;y++){let _=c[y];if(_.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(g),d++}else if(_.isSpotLight){let T=i.spot[p];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let T=i.rectArea[x];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Hu(s){let t=new Bg(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function zg(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new Hu(s),t.set(n,[o])):r>=a.length?(o=new Hu(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var kg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hg=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Gg=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],Vg=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Gu=new ne,Hr=new I,Ic=new I;function Wg(s,t,e){let i=new Rn,n=new Tt,r=new Tt,a=new Ce,o=new Ya,l=new Za,c={},h=e.maxTextureSize,u={[Ln]:Ne,[Ne]:Ln,[Ue]:Ue},d=new le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:kg,fragmentShader:Hg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new be;p.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new st(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Er;let g=this.type;this.render=function(w,v,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===oo&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Er);let P=s.getRenderTarget(),R=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),L=s.state;L.setBlending(Ke),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let F=g!==this.type;F&&v.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(B=>B.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,B=w.length;C<B;C++){let V=w[C],H=V.shadow;if(H===void 0){Bt("WebGLShadowMap:",V,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;n.copy(H.mapSize);let it=H.getFrameExtents();n.multiply(it),r.copy(H.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/it.x),n.x=r.x*it.x,H.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/it.y),n.y=r.y*it.y,H.mapSize.y=r.y));let W=s.state.buffers.depth.getReversed();if(H.camera._reversedDepth=W,H.map===null||F===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===zs){if(V.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Ie(n.x,n.y,{format:Un,type:ke,minFilter:ui,magFilter:ui,generateMipmaps:!1}),H.map.texture.name=V.name+".shadowMap",H.map.depthTexture=new Fi(n.x,n.y,zi),H.map.depthTexture.name=V.name+".shadowMapDepth",H.map.depthTexture.format=un,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Le,H.map.depthTexture.magFilter=Le}else V.isPointLight?(H.map=new Vr(n.x),H.map.depthTexture=new xr(n.x,Bi)):(H.map=new Ie(n.x,n.y),H.map.depthTexture=new Fi(n.x,n.y,Bi)),H.map.depthTexture.name=V.name+".shadowMap",H.map.depthTexture.format=un,this.type===Er?(H.map.depthTexture.compareFunction=W?fc:dc,H.map.depthTexture.minFilter=ui,H.map.depthTexture.magFilter=ui):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Le,H.map.depthTexture.magFilter=Le);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==n.x||H.map.height!==n.y)&&H.map.setSize(n.x,n.y);let $=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();V.isPointLight!==!0&&H.updateMatrices(V,b);let J=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let at=0;at<$;at++){let wt=H.getCamera(at);if(V.isPointLight){let q=H.camera,lt=H.matrix,yt=V.distance||q.far;yt!==q.far&&(q.far=yt,q.updateProjectionMatrix()),Hr.setFromMatrixPosition(V.matrixWorld),q.position.copy(Hr),Ic.copy(q.position),Ic.add(Gg[at]),q.up.copy(Vg[at]),q.lookAt(Ic),q.updateMatrixWorld(),lt.makeTranslation(-Hr.x,-Hr.y,-Hr.z),Gu.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Gu,q.coordinateSystem,q.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)s.setRenderTarget(H.map,at),s.clear();else{at===0&&(s.setRenderTarget(H.map),s.clear());let q=H.getViewport(at);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),L.viewport(a)}i=H.getFrustum(at),_(v,b,wt,V,J,this.type)}H.isPointLightShadow!==!0&&this.type===zs&&y(H,b),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(P,R,D)};function y(w,v){let b=t.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ie(n.x,n.y,{format:Un,type:ke}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(v,null,b,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(v,null,b,f,x,null)}function E(w,v,b,P){let R=null,D=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)R=D;else if(R=b.isPointLight===!0?l:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let L=R.uuid,F=v.uuid,C=c[L];C===void 0&&(C={},c[L]=C);let B=C[F];B===void 0&&(B=R.clone(),C[F]=B,v.addEventListener("dispose",T)),R=B}if(R.visible=v.visible,R.wireframe=v.wireframe,P===zs?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:u[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let L=s.properties.get(R);L.light=b}return R}function _(w,v,b,P,R,D){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&D===zs)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let C=t.update(w),B=w.material;if(Array.isArray(B)){let V=C.groups;for(let H=0,it=V.length;H<it;H++){let W=V[H],$=B[W.materialIndex];if($&&$.visible){let J=E(w,$,P,D);w.onBeforeShadow(s,w,v,b,C,J,W),s.renderBufferDirect(b,null,C,J,w,W),w.onAfterShadow(s,w,v,b,C,J,W)}}}else if(B.visible){let V=E(w,B,P,D);w.onBeforeShadow(s,w,v,b,C,V,null),s.renderBufferDirect(b,null,C,V,w,null),w.onAfterShadow(s,w,v,b,C,V,null)}}let F=w.children;for(let C=0,B=F.length;C<B;C++)_(F[C],v,b,P,R,D)}function T(w){w.target.removeEventListener("dispose",T);for(let b in c){let P=c[b],R=w.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function Xg(s,t){function e(){let N=!1,j=new Ce,Z=null,gt=new Ce(0,0,0,0);return{setMask:function(ht){Z!==ht&&!N&&(s.colorMask(ht,ht,ht,ht),Z=ht)},setLocked:function(ht){N=ht},setClear:function(ht,pt,Dt,$t,rt){rt===!0&&(ht*=$t,pt*=$t,Dt*=$t),j.set(ht,pt,Dt,$t),gt.equals(j)===!1&&(s.clearColor(ht,pt,Dt,$t),gt.copy(j))},reset:function(){N=!1,Z=null,gt.set(-1,0,0,0)}}}function i(){let N=!1,j=!1,Z=null,gt=null,ht=null;return{setReversed:function(pt){if(j!==pt){let Dt=t.get("EXT_clip_control");pt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),j=pt;let $t=ht;ht=null,this.setClear($t)}},getReversed:function(){return j},setTest:function(pt){pt?ut(s.DEPTH_TEST):Nt(s.DEPTH_TEST)},setMask:function(pt){Z!==pt&&!N&&(s.depthMask(pt),Z=pt)},setFunc:function(pt){if(j&&(pt=xu[pt]),gt!==pt){switch(pt){case Ia:s.depthFunc(s.NEVER);break;case Da:s.depthFunc(s.ALWAYS);break;case La:s.depthFunc(s.LESS);break;case Ts:s.depthFunc(s.LEQUAL);break;case Na:s.depthFunc(s.EQUAL);break;case Ua:s.depthFunc(s.GEQUAL);break;case Fa:s.depthFunc(s.GREATER);break;case Oa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}gt=pt}},setLocked:function(pt){N=pt},setClear:function(pt){ht!==pt&&(ht=pt,j&&(pt=1-pt),s.clearDepth(pt))},reset:function(){N=!1,Z=null,gt=null,ht=null,j=!1}}}function n(){let N=!1,j=null,Z=null,gt=null,ht=null,pt=null,Dt=null,$t=null,rt=null;return{setTest:function(Ft){N||(Ft?ut(s.STENCIL_TEST):Nt(s.STENCIL_TEST))},setMask:function(Ft){j!==Ft&&!N&&(s.stencilMask(Ft),j=Ft)},setFunc:function(Ft,Kt,Mt){(Z!==Ft||gt!==Kt||ht!==Mt)&&(s.stencilFunc(Ft,Kt,Mt),Z=Ft,gt=Kt,ht=Mt)},setOp:function(Ft,Kt,Mt){(pt!==Ft||Dt!==Kt||$t!==Mt)&&(s.stencilOp(Ft,Kt,Mt),pt=Ft,Dt=Kt,$t=Mt)},setLocked:function(Ft){N=Ft},setClear:function(Ft){rt!==Ft&&(s.clearStencil(Ft),rt=Ft)},reset:function(){N=!1,j=null,Z=null,gt=null,ht=null,pt=null,Dt=null,$t=null,rt=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,y=null,E=null,_=null,T=null,w=null,v=null,b=new Lt(0,0,0),P=0,R=!1,D=null,L=null,F=null,C=null,B=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,it=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=it>=1):W.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=it>=2);let $=null,J={},at=s.getParameter(s.SCISSOR_BOX),wt=s.getParameter(s.VIEWPORT),q=new Ce().fromArray(at),lt=new Ce().fromArray(wt);function yt(N,j,Z,gt){let ht=new Uint8Array(4),pt=s.createTexture();s.bindTexture(N,pt),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Dt=0;Dt<Z;Dt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(j,0,s.RGBA,1,1,gt,0,s.RGBA,s.UNSIGNED_BYTE,ht):s.texImage2D(j+Dt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ht);return pt}let bt={};bt[s.TEXTURE_2D]=yt(s.TEXTURE_2D,s.TEXTURE_2D,1),bt[s.TEXTURE_CUBE_MAP]=yt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[s.TEXTURE_2D_ARRAY]=yt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),bt[s.TEXTURE_3D]=yt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ut(s.DEPTH_TEST),a.setFunc(Ts),Me(!1),Jt(jl),ut(s.CULL_FACE),Ot(Ke);function ut(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function Nt(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function he(N,j){return d[N]!==j?(s.bindFramebuffer(N,j),d[N]=j,N===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=j),N===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=j),!0):!1}function Ut(N,j){let Z=p,gt=!1;if(N){Z=f.get(j),Z===void 0&&(Z=[],f.set(j,Z));let ht=N.textures;if(Z.length!==ht.length||Z[0]!==s.COLOR_ATTACHMENT0){for(let pt=0,Dt=ht.length;pt<Dt;pt++)Z[pt]=s.COLOR_ATTACHMENT0+pt;Z.length=ht.length,gt=!0}}else Z[0]!==s.BACK&&(Z[0]=s.BACK,gt=!0);gt&&s.drawBuffers(Z)}function Q(N){return x!==N?(s.useProgram(N),x=N,!0):!1}let _t={[Ci]:s.FUNC_ADD,[Vh]:s.FUNC_SUBTRACT,[Wh]:s.FUNC_REVERSE_SUBTRACT};_t[Xh]=s.MIN,_t[qh]=s.MAX;let mt={[es]:s.ZERO,[Yh]:s.ONE,[Zh]:s.SRC_COLOR,[ec]:s.SRC_ALPHA,[jh]:s.SRC_ALPHA_SATURATE,[wr]:s.DST_COLOR,[Tr]:s.DST_ALPHA,[Kh]:s.ONE_MINUS_SRC_COLOR,[ic]:s.ONE_MINUS_SRC_ALPHA,[$h]:s.ONE_MINUS_DST_COLOR,[Jh]:s.ONE_MINUS_DST_ALPHA,[Qh]:s.CONSTANT_COLOR,[tu]:s.ONE_MINUS_CONSTANT_COLOR,[eu]:s.CONSTANT_ALPHA,[iu]:s.ONE_MINUS_CONSTANT_ALPHA};function Ot(N,j,Z,gt,ht,pt,Dt,$t,rt,Ft){if(N===Ke){m===!0&&(Nt(s.BLEND),m=!1);return}if(m===!1&&(ut(s.BLEND),m=!0),N!==lo){if(N!==g||Ft!==R){if((y!==Ci||T!==Ci)&&(s.blendEquation(s.FUNC_ADD),y=Ci,T=Ci),Ft)switch(N){case Nn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case je:s.blendFunc(s.ONE,s.ONE);break;case Ql:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case tc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ht("WebGLState: Invalid blending: ",N);break}else switch(N){case Nn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case je:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ql:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tc:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",N);break}E=null,_=null,w=null,v=null,b.set(0,0,0),P=0,g=N,R=Ft}return}ht=ht||j,pt=pt||Z,Dt=Dt||gt,(j!==y||ht!==T)&&(s.blendEquationSeparate(_t[j],_t[ht]),y=j,T=ht),(Z!==E||gt!==_||pt!==w||Dt!==v)&&(s.blendFuncSeparate(mt[Z],mt[gt],mt[pt],mt[Dt]),E=Z,_=gt,w=pt,v=Dt),($t.equals(b)===!1||rt!==P)&&(s.blendColor($t.r,$t.g,$t.b,rt),b.copy($t),P=rt),g=N,R=!1}function kt(N,j){N.side===Ue?Nt(s.CULL_FACE):ut(s.CULL_FACE);let Z=N.side===Ne;j&&(Z=!Z),Me(Z),N.blending===Nn&&N.transparent===!1?Ot(Ke):Ot(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let gt=N.stencilWrite;o.setTest(gt),gt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Te(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ut(s.SAMPLE_ALPHA_TO_COVERAGE):Nt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Me(N){D!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),D=N)}function Jt(N){N!==Hh?(ut(s.CULL_FACE),N!==L&&(N===jl?s.cullFace(s.BACK):N===Gh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Nt(s.CULL_FACE),L=N}function Je(N){N!==F&&(H&&s.lineWidth(N),F=N)}function Te(N,j,Z){N?(ut(s.POLYGON_OFFSET_FILL),(C!==j||B!==Z)&&(C=j,B=Z,a.getReversed()&&(j=-j,Z=-Z),s.polygonOffset(j,Z))):Nt(s.POLYGON_OFFSET_FILL)}function Qe(N){N?ut(s.SCISSOR_TEST):Nt(s.SCISSOR_TEST)}function ti(N){N===void 0&&(N=s.TEXTURE0+V-1),$!==N&&(s.activeTexture(N),$=N)}function ei(N,j,Z){Z===void 0&&($===null?Z=s.TEXTURE0+V-1:Z=$);let gt=J[Z];gt===void 0&&(gt={type:void 0,texture:void 0},J[Z]=gt),(gt.type!==N||gt.texture!==j)&&($!==Z&&(s.activeTexture(Z),$=Z),s.bindTexture(N,j||bt[N]),gt.type=N,gt.texture=j)}function O(){let N=J[$];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ii(){try{s.compressedTexImage2D(...arguments)}catch(N){Ht("WebGLState:",N)}}function ge(){try{s.compressedTexImage3D(...arguments)}catch(N){Ht("WebGLState:",N)}}function xe(){try{s.texSubImage2D(...arguments)}catch(N){Ht("WebGLState:",N)}}function ft(){try{s.texSubImage3D(...arguments)}catch(N){Ht("WebGLState:",N)}}function we(){try{s.compressedTexSubImage2D(...arguments)}catch(N){Ht("WebGLState:",N)}}function It(){try{s.compressedTexSubImage3D(...arguments)}catch(N){Ht("WebGLState:",N)}}function zt(){try{s.texStorage2D(...arguments)}catch(N){Ht("WebGLState:",N)}}function A(){try{s.texStorage3D(...arguments)}catch(N){Ht("WebGLState:",N)}}function M(){try{s.texImage2D(...arguments)}catch(N){Ht("WebGLState:",N)}}function z(){try{s.texImage3D(...arguments)}catch(N){Ht("WebGLState:",N)}}function nt(N){return u[N]!==void 0?u[N]:s.getParameter(N)}function tt(N,j){u[N]!==j&&(s.pixelStorei(N,j),u[N]=j)}function ot(N){q.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),q.copy(N))}function dt(N){lt.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),lt.copy(N))}function Y(N,j){let Z=c.get(j);Z===void 0&&(Z=new WeakMap,c.set(j,Z));let gt=Z.get(N);gt===void 0&&(gt=s.getUniformBlockIndex(j,N.name),s.uniformBlockBinding(j,gt,gt),Z.set(N,gt))}function K(N,j,Z){let ht=c.get(j).get(N);l[ht]!==Z&&(s.bindBufferBase(s.UNIFORM_BUFFER,ht,Z),l[ht]=Z)}function ct(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},$=null,J={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,y=null,E=null,_=null,T=null,w=null,v=null,b=new Lt(0,0,0),P=0,R=!1,D=null,L=null,F=null,C=null,B=null,q.set(0,0,s.canvas.width,s.canvas.height),lt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ut,disable:Nt,bindFramebuffer:he,drawBuffers:Ut,useProgram:Q,setBlending:Ot,setMaterial:kt,setFlipSided:Me,setCullFace:Jt,setLineWidth:Je,setPolygonOffset:Te,setScissorTest:Qe,activeTexture:ti,bindTexture:ei,unbindTexture:O,compressedTexImage2D:ii,compressedTexImage3D:ge,texImage2D:M,texImage3D:z,pixelStorei:tt,getParameter:nt,updateUBOMapping:Y,uniformBlockBinding:K,texStorage2D:zt,texStorage3D:A,texSubImage2D:xe,texSubImage3D:ft,compressedTexSubImage2D:we,compressedTexSubImage3D:It,scissor:ot,viewport:dt,reset:ct}}function qg(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return m?new OffscreenCanvas(A,M):lr("canvas")}function y(A,M,z){let nt=1,tt=zt(A);if((tt.width>z||tt.height>z)&&(nt=z/Math.max(tt.width,tt.height)),nt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ot=Math.floor(nt*tt.width),dt=Math.floor(nt*tt.height);d===void 0&&(d=g(ot,dt));let Y=M?g(ot,dt):d;return Y.width=ot,Y.height=dt,Y.getContext("2d").drawImage(A,0,0,ot,dt),Bt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ot+"x"+dt+")."),Y}else return"data"in A&&Bt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),A;return A}function E(A){return A.generateMipmaps}function _(A){s.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(A,M,z,nt,tt,ot=!1){if(A!==null){if(s[A]!==void 0)return s[A];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let dt;nt&&(dt=t.get("EXT_texture_norm16"),dt||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=M;if(M===s.RED&&(z===s.FLOAT&&(Y=s.R32F),z===s.HALF_FLOAT&&(Y=s.R16F),z===s.UNSIGNED_BYTE&&(Y=s.R8),z===s.UNSIGNED_SHORT&&dt&&(Y=dt.R16_EXT),z===s.SHORT&&dt&&(Y=dt.R16_SNORM_EXT)),M===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(Y=s.R8UI),z===s.UNSIGNED_SHORT&&(Y=s.R16UI),z===s.UNSIGNED_INT&&(Y=s.R32UI),z===s.BYTE&&(Y=s.R8I),z===s.SHORT&&(Y=s.R16I),z===s.INT&&(Y=s.R32I)),M===s.RG&&(z===s.FLOAT&&(Y=s.RG32F),z===s.HALF_FLOAT&&(Y=s.RG16F),z===s.UNSIGNED_BYTE&&(Y=s.RG8),z===s.UNSIGNED_SHORT&&dt&&(Y=dt.RG16_EXT),z===s.SHORT&&dt&&(Y=dt.RG16_SNORM_EXT)),M===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(Y=s.RG8UI),z===s.UNSIGNED_SHORT&&(Y=s.RG16UI),z===s.UNSIGNED_INT&&(Y=s.RG32UI),z===s.BYTE&&(Y=s.RG8I),z===s.SHORT&&(Y=s.RG16I),z===s.INT&&(Y=s.RG32I)),M===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),z===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),z===s.UNSIGNED_INT&&(Y=s.RGB32UI),z===s.BYTE&&(Y=s.RGB8I),z===s.SHORT&&(Y=s.RGB16I),z===s.INT&&(Y=s.RGB32I)),M===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),z===s.UNSIGNED_INT&&(Y=s.RGBA32UI),z===s.BYTE&&(Y=s.RGBA8I),z===s.SHORT&&(Y=s.RGBA16I),z===s.INT&&(Y=s.RGBA32I)),M===s.RGB&&(z===s.UNSIGNED_SHORT&&dt&&(Y=dt.RGB16_EXT),z===s.SHORT&&dt&&(Y=dt.RGB16_SNORM_EXT),z===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),z===s.UNSIGNED_INT_10F_11F_11F_REV&&(Y=s.R11F_G11F_B10F)),M===s.RGBA){let K=ot?or:Qt.getTransfer(tt);z===s.FLOAT&&(Y=s.RGBA32F),z===s.HALF_FLOAT&&(Y=s.RGBA16F),z===s.UNSIGNED_BYTE&&(Y=K===ue?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT&&dt&&(Y=dt.RGBA16_EXT),z===s.SHORT&&dt&&(Y=dt.RGBA16_SNORM_EXT),z===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function v(A,M){let z;return A?M===null||M===Bi||M===mn?z=s.DEPTH24_STENCIL8:M===zi?z=s.DEPTH32F_STENCIL8:M===Hs&&(z=s.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Bi||M===mn?z=s.DEPTH_COMPONENT24:M===zi?z=s.DEPTH_COMPONENT32F:M===Hs&&(z=s.DEPTH_COMPONENT16),z}function b(A,M){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==Le&&A.minFilter!==ui?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function P(A){let M=new WeakRef(A);i.get(A).__ref=M,p.add(M),x.register(A,M,M)}function R(A){let M=i.get(A).__ref;M!==void 0&&(p.delete(M),x.unregister(M))}function D(A){F(A.target)}function L(A){C(A.target)}function F(A){A.removeEventListener("dispose",D),R(A),V(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function C(A){A.removeEventListener("dispose",L),R(A),it(A)}function B(){for(let A of p){let M=A.deref();M!==void 0&&(M.isRenderTarget===!0?C(M):F(M))}p.clear(),u.clear()}function V(A){let M=i.get(A);if(M.__webglInit===void 0)return;let z=A.source,nt=f.get(z);if(nt){let tt=nt[M.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&H(A),Object.keys(nt).length===0&&f.delete(z)}i.remove(A)}function H(A){let M=i.get(A);s.deleteTexture(M.__webglTexture);let z=A.source,nt=f.get(z);delete nt[M.__cacheKey],a.memory.textures--}function it(A){let M=i.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();let z=A.depthTexture;if(z&&z.renderTarget===A&&F(z),A.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(M.__webglFramebuffer[tt]))for(let ot=0;ot<M.__webglFramebuffer[tt].length;ot++)s.deleteFramebuffer(M.__webglFramebuffer[tt][ot]);else s.deleteFramebuffer(M.__webglFramebuffer[tt]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[tt])}else{if(Array.isArray(M.__webglFramebuffer))for(let tt=0;tt<M.__webglFramebuffer.length;tt++)s.deleteFramebuffer(M.__webglFramebuffer[tt]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let tt=0;tt<M.__webglColorRenderbuffer.length;tt++)M.__webglColorRenderbuffer[tt]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[tt]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let nt=A.textures;for(let tt=0,ot=nt.length;tt<ot;tt++){let dt=i.get(nt[tt]);dt.__webglTexture&&(s.deleteTexture(dt.__webglTexture),a.memory.textures--),i.remove(nt[tt])}i.remove(A)}let W=0;function $(){W=0}function J(){return W}function at(A){W=A}function wt(){let A=W;return A>=n.maxTextures&&Bt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+n.maxTextures),W+=1,A}function q(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function lt(A,M){let z=i.get(A);if(A.isVideoTexture&&we(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&z.__version!==A.version){let nt=A.image;if(nt===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{kt(z,A,M);return}}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+M)}function yt(A,M){let z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){kt(z,A,M);return}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+M)}function bt(A,M){let z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){kt(z,A,M);return}e.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+M)}function ut(A,M){let z=i.get(A);if(A.version>0&&z.__version!==A.version){Me(z,A,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+M)}let Nt={[Ai]:s.REPEAT,[Xi]:s.CLAMP_TO_EDGE,[Ba]:s.MIRRORED_REPEAT},he={[Le]:s.NEAREST,[ru]:s.NEAREST_MIPMAP_NEAREST,[Lr]:s.NEAREST_MIPMAP_LINEAR,[ui]:s.LINEAR,[uo]:s.LINEAR_MIPMAP_NEAREST,[pn]:s.LINEAR_MIPMAP_LINEAR},Ut={[cu]:s.NEVER,[pc]:s.ALWAYS,[hu]:s.LESS,[dc]:s.LEQUAL,[uu]:s.EQUAL,[fc]:s.GEQUAL,[du]:s.GREATER,[fu]:s.NOTEQUAL};function Q(A,M){if(M.type===zi&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===ui||M.magFilter===uo||M.magFilter===Lr||M.magFilter===pn||M.minFilter===ui||M.minFilter===uo||M.minFilter===Lr||M.minFilter===pn)&&Bt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,Nt[M.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,Nt[M.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,Nt[M.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,he[M.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,he[M.minFilter]),M.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Ut[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Le||M.minFilter!==Lr&&M.minFilter!==pn||M.type===zi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,n.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function _t(A,M){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",D),P(M));let nt=M.source,tt=f.get(nt);tt===void 0&&(tt={},f.set(nt,tt));let ot=q(M);if(ot!==A.__cacheKey){tt[ot]===void 0&&(tt[ot]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,z=!0),tt[ot].usedTimes++;let dt=tt[A.__cacheKey];dt!==void 0&&(tt[A.__cacheKey].usedTimes--,dt.usedTimes===0&&H(M)),A.__cacheKey=ot,A.__webglTexture=tt[ot].texture}return z}function mt(A,M,z){return Math.floor(Math.floor(A/z)/M)}function Ot(A,M,z,nt){let ot=A.updateRanges;if(ot.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,z,nt,M.data);else{ot.sort((N,j)=>N.start-j.start);let dt=0;for(let N=1;N<ot.length;N++){let j=ot[dt],Z=ot[N],gt=j.start+j.count,ht=mt(Z.start,M.width,4),pt=mt(j.start,M.width,4);Z.start<=gt+1&&ht===pt&&mt(Z.start+Z.count-1,M.width,4)===ht?j.count=Math.max(j.count,Z.start+Z.count-j.start):(++dt,ot[dt]=Z)}ot.length=dt+1;let Y=e.getParameter(s.UNPACK_ROW_LENGTH),K=e.getParameter(s.UNPACK_SKIP_PIXELS),ct=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let N=0,j=ot.length;N<j;N++){let Z=ot[N],gt=Math.floor(Z.start/4),ht=Math.ceil(Z.count/4),pt=gt%M.width,Dt=Math.floor(gt/M.width),$t=ht,rt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(s.TEXTURE_2D,0,pt,Dt,$t,rt,z,nt,M.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Y),e.pixelStorei(s.UNPACK_SKIP_PIXELS,K),e.pixelStorei(s.UNPACK_SKIP_ROWS,ct)}}function kt(A,M,z){let nt=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(nt=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(nt=s.TEXTURE_3D);let tt=_t(A,M),ot=M.source;e.bindTexture(nt,A.__webglTexture,s.TEXTURE0+z);let dt=i.get(ot);if(ot.version!==dt.__version||tt===!0){if(e.activeTexture(s.TEXTURE0+z),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let rt=Qt.getPrimaries(Qt.workingColorSpace),Ft=M.colorSpace===gn?null:Qt.getPrimaries(M.colorSpace),Kt=M.colorSpace===gn||rt===Ft?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt)}e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment);let K=y(M.image,!1,n.maxTextureSize);K=It(M,K);let ct=r.convert(M.format,M.colorSpace),N=r.convert(M.type),j=w(M.internalFormat,ct,N,M.normalized,M.colorSpace,M.isVideoTexture);Q(nt,M);let Z,gt=M.mipmaps,ht=M.isVideoTexture!==!0,pt=dt.__version===void 0||tt===!0,Dt=ot.dataReady,$t=b(M,K);if(M.isDepthTexture)j=v(M.format===ki,M.type),pt&&(ht?e.texStorage2D(s.TEXTURE_2D,1,j,K.width,K.height):e.texImage2D(s.TEXTURE_2D,0,j,K.width,K.height,0,ct,N,null));else if(M.isDataTexture)if(gt.length>0){ht&&pt&&e.texStorage2D(s.TEXTURE_2D,$t,j,gt[0].width,gt[0].height);for(let rt=0,Ft=gt.length;rt<Ft;rt++)Z=gt[rt],ht?Dt&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,Z.width,Z.height,ct,N,Z.data):e.texImage2D(s.TEXTURE_2D,rt,j,Z.width,Z.height,0,ct,N,Z.data);M.generateMipmaps=!1}else ht?(pt&&e.texStorage2D(s.TEXTURE_2D,$t,j,K.width,K.height),Dt&&Ot(M,K,ct,N)):e.texImage2D(s.TEXTURE_2D,0,j,K.width,K.height,0,ct,N,K.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ht&&pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,$t,j,gt[0].width,gt[0].height,K.depth);for(let rt=0,Ft=gt.length;rt<Ft;rt++)if(Z=gt[rt],M.format!==Ei)if(ct!==null)if(ht){if(Dt)if(M.layerUpdates.size>0){let Kt=Ec(Z.width,Z.height,M.format,M.type);for(let Mt of M.layerUpdates){let pe=Z.data.subarray(Mt*Kt/Z.data.BYTES_PER_ELEMENT,(Mt+1)*Kt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,Mt,Z.width,Z.height,1,ct,pe)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,0,Z.width,Z.height,K.depth,ct,Z.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,rt,j,Z.width,Z.height,K.depth,0,Z.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?Dt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,0,Z.width,Z.height,K.depth,ct,N,Z.data):e.texImage3D(s.TEXTURE_2D_ARRAY,rt,j,Z.width,Z.height,K.depth,0,ct,N,Z.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ht&&pt&&e.texStorage2D(s.TEXTURE_2D,$t,j,gt[0].width,gt[0].height);for(let rt=0,Ft=gt.length;rt<Ft;rt++)Z=gt[rt],M.format!==Ei?ct!==null?ht?Dt&&e.compressedTexSubImage2D(s.TEXTURE_2D,rt,0,0,Z.width,Z.height,ct,Z.data):e.compressedTexImage2D(s.TEXTURE_2D,rt,j,Z.width,Z.height,0,Z.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?Dt&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,Z.width,Z.height,ct,N,Z.data):e.texImage2D(s.TEXTURE_2D,rt,j,Z.width,Z.height,0,ct,N,Z.data)}else if(M.isDataArrayTexture)if(ht){if(pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,$t,j,K.width,K.height,K.depth),Dt)if(M.layerUpdates.size>0){let rt=Ec(K.width,K.height,M.format,M.type);for(let Ft of M.layerUpdates){let Kt=K.data.subarray(Ft*rt/K.data.BYTES_PER_ELEMENT,(Ft+1)*rt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ft,K.width,K.height,1,ct,N,Kt)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ct,N,K.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,j,K.width,K.height,K.depth,0,ct,N,K.data);else if(M.isData3DTexture)ht?(pt&&e.texStorage3D(s.TEXTURE_3D,$t,j,K.width,K.height,K.depth),Dt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ct,N,K.data)):e.texImage3D(s.TEXTURE_3D,0,j,K.width,K.height,K.depth,0,ct,N,K.data);else if(M.isFramebufferTexture){if(pt)if(ht)e.texStorage2D(s.TEXTURE_2D,$t,j,K.width,K.height);else{let rt=K.width,Ft=K.height;for(let Kt=0;Kt<$t;Kt++)e.texImage2D(s.TEXTURE_2D,Kt,j,rt,Ft,0,ct,N,null),rt>>=1,Ft>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in s){let rt=s.canvas;if(rt.hasAttribute("layoutsubtree")||rt.setAttribute("layoutsubtree","true"),K.parentNode!==rt){rt.appendChild(K),u.add(M),rt.onpaint=Ft=>{let Kt=Ft.changedElements;for(let Mt of u)Kt.includes(Mt.image)&&(Mt.needsUpdate=!0)},rt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,K);else{let Kt=s.RGBA,Mt=s.RGBA,pe=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Kt,Mt,pe,K)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(gt.length>0){if(ht&&pt){let rt=zt(gt[0]);e.texStorage2D(s.TEXTURE_2D,$t,j,rt.width,rt.height)}for(let rt=0,Ft=gt.length;rt<Ft;rt++)Z=gt[rt],ht?Dt&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,ct,N,Z):e.texImage2D(s.TEXTURE_2D,rt,j,ct,N,Z);M.generateMipmaps=!1}else if(ht){if(pt){let rt=zt(K);e.texStorage2D(s.TEXTURE_2D,$t,j,rt.width,rt.height)}Dt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ct,N,K)}else e.texImage2D(s.TEXTURE_2D,0,j,ct,N,K);E(M)&&M.mipmapsAutoUpdate===!0&&_(nt),dt.__version=ot.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Me(A,M,z){if(M.image.length!==6)return;let nt=_t(A,M),tt=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+z);let ot=i.get(tt);if(tt.version!==ot.__version||nt===!0){e.activeTexture(s.TEXTURE0+z);let dt=Qt.getPrimaries(Qt.workingColorSpace),Y=M.colorSpace===gn?null:Qt.getPrimaries(M.colorSpace),K=M.colorSpace===gn||dt===Y?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ct=M.isCompressedTexture||M.image[0].isCompressedTexture,N=M.image[0]&&M.image[0].isDataTexture,j=[];for(let Mt=0;Mt<6;Mt++)!ct&&!N?j[Mt]=y(M.image[Mt],!0,n.maxCubemapSize):j[Mt]=N?M.image[Mt].image:M.image[Mt],j[Mt]=It(M,j[Mt]);let Z=j[0],gt=r.convert(M.format,M.colorSpace),ht=r.convert(M.type),pt=w(M.internalFormat,gt,ht,M.normalized,M.colorSpace),Dt=M.isVideoTexture!==!0,$t=ot.__version===void 0||nt===!0,rt=tt.dataReady,Ft=b(M,Z);Q(s.TEXTURE_CUBE_MAP,M);let Kt;if(M.isDepthTexture){if(pt=v(M.format===ki,M.type),$t)if(Dt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,pt,Z.width,Z.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,pt,Z.width,Z.height,0,gt,ht,null)}else if(ct){Dt&&$t&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ft,pt,Z.width,Z.height);for(let Mt=0;Mt<6;Mt++){Kt=j[Mt].mipmaps;for(let pe=0;pe<Kt.length;pe++){let Xe=Kt[pe];M.format!==Ei?gt!==null?Dt?rt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,pe,0,0,Xe.width,Xe.height,gt,Xe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,pe,pt,Xe.width,Xe.height,0,Xe.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,pe,0,0,Xe.width,Xe.height,gt,ht,Xe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,pe,pt,Xe.width,Xe.height,0,gt,ht,Xe.data)}}}else{if(Kt=M.mipmaps,Dt&&$t){Kt.length>0&&Ft++;let Mt=zt(j[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ft,pt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(N){Dt?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,j[Mt].width,j[Mt].height,gt,ht,j[Mt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,pt,j[Mt].width,j[Mt].height,0,gt,ht,j[Mt].data);for(let pe=0;pe<Kt.length;pe++){let xn=Kt[pe].image[Mt].image;Dt?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,pe+1,0,0,xn.width,xn.height,gt,ht,xn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,pe+1,pt,xn.width,xn.height,0,gt,ht,xn.data)}}else{Dt?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,gt,ht,j[Mt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,pt,gt,ht,j[Mt]);for(let pe=0;pe<Kt.length;pe++){let Xe=Kt[pe];Dt?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,pe+1,0,0,gt,ht,Xe.image[Mt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,pe+1,pt,gt,ht,Xe.image[Mt])}}}E(M)&&M.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),ot.__version=tt.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Jt(A,M,z,nt,tt,ot){let dt=r.convert(z.format,z.colorSpace),Y=r.convert(z.type),K=w(z.internalFormat,dt,Y,z.normalized,z.colorSpace),ct=i.get(M),N=i.get(z);if(N.__renderTarget=M,!ct.__hasExternalTextures){let j=Math.max(1,M.width>>ot),Z=Math.max(1,M.height>>ot);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,ot,K,j,Z,M.depth,0,dt,Y,null):e.texImage2D(tt,ot,K,j,Z,0,dt,Y,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),ft(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,nt,tt,N.__webglTexture,0,xe(M)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,nt,tt,N.__webglTexture,ot),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Je(A,M,z){if(s.bindRenderbuffer(s.RENDERBUFFER,A),M.depthBuffer){let nt=M.depthTexture,tt=nt&&nt.isDepthTexture?nt.type:null,ot=v(M.stencilBuffer,tt),dt=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ft(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xe(M),ot,M.width,M.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,xe(M),ot,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,ot,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,dt,s.RENDERBUFFER,A)}else{let nt=M.textures;for(let tt=0;tt<nt.length;tt++){let ot=nt[tt],dt=r.convert(ot.format,ot.colorSpace),Y=r.convert(ot.type),K=w(ot.internalFormat,dt,Y,ot.normalized,ot.colorSpace);ft(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xe(M),K,M.width,M.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,xe(M),K,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,K,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Te(A,M,z){let nt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(M.depthTexture);tt.__renderTarget=M;let ot=nt?M.depthTexture.image[0]:M.depthTexture.image;(!tt.__webglTexture||ot.width!==M.width||ot.height!==M.height)&&(ot.width=M.width,ot.height=M.height,M.depthTexture.needsUpdate=!0),nt?ut(M.depthTexture,0):lt(M.depthTexture,0);let dt=tt.__webglTexture,Y=xe(M),K=nt?s.TEXTURE_CUBE_MAP_POSITIVE_X+z:s.TEXTURE_2D,ct=M.depthTexture.format===ki?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(M.depthTexture.format===un)ft(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ct,K,dt,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,ct,K,dt,0);else if(M.depthTexture.format===ki)ft(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ct,K,dt,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,ct,K,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(A){let M=i.get(A),z=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let nt=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),nt){let tt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,nt.removeEventListener("dispose",tt)};nt.addEventListener("dispose",tt),M.__depthDisposeCallback=tt}M.__boundDepthTexture=nt}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(z)for(let nt=0;nt<6;nt++)Te(M.__webglFramebuffer[nt],A,nt);else A.texture.mipmaps.length>0?Te(M.__webglFramebuffer[0],A,0):Te(M.__webglFramebuffer,A,0);else if(z){M.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[nt]),M.__webglDepthbuffer[nt]===void 0)M.__webglDepthbuffer[nt]=s.createRenderbuffer(),Je(M.__webglDepthbuffer[nt],A,!1);else{let tt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=M.__webglDepthbuffer[nt];s.bindRenderbuffer(s.RENDERBUFFER,ot),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,ot)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),Je(M.__webglDepthbuffer,A,!1);else{let tt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ot),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,ot)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ti(A,M,z){let nt=i.get(A);M!==void 0&&Jt(nt.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&Qe(A)}function ei(A){let M=A.texture,z=i.get(A),nt=i.get(M);A.addEventListener("dispose",L),P(A);let tt=A.textures,ot=A.isWebGLCubeRenderTarget===!0,dt=tt.length>1;if(dt||(nt.__webglTexture===void 0&&(nt.__webglTexture=s.createTexture()),nt.__version=M.version,a.memory.textures++),ot){z.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(M.mipmaps.length>0){z.__webglFramebuffer[Y]=[];for(let K=0;K<M.mipmaps.length;K++)z.__webglFramebuffer[Y][K]=s.createFramebuffer()}else z.__webglFramebuffer[Y]=s.createFramebuffer()}else{if(M.mipmaps.length>0){z.__webglFramebuffer=[];for(let Y=0;Y<M.mipmaps.length;Y++)z.__webglFramebuffer[Y]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(dt)for(let Y=0,K=tt.length;Y<K;Y++){let ct=i.get(tt[Y]);ct.__webglTexture===void 0&&(ct.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&ft(A)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Y=0;Y<tt.length;Y++){let K=tt[Y];z.__webglColorRenderbuffer[Y]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[Y]);let ct=r.convert(K.format,K.colorSpace),N=r.convert(K.type),j=w(K.internalFormat,ct,N,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),Z=xe(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Z,j,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Y,s.RENDERBUFFER,z.__webglColorRenderbuffer[Y])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),Je(z.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ot){e.bindTexture(s.TEXTURE_CUBE_MAP,nt.__webglTexture),Q(s.TEXTURE_CUBE_MAP,M);for(let Y=0;Y<6;Y++)if(M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)Jt(z.__webglFramebuffer[Y][K],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,K);else Jt(z.__webglFramebuffer[Y],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);E(M)?_(s.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let Y=0,K=tt.length;Y<K;Y++){let ct=tt[Y],N=i.get(ct),j=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(j=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(j,N.__webglTexture),Q(j,ct),Jt(z.__webglFramebuffer,A,ct,s.COLOR_ATTACHMENT0+Y,j,0),E(ct)&&_(j)}e.unbindTexture()}else{let Y=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Y=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Y,nt.__webglTexture),Q(Y,M),M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)Jt(z.__webglFramebuffer[K],A,M,s.COLOR_ATTACHMENT0,Y,K);else Jt(z.__webglFramebuffer,A,M,s.COLOR_ATTACHMENT0,Y,0);E(M)?_(Y):M.mipmaps.length>0&&s.texParameteri(Y,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Qe(A)}function O(A){let M=A.textures;for(let z=0,nt=M.length;z<nt;z++){let tt=M[z];if(E(tt)&&tt.mipmapsAutoUpdate===!0){let ot=T(A),dt=i.get(tt).__webglTexture;e.bindTexture(ot,dt),_(ot),e.unbindTexture()}}}let ii=[];function ge(A){if(A.samples>0){if(ft(A)===!1){let M=A.textures,z=A.width,nt=A.height,tt=s.COLOR_BUFFER_BIT,ot=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=i.get(A),Y=M.length>1;if(Y)for(let ct=0;ct<M.length;ct++)e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ct=0;ct<M.length;ct++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),Y){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,dt.__webglColorRenderbuffer[ct]);let N=i.get(M[ct]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,N,0)}s.blitFramebuffer(0,0,z,nt,0,0,z,nt,tt,s.NEAREST),l===!0&&(ii.length=0,ii.push(s.COLOR_ATTACHMENT0+ct),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&ii.push(ot),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ii))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Y)for(let ct=0;ct<M.length;ct++){e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,dt.__webglColorRenderbuffer[ct]);let N=i.get(M[ct]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.TEXTURE_2D,N,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let M=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function xe(A){return Math.min(n.maxSamples,A.samples)}function ft(A){let M=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function we(A){let M=a.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function It(A,M){let z=A.colorSpace,nt=A.format,tt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==ar&&z!==gn&&(Qt.getTransfer(z)===ue?(nt!==Ei||tt!==oi)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",z)),M}function zt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=wt,this.resetTextureUnits=$,this.getTextureUnits=J,this.setTextureUnits=at,this.setTexture2D=lt,this.setTexture2DArray=yt,this.setTexture3D=bt,this.setTextureCube=ut,this.rebindTextures=ti,this.setupRenderTarget=ei,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=Jt,this.useMultisampledRTT=ft,this.dispose=B}function Yg(s,t){function e(i,n=gn){let r,a=Qt.getTransfer(n);if(i===oi)return s.UNSIGNED_BYTE;if(i===po)return s.UNSIGNED_SHORT_4_4_4_4;if(i===mo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===oc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===lc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===rc)return s.BYTE;if(i===ac)return s.SHORT;if(i===Hs)return s.UNSIGNED_SHORT;if(i===fo)return s.INT;if(i===Bi)return s.UNSIGNED_INT;if(i===zi)return s.FLOAT;if(i===ke)return s.HALF_FLOAT;if(i===cc)return s.ALPHA;if(i===hc)return s.RGB;if(i===Ei)return s.RGBA;if(i===un)return s.DEPTH_COMPONENT;if(i===ki)return s.DEPTH_STENCIL;if(i===uc)return s.RED;if(i===go)return s.RED_INTEGER;if(i===Un)return s.RG;if(i===xo)return s.RG_INTEGER;if(i===vo)return s.RGBA_INTEGER;if(i===Nr||i===Ur||i===Fr||i===Or)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Or)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yo||i===_o||i===Mo||i===So)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_o)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Mo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===So)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bo||i===Eo||i===To||i===wo||i===Ao||i===Br||i===Ro)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===bo||i===Eo)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===To)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===wo)return r.COMPRESSED_R11_EAC;if(i===Ao)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Br)return r.COMPRESSED_RG11_EAC;if(i===Ro)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Co||i===Po||i===Io||i===Do||i===Lo||i===No||i===Uo||i===Fo||i===Oo||i===Bo||i===zo||i===ko||i===Ho||i===Go)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Co)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Po)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Io)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Do)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Lo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===No)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Uo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Oo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ko)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ho)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Go)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vo||i===Wo||i===Xo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Vo)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qo||i===Yo||i===zr||i===Zo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===qo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Yo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===zr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===mn?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var Zg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kg=`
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

}`,Bc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new vr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new le({vertexShader:Zg,fragmentShader:Kg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new st(new Ee(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zc=class extends qi{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new Bc,g={},y=e.getContextAttributes(),E=null,_=null,T=[],w=[],v=new Tt,b=null,P=null,R=new Ze;R.viewport=new Ce;let D=new Ze;D.viewport=new Ce;let L=[R,D],F=new ro,C=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let lt=T[q];return lt===void 0&&(lt=new Ps,T[q]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(q){let lt=T[q];return lt===void 0&&(lt=new Ps,T[q]=lt),lt.getGripSpace()},this.getHand=function(q){let lt=T[q];return lt===void 0&&(lt=new Ps,T[q]=lt),lt.getHandSpace()};function V(q){let lt=w.indexOf(q.inputSource);if(lt===-1)return;let yt=T[lt];yt!==void 0&&(yt.update(q.inputSource,q.frame,c||a),yt.dispatchEvent({type:q.type,data:q.inputSource}))}function H(){n.removeEventListener("select",V),n.removeEventListener("selectstart",V),n.removeEventListener("selectend",V),n.removeEventListener("squeeze",V),n.removeEventListener("squeezestart",V),n.removeEventListener("squeezeend",V),n.removeEventListener("end",H),n.removeEventListener("inputsourceschange",it);for(let q=0;q<T.length;q++){let lt=w[q];lt!==null&&(w[q]=null,T[q].disconnect(lt))}C=null,B=null,m.reset();for(let q in g)delete g[q];if(t.setRenderTarget(E),f=null,d=null,u=null,n=null,_=null,wt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(v.width,v.height,!1),P!==null){let q=P.camera;q.fov=P.fov,q.zoom=P.zoom,q.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(q){if(n=q,n!==null){if(E=t.getRenderTarget(),n.addEventListener("select",V),n.addEventListener("selectstart",V),n.addEventListener("selectend",V),n.addEventListener("squeeze",V),n.addEventListener("squeezestart",V),n.addEventListener("squeezeend",V),n.addEventListener("end",H),n.addEventListener("inputsourceschange",it),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,bt=null,ut=null;y.depth&&(ut=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=y.stencil?ki:un,bt=y.stencil?mn:Bi);let Nt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Nt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Ie(d.textureWidth,d.textureHeight,{format:Ei,type:oi,depthTexture:new Fi(d.textureWidth,d.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let yt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,yt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Ie(f.framebufferWidth,f.framebufferHeight,{format:Ei,type:oi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),wt.setContext(n),wt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function it(q){for(let lt=0;lt<q.removed.length;lt++){let yt=q.removed[lt],bt=w.indexOf(yt);bt>=0&&(w[bt]=null,T[bt].disconnect(yt))}for(let lt=0;lt<q.added.length;lt++){let yt=q.added[lt],bt=w.indexOf(yt);if(bt===-1){for(let Nt=0;Nt<T.length;Nt++)if(Nt>=w.length){w.push(yt),bt=Nt;break}else if(w[Nt]===null){w[Nt]=yt,bt=Nt;break}if(bt===-1)break}let ut=T[bt];ut&&ut.connect(yt)}}function W(q,lt){lt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(lt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(n===null)return;let lt=q.near,yt=q.far;m.texture!==null&&(m.depthNear>0&&(lt=m.depthNear),m.depthFar>0&&(yt=m.depthFar)),F.near=D.near=R.near=lt,F.far=D.far=R.far=yt,(C!==F.near||B!==F.far)&&(n.updateRenderState({depthNear:F.near,depthFar:F.far}),C=F.near,B=F.far),F.layers.mask=q.layers.mask|6,R.layers.mask=F.layers.mask&-5,D.layers.mask=F.layers.mask&-3;let bt=q.parent,ut=F.cameras;W(F,bt);for(let Nt=0;Nt<ut.length;Nt++)W(ut[Nt],bt);F.projectionMatrix.copy(R.projectionMatrix),F.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&q.isPerspectiveCamera&&(P={camera:q,fov:q.fov,zoom:q.zoom}),$(q,F,bt)};function $(q,lt,yt){yt===null?q.matrix.copy(lt.matrixWorld):(q.matrix.copy(yt.matrixWorld),q.matrix.invert(),q.matrix.multiply(lt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(lt.projectionMatrix),q.projectionMatrixInverse.copy(lt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Yn*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(q){return g[q]};let J=null;function at(q,lt){if(h=lt.getViewerPose(c||a),p=lt,h!==null){let yt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let bt=!1;yt.length!==F.cameras.length&&(F.cameras.length=0,bt=!0);for(let Ut=0;Ut<yt.length;Ut++){let Q=yt[Ut],_t=null;if(f!==null)_t=f.getViewport(Q);else{let Ot=u.getViewSubImage(d,Q);_t=Ot.viewport,Ut===0&&(t.setRenderTargetTextures(_,Ot.colorTexture,Ot.depthStencilTexture),t.setRenderTarget(_))}let mt=L[Ut];mt===void 0&&(mt=new Ze,mt.layers.enable(Ut),mt.viewport=new Ce,L[Ut]=mt),mt.matrix.fromArray(Q.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(Q.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(_t.x,_t.y,_t.width,_t.height),Ut===0&&(F.matrix.copy(mt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),bt===!0&&F.cameras.push(mt)}let ut=n.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Ut=u.getDepthInformation(yt[0]);Ut&&Ut.isValid&&Ut.texture&&m.init(Ut,n.renderState)}if(ut&&ut.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let Ut=0;Ut<yt.length;Ut++){let Q=yt[Ut].camera;if(Q){let _t=g[Q];_t||(_t=new vr,g[Q]=_t);let mt=u.getCameraImage(Q);_t.sourceTexture=mt}}}}for(let yt=0;yt<T.length;yt++){let bt=w[yt],ut=T[yt];bt!==null&&ut!==void 0&&ut.update(bt,lt,c||a)}J&&J(q,lt),lt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:lt}),p=null}let wt=new Vu;wt.setAnimationLoop(at),this.setAnimationLoop=function(q){J=q},this.dispose=function(){}}},Jg=new ne,Qu=new Gt;Qu.set(-1,0,0,0,1,0,0,0,1);function $g(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Mc(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,y,E,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,E):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ne&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ne&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),E=y.envMap,_=y.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(Jg.makeRotationFromEuler(_)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Qu),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,E){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=E*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ne&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function jg(s,t,e,i){let n={},r={};function a(y,E){let _=E.program;i.uniformBlockBinding(y,_,n[y.id])}function o(y,E){let _=n[y.id];_===void 0&&(p(y),_=l(y),n[y.id]=_,y.addEventListener("dispose",m));let T=E.program;i.updateUBOMapping(y,T);let w=t.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let E=s.createBuffer(),_=y.__size,T=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,_,T),s.bindBuffer(s.UNIFORM_BUFFER,null),E}function c(y){let E=n[y.id],_=y.uniforms,T=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let w=0,v=_.length;w<v;w++){let b=_[w];if(Array.isArray(b))for(let P=0,R=b.length;P<R;P++)h(b[P],w,P,T);else h(b,w,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,E,_,T){if(d(y,E,_,T)===!0){let w=y.__offset,v=y.value;if(Array.isArray(v)){let b=0;for(let P=0;P<v.length;P++){let R=v[P],D=x(R,!0);u(R,y.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,y.__data)}}function u(y,E,_){typeof y=="number"||typeof y=="boolean"?E[_]=y:y.isMatrix3?(E[_]=y.elements[0],E[_+1]=y.elements[1],E[_+2]=y.elements[2],E[_+3]=0,E[_+4]=y.elements[3],E[_+5]=y.elements[4],E[_+6]=y.elements[5],E[_+7]=0,E[_+8]=y.elements[6],E[_+9]=y.elements[7],E[_+10]=y.elements[8],E[_+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-_),_):y.toArray(E,_)}function d(y,E,_,T){let w=y.value,v=E+"_"+_;if(Array.isArray(w)){T[v]===void 0&&(T[v]=[]);let b=T[v],P=!1;for(let R=0;R<w.length;R++)f(w[R],b,R)===!0&&(P=!0);return P}return f(w,T,v)}function f(y,E,_){if(E[_]===void 0)return typeof y=="number"||typeof y=="boolean"?E[_]=y:ArrayBuffer.isView(y)?E[_]=y.slice():E[_]=y.clone(),!0;{let T=E[_];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return E[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function p(y){let E=y.uniforms,_=0,T=16;for(let v=0,b=E.length;v<b;v++){let P=Array.isArray(E[v])?E[v]:[E[v]];for(let R=0,D=P.length;R<D;R++){let L=P[R],F=Array.isArray(L.value)?L.value:[L.value],C=Array.isArray(E[v])||Array.isArray(L.value),B=_;for(let H=0,it=F.length;H<it;H++){let W=F[H],$=x(W,C),J=_%T,at=J%$.boundary,wt=J+at;_+=at,wt!==0&&T-wt<$.storage&&(_+=T-wt),H===0&&(B=_),_+=$.storage}let V=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new V((_-B)/Float32Array.BYTES_PER_ELEMENT),L.__offset=B}}let w=_%T;return w>0&&(_+=T-w),y.__size=_,y.__cache={},this}function x(y,E){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(y){let E=y.target;E.removeEventListener("dispose",m),s.deleteBuffer(n[E.id]),delete n[E.id],delete r[E.id]}function g(){for(let y in n)s.deleteBuffer(n[y]);n={},r={}}return{bind:a,update:o,dispose:g}}var Qg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ki=null;function tx(){return Ki===null&&(Ki=new An(Qg,16,16,Un,ke),Ki.name="DFG_LUT",Ki.minFilter=ui,Ki.magFilter=ui,Ki.wrapS=Xi,Ki.wrapT=Xi,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}var jo=class{constructor(t={}){let{canvas:e=pu(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=oi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=f,m=new Set([vo,xo,go]),g=new Set([oi,Bi,Hs,mn,po,mo]),y=new Uint32Array(4),E=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},T=null,w=null,v=[],b=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,L=null,F=null,C=null,B=null;this._outputColorSpace=Re;let V=0,H=0,it=null,W=-1,$=null,J=new Ce,at=new Ce,wt=null,q=new Lt(0),lt=0,yt=e.width,bt=e.height,ut=1,Nt=null,he=null,Ut=new Ce(0,0,yt,bt),Q=new Ce(0,0,yt,bt),_t=!1,mt=new Rn,Ot=new Va,kt=!1,Me=!1,Jt=new ne,Je=new I,Te=new Ce,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ti=!1;function ei(){return it===null?ut:1}let O=i;function ii(S,U){return e.getContext(S,U)}let ge,xe,ft,we,It,zt,A,M,z,nt,tt,ot,dt,Y,K,ct,N,j,Z,gt,ht,pt,Dt;try{let S={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ft,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),O===null){let U="webgl2";if(O=ii(U,S),O===null)throw ii(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(S){throw e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Ht("WebGLRenderer: "+S.message),S}function $t(){ge=new u0(O),ge.init(),ht=new Yg(O,ge),xe=new t0(O,ge,t,ht),ft=new Xg(O,ge),xe.reversedDepthBuffer&&d&&ft.buffers.depth.setReversed(!0),F=O.createFramebuffer(),C=O.createFramebuffer(),B=O.createFramebuffer(),we=new p0(O),It=new Ig,zt=new qg(O,ge,ft,It,xe,ht,we),A=new h0(R),M=new gf(O),pt=new jm(O,M),z=new d0(O,M,we,pt),nt=new g0(O,z,M,pt,we),j=new m0(O,xe,zt),K=new e0(It),tt=new Pg(R,A,ge,xe,pt,K),ot=new $g(R,It),dt=new Lg,Y=new zg(ge),N=new $m(R,A,ft,nt,p,l),ct=new Wg(R,nt,xe),Dt=new jg(O,we,xe,ft),Z=new Qm(O,ge,we),gt=new f0(O,ge,we),we.programs=tt.programs,R.capabilities=xe,R.extensions=ge,R.properties=It,R.renderLists=dt,R.shadowMap=ct,R.state=ft,R.info=we}x!==oi&&(P=new v0(x,e.width,e.height,o,n,r));let rt=new zc(R,O);this.xr=rt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let S=ge.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=ge.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(S){S!==void 0&&(ut=S,this.setSize(yt,bt,!1))},this.getSize=function(S){return S.set(yt,bt)},this.setSize=function(S,U,X=!0){if(rt.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=S,bt=U,e.width=Math.floor(S*ut),e.height=Math.floor(U*ut),X===!0&&(e.style.width=S+"px",e.style.height=U+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(yt*ut,bt*ut).floor()},this.setDrawingBufferSize=function(S,U,X){yt=S,bt=U,ut=X,e.width=Math.floor(S*X),e.height=Math.floor(U*X),this.setViewport(0,0,S,U)},this.setEffects=function(S){if(x===oi){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let U=0;U<S.length;U++)if(S[U].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(J)},this.getViewport=function(S){return S.copy(Ut)},this.setViewport=function(S,U,X,k){S.isVector4?Ut.set(S.x,S.y,S.z,S.w):Ut.set(S,U,X,k),ft.viewport(J.copy(Ut).multiplyScalar(ei()).round())},this.getScissor=function(S){return S.copy(Q)},this.setScissor=function(S,U,X,k){S.isVector4?Q.set(S.x,S.y,S.z,S.w):Q.set(S,U,X,k),ft.scissor(at.copy(Q).multiplyScalar(ei()).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(S){ft.setScissorTest(_t=S)},this.setOpaqueSort=function(S){Nt=S},this.setTransparentSort=function(S){he=S},this.getClearColor=function(S){return S.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,X=!0){let k=0;if(S){let G=!1;if(it!==null){let vt=it.texture.format;G=m.has(vt)}if(G){let vt=it.texture.type,At=g.has(vt),xt=N.getClearColor(),Et=N.getClearAlpha(),Pt=xt.r,Yt=xt.g,ee=xt.b;At?(y[0]=Pt,y[1]=Yt,y[2]=ee,y[3]=Et,O.clearBufferuiv(O.COLOR,0,y)):(E[0]=Pt,E[1]=Yt,E[2]=ee,E[3]=Et,O.clearBufferiv(O.COLOR,0,E))}else k|=O.COLOR_BUFFER_BIT}U&&(k|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(k|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&O.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),L=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),N.dispose(),dt.dispose(),Y.dispose(),zt.dispose(),It.dispose(),A.dispose(),nt.dispose(),z.dispose(),pt.dispose(),Dt.dispose(),tt.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Jc),rt.removeEventListener("sessionend",$c),zn.stop()};function Ft(S){S.preventDefault(),cr("WebGLRenderer: Context Lost."),D=!0}function Kt(){cr("WebGLRenderer: Context Restored."),D=!1;let S=we.autoReset,U=ct.enabled,X=ct.autoUpdate,k=ct.needsUpdate,G=ct.type;$t(),we.autoReset=S,ct.enabled=U,ct.autoUpdate=X,ct.needsUpdate=k,ct.type=G}function Mt(S){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function pe(S){let U=S.target;U.removeEventListener("dispose",pe),Xe(U)}function Xe(S){xn(S),It.remove(S)}function xn(S){let U=It.get(S).programs;U!==void 0&&(U.forEach(function(X){tt.releaseProgram(X)}),S.isShaderMaterial&&tt.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,X,k,G,vt){U===null&&(U=Qe);let At=G.isMesh&&G.matrixWorld.determinantAffine()<0,xt=ud(S,U,X,k,G);ft.setMaterial(k,At);let Et=X.index,Pt=1;if(k.wireframe===!0){if(Et=z.getWireframeAttribute(X),Et===void 0)return;Pt=2}let Yt=X.drawRange,ee=X.attributes.position,Rt=Yt.start*Pt,ie=(Yt.start+Yt.count)*Pt;vt!==null&&(Rt=Math.max(Rt,vt.start*Pt),ie=Math.min(ie,(vt.start+vt.count)*Pt)),Et!==null?(Rt=Math.max(Rt,0),ie=Math.min(ie,Et.count)):ee!=null&&(Rt=Math.max(Rt,0),ie=Math.min(ie,ee.count));let Fe=ie-Rt;if(Fe<0||Fe===1/0)return;pt.setup(G,k,xt,X,Et);let Se,ye=Z;if(Et!==null&&(Se=M.get(Et),ye=gt,ye.setIndex(Se)),G.isMesh)k.wireframe===!0?(ft.setLineWidth(k.wireframeLinewidth*ei()),ye.setMode(O.LINES)):ye.setMode(O.TRIANGLES);else if(G.isLine){let ni=k.linewidth;ni===void 0&&(ni=1),ft.setLineWidth(ni*ei()),G.isLineSegments?ye.setMode(O.LINES):G.isLineLoop?ye.setMode(O.LINE_LOOP):ye.setMode(O.LINE_STRIP)}else G.isPoints?ye.setMode(O.POINTS):G.isSprite&&ye.setMode(O.TRIANGLES);if(G.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))ye.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let ni=G._multiDrawStarts,Ct=G._multiDrawCounts,ci=G._multiDrawCount,fe=Et?M.get(Et).bytesPerElement:1,kn=It.get(k).currentProgram.getUniforms();for(let si=0;si<ci;si++)kn.setValue(O,"_gl_DrawID",si),ye.render(ni[si]/fe,Ct[si])}else if(G.isInstancedMesh)ye.renderInstances(Rt,Fe,G.count);else if(X.isInstancedBufferGeometry){let ni=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ct=Math.min(X.instanceCount,ni);ye.renderInstances(Rt,Fe,Ct)}else ye.render(Rt,Fe)};function Kc(S,U,X,k){L!==null&&S.isNodeMaterial&&L.setObject(k,S),kt===!0&&K.setState(S,X,!1),S.transparent===!0&&S.side===Ue&&S.forceSinglePass===!1?(S.side=Ne,S.needsUpdate=!0,Zs(S,U,k),S.side=Ln,S.needsUpdate=!0,Zs(S,U,k),S.side=Ue):Zs(S,U,k)}this.compile=function(S,U,X=null){X===null&&(X=S),L!==null&&L.renderStart(S,U,X),w=Y.get(X),w.init(U),b.push(w),X.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),S!==X&&S.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),w.setupLights(),L!==null&&L.updateLights(w.state.lightsArray),Me=this.localClippingEnabled,kt=K.init(this.clippingPlanes,Me),kt===!0&&K.setGlobalState(this.clippingPlanes,U),L!==null&&ct.render(w.state.shadowsArray,X,U);let k=new Set;return S.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let vt=G.material;if(vt)if(Array.isArray(vt))for(let At=0;At<vt.length;At++){let xt=vt[At];Kc(xt,X,U,G),k.add(xt)}else Kc(vt,X,U,G),k.add(vt)}),w=b.pop(),L!==null&&L.renderEnd(),k},this.compileAsync=function(S,U,X=null){let k=this.compile(S,U,X);return new Promise(G=>{function vt(){if(k.forEach(function(At){let Et=It.get(At).currentProgram;(Et===void 0||Et.isReady())&&k.delete(At)}),k.size===0){G(S);return}setTimeout(vt,10)}ge.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let xl=null;function cd(S){xl&&xl(S)}function Jc(){zn.stop()}function $c(){zn.start()}let zn=new Vu;zn.setAnimationLoop(cd),typeof self<"u"&&zn.setContext(self),this.setAnimationLoop=function(S){xl=S,rt.setAnimationLoop(S),S===null?zn.stop():zn.start()},rt.addEventListener("sessionstart",Jc),rt.addEventListener("sessionend",$c),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;L!==null&&L.renderStart(S,U);let X=rt.enabled===!0&&rt.isPresenting===!0,k=P!==null&&(it===null||X)&&P.begin(R,it);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(U),U=rt.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,U,it),w=Y.get(S,b.length),w.init(U),w.state.textureUnits=zt.getTextureUnits(),b.push(w),Jt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Ot.setFromArrayCamera(U):mt.setFromProjectionMatrix(Jt,wi,U.reversedDepth),Me=this.localClippingEnabled,kt=K.init(this.clippingPlanes,Me),T=dt.get(S,v.length),T.init(),v.push(T),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let At=R.xr.getDepthSensingMesh();At!==null&&vl(At,U,-1/0,R.sortObjects)}vl(S,U,0,R.sortObjects),T.finish(),L!==null&&L.updateLights(w.state.lightsArray),R.sortObjects===!0&&T.sort(Nt,he),ti=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,ti&&N.addToRenderList(T,S),this.info.autoReset===!0&&this.info.reset(),kt===!0&&K.beginShadows();let G=w.state.shadowsArray;if(ct.render(G,S,U),kt===!0&&K.endShadows(),(k&&P.hasRenderPass())===!1){let At=T.opaque,xt=T.transmissive;if(w.setupLights(),U.isArrayCamera){let Et=U.cameras;if(xt.length>0)for(let Pt=0,Yt=Et.length;Pt<Yt;Pt++){let ee=Et[Pt];Qc(At,xt,S,ee)}ti&&N.render(S);for(let Pt=0,Yt=Et.length;Pt<Yt;Pt++){let ee=Et[Pt];jc(T,S,ee,ee.viewport)}}else xt.length>0&&Qc(At,xt,S,U),ti&&N.render(S),jc(T,S,U)}it!==null&&H===0&&(zt.updateMultisampleRenderTarget(it),zt.updateRenderTargetMipmap(it)),k&&P.end(R),S.isScene===!0&&S.onAfterRender(R,S,U),pt.resetDefaultState(),W=-1,$=null,b.pop(),b.length>0?(w=b[b.length-1],zt.setTextureUnits(w.state.textureUnits),kt===!0&&K.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,L!==null&&L.renderEnd()};function vl(S,U,X,k){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)X=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)w.pushLight(S),S.castShadow&&w.pushShadow(S);else if(S.isSprite){let At=U.isArrayCamera?Ot:mt;if(!S.frustumCulled||S.intersectsFrustum(At)){k&&Te.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Jt);let xt=nt.update(S),Et=S.material;Et.visible&&T.push(S,xt,Et,X,Te.z,null,U)}}else if(S.isMesh||S.isLine||S.isPoints){let At=U.isArrayCamera?Ot:mt;if(!S.frustumCulled||S.intersectsFrustum(At)){let xt=nt.update(S),Et=S.material;if(k&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Te.copy(S.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Te.copy(xt.boundingSphere.center)),Te.applyMatrix4(S.matrixWorld).applyMatrix4(Jt)),Array.isArray(Et)){let Pt=xt.groups;for(let Yt=0,ee=Pt.length;Yt<ee;Yt++){let Rt=Pt[Yt],ie=Et[Rt.materialIndex];ie&&ie.visible&&T.push(S,xt,ie,X,Te.z,Rt,U)}}else Et.visible&&T.push(S,xt,Et,X,Te.z,null,U)}}}let vt=S.children;for(let At=0,xt=vt.length;At<xt;At++)vl(vt[At],U,X,k)}function jc(S,U,X,k){let{opaque:G,transmissive:vt,transparent:At}=S;w.setupLightsView(X),kt===!0&&K.setGlobalState(R.clippingPlanes,X),k&&ft.viewport(J.copy(k)),G.length>0&&ta(G,U,X),vt.length>0&&ta(vt,U,X),At.length>0&&ta(At,U,X),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Qc(S,U,X,k){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[k.id]===void 0){let Rt=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[k.id]=new Ie(1,1,{generateMipmaps:!0,type:Rt?ke:oi,minFilter:pn,samples:Math.max(4,xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qt.workingColorSpace})}let vt=w.state.transmissionRenderTarget[k.id],At=k.viewport||J;vt.setSize(At.z*R.transmissionResolutionScale,At.w*R.transmissionResolutionScale);let xt=R.getRenderTarget(),Et=R.getActiveCubeFace(),Pt=R.getActiveMipmapLevel();R.setRenderTarget(vt),R.getClearColor(q),lt=R.getClearAlpha(),lt<1&&R.setClearColor(16777215,.5),R.clear(),ti&&N.render(X);let Yt=R.toneMapping;R.toneMapping=Zi;let ee=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),w.setupLightsView(k),kt===!0&&K.setGlobalState(R.clippingPlanes,k),ta(S,X,k),zt.updateMultisampleRenderTarget(vt),zt.updateRenderTargetMipmap(vt),ge.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let ie=0,Fe=U.length;ie<Fe;ie++){let Se=U[ie],{object:ye,geometry:ni,material:Ct,group:ci}=Se;if(Ct.side===Ue&&ye.layers.test(k.layers)){let fe=Ct.side;Ct.side=Ne,Ct.needsUpdate=!0,th(ye,X,k,ni,Ct,ci),Ct.side=fe,Ct.needsUpdate=!0,Rt=!0}}Rt===!0&&(zt.updateMultisampleRenderTarget(vt),zt.updateRenderTargetMipmap(vt))}R.setRenderTarget(xt,Et,Pt),R.setClearColor(q,lt),ee!==void 0&&(k.viewport=ee),R.toneMapping=Yt}function ta(S,U,X){let k=U.isScene===!0?U.overrideMaterial:null;for(let G=0,vt=S.length;G<vt;G++){let At=S[G],{object:xt,geometry:Et,group:Pt}=At,Yt=At.material;Yt.allowOverride===!0&&k!==null&&(Yt=k),xt.layers.test(X.layers)&&th(xt,U,X,Et,Yt,Pt)}}function th(S,U,X,k,G,vt){L!==null&&G.isNodeMaterial&&L.setObject(S,G),S.onBeforeRender(R,U,X,k,G,vt),S.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),G.onBeforeRender(R,U,X,k,S,vt),G.transparent===!0&&G.side===Ue&&G.forceSinglePass===!1?(G.side=Ne,G.needsUpdate=!0,R.renderBufferDirect(X,U,k,G,S,vt),G.side=Ln,G.needsUpdate=!0,R.renderBufferDirect(X,U,k,G,S,vt),G.side=Ue):R.renderBufferDirect(X,U,k,G,S,vt),S.onAfterRender(R,U,X,k,G,vt)}function eh(S){let U=0;for(let X of S)X.texture!==null&&U++;return U}function Zs(S,U,X){U.isScene!==!0&&(U=Qe);let k=It.get(S),G=w.state.lights,vt=w.state.shadowsArray,At=G.state.version,xt=tt.getParameters(S,G.state,vt,U,X,w.state.lightProbeGridArray),Et=tt.getProgramCacheKey(xt),Pt=k.programs;k.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?U.environment:null,k.fog=U.fog;let Yt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;k.envMap=A.get(S.envMap||k.environment,Yt),k.envMapRotation=k.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Pt===void 0&&(S.addEventListener("dispose",pe),Pt=new Map,k.programs=Pt,k.programVariants=new Map);let ee=Pt.get(Et);if(ee!==void 0){if(k.currentProgram===ee&&k.lightsStateVersion===At)return nh(S,xt),ee}else xt.uniforms=tt.getUniforms(S),L!==null&&S.isNodeMaterial&&L.build(S,X,xt),S.onBeforeCompile(xt,R),ee=tt.acquireProgram(xt,Et),Pt.set(Et,ee),k.uniforms=xt.uniforms;let Rt=k.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Rt.clippingPlanes=K.uniform),nh(S,xt),k.needsLights=fd(S),k.lightsStateVersion=At,k.needsLights&&(Rt.ambientLightColor.value=G.state.ambient,Rt.lightProbe.value=G.state.probe,Rt.sunLights.value=G.state.sun,Rt.sunLightShadows.value=G.state.sunShadow,Rt.directionalLights.value=G.state.directional,Rt.directionalLightShadows.value=G.state.directionalShadow,Rt.spotLights.value=G.state.spot,Rt.spotLightShadows.value=G.state.spotShadow,Rt.rectAreaLights.value=G.state.rectArea,Rt.ltc_1.value=G.state.rectAreaLTC1,Rt.ltc_2.value=G.state.rectAreaLTC2,Rt.pointLights.value=G.state.point,Rt.pointLightShadows.value=G.state.pointShadow,Rt.hemisphereLights.value=G.state.hemi,Rt.sunShadowMatrix.value=G.state.sunShadowMatrix,Rt.sunShadowCascade.value=G.state.sunShadowCascade,Rt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Rt.spotLightMatrix.value=G.state.spotLightMatrix,Rt.spotLightMap.value=G.state.spotLightMap,Rt.pointShadowMatrix.value=G.state.pointShadowMatrix),k.numLightProbeGrids=eh(w.state.lightProbeGridArray),k.currentProgram=ee,k.uniformsList=null,ee}function hd(S,U,X,k,G){let vt=It.get(S),At=vt.currentProgram.id+","+k+","+G,xt=vt.programVariants.get(At);return xt===void 0?(xt=Zs(S,U,X),vt.programVariants.set(At,xt)):(vt.currentProgram=xt,vt.uniformsList=null,vt.outputColorSpace=k,vt.toneMapping=G),xt}function ih(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=Gs.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function nh(S,U){let X=It.get(S);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function ud(S,U,X,k,G){U.isScene!==!0&&(U=Qe),zt.resetTextureUnits();let vt=U.fog,At=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?U.environment:null,xt=it===null?R.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Qt.workingColorSpace,Et=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Pt=A.get(k.envMap||At,Et),Yt=k.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ee=!!X.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Rt=!!X.morphAttributes.position,ie=!!X.morphAttributes.normal,Fe=!!X.morphAttributes.color,Se=Zi;k.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Se=R.toneMapping);let ye=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ni=ye!==void 0?ye.length:0,Ct=It.get(k),ci=w.state.lights;if(kt===!0&&(Me===!0||S!==$)){let Pe=S===$&&k.id===W;K.setState(k,S,Pe)}let fe=!1,kn=!1;k.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==ci.state.version||G.isBatchedMesh&&Ct.batching===!1||!G.isBatchedMesh&&Ct.batching===!0||G.isBatchedMesh&&Ct.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ct.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ct.instancing===!1||!G.isInstancedMesh&&Ct.instancing===!0||G.isSkinnedMesh&&Ct.skinning===!1||!G.isSkinnedMesh&&Ct.skinning===!0||G.isInstancedMesh&&Ct.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ct.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ct.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ct.instancingMorph===!1&&G.morphTexture!==null||Ct.envMap!==Pt||k.fog===!0&&Ct.fog!==vt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==K.numPlanes||Ct.numIntersection!==K.numIntersection)||Ct.vertexAlphas!==Yt||Ct.vertexTangents!==ee||Ct.morphTargets!==Rt||Ct.morphNormals!==ie||Ct.morphColors!==Fe||Ct.morphTargetsCount!==ni||Ct.numLightProbeGrids!==eh(w.state.lightProbeGridArray)?fe=!0:(Ct.outputColorSpace!==xt||Ct.toneMapping!==Se)&&(kn=!0):(fe=!0,Ct.__version=k.version);let si=Ct.currentProgram;(fe===!0||kn===!0)&&(si=kn===!0?hd(k,U,G,xt,Se):Zs(k,U,G),L&&k.isNodeMaterial&&L.onUpdateProgram(k,si,Ct));let ea=!1,vn=!1,Hn=!1,oe=si.getUniforms(),$e=Ct.uniforms;if(ft.useProgram(si.program)&&(ea=!0,vn=!0,Hn=!0),k.id!==W&&(W=k.id,vn=!0),ea||$!==S){ft.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),oe.setValue(O,"projectionMatrix",S.projectionMatrix),oe.setValue(O,"viewMatrix",S.matrixWorldInverse);let qe=oe.map.cameraPosition;qe!==void 0&&qe.setValue(O,Je.setFromMatrixPosition(S.matrixWorld)),xe.logarithmicDepthBuffer&&oe.setValue(O,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&oe.setValue(O,"isOrthographic",S.isOrthographicCamera===!0),$!==S&&($=S,vn=!0,Hn=!0)}if(Ct.needsLights&&(ci.state.sunShadowMap.length>0&&oe.setValue(O,"sunShadowMap",ci.state.sunShadowMap,zt),ci.state.directionalShadowMap.length>0&&oe.setValue(O,"directionalShadowMap",ci.state.directionalShadowMap,zt),ci.state.spotShadowMap.length>0&&oe.setValue(O,"spotShadowMap",ci.state.spotShadowMap,zt),ci.state.pointShadowMap.length>0&&oe.setValue(O,"pointShadowMap",ci.state.pointShadowMap,zt)),G.isSkinnedMesh){oe.setOptional(O,G,"bindMatrix"),oe.setOptional(O,G,"bindMatrixInverse");let Pe=G.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),oe.setValue(O,"boneTexture",Pe.boneTexture,zt))}G.isBatchedMesh&&(oe.setOptional(O,G,"batchingTexture"),oe.setValue(O,"batchingTexture",G._matricesTexture,zt),oe.setOptional(O,G,"batchingIdTexture"),oe.setValue(O,"batchingIdTexture",G._indirectTexture,zt),oe.setOptional(O,G,"batchingColorTexture"),G._colorsTexture!==null&&oe.setValue(O,"batchingColorTexture",G._colorsTexture,zt));let Pi=X.morphAttributes;if((Pi.position!==void 0||Pi.normal!==void 0||Pi.color!==void 0)&&j.update(G,X,si),(vn||Ct.receiveShadow!==G.receiveShadow)&&(Ct.receiveShadow=G.receiveShadow,oe.setValue(O,"receiveShadow",G.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&U.environment!==null&&($e.envMapIntensity.value=U.environmentIntensity),$e.dfgLUT!==void 0&&($e.dfgLUT.value=tx()),vn){if(oe.setValue(O,"toneMappingExposure",R.toneMappingExposure),Ct.needsLights&&dd($e,Hn),vt&&k.fog===!0&&ot.refreshFogUniforms($e,vt),ot.refreshMaterialUniforms($e,k,ut,bt,w.state.transmissionRenderTarget[S.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let Pe=_,qe=0;for(let nn of w.state.lightProbeGridArray)nn.texture!==null&&(Pe.textures[qe]=nn.texture,Pe.min[qe]=nn.boundingBox.min,Pe.max[qe]=nn.boundingBox.max,Pe.resolution[qe]=nn.resolution,qe++);for(let nn in Pe)Pe[nn].length=qe;$e.probesSH.value=Pe.textures,$e.probesMin.value=Pe.min,$e.probesMax.value=Pe.max,$e.probesResolution.value=Pe.resolution}Gs.upload(O,ih(Ct),$e,zt)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Gs.upload(O,ih(Ct),$e,zt),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&oe.setValue(O,"center",G.center),oe.setValue(O,"modelViewMatrix",G.modelViewMatrix),oe.setValue(O,"normalMatrix",G.normalMatrix),oe.setValue(O,"modelMatrix",G.matrixWorld),k.uniformsGroups!==void 0){let Pe=k.uniformsGroups;for(let qe=0,nn=Pe.length;qe<nn;qe++){let rh=Pe[qe];Dt.update(rh,si),Dt.bind(rh,si)}}return si}function dd(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.sunLights.needsUpdate=U,S.sunLightShadows.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function fd(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(S,U,X){let k=It.get(S);k.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),It.get(S.texture).__webglTexture=U,It.get(S.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:X,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,U){let X=It.get(S);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,X=0){it=S,V=U,H=X;let k=null,G=!1,vt=!1;if(S){let xt=It.get(S);if(xt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(O.FRAMEBUFFER,xt.__webglFramebuffer),J.copy(S.viewport),at.copy(S.scissor),wt=S.scissorTest,ft.viewport(J),ft.scissor(at),ft.setScissorTest(wt),W=-1;return}else if(xt.__webglFramebuffer===void 0)zt.setupRenderTarget(S);else if(xt.__hasExternalTextures)zt.rebindTextures(S,It.get(S.texture).__webglTexture,It.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Yt=S.depthTexture;if(xt.__boundDepthTexture!==Yt){if(Yt!==null&&It.has(Yt)&&(S.width!==Yt.image.width||S.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(S)}}let Et=S.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(vt=!0);let Pt=It.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Pt[U])?k=Pt[U][X]:k=Pt[U],G=!0):S.samples>0&&zt.useMultisampledRTT(S)===!1?k=It.get(S).__webglMultisampledFramebuffer:Array.isArray(Pt)?k=Pt[X]:k=Pt,J.copy(S.viewport),at.copy(S.scissor),wt=S.scissorTest}else J.copy(Ut).multiplyScalar(ut).floor(),at.copy(Q).multiplyScalar(ut).floor(),wt=_t;if(X!==0&&(k=F),ft.bindFramebuffer(O.FRAMEBUFFER,k)&&ft.drawBuffers(S,k),ft.viewport(J),ft.scissor(at),ft.setScissorTest(wt),G){let xt=It.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,xt.__webglTexture,X)}else if(vt){let xt=U;for(let Et=0;Et<S.textures.length;Et++){let Pt=It.get(S.textures[Et]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Et,Pt.__webglTexture,X,xt)}}else if(S!==null&&X!==0){let xt=It.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xt.__webglTexture,X)}W=-1};function sh(S){let U=It.get(S);return(U.__readFormat!==S.format||U.__readType!==S.type)&&(U.__readFormat=S.format,U.__readType=S.type,U.__formatReadable=xe.textureFormatReadable(S.format),U.__typeReadable=xe.textureTypeReadable(S.type)),U}this.readRenderTargetPixels=function(S,U,X,k,G,vt,At,xt=0){if(!(S&&S.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=It.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&At!==void 0&&(Et=Et[At],Array.isArray(Et)&&(Et=Et[0])),Et){ft.bindFramebuffer(O.FRAMEBUFFER,Et);try{let Pt=S.textures[xt],Yt=Pt.format,ee=Pt.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+xt);let Rt=sh(Pt);if(Rt.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Rt.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-k&&X>=0&&X<=S.height-G&&O.readPixels(U,X,k,G,ht.convert(Yt),ht.convert(ee),vt)}finally{let Pt=it!==null?It.get(it).__webglFramebuffer:null;ft.bindFramebuffer(O.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(S,U,X,k,G,vt,At,xt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=It.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&At!==void 0&&(Et=Et[At],Array.isArray(Et)&&(Et=Et[0])),Et)if(U>=0&&U<=S.width-k&&X>=0&&X<=S.height-G){ft.bindFramebuffer(O.FRAMEBUFFER,Et);let Pt=S.textures[xt],Yt=Pt.format,ee=Pt.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+xt);let Rt=sh(Pt);if(Rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ie=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ie),O.bufferData(O.PIXEL_PACK_BUFFER,vt.byteLength,O.STREAM_READ),O.readPixels(U,X,k,G,ht.convert(Yt),ht.convert(ee),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Fe=it!==null?It.get(it).__webglFramebuffer:null;ft.bindFramebuffer(O.FRAMEBUFFER,Fe);let Se=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await gu(O,Se,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ie),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,vt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ie),O.deleteSync(Se),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,U=null,X=0){let k=Math.pow(2,-X),G=Math.floor(S.image.width*k),vt=Math.floor(S.image.height*k),At=U!==null?U.x:0,xt=U!==null?U.y:0;zt.setTexture2D(S,0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,At,xt,G,vt),ft.unbindTexture()},this.copyTextureToTexture=function(S,U,X=null,k=null,G=0,vt=0){let At,xt,Et,Pt,Yt,ee,Rt,ie,Fe,Se=S.isCompressedTexture?S.mipmaps[vt]:S.image;if(X!==null)At=X.max.x-X.min.x,xt=X.max.y-X.min.y,Et=X.isBox3?X.max.z-X.min.z:1,Pt=X.min.x,Yt=X.min.y,ee=X.isBox3?X.min.z:0;else{let oe=Math.pow(2,-G);At=Math.floor(Se.width*oe),xt=Math.floor(Se.height*oe),S.isDataArrayTexture?Et=Se.depth:S.isData3DTexture?Et=Math.floor(Se.depth*oe):Et=1,Pt=0,Yt=0,ee=0}k!==null?(Rt=k.x,ie=k.y,Fe=k.z):(Rt=0,ie=0,Fe=0);let ye=ht.convert(U.format),ni=ht.convert(U.type),Ct;U.isData3DTexture?(zt.setTexture3D(U,0),Ct=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(zt.setTexture2DArray(U,0),Ct=O.TEXTURE_2D_ARRAY):(zt.setTexture2D(U,0),Ct=O.TEXTURE_2D),ft.activeTexture(O.TEXTURE0),ft.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),ft.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ft.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let ci=ft.getParameter(O.UNPACK_ROW_LENGTH),fe=ft.getParameter(O.UNPACK_IMAGE_HEIGHT),kn=ft.getParameter(O.UNPACK_SKIP_PIXELS),si=ft.getParameter(O.UNPACK_SKIP_ROWS),ea=ft.getParameter(O.UNPACK_SKIP_IMAGES);ft.pixelStorei(O.UNPACK_ROW_LENGTH,Se.width),ft.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Se.height),ft.pixelStorei(O.UNPACK_SKIP_PIXELS,Pt),ft.pixelStorei(O.UNPACK_SKIP_ROWS,Yt),ft.pixelStorei(O.UNPACK_SKIP_IMAGES,ee);let vn=S.isDataArrayTexture||S.isData3DTexture,Hn=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){let oe=It.get(S),$e=It.get(U),Pi=It.get(oe.__renderTarget),Pe=It.get($e.__renderTarget);ft.bindFramebuffer(O.READ_FRAMEBUFFER,Pi.__webglFramebuffer),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let qe=0;qe<Et;qe++)vn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,It.get(S).__webglTexture,G,ee+qe),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,It.get(U).__webglTexture,vt,Fe+qe)),O.blitFramebuffer(Pt,Yt,Pt+At,Yt+xt,Rt,ie,Rt+At,ie+xt,O.DEPTH_BUFFER_BIT,O.NEAREST);ft.bindFramebuffer(O.READ_FRAMEBUFFER,null),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(G!==0||S.isRenderTargetTexture||It.has(S)){let oe=It.get(S),$e=It.get(U);ft.bindFramebuffer(O.READ_FRAMEBUFFER,C),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,B);for(let Pi=0;Pi<Et;Pi++)vn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,oe.__webglTexture,G,ee+Pi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,oe.__webglTexture,G),Hn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,$e.__webglTexture,vt,Fe+Pi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,$e.__webglTexture,vt),G!==0?O.blitFramebuffer(Pt,Yt,Pt+At,Yt+xt,Rt,ie,Rt+At,ie+xt,O.COLOR_BUFFER_BIT,O.NEAREST):Hn?O.copyTexSubImage3D(Ct,vt,Rt,ie,Fe+Pi,Pt,Yt,At,xt):O.copyTexSubImage2D(Ct,vt,Rt,ie,Pt,Yt,At,xt);ft.bindFramebuffer(O.READ_FRAMEBUFFER,null),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Hn?S.isDataTexture||S.isData3DTexture?O.texSubImage3D(Ct,vt,Rt,ie,Fe,At,xt,Et,ye,ni,Se.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Ct,vt,Rt,ie,Fe,At,xt,Et,ye,Se.data):O.texSubImage3D(Ct,vt,Rt,ie,Fe,At,xt,Et,ye,ni,Se):S.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,vt,Rt,ie,At,xt,ye,ni,Se.data):S.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,vt,Rt,ie,Se.width,Se.height,ye,Se.data):O.texSubImage2D(O.TEXTURE_2D,vt,Rt,ie,At,xt,ye,ni,Se);ft.pixelStorei(O.UNPACK_ROW_LENGTH,ci),ft.pixelStorei(O.UNPACK_IMAGE_HEIGHT,fe),ft.pixelStorei(O.UNPACK_SKIP_PIXELS,kn),ft.pixelStorei(O.UNPACK_SKIP_ROWS,si),ft.pixelStorei(O.UNPACK_SKIP_IMAGES,ea),vt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(Ct),ft.unbindTexture()},this.initRenderTarget=function(S){It.get(S).__webglFramebuffer===void 0&&zt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?zt.setTextureCube(S,0):S.isData3DTexture?zt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?zt.setTexture2DArray(S,0):zt.setTexture2D(S,0),ft.unbindTexture()},this.resetState=function(){V=0,H=0,it=null,ft.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};function il(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Xr(s,t,e=5,i=4){let n=il(t),r=new Float32Array(s*s),a=1,o=0;for(let l=0;l<e;l++){let c=i<<l,h=new Float32Array(c*c);for(let u=0;u<h.length;u++)h[u]=n();for(let u=0;u<s;u++){let d=u/s*c,f=Math.floor(d),p=d-f,x=p*p*(3-2*p);for(let m=0;m<s;m++){let g=m/s*c,y=Math.floor(g),E=g-y,_=E*E*(3-2*E),T=h[f%c*c+y%c],w=h[f%c*c+(y+1)%c],v=h[(f+1)%c*c+y%c],b=h[(f+1)%c*c+(y+1)%c];r[u*s+m]+=a*((T*(1-_)+w*_)*(1-x)+(v*(1-_)+b*_)*x)}}o+=a,a*=.5}for(let l=0;l<r.length;l++)r[l]/=o;return r}function ji(s){let t=document.createElement("canvas");return t.width=t.height=s,t}function ex(s,t,e){let i=ji(t),n=i.getContext("2d"),r=n.createImageData(t,t);for(let a=0;a<t;a++)for(let o=0;o<t;o++){let l=s[a*t+(o-1+t)%t],c=s[a*t+(o+1)%t],h=s[(a-1+t)%t*t+o],u=s[(a+1)%t*t+o],d=(l-c)*e,f=(h-u)*e,p=1,x=Math.hypot(d,f,p),m=(a*t+o)*4;r.data[m]=(d/x*.5+.5)*255,r.data[m+1]=(f/x*.5+.5)*255,r.data[m+2]=(p/x*.5+.5)*255,r.data[m+3]=255}return n.putImageData(r,0,0),i}function el(s,t=!0,e=1){let i=new Si(s);return i.wrapS=i.wrapT=Ai,i.repeat.set(e,e),i.anisotropy=8,t&&(i.colorSpace=Re),i}function $i(s,t,e,i=3){let n=Xr(s,t,6,4),r=Xr(s,t+99,4,16),a=ji(s),o=ji(s),l=a.getContext("2d"),c=o.getContext("2d"),h=l.createImageData(s,s),u=c.createImageData(s,s),d=new Float32Array(s*s),f=il(t+7);for(let p=0;p<s;p++)for(let x=0;x<s;x++){let m=p*s+x,g=e(x/s,p/s,n[m],r[m],f);h.data[m*4]=g.c[0],h.data[m*4+1]=g.c[1],h.data[m*4+2]=g.c[2],h.data[m*4+3]=255;let y=Math.max(0,Math.min(255,g.r*255));u.data[m*4]=u.data[m*4+1]=u.data[m*4+2]=y,u.data[m*4+3]=255,d[m]=g.h}return l.putImageData(h,0,0),c.putImageData(u,0,0),{map:el(a),normalMap:el(ex(d,s,i),!1),roughnessMap:el(o,!1)}}var He=s=>Math.max(0,Math.min(255,s)),Gi=(s,t,e)=>s+(t-s)*e;function td(){let s={};return s.concrete=$i(256,11,(t,e,i,n,r)=>{let a=105+i*70+(n-.5)*25+(r()-.5)*14,o=Math.max(0,i-.62)*120;return{c:[He(a-o),He(a-o*.9),He(a+4-o)],r:.75+n*.2,h:i+n*.3}}),s.asphalt=$i(512,23,(t,e,i,n,r)=>{let a=r()*30,o=38+a+n*18,l=i>.56?1:i>.52?(i-.52)/.04:0,c=Gi(o,22,l);return{c:[He(c),He(c+1),He(c+5)],r:Gi(.55+n*.2,.04,l),h:(1-l)*(a/30)*.6}},2.5),s.drywall=$i(256,31,(t,e,i,n,r)=>{let a=e>.72,o=a?[70,74,72]:[176,172,160],l=(i-.5)*30+(r()-.5)*6,c=a?0:Math.max(0,e-.45)*25*i;return o=o.map(h=>He(h+l-c)),Math.abs(e-.72)<.008&&(o=[40,40,40]),{c:o,r:a?.5:.85,h:i*.4+(Math.abs(e-.72)<.01?1:0)}},2),s.brick=$i(256,47,(t,e,i,n,r)=>{let l=Math.floor(e*12),c=l%2?.5/6:0,h=(t+c)*6%1,u=e*12%1,d=h<.05||u<.09,f=Math.floor((t+c)*6)*31+l*17,p=(Math.sin(f*12.9898)*43758.5453%1+1)%1,x=d?[92,88,82]:[Gi(110,150,p),Gi(48,66,p),Gi(36,46,p)];return x=x.map(m=>He(m+(i-.5)*40+(r()-.5)*10)),{c:x,r:d?.95:.8,h:d?0:.6+n*.4}},4),s.wood=$i(256,59,(t,e,i,n,r)=>{let o=Math.floor(t*5),l=t*5%1,c=(Math.sin(o*78.233)*43758.5453%1+1)%1,h=Math.sin(e*40+i*8+o*3)*.5+.5,u=[Gi(96,140,c)+h*22,Gi(62,90,c)+h*14,Gi(38,52,c)+h*8];return(l<.025||(e+o*.37)%1<.008)&&(u=[30,22,16]),u=u.map(d=>He(d+(r()-.5)*8)),{c:u,r:.42+h*.2,h:l<.025?0:.5+h*.3}},2),s.tiles=$i(256,71,(t,e,i,n,r)=>{let o=t*4%1,l=e*4%1,c=o<.04||l<.04,h=(Math.floor(t*4)+Math.floor(e*4))%2,u=c?[70,70,66]:h?[196,194,186]:[150,160,158];return u=u.map(d=>He(d+(i-.5)*30)),{c:u,r:c?.9:.18+n*.15,h:c?0:1}},4),s.marble=$i(512,83,(t,e,i,n,r)=>{let a=Math.abs(Math.sin((t+e)*9+i*14+n*3)),o=Math.pow(1-a,18),l=4,c=t*l%1<.006||e*l%1<.006,h=34+i*20,u=[h+o*90,h+o*86,h+4+o*80];return c&&(u=[18,18,18]),{c:u.map(He),r:.08+n*.08,h:c?0:1}},1),s.carpet=$i(256,97,(t,e,i,n,r)=>{let a=r(),o=52+a*26+i*14;return{c:[He(o*.55),He(o*.62),He(o*.85)],r:.98,h:a}},1.5),s.container=$i(256,113,(t,e,i,n,r)=>{let a=Math.sin(t*Math.PI*24),o=Math.max(0,i-.55)*4;return{c:[Gi(255,120,o)*.55+a*10,Gi(255,60,o)*.18+a*6,Gi(255,30,o)*.12].map(c=>He(c+(n-.5)*20)),r:.5+o*.4,h:a*.5+.5}},4),s.crate=$i(256,131,(t,e,i,n,r)=>{let l=e*4%1<.04,c=Math.sin(t*60+i*10)*.5+.5;return{c:(l?[28,20,12]:[130+c*30,96+c*22,58+c*10]).map(u=>He(u+(i-.5)*40)),r:.85,h:l?0:.6+c*.4}},3),s.camoTan=kc(141,[[120,104,78],[92,80,60],[140,124,96],[70,62,48]]),s.camoBlack=kc(151,[[40,42,44],[58,60,62],[30,30,32],[72,74,70]]),s.camoGreen=kc(161,[[74,82,60],[56,62,46],[96,100,76],[44,46,36]]),s.sky=(()=>{let t=ji(512),e=t.getContext("2d"),i=e.createLinearGradient(0,0,0,512);i.addColorStop(0,"#05070c"),i.addColorStop(.45,"#0b1220"),i.addColorStop(.75,"#1c2430"),i.addColorStop(1,"#2b2a2c"),e.fillStyle=i,e.fillRect(0,0,512,512);let n=new Si(t);return n.colorSpace=Re,n})(),s.flash=Hc([[0,"rgba(255,250,220,1)"],[.25,"rgba(255,200,90,0.9)"],[.6,"rgba(255,120,20,0.25)"],[1,"rgba(0,0,0,0)"]],!0),s.smoke=ix(),s.glow=Hc([[0,"rgba(255,255,255,1)"],[.3,"rgba(255,255,255,0.35)"],[1,"rgba(255,255,255,0)"]]),s.bulletHole=nx(),s.blood=sx(),s.scorch=Hc([[0,"rgba(0,0,0,0.95)"],[.5,"rgba(10,8,6,0.7)"],[1,"rgba(0,0,0,0)"]]),s.screen=rx(),s}function kc(s,t){let i=Xr(256,s,4,3),n=Xr(256,s+5,4,5),r=ji(256),a=r.getContext("2d"),o=a.createImageData(256,256),l=il(s);for(let c=0;c<256*256;c++){let h=0;i[c]>.55&&(h=1),n[c]>.58&&(h=2),i[c]<.38&&n[c]<.45&&(h=3);let u=t[h],d=(l()-.5)*12;o.data[c*4]=He(u[0]+d),o.data[c*4+1]=He(u[1]+d),o.data[c*4+2]=He(u[2]+d),o.data[c*4+3]=255}return a.putImageData(o,0,0),el(r,!0,2)}function Hc(s,t=!1){let e=ji(128),i=e.getContext("2d"),n=i.createRadialGradient(64,64,0,64,64,64);for(let[a,o]of s)n.addColorStop(a,o);if(i.fillStyle=n,i.fillRect(0,0,128,128),t){i.globalCompositeOperation="lighter";for(let a=0;a<6;a++){i.save(),i.translate(64,64),i.rotate(a/6*Math.PI*2+.3);let o=i.createLinearGradient(0,0,64,0);o.addColorStop(0,"rgba(255,220,150,0.9)"),o.addColorStop(1,"rgba(255,120,0,0)"),i.fillStyle=o,i.beginPath(),i.moveTo(0,-6),i.lineTo(60,0),i.lineTo(0,6),i.fill(),i.restore()}}let r=new Si(e);return r.colorSpace=Re,r}function ix(){let t=Xr(128,777,5,4),e=ji(128),i=e.getContext("2d"),n=i.createImageData(128,128);for(let a=0;a<128;a++)for(let o=0;o<128;o++){let l=a*128+o,c=Math.hypot(o-64,a-64)/64,h=Math.max(0,1-c)**1.5*(.4+t[l]*.9);n.data[l*4]=n.data[l*4+1]=n.data[l*4+2]=200+t[l]*55,n.data[l*4+3]=He(h*255)}i.putImageData(n,0,0);let r=new Si(e);return r.colorSpace=Re,r}function nx(){let s=ji(64),t=s.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"rgba(0,0,0,1)"),e.addColorStop(.18,"rgba(10,10,10,1)"),e.addColorStop(.3,"rgba(60,55,50,0.8)"),e.addColorStop(.6,"rgba(40,35,30,0.25)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),t.strokeStyle="rgba(20,20,20,0.6)";for(let n=0;n<7;n++){let r=Math.random()*Math.PI*2;t.beginPath(),t.moveTo(32,32),t.lineTo(32+Math.cos(r)*(12+Math.random()*14),32+Math.sin(r)*(12+Math.random()*14)),t.stroke()}let i=new Si(s);return i.colorSpace=Re,i}function sx(){let s=ji(128),t=s.getContext("2d"),e=il(5);for(let n=0;n<40;n++){let r=e()*Math.PI*2,a=e()*50;t.fillStyle=`rgba(${70+e()*40},0,0,${.5+e()*.5})`,t.beginPath(),t.arc(64+Math.cos(r)*a*e(),64+Math.sin(r)*a*e(),2+e()*14*(1-a/60),0,Math.PI*2),t.fill()}let i=new Si(s);return i.colorSpace=Re,i}function rx(){let s=ji(128),t=s.getContext("2d");t.fillStyle="#021a12",t.fillRect(0,0,128,128),t.fillStyle="#29ff9a",t.font="9px monospace";for(let i=0;i<14;i++)t.fillText(Math.random().toString(16).slice(2,18),4,10+i*9);let e=new Si(s);return e.colorSpace=Re,e}function nl(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new be;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=ed(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let p=ed(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function ed(s){let t,e,i,n=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new De(a,e,i),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let x=h.getComponent(d,p);o.setComponent(d+u,p,x)}}else a.set(h.array,l);l+=h.count*e}return n!==void 0&&(o.gpuType=n),o}var et={OUT:0,FLOOR:1,HARD:2,SOFT:3,BARRICADE:4,WINDOW:5,PROP:6,REINF:8,RUBBLE:9,WINOPEN:10,BOUND:11},ae=46,vi=35,ce=3.2,sl=[{name:"Garagem",x0:6,z0:4,x1:14,z1:11,floor:"concrete",light:16761466,li:30},{name:"Cativeiro",x0:16,z0:4,x1:26,z1:11,floor:"wood",light:16751184,li:0},{name:"Escrit\xF3rio",x0:28,z0:4,x1:37,z1:11,floor:"carpet",light:12572927,li:28},{name:"Corredor",x0:6,z0:13,x1:37,z1:14,floor:"wood",light:14217471,li:0},{name:"Dep\xF3sito",x0:6,z0:16,x1:14,z1:23,floor:"concrete",light:16767392,li:20},{name:"Recep\xE7\xE3o",x0:16,z0:16,x1:26,z1:23,floor:"marble",light:16769720,li:34},{name:"Cozinha",x0:28,z0:16,x1:37,z1:23,floor:"tiles",light:15269876,li:30}],ve={hostage:{x:21.5,z:7.5},extraction:{x0:1,z0:29,x1:5,z1:33},attackSpawn:[[20.5,31.5],[22.5,31.5],[24.5,31.5],[21.5,32.8],[23.5,32.8]],defendSpawn:[[19.5,9.5],[23.5,9.5],[19.5,5.5],[24.5,6.5],[21.5,10.5]],anchors:[[17.2,10.6,1,.2],[25.6,4.8,-1,.6],[33.5,10.5,0,1],[11.5,5.5,-1,.3],[21.5,17,0,1],[26,10.8,-.3,1],[16.8,4.8,1,.6],[30,22,0,-1],[8.5,22,1,-.5]],entries:[{name:"Porta principal",out:[21.5,26.5],in:[21.5,22]},{name:"Port\xE3o da garagem",out:[3,8.5],in:[7.5,8.5]},{name:"Porta da cozinha",out:[40.5,19.5],in:[36.5,19.5]},{name:"Janela do dep\xF3sito",out:[10.5,26.5],in:[10.5,22.5]},{name:"Janela do escrit\xF3rio",out:[41,7.5],in:[36.5,7.5]},{name:"Corredor oeste",out:[3,14],in:[7,14]}],breachWall:{x:15,z:7}},rl=class{constructor(){this.type=new Uint8Array(ae*vi),this.h=new Float32Array(ae*vi),this.hp=new Float32Array(ae*vi),this.roof=new Uint8Array(ae*vi),this.meshes=new Map,this.layout(),this.orig={type:this.type.slice(),h:this.h.slice(),hp:this.hp.slice()}}reset(){for(let t=0;t<this.type.length;t++){if(this.type[t]===this.orig.type[t]&&this.hp[t]===this.orig.hp[t])continue;let e=this.meshes.get(t);e&&(e.isMesh?(e.visible=!0,e.material=this.softMats):(e.planks.visible=!0,e.planks.children.forEach(i=>{i.visible=!0})))}this.type.set(this.orig.type),this.h.set(this.orig.h),this.hp.set(this.orig.hp),this.ceilingGroup&&(this.ceilingGroup.visible=!0)}idx(t,e){return e*ae+t}inb(t,e){return t>=0&&e>=0&&t<ae&&e<vi}get(t,e){return this.inb(t,e)?this.type[e*ae+t]:et.BOUND}set(t,e,i,n){let r=this.idx(t,e);this.type[r]=i,this.h[r]=n!==void 0?n:{[et.HARD]:ce,[et.SOFT]:ce,[et.REINF]:ce,[et.BARRICADE]:ce,[et.WINDOW]:ce,[et.BOUND]:4.5,[et.WINOPEN]:.9}[i]||0,(i===et.BARRICADE||i===et.WINDOW)&&(this.hp[r]=i===et.BARRICADE?260:120),i===et.SOFT&&(this.hp[r]=1)}rect(t,e,i,n,r,a){for(let o=e;o<=n;o++)for(let l=t;l<=i;l++)this.set(l,o,r,a)}layout(){this.rect(0,0,ae-1,vi-1,et.OUT);for(let e=0;e<ae;e++)this.set(e,0,et.BOUND),this.set(e,vi-1,et.BOUND);for(let e=0;e<vi;e++)this.set(0,e,et.BOUND),this.set(ae-1,e,et.BOUND);this.rect(5,3,38,24,et.FLOOR);for(let e=5;e<=38;e++)this.set(e,3,et.HARD),this.set(e,24,et.HARD);for(let e=3;e<=24;e++)this.set(5,e,et.HARD),this.set(38,e,et.HARD);for(let e=3;e<=24;e++)for(let i=5;i<=38;i++)this.roof[this.idx(i,e)]=1;for(let e=6;e<=37;e++)this.set(e,12,et.SOFT),this.set(e,15,et.SOFT);for(let e=4;e<=11;e++)this.set(15,e,et.SOFT),this.set(27,e,et.SOFT);for(let e=16;e<=23;e++)this.set(15,e,et.SOFT),this.set(27,e,et.SOFT);for(let[e,i]of[[15,12],[15,15],[27,12],[27,15]])this.set(e,i,et.HARD);for(let e=17;e<=25;e++)this.set(e,3,et.SOFT);for(let e=5;e<=10;e++)this.set(38,e,et.SOFT);this.set(21,24,et.BARRICADE),this.set(22,24,et.BARRICADE);for(let e=7;e<=9;e++)this.set(5,e,et.BARRICADE);this.set(38,19,et.BARRICADE),this.set(5,13,et.BARRICADE),this.set(5,14,et.BARRICADE),this.set(38,14,et.BARRICADE);for(let[e,i]of[[10,24],[32,3],[38,7],[17,24],[25,24],[33,24],[10,3],[21,3]])this.set(e,i,et.WINDOW);for(let[e,i]of[[10,12],[32,12],[10,15],[18,15],[24,15],[32,15],[15,19],[27,18],[27,8]])this.set(e,i,et.FLOOR);this.set(21,12,et.BARRICADE),this.set(22,12,et.BARRICADE),this.props=[];let t=(e,i,n,r,a,o)=>{this.rect(e,i,n,r,et.PROP,a),this.props.push({x0:e,z0:i,x1:n,z1:r,h:a,kind:o})};t(8,6,10,9,1.45,"car"),t(12,5,13,5,1,"crate"),t(13,10,13,10,1,"crate"),t(18,5,18,6,1,"crate"),t(25,10,25,10,1,"crate"),t(23,5,24,5,.8,"table"),t(30,6,31,6,2.1,"rack"),t(34,6,35,6,2.1,"rack"),t(30,9,31,9,.8,"desk"),t(34,9,35,9,.8,"desk"),t(8,17,8,20,2.2,"shelf"),t(12,17,12,21,2.2,"shelf"),t(7,22,8,22,1,"crate"),t(19,18,23,18,1.1,"counter"),t(17,21,17,21,ce,"pillar"),t(25,21,25,21,ce,"pillar"),t(23,22,24,22,.8,"sofa"),t(29,16,34,16,1,"kitchen"),t(31,20,33,20,1,"kitchen"),t(12,28,14,29,2.4,"van"),t(30,29,32,30,2.4,"van"),t(18,27,18,27,1,"barrier"),t(25,27,25,27,1,"barrier"),t(8,26,8,26,1,"barrier"),t(36,27,36,27,1,"barrier"),t(2,10,3,11,1.5,"dumpster"),t(41,16,41,17,1.5,"dumpster"),t(41,26,42,26,1,"crate"),t(6,30,6,30,1,"barrier")}isWalk(t,e){let i=this.get(t,e);return i===et.OUT||i===et.FLOOR||i===et.RUBBLE||i===et.WINOPEN}isBlockingAt(t,e){return!this.isWalk(Math.floor(t),Math.floor(e))}roomAt(t,e){for(let i of sl)if(t>=i.x0&&t<i.x1+1&&e>=i.z0&&e<i.z1+1)return i.name;return this.roof[this.idx(Math.floor(t)|0,Math.floor(e)|0)]?"Interior":"Exterior"}inExtraction(t,e){let i=ve.extraction;return t>=i.x0&&t<=i.x1+1&&e>=i.z0&&e<=i.z1+1}collide(t,e,i){let n=Math.floor(t),r=Math.floor(e);for(let a=r-1;a<=r+1;a++)for(let o=n-1;o<=n+1;o++){if(this.isWalk(o,a))continue;let l=Math.max(o,Math.min(t,o+1)),c=Math.max(a,Math.min(e,a+1)),h=t-l,u=e-c,d=h*h+u*u;if(d<i*i){let f=Math.sqrt(d)||1e-4;if(d===0){t+=.01;continue}t=l+h/f*i,e=c+u/f*i}}return[t,e]}ray(t,e,i,n,r,a,o,l){let c=Math.hypot(n,a),h=Math.floor(t),u=Math.floor(i),d=n>0?1:-1,f=a>0?1:-1,p=Math.abs(n)>1e-9?Math.abs(1/n):1/0,x=Math.abs(a)>1e-9?Math.abs(1/a):1/0,m=Math.abs(n)>1e-9?(n>0?h+1-t:t-h)*p:1/0,g=Math.abs(a)>1e-9?(a>0?u+1-i:i-u)*x:1/0,y=0,E=-1;for(let _=0;_<200;_++){let T=Math.min(m,g,o),w=this.inb(h,u)?u*ae+h:-1,v=w<0?5:this.h[w],b=e+r*y,P=e+r*T;if(r<0&&P<=0){let R=-e/r;if(v<=0||l&&l(h,u))return this._hit(R,t,e,i,n,r,a,0,1,0,h,u,"floor")}if(w>=0&&this.roof[w]&&r>0&&P>=ce){let R=(ce-e)/r;if(R>=y)return this._hit(R,t,e,i,n,r,a,0,-1,0,h,u,"ceiling")}if(v>0&&!(l&&l(h,u))){if(b<v&&E>=0)return this._hit(y,t,e,i,n,r,a,E===0?-d:0,0,E===1?-f:0,h,u,"wall");if(E<0&&b<v)return this._hit(0,t,e,i,n,r,a,0,1,0,h,u,"wall");if(P<v&&r<0){let R=(v-e)/r;return this._hit(R,t,e,i,n,r,a,0,1,0,h,u,"wall")}}if(T>=o||(y=T,m<g?(h+=d,m+=p,E=0):(u+=f,g+=x,E=1),c<1e-6))break}if(r<0){let _=-e/r;if(_<o)return this._hit(_,t,e,i,n,r,a,0,1,0,h,u,"floor")}return null}_hit(t,e,i,n,r,a,o,l,c,h,u,d,f){return{t,x:e+r*t,y:i+a*t,z:n+o*t,nx:l,ny:c,nz:h,cx:u,cz:d,kind:f,type:this.get(u,d)}}los(t,e,i,n,r,a){let o=n-t,l=r-e,c=a-i,h=Math.hypot(o,l,c);if(h<.01)return!0;let u=this.ray(t,e,i,o/h,l/h,c/h,h);return!u||u.t>=h-.05}walkable(t,e,i,n,r=.3){let a=Math.hypot(i-t,n-e),o=Math.ceil(a/.25);for(let l=0;l<=o;l++){let c=l/o,h=t+(i-t)*c,u=e+(n-e)*c;for(let[d,f]of[[r,0],[-r,0],[0,r],[0,-r],[r*.7,r*.7],[-r*.7,r*.7],[r*.7,-r*.7],[-r*.7,-r*.7]])if(!this.isWalk(Math.floor(h+d),Math.floor(u+f)))return!1}return!0}path(t,e,i,n,r={}){let a=this.idx(Math.floor(t),Math.floor(e)),o=this.idx(Math.floor(i),Math.floor(n));if(!this.passCost(o%ae,o/ae|0,r)){let v=-1,b=1e9,P=Math.floor(i),R=Math.floor(n);for(let D=R-3;D<=R+3;D++)for(let L=P-3;L<=P+3;L++)if(this.inb(L,D)&&this.isWalk(L,D)){let F=(L-P)**2+(D-R)**2;F<b&&(b=F,v=this.idx(L,D))}if(v<0)return null;o=v}let l=ae*vi,c=new Float32Array(l).fill(1/0),h=new Int32Array(l).fill(-1),u=new Uint8Array(l),d=[],f=(v,b)=>{d.push([b,v]);let P=d.length-1;for(;P>0;){let R=P-1>>1;if(d[R][0]<=d[P][0])break;[d[R],d[P]]=[d[P],d[R]],P=R}},p=()=>{let v=d[0],b=d.pop();if(d.length){d[0]=b;let P=0;for(;;){let R=2*P+1,D=R+1,L=P;if(R<d.length&&d[R][0]<d[L][0]&&(L=R),D<d.length&&d[D][0]<d[L][0]&&(L=D),L===P)break;[d[L],d[P]]=[d[P],d[L]],P=L}}return v},x=o%ae,m=o/ae|0;c[a]=0,f(a,0);let g=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]],y=!1;for(;d.length;){let[,v]=p();if(u[v])continue;if(u[v]=1,v===o){y=!0;break}let b=v%ae,P=v/ae|0;for(let[R,D,L]of g){let F=b+R,C=P+D;if(!this.inb(F,C))continue;let B=this.passCost(F,C,r);if(!B||R&&D&&(!this.isWalk(b+R,P)||!this.isWalk(b,P+D)))continue;let V=C*ae+F,H=c[v]+L*B;H<c[V]&&(c[V]=H,h[V]=v,f(V,H+Math.hypot(F-x,C-m)))}}if(!y)return null;let E=[];for(let v=o;v!==-1;v=h[v])E.push(v);E.reverse();let _=E.map(v=>({x:v%ae+.5,z:(v/ae|0)+.5,cell:v}));_.length&&(_[_.length-1]={x:i,z:n,cell:o},this.isWalk(Math.floor(i),Math.floor(n))||(_[_.length-1]={x:o%ae+.5,z:(o/ae|0)+.5,cell:o}));let T=[_[0]],w=0;for(;w<_.length-1;){let v=_.length-1;for(;v>w+1&&!(this.walkable(_[w].x,_[w].z,_[v].x,_[v].z,.32)&&!this.anyCost(_,w,v));)v--;T.push(_[v]),w=v}return T}anyCost(t,e,i){for(let n=e;n<=i;n++){let r=this.type[t[n].cell];if(r===et.BARRICADE||r===et.WINDOW||r===et.SOFT)return!0}return!1}passCost(t,e,i){let n=this.get(t,e),r=0;return n===et.OUT||n===et.FLOOR||n===et.RUBBLE?r=1:n===et.WINOPEN?r=2.5:(n===et.BARRICADE||n===et.WINDOW)&&i.breakable?r=n===et.WINDOW?7:5:n===et.SOFT&&i.breachSoft&&(r=4),r&&i.danger&&(r+=i.danger(t,e)),r}build(t,e,i){this.group=new Wt,this.ceilingGroup=new Wt,t.add(this.group),t.add(this.ceilingGroup);let n=[],r=[],a=[],o=(p,x)=>this.inb(p,x)&&this.roof[this.idx(p,x)]&&this.isInteriorCell(p,x);for(let p=0;p<vi;p++)for(let x=0;x<ae;x++){let m=this.get(x,p);if(m===et.HARD&&this.emitCell(x,p,ce,o,n,r,!0),m===et.BOUND){let g=new Xt(1,4.5,1);g.translate(x+.5,2.25,p+.5),Vi(g,2.6),a.push(g)}}let l=(p,x,m=!0)=>{if(!p.length)return null;let g=new st(nl(p),x);return g.castShadow=m,g.receiveShadow=!0,this.group.add(g),g};l(n,i.drywall),l(r,i.brick),l(a,i.container);for(let p=0;p<vi;p++)for(let x=0;x<ae;x++){let m=this.get(x,p);m===et.SOFT&&this.makeSoft(x,p,o,i),(m===et.BARRICADE||m===et.WINDOW)&&this.makeBarricade(x,p,i,o)}let c=new st(new Ee(ae,vi),i.asphalt);c.rotation.x=-Math.PI/2,c.position.set(ae/2,0,vi/2),c.receiveShadow=!0,i.asphalt.map.repeat.set(ae/6,vi/6),i.asphalt.normalMap.repeat.copy(i.asphalt.map.repeat),i.asphalt.roughnessMap.repeat.copy(i.asphalt.map.repeat),this.group.add(c);let h=new st(new Xt(36,.12,2),i.concrete);h.position.set(22,.06,26),h.receiveShadow=!0,Vi(h.geometry,2);let u=new st(new Ee(34,22),i.concrete);u.rotation.x=-Math.PI/2,u.position.set(22,.004,14),u.receiveShadow=!0,this.group.add(u);for(let p of sl){let x=p.x1-p.x0+1,m=p.z1-p.z0+1,g=new Ee(x,m);g.rotateX(-Math.PI/2),g.translate(p.x0+x/2,.01,p.z0+m/2),Vi(g,p.floor==="marble"?4:p.floor==="tiles"?2:2.5);let y=new st(g,i[p.floor]);y.receiveShadow=!0,this.group.add(y)}let d=new st(new Ee(34,22),i.ceiling);d.rotation.x=Math.PI/2,d.position.set(22,ce,14);let f=new st(new Xt(34.4,.25,22.4),i.roof);f.position.set(22,ce+.14,14),f.castShadow=!0,this.ceilingGroup.add(d,f);for(let[p,x,m,g]of[[22,2.9,34.6,.3],[22,25.1,34.6,.3],[4.9,14,.3,22.6],[39.1,14,.3,22.6]]){let y=new st(new Xt(m,.5,g),i.concrete);y.position.set(p,ce+.4,x),y.castShadow=!0,this.ceilingGroup.add(y)}return this.group}isInteriorCell(t,e){return t>5&&t<38&&e>3&&e<24}emitCell(t,e,i,n,r,a){let o=[[1,0],[-1,0],[0,1],[0,-1]];for(let[c,h]of o){let u=this.get(t+c,e+h);if(u===et.HARD||u===et.BOUND)continue;let d=new Ee(1,i),f=Math.atan2(c,h);d.rotateY(f),d.translate(t+.5+c*.5,i/2,e+.5+h*.5),Vi(d,3.2,!0),(n(t+c,e+h)?r:a).push(d)}let l=new Ee(1,1);l.rotateX(-Math.PI/2),l.translate(t+.5,i,e+.5),Vi(l,3.2),a.push(l)}makeSoft(t,e,i,n){let r=[[],[]],a=[[1,0],[-1,0],[0,1],[0,-1]];for(let[f,p]of a){let x=this.get(t+f,e+p);if(x===et.HARD||x===et.BOUND)continue;let m=new Ee(1,ce);m.rotateY(Math.atan2(f,p)),m.translate(t+.5+f*.5,ce/2,e+.5+p*.5),Vi(m,3.2,!0),r[i(t+f,e+p)?0:1].push(m)}let o=new Ee(1,1);o.rotateX(-Math.PI/2),o.translate(t+.5,ce,e+.5),Vi(o,3.2),r[1].push(o);let l=[],c=[],h=0;for(let f=0;f<2;f++){if(!r[f].length)continue;let p=nl(r[f]);l.push(p),c.push([h,p.index.count,f]),h+=p.index.count}let u=nl(l);u.clearGroups();for(let[f,p,x]of c)u.addGroup(f,p,x);this.softMats=[n.drywall,n.brick];let d=new st(u,this.softMats);d.castShadow=d.receiveShadow=!0,this.group.add(d),this.meshes.set(this.idx(t,e),d)}makeBarricade(t,e,i,n){let r=this.get(t,e),a=new Wt,l=this.get(t-1,e)!==et.FLOOR&&this.get(t-1,e)!==et.OUT&&this.get(t+1,e)!==et.FLOOR&&this.get(t+1,e)!==et.OUT?0:Math.PI/2,h=!n(t,e-1)||!n(t,e+1)||!n(t-1,e)||!n(t+1,e)?i.brick:i.drywall,u=r===et.WINDOW?2.2:2.3,d=new st(new Xt(1,ce-u,1),h);d.position.set(0,u+(ce-u)/2,0),Vi(d.geometry,3.2),d.castShadow=!0,a.add(d);let f=new Wt;if(r===et.WINDOW){let p=new st(new Xt(1,.9,1),h);p.position.y=.45,p.castShadow=!0,Vi(p.geometry,3.2),a.add(p);let x=new st(new Xt(1,1.3,.03),i.glass);x.position.y=1.55,f.add(x);for(let m=0;m<3;m++){let g=new st(new Xt(1.15,.16,.05),i.plank);g.position.set(0,1.15+m*.4,.08),g.rotation.z=(m-1)*.18+.05,g.castShadow=!0,f.add(g)}}else{for(let p=0;p<6;p++){let x=new st(new Xt(1.12,.2,.06),i.plank);x.position.set(0,.25+p*.37,p%2?.06:-.06),x.rotation.z=Math.sin(t*7+e*3+p*11)*.14,x.castShadow=!0,f.add(x)}for(let p of[-1,1]){let x=new st(new Xt(.12,2.3,.12),i.metalDark);x.position.set(p*.48,1.15,0),a.add(x)}}a.add(f),a.position.set(t+.5,0,e+.5),a.rotation.y=l,this.group.add(a),this.meshes.set(this.idx(t,e),{group:a,planks:f})}};function Vi(s,t,e=!1){let i=s.attributes.position,n=s.attributes.normal,r=s.attributes.uv;for(let a=0;a<i.count;a++){let o=i.getX(a),l=i.getY(a),c=i.getZ(a),h=Math.abs(n.getX(a)),u=Math.abs(n.getY(a)),d,f;u>.5?(d=o/t,f=c/t):h>.5?(d=c/t,f=e?l/ce:l/t):(d=o/t,f=e?l/ce:l/t),r.setXY(a,d,f)}r.needsUpdate=!0}var de=(s,t,e,i)=>new st(new Xt(s,t,e),i),On=(s,t,e,i,n=12)=>new st(new _e(s,t,e,n),i);function id(s){let t={};return t.gunMetal=new Vt({color:2763824,metalness:.8,roughness:.36}),t.gunPoly=new Vt({color:3356220,metalness:.15,roughness:.62}),t.gunTan=new Vt({color:9402970,metalness:.1,roughness:.7}),t.gunWorn=new Vt({color:3816253,metalness:.9,roughness:.3}),t.glassLens=new Yi({color:2241348,metalness:0,roughness:.05,transmission:.2,transparent:!0,opacity:.35}),t.reticleRed=new re({color:16722458,transparent:!0,opacity:.95,depthWrite:!1}),t.reticleHolo=new re({color:16726831,transparent:!0,opacity:.9,depthWrite:!1,side:Ue}),t.light=new re({color:16774368}),t.skin=new Vt({color:9068616,roughness:.6}),t.glove=new Vt({color:1973790,roughness:.8}),t.boot=new Vt({color:1578255,roughness:.7}),t.balaclava=new Vt({color:1315860,roughness:.95}),t.camoTan=new Vt({map:s.camoTan,roughness:.92}),t.camoBlack=new Vt({map:s.camoBlack,roughness:.92}),t.camoGreen=new Vt({map:s.camoGreen,roughness:.92}),t.plateTan=new Vt({color:7036229,roughness:.85}),t.plateBlack=new Vt({color:2303271,roughness:.85}),t.helmetTan=new Vt({color:5984832,roughness:.6,metalness:.1}),t.helmetBlack=new Vt({color:1908513,roughness:.55,metalness:.1}),t.visor=new Yi({color:1118481,metalness:.6,roughness:.05,clearcoat:1}),t.nvg=new Vt({color:1381653,metalness:.6,roughness:.4}),t.jeans=new Vt({color:2899546,roughness:.9}),t.shirt=new Vt({color:13222578,roughness:.9}),t.burlap=new Vt({color:9074003,roughness:1}),t.rope=new Vt({color:10521184,roughness:1}),t}function Gc(s,t,e,i={}){let n=t[s],r=new Wt,a=n.len,o=n.key==="SCAR"||s==="SCAR"?e.gunTan:e.gunPoly,l=new me,c=new me,h,u=(d,f,p,x,m=0,g=0,y=0)=>(d.position.set(f,p,x),d.rotation.set(m,g,y),d.castShadow=!0,r.add(d),d);if(n.type==="pistol")u(de(.03,.032,.19,e.gunWorn),0,.05,-.06),u(de(.028,.03,.17,e.gunPoly),0,.02,-.05),u(de(.028,.11,.045,e.gunPoly),0,-.04,.02,.22),u(de(.006,.01,.006,e.gunMetal),0,.071,-.145),u(de(.02,.01,.006,e.gunMetal),0,.071,.025),u(de(.022,.02,.03,e.gunPoly),0,0,-.02),h=u(de(.022,.09,.035,e.gunMetal),0,-.05,.025,.22),l.position.set(0,.05,-.16),c.position.set(0,.077,0);else{let d=a*.36;u(de(.05,.06,d,s==="SCAR"?e.gunTan:e.gunMetal),0,.03,-.02),u(de(.044,.045,d*.8,o),0,-.02,0);for(let m=0;m<9;m++)u(de(.03,.008,.012,e.gunMetal),0,.064,-.11+m*.022);let f=a*.3;if(n.type==="shotgun")u(On(.017,.017,a*.55,e.gunMetal),0,.035,-d/2-a*.27,Math.PI/2),u(On(.016,.016,a*.42,e.gunMetal),0,0,-d/2-a*.2,Math.PI/2),u(de(.05,.05,.16,o),0,.005,-d/2-.12);else if(!n.bullpup){u(de(.052,.056,f,s==="AK12"?e.gunPoly:o),0,.03,-d/2-f/2);for(let m=0;m<4;m++)u(de(.054,.006,.03,e.gunMetal),0,.06,-d/2-.03-m*.06);u(On(.011,.011,a*.22,e.gunMetal),0,.035,-d/2-f-a*.1,Math.PI/2),u(On(.016,.014,.06,e.gunMetal,8),0,.035,-d/2-f-a*.22,Math.PI/2)}if(n.bullpup&&(u(de(.06,.1,a*.9,e.gunPoly),0,0,-.02),u(de(.05,.02,a*.6,e.gunMetal),0,.055,-.04),u(On(.01,.01,.08,e.gunMetal),0,.02,-a*.5,Math.PI/2)),u(de(.035,.1,.045,e.gunPoly),0,-.07,.05,.3),u(de(.03,.035,.05,e.gunPoly),0,-.035,0),n.bullpup||(s==="AK12"||s==="SAIGA"?(u(de(.04,.07,.22,e.gunPoly),0,-.01,d/2+.12),u(de(.045,.11,.03,e.gunPoly),0,-.02,d/2+.23)):s==="VECTOR"?(u(de(.03,.04,.2,e.gunPoly),0,0,d/2+.1),u(de(.04,.1,.03,e.gunPoly),0,-.02,d/2+.2)):(u(On(.015,.015,.16,e.gunMetal),0,.02,d/2+.08,Math.PI/2),u(de(.045,.08,.15,s==="SCAR"?e.gunTan:e.gunPoly),0,0,d/2+.15),u(de(.048,.12,.025,e.gunPoly),0,-.01,d/2+.235))),n.type==="shotgun"&&!n.curved)h=new me,r.add(h);else if(n.bullpup)h=new me,r.add(h);else{let m=n.type==="dmr"?.1:n.type==="smg"?.14:.16;h=u(de(.026,m,n.type==="smg"?.03:.06,e.gunMetal),0,-.045-m/2,-.07,n.curved?-.35:-.1),s==="VECTOR"&&(h.position.z=0)}u(On(.012,.012,.09,e.gunMetal),.035,.03,-d/2-.1,Math.PI/2);let p=u(On(.011,.011,.004,e.light),.035,.03,-d/2-.147,Math.PI/2);p.castShadow=!1;let x=n.bullpup?.1:.075;if(n.optic==="holo"){u(de(.045,.006,.07,e.gunMetal),0,.068,-.03),u(de(.006,.05,.07,e.gunMetal),.022,.095,-.03),u(de(.006,.05,.07,e.gunMetal),-.022,.095,-.03),u(de(.045,.008,.07,e.gunMetal),0,.122,-.03);let m=new st(new fn(.0045,.0055,24),e.reticleHolo);m.position.set(0,.095,-.06),r.add(m);let g=new st(new Ns(9e-4,10),e.reticleHolo);g.position.set(0,.095,-.0605),r.add(g),u(de(.036,.04,.003,e.glassLens),0,.095,-.064),c.position.set(0,.095,0)}else if(n.optic==="reddot"||n.optic==="acog"){let m=n.optic==="acog"?.14:.06,g=n.optic==="acog"?.019:.018;u(de(.03,.02,.04,e.gunMetal),0,.075,-.03);let y=new st(new _e(g,g,m,16,1,!0),e.gunMetal);y.material=e.gunMetal,y.rotation.x=Math.PI/2,y.position.set(0,.098,-.03);let E=new st(new _e(g+.003,g+.003,m,16,1,!0),e.gunMetal);if(E.rotation.x=Math.PI/2,E.position.copy(y.position),y.material=e.gunMetal.clone(),y.material.side=Ne,r.add(y,E),n.optic==="acog"){let _=new st(new dn(.0012,.003,3),e.reticleRed);_.position.set(0,.0975,-.08),r.add(_);let T=de(.03,.03,.002,e.glassLens);T.position.set(0,.098,-.1),r.add(T)}else{let _=new st(new Ns(.0011,10),e.reticleRed);_.position.set(0,.098,-.055),r.add(_)}c.position.set(0,.098,0)}else u(de(.006,.03,.006,e.gunMetal),0,.085,-a*.6),u(new st(new Us(.008,.002,6,16),e.gunMetal),0,.085,0),c.position.set(0,.085,0);l.position.set(0,.035,-d/2-(n.bullpup?a*.55:f+a*.26)),n.type==="shotgun"&&(l.position.z=-d/2-a*.55)}return r.add(l,c),r.traverse(d=>{d.isMesh&&(d.receiveShadow=!i.view)}),{group:r,muzzle:l,sight:c,mag:h,magHome:h?h.position.clone():null}}function nd(s,t){let e=new Wt,i=(a,o,l,c)=>{let h=new I().subVectors(o,a),u=new st(new Be(l,h.length(),4,10),c);return u.position.copy(a).addScaledVector(h,.5),u.quaternion.setFromUnitVectors(new I(0,1,0),h.normalize()),e.add(u),u};i(new I(.2,-.28,.35),new I(.06,-.12,.12),.045,t),i(new I(.06,-.12,.12),new I(0,-.07,.04),.036,s.glove);let n=new st(new Xt(.05,.07,.08),s.glove);n.position.set(0,-.06,.04),e.add(n),i(new I(-.22,-.3,.2),new I(-.08,-.12,-.12),.045,t),i(new I(-.08,-.12,-.12),new I(-.015,-.02,-.25),.036,s.glove);let r=new st(new Xt(.07,.045,.09),s.glove);return r.position.set(-.01,-.005,-.27),e.add(r),e.traverse(a=>{a.isMesh&&(a.castShadow=!1)}),e}function al(s,t,e,i){let n=t==="atk",r=n?e.camoTan:e.camoBlack,a=n?e.plateTan:e.plateBlack,o=n?e.helmetTan:e.helmetBlack,l=new Vt({color:s.color,emissive:s.color,emissiveIntensity:.35,roughness:.5}),c=new Wt,h=new Wt;h.position.y=.95,c.add(h);let u={root:c,hips:h},d=(J,at,wt,q,lt,yt)=>{let bt=new st(J,at);return bt.position.set(q,lt,yt),bt.castShadow=!0,bt.receiveShadow=!0,wt.add(bt),bt};d(new Xt(.34,.18,.2),r,h,0,0,0);let f=J=>{let at=new Wt;at.position.set(J*.1,-.05,0),h.add(at),d(new Be(.075,.32,4,10),r,at,0,-.22,0);let wt=new Wt;return wt.position.set(0,-.44,0),at.add(wt),d(new Be(.065,.32,4,10),r,wt,0,-.2,0),d(new Xt(.11,.12,.08),a,wt,0,-.02,-.06),d(new Xt(.11,.1,.26),e.boot,wt,0,-.42,-.05),J>0&&d(new Xt(.05,.16,.08),e.gunPoly,at,.08,-.12,0),{thigh:at,shin:wt}},p=f(-1),x=f(1);Object.assign(u,{thighL:p.thigh,shinL:p.shin,thighR:x.thigh,shinR:x.shin});let m=new Wt;m.position.y=.08,h.add(m),u.torso=m,d(new Be(.17,.3,4,12),r,m,0,.25,0).scale.set(1.05,1,.75),d(new Xt(.38,.38,.27),a,m,0,.3,0);for(let J=0;J<3;J++)d(new Xt(.09,.13,.06),a,m,-.11+J*.11,.2,-.16);d(new Xt(.2,.22,.1),a,m,0,.3,.18);let g=d(new Xt(.06,.14,.05),e.gunPoly,m,.17,.42,.1);g.add(new st(new _e(.004,.004,.3),e.gunPoly)).position.y=.2,d(new Xt(.1,.06,.02),l,m,.12,.42,-.14);let y=new Vt({color:n?2784511:13707818,emissive:n?666248:5570560,emissiveIntensity:.6}),E=new Wt;E.position.y=.6,m.add(E),u.head=E,d(new ze(.105,16,12),e.balaclava,E,0,.04,0),d(new Xt(.17,.05,.04),e.visor,E,0,.06,-.09),d(new ze(.128,18,12,0,Math.PI*2,0,Math.PI*.55),o,E,0,.065,.005).scale.set(1,.95,1.08),d(new Xt(.04,.05,.03),e.nvg,E,0,.17,-.11),d(new Xt(.05,.03,.03),l,E,0,.19,.12),d(new Xt(.03,.07,.08),e.nvg,E,.125,.04,0),d(new Xt(.03,.07,.08),e.nvg,E,-.125,.04,0);let T=new Wt;T.position.y=.42,m.add(T),u.aim=T;let w=(J,at,wt,q)=>{let lt=new I().subVectors(at,J),yt=new st(new Be(wt,lt.length(),4,8),q);return yt.position.copy(J).addScaledVector(lt,.5),yt.quaternion.setFromUnitVectors(new I(0,1,0),lt.normalize()),yt.castShadow=!0,T.add(yt),yt},v=new I(.21,.02,.02),b=new I(.21,-.2,-.12),P=new I(.07,-.13,-.27),R=new I(-.21,.02,.02),D=new I(-.17,-.18,-.28),L=new I(-.01,-.08,-.52);w(v,b,.06,r),w(b,P,.05,r),w(R,D,.06,r),w(D,L,.05,r);let F=new st(new _e(.066,.066,.06,10),y);F.position.copy(R).lerp(D,.35),F.quaternion.setFromUnitVectors(new I(0,1,0),new I().subVectors(D,R).normalize()),T.add(F);let C=F.clone();C.position.copy(v).lerp(b,.35),C.quaternion.setFromUnitVectors(new I(0,1,0),new I().subVectors(b,v).normalize()),T.add(C);for(let J of[P,L])d(new ze(.045,8,6),e.glove,T,J.x,J.y,J.z);let B=new Wt;B.position.set(.06,-.06,-.22),T.add(B),u.wmount=B,u.setWeapon=J=>{for(;B.children.length;)B.remove(B.children[0]);let at=Gc(J,i,e);at.group.scale.setScalar(1.1),B.add(at.group),u.muzzle=at.muzzle},u.setWeapon(s.primary);let V=new st(new dn(.9,7,20,1,!0),new le({transparent:!0,depthWrite:!1,blending:je,side:Ue,uniforms:{color:{value:new Lt(16773590)}},vertexShader:"varying float vY; varying vec3 vN; varying vec3 vV; void main(){ vY = uv.y; vec4 mv = modelViewMatrix*vec4(position,1.); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }",fragmentShader:"uniform vec3 color; varying float vY; varying vec3 vN; varying vec3 vV; void main(){ float edge = pow(abs(dot(vN, vV)), 2.0); gl_FragColor = vec4(color, vY*vY*0.06*edge); }"}));V.rotation.x=-Math.PI/2,V.position.set(.035,.03,-3.8),B.add(V),u.cone=V;let H=new re({color:n?4764927:16724016,transparent:!0,opacity:.5,depthTest:!1,depthWrite:!1}),it=new Wt,W=new st(new Be(.22,.9,4,10),H);W.position.y=1,it.add(W);let $=new st(new ze(.14,10,8),H);return $.position.y=1.72,it.add($),it.renderOrder=999,W.renderOrder=$.renderOrder=999,it.visible=!1,c.add(it),u.xray=it,u.xmat=H,u}function ol(s,t,e){let i=t.crouchT,n=t.speedNow>.3;t.walkPhase+=e*(n?2.2+t.speedNow*1.4:0);let r=Math.sin(t.walkPhase*2),a=n?Math.min(1,t.speedNow/3.5)*.55:0;s.hips.position.y=.95-i*.38+(n?Math.abs(Math.cos(t.walkPhase*2))*.03:0),s.thighL.rotation.x=r*a-i*1.25,s.thighR.rotation.x=-r*a-i*.6,s.shinL.rotation.x=Math.max(0,-r)*a*1.2+i*1.75,s.shinR.rotation.x=Math.max(0,r)*a*1.2+i*1.6,s.thighR.position.z=i*.05,s.torso.rotation.x=-i*.18+(t.sprinting?-.12:0),s.torso.rotation.z=t.leanT*.25,s.aim.rotation.x=t.sprinting?-.7:t.pitch+i*.18,s.aim.rotation.y=t.sprinting?.6:0,s.head.rotation.x=t.pitch*.6,t.reloadT>0?(s.aim.rotation.x=-.45,s.aim.rotation.z=.3):s.aim.rotation.z=0}function sd(s){let t=new Wt,e=(u,d,f,p,x,m,g=0)=>{let y=new st(u,d);return y.position.set(p,x,m),y.rotation.x=g,y.castShadow=!0,f.add(y),y},i=new Wt;t.add(i);let n=new Wt;i.add(n),e(new Be(.075,.3,4,8),s.jeans,n,-.1,.1,.05,Math.PI/2),e(new Be(.075,.3,4,8),s.jeans,n,.1,.1,.05,Math.PI/2),e(new Be(.075,.3,4,8),s.jeans,n,-.1,.32,-.1,.25),e(new Be(.075,.3,4,8),s.jeans,n,.1,.32,-.1,.25);let r=new Wt;i.add(r),r.visible=!1;let a=e(new Be(.075,.7,4,8),s.jeans,r,-.1,.45,0),o=e(new Be(.075,.7,4,8),s.jeans,r,.1,.45,0),l=new Wt;i.add(l),e(new Be(.17,.35,4,10),s.shirt,l,0,0,0).scale.set(1,1,.7),e(new Be(.05,.3,4,8),s.shirt,l,-.17,-.05,.1,-.5),e(new Be(.05,.3,4,8),s.shirt,l,.17,-.05,.1,-.5),e(new Us(.06,.012,6,12),s.rope,l,0,-.15,.2),e(new ze(.12,14,10),s.burlap,l,0,.36,0).scale.set(1,1.15,1);let c=new re({color:16769354,transparent:!0,opacity:.45,depthTest:!1,depthWrite:!1}),h=new st(new Be(.22,.6,4,8),c);return h.position.y=.7,h.renderOrder=999,t.add(h),{root:t,kneel:n,stand:r,upper:l,legL:a,legR:o,xray:h}}var Qi={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var mi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},ax=new ts(-1,1,1,-1,0,1),Vc=class extends be{constructor(){super(),this.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new se([0,2,0,0,2,0],2))}},ox=new Vc,tn=class{constructor(t){this._mesh=new st(ox,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,ax)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Xs=class extends mi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof le?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=pi.clone(t.uniforms),this.material=new le({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new tn(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var qr=class extends mi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let n=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}},ll=class extends mi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var cl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new Tt);this._width=i.width,this._height=i.height,e=new Ie(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ke}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Xs(Qi),this.copyPass.material.blending=Ke,this.timer=new Sr}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let n=0,r=this.passes.length;n<r;n++){let a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}qr!==void 0&&(a instanceof qr?i=!0:a instanceof ll&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Tt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Yr=class extends mi{constructor(t,e,i=null,n=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Lt}render(t,e,i){let n=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=n}};var rd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Lt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var qs=class s extends mi{constructor(t,e=1,i,n){super(),this.strength=e,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new Tt(t.x,t.y):new Tt(256,256),this.clearColor=new Lt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ie(r,a,{type:ke,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Ie(r,a,{type:ke,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Ie(r,a,{type:ke,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=rd;this.highPassUniforms=pi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new le({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Tt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=pi.clone(Qi.uniforms),this.blendMaterial=new le({uniforms:this.copyUniforms,vertexShader:Qi.vertexShader,fragmentShader:Qi.fragmentShader,premultipliedAlpha:!0,blending:je,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Lt,this._oldClearAlpha=1,this._basic=new re,this._fsQuad=new tn(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new Tt(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let n=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;n.push((a*o+(a+1)*l)/c),r.push(c)}return new le({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new Tt(.5,.5)},direction:{value:new Tt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:n},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new le({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};qs.BlurDirectionX=new Tt(1,0);qs.BlurDirectionY=new Tt(0,1);var Zr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var hl=class extends mi{constructor(){super(),this.isOutputPass=!0,this.uniforms=pi.clone(Zr.uniforms),this.material=new Fs({name:Zr.name,uniforms:this.uniforms,vertexShader:Zr.vertexShader,fragmentShader:Zr.fragmentShader}),this._fsQuad=new tn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Qt.getTransfer(this._outputColorSpace)===ue&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ar?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Rr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Cr?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===is?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ir?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Dr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Pr&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Kr={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Tt},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new ne},cameraProjectionMatrixInverse:{value:new ne},cameraWorldMatrix:{value:new ne},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new I(-1,-1,-1)},sceneBoxMax:{value:new I(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Jr={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},ul={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function ad(s=5){let t=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),e=lx(t),i=e.length,n=new Uint8Array(i*4);for(let a=0;a<i;++a){let o=e[a],l=2*Math.PI*o/i,c=new I(Math.cos(l),Math.sin(l),0).normalize();n[a*4]=(c.x*.5+.5)*255,n[a*4+1]=(c.y*.5+.5)*255,n[a*4+2]=127,n[a*4+3]=255}let r=new An(n,t,t);return r.wrapS=Ai,r.wrapT=Ai,r.needsUpdate=!0,r}function lx(s){let t=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),e=t*t,i=Array(e).fill(0),n=Math.floor(t/2),r=t-1;for(let a=1;a<=e;){if(n===-1&&r===t?(r=t-2,n=0):(r===t&&(r=0),n<0&&(n=t-1)),i[n*t+r]!==0){r-=2,n++;continue}else i[n*t+r]=a++;r++,n--}return i}var $r={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Wc(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Tt},cameraProjectionMatrixInverse:{value:new ne},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Wc(s,t,e){let i=cx(s,t,e),n="vec3[SAMPLES](";for(let r=0;r<s;r++){let a=i[r];n+=`vec3(${a.x}, ${a.y}, ${a.z})${r<s-1?",":")"}`}return n}function cx(s,t,e){let i=[];for(let n=0;n<s;n++){let r=2*Math.PI*t*n/s,a=Math.pow(n/(s-1),e);i.push(new I(Math.cos(r),Math.sin(r),a))}return i}var dl=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let i,n,r,a=.5*(Math.sqrt(3)-1),o=(t+e)*a,l=Math.floor(t+o),c=Math.floor(e+o),h=(3-Math.sqrt(3))/6,u=(l+c)*h,d=l-u,f=c-u,p=t-d,x=e-f,m,g;p>x?(m=1,g=0):(m=0,g=1);let y=p-m+h,E=x-g+h,_=p-1+2*h,T=x-1+2*h,w=l&255,v=c&255,b=this.perm[w+this.perm[v]]%12,P=this.perm[w+m+this.perm[v+g]]%12,R=this.perm[w+1+this.perm[v+1]]%12,D=.5-p*p-x*x;D<0?i=0:(D*=D,i=D*D*this._dot(this.grad3[b],p,x));let L=.5-y*y-E*E;L<0?n=0:(L*=L,n=L*L*this._dot(this.grad3[P],y,E));let F=.5-_*_-T*T;return F<0?r=0:(F*=F,r=F*F*this._dot(this.grad3[R],_,T)),70*(i+n+r)}noise3d(t,e,i){let n,r,a,o,c=(t+e+i)*.3333333333333333,h=Math.floor(t+c),u=Math.floor(e+c),d=Math.floor(i+c),f=1/6,p=(h+u+d)*f,x=h-p,m=u-p,g=d-p,y=t-x,E=e-m,_=i-g,T,w,v,b,P,R;y>=E?E>=_?(T=1,w=0,v=0,b=1,P=1,R=0):y>=_?(T=1,w=0,v=0,b=1,P=0,R=1):(T=0,w=0,v=1,b=1,P=0,R=1):E<_?(T=0,w=0,v=1,b=0,P=1,R=1):y<_?(T=0,w=1,v=0,b=0,P=1,R=1):(T=0,w=1,v=0,b=1,P=1,R=0);let D=y-T+f,L=E-w+f,F=_-v+f,C=y-b+2*f,B=E-P+2*f,V=_-R+2*f,H=y-1+3*f,it=E-1+3*f,W=_-1+3*f,$=h&255,J=u&255,at=d&255,wt=this.perm[$+this.perm[J+this.perm[at]]]%12,q=this.perm[$+T+this.perm[J+w+this.perm[at+v]]]%12,lt=this.perm[$+b+this.perm[J+P+this.perm[at+R]]]%12,yt=this.perm[$+1+this.perm[J+1+this.perm[at+1]]]%12,bt=.6-y*y-E*E-_*_;bt<0?n=0:(bt*=bt,n=bt*bt*this._dot3(this.grad3[wt],y,E,_));let ut=.6-D*D-L*L-F*F;ut<0?r=0:(ut*=ut,r=ut*ut*this._dot3(this.grad3[q],D,L,F));let Nt=.6-C*C-B*B-V*V;Nt<0?a=0:(Nt*=Nt,a=Nt*Nt*this._dot3(this.grad3[lt],C,B,V));let he=.6-H*H-it*it-W*W;return he<0?o=0:(he*=he,o=he*he*this._dot3(this.grad3[yt],H,it,W)),32*(n+r+a+o)}noise4d(t,e,i,n){let r=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,u,d,f,p,x=(t+e+i+n)*l,m=Math.floor(t+x),g=Math.floor(e+x),y=Math.floor(i+x),E=Math.floor(n+x),_=(m+g+y+E)*c,T=m-_,w=g-_,v=y-_,b=E-_,P=t-T,R=e-w,D=i-v,L=n-b,F=P>R?32:0,C=P>D?16:0,B=R>D?8:0,V=P>L?4:0,H=R>L?2:0,it=D>L?1:0,W=F+C+B+V+H+it,$=a[W][0]>=3?1:0,J=a[W][1]>=3?1:0,at=a[W][2]>=3?1:0,wt=a[W][3]>=3?1:0,q=a[W][0]>=2?1:0,lt=a[W][1]>=2?1:0,yt=a[W][2]>=2?1:0,bt=a[W][3]>=2?1:0,ut=a[W][0]>=1?1:0,Nt=a[W][1]>=1?1:0,he=a[W][2]>=1?1:0,Ut=a[W][3]>=1?1:0,Q=P-$+c,_t=R-J+c,mt=D-at+c,Ot=L-wt+c,kt=P-q+2*c,Me=R-lt+2*c,Jt=D-yt+2*c,Je=L-bt+2*c,Te=P-ut+3*c,Qe=R-Nt+3*c,ti=D-he+3*c,ei=L-Ut+3*c,O=P-1+4*c,ii=R-1+4*c,ge=D-1+4*c,xe=L-1+4*c,ft=m&255,we=g&255,It=y&255,zt=E&255,A=o[ft+o[we+o[It+o[zt]]]]%32,M=o[ft+$+o[we+J+o[It+at+o[zt+wt]]]]%32,z=o[ft+q+o[we+lt+o[It+yt+o[zt+bt]]]]%32,nt=o[ft+ut+o[we+Nt+o[It+he+o[zt+Ut]]]]%32,tt=o[ft+1+o[we+1+o[It+1+o[zt+1]]]]%32,ot=.6-P*P-R*R-D*D-L*L;ot<0?h=0:(ot*=ot,h=ot*ot*this._dot4(r[A],P,R,D,L));let dt=.6-Q*Q-_t*_t-mt*mt-Ot*Ot;dt<0?u=0:(dt*=dt,u=dt*dt*this._dot4(r[M],Q,_t,mt,Ot));let Y=.6-kt*kt-Me*Me-Jt*Jt-Je*Je;Y<0?d=0:(Y*=Y,d=Y*Y*this._dot4(r[z],kt,Me,Jt,Je));let K=.6-Te*Te-Qe*Qe-ti*ti-ei*ei;K<0?f=0:(K*=K,f=K*K*this._dot4(r[nt],Te,Qe,ti,ei));let ct=.6-O*O-ii*ii-ge*ge-xe*xe;return ct<0?p=0:(ct*=ct,p=ct*ct*this._dot4(r[tt],O,ii,ge,xe)),27*(h+u+d+f+p)}_dot(t,e,i){return t[0]*e+t[1]*i}_dot3(t,e,i,n){return t[0]*e+t[1]*i+t[2]*n}_dot4(t,e,i,n,r){return t[0]*e+t[1]*i+t[2]*n+t[3]*r}};var Ys=class s extends mi{constructor(t,e,i=512,n=512,r,a,o){super(),this.width=i,this.height=n,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=ad(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Ie(this.width,this.height,{type:ke,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new le({defines:Object.assign({},Kr.defines),uniforms:pi.clone(Kr.uniforms),vertexShader:Kr.vertexShader,fragmentShader:Kr.fragmentShader,blending:Ke,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new yr,this.normalMaterial.blending=Ke,this.pdMaterial=new le({defines:Object.assign({},$r.defines),uniforms:pi.clone($r.uniforms),vertexShader:$r.vertexShader,fragmentShader:$r.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new le({defines:Object.assign({},Jr.defines),uniforms:pi.clone(Jr.uniforms),vertexShader:Jr.vertexShader,fragmentShader:Jr.fragmentShader,blending:Ke}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new le({uniforms:pi.clone(Qi.uniforms),vertexShader:Qi.vertexShader,fragmentShader:Qi.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:wr,blendDst:es,blendEquation:Ci,blendSrcAlpha:Tr,blendDstAlpha:es,blendEquationAlpha:Ci}),this.blendMaterial=new le({uniforms:pi.clone(ul.uniforms),vertexShader:ul.vertexShader,fragmentShader:ul.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:lo,blendSrc:wr,blendDst:es,blendEquation:Ci,blendSrcAlpha:Tr,blendDstAlpha:es,blendEquationAlpha:Ci}),this._fsQuad=new tn(null),this._originalClearColor=new Lt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget&&this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){if(t!==void 0)this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let n=new Fi;n.format=ki,n.type=mn,this.normalRenderTarget=new Ie(this.width,this.height,{minFilter:Le,magFilter:Le,type:ke,depthTexture:n})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let i=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Wc(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,i){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case s.OUTPUT.Off:break;case s.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=Ke,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case s.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Ke,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case s.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Ke,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case s.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case s.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=Ke,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case s.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=Ke,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,i,n,r){t.getClearColor(this._originalClearColor);let a=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,n!=null&&(t.setClearColor(n),t.setClearAlpha(r||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=o,t.setClearColor(this._originalClearColor),t.setClearAlpha(a)}_renderOverride(t,e,i,n,r){t.getClearColor(this._originalClearColor);let a=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,n=e.clearColor||n,r=e.clearAlpha||r,n!=null&&(t.setClearColor(n),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=o,t.setClearColor(this._originalClearColor),t.setClearAlpha(a)}_overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,e.push(i))})}_restoreVisibility(){let t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){let e=new dl,i=t*t*4,n=new Uint8Array(i);for(let a=0;a<t;a++)for(let o=0;o<t;o++){let l=a,c=o;n[(a*t+o)*4]=(e.noise(l,c)*.5+.5)*255,n[(a*t+o)*4+1]=(e.noise(l+t,c)*.5+.5)*255,n[(a*t+o)*4+2]=(e.noise(l,c+t)*.5+.5)*255,n[(a*t+o)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}let r=new An(n,t,t,Ei,oi);return r.wrapS=Ai,r.wrapT=Ai,r.needsUpdate=!0,r}};Ys.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};function od(s){let t=n=>new Vt(n),e=(n,r={})=>t({map:n.map,normalMap:n.normalMap,roughnessMap:n.roughnessMap,roughness:1,...r}),i={concrete:e(s.concrete,{color:11579568}),asphalt:e(s.asphalt,{normalScale:new Tt(.6,.6),envMapIntensity:1.6}),drywall:e(s.drywall,{normalScale:new Tt(.4,.4)}),brick:e(s.brick,{color:11051168}),wood:e(s.wood,{envMapIntensity:.7}),tiles:e(s.tiles,{envMapIntensity:1.2}),marble:e(s.marble,{envMapIntensity:1.6}),carpet:e(s.carpet),container:e(s.container,{metalness:.5}),plank:e(s.crate),crate:e(s.crate),ceiling:t({color:5592922,roughness:.95,map:s.concrete.map}),roof:t({color:2039842,roughness:.6}),glass:new Yi({color:10467528,metalness:0,roughness:.04,transparent:!0,opacity:.22,envMapIntensity:2}),metalDark:t({color:2763823,metalness:.8,roughness:.45}),metal:t({color:9080208,metalness:.9,roughness:.3}),reinforced:t({color:6119782,metalness:.85,roughness:.35,map:s.concrete.map}),blackPlastic:t({color:1118740,roughness:.5}),vanWhite:t({color:14211806,metalness:.4,roughness:.25,envMapIntensity:1.4}),vanBlack:t({color:1316120,metalness:.4,roughness:.3}),carRed:new Yi({color:5901584,metalness:.6,roughness:.25,clearcoat:1,clearcoatRoughness:.08}),tire:t({color:789516,roughness:.9}),darkGlass:new Yi({color:658706,metalness:.2,roughness:.02,clearcoat:1}),green:t({color:1981226,metalness:.5,roughness:.6}),fabric:t({color:3878698,roughness:1}),cardboard:t({color:10254927,roughness:.95}),tubeOn:new re({color:16055295}),tubeWarm:new re({color:16767392}),bulb:new re({color:16756848}),sodium:new re({color:16752704}),redLight:new re({color:16715808}),blueLight:new re({color:1065215}),screen:new re({map:s.screen}),led:new re({color:2162560}),ledRed:new re({color:16719904}),extraction:new re({color:3997594,transparent:!0,opacity:.18,depthWrite:!1,side:Ue,blending:je})};for(let n of["crate","plank"])i[n].map=s.crate.map;return i}function Xc(s,t,e,i=.12){let n=new st(new dn(t,e,28,1,!0),new le({transparent:!0,depthWrite:!1,blending:je,side:Ue,uniforms:{color:{value:new Lt(s)},strength:{value:i}},vertexShader:"varying float vY; varying vec3 vN; varying vec3 vV; void main(){ vY = uv.y; vec4 mv = modelViewMatrix*vec4(position,1.); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }",fragmentShader:"uniform vec3 color; uniform float strength; varying float vY; varying vec3 vN; varying vec3 vV; void main(){ float edge = pow(abs(dot(vN, vV)), 1.6); gl_FragColor = vec4(color, pow(vY,1.6)*strength*edge); }"}));return n.renderOrder=5,n}var fl=class{constructor(t,e,i,n){this.scene=t,this.map=e,this.T=i,this.M=n,this.flicker=[],this.policeLights=[],this.leds=[],this.lightning=0,this.nextLightning=6+Math.random()*10,this.buildProps(),this.buildDecor(),this.buildLights(),this.buildSky(),this.buildRain()}add(t,e,i,n,r=0,a=this.map.group){return t.position.set(e,i,n),t.rotation.y=r,t.traverse(o=>{o.isMesh&&(o.castShadow=o.castShadow!==!1,o.receiveShadow=!0)}),a.add(t),t}box(t,e,i,n){let r=new st(new Xt(t,e,i),n);return r.castShadow=!0,r.receiveShadow=!0,r}buildProps(){let t=this.M;for(let l of this.map.props){let c=l.x1-l.x0+1,h=l.z1-l.z0+1,u=l.x0+c/2,d=l.z0+h/2,f=new Wt;switch(l.kind){case"crate":{for(let p=0;p<c*h;p++){let x=this.box(.95,.95,.95,t.crate);x.position.set(p%c-(c-1)/2,.475,Math.floor(p/c)-(h-1)/2),x.rotation.y=(Math.random()-.5)*.2,f.add(x);let m=this.box(.97,.06,.97,t.metalDark);m.position.copy(x.position),m.position.y=.2,f.add(m)}if(Math.random()>.4){let p=this.box(.6,.45,.6,t.crate);p.position.set(.1,1.18,0),p.rotation.y=.5,f.add(p)}break}case"table":case"desk":{let p=this.box(c-.1,.05,h-.1,l.kind==="desk"?t.wood:t.metalDark);p.position.y=.76,f.add(p);for(let[x,m]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let g=this.box(.05,.74,.05,t.metalDark);g.position.set(x*(c/2-.12),.37,m*(h/2-.12)),f.add(g)}if(l.kind==="desk")for(let x=0;x<c;x++){let m=this.box(.55,.34,.04,t.blackPlastic);m.position.set(x-(c-1)/2,1,.15),f.add(m);let g=new st(new Ee(.5,.29),t.screen);g.position.set(x-(c-1)/2,1,.128),g.rotation.y=Math.PI,f.add(g);let y=this.box(.05,.22,.05,t.blackPlastic);y.position.set(x-(c-1)/2,.86,.18),f.add(y)}else{let x=this.box(.35,.02,.25,t.blackPlastic);x.position.set(-.3,.8,0),f.add(x);let m=new st(new Ee(.33,.22),t.screen);m.position.set(-.3,.92,.12),m.rotation.x=-.3,f.add(m);let g=this.box(.08,.2,.06,t.blackPlastic);g.position.set(.4,.88,.1),f.add(g)}break}case"car":{let p=this.box(2,.7,4.2,t.carRed);p.position.y=.55,f.add(p);let x=this.box(1.75,.55,2.2,t.darkGlass);x.position.set(0,1.15,.2),f.add(x);let m=this.box(1.7,.06,1.9,t.carRed);m.position.set(0,1.44,.25),f.add(m);for(let[g,y]of[[-1,-1.35],[1,-1.35],[-1,1.35],[1,1.35]]){let E=new st(new _e(.34,.34,.25,18),t.tire);E.rotation.z=Math.PI/2,E.position.set(g*.92,.34,y),E.castShadow=!0,f.add(E);let _=new st(new _e(.2,.2,.26,10),t.metal);_.rotation.z=Math.PI/2,_.position.copy(E.position),f.add(_)}for(let g of[-.7,.7]){let y=this.box(.35,.12,.05,t.tubeWarm);y.position.set(g,.7,-2.1),f.add(y);let E=this.box(.35,.1,.05,t.redLight);E.position.set(g,.7,2.1),f.add(E)}break}case"rack":{for(let p=0;p<c;p++){let x=this.box(.9,2.05,.95,t.blackPlastic);x.position.set(p-(c-1)/2,1.025,0),f.add(x);for(let m=0;m<14;m++){let g=new st(new Ee(.03,.015),Math.random()>.85?t.ledRed:t.led);g.position.set(p-(c-1)/2-.3+Math.random()*.6,.25+m*.12,.48),f.add(g),this.leds.push(g);let y=g.clone();y.position.z=-.48,y.rotation.y=Math.PI,f.add(y),this.leds.push(y)}}break}case"shelf":{let p=Math.max(c,h),x=h>c;for(let m=0;m<4;m++){let g=this.box(x?.9:p-.05,.04,x?p-.05:.9,t.metalDark);g.position.y=.15+m*.62,f.add(g);for(let y=0;y<p*2;y++)if(Math.random()>.3){let E=.3+Math.random()*.25,_=this.box(E,E*.8,E,t.cardboard),T=-p/2+.3+y*.5;_.position.set(x?(Math.random()-.5)*.3:T,.17+m*.62+E*.4,x?T:(Math.random()-.5)*.3),_.rotation.y=Math.random()*.4,f.add(_)}}for(let m of[-1,1])for(let g of[-1,1]){let y=this.box(.05,2.2,.05,t.metalDark);y.position.set(x?m*.42:g*(p/2-.05),1.1,x?g*(p/2-.05):m*.42),f.add(y)}break}case"counter":case"kitchen":{let p=this.box(c-.02,.95,h-.1,l.kind==="counter"?t.wood:t.metal);p.position.y=.475,f.add(p);let x=this.box(c,.05,h,l.kind==="counter"?t.marble:t.concrete);if(x.position.y=.97,f.add(x),l.kind==="counter"){let m=this.box(.5,.35,.05,t.blackPlastic);m.position.set(0,1.18,0),f.add(m);let g=new st(new Ee(.46,.3),t.screen);g.position.set(0,1.18,.03),f.add(g)}break}case"pillar":{let p=this.box(.8,ce,.8,t.concrete);p.position.y=ce/2,Vi(p.geometry,2),f.add(p);break}case"sofa":{let p=this.box(c-.1,.45,.9,t.fabric);p.position.y=.3,f.add(p);let x=this.box(c-.1,.5,.2,t.fabric);x.position.set(0,.7,.35),f.add(x);break}case"van":{let p=c>h,x=new Wt,m=this.box(2.1,1.9,4.8,t.vanWhite);m.position.y=1.25,x.add(m);let g=this.box(2.12,.35,4.82,t.vanBlack);g.position.y=1,x.add(g);let y=this.box(1.9,.7,.05,t.darkGlass);y.position.set(0,1.75,-2.41),x.add(y);for(let[w,v]of[[-1,-1.6],[1,-1.6],[-1,1.6],[1,1.6]]){let b=new st(new _e(.4,.4,.3,18),t.tire);b.rotation.z=Math.PI/2,b.position.set(w*1,.4,v),b.castShadow=!0,x.add(b)}let E=this.box(1.4,.12,.3,t.blackPlastic);E.position.set(0,2.26,-1.8),x.add(E);let _=this.box(.6,.12,.28,t.redLight);_.position.set(-.4,2.32,-1.8),x.add(_);let T=this.box(.6,.12,.28,t.blueLight);T.position.set(.4,2.32,-1.8),x.add(T),this.policeLights.push({r:_,b:T});for(let w of[-.75,.75]){let v=this.box(.3,.18,.05,t.tubeOn);v.position.set(w,.85,-2.42),x.add(v)}x.rotation.y=p?Math.PI/2+(l.x0>20?Math.PI:0):0,f.add(x);break}case"barrier":{let p=new st(new _e(.2,.4,.95,4,1),t.concrete);p.scale.set(1,1,2.6),p.rotation.y=Math.PI/4,p.position.y=.475,p.castShadow=!0;let x=this.box(.15,.95,1.6,t.concrete);x.position.y=.475,f.add(x,p);break}case"dumpster":{let p=this.box(c-.1,1.3,h-.1,t.green);p.position.y=.7,f.add(p);let x=this.box(c,.06,h,t.green);x.position.set(0,1.4,0),x.rotation.x=.12,f.add(x);break}}this.add(f,u,0,d)}let e=ve.extraction,i=new st(new _e(2.4,2.4,3,40,1,!0),t.extraction);i.position.set((e.x0+e.x1+1)/2,1.5,(e.z0+e.z1+1)/2),this.map.group.add(i),this.extraction=i;let n=new st(new fn(2.2,2.4,48),t.extraction);n.rotation.x=-Math.PI/2,n.position.set(i.position.x,.03,i.position.z),this.map.group.add(n);let r=new Wt,a=this.box(.45,.05,.45,t.metalDark);a.position.y=.45,r.add(a);let o=this.box(.45,.5,.04,t.metalDark);o.position.set(0,.72,.22),r.add(o);for(let[l,c]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let h=this.box(.03,.45,.03,t.metalDark);h.position.set(l*.2,.22,c*.2),r.add(h)}this.add(r,ve.hostage.x+.9,0,ve.hostage.z-.6,.6);for(let[l,c]of[[16.7,10.4],[26.3,4.6],[6.8,4.8],[37.2,22.5],[42,30],[3,25]]){let h=new st(new _e(.3,.3,.9,16),t.green);h.position.set(l,.45,c),h.castShadow=!0,this.map.group.add(h)}}buildDecor(){let t=this.M,e=this.map.group,i=(u,d,f)=>{let p=document.createElement("canvas");p.width=u,p.height=d,f(p.getContext("2d"),u,d);let x=new Si(p);return x.colorSpace=Re,x.anisotropy=4,x},n=(u,d,f,p,x,m,g)=>{let y=new st(new Ee(u,d),f);return y.position.set(p,x,m),y.rotation.y=g,e.add(y),y},r=i(256,96,(u,d,f)=>{u.fillStyle="#0c7a3c",u.fillRect(0,0,d,f),u.fillStyle="#eaffef",u.font="bold 54px sans-serif",u.textAlign="center",u.textBaseline="middle",u.fillText("SA\xCDDA \u279C",d/2,f/2+3)}),a=new re({map:r});for(let[u,d,f,p]of[[22,2.65,23.97,Math.PI],[6.03,2.65,14,Math.PI/2],[37.97,2.65,19.5,-Math.PI/2]])n(.42,.16,a,u,d,f,p);let o=(u,d,f,p)=>{let x=this.box(d-u,.32,.5,t.metal);x.position.set((u+d)/2,p,f),x.castShadow=!1,e.add(x);for(let m=u+1;m<d;m+=2.5){let g=this.box(.04,.36,.54,t.metalDark);g.position.set(m,p,f),e.add(g)}};o(6,37.9,13.35,2.92),o(6,14.9,4.5,2.9);for(let[u,d,f]of[[14.75,2.98,9185823],[14.6,2.75,3100522]]){let p=new st(new _e(.05,.05,31.8,8),new Vt({color:f,roughness:.5,metalness:.4}));p.rotation.z=Math.PI/2,p.position.set(22,d,u),e.add(p)}for(let[u,d]of[[6.2,13.2],[37.8,14.8],[27.8,22.8],[14.8,4.2]]){let f=new st(new _e(.08,.08,.5,12),new Vt({color:11538448,roughness:.35,metalness:.3}));f.position.set(u,.55,d),f.castShadow=!0,e.add(f)}let l=i(512,320,(u,d,f)=>{u.fillStyle="#8a6a44",u.fillRect(0,0,d,f);for(let x=0;x<400;x++)u.fillStyle=`rgba(60,40,20,${Math.random()*.3})`,u.fillRect(Math.random()*d,Math.random()*f,2,2);let p=[];for(let x=0;x<9;x++){let m=30+x%3*160+Math.random()*30,g=30+Math.floor(x/3)*95+Math.random()*15;u.save(),u.translate(m,g),u.rotate((Math.random()-.5)*.2),u.fillStyle=x%4?"#e9e4d6":"#d8d2bf",u.fillRect(0,0,110,70),u.fillStyle="#333";for(let y=0;y<4;y++)u.fillRect(8,10+y*13,40+Math.random()*50,4);u.restore(),p.push([m+55,g+6])}u.strokeStyle="#c0151b",u.lineWidth=2,u.beginPath(),p.forEach(([x,m],g)=>g?u.lineTo(x,m):u.moveTo(x,m)),u.stroke(),u.fillStyle="#c0151b";for(let[x,m]of p)u.beginPath(),u.arc(x,m,5,0,7),u.fill()});n(1.6,1,new Vt({map:l,roughness:.9}),21.5,1.7,4.03,0);let c=i(512,256,(u,d,f)=>{u.fillStyle="#eef0f0",u.fillRect(0,0,d,f),u.strokeStyle="#1a3fa0",u.lineWidth=3,u.font="28px sans-serif",u.fillStyle="#1a3fa0",u.fillText("TURNO 02h-06h",24,44),u.strokeRect(30,70,180,120),u.beginPath(),u.moveTo(210,130),u.lineTo(330,130),u.lineTo(330,200),u.stroke(),u.fillStyle="#b01818",u.fillText("N\xC3O ABRIR",300,90)});n(1.8,.9,new Vt({map:c,roughness:.2}),32.5,1.6,4.03,0);let h=i(512,256,(u,d,f)=>{u.clearRect(0,0,d,f),u.font="italic 900 120px sans-serif",u.fillStyle="rgba(230,40,60,0.85)",u.shadowColor="rgba(230,40,60,0.6)",u.shadowBlur=10,u.fillText("CORVO",30,160),u.font="700 40px sans-serif",u.fillStyle="rgba(240,240,240,0.7)",u.fillText("zona 7",330,220)});n(3,1.5,new Vt({map:h,transparent:!0,depthWrite:!1,roughness:.8}),30,1.5,24.02,0);for(let[u,d,f]of[[14.97,9.5,-Math.PI/2],[37.97,11,-Math.PI/2]]){let p=this.box(.6,.8,.12,t.metalDark);p.position.set(u-Math.sin(f)*.06*-1,1.6,d),p.rotation.y=f,e.add(p)}}buildLights(){let t=this.scene,e=this.M;this.hemi=new Qn(7308976,1446414,.35),t.add(this.hemi);let i=new Dn(10335999,.55);i.position.set(-30,45,-20),i.target.position.set(22,0,17),i.castShadow=!0,i.shadow.mapSize.set(2048,2048),Object.assign(i.shadow.camera,{left:-32,right:32,top:32,bottom:-32,near:10,far:120}),i.shadow.bias=-6e-4,i.shadow.normalBias=.03,t.add(i,i.target),this.moon=i;for(let a of sl){let o=(a.x0+a.x1+1)/2,l=(a.z0+a.z1+1)/2,c=a.x1-a.x0+1,h=a.z1-a.z0+1;if(a.name==="Cativeiro"){let p=new Wt;p.position.set(ve.hostage.x,ce,ve.hostage.z);let x=new st(new _e(.006,.006,1.1),e.blackPlastic);x.position.y=-.55,p.add(x);let m=new st(new ze(.06,12,8),e.bulb);m.position.y=-1.12,p.add(m);let g=new st(new dn(.22,.16,16,1,!0),e.metalDark);g.position.y=-1.06,g.material=e.metalDark.clone(),g.material.side=Ue,p.add(g);let y=new Oi(16754784,60,14,Math.PI/2.6,.6,1.6);y.position.y=-1.1,y.castShadow=!0,y.shadow.mapSize.set(1024,1024),y.shadow.bias=-.001,y.shadow.camera.near=.2;let E=new me;E.position.y=-5,p.add(E),y.target=E,p.add(y);let _=new fi(16744512,4,9,1.8);_.position.y=-1.3,p.add(_);let T=Xc(16754784,2.4,2.2,.08);T.position.y=-2.2,p.add(T),this.map.ceilingGroup.add(p),this.swingLamp=p,this.flicker.push({light:y,base:60,mat:e.bulb,rate:.03,fill:_,fillBase:4});continue}let u=a.name==="Corredor"?4:2;for(let p=0;p<u;p++){let x=c>h,m=x?a.x0+c/u*(p+.5):o,g=x?l:a.z0+h/u*(p+.5),y=this.box(x?1.2:.18,.05,x?.18:1.2,a.name==="Garagem"||a.name==="Dep\xF3sito"?e.tubeWarm:e.tubeOn);y.position.set(m,ce-.04,g),y.castShadow=!1,this.map.ceilingGroup.add(y);let E=this.box(x?1.3:.26,.04,x?.26:1.3,e.metalDark);E.position.set(m,ce-.01,g),this.map.ceilingGroup.add(E)}let d=a.name==="Corredor"?14:a.li,f=new fi(a.light,d,Math.max(c,h)*.95,1.7);if(f.position.set(o,ce-.35,l),t.add(f),a.name==="Corredor"){let p=new fi(a.light,10,12,1.7);p.position.set(12,ce-.35,14),t.add(p);let x=new fi(a.light,10,12,1.7);x.position.set(32,ce-.35,14),t.add(x),this.flicker.push({light:x,base:10,rate:.12,mat:null})}if(a.name==="Escrit\xF3rio"){let p=new fi(3211152,3,5,2);p.position.set(32.5,1.4,7.4),t.add(p)}}for(let[a,o,l]of[[9,27,0],[21.5,33.3,Math.PI],[35,27,0],[2.5,18,Math.PI/2],[42.5,9,-Math.PI/2]]){let c=new Wt,h=new st(new _e(.07,.1,6.5,10),e.metalDark);h.position.y=3.25,h.castShadow=!0,c.add(h);let u=this.box(.08,.08,1.6,e.metalDark);u.position.set(0,6.4,-.75),c.add(u);let d=this.box(.35,.12,.6,e.metalDark);d.position.set(0,6.35,-1.45),c.add(d);let f=new st(new Ee(.3,.5),e.sodium);f.rotation.x=Math.PI/2,f.position.set(0,6.28,-1.45),c.add(f);let p=new Oi(16751164,140,22,Math.PI/3.2,.55,1.5);p.position.set(0,6.2,-1.45);let x=new me;x.position.set(0,0,-2.4),c.add(x),p.target=x,c.add(p);let m=Xc(16751164,3.6,6.2,.09);m.position.set(0,3.1,-1.7),c.add(m),this.add(c,a,0,o,l,this.scene)}for(let a of this.policeLights){let o=new I;a.r.getWorldPosition(o);let l=new fi(16715808,0,16,1.6);l.position.copy(o).add(new I(0,.3,0));let c=new fi(2117887,0,16,1.6);c.position.copy(l.position),this.scene.add(l,c),a.red=l,a.blue=c,a.phase=Math.random()*10}let n=new Oi(14674175,260,40,Math.PI/9,.45,1.3);n.position.set(13,2.6,27.3),n.target.position.set(21.5,1.2,24),n.castShadow=!0,n.shadow.mapSize.set(1024,1024),n.shadow.bias=-8e-4,this.scene.add(n,n.target);let r=Xc(14674175,2.8,10,.07);r.position.copy(n.position).lerp(n.target.position,.5),r.lookAt(n.target.position),r.rotateX(-Math.PI/2),this.scene.add(r),this.dyn=[];for(let a=0;a<4;a++){let o=new fi(16756832,0,9,2);this.scene.add(o),this.dyn.push({l:o,t:0,dur:0,peak:0})}this.fireLight=new fi(16738848,0,10,1.8),this.scene.add(this.fireLight)}flash(t,e,i,n,r=9){let a=this.dyn[0];for(let o of this.dyn)if(o.t<=0){a=o;break}else o.t<a.t&&(a=o);a.l.position.copy(t),a.l.color.setHex(e),a.l.distance=r,a.t=n,a.dur=n,a.peak=i}buildSky(){let t=new st(new ze(180,32,16),new le({side:Ne,depthWrite:!1,uniforms:{time:{value:0},flash:{value:0}},vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float time; uniform float flash; varying vec3 vP;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
        float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
        float fbm(vec2 p){ float s=0., a=.5; for(int i=0;i<5;i++){ s+=a*n(p); p*=2.1; a*=.5; } return s; }
        void main(){
          float y = max(vP.y, 0.);
          vec3 col = mix(vec3(0.07,0.075,0.09), vec3(0.012,0.016,0.03), pow(y, 0.5));
          vec2 uv = vP.xz/(vP.y+0.25)*1.6 + vec2(time*0.012, time*0.004);
          float c = fbm(uv);
          col = mix(col, vec3(0.09,0.095,0.11) + flash*vec3(0.55,0.6,0.8), smoothstep(0.35, 0.8, c) * smoothstep(0.0, 0.3, y));
          col += vec3(0.14,0.09,0.05) * pow(1.-y, 6.) * 0.8; // brilho alaranjado da cidade
          col += flash * 0.15 * vec3(0.6,0.7,1.0);
          gl_FragColor = vec4(col, 1.);
        }`}));t.position.set(22,0,17),this.scene.add(t),this.sky=t;let e=new Wt,i=new re({color:16760944}),n=new Vt({color:658190,roughness:1});for(let r=0;r<70;r++){let a=r/70*Math.PI*2,o=70+Math.random()*40,l=8+Math.random()*40,c=6+Math.random()*10,h=new st(new Xt(c,l,c),n);h.position.set(22+Math.cos(a)*o,l/2,17+Math.sin(a)*o),e.add(h);for(let u=0;u<6;u++)if(Math.random()>.4){let d=new st(new Ee(.8,1.1),i),p=Math.floor(Math.random()*4)*Math.PI/2;d.position.set(h.position.x+Math.sin(p)*(c/2+.02)+Math.cos(p)*(Math.random()-.5)*c*.8,2+Math.random()*(l-4),h.position.z+Math.cos(p)*(c/2+.02)-Math.sin(p)*(Math.random()-.5)*c*.8),d.rotation.y=p,e.add(d)}if(l>35){let u=new st(new ze(.4,6,4),new re({color:16719904}));u.position.set(h.position.x,l+.5,h.position.z),e.add(u)}}this.scene.add(e)}buildRain(){let e=new Float32Array(54e3);this.rainData=new Float32Array(9e3*3);for(let a=0;a<9e3;a++)this.rainData[a*3]=Math.random()*60-30,this.rainData[a*3+1]=Math.random()*20,this.rainData[a*3+2]=Math.random()*60-30;let i=new be;i.setAttribute("position",new De(e,3)),this.rain=new mr(i,new Ds({color:10465480,transparent:!0,opacity:.32,depthWrite:!1})),this.rain.frustumCulled=!1,this.scene.add(this.rain);let n=new Float32Array(600*3),r=new be;r.setAttribute("position",new De(n,3)),this.splash=new $n(r,new Ls({color:12570856,size:.05,transparent:!0,opacity:.6,depthWrite:!1})),this.splash.frustumCulled=!1,this.scene.add(this.splash)}update(t,e,i){let n=this.rain.geometry.attributes.position.array,r=this.rainData,a=r.length/3;for(let c=0;c<a;c++){r[c*3+1]-=t*16,r[c*3]-=t*1.5,r[c*3+1]<0&&(r[c*3+1]+=20,r[c*3]=Math.random()*60-30,r[c*3+2]=Math.random()*60-30);let h=i.x+r[c*3],u=i.z+r[c*3+2],d=r[c*3+1],f=Math.floor(h),p=Math.floor(u);f>=0&&p>=0&&f<46&&p<35&&this.map.roof[p*46+f]&&d<ce+.3&&(d=-50),n[c*6]=h,n[c*6+1]=d,n[c*6+2]=u,n[c*6+3]=h+.03,n[c*6+4]=d+.42,n[c*6+5]=u}this.rain.geometry.attributes.position.needsUpdate=!0;let o=this.splash.geometry.attributes.position.array;for(let c=0;c<o.length;c+=3){let h=i.x+Math.random()*30-15,u=i.z+Math.random()*30-15,d=Math.floor(h),f=Math.floor(u),p=d>=0&&f>=0&&d<46&&f<35&&this.map.roof[f*46+d];o[c]=h,o[c+1]=p?-50:Math.random()*.06,o[c+2]=u}this.splash.geometry.attributes.position.needsUpdate=!0,this.nextLightning-=t,this.nextLightning<0&&(this.lightning=1,this.nextLightning=12+Math.random()*20,this.thunderIn=.6+Math.random()*1.5),this.thunderIn!==void 0&&(this.thunderIn-=t,this.thunderIn<0&&(this.thunderIn=void 0,this.onThunder&&this.onThunder()));let l=this.lightning>0?Math.random()>.3?this.lightning:.1:0;this.lightning=Math.max(0,this.lightning-t*1.8),this.moon.intensity=.55+l*6,this.hemi.intensity=.35+l*1.2,this.sky.material.uniforms.flash.value=l,this.sky.material.uniforms.time.value=e;for(let c of this.policeLights){let h=(e*2.2+c.phase)%2,u=Math.sin(e*30)>0;c.red.intensity=h<1&&u?40:0,c.blue.intensity=h>=1&&u?55:0,c.r.material.color.setHex(h<1&&u?16715808:3145732),c.b.material.color.setHex(h>=1&&u?1065215:133168)}for(let c of this.flicker){let h=Math.random()<c.rate;c.light.intensity=h?c.base*.1:c.base*(.9+Math.random()*.1),c.fill&&(c.fill.intensity=h?.3:c.fillBase),c.mat&&c.mat.color.setHex(h?4202512:16756848)}this.swingLamp&&(this.swingLamp.rotation.z=Math.sin(e*1.3)*.18,this.swingLamp.rotation.x=Math.sin(e*.9)*.1);for(let c of this.dyn)c.t>0?(c.t-=t,c.l.intensity=Math.max(0,c.t/c.dur)**2*c.peak):c.l.intensity=0;if(Math.random()<.05)for(let c of this.leds)Math.random()<.2&&(c.visible=!c.visible);this.extraction&&(this.extraction.material.opacity=.12+Math.sin(e*3)*.05)}},hx={uniforms:{tDiffuse:{value:null},time:{value:0},damage:{value:0},flash:{value:0},command:{value:0},vignette:{value:.9},grain:{value:.03},aberration:{value:.0015},suppress:{value:0},thermal:{value:0},stun:{value:0},resolution:{value:new Tt(1,1)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float time, damage, flash, command, vignette, grain, aberration, suppress, thermal, stun; uniform vec2 resolution;
    varying vec2 vUv;
    float rand(vec2 c){ return fract(sin(dot(c, vec2(12.9898,78.233)))*43758.5453); }
    void main(){
      vec2 uv = vUv;
      if (stun > 0.0) uv += vec2(sin(uv.y*20.+time*9.), cos(uv.x*17.+time*7.))*0.006*stun;
      vec2 dc = uv - 0.5;
      float r2 = dot(dc, dc);
      float ab = aberration + damage*0.006 + suppress*0.004 + stun*0.01;
      vec3 col;
      col.r = texture2D(tDiffuse, uv + dc*ab*2.).r;
      col.g = texture2D(tDiffuse, uv).g;
      col.b = texture2D(tDiffuse, uv - dc*ab*2.).b;
      // desfoque radial por supress\xE3o
      if (suppress > 0.01) {
        vec3 b = vec3(0.);
        for (int i=1;i<6;i++){ b += texture2D(tDiffuse, uv - dc*float(i)*0.008*suppress).rgb; }
        col = mix(col, b/5., smoothstep(0.02, 0.2, r2)*suppress);
      }
      // grada\xE7\xE3o cinematogr\xE1fica (sombras frias, altas quentes)
      float l = dot(col, vec3(0.2126,0.7152,0.0722));
      col = mix(col, col*vec3(0.86,0.96,1.12), (1.-smoothstep(0.0,0.45,l))*0.55);
      col = mix(col, col*vec3(1.08,1.0,0.9), smoothstep(0.4,1.0,l)*0.4);
      col = mix(vec3(l), col, 1.06);
      // modo comando: holograma t\xE1tico
      if (command > 0.0) {
        vec3 holo = vec3(0.05,0.35,0.42)*l*2.2 + vec3(0.0,0.06,0.08);
        float scan = 0.85 + 0.15*sin(uv.y*resolution.y*1.2 + time*30.);
        col = mix(col, holo*scan + col*0.35, command*0.65);
      }
      // visor t\xE9rmico
      if (thermal > 0.0) {
        vec3 th = mix(vec3(0.02,0.02,0.15), vec3(0.4,0.1,0.6), smoothstep(0.0,0.3,l));
        th = mix(th, vec3(1.0,0.6,0.1), smoothstep(0.3,0.8,l));
        col = mix(col, th, thermal*0.35);
      }
      // dano
      col = mix(col, col*vec3(1.3,0.4,0.4), damage*smoothstep(0.05,0.35,r2));
      col *= 1.0 - damage*0.3*smoothstep(0.1,0.5,r2);
      // vinheta
      col *= 1.0 - smoothstep(0.18, 0.75, r2*vignette*1.6)*0.75;
      // gr\xE3o
      col += (rand(uv*resolution + time*61.) - 0.5) * grain;
      // atordoamento por flashbang
      col = mix(col, vec3(1.0), clamp(flash,0.,1.));
      gl_FragColor = vec4(col, 1.);
    }`};function ld(s,t,e,i,n,r){let a=s.getSize(new Tt),o=new cl(s);o.addPass(new Yr(t,e));let l=null;r==="ultra"&&(l=new Ys(t,e,a.x,a.y),l.output=Ys.OUTPUT.Default,l.blendIntensity=.9,l.updateGtaoMaterial({radius:.6,distanceExponent:1,thickness:1,scale:1,samples:12}),o.addPass(l));let c=new Yr(i,n);c.clear=!1,c.clearDepth=!0,o.addPass(c);let h=new qs(new Tt(a.x,a.y),r==="low"?.45:.62,.55,.72);o.addPass(h);let u=new Xs(hx);return o.addPass(u),o.addPass(new hl),{composer:o,fin:u,bloom:h,gtao:l}}var jr=class{constructor(t,e,i,n){this.N=i,this.pos=new Float32Array(i*3),this.vel=new Float32Array(i*3),this.col=new Float32Array(i*4),this.size=new Float32Array(i),this.life=new Float32Array(i),this.max=new Float32Array(i),this.grow=new Float32Array(i),this.grav=new Float32Array(i),this.drag=new Float32Array(i),this.a0=new Float32Array(i),this.rot=new Float32Array(i),this.next=0;let r=new be;r.setAttribute("position",new De(this.pos,3)),r.setAttribute("color",new De(this.col,4)),r.setAttribute("size",new De(this.size,1)),r.setAttribute("rot",new De(this.rot,1)),this.mat=new le({transparent:!0,depthWrite:!1,blending:n?je:Nn,uniforms:{map:{value:e},scale:{value:600}},vertexShader:`attribute float size; attribute vec4 color; attribute float rot; varying vec4 vC; varying float vR; uniform float scale;
        void main(){ vC = color; vR = rot; vec4 mv = modelViewMatrix*vec4(position,1.); gl_PointSize = size*scale/max(0.1,-mv.z); gl_Position = projectionMatrix*mv; }`,fragmentShader:`uniform sampler2D map; varying vec4 vC; varying float vR;
        void main(){ vec2 p = gl_PointCoord - 0.5; float c = cos(vR), s = sin(vR); p = mat2(c,-s,s,c)*p + 0.5; vec4 t = texture2D(map, p); gl_FragColor = vec4(vC.rgb*t.rgb, vC.a*t.a); if (gl_FragColor.a < 0.003) discard; }`}),this.points=new $n(r,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=n?11:10,t.add(this.points);for(let a=0;a<i;a++)this.pos[a*3+1]=-100}spawn(t,e,i,n,r,a,o,l,c,h,u,d,f,p=0,x=0){let m=this.next;return this.next=(this.next+1)%this.N,this.pos.set([t,e,i],m*3),this.vel.set([n,r,a],m*3),this.col.set([h,u,d,f],m*4),this.life[m]=o,this.max[m]=o,this.size[m]=l,this.grow[m]=c,this.grav[m]=p,this.drag[m]=x,this.a0[m]=f,this.rot[m]=Math.random()*6.28,m}update(t){for(let i=0;i<this.N;i++){if(this.life[i]<=0)continue;if(this.life[i]-=t,this.life[i]<=0){this.pos[i*3+1]=-100,this.col[i*4+3]=0;continue}let n=i*3,r=Math.max(0,1-this.drag[i]*t);this.vel[n]*=r,this.vel[n+1]=this.vel[n+1]*r-this.grav[i]*t,this.vel[n+2]*=r,this.pos[n]+=this.vel[n]*t,this.pos[n+1]+=this.vel[n+1]*t,this.pos[n+2]+=this.vel[n+2]*t,this.pos[n+1]<.01&&this.grav[i]>0&&(this.pos[n+1]=.01,this.vel[n+1]*=-.3,this.vel[n]*=.6,this.vel[n+2]*=.6),this.size[i]+=this.grow[i]*t;let a=this.life[i]/this.max[i];this.col[i*4+3]=this.a0[i]*Math.min(1,a*3)*(a<1,1),this.rot[i]+=t*.3}let e=this.points.geometry;e.attributes.position.needsUpdate=e.attributes.color.needsUpdate=e.attributes.size.needsUpdate=e.attributes.rot.needsUpdate=!0}},pl=class{constructor(t,e,i,n){this.scene=t,this.T=e,this.world=n,this.add=new jr(t,e.glow,1500,!0),this.smoke=new jr(t,e.smoke,1800,!1),this.fire=new jr(t,e.flash,500,!0),this.decals=[];let r=new Ee(1,1);this.holeMat=new Vt({map:e.bulletHole,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,roughness:1}),this.bloodMat=new Vt({map:e.blood,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,roughness:.3}),this.scorchMat=new re({map:e.scorch,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4});for(let u=0;u<260;u++){let d=new st(r,this.holeMat);d.visible=!1,t.add(d),this.decals.push(d)}this.di=0,this.tracers=[];let a=new Xt(.012,.012,1);a.translate(0,0,-.5);let o=new re({color:16765066,transparent:!0,blending:je,depthWrite:!1});for(let u=0;u<40;u++){let d=new st(a,o.clone());d.visible=!1,t.add(d),this.tracers.push({m:d,t:0,from:new I,to:new I,len:0})}this.flashes=[];for(let u=0;u<12;u++){let d=new Kn(new wn({map:e.flash,blending:je,depthWrite:!1,transparent:!0}));d.visible=!1,t.add(d),this.flashes.push({s:d,t:0})}this.shells=[];let l=new _e(.0045,.0045,.03,6);l.rotateZ(Math.PI/2);let c=new Vt({color:13148240,metalness:1,roughness:.25});for(let u=0;u<40;u++){let d=new st(l,c);d.visible=!1,t.add(d),this.shells.push({m:d,v:new I,t:0,w:new I})}this.chunks=[];let h=new Xt(1,1,1);for(let u=0;u<90;u++){let d=new st(h,i.drywall);d.castShadow=!0,d.visible=!1,t.add(d),this.chunks.push({m:d,v:new I,w:new I,t:0})}this.ci=0,this.si=0,this.ti=0,this.fi=0}decal(t,e,i="hole",n=.09){let r=this.decals[this.di];this.di=(this.di+1)%this.decals.length,r.material=i==="blood"?this.bloodMat:i==="scorch"?this.scorchMat:this.holeMat,r.position.set(t.x+e.x*.006,t.y+e.y*.006,t.z+e.z*.006),r.lookAt(t.x+e.x,t.y+e.y,t.z+e.z),r.rotateZ(Math.random()*6.28),r.scale.setScalar(n*(.8+Math.random()*.4)),r.visible=!0}clearDecals(){for(let t of this.decals)t.visible=!1}impact(t,e,i){let n=i==="metal"?14:i==="wood"?4:8;for(let a=0;a<n;a++){let o=new I(e.x+(Math.random()-.5)*1.4,e.y+(Math.random()-.5)*1.4+.3,e.z+(Math.random()-.5)*1.4).multiplyScalar(2+Math.random()*4);this.add.spawn(t.x,t.y,t.z,o.x,o.y,o.z,.15+Math.random()*.25,.025,-.05,1,.75,.4,1,9.8,1)}let r=i==="wood"?[.45,.35,.25]:[.55,.53,.5];for(let a=0;a<5;a++)this.smoke.spawn(t.x+e.x*.05,t.y+e.y*.05,t.z+e.z*.05,e.x*(.5+Math.random())+(Math.random()-.5)*.5,e.y*.5+Math.random()*.4,e.z*(.5+Math.random())+(Math.random()-.5)*.5,.7+Math.random()*.6,.12,.6,r[0],r[1],r[2],.45,-.1,2);for(let a=0;a<3;a++)this.chunk(t,e,.015+Math.random()*.02,1.2)}blood(t,e){for(let i=0;i<14;i++)this.smoke.spawn(t.x,t.y,t.z,e.x*(1+Math.random()*2)+(Math.random()-.5),e.y+(Math.random()-.3),e.z*(1+Math.random()*2)+(Math.random()-.5),.35+Math.random()*.3,.08,.5,.45,.02,.02,.85,3,3)}muzzle(t,e,i=1){let n=this.flashes[this.fi];this.fi=(this.fi+1)%this.flashes.length,n.s.position.copy(t),n.s.scale.setScalar(.35*i*(.8+Math.random()*.4)),n.s.material.rotation=Math.random()*6.28,n.s.visible=!0,n.t=.045;for(let r=0;r<3;r++)this.smoke.spawn(t.x,t.y,t.z,e.x*1.5+(Math.random()-.5)*.3,e.y*1.5+.3,e.z*1.5+(Math.random()-.5)*.3,.6,.06,.5,.7,.7,.72,.18,-.2,2.5);this.world.flash(t,16756832,18*i,.06,8)}tracer(t,e){let i=this.tracers[this.ti];this.ti=(this.ti+1)%this.tracers.length,i.from.copy(t),i.to.copy(e),i.len=t.distanceTo(e),i.t=0,i.m.position.copy(t),i.m.lookAt(e),i.m.visible=!0,i.speed=320}shell(t,e){let i=this.shells[this.si];this.si=(this.si+1)%this.shells.length,i.m.position.copy(t),i.v.copy(e),i.w.set(Math.random()*20,Math.random()*20,Math.random()*20),i.t=2.5,i.m.visible=!0,i.bounced=!1}chunk(t,e,i,n,r){let a=this.chunks[this.ci];this.ci=(this.ci+1)%this.chunks.length,a.m.position.copy(t),a.m.scale.set(i*(.5+Math.random()),i*(.5+Math.random()),i*(.5+Math.random())),r&&(a.m.material=r),a.v.set(e.x*n+(Math.random()-.5)*n,e.y*n+Math.random()*n,e.z*n+(Math.random()-.5)*n),a.w.set(Math.random()*10,Math.random()*10,Math.random()*10),a.t=4,a.m.visible=!0}explosion(t,e=1){for(let i=0;i<40*e;i++){let n=Math.random()*6.28,r=Math.random()*3.14,a=4+Math.random()*8;this.fire.spawn(t.x,t.y+.2,t.z,Math.cos(n)*Math.sin(r)*a,Math.abs(Math.cos(r))*a*.7,Math.sin(n)*Math.sin(r)*a,.25+Math.random()*.3,.5,2.5,1,.7,.35,1,0,6)}for(let i=0;i<60*e;i++){let n=Math.random()*6.28,r=Math.random()*5;this.add.spawn(t.x,t.y+.2,t.z,Math.cos(n)*r*2,Math.random()*7,Math.sin(n)*r*2,.6+Math.random()*.8,.03,0,1,.7,.3,1,9.8,.5)}for(let i=0;i<30*e;i++){let n=Math.random()*6.28,r=.5+Math.random()*2.5;this.smoke.spawn(t.x,t.y+.4,t.z,Math.cos(n)*r,.4+Math.random()*1.2,Math.sin(n)*r,3+Math.random()*3,.8,1.2,.18,.17,.16,.8,-.05,.9)}this.world.flash(t.clone().setY(t.y+.6),16748608,400*e,.5,16)}smokeCloud(t){for(let e=0;e<6;e++){let i=Math.random()*6.28,n=.4+Math.random()*1.4;this.smoke.spawn(t.x+(Math.random()-.5)*.4,.3+Math.random()*.6,t.z+(Math.random()-.5)*.4,Math.cos(i)*n,.12+Math.random()*.4,Math.sin(i)*n,7+Math.random()*3,1.3,.55,.72,.73,.75,.75,-.02,.55)}}fireArea(t,e){for(let i=0;i<3;i++){let n=Math.random()*6.28,r=Math.sqrt(Math.random())*e;this.fire.spawn(t.x+Math.cos(n)*r,.05,t.z+Math.sin(n)*r,(Math.random()-.5)*.3,1.2+Math.random()*1.5,(Math.random()-.5)*.3,.4+Math.random()*.5,.35,.6,1,.55,.2,.9,-1,1)}Math.random()<.4&&this.smoke.spawn(t.x+(Math.random()-.5)*e,1.2,t.z+(Math.random()-.5)*e,0,1,0,2.5,.6,1,.08,.07,.07,.6,-.2,.5)}sparkle(t,e){for(let i=0;i<24;i++){let n=Math.random()*6.28;this.add.spawn(t.x,t.y,t.z,Math.cos(n)*3,Math.random()*3,Math.sin(n)*3,.5,.05,-.05,e[0],e[1],e[2],1,5,2)}}ring(t,e,i=15){this.rings=this.rings||[];let n=new st(new fn(.9,1,64),new re({color:e,transparent:!0,opacity:.9,blending:je,depthWrite:!1,depthTest:!1,side:Ue}));n.rotation.x=-Math.PI/2,n.position.set(t.x,.1,t.z),n.renderOrder=998,this.scene.add(n),this.rings.push({m:n,t:0,maxR:i})}update(t,e){this.add.update(t),this.smoke.update(t),this.fire.update(t);let i=e?window.innerHeight*.5/Math.tan(Hi.degToRad(e.fov*.5)):600;this.add.mat.uniforms.scale.value=this.smoke.mat.uniforms.scale.value=this.fire.mat.uniforms.scale.value=i*.5;for(let n of this.flashes)n.t>0&&(n.t-=t,n.t<=0&&(n.s.visible=!1));for(let n of this.tracers){if(!n.m.visible)continue;n.t+=t*n.speed;let r=Math.min(3,n.len),a=Math.min(n.len,n.t),o=Math.max(0,a-r);n.m.position.copy(n.from).lerp(n.to,o/n.len),n.m.scale.set(1,1,Math.max(.01,a-o)),n.t>n.len+r&&(n.m.visible=!1)}for(let n of this.shells)n.t<=0||(n.t-=t,n.v.y-=9.8*t,n.m.position.addScaledVector(n.v,t),n.m.rotation.x+=n.w.x*t,n.m.rotation.y+=n.w.y*t,n.m.position.y<.01&&(n.m.position.y=.01,n.v.y*=-.35,n.v.x*=.5,n.v.z*=.5,n.w.multiplyScalar(.5),n.bounced||(n.bounced=!0,this.onShellBounce&&this.onShellBounce(n.m.position))),n.t<=0&&(n.m.visible=!1));for(let n of this.chunks){if(n.t<=0)continue;n.t-=t,n.v.y-=9.8*t,n.m.position.addScaledVector(n.v,t),n.m.rotation.x+=n.w.x*t,n.m.rotation.z+=n.w.z*t;let r=n.m.scale.y*.5;n.m.position.y<r&&(n.m.position.y=r,n.v.y*=-.25,n.v.x*=.6,n.v.z*=.6,n.w.multiplyScalar(.6)),n.t<=0&&(n.m.visible=!1)}if(this.rings)for(let n=this.rings.length-1;n>=0;n--){let r=this.rings[n];r.t+=t;let a=.5+r.t*r.maxR;r.m.scale.set(a,a,a),r.m.material.opacity=Math.max(0,1-r.t),r.t>1&&(this.scene.remove(r.m),r.m.geometry.dispose(),r.m.material.dispose(),this.rings.splice(n,1))}}};var ml=class{constructor(){this.ctx=null,this.enabled=!0}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=.8;let i=e.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=6,i.attack.value=.002,i.release.value=.2,this.muffle=e.createBiquadFilter(),this.muffle.type="lowpass",this.muffle.frequency.value=2e4,this.master.connect(this.muffle),this.muffle.connect(i),i.connect(e.destination),this.reverb=e.createConvolver(),this.reverb.buffer=this.impulse(1.6,2.6),this.wet=e.createGain(),this.wet.gain.value=.35,this.reverb.connect(this.wet),this.wet.connect(this.master);let n=e.sampleRate*2;this.noise=e.createBuffer(1,n,e.sampleRate);let r=this.noise.getChannelData(0);for(let l=0;l<n;l++)r[l]=Math.random()*2-1;this.brown=e.createBuffer(1,n,e.sampleRate);let a=this.brown.getChannelData(0),o=0;for(let l=0;l<n;l++)o=(o+.02*(Math.random()*2-1))/1.02,a[l]=o*3.5;this.startAmbient()}impulse(t,e){let i=this.ctx,n=i.sampleRate*t,r=i.createBuffer(2,n,i.sampleRate);for(let a=0;a<2;a++){let o=r.getChannelData(a);for(let l=0;l<n;l++)o[l]=(Math.random()*2-1)*Math.pow(1-l/n,e)}return r}setListener(t,e,i){if(!this.ctx)return;let n=this.ctx.listener,r=this.ctx.currentTime;n.positionX?(n.positionX.setValueAtTime(t.x,r),n.positionY.setValueAtTime(t.y,r),n.positionZ.setValueAtTime(t.z,r),n.forwardX.setValueAtTime(e.x,r),n.forwardY.setValueAtTime(e.y,r),n.forwardZ.setValueAtTime(e.z,r),n.upX.setValueAtTime(i.x,r),n.upY.setValueAtTime(i.y,r),n.upZ.setValueAtTime(i.z,r)):(n.setPosition(t.x,t.y,t.z),n.setOrientation(e.x,e.y,e.z,i.x,i.y,i.z))}deafen(t,e){if(!this.ctx)return;let i=this.ctx.currentTime,n=this.muffle.frequency;n.cancelScheduledValues(i),n.setValueAtTime(300+(1-t)*3e3,i),n.exponentialRampToValueAtTime(2e4,i+e)}out(t,e,i,n=3,r=.3){let a=this.ctx,o=a.createGain();o.gain.value=i;let l=o;if(e){let c=a.createBiquadFilter();c.type="lowpass",c.frequency.value=650,o.connect(c),l=c,o.gain.value=i*.55}if(t){let c=a.createPanner();c.panningModel="HRTF",c.distanceModel="inverse",c.refDistance=n,c.maxDistance=200,c.rolloffFactor=1.1,c.positionX?(c.positionX.value=t.x,c.positionY.value=t.y,c.positionZ.value=t.z):c.setPosition(t.x,t.y,t.z),l.connect(c),l=c}if(l.connect(this.master),r){let c=a.createGain();c.gain.value=r,l.connect(c),c.connect(this.reverb)}return o}noiseSrc(t=1){let e=this.ctx.createBufferSource();return e.buffer=this.noise,e.playbackRate.value=t,e}env(t,e,i,n,r){t.gain.setValueAtTime(1e-4,e),t.gain.exponentialRampToValueAtTime(n,e+i),t.gain.exponentialRampToValueAtTime(1e-4,e+i+r)}shot(t,e,i,n){if(!this.ctx)return;let r=this.ctx,a=r.currentTime,o={rifle:{f:1400,q:.6,dec:.22,thump:70,vol:1,crack:3800},smg:{f:1800,q:.8,dec:.13,thump:95,vol:.75,crack:3e3},shotgun:{f:700,q:.5,dec:.38,thump:50,vol:1.2,crack:2200},dmr:{f:1e3,q:.5,dec:.35,thump:55,vol:1.3,crack:4200},pistol:{f:1600,q:.9,dec:.14,thump:110,vol:.7,crack:3200}}[t]||{},l=this.out(e,i,(n?.55:1)*o.vol,n?1:6,.45),c=this.noiseSrc(.9+Math.random()*.2),h=r.createBiquadFilter();h.type="bandpass",h.frequency.value=o.f*(.9+Math.random()*.2),h.Q.value=o.q;let u=r.createGain();this.env(u,a,.002,1.4,o.dec),c.connect(h),h.connect(u),u.connect(l),c.start(a,Math.random()),c.stop(a+o.dec+.1);let d=this.noiseSrc(1.5),f=r.createBiquadFilter();f.type="highpass",f.frequency.value=o.crack;let p=r.createGain();this.env(p,a,.001,.9,.05),d.connect(f),f.connect(p),p.connect(l),d.start(a,Math.random()),d.stop(a+.1);let x=r.createOscillator();x.type="sine",x.frequency.setValueAtTime(o.thump*2.2,a),x.frequency.exponentialRampToValueAtTime(o.thump*.5,a+.15);let m=r.createGain();if(this.env(m,a,.002,1.2,.18),x.connect(m),m.connect(l),x.start(a),x.stop(a+.25),!n){let g=this.noiseSrc(.5),y=r.createBiquadFilter();y.type="lowpass",y.frequency.value=500;let E=r.createGain();this.env(E,a+.02,.03,.5,.9),g.connect(y),y.connect(E),E.connect(l),g.start(a,Math.random()),g.stop(a+1.1)}}play(t,e,i=!1,n=1){if(!this.ctx)return;let r=this.ctx,a=r.currentTime,o=this.out(e,i,n,2,.25),l=(h,u,d,f,p,x,m=1,g=0)=>{let y=this.noiseSrc(m),E=r.createBiquadFilter();E.type=u,E.frequency.value=h,E.Q.value=d;let _=r.createGain();this.env(_,a+g,f,p,x),y.connect(E),E.connect(_),_.connect(o),y.start(a+g,Math.random()),y.stop(a+g+f+x+.05)},c=(h,u,d,f,p,x,m=0)=>{let g=r.createOscillator();g.type=d,g.frequency.setValueAtTime(h,a+m),g.frequency.exponentialRampToValueAtTime(Math.max(1,u),a+m+f+x);let y=r.createGain();this.env(y,a+m,f,p,x),g.connect(y),y.connect(o),g.start(a+m),g.stop(a+m+f+x+.05)};switch(t){case"step":l(500+Math.random()*300,"bandpass",1.2,.005,.5,.08,.8),l(2500,"highpass",1,.002,.12,.03,1,.02);break;case"stepWet":l(900,"bandpass",.8,.005,.5,.12,.7),l(4e3,"highpass",1,.01,.2,.1);break;case"reload":l(2400,"bandpass",3,.002,.6,.04),l(1600,"bandpass",4,.002,.8,.05,1,.35),c(900,600,"square",.002,.05,.03,.36);break;case"bolt":l(3e3,"bandpass",5,.002,.7,.04),l(2e3,"bandpass",5,.002,.7,.05,1,.12);break;case"shell":c(5200,4800,"triangle",.001,.08,.08),c(6100,5900,"triangle",.001,.05,.05,.09);break;case"empty":l(3500,"bandpass",6,.001,.5,.03);break;case"hit":l(300,"lowpass",1,.002,1.2,.12),c(160,60,"sine",.002,.8,.1);break;case"hitmarker":c(1800,1700,"square",.001,.08,.04);break;case"headshot":c(2600,2400,"square",.001,.1,.05),l(6e3,"highpass",1,.001,.4,.06);break;case"impactWall":l(1800+Math.random()*800,"bandpass",1.5,.001,.6,.06);break;case"impactWood":l(700,"bandpass",2,.001,.8,.08);break;case"ricochet":c(3e3+Math.random()*1500,900,"sine",.001,.12,.35);break;case"glass":for(let h=0;h<6;h++)c(3e3+Math.random()*4e3,2e3,"sine",.001,.15,.2+Math.random()*.3,h*.04);l(6e3,"highpass",1,.002,.7,.3);break;case"wood":l(400,"bandpass",1,.003,1.2,.25,.6),l(1200,"bandpass",2,.002,.6,.15,1,.05);break;case"explosion":{let h=r.createBufferSource();h.buffer=this.brown;let u=r.createGain();this.env(u,a,.005,3.5,1.8);let d=r.createBiquadFilter();d.type="lowpass",d.frequency.setValueAtTime(3e3,a),d.frequency.exponentialRampToValueAtTime(120,a+1.5),h.connect(d),d.connect(u),u.connect(o),h.start(a),h.stop(a+2),c(90,25,"sine",.005,2.5,1.2),l(2500,"bandpass",.5,.001,1.5,.2);break}case"flashbang":l(3e3,"highpass",.5,.001,3,.25),c(80,30,"sine",.002,2,.4);break;case"pin":l(5e3,"bandpass",6,.001,.4,.04),c(2800,2700,"triangle",.001,.08,.2,.05);break;case"bounce":l(1500,"bandpass",3,.001,.5,.05);break;case"smoke":{let h=this.noiseSrc(.6),u=r.createBiquadFilter();u.type="bandpass",u.frequency.value=1800;let d=r.createGain();d.gain.setValueAtTime(1e-4,a),d.gain.exponentialRampToValueAtTime(.5,a+.1),d.gain.exponentialRampToValueAtTime(1e-4,a+3),h.connect(u),u.connect(d),d.connect(o),h.start(a),h.stop(a+3);break}case"beep":c(1900,1900,"square",.002,.15,.08);break;case"beepFast":for(let h=0;h<4;h++)c(2200,2200,"square",.002,.12,.05,h*.12);break;case"pulse":c(70,40,"sine",.01,1.5,.8),c(400,120,"sine",.01,.3,.6);break;case"heartbeat":c(60,40,"sine",.01,1.2,.12),c(55,35,"sine",.01,.9,.12,.2);break;case"emp":c(120,2400,"sawtooth",.02,.4,.6),l(4e3,"bandpass",2,.01,.6,.5);break;case"zap":c(800,200,"sawtooth",.002,.5,.4),l(3e3,"bandpass",1,.002,.8,.4);break;case"fire":{let h=r.createBufferSource();h.buffer=this.brown;let u=r.createGain();this.env(u,a,.2,1.4,1.2),h.connect(u),u.connect(o),h.start(a),h.stop(a+1.6),l(2e3,"bandpass",.5,.1,.4,1);break}case"whiz":{let h=r.createOscillator();h.type="sine";let u=r.createGain();h.frequency.setValueAtTime(2400,a),h.frequency.exponentialRampToValueAtTime(700,a+.18),this.env(u,a,.01,.25,.16),h.connect(u),u.connect(o),h.start(a),h.stop(a+.25),l(5e3,"bandpass",2,.01,.4,.12);break}case"thunder":{let h=r.createBufferSource();h.buffer=this.brown;let u=r.createGain();u.gain.setValueAtTime(1e-4,a),u.gain.exponentialRampToValueAtTime(2.2,a+.15),u.gain.exponentialRampToValueAtTime(.6,a+1),u.gain.exponentialRampToValueAtTime(1e-4,a+4);let d=r.createBiquadFilter();d.type="lowpass",d.frequency.value=400,h.loop=!0,h.connect(d),d.connect(u),u.connect(o),h.start(a),h.stop(a+4.2);break}case"ui":c(1200,1500,"sine",.002,.12,.06);break;case"uiBig":c(300,600,"sawtooth",.005,.2,.25),c(600,1200,"sine",.005,.2,.3,.1);break;case"radio":l(2500,"bandpass",2,.002,.3,.12),c(1400,1400,"square",.001,.08,.05,.13);break;case"plant":for(let h=0;h<3;h++)c(1e3+h*300,1e3+h*300,"square",.002,.12,.05,h*.1);l(800,"bandpass",3,.002,.6,.08);break;case"reinforce":l(200,"lowpass",1,.01,1.2,.5),c(220,180,"square",.01,.15,.3),l(3e3,"bandpass",4,.01,.3,.3,1,.3);break;case"melee":l(500,"bandpass",1,.002,1.3,.15);break;case"grunt":c(180,120,"sawtooth",.01,.15,.15);break;case"bandage":l(3e3,"bandpass",1,.05,.3,.6);break;case"tinnitus":{let h=r.createOscillator();h.frequency.value=4100;let u=r.createGain();u.gain.setValueAtTime(1e-4,a),u.gain.exponentialRampToValueAtTime(.12*n,a+.05),u.gain.exponentialRampToValueAtTime(1e-4,a+4.5),h.connect(u),u.connect(this.ctx.destination),h.start(a),h.stop(a+4.6);break}}}startAmbient(){let t=this.ctx,e=t.createBufferSource();e.buffer=this.noise,e.loop=!0;let i=t.createBiquadFilter();i.type="bandpass",i.frequency.value=2800,i.Q.value=.4;let n=t.createGain();n.gain.value=.09,e.connect(i),i.connect(n),n.connect(this.master),e.start(),this.rainGain=n;let r=t.createBufferSource();r.buffer=this.brown,r.loop=!0;let a=t.createGain();a.gain.value=.12;let o=t.createBiquadFilter();o.type="lowpass",o.frequency.value=260,r.connect(o),o.connect(a),a.connect(this.master),r.start();let l=t.createOscillator();l.type="triangle";let c=t.createOscillator();c.frequency.value=.18;let h=t.createGain();h.gain.value=180,c.connect(h),h.connect(l.frequency),l.frequency.value=720;let u=t.createGain();u.gain.value=.006;let d=t.createBiquadFilter();d.type="lowpass",d.frequency.value=1200,l.connect(d),d.connect(u),u.connect(this.reverb),u.connect(this.master),l.start(),c.start()}setIndoor(t){this.rainGain&&this.rainGain.gain.setTargetAtTime(t?.035:.1,this.ctx.currentTime,.4)}};var gi={HK416:{name:"HK416",cal:"5,56\xD745mm",type:"rifle",dmg:34,rpm:850,mag:30,mags:5,reload:2.4,spread:.028,ads:.0035,recoil:.016,hrecoil:.006,auto:!0,range:40,optic:"holo",len:.86,fov:48,pitch:1},M4_BENELLI:{name:"Benelli M4",cal:"12 gauge",type:"shotgun",dmg:17,pellets:9,rpm:240,mag:7,mags:4,reload:.55,perShell:!0,spread:.07,ads:.05,recoil:.05,hrecoil:.015,auto:!1,range:9,optic:"ghost",len:.96,fov:58,pitch:.55},MP5:{name:"MP5A3",cal:"9\xD719mm",type:"smg",dmg:26,rpm:800,mag:30,mags:5,reload:2.1,spread:.03,ads:.006,recoil:.009,hrecoil:.005,auto:!0,range:20,optic:"reddot",len:.68,fov:55,pitch:1.35},SCAR:{name:"FN SCAR-L",cal:"5,56\xD745mm",type:"rifle",dmg:37,rpm:625,mag:30,mags:5,reload:2.5,spread:.027,ads:.003,recoil:.018,hrecoil:.006,auto:!0,range:45,optic:"acog",len:.89,fov:38,pitch:.95},MK14:{name:"Mk 14 EBR",cal:"7,62\xD751mm",type:"dmr",dmg:64,rpm:380,mag:20,mags:4,reload:2.8,spread:.035,ads:.0012,recoil:.04,hrecoil:.008,auto:!1,range:70,optic:"acog",len:1.05,fov:30,pitch:.8},VECTOR:{name:"KRISS Vector",cal:".45 ACP",type:"smg",dmg:25,rpm:1100,mag:25,mags:5,reload:2.2,spread:.032,ads:.006,recoil:.008,hrecoil:.006,auto:!0,range:16,optic:"reddot",len:.62,fov:56,pitch:1.2},UMP45:{name:"HK UMP45",cal:".45 ACP",type:"smg",dmg:31,rpm:600,mag:25,mags:5,reload:2.3,spread:.03,ads:.0055,recoil:.012,hrecoil:.005,auto:!0,range:20,optic:"holo",len:.69,fov:55,pitch:1.1},AK12:{name:"AK-12",cal:"5,45\xD739mm",type:"rifle",dmg:36,rpm:700,mag:30,mags:5,reload:2.6,spread:.03,ads:.0035,recoil:.019,hrecoil:.008,auto:!0,range:40,optic:"reddot",len:.94,fov:50,pitch:.9,curved:!0},SAIGA:{name:"Saiga-12K",cal:"12 gauge",type:"shotgun",dmg:16,pellets:9,rpm:300,mag:10,mags:3,reload:2.9,spread:.075,ads:.055,recoil:.045,hrecoil:.016,auto:!1,range:9,optic:"reddot",len:.9,fov:58,pitch:.6,curved:!0},P90:{name:"FN P90",cal:"5,7\xD728mm",type:"smg",dmg:24,rpm:900,mag:50,mags:4,reload:2.7,spread:.03,ads:.006,recoil:.007,hrecoil:.004,auto:!0,range:22,optic:"reddot",len:.5,fov:56,pitch:1.4,bullpup:!0},GLOCK:{name:"Glock 17",cal:"9\xD719mm",type:"pistol",dmg:27,rpm:420,mag:17,mags:4,reload:1.7,spread:.035,ads:.008,recoil:.022,hrecoil:.006,auto:!1,range:18,optic:"iron",len:.2,fov:62,pitch:1.3},P226:{name:"SIG P226",cal:"9\xD719mm",type:"pistol",dmg:29,rpm:400,mag:15,mags:4,reload:1.8,spread:.034,ads:.0075,recoil:.024,hrecoil:.006,auto:!1,range:18,optic:"iron",len:.2,fov:62,pitch:1.25},USP45:{name:"HK USP .45",cal:".45 ACP",type:"pistol",dmg:35,rpm:360,mag:12,mags:4,reload:1.8,spread:.036,ads:.008,recoil:.03,hrecoil:.008,auto:!1,range:18,optic:"iron",len:.21,fov:62,pitch:1}},as=[{id:"vulto",name:"VULTO",real:"Sgt. Iara Monteiro",origin:"Brasil \xB7 BOPE",role:"Reconhecimento",color:3134463,primary:"HK416",secondary:"GLOCK",speed:1.06,armor:1,ability:{key:"pulse",name:"Pulso S\xEDsmico",charges:3,desc:"Crava um sensor no ch\xE3o que l\xEA vibra\xE7\xF5es de passos: revela todos os defensores num raio de 15 m atrav\xE9s das paredes por 5 s para todo o time."},gadget:"flash",bio:"Rastreadora de selva. L\xEA o pr\xE9dio como l\xEA a mata."},{id:"trovao",name:"TROV\xC3O",real:"Cb. Diego Arantes",origin:"Brasil \xB7 COT/PF",role:"Brecha pesada",color:16753183,primary:"M4_BENELLI",secondary:"P226",speed:.94,armor:.85,ability:{key:"breach",name:"Carga Hidr\xE1ulica",charges:2,desc:"Fixa uma carga de corte hidr\xE1ulico em parede macia, refor\xE7ada ou barricada e abre um rombo de 3 m. \xDAnica forma de atravessar paredes refor\xE7adas. Pressione F de novo para detonar."},gadget:"flash",bio:"Ex-engenheiro de demoli\xE7\xE3o. Nenhuma parede \xE9 definitiva."},{id:"egide",name:"\xC9GIDE",real:"Ten. Hana Kobayashi",origin:"Jap\xE3o \xB7 SAT",role:"M\xE9dica de combate",color:7208842,primary:"MP5",secondary:"GLOCK",speed:1,armor:1,ability:{key:"stim",name:"Estimulante de Campo",charges:4,desc:"Injeta em si ou no aliado \xE0 frente: +45 de vida, estanca sangramentos e recupera membros feridos. Ordene pelo Modo Comando para curar quem precisa."},gadget:"smoke",bio:"Cirurgi\xE3 de trauma que trocou o hospital pela linha de frente."},{id:"nevoa",name:"N\xC9VOA",real:"Sgt. Mila Novak",origin:"Pol\xF4nia \xB7 GROM",role:"Oculta\xE7\xE3o t\xE9rmica",color:13224447,primary:"SCAR",secondary:"USP45",speed:1,armor:1,ability:{key:"smoke",name:"Fuma\xE7a + Visor T\xE9rmico",charges:3,desc:"Lan\xE7a granadas de fuma\xE7a espessa. Seu visor t\xE9rmico enxerga corpos quentes atrav\xE9s da fuma\xE7a e no escuro (passivo, at\xE9 25 m)."},gadget:"flash",bio:"Some na fuma\xE7a e aparece do lado errado da sala."},{id:"falcao",name:"FALC\xC3O",real:"Sgt. Omar Haddad",origin:"Jord\xE2nia \xB7 SRR",role:"Atirador / anti-gadget",color:16735944,primary:"MK14",secondary:"USP45",speed:.98,armor:.95,ability:{key:"emp",name:"Granada EMP",charges:2,desc:"Pulso eletromagn\xE9tico de 8 m: destr\xF3i c\xE2meras, minas e cancela o sensor de batimentos inimigo. Prepara o caminho para a invas\xE3o."},gadget:"frag",bio:"Paci\xEAncia de atirador de elite, precis\xE3o cir\xFArgica."}],Bn=[{id:"muralha",name:"MURALHA",real:"Sgt. Bruna Teixeira",origin:"Brasil \xB7 GATE",role:"Fortifica\xE7\xE3o",color:16728128,primary:"VECTOR",secondary:"GLOCK",speed:.92,armor:.82,ability:{key:"reinforce",name:"Refor\xE7o Bal\xEDstico",charges:6,desc:"Refor\xE7a paredes macias com placas de a\xE7o: ficam imunes a tiros e explosivos comuns. S\xF3 a carga hidr\xE1ulica as atravessa."},gadget:"frag",bio:"Transforma qualquer c\xF4modo num cofre."},{id:"arapuca",name:"ARAPUCA",real:"Cb. Tom\xE1s Ferreira",origin:"Portugal \xB7 GOE",role:"Armadilhas",color:16765503,primary:"UMP45",secondary:"P226",speed:1,armor:1,ability:{key:"trap",name:"Mina de Choque",charges:3,desc:"Mina de press\xE3o quase invis\xEDvel no ch\xE3o. Quem pisa toma 35 de dano, fica atordoado e \xE9 revelado para a equipe."},gadget:"frag",bio:"Pensa tr\xEAs passos \xE0 frente do invasor."},{id:"sentinela",name:"SENTINELA",real:"Sgt. Ana Kowalczyk",origin:"EUA \xB7 HRT",role:"Vigil\xE2ncia",color:4587474,primary:"AK12",secondary:"USP45",speed:1,armor:.95,ability:{key:"camera",name:"C\xE2mera Blindada",charges:2,desc:"Fixa uma c\xE2mera de vis\xE3o noturna na parede. Atacantes no campo de vis\xE3o s\xE3o marcados para toda a equipe em tempo real."},gadget:"frag",bio:"V\xEA o pr\xE9dio inteiro sem sair do lugar."},{id:"brasa",name:"BRASA",real:"Sd. Rafael Quintero",origin:"M\xE9xico \xB7 FES",role:"Nega\xE7\xE3o de \xE1rea",color:16742938,primary:"SAIGA",secondary:"GLOCK",speed:.96,armor:.9,ability:{key:"fire",name:"Granada Incendi\xE1ria",charges:2,desc:"Termita que incendeia uma \xE1rea de 3 m por 10 s. Fecha corredores e expulsa invasores de cobertura."},gadget:"frag",bio:"Se n\xE3o d\xE1 pra segurar a porta, ele incendeia ela."},{id:"espectro",name:"ESPECTRO",real:"Ten. Lars Eriksen",origin:"Noruega \xB7 FSK",role:"Intelig\xEAncia",color:10710015,primary:"P90",secondary:"P226",speed:1.04,armor:1,ability:{key:"heartbeat",name:"Sensor de Batimentos",charges:4,desc:"Varredura card\xEDaca de 20 m: revela atacantes atrav\xE9s de paredes por 4 s para toda a equipe."},gadget:"frag",bio:"Ouve um cora\xE7\xE3o acelerado a vinte metros."}],TM=[...as,...Bn];var Qr=class{constructor(t,e,i,n){this.game=t,this.op=e,this.team=i,this.slot=n,this.id=e.id,this.isPlayer=!1,this.kills=0,this.deaths=0,this.shots=0,this.hits=0,this.parts=null}reset(t,e,i){let n=this.op;this.x=t,this.z=e,this.yaw=i,this.pitch=0,this.vx=0,this.vz=0,this.hp=100,this.alive=!0,this.crouch=!1,this.crouchT=0,this.lean=0,this.leanT=0,this.sprinting=!1,this.speedNow=0,this.walkPhase=Math.random()*3,this.lastStep=0,this.weapons=[n.primary,n.secondary].map(r=>({key:r,w:gi[r],mag:gi[r].mag,reserve:gi[r].mag*(gi[r].mags-1)})),this.wi=0,this.fireCD=0,this.reloadT=0,this.reloadTotal=0,this.switchT=0,this.charges=n.ability.charges,this.gadgets=n.gadget==="frag"?1:2,this.bandages=2,this.bandageT=0,this.injury={leg:0,arm:0},this.bleed=0,this.stun=0,this.blind=0,this.suppress=0,this.reveal={atk:0,def:0},this.carrying=null,this.deathT=0,this.recoil=0,this.spreadBloom=0,this.lastHitBy=null,this.abilityCD=0,this.melee=0,this.path=null,this.pi=0,this.repath=0,this.target=null,this.reactT=0,this.order=null,this.state="idle",this.stuckT=0,this.burst=0,this.burstPause=0,this.aimErr=.1,this.thinkT=Math.random()*.2,this.heard=null,this.tasks=[],this.taskT=0,this.flags={},this.parts&&(this.parts.root.visible=!this.isPlayer,this.parts.root.rotation.set(0,i,0),this.parts.root.position.set(t,0,e),this.parts.setWeapon(n.primary),this.parts.xray.visible=!1)}get weapon(){return this.weapons[this.wi]}get eyeY(){return 1.62-this.crouchT*.55}get speedMul(){let t=this.op.speed*(1-this.injury.leg*.35);return this.carrying&&(t*=.72),this.stun>0&&(t*=.45),t}dir(){let t=Math.cos(this.pitch);return{x:-Math.sin(this.yaw)*t,y:Math.sin(this.pitch),z:-Math.cos(this.yaw)*t}}hitSpheres(){let t=this.eyeY,e=this.x,i=this.z;if(!this.alive)return[];let n=-Math.sin(this.yaw)*.05,r=-Math.cos(this.yaw)*.05,a=this.leanT*.3,o=Math.cos(this.yaw)*a,l=-Math.sin(this.yaw)*a;return[[e+n+o,t+.02,i+r+l,.13,"head"],[e+o*.6,t-.33,i+l*.6,.24,"torso"],[e+o*.3,t-.66,i+l*.3,.21,"torso"],[e,(t-.8)*.62,i,.19,"leg"],[e,Math.max(.15,(t-.8)*.22),i,.16,"leg"]]}damage(t,e,i,n,r){if(!this.alive)return!1;let a=this.game,o=e==="head"?4:e==="leg"||e==="arm"?.75:1;e!=="head"&&(o*=this.op.armor);let l=t*o;return this.hp-=l,this.lastHitBy=i,e==="leg"&&(this.injury.leg=Math.min(1,this.injury.leg+.5)),e==="arm"&&(this.injury.arm=Math.min(1,this.injury.arm+.5)),l>=18&&e!=="head"&&(this.bleed=Math.min(2.5,this.bleed+.6)),this.isPlayer?a.onPlayerHit(l,n,r):i&&i.team!==this.team&&(this.heard={x:i.x,z:i.z,t:a.time},this.reactT=Math.min(this.reactT,.15)),this.hp<=0?(this.hp=0,a.kill(this,i,e==="head"),!0):!1}heal(t){this.hp=Math.min(100,this.hp+t),this.bleed=0,this.injury.leg=0,this.injury.arm=0}};var ux={recruta:{react:.6,err0:.13,errMin:.035,head:.08,turn:4},veterano:{react:.38,err0:.08,errMin:.02,head:.18,turn:6.5},elite:{react:.24,err0:.05,errMin:.011,head:.3,turn:9}},qt=s=>document.getElementById(s),We=(s,t,e)=>Math.max(t,Math.min(e,s)),qc=(s,t)=>{let e=(t-s)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e},xi=(s,t)=>Math.atan2(-s,-t),Yc={smoke:"smoke",emp:"emp",fire:"fire"},gl=class{constructor(t){Object.assign(this,t),this.keys={},this.mouse={left:!1,right:!1,pressed:!1,dx:0,dy:0},this.settings={sens:1,fov:78,difficulty:"veterano",volume:.8},this.time=0,this.running=!1,this.grenades=[],this.charges=[],this.traps=[],this.cameras=[],this.fires=[],this.smokes=[],this.dyn=new Wt,this.scene.add(this.dyn),this.killfeed=[],this.cmd={on:!1,t:0,energy:1,sel:new Set,mode:"move",pan:new I,zoom:26},this.intel={atk:new Map,def:new Map},this.soundRings=[],this.markers=[],this.raycaster=new br,this.tmpV=new I,this.setupView(),this.hostageModel=sd(this.mats),this.scene.add(this.hostageModel.root),this.fx.onShellBounce=e=>this.sound.play("shell",e,!1,.5),this.world.onThunder=()=>this.sound.play("thunder",null,!1,.8)}setupView(){let t=this.viewScene;this.vmHemi=new Qn(12571903,3156e3,1.1),this.vmKey=new Dn(16773341,1.4),this.vmKey.position.set(.5,1,.3),this.vmFlash=new fi(16756832,0,3,2),this.vmFlash.position.set(.1,0,-.6),this.vmRim=new Dn(10335999,2),this.vmRim.position.set(-1,.4,-1),t.add(this.vmHemi,this.vmKey,this.vmFlash,this.vmRim),this.vm=new Wt,t.add(this.vm),this.vmFlashSprite=new Kn(new wn({map:this.T.flash,blending:je,depthWrite:!1,transparent:!0})),this.vmFlashSprite.visible=!1,this.vmState={kick:0,swayX:0,swayY:0,ads:0,equip:0},this.flashlight=new Oi(16773853,0,26,Math.PI/7,.4,1.4),this.flashlight.position.set(0,0,0),this.camera.add(this.flashlight),this.flashlight.target.position.set(0,0,-1),this.camera.add(this.flashlight.target),this.scene.add(this.camera)}setViewWeapon(t){for(;this.vm.children.length;)this.vm.remove(this.vm.children[0]);let e=t.weapon.key,i=Gc(e,gi,this.mats,{view:!0}),n=t.team==="atk"?this.mats.camoTan:this.mats.camoBlack,r=nd(this.mats,n),a=new Wt;a.add(i.group),gi[e].type==="pistol"&&(r.position.set(0,-.03,.06),r.scale.setScalar(.9)),a.add(r),i.group.add(this.vmFlashSprite),this.vmFlashSprite.position.copy(i.muzzle.position).add(new I(0,0,-.04)),this.vm.add(a),this.vmModel=i,this.vmHolder=a,this.vmState.equip=1}newMatch(t,e,i){if(this.side=t,this.settings.difficulty=i,this.score={atk:0,def:0},this.round=0,this.agents)for(let n of this.agents)this.scene.remove(n.parts.root);this.agents=[],as.forEach((n,r)=>this.agents.push(new Qr(this,n,"atk",r))),Bn.forEach((n,r)=>this.agents.push(new Qr(this,n,"def",r)));for(let n of this.agents)n.parts=al(n.op,n.team,this.mats,gi),this.scene.add(n.parts.root);this.playerHome=this.agents.find(n=>n.op.id===e),this.startRound()}startRound(){this.round++,this.map.reset(),this.fx.clearDecals();for(let n of[this.grenades,this.charges,this.traps,this.cameras,this.fires,this.smokes]){for(let r of n)r.mesh&&this.dyn.remove(r.mesh);n.length=0}for(;this.dyn.children.length;)this.dyn.remove(this.dyn.children[0]);this.intel.atk.clear(),this.intel.def.clear(),this.killfeed=[],this.renderKillfeed();let t=Bn.length,e=[2,3,4,7,8].sort(()=>Math.random()-.5),i=[Math.random()<.5?0:6,Math.random()<.5?1:5,e[0],e[1],e[2]];for(let n of this.agents){let r=n.team==="atk"?ve.attackSpawn[n.slot]:ve.defendSpawn[n.slot];n.isPlayer=n===this.playerHome,n.reset(r[0],r[1],n.team==="atk"?0:Math.PI),n.anchor=ve.anchors[i[n.slot]],n.stage=0,n.entry=ve.entries[[0,1,0,2,4][n.slot]],n.team==="atk"&&Math.random()<.35&&(n.entry=ve.entries[[3,5][Math.floor(Math.random()*2)]]),n.op.id==="trovao"&&(n.entry=ve.entries[1]),n.roamer=n.team==="def"&&(n.slot===4||n.slot===2)}this.player=this.playerHome,this.player.parts.root.visible=!1,this.setDefenderTasks(),this.hostage={x:ve.hostage.x,z:ve.hostage.z,state:"kneel",follower:null,hp:100,yaw:0,walk:0},this.phase="prep",this.phaseT=25,this.timeScale=1,this.roundOver=!1,this.cmd.energy=1,this.cmd.on=!1,this.cmd.sel.clear(),this.cmd.pan.set(this.player.x,0,this.player.z),this.stamina=1,this.adsT=0,this.camShake=0,this.flashT=0,this.damageT=0,this.deadCam=null,this.interactT=0,this.progress=null,this.setViewWeapon(this.player),this.running=!0,this.lastRecoil=0,this.recoilAcc=0,this.stats=this.stats||{},this.banner(`RODADA ${this.round}`,this.side==="atk"?"Prepara\xE7\xE3o: planeje a invas\xE3o com [T] \u2014 Modo Comando":"Prepara\xE7\xE3o: fortifique o cativeiro. Os invasores chegam em 25 s",4),this.sound.play("radio"),this.updateTeamBar()}setDefenderTasks(){let t=r=>this.agents.find(a=>a.op.id===r),e=t("muralha"),i=t("arapuca"),n=t("sentinela");e&&!e.isPlayer&&(e.tasks=[[15,7,14.5+1.5,7.5],[15,6,16.5,6.5],[15,8,16.5,8.5],[21,3,21.5,4.5],[24,3,24.5,4.5],[18,3,18.5,4.5]].map(([r,a,o,l])=>({kind:"reinforce",cx:r,cz:a,x:o,z:l}))),i&&!i.isPlayer&&(i.tasks=[[21.5,13.8],[26.5,8.5],[10.5,14]].map(([r,a])=>({kind:"trap",x:r,z:a}))),n&&!n.isPlayer&&(n.tasks=[{kind:"camera",x:7,z:14,cam:[6.06,2.5,14,-Math.PI/2]},{kind:"camera",x:21.5,z:22.6,cam:[21.5,2.6,23.94,0]}])}update(t){if(!this.running)return;let e=this.cmd.on&&this.phase==="action";this.timeScale+=((e?.12:1)-this.timeScale)*Math.min(1,t*8);let i=Math.min(.05,t)*this.timeScale;this.time+=i,this.dtReal=t,this.cmd.on&&this.phase==="action"?(this.cmd.energy-=t/9,this.cmd.energy<=0&&(this.cmd.energy=0,this.toggleCommand(!1))):this.cmd.on||(this.cmd.energy=Math.min(1,this.cmd.energy+t/25)),this.cmd.t+=((this.cmd.on?1:0)-this.cmd.t)*Math.min(1,t*6),this.roundOver?(this.endT-=t,this.endT<=0&&this.afterRound()):(this.phaseT-=i,this.phase==="prep"&&this.phaseT<=0?(this.phase="action",this.phaseT=180,this.banner("A\xC7\xC3O",this.side==="atk"?"Resgate o ref\xE9m e leve-o at\xE9 a zona de extra\xE7\xE3o":"Defenda o ref\xE9m. N\xE3o deixe sair do pr\xE9dio",2.5),this.sound.play("uiBig")):this.phase==="action"&&this.phaseT<=0&&this.endRound("def","Tempo esgotado"));let n=this.player;n.alive&&this.updatePlayer(n,i);for(let r of this.agents){if(!r.alive){this.updateCorpse(r,i);continue}this.updateStatus(r,i),r.isPlayer||this.updateBot(r,i),this.updateModel(r,i)}this.updateHostage(i),this.updateGadgets(i),this.updateIntel(i),this.updateCamera(t,i),this.fx.update(i,this.camera),this.world.update(i,this.time,this.camera.position),this.updateHUD(t)}updateStatus(t,e){if(t.bleed>0&&(t.hp-=t.bleed*e,t.hp<=0)){t.hp=0,this.kill(t,t.lastHitBy,!1,!0);return}if(t.stun=Math.max(0,t.stun-e),t.blind=Math.max(0,t.blind-e),t.suppress=Math.max(0,t.suppress-e*.8),t.reveal.atk=Math.max(0,t.reveal.atk-e),t.reveal.def=Math.max(0,t.reveal.def-e),t.fireCD-=e,t.abilityCD-=e,t.melee-=e,t.crouchT+=((t.crouch?1:0)-t.crouchT)*Math.min(1,e*10),t.leanT+=(t.lean-t.leanT)*Math.min(1,e*10),t.switchT>0&&(t.switchT-=e),t.reloadT>0){t.reloadT-=e;let i=t.weapon;if(i.w.perShell)t.reloadT<=0&&i.mag<i.w.mag&&i.reserve>0&&(i.mag++,i.reserve--,this.sound.play("reload",t.isPlayer?null:this.v3(t.x,1.2,t.z),!1,.35),i.mag<i.w.mag&&i.reserve>0&&!(t.isPlayer&&this.mouse.left)&&(t.reloadT=i.w.reload));else if(t.reloadT<=0){let n=i.w.mag-i.mag,r=Math.min(n,i.reserve);i.mag+=r,i.reserve-=r}}if(t.bandageT>0&&(t.bandageT-=e,t.bandageT<=0&&(t.bleed=0,t.hp=Math.min(100,t.hp+10),t.injury.leg*=.5,t.injury.arm*=.5)),t.speedNow>1.8&&!t.crouch){let i=Math.floor(t.walkPhase/Math.PI);if(i!==t.lastStep){t.lastStep=i;let n=this.v3(t.x,.1,t.z),r=t.sprinting?1:.55;if(t.isPlayer)this.sound.play(this.map.roof[Math.floor(t.z)*ae+Math.floor(t.x)]?"step":"stepWet",null,!1,.18);else{let a=!this.map.los(this.camera.position.x,this.camera.position.y,this.camera.position.z,t.x,1,t.z),o=!this.map.roof[Math.floor(t.z)*ae+Math.floor(t.x)];this.sound.play(o?"stepWet":"step",n,a,r*.9),t.team!==this.player.team&&this.player.alive&&this.soundCue(t.x,t.z,"step",a)}this.noise(t.x,t.z,t.sprinting?10:5,t.team,"step")}}}updatePlayer(t,e){let i=this.keys,n=this.cmd.on,r=this.phase==="prep"&&t.team==="atk";if(!n){let w=.0022*this.settings.sens*(1-this.adsT*.45),v=t.injury.arm*.6;t.yaw-=this.mouse.dx*w,t.pitch=We(t.pitch-this.mouse.dy*w,-1.45,1.45),this.vmState.swayX+=this.mouse.dx*12e-5,this.vmState.swayY+=this.mouse.dy*12e-5;let b=(6e-4+v*.002+(1-this.stamina)*.0015)*(this.adsT>.5&&i.ShiftLeft?.15:1);t.yaw+=Math.sin(this.time*1.3)*b*e*4,t.pitch+=Math.cos(this.time*1.7)*b*e*3}this.mouse.dx=this.mouse.dy=0;let a=0,o=0;!n&&!r&&(a=(i.KeyD?1:0)-(i.KeyA?1:0),o=(i.KeyW?1:0)-(i.KeyS?1:0));let l=this.mouse.right&&!n&&t.reloadT<=0&&!t.sprinting;this.adsT+=((l?1:0)-this.adsT)*Math.min(1,e*12),t.crouch=!!i.KeyC&&!n,t.sprinting=!!i.ShiftLeft&&o>0&&!t.crouch&&this.adsT<.3&&this.stamina>.05&&t.reloadT<=0&&t.injury.leg<1,this.stamina=We(this.stamina+(t.sprinting?-.14:.18)*e,0,1);let c=t.sprinting?5.3:t.crouch?1.5:i.AltLeft?1.4:3;c*=t.speedMul*(1-this.adsT*.4);let h=Math.hypot(a,o)||1,u=-Math.sin(t.yaw),d=-Math.cos(t.yaw),f=Math.cos(t.yaw),p=-Math.sin(t.yaw),x=(u*o+f*a)/h*c,m=(d*o+p*a)/h*c,g=Math.min(1,e*9);if(t.vx+=(x-t.vx)*g,t.vz+=(m-t.vz)*g,this.moveAgent(t,e),t.lean=n?0:(i.KeyE?1:0)-(i.KeyQ?1:0),t.lean){let w=t.x+f*t.lean*.45,v=t.z+p*t.lean*.45;this.map.isBlockingAt(w,v)&&(t.lean*=.3)}if(n)return;let y=t.weapon;this.mouse.left&&t.reloadT>0&&y.w.perShell&&y.mag>0&&(t.reloadT=0);let E=t.fireCD<=0&&t.reloadT<=0&&t.switchT<=0&&!t.sprinting&&t.bandageT<=0&&!r;if(this.mouse.left&&E&&(y.w.auto||this.mouse.pressed)&&(y.mag>0?this.fire(t):this.mouse.pressed&&(this.sound.play("empty",null,!1,.6),this.reload(t))),this.mouse.pressed=!1,!this.mouse.left||t.fireCD<-.12){let w=this.recoilAcc*Math.min(1,e*5);t.pitch-=w*.55,this.recoilAcc-=w}t.spreadBloom=Math.max(0,t.spreadBloom-e*.12);let _=this.hostage,T=_.state==="kneel"&&t.team==="atk"&&Math.hypot(_.x-t.x,_.z-t.z)<1.7&&this.phase==="action";this.canInteract=T?"Segure [X] para soltar e escoltar o ref\xE9m":_.follower===t?"[X] liberar ref\xE9m aqui":null,i.KeyX&&T?(this.interactT+=e,this.progress={t:this.interactT/1.4,label:"Soltando o ref\xE9m\u2026"},this.interactT>=1.4&&(this.pickHostage(t),this.interactT=0,this.progress=null,i.KeyX=!1)):i.KeyX&&_.follower===t&&!this.xLatch?(this.dropHostage(),this.xLatch=!0):(i.KeyX||(this.xLatch=!1),this.interactT>0&&(this.interactT=0,this.progress=null)),t.bandageT>0?this.progress={t:1-t.bandageT/3,label:"Aplicando torniquete\u2026"}:this.progress&&this.progress.label.startsWith("Aplicando")&&(this.progress=null)}onKey(t){let e=this.player;if(this.running){if(t==="KeyT"){this.toggleCommand(!this.cmd.on);return}if(this.cmd.on){this.commandKey(t);return}if(!e.alive){t==="Space"&&this.takeOver();return}t==="KeyR"&&this.reload(e),t==="Digit1"&&this.switchWeapon(e,0),t==="Digit2"&&this.switchWeapon(e,1),t==="KeyF"&&this.useAbility(e),t==="KeyG"&&this.throwGadget(e),t==="KeyV"&&this.meleeAttack(e),t==="KeyH"&&e.bandages>0&&e.bandageT<=0&&(e.bleed>0||e.hp<100)&&(e.bandages--,e.bandageT=3,this.sound.play("bandage")),t==="KeyL"&&(this.flashOn=!this.flashOn,this.sound.play("ui"))}}onWheel(t){if(this.cmd.on){this.cmd.zoom=We(this.cmd.zoom+t*.02,12,40);return}this.player.alive&&this.switchWeapon(this.player,this.player.wi?0:1)}switchWeapon(t,e){t.wi===e||t.switchT>0||t.carrying&&e===0||(t.wi=e,t.switchT=.55,t.reloadT=0,t.parts.setWeapon(t.weapon.key),t.isPlayer&&(this.setViewWeapon(t),this.sound.play("bolt",null,!1,.4)))}reload(t){let e=t.weapon;t.reloadT>0||e.mag>=e.w.mag||e.reserve<=0||(t.reloadT=e.w.reload*(e.mag===0&&!e.w.perShell?1.15:1)*(1+t.injury.arm*.3),t.reloadTotal=t.reloadT,this.sound.play("reload",t.isPlayer?null:this.v3(t.x,1.2,t.z),!1,t.isPlayer?.6:.4),t.isPlayer||this.noise(t.x,t.z,6,t.team,"reload"))}fire(t,e=0){let i=t.weapon,n=i.w;i.mag--,t.shots++,t.fireCD=60/n.rpm,!t.isPlayer&&!n.auto&&(t.fireCD=Math.max(t.fireCD,.22+Math.random()*.25));let r=t.isPlayer?this.adsT:.85,a=Math.min(1,Math.hypot(t.vx,t.vz)/3),o=Hi.lerp(n.spread,n.ads,r)+a*.02*(1-r*.6)+t.spreadBloom+t.injury.arm*.008+(t.crouch?-.002:0);o=Math.max(5e-4,o)+e,t.spreadBloom=Math.min(.03,t.spreadBloom+(n.auto?.0018:.004)*(1-r*.5));let l,c=t.dir();t.isPlayer?l=this.camera.position.clone():l=this.v3(t.x,t.eyeY-.05,t.z);let h=new I;if(t.isPlayer){let x=new I(Math.cos(t.yaw),0,-Math.sin(t.yaw));h.copy(l).addScaledVector(new I(c.x,c.y,c.z),.7).addScaledVector(x,.1*(1-this.adsT)).add(new I(0,-.1*(1-this.adsT)-.03,0))}else t.parts.muzzle&&t.parts.muzzle.getWorldPosition(h);let u=n.pellets||1,d=!1,f=!1;for(let x=0;x<u;x++){let m=Math.sqrt(Math.random())*o,g=Math.random()*Math.PI*2,y=t.yaw+Math.cos(g)*m,E=t.pitch+Math.sin(g)*m,_=Math.cos(E),T={x:-Math.sin(y)*_,y:Math.sin(E),z:-Math.cos(y)*_},w=this.trace(t,l,T,n,x===0||Math.random()<.3,h);w.hit&&(d=!0,w.head&&(f=!0))}d&&t.isPlayer&&(this.hitMarker(f),t.hits++);let p=!t.isPlayer&&!this.map.los(this.camera.position.x,this.camera.position.y,this.camera.position.z,t.x,t.eyeY,t.z);if(this.sound.shot(n.type,t.isPlayer?null:this.v3(t.x,t.eyeY,t.z),p,t.isPlayer),this.noise(t.x,t.z,38,t.team,"shot"),!t.isPlayer&&t.team!==this.player.team&&this.soundCue(t.x,t.z,"shot",p),t.isPlayer){this.vmState.kick=1,this.vmFlashSprite.visible=!0,this.vmFlashSprite.material.rotation=Math.random()*6.28,this.vmFlashSprite.scale.setScalar(n.type==="shotgun"?.28:.18),this.vmFlashT=.04,this.vmFlash.intensity=8,this.world.flash(h,16756832,14,.06,7);let x=n.recoil*(1-this.adsT*.45)*(t.crouch?.8:1)*(1+t.injury.arm*.6);t.pitch+=x,this.recoilAcc+=x,t.yaw+=(Math.random()-.45)*n.hrecoil*2,this.camShake=Math.max(this.camShake,n.type==="shotgun"||n.type==="dmr"?.5:.18);let m=new I(Math.cos(t.yaw),0,-Math.sin(t.yaw));(n.type!=="shotgun"||n.curved)&&this.fx.shell(h.clone().addScaledVector(new I(c.x,c.y,c.z),-.4),m.multiplyScalar(2+Math.random()).add(new I(0,2,0)))}else this.fx.muzzle(h,new I(c.x,c.y,c.z),n.type==="shotgun"?1.5:1);n.type==="shotgun"&&!n.curved&&i.mag>0&&setTimeout(()=>this.sound.play("bolt",t.isPlayer?null:this.v3(t.x,1.2,t.z),!1,.4),260),i.mag===0&&!t.isPlayer&&this.reload(t)}trace(t,e,i,n,r,a){let o=e.x,l=e.y,c=e.z,h=1,u=0,d={hit:!1,head:!1},f=null;for(let p=0;p<3;p++){let x=140-u,m=this.map.ray(o,l,c,i.x,i.y,i.z,x),g=m?m.t:x,y=null;for(let F of this.agents)if(!(F===t||!F.alive))for(let C of F.hitSpheres()){let B=Zc(o,l,c,i,C[0],C[1],C[2],C[3]);if(B!==null&&B<g&&(!y||B<y.t)){let V=C[4];if(V==="torso"){let H=o+i.x*B-F.x,it=c+i.z*B-F.z;Math.hypot(H,it)>.19&&Math.random()<.6&&(V="arm")}y={t:B,b:F,zone:V}}}let E=this.hostageSpheres();for(let F of E){let C=Zc(o,l,c,i,F[0],F[1],F[2],F[3]);C!==null&&C<g&&(!y||C<y.t)&&(y={t:C,hostage:!0,zone:F[4]})}for(let F of this.cameras){let C=Zc(o,l,c,i,F.x,F.y,F.z,.14);C!==null&&C<g&&(!y||C<y.t)&&(y={t:C,camera:F})}this.whizCheck(t,o,l,c,i,y?y.t:g);let _=u+(y?y.t:g)>n.range?n.type==="shotgun"?.45:.82:1;if(y){let F=this.v3(o+i.x*y.t,l+i.y*y.t,c+i.z*y.t);if(f=F,y.camera){this.destroyCamera(y.camera),d.hit=!0;break}if(y.hostage){this.fx.blood(F,i),this.hostage.hp-=n.dmg*h*(y.zone==="head"?4:1),this.hostage.hp<=0&&this.hostage.state!=="dead"&&this.killHostage(t);break}let C=y.b;C.hits=C.hits||0,this.fx.blood(F,i),y.zone==="head"?this.sound.play("headshot",F,!1,.4):this.sound.play("hit",F,!1,.6),C.damage(n.dmg*h*_,y.zone,t,-i.x,-i.z),C.suppress=Math.min(1,C.suppress+.4),d.hit=!0,d.head=y.zone==="head";let B=this.map.ray(F.x,F.y,F.z,i.x,i.y,i.z,2.5);B&&this.fx.decal(B,{x:B.nx,y:B.ny,z:B.nz},"blood",.5);break}if(!m){f=this.v3(o+i.x*x,l+i.y*x,c+i.z*x);break}let T=this.v3(m.x,m.y,m.z),w={x:m.nx,y:m.ny,z:m.nz};f=T;let v=m.type,b=v===et.BARRICADE||v===et.WINDOW?"wood":v===et.REINF||v===et.PROP?"metal":"wall";this.fx.decal(T,w,"hole",v===et.REINF?.06:.09),this.fx.impact(T,w,b);let P=!this.map.los(this.camera.position.x,this.camera.position.y,this.camera.position.z,T.x+w.x*.1,T.y+w.y*.1,T.z+w.z*.1);if(this.sound.play(b==="wood"?"impactWood":"impactWall",T,P,.5),b==="metal"&&Math.random()<.3&&this.sound.play("ricochet",T,P,.4),(v===et.BARRICADE||v===et.WINDOW)&&this.damageCell(m.cx,m.cz,n.dmg*h,!1,i),!((v===et.SOFT||v===et.BARRICADE||v===et.WINDOW)&&m.kind==="wall"&&p<2))break;h*=n.type==="dmr"?.7:n.type==="rifle"?.55:.35,u+=m.t;let D=.02;for(;D<1.6;){let F=m.x+i.x*D,C=m.z+i.z*D;if(Math.floor(F)!==m.cx||Math.floor(C)!==m.cz)break;D+=.02}o=m.x+i.x*(D+.01),l=m.y+i.y*(D+.01),c=m.z+i.z*(D+.01);let L={x:-i.x,y:0,z:-i.z};this.fx.decal(this.v3(o-i.x*.012,l,c-i.z*.012),{x:Math.abs(w.x)>0?-w.x:0,y:0,z:Math.abs(w.z)>0?-w.z:0},"hole",.12)}return r&&f&&a&&(!t.isPlayer||Math.random()<.35)&&this.fx.tracer(a,f),d}whizCheck(t,e,i,n,r,a){let o=this.player;if(!o.alive||t===o)return;let l=this.camera.position.x-e,c=this.camera.position.y-i,h=this.camera.position.z-n,u=l*r.x+c*r.y+h*r.z;if(u<0||u>a)return;let d=e+r.x*u-this.camera.position.x,f=i+r.y*u-this.camera.position.y,p=n+r.z*u-this.camera.position.z;Math.hypot(d,f,p)<1.6&&(this.sound.play("whiz",this.v3(e+r.x*u,i+r.y*u,n+r.z*u),!1,.8),o.suppress=Math.min(1,o.suppress+.25))}hostageSpheres(){let t=this.hostage;return t.state==="dead"||t.state==="extracted"?[]:t.state==="kneel"?[[t.x,1.05,t.z,.14,"head"],[t.x,.7,t.z,.25,"torso"]]:[[t.x,1.62,t.z,.14,"head"],[t.x,1.25,t.z,.25,"torso"],[t.x,.6,t.z,.2,"torso"]]}meleeAttack(t){if(t.melee>0)return;t.melee=.7,this.sound.play("melee",t.isPlayer?null:this.v3(t.x,1.2,t.z),!1,.7),t.isPlayer&&(this.vmState.kick=1.6);let e=t.dir();for(let n of this.agents){if(n===t||!n.alive)continue;let r=n.x-t.x,a=n.z-t.z,o=Math.hypot(r,a);if(o<1.4&&(r*e.x+a*e.z)/o>.6){n.damage(55,"torso",t,-e.x,-e.z),t.isPlayer&&this.hitMarker(!1);return}}let i=this.map.ray(t.x,t.eyeY-.4,t.z,e.x,0,e.z,1.5);i&&(i.type===et.BARRICADE||i.type===et.WINDOW)&&this.damageCell(i.cx,i.cz,95,!1,e)}damageCell(t,e,i,n,r){let a=this.map,o=a.idx(t,e),l=a.type[o];if(l===et.BARRICADE||l===et.WINDOW){a.hp[o]-=i;let c=a.meshes.get(o);c&&c.planks&&c.planks.children.forEach((h,u)=>{Math.random()<.3&&a.hp[o]<140-u*30&&(h.visible=!1)}),a.hp[o]<=0&&this.breakCell(t,e,r)}else(l===et.SOFT&&n||l===et.REINF&&n==="breach")&&this.destroyWall(t,e)}breakCell(t,e){let i=this.map,n=i.idx(t,e),r=i.type[n],a=i.meshes.get(n);a&&a.planks&&(a.planks.visible=!1);let o=this.v3(t+.5,1.2,e+.5);if(r===et.WINDOW){i.set(t,e,et.WINOPEN),this.sound.play("glass",o,!1,.9);for(let l=0;l<10;l++)this.fx.chunk(o,{x:0,y:.3,z:0},.05,2,this.wmats.glass)}else i.set(t,e,et.FLOOR),this.sound.play("wood",o,!1,1);for(let l=0;l<8;l++)this.fx.chunk(o,{x:0,y:.5,z:0},.12,2.5,this.wmats.plank);this.noise(t,e,12,"none","break")}destroyWall(t,e){let i=this.map,n=i.idx(t,e),r=i.meshes.get(n);r&&r.isMesh&&(r.visible=!1),i.reinfMesh&&i.reinfMesh.get(n)&&(i.reinfMesh.get(n).visible=!1),i.set(t,e,et.RUBBLE);let a=this.v3(t+.5,1.4,e+.5);for(let o=0;o<14;o++)this.fx.chunk(a.clone().add(this.v3((Math.random()-.5)*.8,(Math.random()-.5)*2,(Math.random()-.5)*.8)),{x:Math.random()-.5,y:.4,z:Math.random()-.5},.08+Math.random()*.15,4,this.wmats.drywall);for(let o=0;o<4;o++){let l=new st(new Xt(.2+Math.random()*.3,.1+Math.random()*.15,.2+Math.random()*.3),this.wmats.concrete);l.position.set(t+.2+Math.random()*.6,.07,e+.2+Math.random()*.6),l.rotation.y=Math.random()*3,l.castShadow=!0,this.dyn.add(l)}for(let o=0;o<10;o++)this.fx.smoke.spawn(a.x,.5+Math.random()*2,a.z,(Math.random()-.5)*2,.3,(Math.random()-.5)*2,3+Math.random()*2,.9,.9,.6,.58,.55,.6,-.02,.8)}useAbility(t,e){let i=t.op.ability.key;if(t.abilityCD>0)return!1;if(i==="breach"&&t.pendingCharge)return this.detonateCharge(t.pendingCharge),t.pendingCharge=null,!0;if(t.charges<=0)return t.isPlayer&&this.toast("Sem cargas de habilidade"),!1;if(this.phase==="prep"&&t.team==="atk")return t.isPlayer&&this.toast("Aguarde a fase de a\xE7\xE3o"),!1;let n=t.dir(),r=this.v3(t.x,t.eyeY,t.z),a=(()=>{switch(i){case"pulse":{this.sound.play("pulse",t.isPlayer?null:r,!1,.9),this.fx.ring(r,3134463,15);let o=0;for(let l of this.agents)l.alive&&l.team==="def"&&Math.hypot(l.x-t.x,l.z-t.z)<15&&(l.reveal.atk=5,this.setIntel("atk",l),o++);return(t.isPlayer||t.team===this.player.team)&&this.toast(`Pulso s\xEDsmico: ${o} defensor(es) detectado(s)`),t.abilityCD=6,!0}case"heartbeat":{this.sound.play("heartbeat",t.isPlayer?null:r,!1,1),this.fx.ring(r,10710015,20);let o=0;for(let l of this.agents)l.alive&&l.team==="atk"&&Math.hypot(l.x-t.x,l.z-t.z)<20&&!(this.jammedUntil>this.time)&&(l.reveal.def=4,this.setIntel("def",l),o++);return(t.isPlayer||t.team===this.player.team)&&this.toast(this.jammedUntil>this.time?"Sensor bloqueado por EMP!":`Batimentos: ${o} invasor(es) a menos de 20 m`),t.abilityCD=12,!0}case"breach":case"reinforce":case"camera":{let o=this.map.ray(r.x,r.y,r.z,n.x,n.y,n.z,i==="camera"?3:2.3);return!o||o.kind!=="wall"?(t.isPlayer&&this.toast("Mire numa parede pr\xF3xima"),!1):i==="reinforce"?o.type!==et.SOFT?(t.isPlayer&&this.toast("S\xF3 paredes macias podem ser refor\xE7adas"),!1):(this.reinforceCell(o.cx,o.cz),t.abilityCD=1.2,!0):i==="breach"?[et.SOFT,et.REINF,et.BARRICADE,et.WINDOW].includes(o.type)?(t.pendingCharge=this.placeCharge(t,o),t.isPlayer&&this.toast("Carga fixada \u2014 afaste-se e pressione [F] para detonar"),t.abilityCD=.6,!0):(t.isPlayer&&this.toast("A carga s\xF3 funciona em paredes macias, refor\xE7adas ou barricadas"),!1):i==="camera"?o.ny!==0?(t.isPlayer&&this.toast("Fixe a c\xE2mera numa parede"),!1):(this.placeCamera(t,o.x+o.nx*.06,We(o.y,1.8,2.7),o.z+o.nz*.06,xi(o.nx,o.nz)+Math.PI),!0):!1}case"trap":{let o=t.x+n.x*.7,l=t.z+n.z*.7;return this.map.isWalk(Math.floor(o),Math.floor(l))?(this.placeTrap(t,o,l),!0):!1}case"stim":{let o=t;for(let l of this.agents){if(l===t||!l.alive||l.team!==t.team)continue;let c=l.x-t.x,h=l.z-t.z,u=Math.hypot(c,h);if(e?l===e&&u<3.5:u<3&&(c*n.x+h*n.z)/u>.7){o=l;break}}return o.hp>=100&&o.bleed<=0?(t.isPlayer&&this.toast("Ningu\xE9m ferido \xE0 frente"),!1):(o.heal(45),this.sound.play("bandage",this.v3(o.x,1.2,o.z),!1,1),this.fx.sparkle(this.v3(o.x,1.3,o.z),[.4,1,.5]),(o.isPlayer||t.isPlayer)&&this.toast(o===t?"Estimulante aplicado em si":`Estimulante aplicado em ${o.op.name}`),t.abilityCD=1,!0)}default:if(Yc[i])return this.throwGrenade(t,Yc[i],e),t.abilityCD=1,!0}return!1})();return a&&(t.charges--,t.isPlayer&&this.flashHud("ability")),a}throwGadget(t,e){if(t.gadgets<=0){t.isPlayer&&this.toast("Sem granadas");return}this.phase==="prep"&&t.team==="atk"||(t.gadgets--,this.throwGrenade(t,t.op.gadget,e))}throwGrenade(t,e,i){let n=t.dir(),r=this.v3(t.x+n.x*.4,t.eyeY-.1,t.z+n.z*.4),a;if(i){let c=i.x-r.x,h=i.z-r.z,u=Math.hypot(c,h),d=We(u/11,.35,1.2);a=this.v3(c/d,(.3-r.y+.5*9.8*d*d)/d,h/d)}else a=this.v3(n.x*13,n.y*13+2.5,n.z*13);let o={frag:3820074,flash:3159098,smoke:9080208,emp:2117887,fire:11153424},l=new st(new _e(.035,.035,.11,10),new Vt({color:o[e]||3355443,metalness:.6,roughness:.4}));l.castShadow=!0,this.dyn.add(l),this.grenades.push({type:e,p:r,v:a,fuse:{frag:2.6,flash:1.6,smoke:1.4,emp:1.5,fire:1.4}[e],owner:t,mesh:l}),this.sound.play("pin",t.isPlayer?null:r,!1,.6),t.team===this.player.team&&!t.isPlayer&&this.radio(t,{frag:"Granada!",flash:"Flash na sala!",smoke:"Lan\xE7ando fuma\xE7a!",emp:"EMP lan\xE7ado!",fire:"Incendi\xE1ria!"}[e])}placeCharge(t,e){let i=new Wt,n=new st(new Xt(.5,.7,.06),new Vt({color:3882794,roughness:.8})),r=new st(new ze(.02,8,6),new re({color:16719888}));r.position.set(.15,.25,.04);let a=new st(new Xt(.46,.02,.07),new Vt({color:16765503}));a.position.y=-.2,i.add(n,r,a),i.position.set(e.x+e.nx*.035,We(e.y,.9,1.6),e.z+e.nz*.035),i.rotation.y=Math.atan2(e.nx,e.nz),this.dyn.add(i),this.sound.play("plant",t.isPlayer?null:i.position,!1,.8);let o={cx:e.cx,cz:e.cz,nx:e.nx,nz:e.nz,mesh:i,led:r,owner:t,t:0};return this.charges.push(o),o}detonateCharge(t){let e=this.charges.indexOf(t);if(e<0)return;this.charges.splice(e,1),this.dyn.remove(t.mesh);let i=t.mesh.position.clone();this.explode(i,"breach",t.owner,3.4,110);let n=t.nx!==0?[0,1]:[1,0];for(let r of[0,-1,1]){let a=t.cx+n[0]*r,o=t.cz+n[1]*r,l=this.map.get(a,o);l===et.SOFT||l===et.REINF?this.destroyWall(a,o):(l===et.BARRICADE||l===et.WINDOW)&&this.breakCell(a,o)}}reinforceCell(t,e){let i=this.map,n=i.idx(t,e);if(i.type[n]!==et.SOFT)return;i.set(t,e,et.REINF);let r=i.meshes.get(n);r&&r.isMesh&&(r.material=[this.wmats.reinforced,this.wmats.reinforced]);let a=this.v3(t+.5,1.5,e+.5);this.sound.play("reinforce",a,!1,.9),this.fx.sparkle(a,[1,.8,.4])}placeTrap(t,e,i){let n=new Wt,r=new st(new _e(.16,.18,.04,16),new Vt({color:1908506,roughness:.8}));r.position.y=.02;let a=new st(new ze(.012,6,4),new re({color:16719904}));a.position.y=.05,n.add(r,a),n.position.set(e,0,i),this.dyn.add(n),this.traps.push({x:e,z:i,mesh:n,led:a,owner:t,armT:1}),this.sound.play("plant",t.isPlayer?null:this.v3(e,.2,i),!1,.6)}placeCamera(t,e,i,n,r){let a=new Wt,o=new st(new ze(.09,14,10),new Vt({color:2105892,metalness:.7,roughness:.3})),l=new st(new _e(.035,.035,.06,12),new Vt({color:328965,metalness:1,roughness:.05}));l.rotation.x=Math.PI/2,l.position.z=-.08;let c=new st(new ze(.012,6,4),new re({color:4587474}));c.position.set(.05,.06,-.05),a.add(o,l,c),a.position.set(e,i,n),a.rotation.y=r,this.dyn.add(a),this.cameras.push({x:e,y:i,z:n,yaw:r,mesh:a,led:c,owner:t,scanT:0}),this.sound.play("plant",t.isPlayer?null:a.position,!1,.6)}destroyCamera(t){let e=this.cameras.indexOf(t);e<0||(this.cameras.splice(e,1),this.dyn.remove(t.mesh),this.fx.impact(this.v3(t.x,t.y,t.z),{x:0,y:1,z:0},"metal"),this.sound.play("zap",this.v3(t.x,t.y,t.z),!1,.6),this.player.team==="def"&&this.toast("Uma c\xE2mera foi destru\xEDda"))}explode(t,e,i,n,r){this.fx.explosion(t,e==="breach"?1.3:1);let a=!this.map.los(this.camera.position.x,this.camera.position.y,this.camera.position.z,t.x,t.y+.3,t.z);this.sound.play("explosion",t,a,1.2),this.noise(t.x,t.z,50,i?i.team:"none","explosion");let o=this.camera.position.distanceTo(t);this.camShake=Math.max(this.camShake,We(1.6-o/12,0,1.4)),o<8&&this.sound.deafen(1-o/8,2.5),this.fx.decal(this.v3(t.x,.01,t.z),{x:0,y:1,z:0},"scorch",n*.7);for(let c of this.agents){if(!c.alive)continue;let h=Math.hypot(c.x-t.x,1-t.y,c.z-t.z);if(h>n||e!=="breach"&&!this.map.los(t.x,t.y+.3,t.z,c.x,c.eyeY-.4,c.z))continue;let d=r*Math.pow(1-h/n,1.1);c.damage(d,"torso",i,(c.x-t.x)/h,(c.z-t.z)/h),c.stun=Math.max(c.stun,1.5)}let l=this.hostage;if(l.state!=="dead"&&l.state!=="extracted"){let c=Math.hypot(l.x-t.x,l.z-t.z);c<n&&(e==="breach"||this.map.los(t.x,t.y+.3,t.z,l.x,.8,l.z))&&(l.hp-=r*Math.pow(1-c/n,1.1),l.hp<=0&&this.killHostage(i))}for(let c=Math.floor(t.z-2);c<=Math.floor(t.z+2);c++)for(let h=Math.floor(t.x-2);h<=Math.floor(t.x+2);h++)Math.hypot(h+.5-t.x,c+.5-t.z)<1.8&&this.damageCell(h,c,300,e==="breach"?"breach":!1)}updateGadgets(t){for(let i=this.grenades.length-1;i>=0;i--){let n=this.grenades[i];n.fuse-=t,n.v.y-=9.8*t;let r=n.p.x,a=n.p.z,o=n.p.x+n.v.x*t,l=n.p.y+n.v.y*t,c=n.p.z+n.v.z*t,h=(f,p,x)=>{let m=this.map.get(Math.floor(f),Math.floor(x)),g=this.map.h[this.map.idx(Math.floor(f),Math.floor(x))]||(m===et.BOUND?5:0);return p<g},u=!1;h(o,l,a)?(n.v.x*=-.35,u=!0):n.p.x=o,h(n.p.x,l,c)?(n.v.z*=-.35,u=!0):n.p.z=c,n.p.y=l,n.p.y<.05&&(n.p.y=.05,n.v.y<-1&&(u=!0),n.v.y*=-.3,n.v.x*=.6,n.v.z*=.6),this.map.roof[Math.floor(n.p.z)*ae+Math.floor(n.p.x)]&&n.p.y>ce-.1&&(n.p.y=ce-.1,n.v.y=-Math.abs(n.v.y)*.3,u=!0),u&&Math.hypot(n.v.x,n.v.y,n.v.z)>1.5&&this.sound.play("bounce",n.p,!1,.5),n.mesh.position.copy(n.p),n.mesh.rotation.x+=t*8,n.mesh.rotation.z+=t*5,n.fuse<=0&&(this.grenades.splice(i,1),this.dyn.remove(n.mesh),this.detonateGrenade(n))}for(let i of this.charges)i.t+=t,i.led.visible=Math.sin(i.t*12)>0;for(let i=this.traps.length-1;i>=0;i--){let n=this.traps[i];if(n.armT-=t,n.led.visible=Math.sin(this.time*4+i)>.6,!(n.armT>0||this.phase!=="action")){for(let r of this.agents)if(!(!r.alive||r.team===n.owner.team)&&Math.hypot(r.x-n.x,r.z-n.z)<.85){this.traps.splice(i,1),this.dyn.remove(n.mesh),this.sound.play("zap",this.v3(n.x,.3,n.z),!1,1),this.fx.sparkle(this.v3(n.x,.3,n.z),[.5,.7,1]),r.damage(35,"leg",n.owner,0,0),r.stun=3.5,r.reveal.def=6,this.setIntel("def",r),r.isPlayer?this.toast("Voc\xEA pisou numa mina de choque!"):n.owner.team===this.player.team&&this.toast(`Mina acionada: ${r.op.name} atordoado`);break}}}for(let i of this.cameras){if(i.scanT-=t,i.scanT>0)continue;i.scanT=.3;let n=-Math.sin(i.yaw),r=-Math.cos(i.yaw);for(let a of this.agents){if(!a.alive||a.team!=="atk")continue;let o=a.x-i.x,l=a.z-i.z,c=Math.hypot(o,l);c>16||(o*n+l*r)/c<.5||this.map.los(i.x,i.y,i.z,a.x,a.eyeY-.2,a.z)&&!this.smokeBlocks(i.x,i.y,i.z,a.x,a.eyeY,a.z)&&(a.reveal.def=Math.max(a.reveal.def,1),this.setIntel("def",a))}}for(let i=this.smokes.length-1;i>=0;i--){let n=this.smokes[i];n.t-=t,n.age+=t,n.t>2&&Math.random()<t*30&&this.fx.smokeCloud(n),n.t<=0&&this.smokes.splice(i,1)}let e=0;for(let i=this.fires.length-1;i>=0;i--){let n=this.fires[i];n.t-=t,this.fx.fireArea(n,n.r),e=Math.max(e,n.t>0?1:0),this.world.fireLight.position.set(n.x,.8,n.z);for(let r of this.agents)r.alive&&Math.hypot(r.x-n.x,r.z-n.z)<n.r&&(r.hp-=14*t,r.lastHitBy=n.owner,r.hp<=0&&(r.hp=0,this.kill(r,n.owner,!1)),r.isPlayer&&(this.damageT=Math.min(1,this.damageT+t*2)));n.t<=0&&this.fires.splice(i,1)}this.world.fireLight.intensity=e?25+Math.random()*15:0}detonateGrenade(t){let e=t.p;switch(t.type){case"frag":this.explode(e,"frag",t.owner,6,150);break;case"flash":{this.sound.play("flashbang",e,!1,1.2),this.fx.explosion(e,.15),this.world.flash(e,16777215,600,.25,18);for(let i of this.agents){if(!i.alive)continue;let n=Math.hypot(i.x-e.x,i.z-e.z);if(n>14||!this.map.los(e.x,e.y+.2,e.z,i.x,i.eyeY,i.z))continue;let r=i.dir(),a=(e.x-i.x)/(n||1),o=(e.z-i.z)/(n||1),l=.35+.65*We(a*r.x+o*r.z+.2,0,1),c=5.5*(1-n/14)*l;i.blind=Math.max(i.blind,c),i.isPlayer&&(this.flashT=Math.max(this.flashT,c),this.sound.play("tinnitus",null,!1,We(c/3,.2,1)),this.sound.deafen(We(c/4,.3,1),c))}break}case"smoke":this.smokes.push({x:e.x,z:e.z,r:3.4,t:15,age:0}),this.sound.play("smoke",e,!1,.8);break;case"fire":this.fires.push({x:e.x,z:e.z,r:2.6,t:10,owner:t.owner}),this.sound.play("fire",e,!1,1);break;case"emp":{this.sound.play("emp",e,!1,1),this.fx.ring(e,4227327,8);let i=0;for(let n of[...this.cameras])Math.hypot(n.x-e.x,n.z-e.z)<8&&(this.destroyCamera(n),i++);for(let n=this.traps.length-1;n>=0;n--){let r=this.traps[n];Math.hypot(r.x-e.x,r.z-e.z)<8&&(this.dyn.remove(r.mesh),this.traps.splice(n,1),this.fx.sparkle(this.v3(r.x,.2,r.z),[.4,.6,1]),i++)}this.jammedUntil=this.time+12,t.owner.team===this.player.team&&this.toast(`EMP: ${i} dispositivo(s) inimigo(s) destru\xEDdo(s)`);break}}}smokeBlocks(t,e,i,n,r,a){for(let o of this.smokes){if(o.age<.8||o.t<1)continue;let l=o.r*Math.min(1,o.age/2.5),c=n-t,h=r-e,u=a-i,d=c*c+h*h+u*u,f=((o.x-t)*c+(1.2-e)*h+(o.z-i)*u)/d;f=We(f,0,1);let p=t+c*f-o.x,x=e+h*f-1.2,m=i+u*f-o.z;if(p*p+x*x*.5+m*m<l*l*.7)return!0}return!1}moveAgent(t,e){let i=t.x+t.vx*e,n=t.z+t.vz*e;[i,n]=this.map.collide(i,n,.3);for(let r of this.agents){if(r===t||!r.alive)continue;let a=i-r.x,o=n-r.z,l=Math.hypot(a,o);l<.55&&l>.001&&(i=r.x+a/l*.55,n=r.z+o/l*.55)}[i,n]=this.map.collide(i,n,.3),t.speedNow=Math.hypot(i-t.x,n-t.z)/Math.max(e,1e-4),t.x=i,t.z=n}updateModel(t,e){let i=t.parts;i.root.position.set(t.x,0,t.z),i.root.rotation.y=t.yaw,ol(i,t,e);let n=t.team!==this.player.team?t.reveal[this.player.team]>0||this.player.op.id==="nevoa"&&this.thermalSees(t):this.cmd.t>.5||!this.player.alive;i.xray.visible=n&&!t.isPlayer,i.xray.visible&&(i.xmat.opacity=.35+Math.sin(this.time*8)*.15),i.cone.visible=!this.cmd.on}thermalSees(t){let e=this.player;return!e.alive||Math.hypot(t.x-e.x,t.z-e.z)>25?!1:this.smokeBlocks(this.camera.position.x,this.camera.position.y,this.camera.position.z,t.x,t.eyeY-.3,t.z)&&this.map.los(this.camera.position.x,this.camera.position.y,this.camera.position.z,t.x,t.eyeY-.3,t.z)}updateCorpse(t,e){if(t.deathT<1){t.deathT+=e*2.2;let i=Math.min(1,t.deathT),n=t.parts;n.root.rotation.set(-(i*i)*(Math.PI/2)*t.fallDir,t.yaw,0,"YXZ"),n.root.position.y=i*.15,n.xray.visible=!1,n.cone.visible=!1}}updateBot(t,e){let i=ux[this.settings.difficulty];t.thinkT-=e,t.thinkT<=0&&(t.thinkT=.12+Math.random()*.05,this.perceive(t,i),this.think(t)),t.vx*=.8,t.vz*=.8;let n=t.target,r=0;if(t.blind>0||t.stun>.5){t.yaw+=Math.sin(this.time*3+t.slot)*e*1.5,t.blind>0&&n&&Math.random()<e*2&&t.weapon.mag>0&&t.fireCD<=0&&this.fire(t,.15),this.moveAgent(t,e);return}if(n&&n.b.alive&&n.visible){let a=n.b,o=n.head,l=a.x,c=o?a.eyeY+.02:a.eyeY-.4,h=a.z,u=l-t.x,d=h-t.z,f=Math.hypot(u,d),p=xi(u,d),x=Math.atan2(c-t.eyeY+.05,f),m=i.turn*e,g=qc(t.yaw,p);t.yaw+=We(g,-m,m),t.pitch+=We(x-t.pitch,-m,m),t.reactT-=e,t.aimErr=Math.max(i.errMin*(1+t.injury.arm+t.suppress),t.aimErr-e*.05);let y=Math.abs(g)+Math.abs(x-t.pitch);if(t.reactT<=0&&y<.08&&t.fireCD<=0&&t.reloadT<=0&&t.switchT<=0&&(t.weapon.mag<=0?t.weapon.reserve>0?this.reload(t):this.switchWeapon(t,1):this.lineSafe(t,a)&&(t.burstPause>0?t.burstPause-=e:(this.fire(t,t.aimErr),t.weapon.w.auto&&(t.burst++,t.burst>3+Math.random()*5&&(t.burst=0,t.burstPause=.2+Math.random()*.35))))),t.team==="atk"&&f>4){let E=Math.sin(this.time*1.3+t.slot*2)>0?1:-1;t.vx=Math.cos(t.yaw)*E*1.2,t.vz=-Math.sin(t.yaw)*E*1.2}t.crouch=t.team==="def"?t.slot%2===0:f>10&&t.slot%2===1,t.hp<45&&t.op.ability.key==="stim"&&t.charges>0&&this.useAbility(t),this.moveAgent(t,e);return}if(t.burst=0,t.crouch=!1,t.facePoint&&(!t.path||t.state==="hold")){let a=xi(t.facePoint.x-t.x,t.facePoint.z-t.z);t.yaw+=We(qc(t.yaw,a),-3*e,3*e),t.pitch*=.9}t.path&&(r=t.runSpeed?4.4:2.7,this.followPath(t,e,r*t.speedMul)&&(t.path=null,t.arrived=!0)),t.weapon.mag<t.weapon.w.mag*.5&&t.reloadT<=0&&!t.target&&this.reload(t),this.moveAgent(t,e),this.botAbilities(t,e)}lineSafe(t,e){let i=e.x-t.x,n=e.z-t.z,r=Math.hypot(i,n),a=(l,c,h)=>{let u=((l-t.x)*i+(c-t.z)*n)/(r*r);return u<0||u>1?!1:Math.hypot(t.x+i*u-l,t.z+n*u-c)<h};for(let l of this.agents)if(l!==t&&l.alive&&l.team===t.team&&a(l.x,l.z,.5))return!1;let o=this.hostage;return!((o.state==="kneel"||o.state==="follow")&&a(o.x,o.z,.6))}canSee(t,e){let i=e.x-t.x,n=e.z-t.z,r=Math.hypot(i,n);if(r>55)return!1;let a=-Math.sin(t.yaw),o=-Math.cos(t.yaw);if(r>2.5&&(i*a+n*o)/r<Math.cos(1.15)||e.crouch&&e.speedNow<.5&&r>18&&Math.random()<.5)return!1;let l=t.eyeY;for(let c of[e.eyeY,e.eyeY-.45])if(this.map.los(t.x,l,t.z,e.x,c,e.z)&&(t.op.id==="nevoa"||!this.smokeBlocks(t.x,l,t.z,e.x,c,e.z)))return!0;if(e.leanT&&Math.abs(e.leanT)>.3){let c=e.x+Math.cos(e.yaw)*e.leanT*.4,h=e.z-Math.sin(e.yaw)*e.leanT*.4;if(this.map.los(t.x,l,t.z,c,e.eyeY,h))return!0}return!1}perceive(t,e){let i=null,n=1e9;for(let r of this.agents){if(!r.alive||r.team===t.team)continue;let a=Math.hypot(r.x-t.x,r.z-t.z);a>=n||this.canSee(t,r)&&(i=r,n=a)}if(i)if(this.setIntel(t.team,i),!t.target||t.target.b!==i||!t.target.visible){let r=!t.target||t.target.b!==i;t.target={b:i,visible:!0,head:Math.random()<e.head,last:{x:i.x,z:i.z},t:this.time},r&&(t.reactT=e.react*(.7+Math.random()*.6)+n*.006+(i.crouch?.08:0),t.aimErr=e.err0*(1+Math.min(1,n/25)),t.team===this.player.team&&Math.random()<.5&&this.radio(t,`Contato! ${i.op.name} \u2014 ${this.map.roomAt(i.x,i.z)}`))}else t.target.last={x:i.x,z:i.z},t.target.t=this.time,t.target.visible=!0,Math.random()<.05&&(t.target.head=Math.random()<e.head);else t.target&&(t.target.visible=!1,(this.time-t.target.t>6||!t.target.b.alive)&&(t.target=null))}think(t){if(t.target&&t.target.visible)return;let e=this.hostage,i=null,n=null,r=!1,a=!1;if(t.order&&t.team===this.player.team){let o=t.order;if(o.type==="move")i=o,Math.hypot(o.x-t.x,o.z-t.z)<.8&&(a=!0,n=o.face);else if(o.type==="hold")a=!0,n=o.face||null;else if(o.type==="follow"){let l=this.player.alive?this.player:null;if(l){let c=(t.slot-2)*.9;i={x:l.x+Math.cos(l.yaw)*c+Math.sin(l.yaw)*1.4,z:l.z-Math.sin(l.yaw)*c+Math.cos(l.yaw)*1.4},r=Math.hypot(l.x-t.x,l.z-t.z)>5,Math.hypot(i.x-t.x,i.z-t.z)<1.2&&(a=!0,n={x:l.x-Math.sin(l.yaw)*10,z:l.z-Math.cos(l.yaw)*10})}}else if(o.type==="breach"){this.botBreachTask(t,o);return}else if(o.type==="throw"){if(Math.hypot(o.x-t.x,o.z-t.z)<12&&this.map.los(t.x,t.eyeY,t.z,o.x,.8,o.z)){t.yaw=xi(o.x-t.x,o.z-t.z),o.kind==="gadget"?this.throwGadget(t,o):this.useAbility(t,o),t.order={type:"hold"};return}i=o}else if(o.type==="heal"){let l=o.target;if(!l.alive){t.order=null;return}if(Math.hypot(l.x-t.x,l.z-t.z)<2.5){this.useAbility(t,l),t.order={type:"follow"};return}i={x:l.x,z:l.z},r=!0}t.order.type!=="move"&&t.order.type!=="throw"&&t.order.type}if(this.phase==="prep"&&t.team==="atk"){t.path=null,t.facePoint={x:21.5,z:20};return}if(!i&&!a)if(t.team==="atk"){let o=this.nearestIntel(t,"atk",14,5);if(e.follower===t)i={x:3,z:31},r=!1;else if(e.state==="follow"&&e.follower){let l=e.follower;i={x:l.x+Math.sin(t.slot)*1.5,z:l.z+Math.cos(t.slot)*1.5},r=Math.hypot(l.x-t.x,l.z-t.z)>4}else if(o&&t.slot!==1)i=o,n=o;else if(t.op.id==="trovao"&&!t.flags.breached&&this.map.get(15,7)!==et.RUBBLE&&this.phase==="action"){this.botBreachTask(t,{cx:15,cz:7,from:{x:13.6,z:7.5}});return}else t.stage===0?(i={x:t.entry.out[0],z:t.entry.out[1]},r=!0,Math.hypot(i.x-t.x,i.z-t.z)<1.2&&this.phaseT<168&&(t.stage=1,t.op.id==="nevoa"&&t.charges>0&&(t.yaw=xi(t.entry.in[0]-t.x,t.entry.in[1]-t.z),this.useAbility(t,{x:t.entry.in[0],z:t.entry.in[1]})))):t.stage===1?(i={x:t.entry.in[0],z:t.entry.in[1]},Math.hypot(i.x-t.x,i.z-t.z)<1.2&&(t.stage=2)):(i={x:e.x+Math.cos(t.slot*1.3)*1.4,z:e.z+Math.sin(t.slot*1.3)*1.4},e.state==="kneel"&&Math.hypot(e.x-t.x,e.z-t.z)<1.8&&!this.nearestIntel(t,"atk",8,3)&&(t.rescueT=(t.rescueT||0)+.15,t.rescueT>1.4&&this.pickHostage(t)))}else{let o=e.state==="follow"&&e.follower,l=this.nearestIntel(t,"def",t.roamer?16:7,t.roamer?6:3);if(this.phase==="prep"&&t.tasks.length){this.botTask(t);return}o?(i={x:e.follower.x,z:e.follower.z},r=!0):l?(i=l,n=l):t.heard&&this.time-t.heard.t<4&&t.roamer?(i=t.heard,n=t.heard):(i={x:t.anchor[0],z:t.anchor[1]},Math.hypot(i.x-t.x,i.z-t.z)<.8&&(a=!0,n={x:t.anchor[0]+t.anchor[2]*5,z:t.anchor[1]+t.anchor[3]*5},t.heard&&this.time-t.heard.t<5&&(n=t.heard)))}if(t.heard&&this.time-t.heard.t<2.5&&!n&&(n=t.heard),t.runSpeed=r,t.facePoint=n,a){t.path=null,t.state="hold",!n&&t.order&&t.order.face&&(t.facePoint=t.order.face);return}t.state="move",i&&this.setGoal(t,i.x,i.z)}setGoal(t,e,i){if(t.repath-=.15,t.goal&&Math.hypot(t.goal.x-e,t.goal.z-i)<1&&t.path&&t.repath>0)return;t.goal={x:e,z:i},t.repath=1.5;let n=(r,a)=>{let o=0;for(let l of this.fires)Math.hypot(r+.5-l.x,a+.5-l.z)<l.r+.5&&(o+=30);return o};t.path=this.map.path(t.x,t.z,e,i,{breakable:!0,danger:this.fires.length?n:null}),t.pi=1,t.arrived=!1}followPath(t,e,i){let n=t.path;if(!n||t.pi>=n.length)return!0;let r=n[t.pi],a=Math.floor(r.x),o=Math.floor(r.z),l=this.map.get(a,o),c=r.x-t.x,h=r.z-t.z,u=Math.hypot(c,h);if((l===et.BARRICADE||l===et.WINDOW)&&u<1.5)return t.yaw=xi(c,h),t.pitch=-.2,t.melee<=0&&this.meleeAttack(t),!1;if(u<.35)return t.pi++,t.pi>=n.length;if(!t.target||!t.target.visible){let d=xi(c,h);(!t.facePoint||t.runSpeed)&&(t.yaw+=We(qc(t.yaw,d),-5*e,5*e)),t.pitch*=.9}return t.vx=c/u*i,t.vz=h/u*i,t.sprinting=i>4,t.speedNow<.2?(t.stuckT+=e,t.stuckT>1.2&&(t.stuckT=0,t.path=null,t.goal=null,t.x+=(Math.random()-.5)*.2,t.z+=(Math.random()-.5)*.2)):t.stuckT=0,!1}nearestIntel(t,e,i,n){let r=null,a=i;for(let[,o]of this.intel[e]){if(this.time-o.t>n||!o.agent.alive)continue;let l=Math.hypot(o.x-t.x,o.z-t.z);l<a&&(a=l,r=o)}return r}botTask(t){let e=t.tasks[0];if(Math.hypot(e.x-t.x,e.z-t.z)>.6){t.state="move",this.setGoal(t,e.x,e.z),t.facePoint=null;return}if(t.path=null,t.taskT+=.15,e.kind==="reinforce")t.yaw=xi(e.cx+.5-t.x,e.cz+.5-t.z),t.taskT>1.2&&(this.reinforceCell(e.cx,e.cz),t.charges--,t.tasks.shift(),t.taskT=0);else if(e.kind==="trap")t.taskT>.8&&(this.placeTrap(t,e.x,e.z),t.charges--,t.tasks.shift(),t.taskT=0);else if(e.kind==="camera"&&t.taskT>.8){let[i,n,r,a]=e.cam;this.placeCamera(t,i,n,r,a),t.charges--,t.tasks.shift(),t.taskT=0}}botBreachTask(t,e){let i=e.cx,n=e.cz,r=this.map.get(i,n);if(![et.SOFT,et.REINF,et.BARRICADE,et.WINDOW].includes(r)){t.flags.breached=!0,t.order&&t.order.type==="breach"&&(t.order=null);return}if(t.pendingCharge){let o=t.pendingCharge,l=i+.5+o.nx*3.5,c=n+.5+o.nz*3.5;if(Math.hypot(l-t.x,c-t.z)>1&&!t.flags.backT){this.setGoal(t,l,c),t.runSpeed=!0,t.flags.backT=0;return}t.flags.backT=(t.flags.backT||0)+.15,t.flags.backT>.6&&(this.useAbility(t),t.flags.breached=!0,t.flags.backT=0,t.order&&t.order.type==="breach"&&(t.order={type:"hold"}),t.stage=2,t.team===this.player.team&&this.radio(t,"Brecha aberta!"));return}if(t.charges<=0){t.flags.breached=!0;return}let a=e.from;if(!a){let o=1e9;for(let[l,c]of[[1,0],[-1,0],[0,1],[0,-1]]){let h=i+l,u=n+c;if(!this.map.isWalk(h,u))continue;let d=this.map.path(t.x,t.z,h+.5,u+.5,{breakable:!0}),f=d?d.length:1e9;f<o&&(o=f,a={x:h+.5+l*.1,z:u+.5+c*.1})}e.from=a}if(!a){t.flags.breached=!0;return}if(Math.hypot(a.x-t.x,a.z-t.z)>.5){this.setGoal(t,a.x,a.z),t.runSpeed=this.phase==="action";return}t.path=null,t.yaw=xi(i+.5-t.x,n+.5-t.z),t.pitch=-.1,this.useAbility(t)?t.team===this.player.team&&this.radio(t,"Carga fixada. Afastem-se!"):t.flags.breached=!0}botAbilities(t,e){if(this.phase!=="action"||t.abilityCD>0)return;let i=t.op.ability.key;if(t.abTimer=(t.abTimer||0)+e,i==="pulse"&&t.charges>0&&t.abTimer>14&&this.map.roof[Math.floor(t.z)*ae+Math.floor(t.x)]!==void 0&&Math.hypot(t.x-ve.hostage.x,t.z-ve.hostage.z)<20&&(this.useAbility(t),t.abTimer=0),i==="heartbeat"&&t.charges>0&&t.abTimer>16&&(this.useAbility(t),t.abTimer=0),i==="stim"&&t.charges>0){for(let n of this.agents)if(n.alive&&n.team===t.team&&n.hp<55&&Math.hypot(n.x-t.x,n.z-t.z)<3){t.yaw=xi(n.x-t.x,n.z-t.z),this.useAbility(t,n);break}}if(i==="emp"&&t.charges>0&&!t.flags.emp&&Math.hypot(t.x-21.5,t.z-14)<7&&(t.flags.emp=!0,t.yaw=xi(21.5-t.x,11-t.z),this.useAbility(t,{x:21.5,z:13.5})),i==="fire"&&t.charges>0&&t.abTimer>6){let n=this.nearestIntel(t,"def",14,2);n&&Math.hypot(n.x-t.x,n.z-t.z)>4&&Math.hypot(n.x-this.hostage.x,n.z-this.hostage.z)>4&&this.map.los(t.x,t.eyeY,t.z,n.x,1,n.z)&&(t.yaw=xi(n.x-t.x,n.z-t.z),this.useAbility(t,n),t.abTimer=0)}if(t.gadgets>0&&!t.flags.gThrown&&(t.team==="atk"&&t.op.gadget==="flash"&&t.stage>=2&&Math.hypot(t.x-ve.hostage.x,t.z-ve.hostage.z)<9&&this.map.los(t.x,t.eyeY,t.z,ve.hostage.x,1,ve.hostage.z-1.5)&&(t.flags.gThrown=!0,t.yaw=xi(ve.hostage.x-t.x,ve.hostage.z-1.5-t.z),this.throwGadget(t,{x:ve.hostage.x,z:ve.hostage.z-1.5})),t.team==="def"&&t.op.gadget==="frag")){let n=this.nearestIntel(t,"def",13,1.5);n&&Math.hypot(n.x-t.x,n.z-t.z)>6&&Math.hypot(n.x-this.hostage.x,n.z-this.hostage.z)>7.5&&this.map.los(t.x,t.eyeY,t.z,n.x,1,n.z)&&(t.flags.gThrown=!0,t.yaw=xi(n.x-t.x,n.z-t.z),this.throwGadget(t,n))}}setIntel(t,e){this.intel[t].set(e.id,{x:e.x,z:e.z,t:this.time,agent:e})}updateIntel(){for(let t of this.agents)t.alive&&(t.reveal.atk>0&&this.setIntel("atk",t),t.reveal.def>0&&this.setIntel("def",t))}noise(t,e,i,n,r){for(let a of this.agents){if(!a.alive||a.isPlayer||a.team===n)continue;let o=Math.hypot(a.x-t,a.z-e);o>i||!this.map.los(a.x,a.eyeY,a.z,t,1.2,e)&&o>i*.55||(a.heard={x:t+(Math.random()-.5)*2,z:e+(Math.random()-.5)*2,t:this.time},r==="shot"&&o<18&&this.intel[a.team].set("noise"+Math.floor(t)+"_"+Math.floor(e),{x:t,z:e,t:this.time-2.5,agent:{alive:!0},noise:!0}))}}soundCue(t,e,i,n){let r=this.player;Math.hypot(t-r.x,e-r.z)>(i==="shot"?40:9)||(this.soundRings.push({x:t,z:e,t:i==="shot"?1.4:.8,kind:i,occ:n}),this.soundRings.length>12&&this.soundRings.shift())}pickHostage(t){let e=this.hostage;if(e.state==="kneel"){e.state="follow",e.follower=t,t.carrying=e,this.sound.play("radio"),this.banner("",t.team===this.player.team?`${t.op.name} est\xE1 escoltando o ref\xE9m \u2014 leve-o \xE0 extra\xE7\xE3o (ponto verde)`:"ALERTA: os invasores est\xE3o levando o ref\xE9m!",2.5);for(let i of this.agents)i.team==="def"&&this.setIntel("def",t);t.wi===0&&this.switchWeapon(t,1)}}dropHostage(){let t=this.hostage;t.follower&&(t.follower.carrying=null),t.follower=null,t.state="kneel"}killHostage(t){let e=this.hostage;e.follower&&(e.follower.carrying=null),e.state="dead",e.follower=null,this.sound.play("grunt",this.v3(e.x,1,e.z)),this.roundOver||this.endRound(t&&t.team==="atk"?"def":"atk","O ref\xE9m foi morto")}updateHostage(t){let e=this.hostage,i=this.hostageModel;if(i.root.visible=e.state!=="extracted",e.state==="follow"){let a=e.follower;if(!a||!a.alive)this.dropHostage();else{let o=a.x+Math.sin(a.yaw)*.9,l=a.z+Math.cos(a.yaw)*.9,c=o-e.x,h=l-e.z,u=Math.hypot(c,h);if(u>.15){let d=Math.min(4.2,u*3.5),f=e.x+c/u*d*t,p=e.z+h/u*d*t;[f,p]=this.map.collide(f,p,.25),e.walk+=d*t*3,e.x=f,e.z=p,e.yaw=xi(c,h)}u>6&&(e.x=o,e.z=l),this.map.inExtraction(e.x,e.z)&&!this.roundOver&&(e.state="extracted",a.carrying=null,this.endRound("atk","Ref\xE9m extra\xEDdo com vida"))}}i.root.position.set(e.x,0,e.z),i.root.rotation.y=e.yaw;let n=e.state==="follow";i.kneel.visible=!n&&e.state!=="dead",i.stand.visible=n,i.upper.position.y=n?1.25:.72,i.legL.rotation.x=Math.sin(e.walk)*.4,i.legR.rotation.x=-Math.sin(e.walk)*.4,e.state==="dead"?(i.root.rotation.x=-Math.PI/2*.9,i.root.position.y=.2):i.root.rotation.x=0;let r=this.camera.position;i.xray.visible=e.state!=="dead"&&e.state!=="extracted"&&(this.cmd.t>.5||this.player.team==="atk"&&!this.map.los(r.x,r.y,r.z,e.x,.9,e.z)),i.xray.material.opacity=.16+Math.sin(this.time*3)*.06}kill(t,e,i){if(t.alive){if(t.alive=!1,t.deaths++,t.deathT=0,t.fallDir=Math.random()<.5?1:-1,t.parts.root.visible=!0,t.carrying&&this.dropHostage(),t.pendingCharge&&(this.dyn.remove(t.pendingCharge.mesh),this.charges.splice(this.charges.indexOf(t.pendingCharge),1),t.pendingCharge=null),e&&e!==t&&(e.team!==t.team?e.kills++:e.kills--),this.killfeed.unshift({by:e&&e!==t?e:null,v:t,head:i,t:6}),this.killfeed.length>5&&this.killfeed.pop(),this.renderKillfeed(),this.sound.play("grunt",this.v3(t.x,1.2,t.z),!1,.6),t.team===this.player.team&&!t.isPlayer&&this.radio(null,`${t.op.name} abatido!`),t.isPlayer){this.toggleCommand(!1),this.vm.visible=!1,this.deadCam={t:0,x:t.x,z:t.z,y:t.eyeY,yaw:t.yaw};let n=this.agents.find(r=>r.alive&&r.team===t.team);this.banner("VOC\xCA FOI ABATIDO",n?"[ESPA\xC7O] Transfer\xEAncia de comando: assuma um operador vivo do esquadr\xE3o":"",3)}this.updateTeamBar(),this.roundOver||(this.agents.some(n=>n.alive&&n.team==="atk")?this.agents.some(n=>n.alive&&n.team==="def")||this.endRound("atk","Defensores neutralizados"):this.endRound("def","Invasores neutralizados"))}}takeOver(){let t=this.player,e=this.agents.find(i=>i.alive&&i.team===t.team);e&&(t.isPlayer=!1,this.player=e,e.isPlayer=!0,e.order=null,e.target=null,e.path=null,e.parts.root.visible=!1,this.vm.visible=!0,this.deadCam=null,this.adsT=0,this.recoilAcc=0,this.setViewWeapon(e),this.banner("",`Voc\xEA agora \xE9 ${e.op.name} \u2014 ${e.op.ability.name} [F]`,2.5),this.sound.play("radio"),this.updateTeamBar())}endRound(t,e){if(this.roundOver)return;this.roundOver=!0,this.score[t]++,this.endT=6,this.toggleCommand(!1);let i=t===this.side;this.banner(i?"RODADA VENCIDA":"RODADA PERDIDA",e,5.5,i?"win":"lose"),this.sound.play("uiBig"),this.updateTeamBar()}afterRound(){if(this.score.atk>=3||this.score.def>=3){this.running=!1,this.onMatchEnd&&this.onMatchEnd(this.score[this.side]>=3);return}this.startRound()}toggleCommand(t){if(t!==this.cmd.on&&!(t&&(!this.player.alive||this.roundOver))){if(t&&this.cmd.energy<.1&&this.phase==="action"){this.toast("Foco t\xE1tico recarregando\u2026");return}if(this.cmd.on=t,this.cmd.pan.set(this.player.x,0,this.player.z),this.map.ceilingGroup.visible=!t,document.body.classList.toggle("cmd",t),this.sound.play(t?"uiBig":"ui"),this.onCommandToggle&&this.onCommandToggle(t),t&&!this.cmd.sel.size)for(let e of this.squad())this.cmd.sel.add(e);this.renderSquad()}}squad(){return this.agents.filter(t=>t.team===this.player.team&&!t.isPlayer&&t.alive)}commandKey(t){let e=this.agents.filter(r=>r.team===this.player.team&&!r.isPlayer),i={Digit1:0,Digit2:1,Digit3:2,Digit4:3}[t];if(i!==void 0&&e[i]&&e[i].alive&&(this.keys.ShiftLeft?this.cmd.sel.has(e[i])?this.cmd.sel.delete(e[i]):this.cmd.sel.add(e[i]):(this.cmd.sel.clear(),this.cmd.sel.add(e[i]))),t==="Digit5"||t==="KeyX"){this.cmd.sel.clear();for(let r of this.squad())this.cmd.sel.add(r)}let n={KeyM:"move",KeyB:"breach",KeyG:"gadget",KeyF:"ability"};n[t]&&(this.cmd.mode=n[t]),t==="KeyH"&&this.issueOrder({type:"hold"}),t==="KeyY"&&this.issueOrder({type:"follow"}),t==="Escape"&&this.toggleCommand(!1),this.renderSquad()}commandClick(t,e,i){this.raycaster.setFromCamera({x:t,y:e},this.camera);let n=this.raycaster.ray;if(n.direction.y>=0)return;let r=-n.origin.y/n.direction.y,a=n.origin.x+n.direction.x*r,o=n.origin.z+n.direction.z*r;for(let c of this.squad())if(Math.hypot(c.x-a,c.z-o)<.9){this.cmd.sel.clear(),this.cmd.sel.add(c),this.renderSquad(),this.sound.play("ui");return}if(i){this.issueOrder({type:"hold",face:{x:a,z:o}});return}let l=this.cmd.mode;if(l==="breach"){let c=null,h=1.6;for(let d=Math.floor(o)-1;d<=Math.floor(o)+1;d++)for(let f=Math.floor(a)-1;f<=Math.floor(a)+1;f++){let p=this.map.get(f,d);if(![et.SOFT,et.REINF,et.BARRICADE,et.WINDOW].includes(p))continue;let x=Math.hypot(f+.5-a,d+.5-o);x<h&&(h=x,c={cx:f,cz:d})}if(!c){this.toast("Clique sobre uma parede destrut\xEDvel ou barricada");return}let u=[...this.cmd.sel].find(d=>d.op.ability.key==="breach"&&d.charges>0)||this.squad().find(d=>d.op.ability.key==="breach"&&d.charges>0);if(!u){this.toast("Ningu\xE9m do esquadr\xE3o tem carga de brecha");return}u.order={type:"breach",cx:c.cx,cz:c.cz,x:c.cx+.5,z:c.cz+.5},u.flags.breached=!1,this.radio(u,"Entendido, vou abrir essa parede."),this.markers.push({x:c.cx+.5,z:c.cz+.5,t:3,label:"BRECHA"});return}if(l==="gadget"||l==="ability"){let c=[...this.cmd.sel],h=c.find(u=>l==="gadget"?u.gadgets>0:Yc[u.op.ability.key]&&u.charges>0)||(l==="ability"?c.find(u=>u.op.ability.key==="stim"&&u.charges>0):null);if(!h){this.toast(l==="gadget"?"Selecionados sem granadas":"Selecionados sem habilidade arremess\xE1vel");return}if(h.op.ability.key==="stim"&&l==="ability"){let u=null,d=2;for(let f of this.agents)f.alive&&f.team===h.team&&Math.hypot(f.x-a,f.z-o)<d&&(u=f,d=Math.hypot(f.x-a,f.z-o));if(!u){this.toast("Clique sobre o aliado a ser curado");return}h.order={type:"heal",target:u},this.radio(h,`Indo curar ${u.op.name}.`);return}h.order={type:"throw",kind:l,x:a,z:o},this.markers.push({x:a,z:o,t:3,label:l==="gadget"?h.op.gadget.toUpperCase():h.op.ability.name.toUpperCase()}),this.radio(h,"Copiado, arremessando.");return}this.issueOrder({type:"move",x:a,z:o})}issueOrder(t){let e=[...this.cmd.sel].filter(i=>i.alive);if(!e.length){this.toast("Nenhum operador selecionado");return}e.forEach((i,n)=>{let r=e.length>1&&t.type==="move"?{x:Math.cos(n*2.1)*.8*(n?1:0),z:Math.sin(n*2.1)*.8*(n?1:0)}:{x:0,z:0};i.order={...t,x:(t.x||0)+r.x,z:(t.z||0)+r.z},i.goal=null,i.path=null,i.flags.backT=0}),t.type==="move"&&this.markers.push({x:t.x,z:t.z,t:2.5,label:"MOVER"}),this.radio(e[0],{move:"Movendo.",hold:"Segurando posi\xE7\xE3o.",follow:"Com voc\xEA."}[t.type]||"Copiado."),this.sound.play("radio")}updateCamera(t,e){let i=this.camera,n=this.player;if(this.camShake=Math.max(0,this.camShake-t*3),this.flashT=Math.max(0,this.flashT-t),this.damageT=Math.max(0,this.damageT-t*.8),this.cmd.t>.01){let l=this.keys,c=t*14;this.cmd.on&&(l.KeyW&&(this.cmd.pan.z-=c),l.KeyS&&(this.cmd.pan.z+=c),l.KeyA&&(this.cmd.pan.x-=c),l.KeyD&&(this.cmd.pan.x+=c));let h=new I(this.cmd.pan.x,this.cmd.zoom,this.cmd.pan.z+this.cmd.zoom*.45),u=this.fpPos();i.position.lerpVectors(u,h,this.ease(this.cmd.t));let d=new Mi().setFromEuler(new Ui(n.pitch,n.yaw,0,"YXZ")),f=new ne().lookAt(h,new I(this.cmd.pan.x,0,this.cmd.pan.z),new I(0,1,0)),p=new Mi().setFromRotationMatrix(f);i.quaternion.slerpQuaternions(d,p,this.ease(this.cmd.t)),i.fov=Hi.lerp(this.settings.fov,50,this.cmd.t),i.updateProjectionMatrix(),this.vm.visible=this.cmd.t<.3&&n.alive}else if(n.alive){i.position.copy(this.fpPos()),i.rotation.set(n.pitch,n.yaw,-n.leanT*.2,"YXZ");let l=Hi.lerp(this.settings.fov,n.weapon.w.fov,this.adsT);i.fov=l,i.updateProjectionMatrix(),this.vm.visible=!0}else{let l=this.agents.find(c=>c.alive&&c.team===n.team);if(l){let c=new I(l.x+Math.sin(l.yaw)*2.2+Math.cos(l.yaw)*.6,2.1,l.z+Math.cos(l.yaw)*2.2-Math.sin(l.yaw)*.6),[h,u]=this.map.collide(c.x,c.z,.2);c.x=h,c.z=u,i.position.lerp(c,Math.min(1,t*5)),i.lookAt(l.x-Math.sin(l.yaw)*5,1.4,l.z-Math.cos(l.yaw)*5)}else this.deadCam&&i.position.set(this.deadCam.x,.5,this.deadCam.z);this.vm.visible=!1}this.camShake>0&&(i.rotation.x+=(Math.random()-.5)*this.camShake*.02,i.rotation.y+=(Math.random()-.5)*this.camShake*.02);let r=new I(0,0,-1).applyQuaternion(i.quaternion),a=new I(0,1,0).applyQuaternion(i.quaternion);this.sound.setListener(i.position,r,a);let o=this.map.roof[Math.floor(i.position.z)*ae+Math.floor(i.position.x)];o!==this.lastIndoor&&(this.lastIndoor=o,this.sound.setIndoor(!!o)),this.flashlight.intensity=this.flashOn&&n.alive&&!this.cmd.on?45:0,this.updateViewModel(t,e)}fpPos(){let t=this.player,e=Math.cos(t.yaw),i=-Math.sin(t.yaw),n=t.speedNow>.5?Math.sin(t.walkPhase*2)*.025*Math.min(1,t.speedNow/3)*(1-this.adsT*.8):0;return new I(t.x+e*t.leanT*.4,t.eyeY+n-Math.abs(t.leanT)*.06,t.z+i*t.leanT*.4)}ease(t){return t*t*(3-2*t)}updateViewModel(t,e){let i=this.player,n=this.vmState;if(!this.vmHolder||!i.alive)return;i.walkPhase+=e*(i.speedNow>.3?2+i.speedNow*1.3:0),n.kick=Math.max(0,n.kick-t*10),n.swayX*=Math.max(0,1-t*8),n.swayY*=Math.max(0,1-t*8),n.equip=Math.max(0,n.equip-t*3);let r=i.weapon.w,a=this.vmModel,o=this.adsT,l=a.sight.position.y,c=new I(r.type==="pistol"?.14:.17,r.type==="pistol"?-.16:-.2,r.type==="pistol"?-.34:-.33),h=new I(0,-l,r.type==="pistol"?-.32:-.2+(r.optic==="acog"?.02:0)),u=c.lerp(h,this.ease(o)),d=Math.min(1,i.speedNow/3),f=(1-o*.85)*d;u.x+=Math.sin(i.walkPhase)*.012*f-n.swayX*(1-o*.7),u.y+=-Math.abs(Math.cos(i.walkPhase))*.012*f+n.swayY*(1-o*.7)-n.equip*.3,u.z+=n.kick*(r.type==="shotgun"||r.type==="dmr"?.07:.035);let p=n.kick*.05+n.swayY*.5,x=n.swayX*.6,m=0;if(i.sprinting&&(u.x-=.06,u.y-=.05,x+=.75,p-=.25),i.reloadT>0){let _=1-i.reloadT/(i.reloadTotal||1),T=Math.sin(Math.min(1,_*1.15)*Math.PI);if(p-=.35*T,m+=.5*T,u.y-=.06*T,a.mag&&a.magHome&&!r.perShell){let w=_<.5?_/.5:1-(_-.5)/.5;a.mag.position.copy(a.magHome).add(new I(0,-.25*Math.min(1,w*1.5),.05*w)),a.mag.visible=!(_>.35&&_<.55)}}else a.mag&&a.magHome&&(a.mag.position.copy(a.magHome),a.mag.visible=!0);i.bandageT>0&&(u.y-=.25,p-=.5),i.carrying&&(m-=.2),m+=-i.leanT*.1,this.vmHolder.position.copy(u),this.vmHolder.rotation.set(p,x,m),this.vmHolder.visible=i.switchT<=.3,this.vmFlashT>0&&(this.vmFlashT-=t,this.vmFlashT<=0&&(this.vmFlashSprite.visible=!1,this.vmFlash.intensity=0));let g=this.map.roof[Math.floor(i.z)*ae+Math.floor(i.x)],y=g?1.5:1;this.vmHemi.intensity+=(y-this.vmHemi.intensity)*Math.min(1,t*3),this.vmKey.intensity=(g?2.2:1.4)+this.world.lightning*4,this.vmRim.intensity=g?1.2:2;let E=this.viewCam;E.fov=Hi.lerp(62,r.type==="pistol"?55:48,o),E.updateProjectionMatrix()}onPlayerHit(t,e,i){this.damageT=Math.min(1,this.damageT+t/45),this.camShake=Math.max(this.camShake,.6);let n=this.player,r=Math.atan2(e,i)-Math.atan2(-Math.sin(n.yaw),-Math.cos(n.yaw));this.hitDirs=this.hitDirs||[],this.hitDirs.push({a:r,t:1.2}),this.sound.play("hit",null,!1,.6)}hitMarker(t){let e=qt("hitmarker");e.classList.remove("show","head"),e.offsetWidth,e.classList.add("show"),t&&e.classList.add("head"),this.sound.play(t?"headshot":"hitmarker",null,!1,.5)}v3(t,e,i){return new I(t,e,i)}toast(t){let e=qt("toast");e.textContent=t,e.classList.remove("show"),e.offsetWidth,e.classList.add("show")}radio(t,e){let i=qt("radio"),n=document.createElement("div");n.className="rline";let r=document.createElement("b");for(r.textContent=t?t.op.name:"R\xC1DIO",t&&(r.style.color="#"+t.op.color.toString(16).padStart(6,"0")),n.append(r,document.createTextNode(" "+e)),i.prepend(n);i.children.length>4;)i.lastChild.remove();setTimeout(()=>n.remove(),5e3),this.sound.play("radio",null,!1,.25)}banner(t,e,i=3,n=""){let r=qt("banner");r.querySelector("h2").textContent=t,r.querySelector("p").textContent=e,r.className="show "+n,clearTimeout(this.bannerTO),this.bannerTO=setTimeout(()=>{r.className=""},i*1e3)}flashHud(t){let e=qt(t);e&&(e.classList.remove("pulse"),e.offsetWidth,e.classList.add("pulse"))}renderKillfeed(){qt("killfeed").replaceChildren(...this.killfeed.map(e=>{let i=document.createElement("div");i.className="kf "+(e.v.team===this.player.team?"ally":"enemy");let n=document.createElement("span");n.className=e.by?e.by.team==="atk"?"atk":"def":"",n.textContent=e.by?e.by.op.name:"";let r=document.createElement("i");r.textContent=e.by?e.head?` ${gi[e.by.weapon.key].name} \u271B `:` ${gi[e.by.weapon.key].name} `:"sangramento ";let a=document.createElement("span");return a.className=e.v.team,a.textContent=e.v.op.name,i.append(n,r,a),i}))}updateTeamBar(){for(let t of["atk","def"])qt("team-"+t).replaceChildren(...this.agents.filter(i=>i.team===t).map(i=>{let n=document.createElement("div");return n.className="tm"+(i.alive?"":" dead")+(i===this.player?" me":""),n.textContent=i.op.name.slice(0,3),n.style.setProperty("--c","#"+i.op.color.toString(16).padStart(6,"0")),n}));qt("score-atk").textContent=this.score.atk,qt("score-def").textContent=this.score.def,qt("round-no").textContent="RODADA "+this.round}renderSquad(){let t=qt("squad"),e=this.agents.filter(n=>n.team===this.player.team&&!n.isPlayer),i=n=>n.alive?n.order?{move:"Movendo",hold:"Segurando",follow:"Seguindo voc\xEA",breach:"Abrindo brecha",throw:"Arremessando",heal:"Curando"}[n.order.type]:"Plano padr\xE3o":"ABATIDO";t.replaceChildren(...e.map((n,r)=>{let a=document.createElement("button");a.className="sqc"+(this.cmd.sel.has(n)?" sel":"")+(n.alive?"":" dead"),a.style.setProperty("--c","#"+n.op.color.toString(16).padStart(6,"0"));let o=document.createElement("b");o.textContent=`${r+1} \xB7 ${n.op.name}`;let l=document.createElement("small");l.textContent=i(n);let c=document.createElement("div");return c.className="sqhp",c.style.width=n.hp+"%",a.append(o,l,c),a.onclick=h=>{h.stopPropagation(),n.alive&&(h.shiftKey?this.cmd.sel.has(n)?this.cmd.sel.delete(n):this.cmd.sel.add(n):(this.cmd.sel.clear(),this.cmd.sel.add(n)),this.renderSquad())},a})),document.querySelectorAll("#cmdmodes button").forEach(n=>n.classList.toggle("on",n.dataset.mode===this.cmd.mode))}updateHUD(t){let e=this.player,i=Math.max(0,Math.ceil(this.phaseT));qt("timer").textContent=`${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`,qt("phase").textContent=this.roundOver?"FIM DA RODADA":this.phase==="prep"?"PREPARA\xC7\xC3O":"A\xC7\xC3O",qt("timer").classList.toggle("low",this.phase==="action"&&i<30),qt("op-name").textContent=e.op.name,qt("op-role").textContent=`${e.op.role} \xB7 ${e.team==="atk"?"Ataque":"Defesa"}`,qt("hp-num").textContent=Math.ceil(e.hp),qt("hp-bar").style.width=e.hp+"%",qt("hp-bar").classList.toggle("low",e.hp<35),qt("bleed").classList.toggle("on",e.bleed>0&&e.alive),qt("inj-leg").classList.toggle("on",e.injury.leg>0),qt("inj-arm").classList.toggle("on",e.injury.arm>0),qt("stamina").style.width=this.stamina*100+"%",qt("ab-name").textContent=e.op.ability.name,qt("ab-count").textContent=e.pendingCharge?"DETONAR":"\xD7"+e.charges,qt("gd-name").textContent={flash:"Flashbang",frag:"Granada de fragmenta\xE7\xE3o",smoke:"Granada de fuma\xE7a"}[e.op.gadget],qt("gd-count").textContent="\xD7"+e.gadgets,qt("bd-count").textContent="\xD7"+e.bandages;let n=e.weapon;qt("w-name").textContent=n.w.name,qt("w-cal").textContent=n.w.cal+(n.w.auto?" \xB7 AUTO":" \xB7 SEMI"),qt("ammo").textContent=n.mag,qt("reserve").textContent=n.reserve,qt("ammo").classList.toggle("low",n.mag<=n.w.mag*.25),qt("reloading").classList.toggle("on",e.reloadT>0);let r=qt("crosshair"),a=Hi.lerp(n.w.spread,n.w.ads,this.adsT)+Math.min(1,Math.hypot(e.vx,e.vz)/3)*.02+e.spreadBloom,o=Math.max(3,a/Math.tan(Hi.degToRad(this.camera.fov/2))*innerHeight/2);r.style.setProperty("--g",o.toFixed(1)+"px"),r.style.opacity=this.adsT>.6||!e.alive||this.cmd.t>.2||e.sprinting?0:1;let l=qt("prompt");l.textContent=this.canInteract&&e.alive?this.canInteract:"";let c=qt("progress");this.progress?(c.classList.add("on"),c.querySelector("i").style.width=We(this.progress.t,0,1)*100+"%",c.querySelector("span").textContent=this.progress.label):c.classList.remove("on");let h=this.post.fin.uniforms;h.time.value=this.time,h.damage.value=Math.max(this.damageT*.8,e.alive?We((40-e.hp)/40,0,1)*.5:.6),h.flash.value=We(this.flashT/1.5,0,1),h.command.value=this.cmd.t,h.suppress.value=e.suppress,h.stun.value=We(e.stun/2,0,1),h.thermal.value=e.op.id==="nevoa"&&e.alive&&this.smokes.some(p=>Math.hypot(p.x-e.x,p.z-e.z)<12)?1:0,e.alive&&e.hp<35&&(this.hbT=(this.hbT||0)-t,this.hbT<=0&&(this.hbT=.85,this.sound.play("heartbeat",null,!1,.5)));let u=(-e.yaw*180/Math.PI%360+360)%360;qt("compass-strip").style.transform=`translateX(${-u*3}px)`,qt("compass-deg").textContent=Math.round(u)+"\xB0",qt("room").textContent=this.map.roomAt(e.x,e.z),this.hitDirs=(this.hitDirs||[]).filter(p=>(p.t-=t)>0);let d=qt("hitdirs");for(;d.children.length<this.hitDirs.length;)d.append(document.createElement("i"));[...d.children].forEach((p,x)=>{let m=this.hitDirs[x];p.style.display=m?"block":"none",m&&(p.style.transform=`rotate(${m.a}rad)`,p.style.opacity=Math.min(1,m.t))}),this.soundRings=this.soundRings.filter(p=>(p.t-=t)>0);let f=qt("sounds");for(;f.children.length<this.soundRings.length;)f.append(document.createElement("i"));if([...f.children].forEach((p,x)=>{let m=this.soundRings[x];if(p.style.display=m?"block":"none",!m)return;let g=Math.atan2(m.x-e.x,m.z-e.z)-Math.atan2(-Math.sin(e.yaw),-Math.cos(e.yaw));p.className=m.kind,p.style.transform=`rotate(${-g}rad)`,p.style.opacity=Math.min(1,m.t)*(m.occ?.6:1)}),qt("cmd-energy").style.width=this.cmd.energy*100+"%",qt("dead-hint").classList.toggle("on",!e.alive&&!this.roundOver&&this.agents.some(p=>p.alive&&p.team===e.team)),this.updateMarkers(t),this.kfT=(this.kfT||0)+t,this.kfT>1){this.kfT=0;let p=this.killfeed.length;this.killfeed=this.killfeed.filter(x=>(x.t-=1)>0),p!==this.killfeed.length&&this.renderKillfeed(),this.cmd.on&&this.renderSquad()}}updateMarkers(t){this.markers=(this.markers||[]).filter(r=>(r.t-=t)>0);let e=qt("markers"),i=[],n=(r,a,o)=>{let l=this.v3(r,a,o).project(this.camera);return l.z<1?{x:(l.x+1)/2*innerWidth,y:(1-l.y)/2*innerHeight}:null};if(this.cmd.t>.4){let r=this.agents.filter(h=>h.team===this.player.team);for(let h of r){if(!h.alive)continue;let u=n(h.x,2.1,h.z);if(!u)continue;let d=r.filter(f=>!f.isPlayer).indexOf(h);if(i.push({...u,cls:"mk ally"+(this.cmd.sel.has(h)?" sel":"")+(h.isPlayer?" me":""),text:h.isPlayer?"VOC\xCA":`${d+1} ${h.op.name}`,color:h.op.color}),h.order&&(h.order.type==="move"||h.order.type==="throw"||h.order.type==="breach")){let f=n(h.order.x,.1,h.order.z);f&&i.push({...f,cls:"mk order",text:"\u25C6"})}}let a=this.player.team;for(let[,h]of this.intel[a]){let u=this.time-h.t;if(u>12||h.agent&&h.agent.alive===!1)continue;let d=n(h.x,1.2,h.z);d&&i.push({...d,cls:"mk enemy"+(h.noise?" noise":""),text:h.noise?"\u25C9 tiro":`${h.agent.op?h.agent.op.name:"?"} ${u<1?"":Math.floor(u)+"s"}`,op:Math.max(.25,1-u/12)})}let o=this.hostage;if(o.state!=="dead"&&o.state!=="extracted"){let h=n(o.x,1.6,o.z);h&&i.push({...h,cls:"mk hostage",text:"REF\xC9M"})}let l=ve.extraction,c=n((l.x0+l.x1+1)/2,.5,(l.z0+l.z1+1)/2);c&&i.push({...c,cls:"mk extract",text:"EXTRA\xC7\xC3O"});for(let h of this.cameras)if(this.player.team==="def"){let u=n(h.x,h.y,h.z);u&&i.push({...u,cls:"mk cam",text:"\u25CE c\xE2mera"})}for(let h of this.traps)if(this.player.team==="def"){let u=n(h.x,.2,h.z);u&&i.push({...u,cls:"mk cam",text:"\u2715 mina"})}}else if(this.player.alive&&this.player.team==="atk"&&this.phase==="action"){let r=this.hostage;if(r.state==="follow"&&r.follower===this.player){let a=ve.extraction,o=n((a.x0+a.x1+1)/2,1.5,(a.z0+a.z1+1)/2);o&&i.push({...o,cls:"mk extract",text:`EXTRA\xC7\xC3O ${Math.round(Math.hypot(3-this.player.x,31-this.player.z))} m`})}}for(let r of this.markers){let a=n(r.x,.3,r.z);a&&i.push({...a,cls:"mk ping",text:r.label})}for(;e.children.length<i.length;)e.append(document.createElement("div"));[...e.children].forEach((r,a)=>{let o=i[a];if(!o){r.style.display="none";return}r.style.display="block",r.className=o.cls,r.textContent=o.text,r.style.transform=`translate(${o.x.toFixed(0)}px, ${o.y.toFixed(0)}px)`,r.style.opacity=o.op??1,o.color&&r.style.setProperty("--c","#"+o.color.toString(16).padStart(6,"0"))})}};function Zc(s,t,e,i,n,r,a,o){let l=n-s,c=r-t,h=a-e,u=l*i.x+c*i.y+h*i.z;if(u<0)return null;let d=l*l+c*c+h*h-u*u;return d>o*o?null:u-Math.sqrt(o*o-d)}var Zt=s=>document.getElementById(s),en={get(s,t){try{let e=localStorage.getItem("lv_"+s);return e===null?t:JSON.parse(e)}catch{return t}},set(s,t){try{localStorage.setItem("lv_"+s,JSON.stringify(t))}catch{}}};async function dx(){let s=(Q,_t)=>{Zt("load-text").textContent=Q,Zt("load-bar").style.width=_t+"%"},t=()=>new Promise(Q=>requestAnimationFrame(()=>setTimeout(Q,0)));s("Gerando materiais procedurais\u2026",10),await t();let e=new jo({antialias:!1,powerPreference:"high-performance"});e.setSize(innerWidth,innerHeight),e.toneMapping=is,e.toneMappingExposure=1.05,e.outputColorSpace=Re,e.shadowMap.enabled=!0,e.shadowMap.type=oo,Zt("game").appendChild(e.domElement);let i=td();s("Erguendo o armaz\xE9m\u2026",35),await t();let n=new Zn;n.fog=new ur(1053724,.022);let r=new Ze(78,innerWidth/innerHeight,.03,400);r.rotation.order="YXZ";let a=new Zn,o=new Ze(62,innerWidth/innerHeight,.01,10),l=new Zn,c=new st(new ze(50,32,16),new le({side:Ne,vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 vP; void main(){ float y = vP.y; vec3 c = mix(vec3(0.05,0.045,0.04), vec3(0.03,0.04,0.07), smoothstep(-0.2,0.6,y)); c += vec3(0.25,0.14,0.06)*pow(1.-abs(y),8.); gl_FragColor = vec4(c,1.); }"}));l.add(c);let h=(Q,_t,mt,Ot,kt,Me)=>{let Jt=new st(new Ee(kt,Me),new re({color:Q,side:Ue}));Jt.position.set(_t,mt,Ot),Jt.lookAt(0,0,0),l.add(Jt)};h(16752704,20,15,10,6,3),h(16752704,-18,14,-12,6,3),h(16719920,25,4,-20,4,2),h(2117887,-25,4,20,4,2),h(14674175,0,30,0,12,12);let d=new Vs(e).fromScene(l,.04).texture;n.environment=d,n.environmentIntensity=.55,a.environment=d,a.environmentIntensity=2.2;let f=id(i),p=od(i),x=new rl;x.build(n,i,p),s("Acendendo as luzes e chamando a chuva\u2026",60),await t();let m=new fl(n,x,i,p),g=new pl(n,i,p,m),y=new ml,E=en.get("quality","high"),_={sens:en.get("sens",1),fov:en.get("fov",78),volume:en.get("volume",.8)},T,w=()=>{let Q=Math.min(devicePixelRatio,E==="low"?.75:E==="ultra"?2:1.25);e.setPixelRatio(Q),e.setSize(innerWidth,innerHeight),e.shadowMap.enabled=E!=="low",n.traverse(_t=>{_t.material&&(Array.isArray(_t.material)?_t.material:[_t.material]).forEach(Ot=>{Ot.needsUpdate=!0})}),T&&T.composer.dispose(),T=ld(e,n,r,a,o,E),T.composer.setPixelRatio(Q),T.composer.setSize(innerWidth,innerHeight),T.fin.uniforms.resolution.value.set(innerWidth,innerHeight),v&&(v.post=T)},v=null;w(),v=new gl({renderer:e,scene:n,camera:r,viewScene:a,viewCam:o,T:i,mats:f,wmats:p,map:x,world:m,fx:g,sound:y,post:T}),Object.assign(v.settings,_),s("Pronto",100),await t(),Zt("loading").classList.add("hide"),Zt("menu").classList.add("show");let b=new Wt;n.add(b);let P=new Oi(16777215,0,14,Math.PI/7,.5,1.2);P.position.set(22,6,31),n.add(P,P.target);let R=[],D=Q=>{b.clear(),R=[],(Q==="atk"?as:Bn).forEach((mt,Ot)=>{let kt=al(mt,Q,f,gi);kt.root.position.set(18.5+Ot*1.75,0,30.2),kt.root.rotation.y=Math.PI+(Ot-2)*-.12,kt.cone.visible=!1,b.add(kt.root),R.push(kt)})},L="menu",F=en.get("side","atk"),C=0,B=en.get("difficulty","veterano"),V=Q=>{for(let _t of["menu","select","pause","endscreen"])Zt(_t).classList.toggle("show",_t===Q);document.body.classList.toggle("playing",Q===null)},H=()=>{let Q=F==="atk"?as:Bn;Zt("ops").replaceChildren(...Q.map((kt,Me)=>{let Jt=document.createElement("button");Jt.className="opc"+(Me===C?" sel":""),Jt.style.setProperty("--c","#"+kt.color.toString(16).padStart(6,"0"));let Je=document.createElement("b");Je.textContent=kt.name;let Te=document.createElement("small");return Te.textContent=kt.role,Jt.append(Je,Te),Jt.onclick=()=>{C=Me,y.play("ui"),H()},Jt}));let _t=Q[C],mt=gi[_t.primary],Ot=gi[_t.secondary];Zt("od-name").textContent=_t.name,Zt("od-name").style.color="#"+_t.color.toString(16).padStart(6,"0"),Zt("od-real").textContent=`${_t.real} \xB7 ${_t.origin}`,Zt("od-bio").textContent=_t.bio,Zt("od-ab").textContent=_t.ability.name+` (\xD7${_t.ability.charges})`,Zt("od-abd").textContent=_t.ability.desc,Zt("od-w1").textContent=`${mt.name} \u2014 ${mt.cal}`,Zt("od-w2").textContent=`${Ot.name} \u2014 ${Ot.cal}`,Zt("od-g").textContent={flash:"Flashbang \xD72",frag:"Granada de fragmenta\xE7\xE3o \xD71",smoke:"Granada de fuma\xE7a \xD72"}[_t.gadget],Zt("od-speed").style.width=(_t.speed-.85)/.25*100+"%",Zt("od-armor").style.width=(1.05-_t.armor)/.25*100+"%",document.querySelectorAll("#sidepick button").forEach(kt=>kt.classList.toggle("on",kt.dataset.side===F)),document.querySelectorAll("#diffpick button").forEach(kt=>kt.classList.toggle("on",kt.dataset.diff===B))};document.querySelectorAll("#sidepick button").forEach(Q=>Q.onclick=()=>{F=Q.dataset.side,en.set("side",F),C=0,D(F),H(),y.play("ui")}),document.querySelectorAll("#diffpick button").forEach(Q=>Q.onclick=()=>{B=Q.dataset.diff,en.set("difficulty",B),H(),y.play("ui")}),Zt("btn-play").onclick=()=>{y.init(),y.play("uiBig"),L="select",D(F),H(),V("select")},Zt("btn-help").onclick=()=>{Zt("help").classList.toggle("show")},Zt("btn-help2").onclick=()=>{Zt("help").classList.toggle("show")},Zt("help").onclick=()=>Zt("help").classList.remove("show"),Zt("btn-back").onclick=()=>{L="menu",b.clear(),V("menu")},Zt("btn-deploy").onclick=()=>{y.init(),b.clear(),P.intensity=0;let Q=F==="atk"?as:Bn;v.newMatch(F,Q[C].id,B),L="play",V(null),q()},Zt("btn-resume").onclick=()=>{L="play",V(null),q()},Zt("btn-quit").onclick=()=>{v.running=!1,L="menu",V("menu"),document.body.classList.remove("cmd"),x.ceilingGroup.visible=!0,it()},Zt("btn-again").onclick=()=>{L="select",D(F),H(),V("select"),it()};let it=()=>{if(v.agents)for(let Q of v.agents)n.remove(Q.parts.root);v.agents=null,v.hostageModel.root.visible=!0};v.onMatchEnd=Q=>{L="end",document.exitPointerLock&&document.exitPointerLock(),Zt("end-title").textContent=Q?"MISS\xC3O CUMPRIDA":"MISS\xC3O FRACASSADA",Zt("end-title").className=Q?"win":"lose",Zt("end-score").textContent=`Ataque ${v.score.atk} \xD7 ${v.score.def} Defesa`,W(Zt("end-table")),V("endscreen")};let W=Q=>{let _t=[...v.agents].sort((mt,Ot)=>mt.team===Ot.team?Ot.kills-mt.kills:mt.team==="atk"?-1:1);Q.replaceChildren(..._t.map(mt=>{let Ot=document.createElement("tr");Ot.className=mt.team+(mt===v.player||mt===v.playerHome?" me":"");let kt=mt.shots?Math.round(mt.hits/mt.shots*100)+"%":"\u2014";for(let Me of[mt.op.name,mt.team==="atk"?"Ataque":"Defesa",mt.kills,mt.deaths,mt.isPlayer||mt===v.playerHome?kt:"\u2014",mt.alive?"vivo":"abatido"]){let Jt=document.createElement("td");Jt.textContent=Me,Ot.append(Jt)}return Ot}))},$=(Q,_t,mt)=>{let Ot=Zt(Q),kt=Zt(Q+"-v");Ot.value=_[_t],kt.textContent=mt(_[_t]),Ot.oninput=()=>{_[_t]=+Ot.value,v.settings[_t]=+Ot.value,kt.textContent=mt(+Ot.value),en.set(_t,+Ot.value),_t==="volume"&&y.master&&(y.master.gain.value=+Ot.value)}};$("set-sens","sens",Q=>Q.toFixed(2)),$("set-fov","fov",Q=>Q+"\xB0"),$("set-volume","volume",Q=>Math.round(Q*100)+"%");let J=Zt("set-quality");J.value=E,J.onchange=()=>{E=J.value,en.set("quality",E),w()};let at=e.domElement,wt=!1;function q(){try{let Q=at.requestPointerLock({unadjustedMovement:!0});Q&&Q.catch&&Q.catch(()=>{try{at.requestPointerLock()}catch{}})}catch{try{at.requestPointerLock()}catch{}}}v.onCommandToggle=Q=>{Q?(wt=!0,document.exitPointerLock()):L==="play"&&(wt=!1,q())},document.addEventListener("pointerlockchange",()=>{let Q=document.pointerLockElement===at;document.body.classList.toggle("locked",Q),!Q&&L==="play"&&!wt&&!v.cmd.on&&(L="paused",V("pause"))}),at.addEventListener("mousedown",Q=>{if(L==="play"){if(v.cmd.on){v.commandClick(Q.clientX/innerWidth*2-1,-(Q.clientY/innerHeight)*2+1,Q.button===2);return}if(document.pointerLockElement!==at&&!lt){q();return}Q.button===0&&(v.mouse.left=!0,v.mouse.pressed=!0),Q.button===2&&(v.mouse.right=!0)}}),addEventListener("mouseup",Q=>{Q.button===0&&(v.mouse.left=!1),Q.button===2&&(v.mouse.right=!1)});let lt=!1;document.addEventListener("pointerlockerror",()=>{lt=!0,v.toast&&L==="play"&&v.toast("Mouse livre: o navegador bloqueou a captura do cursor")}),addEventListener("mousemove",Q=>{(document.pointerLockElement===at||lt&&!v.cmd.on)&&L==="play"&&(v.mouse.dx+=Q.movementX,v.mouse.dy+=Q.movementY)}),addEventListener("contextmenu",Q=>Q.preventDefault()),addEventListener("wheel",Q=>{L==="play"&&v.onWheel(Math.sign(Q.deltaY)*30)},{passive:!0}),addEventListener("keydown",Q=>{if(L!=="play"){Q.code==="Escape"&&L==="paused"&&(L="play",V(null),q());return}if(["Tab","Space","AltLeft","KeyF","KeyH","KeyG"].includes(Q.code)&&Q.preventDefault(),Q.code==="Tab"&&(W(Zt("sb-table")),Zt("scoreboard").classList.add("show")),Q.code==="Escape"&&v.cmd.on){v.toggleCommand(!1);return}v.keys[Q.code]=!0,Q.repeat||v.onKey(Q.code)}),addEventListener("keyup",Q=>{v.keys[Q.code]=!1,Q.code==="Tab"&&Zt("scoreboard").classList.remove("show")}),addEventListener("blur",()=>{v.keys={},v.mouse.left=v.mouse.right=!1}),document.querySelectorAll("#cmdmodes button").forEach(Q=>Q.onclick=_t=>{_t.stopPropagation();let mt=Q.dataset.mode;if(mt==="hold")v.issueOrder({type:"hold"});else if(mt==="follow")v.issueOrder({type:"follow"});else if(mt==="all"){v.cmd.sel.clear();for(let Ot of v.squad())v.cmd.sel.add(Ot)}else v.cmd.mode=mt;v.renderSquad(),y.play("ui")}),Zt("cmd-exit").onclick=Q=>{Q.stopPropagation(),v.toggleCommand(!1)},addEventListener("resize",()=>{r.aspect=o.aspect=innerWidth/innerHeight,r.updateProjectionMatrix(),o.updateProjectionMatrix(),e.setSize(innerWidth,innerHeight),T.composer.setSize(innerWidth,innerHeight),T.fin.uniforms.resolution.value.set(innerWidth,innerHeight)});let yt=performance.now(),bt=0,ut=0,Nt=0,he=new I;function Ut(Q){requestAnimationFrame(Ut);let _t=Math.min(.1,(Q-yt)/1e3);if(yt=Q,bt+=_t,ut+=_t,Nt++,ut>.5&&(Zt("fps").textContent=Math.round(Nt/ut)+" fps",ut=0,Nt=0),L==="play"||L==="paused"&&!1)v.update(_t);else{if(L==="select"){let mt=18.5+C*1.75;he.set(mt+.4,1.55,33),r.position.lerp(he,Math.min(1,_t*3)),r.fov+=(38-r.fov)*Math.min(1,_t*3),r.updateProjectionMatrix(),r.lookAt(mt,1.25,30.2),P.position.set(mt,5.5,32.5),P.target.position.set(mt,.8,30.2),P.intensity=45,R.forEach((Ot,kt)=>{ol(Ot,{crouchT:0,speedNow:0,walkPhase:0,leanT:0,sprinting:!1,pitch:kt===C?.05:-.5,reloadT:0},_t),Ot.root.rotation.y+=((kt===C?Math.PI+Math.sin(bt*.6)*.35:Math.PI+(kt-C)*-.25)-Ot.root.rotation.y)*Math.min(1,_t*4),Ot.xray.visible=!1})}else if(L==="menu"||L==="end"){P.intensity=0;let mt=Math.sin(bt*.045);r.position.set(24+mt*9,1.45+Math.sin(bt*.21)*.08,31.6-Math.abs(mt)*1.2),r.fov=50,r.updateProjectionMatrix(),r.lookAt(22+mt*3.5,2.4,22)}L!=="paused"&&(g.update(_t,r),m.update(_t,bt,r.position)),v.vm.visible=!1,T.fin.uniforms.time.value=bt,T.fin.uniforms.command.value=0,T.fin.uniforms.damage.value=0,T.fin.uniforms.flash.value=0,T.fin.uniforms.suppress.value=0,T.fin.uniforms.stun.value=0}T.composer.render()}requestAnimationFrame(Ut),window.__game=v}dx().catch(s=>{console.error(s);let t=document.getElementById("load-text");t&&(t.textContent="Falha ao iniciar o WebGL: "+s.message)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
