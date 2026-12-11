(()=>{var hu=0,pc=1,uu=2;var Nr=1,vo=2,Ys=3,Gn=0,qt=1,Gt=2,si=0,Vn=1,ai=2,mc=3,gc=4,_o=5;var Ui=100,du=101,fu=102,pu=103,mu=104,ds=200,gu=201,xu=202,yu=203,xc=204,yc=205,Ur=206,vu=207,Or=208,_u=209,Mu=210,Su=211,bu=212,Eu=213,wu=214,Ga=0,Va=1,Wa=2,Us=3,Xa=4,qa=5,Ya=6,Za=7,vc=0,Tu=1,Au=2,rn=0,Fr=1,zr=2,Br=3,fs=4,kr=5,Hr=6,Gr=7;var _c=300,ps=301,Zs=302,Mo=303,So=304,Li=1e3,en=1001,$a=1002,Wt=1003,Ru=1004;var Vr=1005;var mi=1006,bo=1007;var Sn=1008;var ui=1009,Mc=1010,Sc=1011,$s=1012,Eo=1013,qi=1014,Yi=1015,$t=1016,wo=1017,To=1018,bn=1020,bc=35902,Ec=35899,wc=1021,Tc=1022,Ci=1023,_n=1026,Zi=1027,Ac=1028,Ao=1029,Wn=1030,Ro=1031;var Co=1033,Wr=33776,Xr=33777,qr=33778,Yr=33779,Po=35840,Io=35841,Do=35842,Lo=35843,No=36196,Uo=37492,Oo=37496,Fo=37488,zo=37489,Zr=37490,Bo=37491,ko=37808,Ho=37809,Go=37810,Vo=37811,Wo=37812,Xo=37813,qo=37814,Yo=37815,Zo=37816,$o=37817,Ko=37818,Jo=37819,jo=37820,Qo=37821,el=36492,tl=36494,il=36495,nl=36283,sl=36284,$r=36285,rl=36286;var mr=2300,Ka=2301,ka=2302,nc=2303,sc=2400,rc=2401,ac=2402;var Cu=3200;var Kr=0,Pu=1,En="",Ut="srgb",gr="srgb-linear",xr="linear",xt="srgb";var Ha=7680;var Iu=519,Du=512,Lu=513,Nu=514,Rc=515,Uu=516,Ou=517,Cc=518,Pc=519,Ic=35044;var Dc="300 es",Di=2e3,Os=2001;function jd(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Qd(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function yr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Fu(){let r=yr("canvas");return r.style.display="block",r}var Ch={},Fs=null;function vr(...r){let e="THREE."+r.shift();Fs?Fs("log",e,...r):console.log(e,...r)}function zu(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Ve(...r){r=zu(r);let e="THREE."+r.shift();if(Fs)Fs("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function qe(...r){r=zu(r);let e="THREE."+r.shift();if(Fs)Fs("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function ns(...r){let e=r.join(" ");e in Ch||(Ch[e]=!0,Ve(...r))}function Bu(r,e,t){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var ku={[Ga]:Ga,[Wa]:Ya,[Xa]:Xa,[Us]:qa,[Va]:Va,[Ya]:Wa,[Za]:Za,[qa]:Us},tn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let s=n.indexOf(t);s!==-1&&n.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,e);e.target=null}}},ci=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ph=1234567,fr=Math.PI/180,ss=180/Math.PI;function Xn(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ci[r&255]+ci[r>>8&255]+ci[r>>16&255]+ci[r>>24&255]+"-"+ci[e&255]+ci[e>>8&255]+"-"+ci[e>>16&15|64]+ci[e>>24&255]+"-"+ci[t&63|128]+ci[t>>8&255]+"-"+ci[t>>16&255]+ci[t>>24&255]+ci[i&255]+ci[i>>8&255]+ci[i>>16&255]+ci[i>>24&255]).toLowerCase()}function rt(r,e,t){return Math.max(e,Math.min(t,r))}function Lc(r,e){return(r%e+e)%e}function ef(r,e,t,i,n){return i+(r-e)*(n-i)/(t-e)}function tf(r,e,t){return r!==e?(t-r)/(e-r):0}function pr(r,e,t){return(1-t)*r+t*e}function nf(r,e,t,i){return pr(r,e,1-Math.exp(-t*i))}function sf(r,e=1){return e-Math.abs(Lc(r,e*2)-e)}function rf(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function af(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function of(r,e){return r+Math.floor(Math.random()*(e-r+1))}function lf(r,e){return r+Math.random()*(e-r)}function cf(r){return r*(.5-Math.random())}function hf(r){r!==void 0&&(Ph=r);let e=Ph+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function uf(r){return r*fr}function df(r){return r*ss}function ff(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function pf(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Nc(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function mf(r,e,t,i,n){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),h=a((e+i)/2),u=s((e-i)/2),d=a((e-i)/2),p=s((i-e)/2),f=a((i-e)/2);switch(n){case"XYX":r.set(o*h,l*u,l*d,o*c);break;case"YZY":r.set(l*d,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*d,o*h,o*c);break;case"XZX":r.set(o*h,l*f,l*p,o*c);break;case"YXY":r.set(l*p,o*h,l*f,o*c);break;case"ZYZ":r.set(l*f,l*p,o*h,o*c);break;default:Ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function al(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Uc(r,e){if(e.constructor===Float32Array)return r;let t=al(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function Oc(r,e){if(e.constructor===Float32Array)return r;let t=al(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var $i={DEG2RAD:fr,RAD2DEG:ss,generateUUID:Xn,clamp:rt,euclideanModulo:Lc,mapLinear:ef,inverseLerp:tf,lerp:pr,damp:nf,pingpong:sf,smoothstep:rf,smootherstep:af,randInt:of,randFloat:lf,randFloatSpread:cf,seededRandom:hf,degToRad:uf,radToDeg:df,isPowerOfTwo:ff,ceilPowerOfTwo:pf,floorPowerOfTwo:Nc,setQuaternionFromProperEuler:mf,normalize:Oc,denormalize:Uc},Hc=class Hc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*n+e.x,this.y=s*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hc.prototype.isVector2=!0;var Re=Hc,Ti=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=s[a+0],p=s[a+1],f=s[a+2],g=s[a+3];if(u!==g||l!==d||c!==p||h!==f){let m=l*d+c*p+h*f+u*g;m<0&&(d=-d,p=-p,f=-f,g=-g,m=-m);let x=1-o;if(m<.9995){let v=Math.acos(m),E=Math.sin(v);x=Math.sin(x*v)/E,o=Math.sin(o*v)/E,l=l*x+d*o,c=c*x+p*o,h=h*x+f*o,u=u*x+g*o}else{l=l*x+d*o,c=c*x+p*o,h=h*x+f*o,u=u*x+g*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,s,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=s[a],d=s[a+1],p=s[a+2],f=s[a+3];return e[t]=o*f+h*u+l*p-c*d,e[t+1]=l*f+h*d+c*u-o*p,e[t+2]=c*f+h*p+o*d-l*u,e[t+3]=h*f-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(s/2),d=l(i/2),p=l(n/2),f=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-n)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(s+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(s-c)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-n)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+n*c-s*l,this._y=n*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,n=-n,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Gc=class Gc{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ih.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ih.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),h=2*(o*t-s*n),u=2*(s*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-s*u,this.z=n+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ul.copy(this).projectOnVector(e),this.sub(Ul)}reflect(e){return this.sub(Ul.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Gc.prototype.isVector3=!0;var N=Gc,Ul=new N,Ih=new Ti,Vc=class Vc{constructor(e,t,i,n,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c)}set(e,t,i,n,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],f=i[8],g=n[0],m=n[3],x=n[6],v=n[1],E=n[4],_=n[7],w=n[2],A=n[5],y=n[8];return s[0]=a*g+o*v+l*w,s[3]=a*m+o*E+l*A,s[6]=a*x+o*_+l*y,s[1]=c*g+h*v+u*w,s[4]=c*m+h*E+u*A,s[7]=c*x+h*_+u*y,s[2]=d*g+p*v+f*w,s[5]=d*m+p*E+f*A,s[8]=d*x+p*_+f*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+n*s*c-n*a*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,p=c*s-a*l,f=t*u+i*d+n*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return e[0]=u*g,e[1]=(n*c-h*i)*g,e[2]=(o*i-n*a)*g,e[3]=d*g,e[4]=(h*t-n*l)*g,e[5]=(n*s-o*t)*g,e[6]=p*g,e[7]=(i*l-c*t)*g,e[8]=(a*t-i*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ns("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ol.makeScale(e,t)),this}rotate(e){return ns("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ol.makeRotation(-e)),this}translate(e,t){return ns("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ol.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Vc.prototype.isMatrix3=!0;var Ze=Vc,Ol=new Ze,Dh=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lh=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gf(){let r={enabled:!0,workingColorSpace:gr,spaces:{},convert:function(n,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===xt&&(n.r=vn(n.r),n.g=vn(n.g),n.b=vn(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xt&&(n.r=Ns(n.r),n.g=Ns(n.g),n.b=Ns(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===En?xr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[gr]:{primaries:e,whitePoint:i,transfer:xr,toXYZ:Dh,fromXYZ:Lh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:i,transfer:xt,toXYZ:Dh,fromXYZ:Lh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),r}var st=gf();function vn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ns(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var xs,Ja=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{xs===void 0&&(xs=yr("canvas")),xs.width=e.width,xs.height=e.height;let n=xs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=xs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=yr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=vn(s[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(vn(t[i]/255)*255):t[i]=vn(t[i]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},xf=0,zs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=Xn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(Fl(n[a].image)):s.push(Fl(n[a]))}else s=Fl(n);i.url=s}return t||(e.images[this.uuid]=i),i}};function Fl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ja.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}var yf=0,zl=new N,gi=class r extends tn{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=en,n=en,s=mi,a=Sn,o=Ci,l=ui,c=r.DEFAULT_ANISOTROPY,h=En){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Xn(),this.name="",this.source=new zs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zl).x}get height(){return this.source.getSize(zl).y}get depth(){return this.source.getSize(zl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_c)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Li:e.x=e.x-Math.floor(e.x);break;case en:e.x=e.x<0?0:1;break;case $a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Li:e.y=e.y-Math.floor(e.y);break;case en:e.y=e.y<0?0:1;break;case $a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gi.DEFAULT_IMAGE=null;gi.DEFAULT_MAPPING=_c;gi.DEFAULT_ANISOTROPY=1;var Wc=class Wc{constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],g=l[2],m=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,_=(p+1)/2,w=(x+1)/2,A=(h+d)/4,y=(u+g)/4,M=(f+m)/4;return E>_&&E>w?E<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(E),n=A/i,s=y/i):_>w?_<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(_),i=A/n,s=M/n):w<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(w),i=y/s,n=M/s),this.set(i,n,s,t),this}let v=Math.sqrt((m-f)*(m-f)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-f)/v,this.y=(u-g)/v,this.z=(d-h)/v,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Wc.prototype.isVector4=!0;var Ft=Wc,ja=class extends tn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t),this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=new gi({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:mi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new zs(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ht=class extends ja{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},_r=class extends gi{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=en,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qa=class extends gi{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=en,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var yo=class yo{constructor(e,t,i,n,s,a,o,l,c,h,u,d,p,f,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c,h,u,d,p,f,g,m)}set(e,t,i,n,s,a,o,l,c,h,u,d,p,f,g,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=i,x[12]=n,x[1]=s,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=p,x[7]=f,x[11]=g,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yo().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,n=1/ys.setFromMatrixColumn(e,0).length(),s=1/ys.setFromMatrixColumn(e,1).length(),a=1/ys.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,p=a*u,f=o*h,g=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+f*c,t[5]=d-g*c,t[9]=-o*l,t[2]=g-d*c,t[6]=f+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,f=c*h,g=c*u;t[0]=d+g*o,t[4]=f*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-f,t[6]=g+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,f=c*h,g=c*u;t[0]=d-g*o,t[4]=-a*u,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*h,t[9]=g-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,f=o*h,g=o*u;t[0]=l*h,t[4]=f*c-p,t[8]=d*c+g,t[1]=l*u,t[5]=g*c+d,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,f=o*l,g=o*c;t[0]=l*h,t[4]=g-d*u,t[8]=f*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+f,t[10]=d-g*u}else if(e.order==="XZY"){let d=a*l,p=a*c,f=o*l,g=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+g,t[5]=a*h,t[9]=p*u-f,t[2]=f*u-p,t[6]=o*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vf,e,_f)}lookAt(e,t,i){let n=this.elements;return Ei.subVectors(e,t),Ei.lengthSq()===0&&(Ei.z=1),Ei.normalize(),An.crossVectors(i,Ei),An.lengthSq()===0&&(Math.abs(i.z)===1?Ei.x+=1e-4:Ei.z+=1e-4,Ei.normalize(),An.crossVectors(i,Ei)),An.normalize(),fa.crossVectors(Ei,An),n[0]=An.x,n[4]=fa.x,n[8]=Ei.x,n[1]=An.y,n[5]=fa.y,n[9]=Ei.y,n[2]=An.z,n[6]=fa.z,n[10]=Ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],f=i[2],g=i[6],m=i[10],x=i[14],v=i[3],E=i[7],_=i[11],w=i[15],A=n[0],y=n[4],M=n[8],P=n[12],T=n[1],L=n[5],D=n[9],F=n[13],C=n[2],H=n[6],G=n[10],V=n[14],se=n[3],I=n[7],U=n[11],k=n[15];return s[0]=a*A+o*T+l*C+c*se,s[4]=a*y+o*L+l*H+c*I,s[8]=a*M+o*D+l*G+c*U,s[12]=a*P+o*F+l*V+c*k,s[1]=h*A+u*T+d*C+p*se,s[5]=h*y+u*L+d*H+p*I,s[9]=h*M+u*D+d*G+p*U,s[13]=h*P+u*F+d*V+p*k,s[2]=f*A+g*T+m*C+x*se,s[6]=f*y+g*L+m*H+x*I,s[10]=f*M+g*D+m*G+x*U,s[14]=f*P+g*F+m*V+x*k,s[3]=v*A+E*T+_*C+w*se,s[7]=v*y+E*L+_*H+w*I,s[11]=v*M+E*D+_*G+w*U,s[15]=v*P+E*F+_*V+w*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],f=e[3],g=e[7],m=e[11],x=e[15],v=l*p-c*d,E=o*p-c*u,_=o*d-l*u,w=a*p-c*h,A=a*d-l*h,y=a*u-o*h;return t*(g*v-m*E+x*_)-i*(f*v-m*w+x*A)+n*(f*E-g*w+x*y)-s*(f*_-g*A+m*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(s*h-o*l)+n*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],f=e[12],g=e[13],m=e[14],x=e[15],v=t*o-i*a,E=t*l-n*a,_=t*c-s*a,w=i*l-n*o,A=i*c-s*o,y=n*c-s*l,M=h*g-u*f,P=h*m-d*f,T=h*x-p*f,L=u*m-d*g,D=u*x-p*g,F=d*x-p*m,C=v*F-E*D+_*L+w*T-A*P+y*M;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/C;return e[0]=(o*F-l*D+c*L)*H,e[1]=(n*D-i*F-s*L)*H,e[2]=(g*y-m*A+x*w)*H,e[3]=(d*A-u*y-p*w)*H,e[4]=(l*T-a*F-c*P)*H,e[5]=(t*F-n*T+s*P)*H,e[6]=(m*_-f*y-x*E)*H,e[7]=(h*y-d*_+p*E)*H,e[8]=(a*D-o*T+c*M)*H,e[9]=(i*T-t*D-s*M)*H,e[10]=(f*A-g*_+x*v)*H,e[11]=(u*_-h*A-p*v)*H,e[12]=(o*P-a*L-l*M)*H,e[13]=(t*L-i*P+n*M)*H,e[14]=(g*E-f*w-m*v)*H,e[15]=(h*w-u*E+d*v)*H,this}scale(e){let t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,a){return this.set(1,i,s,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,p=s*h,f=s*u,g=a*h,m=a*u,x=o*u,v=l*c,E=l*h,_=l*u,w=i.x,A=i.y,y=i.z;return n[0]=(1-(g+x))*w,n[1]=(p+_)*w,n[2]=(f-E)*w,n[3]=0,n[4]=(p-_)*A,n[5]=(1-(d+x))*A,n[6]=(m+v)*A,n[7]=0,n[8]=(f+E)*y,n[9]=(m-v)*y,n[10]=(1-(d+g))*y,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=ys.set(n[0],n[1],n[2]).length(),o=ys.set(n[4],n[5],n[6]).length(),l=ys.set(n[8],n[9],n[10]).length();s<0&&(a=-a),zi.copy(this);let c=1/a,h=1/o,u=1/l;return zi.elements[0]*=c,zi.elements[1]*=c,zi.elements[2]*=c,zi.elements[4]*=h,zi.elements[5]*=h,zi.elements[6]*=h,zi.elements[8]*=u,zi.elements[9]*=u,zi.elements[10]*=u,t.setFromRotationMatrix(zi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,n,s,a,o=Di,l=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(i-n),d=(t+e)/(t-e),p=(i+n)/(i-n),f,g;if(l)f=s/(a-s),g=a*s/(a-s);else if(o===Di)f=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===Os)f=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,s,a,o=Di,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-n),d=-(t+e)/(t-e),p=-(i+n)/(i-n),f,g;if(l)f=1/(a-s),g=a/(a-s);else if(o===Di)f=-2/(a-s),g=-(a+s)/(a-s);else if(o===Os)f=-1/(a-s),g=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};yo.prototype.isMatrix4=!0;var ct=yo,ys=new N,zi=new ct,vf=new N(0,0,0),_f=new N(1,1,1),An=new N,fa=new N,Ei=new N,Nh=new ct,Uh=new Ti,Gi=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Nh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Uh.setFromEuler(this),this.setFromQuaternion(Uh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gi.DEFAULT_ORDER="XYZ";var Bs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Mf=0,Oh=new N,vs=new Ti,fn=new ct,pa=new N,rr=new N,Sf=new N,bf=new Ti,Fh=new N(1,0,0),zh=new N(0,1,0),Bh=new N(0,0,1),kh={type:"added"},Ef={type:"removed"},_s={type:"childadded",child:null},Bl={type:"childremoved",child:null},Et=class r extends tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new N,t=new Gi,i=new Ti,n=new N(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ct},normalMatrix:{value:new Ze}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.multiply(vs),this}rotateOnWorldAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.premultiply(vs),this}rotateX(e){return this.rotateOnAxis(Fh,e)}rotateY(e){return this.rotateOnAxis(zh,e)}rotateZ(e){return this.rotateOnAxis(Bh,e)}translateOnAxis(e,t){return Oh.copy(e).applyQuaternion(this.quaternion),this.position.add(Oh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fh,e)}translateY(e){return this.translateOnAxis(zh,e)}translateZ(e){return this.translateOnAxis(Bh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?pa.copy(e):pa.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fn.lookAt(rr,pa,this.up):fn.lookAt(pa,rr,this.up),this.quaternion.setFromRotationMatrix(fn),n&&(fn.extractRotation(n.matrixWorld),vs.setFromRotationMatrix(fn),this.quaternion.premultiply(vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kh),_s.child=e,this.dispatchEvent(_s),_s.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ef),Bl.child=e,this.dispatchEvent(Bl),Bl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kh),_s.child=e,this.dispatchEvent(_s),_s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,e,Sf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,bf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,n=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*n,s[13]+=i-s[1]*t-s[5]*i-s[9]*n,s[14]+=n-s[2]*t-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));n.material=o}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Et.DEFAULT_UP=new N(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ye=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},wf={type:"move"},ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,i),x=this._getHandJoint(c,g);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wf)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ye;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rn={h:0,s:0,l:0},ma={h:0,s:0,l:0};function kl(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var Fe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=st.workingColorSpace){if(e=Lc(e,1),t=rt(t,0,1),i=rt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=kl(a,s,e+1/3),this.g=kl(a,s,e),this.b=kl(a,s,e-1/3)}return st.colorSpaceToWorking(this,n),this}setStyle(e,t=Ut){function i(s){s!==void 0&&parseFloat(s)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let i=Hu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vn(e.r),this.g=vn(e.g),this.b=vn(e.b),this}copyLinearToSRGB(e){return this.r=Ns(e.r),this.g=Ns(e.g),this.b=Ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return st.workingToColorSpace(hi.copy(this),e),Math.round(rt(hi.r*255,0,255))*65536+Math.round(rt(hi.g*255,0,255))*256+Math.round(rt(hi.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(hi.copy(this),t);let i=hi.r,n=hi.g,s=hi.b,a=Math.max(i,n,s),o=Math.min(i,n,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(hi.copy(this),t),e.r=hi.r,e.g=hi.g,e.b=hi.b,e}getStyle(e=Ut){st.workingToColorSpace(hi.copy(this),e);let t=hi.r,i=hi.g,n=hi.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Rn),this.setHSL(Rn.h+e,Rn.s+t,Rn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Rn),e.getHSL(ma);let i=pr(Rn.h,ma.h,t),n=pr(Rn.s,ma.s,t),s=pr(Rn.l,ma.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hi=new Fe;Fe.NAMES=Hu;var Mr=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Fe(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var rs=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Bi=new N,pn=new N,Hl=new N,mn=new N,Ms=new N,Ss=new N,Hh=new N,Gl=new N,Vl=new N,Wl=new N,Xl=new Ft,ql=new Ft,Yl=new Ft,yn=class r{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Bi.subVectors(e,t),n.cross(Bi);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){Bi.subVectors(n,t),pn.subVectors(i,t),Hl.subVectors(e,t);let a=Bi.dot(Bi),o=Bi.dot(pn),l=Bi.dot(Hl),c=pn.dot(pn),h=pn.dot(Hl),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,f=(a*h-o*l)*d;return s.set(1-p-f,f,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,mn)===null?!1:mn.x>=0&&mn.y>=0&&mn.x+mn.y<=1}static getInterpolation(e,t,i,n,s,a,o,l){return this.getBarycoord(e,t,i,n,mn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,mn.x),l.addScaledVector(a,mn.y),l.addScaledVector(o,mn.z),l)}static getInterpolatedAttribute(e,t,i,n,s,a){return Xl.setScalar(0),ql.setScalar(0),Yl.setScalar(0),Xl.fromBufferAttribute(e,t),ql.fromBufferAttribute(e,i),Yl.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(Xl,s.x),a.addScaledVector(ql,s.y),a.addScaledVector(Yl,s.z),a}static isFrontFacing(e,t,i,n){return Bi.subVectors(i,t),pn.subVectors(e,t),Bi.cross(pn).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bi.subVectors(this.c,this.b),pn.subVectors(this.a,this.b),Bi.cross(pn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,s=this.c,a,o;Ms.subVectors(n,i),Ss.subVectors(s,i),Gl.subVectors(e,i);let l=Ms.dot(Gl),c=Ss.dot(Gl);if(l<=0&&c<=0)return t.copy(i);Vl.subVectors(e,n);let h=Ms.dot(Vl),u=Ss.dot(Vl);if(h>=0&&u<=h)return t.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(Ms,a);Wl.subVectors(e,s);let p=Ms.dot(Wl),f=Ss.dot(Wl);if(f>=0&&p<=f)return t.copy(s);let g=p*c-l*f;if(g<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(i).addScaledVector(Ss,o);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return Hh.subVectors(s,n),o=(u-h)/(u-h+(p-f)),t.copy(n).addScaledVector(Hh,o);let x=1/(m+g+d);return a=g*x,o=d*x,t.copy(i).addScaledVector(Ms,a).addScaledVector(Ss,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Dn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ki.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ki.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ki.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ki):ki.fromBufferAttribute(s,a),ki.applyMatrix4(e.matrixWorld),this.expandByPoint(ki);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ga.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ga.copy(i.boundingBox)),ga.applyMatrix4(e.matrixWorld),this.union(ga)}let n=e.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ki),ki.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ar),xa.subVectors(this.max,ar),bs.subVectors(e.a,ar),Es.subVectors(e.b,ar),ws.subVectors(e.c,ar),Cn.subVectors(Es,bs),Pn.subVectors(ws,Es),Qn.subVectors(bs,ws);let t=[0,-Cn.z,Cn.y,0,-Pn.z,Pn.y,0,-Qn.z,Qn.y,Cn.z,0,-Cn.x,Pn.z,0,-Pn.x,Qn.z,0,-Qn.x,-Cn.y,Cn.x,0,-Pn.y,Pn.x,0,-Qn.y,Qn.x,0];return!Zl(t,bs,Es,ws,xa)||(t=[1,0,0,0,1,0,0,0,1],!Zl(t,bs,Es,ws,xa))?!1:(ya.crossVectors(Cn,Pn),t=[ya.x,ya.y,ya.z],Zl(t,bs,Es,ws,xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},gn=[new N,new N,new N,new N,new N,new N,new N,new N],ki=new N,ga=new Dn,bs=new N,Es=new N,ws=new N,Cn=new N,Pn=new N,Qn=new N,ar=new N,xa=new N,ya=new N,es=new N;function Zl(r,e,t,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){es.fromArray(r,s);let o=n.x*Math.abs(es.x)+n.y*Math.abs(es.y)+n.z*Math.abs(es.z),l=e.dot(es),c=t.dot(es),h=i.dot(es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Zt=new N,va=new Re,Tf=0,Vt=class extends tn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ic,this.updateRanges=[],this.gpuType=Yi,this.version=0,this._normalizationScale=e!==void 0?al(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)va.fromBufferAttribute(this,t),va.applyMatrix3(e),this.setXY(t,va.x,va.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Uc(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Oc(e,this.array)}};var Sr=class extends Vt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var br=class extends Vt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ht=class extends Vt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Af=new Dn,or=new N,$l=new N,Ln=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Af.setFromPoints(e).getCenter(i);let n=0;for(let s=0,a=e.length;s<a;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;or.subVectors(e,this.center);let t=or.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(or,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($l.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(or.copy(e.center).add($l)),this.expandByPoint(or.copy(e.center).sub($l))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Rf=0,Ii=new ct,Kl=new Et,Ts=new N,wi=new Dn,lr=new Dn,ii=new N,It=class r extends tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jd(e)?br:Sr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ze().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ii.makeRotationFromQuaternion(e),this.applyMatrix4(Ii),this}rotateX(e){return Ii.makeRotationX(e),this.applyMatrix4(Ii),this}rotateY(e){return Ii.makeRotationY(e),this.applyMatrix4(Ii),this}rotateZ(e){return Ii.makeRotationZ(e),this.applyMatrix4(Ii),this}translate(e,t,i){return Ii.makeTranslation(e,t,i),this.applyMatrix4(Ii),this}scale(e,t,i){return Ii.makeScale(e,t,i),this.applyMatrix4(Ii),this}lookAt(e){return Kl.lookAt(e),Kl.updateMatrix(),this.applyMatrix4(Kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,s=e.length;n<s;n++){let a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ht(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let s=t[i];wi.setFromBufferAttribute(s),this.morphTargetsRelative?(ii.addVectors(this.boundingBox.min,wi.min),this.boundingBox.expandByPoint(ii),ii.addVectors(this.boundingBox.max,wi.max),this.boundingBox.expandByPoint(ii)):(this.boundingBox.expandByPoint(wi.min),this.boundingBox.expandByPoint(wi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(wi.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];lr.setFromBufferAttribute(o),this.morphTargetsRelative?(ii.addVectors(wi.min,lr.min),wi.expandByPoint(ii),ii.addVectors(wi.max,lr.max),wi.expandByPoint(ii)):(wi.expandByPoint(lr.min),wi.expandByPoint(lr.max))}wi.getCenter(i);let n=0;for(let s=0,a=e.count;s<a;s++)ii.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(ii));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ii.fromBufferAttribute(o,c),l&&(Ts.fromBufferAttribute(e,c),ii.add(Ts)),n=Math.max(n,i.distanceToSquared(ii))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Vt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new N,l[P]=new N;let h=new N,u=new N,d=new N,p=new Re,f=new Re,g=new Re,m=new N,x=new N;function v(P,T,L){c[P]=c[T]=c[L]=1,h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,T),d.fromBufferAttribute(i,L),p.fromBufferAttribute(s,P),f.fromBufferAttribute(s,T),g.fromBufferAttribute(s,L),u.sub(h),d.sub(h),f.sub(p),g.sub(p);let D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(m.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(D),x.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(D),o[P].add(m),o[T].add(m),o[L].add(m),l[P].add(x),l[T].add(x),l[L].add(x))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let P=0,T=E.length;P<T;++P){let L=E[P],D=L.start,F=L.count;for(let C=D,H=D+F;C<H;C+=3)v(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let _=new N,w=new N,A=new N,y=new N;function M(P){A.fromBufferAttribute(n,P),y.copy(A);let T=o[P];_.copy(T),_.sub(A.multiplyScalar(A.dot(T))).normalize(),w.crossVectors(y,T);let D=w.dot(l[P])<0?-1:1;a.setXYZW(P,_.x,_.y,_.z,D)}for(let P=0,T=i.count;P<T;++P)c[P]&&M(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let n=new N,s=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);n.fromBufferAttribute(t,f),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)n.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ii.fromBufferAttribute(e,t),ii.normalize(),e.setXYZ(t,ii.x,ii.y,ii.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?p=l[g]*o.data.stride+o.offset:p=l[g]*h;for(let x=0;x<h;x++)d[f++]=c[p++]}return new Vt(d,h,u)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=e(l,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(n[l]=h,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Er=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ic,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,s=this.stride;n<s;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Gh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Gh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Gh(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=Xn()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}var pi=new N,Hs=class r{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n,this._normalizationScale=e!==void 0?al(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)pi.fromBufferAttribute(this,t),pi.applyMatrix4(e),this.setXYZ(t,pi.x,pi.y,pi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)pi.fromBufferAttribute(this,t),pi.applyNormalMatrix(e),this.setXYZ(t,pi.x,pi.y,pi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)pi.fromBufferAttribute(this,t),pi.transformDirection(e),this.setXYZ(t,pi.x,pi.y,pi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=s,this}clone(e){if(e===void 0){vr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return new Vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){vr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Uc(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Oc(e,this.data.array)}},Jl=new N,Cf=new N,Pf=new Ze,Hi=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Jl.subVectors(i,t).cross(Cf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let n=e.delta(Jl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Pf.getNormalMatrix(e),n=this.coplanarPoint(Jl).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},If=0,Ni=class extends tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Xn(),this.name="",this.type="Material",this.blending=Vn,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xc,this.blendDst=yc,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Iu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ha,this.stencilZFail=Ha,this.stencilZPass=Ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=n(e.textures),a=n(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Hi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Re().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Nn=class extends Ni{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},As,cr=new N,Rs=new N,Cs=new N,Ps=new Re,hr=new Re,Gu=new ct,_a=new N,ur=new N,Ma=new N,Vh=new Re,jl=new Re,Wh=new Re,as=class extends Et{constructor(e=new Nn){if(super(),this.isSprite=!0,this.type="Sprite",As===void 0){As=new It;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Er(t,5);As.setIndex([0,1,2,0,2,3]),As.setAttribute("position",new Hs(i,3,0,!1)),As.setAttribute("uv",new Hs(i,2,3,!1))}this.geometry=As,this.material=e,this.center=new Re(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&qe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rs.setFromMatrixScale(this.matrixWorld),Gu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Cs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rs.multiplyScalar(-Cs.z);let i=this.material.rotation,n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));let a=this.center;Sa(_a.set(-.5,-.5,0),Cs,a,Rs,n,s),Sa(ur.set(.5,-.5,0),Cs,a,Rs,n,s),Sa(Ma.set(.5,.5,0),Cs,a,Rs,n,s),Vh.set(0,0),jl.set(1,0),Wh.set(1,1);let o=e.ray.intersectTriangle(_a,ur,Ma,!1,cr);if(o===null&&(Sa(ur.set(-.5,.5,0),Cs,a,Rs,n,s),jl.set(0,1),o=e.ray.intersectTriangle(_a,Ma,ur,!1,cr),o===null))return;let l=e.ray.origin.distanceTo(cr);l<e.near||l>e.far||t.push({distance:l,point:cr.clone(),uv:yn.getInterpolation(cr,_a,ur,Ma,Vh,jl,Wh,new Re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Sa(r,e,t,i,n,s){Ps.subVectors(r,t).addScalar(.5).multiply(i),n!==void 0?(hr.x=s*Ps.x-n*Ps.y,hr.y=n*Ps.x+s*Ps.y):hr.copy(Ps),r.copy(e),r.x+=hr.x,r.y+=hr.y,r.applyMatrix4(Gu)}var xn=new N,Ql=new N,ba=new N,Ea=new N,os=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xn.copy(this.origin).addScaledVector(this.direction,t),xn.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Ql.copy(e).add(t).multiplyScalar(.5),ba.copy(t).sub(e).normalize(),Ea.copy(this.origin).sub(Ql);let s=e.distanceTo(t)*.5,a=-this.direction.dot(ba),o=Ea.dot(this.direction),l=-Ea.dot(ba),c=Ea.lengthSq(),h=Math.abs(1-a*a),u,d,p,f;if(h>0)if(u=a*l-o,d=a*o-l,f=s*h,u>=0)if(d>=-f)if(d<=f){let g=1/h;u*=g,d*=g,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Ql).addScaledVector(ba,d),p}intersectSphere(e,t){if(e.radius<0)return null;xn.subVectors(e.center,this.origin);let i=xn.dot(this.direction),n=xn.dot(xn)-i*i,s=e.radius*e.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,n=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,n=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,xn)!==null}intersectTriangle(e,t,i,n,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,p=e.z-a.z,f=t.x-a.x,g=t.y-a.y,m=t.z-a.z,x=i.x-a.x,v=i.y-a.y,E=i.z-a.z,_=Math.abs(l),w=Math.abs(c),A=Math.abs(h),y,M,P,T,L,D,F,C,H,G,V,se;if(_>=w&&_>=A?(P=l,D=u,H=f,se=x,l>=0?(y=c,M=h,T=d,L=p,F=g,C=m,G=v,V=E):(y=h,M=c,T=p,L=d,F=m,C=g,G=E,V=v)):w>=A?(P=c,D=d,H=g,se=v,c>=0?(y=h,M=l,T=p,L=u,F=m,C=f,G=E,V=x):(y=l,M=h,T=u,L=p,F=f,C=m,G=x,V=E)):(P=h,D=p,H=m,se=E,h>=0?(y=l,M=c,T=u,L=d,F=f,C=g,G=x,V=v):(y=c,M=l,T=d,L=u,F=g,C=f,G=v,V=x)),P===0)return null;let I=y/P,U=M/P,k=1/P,Q=T-I*D,re=L-U*D,W=F-I*H,ae=C-U*H,me=G-I*se,Ce=V-U*se,ce=me*ae-Ce*W,Se=Q*Ce-re*me,et=W*re-ae*Q;if(n){if(ce<0||Se<0||et<0)return null}else if((ce<0||Se<0||et<0)&&(ce>0||Se>0||et>0))return null;let Ne=ce+Se+et;if(Ne===0)return null;let $=k*(ce*D+Se*H+et*se);return(Ne>0?$<0:$>0)?null:this.at($/Ne,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},at=class extends Ni{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Xh=new ct,ts=new os,wa=new Ln,qh=new N,Ta=new N,Aa=new N,Ra=new N,ec=new N,Ca=new N,Yh=new N,Pa=new N,le=class extends Et{constructor(e=new It,t=new at){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(s&&o){Ca.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(ec.fromBufferAttribute(u,e),a?Ca.addScaledVector(ec,h):Ca.addScaledVector(ec.sub(t),h))}t.add(Ca)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wa.copy(i.boundingSphere),wa.applyMatrix4(s),ts.copy(e.ray).recast(e.near),!(wa.containsPoint(ts.origin)===!1&&(ts.intersectSphere(wa,qh)===null||ts.origin.distanceToSquared(qh)>(e.far-e.near)**2))&&(Xh.copy(s).invert(),ts.copy(e.ray).applyMatrix4(Xh),!(i.boundingBox!==null&&ts.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ts)))}_computeIntersections(e,t,i){let n,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,g=d.length;f<g;f++){let m=d[f],x=a[m.materialIndex],v=Math.max(m.start,p.start),E=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=v,w=E;_<w;_+=3){let A=o.getX(_),y=o.getX(_+1),M=o.getX(_+2);n=Ia(this,x,e,i,c,h,u,A,y,M),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let f=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);for(let m=f,x=g;m<x;m+=3){let v=o.getX(m),E=o.getX(m+1),_=o.getX(m+2);n=Ia(this,a,e,i,c,h,u,v,E,_),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,g=d.length;f<g;f++){let m=d[f],x=a[m.materialIndex],v=Math.max(m.start,p.start),E=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=v,w=E;_<w;_+=3){let A=_,y=_+1,M=_+2;n=Ia(this,x,e,i,c,h,u,A,y,M),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let f=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let m=f,x=g;m<x;m+=3){let v=m,E=m+1,_=m+2;n=Ia(this,a,e,i,c,h,u,v,E,_),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}}};function Df(r,e,t,i,n,s,a,o){let l;if(e.side===qt?l=i.intersectTriangle(a,s,n,!0,o):l=i.intersectTriangle(n,s,a,e.side===Gn,o),l===null)return null;Pa.copy(o),Pa.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Pa);return c<t.near||c>t.far?null:{distance:c,point:Pa.clone(),object:r}}function Ia(r,e,t,i,n,s,a,o,l,c){r.getVertexPosition(o,Ta),r.getVertexPosition(l,Aa),r.getVertexPosition(c,Ra);let h=Df(r,e,t,i,Ta,Aa,Ra,Yh);if(h){let u=new N;yn.getBarycoord(Yh,Ta,Aa,Ra,u),n&&(h.uv=yn.getInterpolatedAttribute(n,o,l,c,u,new Re)),s&&(h.uv1=yn.getInterpolatedAttribute(s,o,l,c,u,new Re)),a&&(h.normal=yn.getInterpolatedAttribute(a,o,l,c,u,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new N,materialIndex:0};yn.getNormal(Ta,Aa,Ra,d.normal),h.face=d,h.barycoord=u}return h}var Un=class extends gi{constructor(e=null,t=1,i=1,n,s,a,o,l,c=Wt,h=Wt,u,d){super(null,a,o,l,c,h,n,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var is=new Ln,Lf=new Re(.5,.5),Da=new N,On=class{constructor(e=new Hi,t=new Hi,i=new Hi,n=new Hi,s=new Hi,a=new Hi){this.planes=[e,t,i,n,s,a]}set(e,t,i,n,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Di,i=!1){let n=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],p=s[7],f=s[8],g=s[9],m=s[10],x=s[11],v=s[12],E=s[13],_=s[14],w=s[15];if(n[0].setComponents(c-a,p-h,x-f,w-v).normalize(),n[1].setComponents(c+a,p+h,x+f,w+v).normalize(),n[2].setComponents(c+o,p+u,x+g,w+E).normalize(),n[3].setComponents(c-o,p-u,x-g,w-E).normalize(),i)n[4].setComponents(l,d,m,_).normalize(),n[5].setComponents(c-l,p-d,x-m,w-_).normalize();else if(n[4].setComponents(c-l,p-d,x-m,w-_).normalize(),t===Di)n[5].setComponents(c+l,p+d,x+m,w+_).normalize();else if(t===Os)n[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(e){is.center.set(0,0,0);let t=Lf.distanceTo(e.center);return is.radius=.7071067811865476+t,is.applyMatrix4(e.matrixWorld),this.intersectsSphere(is)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(Da.x=n.normal.x>0?e.max.x:e.min.x,Da.y=n.normal.y>0?e.max.y:e.min.y,Da.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Da)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zh=new ct,eo=class r{constructor(){this.coordinateSystem=Di,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let n=0;n<t.length;n++){let s=t[n];Zh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new On),i[n].setFromProjectionMatrix(Zh,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let n=0;n<e._count;n++)t[n]===void 0&&(t[n]=new On),t[n].copy(i[n]);return this._count=e._count,this}clone(){return new r().copy(this)}};var Gs=class extends Ni{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},to=new N,io=new N,$h=new ct,dr=new os,La=new Ln,tc=new N,Kh=new N,no=class extends Et{constructor(e=new It,t=new Gs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let n=1,s=t.count;n<s;n++)to.fromBufferAttribute(t,n-1),io.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=to.distanceTo(io);e.setAttribute("lineDistance",new ht(i,1))}else Ve("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),La.copy(i.boundingSphere),La.applyMatrix4(n),La.radius+=s,e.ray.intersectsSphere(La)===!1)return;$h.copy(n).invert(),dr.copy(e.ray).applyMatrix4($h);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let p=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=p,m=f-1;g<m;g+=c){let x=h.getX(g),v=h.getX(g+1),E=Na(this,e,dr,l,x,v,g);E&&t.push(E)}if(this.isLineLoop){let g=h.getX(f-1),m=h.getX(p),x=Na(this,e,dr,l,g,m,f-1);x&&t.push(x)}}else{let p=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=p,m=f-1;g<m;g+=c){let x=Na(this,e,dr,l,g,g+1,g);x&&t.push(x)}if(this.isLineLoop){let g=Na(this,e,dr,l,f-1,p,f-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Na(r,e,t,i,n,s,a){let o=r.geometry.attributes.position;if(to.fromBufferAttribute(o,n),io.fromBufferAttribute(o,s),t.distanceSqToSegment(to,io,tc,Kh)>i)return;tc.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(tc);if(!(c<e.near||c>e.far))return{distance:c,point:Kh.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var Jh=new N,jh=new N,wr=class extends no{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let n=0,s=t.count;n<s;n+=2)Jh.fromBufferAttribute(t,n),jh.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Jh.distanceTo(jh);e.setAttribute("lineDistance",new ht(i,1))}else Ve("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Vs=class extends Ni{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qh=new ct,oc=new os,Ua=new Ln,Oa=new N,ls=class extends Et{constructor(e=new It,t=new Vs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ua.copy(i.boundingSphere),Ua.applyMatrix4(n),Ua.radius+=s,e.ray.intersectsSphere(Ua)===!1)return;Qh.copy(n).invert(),oc.copy(e.ray).applyMatrix4(Qh);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let f=d,g=p;f<g;f++){let m=c.getX(f);Oa.fromBufferAttribute(u,m),eu(Oa,m,l,n,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let f=d,g=p;f<g;f++)Oa.fromBufferAttribute(u,f),eu(Oa,f,l,n,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function eu(r,e,t,i,n,s,a){let o=oc.distanceSqToPoint(r);if(o<t){let l=new N;oc.closestPointToPoint(r,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Tr=class extends gi{constructor(e=[],t=ps,i,n,s,a,o,l,c,h){super(e,t,i,n,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ai=class extends gi{constructor(e,t,i,n,s,a,o,l,c){super(e,t,i,n,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Vi=class extends gi{constructor(e,t,i=qi,n,s,a,o=Wt,l=Wt,c,h=_n,u=1){if(h!==_n&&h!==Zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,n,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ar=class extends Vi{constructor(e,t=qi,i=ps,n,s,a=Wt,o=Wt,l,c=_n){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,n,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Rr=class extends gi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},yt=class r extends It{constructor(e=1,t=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;f("z","y","x",-1,-1,i,t,e,a,s,0),f("z","y","x",1,-1,i,t,-e,a,s,1),f("x","z","y",1,1,e,i,t,n,a,2),f("x","z","y",1,-1,e,i,-t,n,a,3),f("x","y","z",1,-1,e,t,i,n,s,4),f("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(u,2));function f(g,m,x,v,E,_,w,A,y,M,P){let T=_/y,L=w/M,D=_/2,F=w/2,C=A/2,H=y+1,G=M+1,V=0,se=0,I=new N;for(let U=0;U<G;U++){let k=U*L-F;for(let Q=0;Q<H;Q++){let re=Q*T-D;I[g]=re*v,I[m]=k*E,I[x]=C,c.push(I.x,I.y,I.z),I[g]=0,I[m]=0,I[x]=A>0?1:-1,h.push(I.x,I.y,I.z),u.push(Q/y),u.push(1-U/M),V+=1}}for(let U=0;U<M;U++)for(let k=0;k<y;k++){let Q=d+k+H*U,re=d+k+H*(U+1),W=d+(k+1)+H*(U+1),ae=d+(k+1)+H*U;l.push(Q,re,ae),l.push(re,W,ae),se+=6}o.addGroup(p,se,P),p+=se,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Xt=class r extends It{constructor(e=1,t=1,i=4,n=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:n,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,p=2*u+d,f=i*2+s,g=n+1,m=new N,x=new N;for(let v=0;v<=f;v++){let E=0,_=0,w=0,A=0;if(v<=i){let P=v/i,T=P*Math.PI/2;_=-h-e*Math.cos(T),w=e*Math.sin(T),A=-e*Math.cos(T),E=P*u}else if(v<=i+s){let P=(v-i)/s;_=-h+P*t,w=e,A=0,E=u+P*d}else{let P=(v-i-s)/i,T=P*Math.PI/2;_=h+e*Math.sin(T),w=e*Math.cos(T),A=e*Math.sin(T),E=u+d+P*u}let y=Math.max(0,Math.min(1,E/p)),M=0;v===0?M=.5/n:v===f&&(M=-.5/n);for(let P=0;P<=n;P++){let T=P/n,L=T*Math.PI*2,D=Math.sin(L),F=Math.cos(L);x.x=-w*F,x.y=_,x.z=w*D,o.push(x.x,x.y,x.z),m.set(-w*F,A,w*D),m.normalize(),l.push(m.x,m.y,m.z),c.push(T+M,y)}if(v>0){let P=(v-1)*g;for(let T=0;T<n;T++){let L=P+T,D=P+T+1,F=v*g+T,C=v*g+T+1;a.push(L,D,F),a.push(D,C,F)}}}this.setIndex(a),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Fn=class r extends It{constructor(e=1,t=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new N,h=new Re;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*n;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(o,3)),this.setAttribute("uv",new ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Qe=class r extends It{constructor(e=1,t=1,i=1,n=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),s=Math.floor(s);let h=[],u=[],d=[],p=[],f=0,g=[],m=i/2,x=0;v(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(d,3)),this.setAttribute("uv",new ht(p,2));function v(){let _=new N,w=new N,A=0,y=(t-e)/i;for(let M=0;M<=s;M++){let P=[],T=M/s,L=T*(t-e)+e;for(let D=0;D<=n;D++){let F=D/n,C=F*l+o,H=Math.sin(C),G=Math.cos(C);w.x=L*H,w.y=-T*i+m,w.z=L*G,u.push(w.x,w.y,w.z),_.set(H,y,G).normalize(),d.push(_.x,_.y,_.z),p.push(F,1-T),P.push(f++)}g.push(P)}for(let M=0;M<n;M++)for(let P=0;P<s;P++){let T=g[P][M],L=g[P+1][M],D=g[P+1][M+1],F=g[P][M+1];(e>0||P!==0)&&(h.push(T,L,F),A+=3),(t>0||P!==s-1)&&(h.push(L,D,F),A+=3)}c.addGroup(x,A,0),x+=A}function E(_){let w=f,A=new Re,y=new N,M=0,P=_===!0?e:t,T=_===!0?1:-1;for(let D=1;D<=n;D++)u.push(0,m*T,0),d.push(0,T,0),p.push(.5,.5),f++;let L=f;for(let D=0;D<=n;D++){let C=D/n*l+o,H=Math.cos(C),G=Math.sin(C);y.x=P*G,y.y=m*T,y.z=P*H,u.push(y.x,y.y,y.z),d.push(0,T,0),A.x=H*.5+.5,A.y=G*.5*T+.5,p.push(A.x,A.y),f++}for(let D=0;D<n;D++){let F=w+D,C=L+D;_===!0?h.push(C,C+1,F):h.push(C+1,C,F),M+=3}c.addGroup(x,M,_===!0?1:2),x+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},nn=class r extends Qe{constructor(e=1,t=1,i=32,n=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,n,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var At=class r extends It{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=e/o,d=t/l,p=[],f=[],g=[],m=[];for(let x=0;x<h;x++){let v=x*d-a;for(let E=0;E<c;E++){let _=E*u-s;f.push(_,-v,0),g.push(0,0,1),m.push(E/o),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<o;v++){let E=v+c*x,_=v+c*(x+1),w=v+1+c*(x+1),A=v+1+c*x;p.push(E,_,A),p.push(_,w,A)}this.setIndex(p),this.setAttribute("position",new ht(f,3)),this.setAttribute("normal",new ht(g,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Mn=class r extends It{constructor(e=.5,t=1,i=32,n=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/n,p=new N,f=new Re;for(let g=0;g<=n;g++){for(let m=0;m<=i;m++){let x=s+m/i*a;p.x=u*Math.cos(x),p.y=u*Math.sin(x),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}u+=d}for(let g=0;g<n;g++){let m=g*(i+1);for(let x=0;x<i;x++){let v=x+m,E=v,_=v+i+1,w=v+i+2,A=v+1;o.push(E,_,A),o.push(_,w,A)}}this.setIndex(o),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var pt=class r extends It{constructor(e=1,t=32,i=16,n=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new N,d=new N,p=[],f=[],g=[],m=[];for(let x=0;x<=i;x++){let v=[],E=x/i,_=a+E*o,w=e*Math.cos(_),A=Math.sqrt(e*e-w*w),y=0;x===0&&a===0?y=.5/t:x===i&&l===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){let P=M/t,T=n+P*s;u.x=-A*Math.cos(T),u.y=w,u.z=A*Math.sin(T),f.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(P+y,1-E),v.push(c++)}h.push(v)}for(let x=0;x<i;x++)for(let v=0;v<t;v++){let E=h[x][v+1],_=h[x][v],w=h[x+1][v],A=h[x+1][v+1];(x!==0||a>0)&&p.push(E,_,A),(x!==i-1||l<Math.PI)&&p.push(_,w,A)}this.setIndex(p),this.setAttribute("position",new ht(f,3)),this.setAttribute("normal",new ht(g,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var sn=class r extends It{constructor(e=1,t=.4,i=12,n=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],u=[],d=new N,p=new N,f=new N;for(let g=0;g<=i;g++){let m=a+g/i*o;for(let x=0;x<=n;x++){let v=x/n*s;p.x=(e+t*Math.cos(m))*Math.cos(v),p.y=(e+t*Math.cos(m))*Math.sin(v),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),f.subVectors(p,d).normalize(),h.push(f.x,f.y,f.z),u.push(x/n),u.push(g/i)}}for(let g=1;g<=i;g++)for(let m=1;m<=n;m++){let x=(n+1)*g+m-1,v=(n+1)*(g-1)+m-1,E=(n+1)*(g-1)+m,_=(n+1)*g+m;l.push(x,v,_),l.push(v,E,_)}this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ms(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];if(tu(n))n.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(tu(n[0])){let s=[];for(let a=0,o=n.length;a<o;a++)s[a]=n[a].clone();e[t][i]=s}else e[t][i]=n.slice();else e[t][i]=n}}return e}function di(r){let e={};for(let t=0;t<r.length;t++){let i=ms(r[t]);for(let n in i)e[n]=i[n]}return e}function tu(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Nf(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Fc(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var yi={clone:ms,merge:di},Uf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Of=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mt=class extends Ni{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uf,this.fragmentShader=Of,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ms(e.uniforms),this.uniformsGroups=Nf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new Fe().setHex(n.value);break;case"v2":this.uniforms[i].value=new Re().fromArray(n.value);break;case"v3":this.uniforms[i].value=new N().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Ft().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ze().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ct().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ws=class extends mt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Je=class extends Ni{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kr,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wi=class extends Je{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Re(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return rt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ns('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ns('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Cr=class extends Ni{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kr,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var so=class extends Ni{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ro=class extends Ni{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Is(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Fa(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var zn=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],s=t[i-1];i:{e:{let a;t:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=t[++i],e<n)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n;for(let a=0;a!==n;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ao=class extends zn{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sc,endingEnd:sc}}intervalChanged_(e,t,i){let n=this.parameterPositions,s=e-2,a=e+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case rc:s=e,o=2*t-i;break;case ac:s=n.length-2,o=t+n[s]-n[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case rc:a=e,l=2*i-t;break;case ac:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(i-t)/(n-t),g=f*f,m=g*f,x=-d*m+2*d*g-d*f,v=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*f+1,E=(-1-p)*m+(1.5+p)*g+.5*f,_=p*m-p*g;for(let w=0;w!==o;++w)s[w]=x*a[h+w]+v*a[c+w]+E*a[l+w]+_*a[u+w];return s}},oo=class extends zn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(n-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},lo=class extends zn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},co=class extends zn{interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let f=(i-t)/(n-t),g=1-f;for(let m=0;m!==o;++m)s[m]=a[c+m]*g+a[l+m]*f;return s}let d=o*2,p=e-1;for(let f=0;f!==o;++f){let g=a[c+f],m=a[l+f],x=p*d+f*2,v=u[x],E=u[x+1],_=e*d+f*2,w=h[_],A=h[_+1],y=zf(i,t,v,w,n);s[f]=Vu(y,g,E,A,m)}return s}};function Vu(r,e,t,i,n){let s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*i+r*r*r*n}function Ff(r,e,t,i,n){let s=1-r;return 3*s*s*(t-e)+6*s*r*(i-t)+3*r*r*(n-i)}function zf(r,e,t,i,n){let s=(r-e)/(n-e);for(let a=0;a<8;a++){let o=Vu(s,e,t,i,n)-r;if(Math.abs(o)<1e-10)break;let l=Ff(s,e,t,i,n);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Ri=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Is(t,this.TimeBufferType),this.values=Is(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Is(e.times,Array),values:Is(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),Fa(e.settings)&&(i.settings={inTangents:Is(e.settings.inTangents,Array),outTangents:Is(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new co(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case mr:t=this.InterpolantFactoryMethodDiscrete;break;case Ka:t=this.InterpolantFactoryMethodLinear;break;case ka:t=this.InterpolantFactoryMethodSmooth;break;case nc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ve("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mr;case this.InterpolantFactoryMethodLinear:return Ka;case this.InterpolantFactoryMethodSmooth:return ka;case this.InterpolantFactoryMethodBezier:return nc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e;Fa(this.settings)&&(iu(this.settings.inTangents,e),iu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;Fa(this.settings)&&(nu(this.settings.inTangents,e),nu(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,s=i.length;s===0&&(qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&Qd(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ka,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(n)l=!0;else{let u=o*i,d=u-i,p=u+i;for(let f=0;f!==i;++f){let g=t[u+f];if(g!==t[d+f]||g!==t[p+f]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let p=0;p!==i;++p)t[d+p]=t[u+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,Fa(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function iu(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]+=e}function nu(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]*=e}Ri.prototype.ValueTypeName="";Ri.prototype.TimeBufferType=Float32Array;Ri.prototype.ValueBufferType=Float32Array;Ri.prototype.DefaultInterpolation=Ka;var Bn=class extends Ri{constructor(e,t,i){super(e,t,i)}};Bn.prototype.ValueTypeName="bool";Bn.prototype.ValueBufferType=Array;Bn.prototype.DefaultInterpolation=mr;Bn.prototype.InterpolantFactoryMethodLinear=void 0;Bn.prototype.InterpolantFactoryMethodSmooth=void 0;var ho=class extends Ri{constructor(e,t,i,n){super(e,t,i,n)}};ho.prototype.ValueTypeName="color";var uo=class extends Ri{constructor(e,t,i,n){super(e,t,i,n)}};uo.prototype.ValueTypeName="number";var fo=class extends zn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ti.slerpFlat(s,0,a,c-o,a,c,l);return s}},Pr=class extends Ri{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new fo(this.times,this.values,this.getValueSize(),e)}};Pr.prototype.ValueTypeName="quaternion";Pr.prototype.InterpolantFactoryMethodSmooth=void 0;var kn=class extends Ri{constructor(e,t,i){super(e,t,i)}};kn.prototype.ValueTypeName="string";kn.prototype.ValueBufferType=Array;kn.prototype.DefaultInterpolation=mr;kn.prototype.InterpolantFactoryMethodLinear=void 0;kn.prototype.InterpolantFactoryMethodSmooth=void 0;var po=class extends Ri{constructor(e,t,i,n){super(e,t,i,n)}};po.prototype.ValueTypeName="vector";var mo=class{constructor(e,t,i){let n=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&n.onStart!==void 0&&n.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wu=new mo,go=class{constructor(e){this.manager=e!==void 0?e:Wu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,s){i.load(e,n,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};go.DEFAULT_MATERIAL_NAME="__DEFAULT";var cs=class extends Et{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},hs=class extends cs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ic=new ct,su=new N,ru=new N,Xs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new On,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;su.setFromMatrixPosition(e.matrixWorld),t.position.copy(su),ru.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ru),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){ic.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(ic,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=n?n.z/s.x:1,o=n?n.w/s.y:1,l=n?n.x/s.x:0,c=n?n.y/s.y:0;e.coordinateSystem===Os||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ic)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},za=new N,Ba=new Ti,Qi=new N,Ir=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(za,Ba,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Ba,Qi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(za,Ba,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Ba,Qi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},In=new N,au=new Re,ou=new Re,ni=class extends Ir{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ss*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ss*2*Math.atan(Math.tan(fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){In.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(In.x,In.y).multiplyScalar(-e/In.z),In.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(In.x,In.y).multiplyScalar(-e/In.z)}getViewSize(e,t){return this.getViewBounds(e,au,ou),t.subVectors(ou,au)}setViewOffset(e,t,i,n,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fr*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},lc=class extends Xs{constructor(){super(new ni(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=ss*2*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||n!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=n,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Xi=class extends cs{constructor(e,t,i=0,n=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.distance=i,this.angle=n,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new lc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},cc=class extends Xs{constructor(){super(new ni(90,1,.5,500)),this.isPointLightShadow=!0}},xi=class extends cs{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new cc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},us=class extends Ir{constructor(e=-1,t=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hc=class extends Xs{constructor(){super(new us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hn=class extends cs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new hc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ds=-90,Ls=1,qs=class extends Et{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new ni(Ds,Ls,e,t);n.layers=this.layers,this.add(n);let s=new ni(Ds,Ls,e,t);s.layers=this.layers,this.add(s);let a=new ni(Ds,Ls,e,t);a.layers=this.layers,this.add(a);let o=new ni(Ds,Ls,e,t);o.layers=this.layers,this.add(o);let l=new ni(Ds,Ls,e,t);l.layers=this.layers,this.add(l);let c=new ni(Ds,Ls,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Di)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Os)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=g,e.setRenderTarget(i,5,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},xo=class extends ni{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Dr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Bf.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Bf(){this._document.hidden===!1&&this.reset()}var zc="\\[\\]\\.:\\/",kf=new RegExp("["+zc+"]","g"),Bc="[^"+zc+"]",Hf="[^"+zc.replace("\\.","")+"]",Gf=/((?:WC+[\/:])*)/.source.replace("WC",Bc),Vf=/(WCOD+)?/.source.replace("WCOD",Hf),Wf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bc),Xf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bc),qf=new RegExp("^"+Gf+Vf+Wf+Xf+"$"),Yf=["material","materials","bones","map"],uc=class{constructor(e,t,i){let n=i||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Nt=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(kf,"")}static parseTrackName(e){let t=qf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);Yf.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[n];if(a===void 0){let c=t.nodeName;qe("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=uc;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ey=new Float32Array(1);var lu=new ct,Lr=class{constructor(e,t,i=0,n=1/0){this.ray=new os(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new Bs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return lu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lu),this}intersectObject(e,t=!0,i=[]){return dc(e,this,i,t),i.sort(cu),i}intersectObjects(e,t=!0,i=[]){for(let n=0,s=e.length;n<s;n++)dc(e[n],this,i,t);return i.sort(cu),i}};function cu(r,e){return r.distance-e.distance}function dc(r,e,t,i){let n=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){let s=r.children;for(let a=0,o=s.length;a<o;a++)dc(s[a],e,t,!0)}}var Xc=class Xc{constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=n,this}};Xc.prototype.isMatrix2=!0;var fc=Xc;function kc(r,e,t,i){let n=Zf(i);switch(t){case wc:return r*e;case Ac:return r*e/n.components*n.byteLength;case Ao:return r*e/n.components*n.byteLength;case Wn:return r*e*2/n.components*n.byteLength;case Ro:return r*e*2/n.components*n.byteLength;case Tc:return r*e*3/n.components*n.byteLength;case Ci:return r*e*4/n.components*n.byteLength;case Co:return r*e*4/n.components*n.byteLength;case Wr:case Xr:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case qr:case Yr:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Io:case Lo:return Math.max(r,16)*Math.max(e,8)/4;case Po:case Do:return Math.max(r,8)*Math.max(e,8)/2;case No:case Uo:case Fo:case zo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Oo:case Zr:case Bo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ko:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ho:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Go:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Vo:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Wo:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Xo:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case qo:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Yo:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Zo:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case $o:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Ko:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Jo:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case jo:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Qo:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case el:case tl:case il:return Math.ceil(r/4)*Math.ceil(e/4)*16;case nl:case sl:return Math.ceil(r/4)*Math.ceil(e/4)*8;case $r:case rl:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zf(r){switch(r){case ui:case Mc:return{byteLength:1,components:1};case $s:case Sc:case $t:return{byteLength:2,components:1};case wo:case To:return{byteLength:2,components:4};case qi:case Eo:case Yi:return{byteLength:4,components:1};case bc:case Ec:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function dd(){let r=null,e=!1,t=null,i=null;function n(s,a){i=r.requestAnimationFrame(n),t(s,a)}return{start:function(){e!==!0&&t!==null&&r!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function ep(r){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=r.HALF_FLOAT:p=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=r.SHORT;else if(c instanceof Uint32Array)p=r.UNSIGNED_INT;else if(c instanceof Int32Array)p=r.INT;else if(c instanceof Int8Array)p=r.BYTE;else if(c instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(r.bindBuffer(c,o),u.length===0)r.bufferSubData(c,0,h);else{u.sort((p,f)=>p.start-f.start);let d=0;for(let p=1;p<u.length;p++){let f=u[d],g=u[p];g.start<=f.start+f.count+1?f.count=Math.max(f.count,g.start+g.count-f.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,f=u.length;p<f;p++){let g=u[p];r.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:s,update:a}}var tp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ip=`#ifdef USE_ALPHAHASH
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
#endif`,np=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ap=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,op=`#ifdef USE_AOMAP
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
#endif`,lp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cp=`#ifdef USE_BATCHING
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
#endif`,hp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,up=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pp=`#ifdef USE_IRIDESCENCE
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
#endif`,mp=`#ifdef USE_BUMPMAP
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
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ep=`#define PI 3.141592653589793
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
} // validated`,wp=`vec3 transformedNormal = objectNormal;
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
#endif`,Tp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ap=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ip=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Np=`#ifdef USE_ENVMAP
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
#endif`,Up=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Op=`#ifdef USE_ENVMAP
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
#endif`,Fp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hp=`#ifdef USE_GRADIENTMAP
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
}`,Gp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,qp=`#ifdef USE_ENVMAP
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
#endif`,Yp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$p=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jp=`PhysicalMaterial material;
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
#endif`,jp=`uniform sampler2D dfgLUT;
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
}`,Qp=`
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
#endif`,em=`#if defined( RE_IndirectDiffuse )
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
#endif`,tm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,im=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,nm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,om=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hm=`#if defined( USE_POINTS_UV )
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
#endif`,um=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pm=`#if defined( USE_MORPHCOLORS )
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
#endif`,mm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gm=`#ifdef USE_MORPHTARGETS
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
#endif`,xm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ym=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bm=`#ifdef USE_NORMALMAP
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
#endif`,Em=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Am=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Im=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Um=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bm=`float getShadowMask() {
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
}`,km=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hm=`#ifdef USE_SKINNING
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
#endif`,Gm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vm=`#ifdef USE_SKINNING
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
#endif`,Wm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ym=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zm=`#ifdef USE_TRANSMISSION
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
#endif`,$m=`#ifdef USE_TRANSMISSION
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
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,e0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t0=`uniform sampler2D t2D;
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
}`,i0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n0=`uniform float backgroundBlurriness;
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
}`,s0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a0=`#include <common>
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
}`,o0=`#if DEPTH_PACKING == 3200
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
}`,l0=`#define DISTANCE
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
}`,c0=`#define DISTANCE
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
}`,h0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d0=`uniform float scale;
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
}`,f0=`uniform vec3 diffuse;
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
}`,p0=`#include <common>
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
}`,m0=`uniform vec3 diffuse;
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
}`,g0=`#define LAMBERT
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
}`,x0=`#define LAMBERT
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
}`,y0=`#define MATCAP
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
}`,v0=`#define MATCAP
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
}`,_0=`#define NORMAL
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
}`,M0=`#define NORMAL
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
}`,S0=`#define PHONG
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
}`,b0=`#define PHONG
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
}`,E0=`#define STANDARD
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
}`,w0=`#define STANDARD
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
}`,T0=`#define TOON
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
}`,A0=`#define TOON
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
}`,R0=`uniform float size;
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
}`,C0=`uniform vec3 diffuse;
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
}`,P0=`#include <common>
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
}`,I0=`uniform vec3 color;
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
}`,D0=`uniform float rotation;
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
}`,L0=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:tp,alphahash_pars_fragment:ip,alphamap_fragment:np,alphamap_pars_fragment:sp,alphatest_fragment:rp,alphatest_pars_fragment:ap,aomap_fragment:op,aomap_pars_fragment:lp,batching_pars_vertex:cp,batching_vertex:hp,begin_vertex:up,beginnormal_vertex:dp,bsdfs:fp,iridescence_fragment:pp,bumpmap_pars_fragment:mp,clipping_planes_fragment:gp,clipping_planes_pars_fragment:xp,clipping_planes_pars_vertex:yp,clipping_planes_vertex:vp,color_fragment:_p,color_pars_fragment:Mp,color_pars_vertex:Sp,color_vertex:bp,common:Ep,defaultnormal_vertex:wp,displacementmap_pars_vertex:Tp,displacementmap_vertex:Ap,emissivemap_fragment:Rp,emissivemap_pars_fragment:Cp,colorspace_fragment:Pp,colorspace_pars_fragment:Ip,envmap_fragment:Dp,envmap_common_pars_fragment:Lp,envmap_pars_fragment:Np,envmap_pars_vertex:Up,envmap_physical_pars_fragment:qp,envmap_vertex:Op,fog_vertex:Fp,fog_pars_vertex:zp,fog_fragment:Bp,fog_pars_fragment:kp,gradientmap_pars_fragment:Hp,lightmap_pars_fragment:Gp,lights_lambert_fragment:Vp,lights_lambert_pars_fragment:Wp,lights_pars_begin:Xp,lights_toon_fragment:Yp,lights_toon_pars_fragment:Zp,lights_phong_fragment:$p,lights_phong_pars_fragment:Kp,lights_physical_fragment:Jp,lights_physical_pars_fragment:jp,lights_fragment_begin:Qp,lights_fragment_maps:em,lights_fragment_end:tm,lightprobes_pars_fragment:im,logdepthbuf_fragment:nm,logdepthbuf_pars_fragment:sm,logdepthbuf_pars_vertex:rm,logdepthbuf_vertex:am,map_fragment:om,map_pars_fragment:lm,map_particle_fragment:cm,map_particle_pars_fragment:hm,metalnessmap_fragment:um,metalnessmap_pars_fragment:dm,morphinstance_vertex:fm,morphcolor_vertex:pm,morphnormal_vertex:mm,morphtarget_pars_vertex:gm,morphtarget_vertex:xm,normal_fragment_begin:ym,normal_fragment_maps:vm,normal_pars_fragment:_m,normal_pars_vertex:Mm,normal_vertex:Sm,normalmap_pars_fragment:bm,clearcoat_normal_fragment_begin:Em,clearcoat_normal_fragment_maps:wm,clearcoat_pars_fragment:Tm,iridescence_pars_fragment:Am,opaque_fragment:Rm,packing:Cm,premultiplied_alpha_fragment:Pm,project_vertex:Im,dithering_fragment:Dm,dithering_pars_fragment:Lm,roughnessmap_fragment:Nm,roughnessmap_pars_fragment:Um,shadowmap_pars_fragment:Om,shadowmap_pars_vertex:Fm,shadowmap_vertex:zm,shadowmask_pars_fragment:Bm,skinbase_vertex:km,skinning_pars_vertex:Hm,skinning_vertex:Gm,skinnormal_vertex:Vm,specularmap_fragment:Wm,specularmap_pars_fragment:Xm,tonemapping_fragment:qm,tonemapping_pars_fragment:Ym,transmission_fragment:Zm,transmission_pars_fragment:$m,uv_pars_fragment:Km,uv_pars_vertex:Jm,uv_vertex:jm,worldpos_vertex:Qm,background_vert:e0,background_frag:t0,backgroundCube_vert:i0,backgroundCube_frag:n0,cube_vert:s0,cube_frag:r0,depth_vert:a0,depth_frag:o0,distance_vert:l0,distance_frag:c0,equirect_vert:h0,equirect_frag:u0,linedashed_vert:d0,linedashed_frag:f0,meshbasic_vert:p0,meshbasic_frag:m0,meshlambert_vert:g0,meshlambert_frag:x0,meshmatcap_vert:y0,meshmatcap_frag:v0,meshnormal_vert:_0,meshnormal_frag:M0,meshphong_vert:S0,meshphong_frag:b0,meshphysical_vert:E0,meshphysical_frag:w0,meshtoon_vert:T0,meshtoon_frag:A0,points_vert:R0,points_frag:C0,shadow_vert:P0,shadow_frag:I0,sprite_vert:D0,sprite_frag:L0},Te={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},on={basic:{uniforms:di([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:di([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:di([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:di([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:di([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Fe(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:di([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:di([Te.points,Te.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:di([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:di([Te.common,Te.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:di([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:di([Te.sprite,Te.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:di([Te.common,Te.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:di([Te.lights,Te.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};on.physical={uniforms:di([on.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var ol={r:0,b:0,g:0},N0=new ct,fd=new Ze;fd.set(-1,0,0,0,1,0,0,0,1);function U0(r,e,t,i,n,s){let a=new Fe(0),o=n===!0?0:1,l,c,h=null,u=0,d=null;function p(v){let E=v.isScene===!0?v.background:null;if(E&&E.isTexture){let _=v.backgroundBlurriness>0;E=e.get(E,_)}return E}function f(v){let E=!1,_=p(v);_===null?m(a,o):_&&_.isColor&&(m(_,1),E=!0);let w=r.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(v,E){let _=p(E);_&&_.isCubeTexture?(c===void 0&&(c=new le(new yt(1,1,1),new mt({name:"BackgroundCubeMaterial",uniforms:ms(on.backgroundCube.uniforms),vertexShader:on.backgroundCube.vertexShader,fragmentShader:on.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,A,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(N0.makeRotationFromEuler(E.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(fd),c.material.toneMapped=st.getTransfer(_.colorSpace)!==xt,(h!==_||u!==_.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new le(new At(2,2),new mt({name:"BackgroundMaterial",uniforms:ms(on.background.uniforms),vertexShader:on.background.vertexShader,fragmentShader:on.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=st.getTransfer(_.colorSpace)!==xt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=r.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,E){v.getRGB(ol,Fc(r)),t.buffers.color.setClear(ol.r,ol.g,ol.b,E,s)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,E=1){a.set(v),o=E,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:f,addToRenderList:g,dispose:x}}function O0(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=d(null),s=n,a=!1;function o(L,D,F,C,H){let G=!1,V=u(L,C,F,D);s!==V&&(s=V,c(s.object)),G=p(L,C,F,H),G&&f(L,C,F,H),H!==null&&e.update(H,r.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,_(L,D,F,C),H!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return r.createVertexArray()}function c(L){return r.bindVertexArray(L)}function h(L){return r.deleteVertexArray(L)}function u(L,D,F,C){let H=C.wireframe===!0,G=i[D.id];G===void 0&&(G={},i[D.id]=G);let V=L.isInstancedMesh===!0?L.id:0,se=G[V];se===void 0&&(se={},G[V]=se);let I=se[F.id];I===void 0&&(I={},se[F.id]=I);let U=I[H];return U===void 0&&(U=d(l()),I[H]=U),U}function d(L){let D=[],F=[],C=[];for(let H=0;H<t;H++)D[H]=0,F[H]=0,C[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:C,object:L,attributes:{},index:null}}function p(L,D,F,C){let H=s.attributes,G=D.attributes,V=0,se=F.getAttributes();for(let I in se)if(se[I].location>=0){let k=H[I],Q=G[I];if(Q===void 0&&(I==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),I==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor)),k===void 0||k.attribute!==Q||Q&&k.data!==Q.data)return!0;V++}return s.attributesNum!==V||s.index!==C}function f(L,D,F,C){let H={},G=D.attributes,V=0,se=F.getAttributes();for(let I in se)if(se[I].location>=0){let k=G[I];k===void 0&&(I==="instanceMatrix"&&L.instanceMatrix&&(k=L.instanceMatrix),I==="instanceColor"&&L.instanceColor&&(k=L.instanceColor));let Q={};Q.attribute=k,k&&k.data&&(Q.data=k.data),H[I]=Q,V++}s.attributes=H,s.attributesNum=V,s.index=C}function g(){let L=s.newAttributes;for(let D=0,F=L.length;D<F;D++)L[D]=0}function m(L){x(L,0)}function x(L,D){let F=s.newAttributes,C=s.enabledAttributes,H=s.attributeDivisors;F[L]=1,C[L]===0&&(r.enableVertexAttribArray(L),C[L]=1),H[L]!==D&&(r.vertexAttribDivisor(L,D),H[L]=D)}function v(){let L=s.newAttributes,D=s.enabledAttributes;for(let F=0,C=D.length;F<C;F++)D[F]!==L[F]&&(r.disableVertexAttribArray(F),D[F]=0)}function E(L,D,F,C,H,G,V){V===!0?r.vertexAttribIPointer(L,D,F,H,G):r.vertexAttribPointer(L,D,F,C,H,G)}function _(L,D,F,C){g();let H=C.attributes,G=F.getAttributes(),V=D.defaultAttributeValues;for(let se in G){let I=G[se];if(I.location>=0){let U=H[se];if(U===void 0&&(se==="instanceMatrix"&&L.instanceMatrix&&(U=L.instanceMatrix),se==="instanceColor"&&L.instanceColor&&(U=L.instanceColor)),U!==void 0){let k=U.normalized,Q=U.itemSize,re=e.get(U);if(re===void 0)continue;let W=re.buffer,ae=re.type,me=re.bytesPerElement,Ce=ae===r.INT||ae===r.UNSIGNED_INT||U.gpuType===Eo;if(U.isInterleavedBufferAttribute){let ce=U.data,Se=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,et=U.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let Ne=0;Ne<I.locationSize;Ne++)x(I.location+Ne,ce.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Ne=0;Ne<I.locationSize;Ne++)m(I.location+Ne);r.bindBuffer(r.ARRAY_BUFFER,W);for(let Ne=0;Ne<I.locationSize;Ne++)E(I.location+Ne,Q/I.locationSize,ae,k,Se*me,(et+Q/I.locationSize*Ne)*me,Ce)}else{if(U.isInstancedBufferAttribute){for(let ce=0;ce<I.locationSize;ce++)x(I.location+ce,U.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let ce=0;ce<I.locationSize;ce++)m(I.location+ce);r.bindBuffer(r.ARRAY_BUFFER,W);for(let ce=0;ce<I.locationSize;ce++)E(I.location+ce,Q/I.locationSize,ae,k,Q*me,Q/I.locationSize*ce*me,Ce)}}else if(V!==void 0){let k=V[se];if(k!==void 0)switch(k.length){case 2:r.vertexAttrib2fv(I.location,k);break;case 3:r.vertexAttrib3fv(I.location,k);break;case 4:r.vertexAttrib4fv(I.location,k);break;default:r.vertexAttrib1fv(I.location,k)}}}}v()}function w(){P();for(let L in i){let D=i[L];for(let F in D){let C=D[F];for(let H in C){let G=C[H];for(let V in G)h(G[V].object),delete G[V];delete C[H]}}delete i[L]}}function A(L){if(i[L.id]===void 0)return;let D=i[L.id];for(let F in D){let C=D[F];for(let H in C){let G=C[H];for(let V in G)h(G[V].object),delete G[V];delete C[H]}}delete i[L.id]}function y(L){for(let D in i){let F=i[D];for(let C in F){let H=F[C];if(H[L.id]===void 0)continue;let G=H[L.id];for(let V in G)h(G[V].object),delete G[V];delete H[L.id]}}}function M(L){for(let D in i){let F=i[D],C=L.isInstancedMesh===!0?L.id:0,H=F[C];if(H!==void 0){for(let G in H){let V=H[G];for(let se in V)h(V[se].object),delete V[se];delete H[G]}delete F[C],Object.keys(F).length===0&&delete i[D]}}}function P(){T(),a=!0,s!==n&&(s=n,c(s.object))}function T(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:P,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfObject:M,releaseStatesOfProgram:y,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function F0(r,e,t){let i;function n(l){i=l}function s(l,c){r.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(r.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];t.update(d,i,1)}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function z0(r,e,t,i){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(y){return!(y!==Ci&&i.convert(y)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let M=y===$t&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==ui&&y!==Yi&&!M&&i.convert(y)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ve("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),f=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),x=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),E=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=r.getParameter(r.MAX_SAMPLES),A=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:f,maxTextureSize:g,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:_,maxSamples:w,samples:A}}function B0(r){let e=this,t=null,i=0,n=!1,s=!1,a=new Hi,o=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||n;return n=d,i=u.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let f=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,x=r.get(u);if(!n||f===null||f.length===0||s&&!m)s?h(null):c();else{let v=s?0:i,E=v*4,_=x.clippingState||null;l.value=_,_=h(f,d,E,p);for(let w=0;w!==E;++w)_[w]=t[w];x.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,p,f){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,f!==!0||m===null){let x=p+g*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<x)&&(m=new Float32Array(x));for(let E=0,_=p;E!==g;++E,_+=4)a.copy(u[E]).applyMatrix4(v,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}var Qr=class extends Ht{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Tr(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new yt(5,5,5),s=new mt({name:"CubemapFromEquirect",uniforms:ms(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qt,blending:si});s.uniforms.tEquirect.value=t;let a=new le(n,s),o=t.minFilter;return t.minFilter===Sn&&(t.minFilter=mi),new qs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(s)}},Xu=256,k0=3,H0=20,pd=256,md=16,G0=3,V0=new N,W0=new Fe,Js=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new qs(1,10,null),this._boxMesh=new le(new yt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,n=100,s={}){let{size:a=256,position:o=V0}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,f=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(W0));let m=new qs(i,n,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=f,e.background=g,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Xu,Nc(e))}_fromTexture(e,t){e.mapping===ps||e.mapping===Zs?this._setSize(e.image.length===0?Xu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=qu(e,!1,!1),i=Math.log2(e)-k0;for(let n=0;n<=i;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=qu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ps||e.mapping===Zs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=X0(),this._integrationMaterial=q0());let t=this._cubeSize,i=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/md);for(let a=0;a<=i;a++){let o=r.lodToRoughness(a,i);if(a>i-G0)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(pd*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Y0());let i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._renderCube(e,0,i),n.envMap.value=e.texture,this._renderCube(s,0,i)}};function qu(r,e,t){return new Qr(r,{minFilter:Sn,generateMipmaps:e,type:$t,colorSpace:gr,depthBuffer:t})}function ea(r,e,t){return new mt({name:r,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:qt,blending:si,depthTest:!1,depthWrite:!1})}function X0(){return ea("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pd}u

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
	`)}function q0(){return ea("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:md}},`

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
	`)}function Y0(){return ea("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${H0}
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
	`)}function Yu(){return ea("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zu(){return ea("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Z0(r){let e=new WeakMap,t=new WeakMap,i=null;function n(d,p=!1){return d==null?null:p?a(d):s(d)}function s(d){if(d&&d.isTexture){let p=d.mapping;if(p===Mo||p===So)if(e.has(d)){let f=e.get(d).texture;return o(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let g=new Qr(f.height);return g.fromEquirectangularTexture(r,d),e.set(d,g),d.addEventListener("dispose",c),o(g.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,f=p===Mo||p===So,g=p===ps||p===Zs;if(f||g){let m=t.get(d),x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new Js(r)),m=f?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return f&&v&&v.height>0||g&&v&&l(v)?(i===null&&(i=new Js(r)),m=f?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,p){return p===Mo?d.mapping=ps:p===So&&(d.mapping=Zs),d}function l(d){let p=0,f=6;for(let g=0;g<f;g++)d[g]!==void 0&&p++;return p===f}function c(d){let p=d.target;p.removeEventListener("dispose",c);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function $0(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n=r.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&ns("WebGLRenderer: "+i+" extension not supported."),n}}}function K0(r,e,t,i){let n={},s=new WeakMap,a=new FinalizationRegistry(f=>delete n[f]);function o(f){l(f.target)}function l(f){f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete n[f.id],a.unregister(f);let g=s.get(f);g&&(e.remove(g),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function c(f,g){return n[g.id]!==void 0||(g.addEventListener("dispose",o),n[g.id]=new WeakRef(g),a.register(g,g.id,g),t.memory.geometries++),g}function h(f){let g=f.attributes;for(let m in g)e.update(g[m],r.ARRAY_BUFFER)}function u(f){let g=f.index,m=f.attributes.position,x=0;if(m===void 0)return;let v=g!==null?g.array.length:m.array.length/3-1,E=m.count>=65535?br:Sr,_=new E(Math.ceil(v/3)*6,1),w=_.array;if(g!==null){let y=g.array;x=g.version;for(let M=0,P=0;M<v;M+=3){let T=y[M+0],L=y[M+1],D=y[M+2];w[P++]=T,w[P++]=L,w[P++]=L,w[P++]=D,w[P++]=D,w[P++]=T}}else{x=m.version;for(let y=0,M=0;y<v;y+=3){let P=y+0,T=y+1,L=y+2;w[M++]=P,w[M++]=T,w[M++]=T,w[M++]=L,w[M++]=L,w[M++]=P}}_.version=x;let A=s.get(f);A&&e.remove(A),s.set(f,_)}function d(f){let g=s.get(f);if(g){let m=f.index;m!==null&&g.version<m.version&&u(f)}else u(f);return s.get(f)}function p(){for(let f in n){let g=n[f].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function J0(r,e,t){let i;function n(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,d){r.drawElements(i,d,s,u*a),t.update(d,i,1)}function c(u,d,p){p!==0&&(r.drawElementsInstanced(i,d,s,u*a,p),t.update(d,i,p))}function h(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];t.update(g,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function j0(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:qe("WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function Q0(r,e,t){let i=new WeakMap,n=new Ft;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let P=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],E=0;p===!0&&(E=1),f===!0&&(E=2),g===!0&&(E=3);let _=o.attributes.position.count*E,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let A=new Float32Array(_*w*4*u),y=new _r(A,_,w,u);y.type=Yi,y.needsUpdate=!0;let M=E*4;for(let T=0;T<u;T++){let L=m[T],D=x[T],F=v[T],C=_*w*4*T;for(let H=0;H<L.count;H++){let G=H*M;p===!0&&(n.fromBufferAttribute(L,H),A[C+G+0]=n.x,A[C+G+1]=n.y,A[C+G+2]=n.z,A[C+G+3]=0),f===!0&&(n.fromBufferAttribute(D,H),A[C+G+4]=n.x,A[C+G+5]=n.y,A[C+G+6]=n.z,A[C+G+7]=0),g===!0&&(n.fromBufferAttribute(F,H),A[C+G+8]=n.x,A[C+G+9]=n.y,A[C+G+10]=n.z,A[C+G+11]=F.itemSize===4?n.w:1)}}d={count:u,texture:y,size:new Re(_,w)},i.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];let f=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(r,"morphTargetBaseInfluence",f),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function eg(r,e,t,i,n){let s=new WeakMap;function a(c){let h=n.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return d}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var tg={[Fr]:"LINEAR_TONE_MAPPING",[zr]:"REINHARD_TONE_MAPPING",[Br]:"CINEON_TONE_MAPPING",[fs]:"ACES_FILMIC_TONE_MAPPING",[Hr]:"AGX_TONE_MAPPING",[Gr]:"NEUTRAL_TONE_MAPPING",[kr]:"CUSTOM_TONE_MAPPING"};function ig(r,e,t,i,n,s){let a=new Ht(e,t,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new It;h.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ht([0,2,0,0,2,0],2));let u=new Ws({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new le(h,u),p=new us(-1,1,1,-1,0,1),f=null,g=null,m=!1,x,v=null,E=[],_=!1;this.setSize=function(w,A){a.setSize(w,A),o!==null&&o.setSize(w,A),l!==null&&l.setSize(w,A);for(let y=0;y<E.length;y++){let M=E[y];M.setSize&&M.setSize(w,A)}},this.setEffects=function(w){E=w,_=E.length>0&&E[0].isRenderPass===!0;let A=a.width,y=a.height;E.length>0&&o===null&&(o=new Ht(A,y,{type:$t,depthBuffer:!1,stencilBuffer:!1}),l=new Ht(A,y,{type:$t,depthBuffer:!1,stencilBuffer:!1}));let M=n===!0&&E.some(P=>P.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new Vi(A,y),s===!0&&(c.format=Zi,c.type=bn)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let P=0;P<E.length;P++){let T=E[P];T.setSize&&T.setSize(A,y),M&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(w,A){if(m||w.toneMapping===rn&&E.length===0)return!1;if(v=A,A!==null){let y=A.width,M=A.height;(a.width!==y||a.height!==M)&&this.setSize(y,M)}return _===!1&&w.setRenderTarget(a),x=w.toneMapping,w.toneMapping=rn,!0},this.hasRenderPass=function(){return _},this.end=function(w,A){w.toneMapping=x,m=!0;let y=a,M=o;for(let P=0;P<E.length;P++){let T=E[P];T.enabled!==!1&&(T.render(w,M,y,A),T.needsSwap!==!1&&(y=M,M=M===o?l:o))}if(f!==w.outputColorSpace||g!==w.toneMapping){f=w.outputColorSpace,g=w.toneMapping,u.defines={},st.getTransfer(f)===xt&&(u.defines.SRGB_TRANSFER="");let P=tg[g];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,w.setRenderTarget(v),w.render(d,p),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var gd=new gi,xd=new Vi(1,1),yd=new Ar(1),vd=new _r,_d=new Qa,Md=new Tr,$u=[],Ku=[],Ju=new Float32Array(16),ju=new Float32Array(9),Qu=new Float32Array(4);function js(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,s=$u[n];if(s===void 0&&(s=new Float32Array(n),$u[n]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function Jt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function jt(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function hl(r,e){let t=Ku[e];t===void 0&&(t=new Int32Array(e),Ku[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function ng(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function sg(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;r.uniform2fv(this.addr,e),jt(t,e)}}function rg(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;r.uniform3fv(this.addr,e),jt(t,e)}}function ag(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;r.uniform4fv(this.addr,e),jt(t,e)}}function og(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Jt(t,i))return;Qu.set(i),r.uniformMatrix2fv(this.addr,!1,Qu),jt(t,i)}}function lg(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Jt(t,i))return;ju.set(i),r.uniformMatrix3fv(this.addr,!1,ju),jt(t,i)}}function cg(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Jt(t,i))return;Ju.set(i),r.uniformMatrix4fv(this.addr,!1,Ju),jt(t,i)}}function hg(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function ug(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;r.uniform2iv(this.addr,e),jt(t,e)}}function dg(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;r.uniform3iv(this.addr,e),jt(t,e)}}function fg(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;r.uniform4iv(this.addr,e),jt(t,e)}}function pg(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function mg(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;r.uniform2uiv(this.addr,e),jt(t,e)}}function gg(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;r.uniform3uiv(this.addr,e),jt(t,e)}}function xg(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;r.uniform4uiv(this.addr,e),jt(t,e)}}function ul(r){return r.version===0&&(r.compareFunction=Pc,r.needsUpdate=!0),r}function yg(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?s=ul(xd):s=gd,t.setTexture2D(e||s,n)}function vg(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||_d,n)}function _g(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=ul(yd):s=Md,t.setTextureCube(e||s,n)}function Mg(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||vd,n)}function Sg(r){switch(r){case 5126:return ng;case 35664:return sg;case 35665:return rg;case 35666:return ag;case 35674:return og;case 35675:return lg;case 35676:return cg;case 5124:case 35670:return hg;case 35667:case 35671:return ug;case 35668:case 35672:return dg;case 35669:case 35673:return fg;case 5125:return pg;case 36294:return mg;case 36295:return gg;case 36296:return xg;case 35678:case 36198:case 36298:case 36306:case 35682:return yg;case 35679:case 36299:case 36307:return vg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return Mg}}function bg(r,e){r.uniform1fv(this.addr,e)}function Eg(r,e){let t=js(e,this.size,2);r.uniform2fv(this.addr,t)}function wg(r,e){let t=js(e,this.size,3);r.uniform3fv(this.addr,t)}function Tg(r,e){let t=js(e,this.size,4);r.uniform4fv(this.addr,t)}function Ag(r,e){let t=js(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Rg(r,e){let t=js(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Cg(r,e){let t=js(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Pg(r,e){r.uniform1iv(this.addr,e)}function Ig(r,e){r.uniform2iv(this.addr,e)}function Dg(r,e){r.uniform3iv(this.addr,e)}function Lg(r,e){r.uniform4iv(this.addr,e)}function Ng(r,e){r.uniform1uiv(this.addr,e)}function Ug(r,e){r.uniform2uiv(this.addr,e)}function Og(r,e){r.uniform3uiv(this.addr,e)}function Fg(r,e){r.uniform4uiv(this.addr,e)}function zg(r,e,t){let i=this.cache,n=e.length,s=hl(t,n);Jt(i,s)||(r.uniform1iv(this.addr,s),jt(i,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=ul(xd):a=gd;for(let o=0;o!==n;++o)t.setTexture2D(e[o]||a,s[o])}function Bg(r,e,t){let i=this.cache,n=e.length,s=hl(t,n);Jt(i,s)||(r.uniform1iv(this.addr,s),jt(i,s));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||_d,s[a])}function kg(r,e,t){let i=this.cache,n=e.length,s=hl(t,n);Jt(i,s)||(r.uniform1iv(this.addr,s),jt(i,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=ul(yd):a=Md;for(let o=0;o!==n;++o)t.setTextureCube(e[o]||a,s[o])}function Hg(r,e,t){let i=this.cache,n=e.length,s=hl(t,n);Jt(i,s)||(r.uniform1iv(this.addr,s),jt(i,s));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||vd,s[a])}function Gg(r){switch(r){case 5126:return bg;case 35664:return Eg;case 35665:return wg;case 35666:return Tg;case 35674:return Ag;case 35675:return Rg;case 35676:return Cg;case 5124:case 35670:return Pg;case 35667:case 35671:return Ig;case 35668:case 35672:return Dg;case 35669:case 35673:return Lg;case 5125:return Ng;case 36294:return Ug;case 36295:return Og;case 36296:return Fg;case 35678:case 36198:case 36298:case 36306:case 35682:return zg;case 35679:case 36299:case 36307:return Bg;case 35680:case 36300:case 36308:case 36293:return kg;case 36289:case 36303:case 36311:case 36292:return Hg}}var Zc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Sg(t.type)}},$c=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Gg(t.type)}},Kc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(e,t[o.id],i)}}},qc=/(\w+)(\])?(\[|\.)?/g;function ed(r,e){r.seq.push(e),r.map[e.id]=e}function Vg(r,e,t){let i=r.name,n=i.length;for(qc.lastIndex=0;;){let s=qc.exec(i),a=qc.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){ed(t,c===void 0?new Zc(o,r,e):new $c(o,r,e));break}else{let u=t.map[o];u===void 0&&(u=new Kc(o),ed(t,u)),t=u}}}var Ks=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Vg(o,l,this)}let n=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(a):s.push(a);n.length>0&&(this.seq=n.concat(s))}setValue(e,t,i,n){let s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,s=e.length;n!==s;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function td(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var Wg=37297,Xg=0;function qg(r,e){let t=r.split(`
`),i=[],n=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=n;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var id=new Ze;function Yg(r){st._getMatrix(id,st.workingColorSpace,r);let e=`mat3( ${id.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(r)){case xr:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function nd(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+qg(r.getShaderSource(e),o)}else return s}function Zg(r,e){let t=Yg(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $g={[Fr]:"Linear",[zr]:"Reinhard",[Br]:"Cineon",[fs]:"ACESFilmic",[Hr]:"AgX",[Gr]:"Neutral",[kr]:"Custom"};function Kg(r,e){let t=$g[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ll=new N;function Jg(){st.getLuminanceCoefficients(ll);let r=ll.x.toFixed(4),e=ll.y.toFixed(4),t=ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jg(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jr).join(`
`)}function Qg(r){let e=[];for(let t in r){let i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ex(r,e){let t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(e,n),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function jr(r){return r!==""}function sd(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function rd(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var tx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jc(r){return r.replace(tx,ix)}function ix(r,e){let t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Jc(t)}var nx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ad(r){return r.replace(nx,sx)}function sx(r,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function od(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var rx={[Nr]:"SHADOWMAP_TYPE_PCF",[Ys]:"SHADOWMAP_TYPE_VSM"};function ax(r){return rx[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ox={[Zs]:"ENVMAP_MODE_REFRACTION"};function lx(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":ox[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var cx={[vc]:"ENVMAP_BLENDING_MULTIPLY",[Tu]:"ENVMAP_BLENDING_MIX",[Au]:"ENVMAP_BLENDING_ADD"};function hx(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":cx[r.combine]||"ENVMAP_BLENDING_NONE"}function ux(r,e,t,i){let n=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=ax(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=lx(t),u=hx(t),d=jg(t),p=Qg(s),f=n.createProgram(),g,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(jr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(jr).join(`
`),m.length>0&&(m+=`
`)):(g=[od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jr).join(`
`),m=[od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==rn?"#define TONE_MAPPING":"",t.toneMapping!==rn?nt.tonemapping_pars_fragment:"",t.toneMapping!==rn?Kg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,Zg("linearToOutputTexel",t.outputColorSpace),Jg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jr).join(`
`)),a=Jc(a),a=sd(a,t),a=rd(a,t),o=Jc(o),o=sd(o,t),o=rd(o,t),a=ad(a),o=ad(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Dc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=x+g+a,E=x+m+o,_=td(n,n.VERTEX_SHADER,v),w=td(n,n.FRAGMENT_SHADER,E);n.attachShader(f,_),n.attachShader(f,w),t.index0AttributeName!==void 0?n.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(f,0,"position"),n.linkProgram(f);function A(T){if(r.debug.checkShaderErrors){let L=n.getProgramInfoLog(f)||"",D=n.getShaderInfoLog(_)||"",F=n.getShaderInfoLog(w)||"",C=L.trim(),H=D.trim(),G=F.trim(),V=!0,se=!0;if(n.getProgramParameter(f,n.LINK_STATUS)===!1)if(V=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,f,_,w);else{let I=nd(n,_,"vertex"),U=nd(n,w,"fragment");qe("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(f,n.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+C+`
`+I+`
`+U)}else C!==""?Ve("WebGLProgram: Program Info Log:",C):(H===""||G==="")&&(se=!1);se&&(T.diagnostics={runnable:V,programLog:C,vertexShader:{log:H,prefix:g},fragmentShader:{log:G,prefix:m}})}n.deleteShader(_),n.deleteShader(w),y=new Ks(n,f),M=ex(n,f)}let y;this.getUniforms=function(){return y===void 0&&A(this),y};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=n.getProgramParameter(f,Wg)),P},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Xg++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=_,this.fragmentShader=w,this}var dx=0,jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Qc(e),t.set(e,i)),i}},Qc=class{constructor(e){this.id=dx++,this.code=e,this.usedTimes=0}};function fx(r){return r===Wn||r===Zr||r===$r}function px(r,e,t,i,n,s){let a=new Bs,o=new jc,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return l.add(y),y===0?"uv":`uv${y}`}function f(y,M,P,T,L,D){let F=T.fog,C=L.geometry,H=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?T.environment:null,G=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,V=e.get(y.envMap||H,G),se=d[y.type],I=i.precision;y.precision!==null&&(I=i.getMaxPrecision(y.precision),I!==y.precision&&Ve("WebGLProgram.getParameters:",y.precision,"not supported, using",I,"instead."));let U=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,k=U!==void 0?U.length:0,Q=0;C.morphAttributes.position!==void 0&&(Q=1),C.morphAttributes.normal!==void 0&&(Q=2),C.morphAttributes.color!==void 0&&(Q=3);let re,W,ae,me;if(se){let we=on[se];re=we.vertexShader,W=we.fragmentShader}else{re=y.vertexShader,W=y.fragmentShader;let we=o.getVertexShaderStage(y),bt=o.getFragmentShaderStage(y);o.update(y,we,bt),ae=we.id,me=bt.id}let Ce=r.getRenderTarget(),ce=r.state.buffers.depth.getReversed(),Se=L.isInstancedMesh===!0,et=L.isBatchedMesh===!0,Ne=!!y.map,$=!!y.matcap,be=!!V,Ee=be&&V.isPMREMTexture===!0,Mt=!!y.aoMap,dt=!!y.lightMap,ee=!!y.bumpMap&&y.wireframe===!1,he=!!y.normalMap,Oe=!!y.displacementMap,He=!!y.emissiveMap,Xe=!!y.metalnessMap,Ot=!!y.roughnessMap,St=y.anisotropy>0,B=y.clearcoat>0,Kt=y.diffuseRoughness>0,wt=y.dispersion>0,Tt=y.retroreflectivity>0,xe=y.iridescence>0,Lt=y.sheen>0,ze=y.transmission>0,We=St&&!!y.anisotropyMap,R=B&&!!y.clearcoatMap,S=B&&!!y.clearcoatNormalMap,X=B&&!!y.clearcoatRoughnessMap,oe=Kt&&!!y.diffuseRoughnessMap,ie=xe&&!!y.iridescenceMap,de=xe&&!!y.iridescenceThicknessMap,ge=Lt&&!!y.sheenColorMap,K=Lt&&!!y.sheenRoughnessMap,j=!!y.specularMap,fe=!!y.specularColorMap,O=!!y.specularIntensityMap,te=ze&&!!y.transmissionMap,J=ze&&!!y.thicknessMap,ve=!!y.gradientMap,pe=!!y.alphaMap,ye=y.alphaTest>0,Be=!!y.alphaHash,it=!!y.extensions,ue=rn;y.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(ue=r.toneMapping);let Ge=Ee?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,tt={shaderID:se,shaderType:y.type,shaderName:y.name,vertexShader:re,fragmentShader:W,defines:y.defines,customVertexShaderID:ae,customFragmentShaderID:me,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:I,batching:et,batchingColor:et&&L._colorsTexture!==null,instancing:Se,instancingColor:Se&&L.instanceColor!==null,instancingMorph:Se&&L.morphTexture!==null,outputColorSpace:Ce===null?r.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ne,matcap:$,envMap:be,envMapMode:be&&V.mapping,envMapPMREM:Ee,envMapMaxLod:Ee?Ge.length-1:null,envMapSize:Ee?Ge[0].width:null,aoMap:Mt,lightMap:dt,bumpMap:ee,normalMap:he,displacementMap:Oe,emissiveMap:He,normalMapObjectSpace:he&&y.normalMapType===Pu,normalMapTangentSpace:he&&y.normalMapType===Kr,packedNormalMap:he&&y.normalMapType===Kr&&fx(y.normalMap.format),metalnessMap:Xe,roughnessMap:Ot,anisotropy:St,anisotropyMap:We,clearcoat:B,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:X,diffuseRoughness:Kt,diffuseRoughnessMap:oe,dispersion:wt,retroreflection:Tt,iridescence:xe,iridescenceMap:ie,iridescenceThicknessMap:de,sheen:Lt,sheenColorMap:ge,sheenRoughnessMap:K,specularMap:j,specularColorMap:fe,specularIntensityMap:O,transmission:ze,transmissionMap:te,thicknessMap:J,gradientMap:ve,opaque:y.transparent===!1&&y.blending===Vn&&y.alphaToCoverage===!1,alphaMap:pe,alphaTest:ye,alphaHash:Be,combine:y.combine,mapUv:Ne&&p(y.map.channel),aoMapUv:Mt&&p(y.aoMap.channel),lightMapUv:dt&&p(y.lightMap.channel),bumpMapUv:ee&&p(y.bumpMap.channel),normalMapUv:he&&p(y.normalMap.channel),displacementMapUv:Oe&&p(y.displacementMap.channel),emissiveMapUv:He&&p(y.emissiveMap.channel),metalnessMapUv:Xe&&p(y.metalnessMap.channel),roughnessMapUv:Ot&&p(y.roughnessMap.channel),anisotropyMapUv:We&&p(y.anisotropyMap.channel),clearcoatMapUv:R&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:de&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:K&&p(y.sheenRoughnessMap.channel),specularMapUv:j&&p(y.specularMap.channel),specularColorMapUv:fe&&p(y.specularColorMap.channel),specularIntensityMapUv:O&&p(y.specularIntensityMap.channel),transmissionMapUv:te&&p(y.transmissionMap.channel),thicknessMapUv:J&&p(y.thicknessMap.channel),alphaMapUv:pe&&p(y.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(he||St),vertexNormals:!!C.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!C.attributes.uv&&(Ne||pe),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||C.attributes.normal===void 0&&he===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ce,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:Q,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:D.filter(we=>we.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:ue,decodeVideoTexture:Ne&&y.map.isVideoTexture===!0&&st.getTransfer(y.map.colorSpace)===xt,decodeVideoTextureEmissive:He&&y.emissiveMap.isVideoTexture===!0&&st.getTransfer(y.emissiveMap.colorSpace)===xt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Gt,flipSided:y.side===qt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:it&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&y.extensions.multiDraw===!0||et)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return tt.vertexUv1s=l.has(1),tt.vertexUv2s=l.has(2),tt.vertexUv3s=l.has(3),l.clear(),tt}function g(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let P in y.defines)M.push(P),M.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(m(M,y),x(M,y),M.push(r.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function m(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapPMREM),y.push(M.envMapMaxLod),y.push(M.envMapSize),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.diffuseRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.numSunLights),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numSunLightShadows),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.numLightProbeGrids),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function x(y,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let M=d[y.type],P;if(M){let T=on[M];P=yi.clone(T.uniforms)}else P=y.uniforms;return P}function E(y,M){let P=h.get(M);return P!==void 0?++P.usedTimes:(P=new ux(r,M,y,n),c.push(P),h.set(M,P)),P}function _(y){if(--y.usedTimes===0){let M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function w(y){o.remove(y)}function A(){o.dispose()}return{getParameters:f,getProgramCacheKey:g,getUniforms:v,acquireProgram:E,releaseProgram:_,releaseShaderCache:w,programs:c,dispose:A}}function mx(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function n(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:s}}function gx(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function ld(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function cd(){let r=[],e=0,t=[],i=[],n=[];function s(){e=0,t.length=0,i.length=0,n.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,f,g,m,x){let v=r[e];return v===void 0?(v={id:d.id,object:d,geometry:p,material:f,materialVariant:a(d),groupOrder:g,renderOrder:d.renderOrder,z:m,group:x},r[e]=v):(v.id=d.id,v.object=d,v.geometry=p,v.material=f,v.materialVariant=a(d),v.groupOrder=g,v.renderOrder=d.renderOrder,v.z=m,v.group=x),e++,v}function l(d,p,f,g,m,x,v){v.reversedDepth===!0&&(m=-m);let E=o(d,p,f,g,m,x);f.transmission>0?i.push(E):f.transparent===!0?n.push(E):t.push(E)}function c(d,p,f,g,m,x){let v=o(d,p,f,g,m,x);f.transmission>0?i.unshift(v):f.transparent===!0?n.unshift(v):t.unshift(v)}function h(d,p){t.length>1&&t.sort(d||gx),i.length>1&&i.sort(p||ld),n.length>1&&n.sort(p||ld)}function u(){for(let d=e,p=r.length;d<p;d++){let f=r[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:n,init:s,push:l,unshift:c,finish:u,sort:h}}function xx(){let r=new WeakMap;function e(i,n){let s=r.get(i),a;return s===void 0?(a=new cd,r.set(i,[a])):n>=s.length?(a=new cd,s.push(a)):a=s[n],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function yx(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Fe};break;case"SpotLight":t={position:new N,direction:new N,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new N,halfWidth:new N,halfHeight:new N};break}return r[e.id]=t,t}}}function vx(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var _x=0;function Mx(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Sx(r){let e=new yx,t=vx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);let n=new N,s=new ct,a=new ct;function o(c){let h=0,u=0,d=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let p=0,f=0,g=0,m=0,x=0,v=0,E=0,_=0,w=0,A=0,y=0,M=0,P=0,T=0;c.sort(Mx);for(let D=0,F=c.length;D<F;D++){let C=c[D],H=C.color,G=C.intensity,V=C.distance,se=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Wn?se=C.shadow.map.texture:se=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=H.r*G,u+=H.g*G,d+=H.b*G;else if(C.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(C.sh.coefficients[I],G);T++}else if(C.isSunLight){let I=e.get(C);if(I.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let U=C.shadow,k=t.get(C);k.shadowIntensity=U.intensity,k.shadowBias=U.bias,k.shadowNormalBias=U.normalBias,k.shadowRadius=U.radius,k.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),i.sunShadow[f]=k,i.sunShadowMap[f]=se;let Q=U.getViewportCount();for(let re=0;re<Q;re++)i.sunShadowMatrix[g+re]=U.getMatrix(re),i.sunShadowCascade[g+re]=U._cascadeData[re];g+=Q,f++}i.sun[p]=I,p++}else if(C.isDirectionalLight){let I=e.get(C);if(I.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let U=C.shadow,k=t.get(C);k.shadowIntensity=U.intensity,k.shadowBias=U.bias,k.shadowNormalBias=U.normalBias,k.shadowRadius=U.radius,k.shadowMapSize=U.mapSize,i.directionalShadow[m]=k,i.directionalShadowMap[m]=se,i.directionalShadowMatrix[m]=C.shadow.matrix,w++}i.directional[m]=I,m++}else if(C.isSpotLight){let I=e.get(C);I.position.setFromMatrixPosition(C.matrixWorld),I.color.copy(H).multiplyScalar(G),I.distance=V,I.coneCos=Math.cos(C.angle),I.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),I.decay=C.decay,i.spot[v]=I;let U=C.shadow;if(C.map&&(i.spotLightMap[M]=C.map,M++,U.updateMatrices(C),C.castShadow&&P++),i.spotLightMatrix[v]=U.matrix,C.castShadow){let k=t.get(C);k.shadowIntensity=U.intensity,k.shadowBias=U.bias,k.shadowNormalBias=U.normalBias,k.shadowRadius=U.radius,k.shadowMapSize=U.mapSize,i.spotShadow[v]=k,i.spotShadowMap[v]=se,y++}v++}else if(C.isRectAreaLight){let I=e.get(C);I.color.copy(H).multiplyScalar(G),I.halfWidth.set(C.width*.5,0,0),I.halfHeight.set(0,C.height*.5,0),i.rectArea[E]=I,E++}else if(C.isPointLight){let I=e.get(C);if(I.color.copy(C.color).multiplyScalar(C.intensity),I.distance=C.distance,I.decay=C.decay,C.castShadow){let U=C.shadow,k=t.get(C);k.shadowIntensity=U.intensity,k.shadowBias=U.bias,k.shadowNormalBias=U.normalBias,k.shadowRadius=U.radius,k.shadowMapSize=U.mapSize,k.shadowCameraNear=U.camera.near,k.shadowCameraFar=U.camera.far,i.pointShadow[x]=k,i.pointShadowMap[x]=se,i.pointShadowMatrix[x]=C.shadow.matrix,A++}i.point[x]=I,x++}else if(C.isHemisphereLight){let I=e.get(C);I.skyColor.copy(C.color).multiplyScalar(G),I.groundColor.copy(C.groundColor).multiplyScalar(G),i.hemi[_]=I,_++}}E>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let L=i.hash;(L.sunLength!==p||L.directionalLength!==m||L.pointLength!==x||L.spotLength!==v||L.rectAreaLength!==E||L.hemiLength!==_||L.numSunShadows!==f||L.numDirectionalShadows!==w||L.numPointShadows!==A||L.numSpotShadows!==y||L.numSpotMaps!==M||L.numLightProbes!==T)&&(i.sun.length=p,i.directional.length=m,i.spot.length=v,i.rectArea.length=E,i.point.length=x,i.hemi.length=_,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+M-P,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=T,L.sunLength=p,L.directionalLength=m,L.pointLength=x,L.spotLength=v,L.rectAreaLength=E,L.hemiLength=_,L.numSunShadows=f,L.numDirectionalShadows=w,L.numPointShadows=A,L.numSpotShadows=y,L.numSpotMaps=M,L.numLightProbes=T,i.version=_x++)}function l(c,h){let u=0,d=0,p=0,f=0,g=0,m=0,x=h.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let _=c[v];if(_.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(x),u++}else if(_.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(x),d++}else if(_.isSpotLight){let w=i.spot[f];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(x),f++}else if(_.isRectAreaLight){let w=i.rectArea[g];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(x),a.identity(),s.copy(_.matrixWorld),s.premultiply(x),a.extractRotation(s),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let w=i.point[p];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(x),p++}else if(_.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(x),m++}}}return{setup:o,setupView:l,state:i}}function hd(r){let e=new Sx(r),t=[],i=[],n=[];function s(u){h.camera=u,t.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function bx(r){let e=new WeakMap;function t(n,s=0){let a=e.get(n),o;return a===void 0?(o=new hd(r),e.set(n,[o])):s>=a.length?(o=new hd(r),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Ex=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wx=`uniform sampler2D shadow_pass;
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
}`,Tx=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Ax=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],ud=new ct,Jr=new N,Yc=new N;function Rx(r,e,t){let i=new On,n=new Re,s=new Re,a=new Ft,o=new so,l=new ro,c={},h=t.maxTextureSize,u={[Gn]:qt,[qt]:Gn,[Gt]:Gt},d=new mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:Ex,fragmentShader:wx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new It;f.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new le(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nr;let x=this.type;this.render=function(A,y,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===vo&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Nr);let P=r.getRenderTarget(),T=r.getActiveCubeFace(),L=r.getActiveMipmapLevel(),D=r.state;D.setBlending(si),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let F=x!==this.type;F&&y.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(H=>H.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,H=A.length;C<H;C++){let G=A[C],V=G.shadow;if(V===void 0){Ve("WebGLShadowMap:",G,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;n.copy(V.mapSize);let se=V.getFrameExtents();n.multiply(se),s.copy(V.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/se.x),n.x=s.x*se.x,V.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/se.y),n.y=s.y*se.y,V.mapSize.y=s.y));let I=r.state.buffers.depth.getReversed();if(V.camera._reversedDepth=I,V.map===null||F===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Ys){if(G.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Ht(n.x,n.y,{format:Wn,type:$t,minFilter:mi,magFilter:mi,generateMipmaps:!1}),V.map.texture.name=G.name+".shadowMap",V.map.depthTexture=new Vi(n.x,n.y,Yi),V.map.depthTexture.name=G.name+".shadowMapDepth",V.map.depthTexture.format=_n,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Wt,V.map.depthTexture.magFilter=Wt}else G.isPointLight?(V.map=new Qr(n.x),V.map.depthTexture=new Ar(n.x,qi)):(V.map=new Ht(n.x,n.y),V.map.depthTexture=new Vi(n.x,n.y,qi)),V.map.depthTexture.name=G.name+".shadowMap",V.map.depthTexture.format=_n,this.type===Nr?(V.map.depthTexture.compareFunction=I?Cc:Rc,V.map.depthTexture.minFilter=mi,V.map.depthTexture.magFilter=mi):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Wt,V.map.depthTexture.magFilter=Wt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==n.x||V.map.height!==n.y)&&V.map.setSize(n.x,n.y);let U=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();G.isPointLight!==!0&&V.updateMatrices(G,M);let k=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:M.layers;for(let Q=0;Q<U;Q++){let re=V.getCamera(Q);if(G.isPointLight){let W=V.camera,ae=V.matrix,me=G.distance||W.far;me!==W.far&&(W.far=me,W.updateProjectionMatrix()),Jr.setFromMatrixPosition(G.matrixWorld),W.position.copy(Jr),Yc.copy(W.position),Yc.add(Tx[Q]),W.up.copy(Ax[Q]),W.lookAt(Yc),W.updateMatrixWorld(),ae.makeTranslation(-Jr.x,-Jr.y,-Jr.z),ud.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),V._frustum.setFromProjectionMatrix(ud,W.coordinateSystem,W.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)r.setRenderTarget(V.map,Q),r.clear();else{Q===0&&(r.setRenderTarget(V.map),r.clear());let W=V.getViewport(Q);a.set(s.x*W.x,s.y*W.y,s.x*W.z,s.y*W.w),D.viewport(a)}i=V.getFrustum(Q),_(y,M,re,G,k,this.type)}V.isPointLightShadow!==!0&&this.type===Ys&&v(V,M),V.needsUpdate=!1}x=this.type,m.needsUpdate=!1,r.setRenderTarget(P,T,L)};function v(A,y){let M=e.update(g);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new Ht(n.x,n.y,{format:Wn,type:$t}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,r.setRenderTarget(A.mapPass),r.clear(),r.renderBufferDirect(y,null,M,d,g,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,r.setRenderTarget(A.map),r.clear(),r.renderBufferDirect(y,null,M,p,g,null)}function E(A,y,M,P){let T=null,L=M.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)T=L;else if(T=M.isPointLight===!0?l:o,r.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let D=T.uuid,F=y.uuid,C=c[D];C===void 0&&(C={},c[D]=C);let H=C[F];H===void 0&&(H=T.clone(),C[F]=H,y.addEventListener("dispose",w)),T=H}if(T.visible=y.visible,T.wireframe=y.wireframe,P===Ys?T.side=y.shadowSide!==null?y.shadowSide:y.side:T.side=y.shadowSide!==null?y.shadowSide:u[y.side],T.alphaMap=y.alphaMap,T.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,T.map=y.map,T.clipShadows=y.clipShadows,T.clippingPlanes=y.clippingPlanes,T.clipIntersection=y.clipIntersection,T.displacementMap=y.displacementMap,T.displacementScale=y.displacementScale,T.displacementBias=y.displacementBias,T.wireframeLinewidth=y.wireframeLinewidth,T.linewidth=y.linewidth,M.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let D=r.properties.get(T);D.light=M}return T}function _(A,y,M,P,T,L){if(A.visible===!1)return;if(A.layers.test(T)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&L===Ys)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,A.matrixWorld);let C=e.update(A),H=A.material;if(Array.isArray(H)){let G=C.groups;for(let V=0,se=G.length;V<se;V++){let I=G[V],U=H[I.materialIndex];if(U&&U.visible){let k=E(A,U,P,L);A.onBeforeShadow(r,A,y,M,C,k,I),r.renderBufferDirect(M,null,C,k,A,I),A.onAfterShadow(r,A,y,M,C,k,I)}}}else if(H.visible){let G=E(A,H,P,L);A.onBeforeShadow(r,A,y,M,C,G,null),r.renderBufferDirect(M,null,C,G,A,null),A.onAfterShadow(r,A,y,M,C,G,null)}}let F=A.children;for(let C=0,H=F.length;C<H;C++)_(F[C],y,M,P,T,L)}function w(A){A.target.removeEventListener("dispose",w);for(let M in c){let P=c[M],T=A.target.uuid;T in P&&(P[T].dispose(),delete P[T])}}}function Cx(r,e){function t(){let O=!1,te=new Ft,J=null,ve=new Ft(0,0,0,0);return{setMask:function(pe){J!==pe&&!O&&(r.colorMask(pe,pe,pe,pe),J=pe)},setLocked:function(pe){O=pe},setClear:function(pe,ye,Be,it,ue){ue===!0&&(pe*=it,ye*=it,Be*=it),te.set(pe,ye,Be,it),ve.equals(te)===!1&&(r.clearColor(pe,ye,Be,it),ve.copy(te))},reset:function(){O=!1,J=null,ve.set(-1,0,0,0)}}}function i(){let O=!1,te=!1,J=null,ve=null,pe=null;return{setReversed:function(ye){if(te!==ye){let Be=e.get("EXT_clip_control");ye?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),te=ye;let it=pe;pe=null,this.setClear(it)}},getReversed:function(){return te},setTest:function(ye){ye?ce(r.DEPTH_TEST):Se(r.DEPTH_TEST)},setMask:function(ye){J!==ye&&!O&&(r.depthMask(ye),J=ye)},setFunc:function(ye){if(te&&(ye=ku[ye]),ve!==ye){switch(ye){case Ga:r.depthFunc(r.NEVER);break;case Va:r.depthFunc(r.ALWAYS);break;case Wa:r.depthFunc(r.LESS);break;case Us:r.depthFunc(r.LEQUAL);break;case Xa:r.depthFunc(r.EQUAL);break;case qa:r.depthFunc(r.GEQUAL);break;case Ya:r.depthFunc(r.GREATER);break;case Za:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ve=ye}},setLocked:function(ye){O=ye},setClear:function(ye){pe!==ye&&(pe=ye,te&&(ye=1-ye),r.clearDepth(ye))},reset:function(){O=!1,J=null,ve=null,pe=null,te=!1}}}function n(){let O=!1,te=null,J=null,ve=null,pe=null,ye=null,Be=null,it=null,ue=null;return{setTest:function(Ge){O||(Ge?ce(r.STENCIL_TEST):Se(r.STENCIL_TEST))},setMask:function(Ge){te!==Ge&&!O&&(r.stencilMask(Ge),te=Ge)},setFunc:function(Ge,tt,we){(J!==Ge||ve!==tt||pe!==we)&&(r.stencilFunc(Ge,tt,we),J=Ge,ve=tt,pe=we)},setOp:function(Ge,tt,we){(ye!==Ge||Be!==tt||it!==we)&&(r.stencilOp(Ge,tt,we),ye=Ge,Be=tt,it=we)},setLocked:function(Ge){O=Ge},setClear:function(Ge){ue!==Ge&&(r.clearStencil(Ge),ue=Ge)},reset:function(){O=!1,te=null,J=null,ve=null,pe=null,ye=null,Be=null,it=null,ue=null}}}let s=new t,a=new i,o=new n,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,f=[],g=null,m=!1,x=null,v=null,E=null,_=null,w=null,A=null,y=null,M=new Fe(0,0,0),P=0,T=!1,L=null,D=null,F=null,C=null,H=null,G=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,se=0,I=r.getParameter(r.VERSION);I.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(I)[1]),V=se>=1):I.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),V=se>=2);let U=null,k={},Q=r.getParameter(r.SCISSOR_BOX),re=r.getParameter(r.VIEWPORT),W=new Ft().fromArray(Q),ae=new Ft().fromArray(re);function me(O,te,J,ve){let pe=new Uint8Array(4),ye=r.createTexture();r.bindTexture(O,ye),r.texParameteri(O,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(O,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Be=0;Be<J;Be++)O===r.TEXTURE_3D||O===r.TEXTURE_2D_ARRAY?r.texImage3D(te,0,r.RGBA,1,1,ve,0,r.RGBA,r.UNSIGNED_BYTE,pe):r.texImage2D(te+Be,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,pe);return ye}let Ce={};Ce[r.TEXTURE_2D]=me(r.TEXTURE_2D,r.TEXTURE_2D,1),Ce[r.TEXTURE_CUBE_MAP]=me(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[r.TEXTURE_2D_ARRAY]=me(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ce[r.TEXTURE_3D]=me(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(r.DEPTH_TEST),a.setFunc(Us),ee(!1),he(pc),ce(r.CULL_FACE),Mt(si);function ce(O){h[O]!==!0&&(r.enable(O),h[O]=!0)}function Se(O){h[O]!==!1&&(r.disable(O),h[O]=!1)}function et(O,te){return d[O]!==te?(r.bindFramebuffer(O,te),d[O]=te,O===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=te),O===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=te),!0):!1}function Ne(O,te){let J=f,ve=!1;if(O){J=p.get(te),J===void 0&&(J=[],p.set(te,J));let pe=O.textures;if(J.length!==pe.length||J[0]!==r.COLOR_ATTACHMENT0){for(let ye=0,Be=pe.length;ye<Be;ye++)J[ye]=r.COLOR_ATTACHMENT0+ye;J.length=pe.length,ve=!0}}else J[0]!==r.BACK&&(J[0]=r.BACK,ve=!0);ve&&r.drawBuffers(J)}function $(O){return g!==O?(r.useProgram(O),g=O,!0):!1}let be={[Ui]:r.FUNC_ADD,[du]:r.FUNC_SUBTRACT,[fu]:r.FUNC_REVERSE_SUBTRACT};be[pu]=r.MIN,be[mu]=r.MAX;let Ee={[ds]:r.ZERO,[gu]:r.ONE,[xu]:r.SRC_COLOR,[xc]:r.SRC_ALPHA,[Mu]:r.SRC_ALPHA_SATURATE,[Or]:r.DST_COLOR,[Ur]:r.DST_ALPHA,[yu]:r.ONE_MINUS_SRC_COLOR,[yc]:r.ONE_MINUS_SRC_ALPHA,[_u]:r.ONE_MINUS_DST_COLOR,[vu]:r.ONE_MINUS_DST_ALPHA,[Su]:r.CONSTANT_COLOR,[bu]:r.ONE_MINUS_CONSTANT_COLOR,[Eu]:r.CONSTANT_ALPHA,[wu]:r.ONE_MINUS_CONSTANT_ALPHA};function Mt(O,te,J,ve,pe,ye,Be,it,ue,Ge){if(O===si){m===!0&&(Se(r.BLEND),m=!1);return}if(m===!1&&(ce(r.BLEND),m=!0),O!==_o){if(O!==x||Ge!==T){if((v!==Ui||w!==Ui)&&(r.blendEquation(r.FUNC_ADD),v=Ui,w=Ui),Ge)switch(O){case Vn:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ai:r.blendFunc(r.ONE,r.ONE);break;case mc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case gc:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:qe("WebGLState: Invalid blending: ",O);break}else switch(O){case Vn:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ai:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case mc:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gc:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",O);break}E=null,_=null,A=null,y=null,M.set(0,0,0),P=0,x=O,T=Ge}return}pe=pe||te,ye=ye||J,Be=Be||ve,(te!==v||pe!==w)&&(r.blendEquationSeparate(be[te],be[pe]),v=te,w=pe),(J!==E||ve!==_||ye!==A||Be!==y)&&(r.blendFuncSeparate(Ee[J],Ee[ve],Ee[ye],Ee[Be]),E=J,_=ve,A=ye,y=Be),(it.equals(M)===!1||ue!==P)&&(r.blendColor(it.r,it.g,it.b,ue),M.copy(it),P=ue),x=O,T=!1}function dt(O,te){O.side===Gt?Se(r.CULL_FACE):ce(r.CULL_FACE);let J=O.side===qt;te&&(J=!J),ee(J),O.blending===Vn&&O.transparent===!1?Mt(si):Mt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),s.setMask(O.colorWrite);let ve=O.stencilWrite;o.setTest(ve),ve&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),He(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ce(r.SAMPLE_ALPHA_TO_COVERAGE):Se(r.SAMPLE_ALPHA_TO_COVERAGE)}function ee(O){L!==O&&(O?r.frontFace(r.CW):r.frontFace(r.CCW),L=O)}function he(O){O!==hu?(ce(r.CULL_FACE),O!==D&&(O===pc?r.cullFace(r.BACK):O===uu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Se(r.CULL_FACE),D=O}function Oe(O){O!==F&&(V&&r.lineWidth(O),F=O)}function He(O,te,J){O?(ce(r.POLYGON_OFFSET_FILL),(C!==te||H!==J)&&(C=te,H=J,a.getReversed()&&(te=-te,J=-J),r.polygonOffset(te,J))):Se(r.POLYGON_OFFSET_FILL)}function Xe(O){O?ce(r.SCISSOR_TEST):Se(r.SCISSOR_TEST)}function Ot(O){O===void 0&&(O=r.TEXTURE0+G-1),U!==O&&(r.activeTexture(O),U=O)}function St(O,te,J){J===void 0&&(U===null?J=r.TEXTURE0+G-1:J=U);let ve=k[J];ve===void 0&&(ve={type:void 0,texture:void 0},k[J]=ve),(ve.type!==O||ve.texture!==te)&&(U!==J&&(r.activeTexture(J),U=J),r.bindTexture(O,te||Ce[O]),ve.type=O,ve.texture=te)}function B(){let O=k[U];O!==void 0&&O.type!==void 0&&(r.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Kt(){try{r.compressedTexImage2D(...arguments)}catch(O){qe("WebGLState:",O)}}function wt(){try{r.compressedTexImage3D(...arguments)}catch(O){qe("WebGLState:",O)}}function Tt(){try{r.texSubImage2D(...arguments)}catch(O){qe("WebGLState:",O)}}function xe(){try{r.texSubImage3D(...arguments)}catch(O){qe("WebGLState:",O)}}function Lt(){try{r.compressedTexSubImage2D(...arguments)}catch(O){qe("WebGLState:",O)}}function ze(){try{r.compressedTexSubImage3D(...arguments)}catch(O){qe("WebGLState:",O)}}function We(){try{r.texStorage2D(...arguments)}catch(O){qe("WebGLState:",O)}}function R(){try{r.texStorage3D(...arguments)}catch(O){qe("WebGLState:",O)}}function S(){try{r.texImage2D(...arguments)}catch(O){qe("WebGLState:",O)}}function X(){try{r.texImage3D(...arguments)}catch(O){qe("WebGLState:",O)}}function oe(O){return u[O]!==void 0?u[O]:r.getParameter(O)}function ie(O,te){u[O]!==te&&(r.pixelStorei(O,te),u[O]=te)}function de(O){W.equals(O)===!1&&(r.scissor(O.x,O.y,O.z,O.w),W.copy(O))}function ge(O){ae.equals(O)===!1&&(r.viewport(O.x,O.y,O.z,O.w),ae.copy(O))}function K(O,te){let J=c.get(te);J===void 0&&(J=new WeakMap,c.set(te,J));let ve=J.get(O);ve===void 0&&(ve=r.getUniformBlockIndex(te,O.name),r.uniformBlockBinding(te,ve,ve),J.set(O,ve))}function j(O,te,J){let pe=c.get(te).get(O);l[pe]!==J&&(r.bindBufferBase(r.UNIFORM_BUFFER,pe,J),l[pe]=J)}function fe(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},u={},U=null,k={},d={},l={},p=new WeakMap,f=[],g=null,m=!1,x=null,v=null,E=null,_=null,w=null,A=null,y=null,M=new Fe(0,0,0),P=0,T=!1,L=null,D=null,F=null,C=null,H=null,W.set(0,0,r.canvas.width,r.canvas.height),ae.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ce,disable:Se,bindFramebuffer:et,drawBuffers:Ne,useProgram:$,setBlending:Mt,setMaterial:dt,setFlipSided:ee,setCullFace:he,setLineWidth:Oe,setPolygonOffset:He,setScissorTest:Xe,activeTexture:Ot,bindTexture:St,unbindTexture:B,compressedTexImage2D:Kt,compressedTexImage3D:wt,texImage2D:S,texImage3D:X,pixelStorei:ie,getParameter:oe,updateUBOMapping:K,uniformBlockBinding:j,texStorage2D:We,texStorage3D:R,texSubImage2D:Tt,texSubImage3D:xe,compressedTexSubImage2D:Lt,compressedTexSubImage3D:ze,scissor:de,viewport:ge,reset:fe}}function Px(r,e,t,i,n,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,h=new WeakMap,u=new Set,d,p=new WeakMap,f=new Set,g=new FinalizationRegistry(R=>f.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,S){return m?new OffscreenCanvas(R,S):yr("canvas")}function v(R,S,X){let oe=1,ie=We(R);if((ie.width>X||ie.height>X)&&(oe=X/Math.max(ie.width,ie.height)),oe<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let de=Math.floor(oe*ie.width),ge=Math.floor(oe*ie.height);d===void 0&&(d=x(de,ge));let K=S?x(de,ge):d;return K.width=de,K.height=ge,K.getContext("2d").drawImage(R,0,0,de,ge),Ve("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+de+"x"+ge+")."),K}else return"data"in R&&Ve("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),R;return R}function E(R){return R.generateMipmaps}function _(R){r.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function A(R,S,X,oe,ie,de=!1){if(R!==null){if(r[R]!==void 0)return r[R];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ge;oe&&(ge=e.get("EXT_texture_norm16"),ge||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=S;if(S===r.RED&&(X===r.FLOAT&&(K=r.R32F),X===r.HALF_FLOAT&&(K=r.R16F),X===r.UNSIGNED_BYTE&&(K=r.R8),X===r.UNSIGNED_SHORT&&ge&&(K=ge.R16_EXT),X===r.SHORT&&ge&&(K=ge.R16_SNORM_EXT)),S===r.RED_INTEGER&&(X===r.UNSIGNED_BYTE&&(K=r.R8UI),X===r.UNSIGNED_SHORT&&(K=r.R16UI),X===r.UNSIGNED_INT&&(K=r.R32UI),X===r.BYTE&&(K=r.R8I),X===r.SHORT&&(K=r.R16I),X===r.INT&&(K=r.R32I)),S===r.RG&&(X===r.FLOAT&&(K=r.RG32F),X===r.HALF_FLOAT&&(K=r.RG16F),X===r.UNSIGNED_BYTE&&(K=r.RG8),X===r.UNSIGNED_SHORT&&ge&&(K=ge.RG16_EXT),X===r.SHORT&&ge&&(K=ge.RG16_SNORM_EXT)),S===r.RG_INTEGER&&(X===r.UNSIGNED_BYTE&&(K=r.RG8UI),X===r.UNSIGNED_SHORT&&(K=r.RG16UI),X===r.UNSIGNED_INT&&(K=r.RG32UI),X===r.BYTE&&(K=r.RG8I),X===r.SHORT&&(K=r.RG16I),X===r.INT&&(K=r.RG32I)),S===r.RGB_INTEGER&&(X===r.UNSIGNED_BYTE&&(K=r.RGB8UI),X===r.UNSIGNED_SHORT&&(K=r.RGB16UI),X===r.UNSIGNED_INT&&(K=r.RGB32UI),X===r.BYTE&&(K=r.RGB8I),X===r.SHORT&&(K=r.RGB16I),X===r.INT&&(K=r.RGB32I)),S===r.RGBA_INTEGER&&(X===r.UNSIGNED_BYTE&&(K=r.RGBA8UI),X===r.UNSIGNED_SHORT&&(K=r.RGBA16UI),X===r.UNSIGNED_INT&&(K=r.RGBA32UI),X===r.BYTE&&(K=r.RGBA8I),X===r.SHORT&&(K=r.RGBA16I),X===r.INT&&(K=r.RGBA32I)),S===r.RGB&&(X===r.UNSIGNED_SHORT&&ge&&(K=ge.RGB16_EXT),X===r.SHORT&&ge&&(K=ge.RGB16_SNORM_EXT),X===r.UNSIGNED_INT_5_9_9_9_REV&&(K=r.RGB9_E5),X===r.UNSIGNED_INT_10F_11F_11F_REV&&(K=r.R11F_G11F_B10F)),S===r.RGBA){let j=de?xr:st.getTransfer(ie);X===r.FLOAT&&(K=r.RGBA32F),X===r.HALF_FLOAT&&(K=r.RGBA16F),X===r.UNSIGNED_BYTE&&(K=j===xt?r.SRGB8_ALPHA8:r.RGBA8),X===r.UNSIGNED_SHORT&&ge&&(K=ge.RGBA16_EXT),X===r.SHORT&&ge&&(K=ge.RGBA16_SNORM_EXT),X===r.UNSIGNED_SHORT_4_4_4_4&&(K=r.RGBA4),X===r.UNSIGNED_SHORT_5_5_5_1&&(K=r.RGB5_A1)}return(K===r.R16F||K===r.R32F||K===r.RG16F||K===r.RG32F||K===r.RGBA16F||K===r.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function y(R,S){let X;return R?S===null||S===qi||S===bn?X=r.DEPTH24_STENCIL8:S===Yi?X=r.DEPTH32F_STENCIL8:S===$s&&(X=r.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===qi||S===bn?X=r.DEPTH_COMPONENT24:S===Yi?X=r.DEPTH_COMPONENT32F:S===$s&&(X=r.DEPTH_COMPONENT16),X}function M(R,S){return E(R)===!0||R.isFramebufferTexture&&R.minFilter!==Wt&&R.minFilter!==mi?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function P(R){let S=new WeakRef(R);i.get(R).__ref=S,f.add(S),g.register(R,S,S)}function T(R){let S=i.get(R).__ref;S!==void 0&&(f.delete(S),g.unregister(S))}function L(R){F(R.target)}function D(R){C(R.target)}function F(R){R.removeEventListener("dispose",L),T(R),G(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function C(R){R.removeEventListener("dispose",D),T(R),se(R)}function H(){for(let R of f){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?C(S):F(S))}f.clear(),u.clear()}function G(R){let S=i.get(R);if(S.__webglInit===void 0)return;let X=R.source,oe=p.get(X);if(oe){let ie=oe[S.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&V(R),Object.keys(oe).length===0&&p.delete(X)}i.remove(R)}function V(R){let S=i.get(R);r.deleteTexture(S.__webglTexture);let X=R.source,oe=p.get(X);delete oe[S.__cacheKey],a.memory.textures--}function se(R){let S=i.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let X=R.depthTexture;if(X&&X.renderTarget===R&&F(X),R.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(S.__webglFramebuffer[ie]))for(let de=0;de<S.__webglFramebuffer[ie].length;de++)r.deleteFramebuffer(S.__webglFramebuffer[ie][de]);else r.deleteFramebuffer(S.__webglFramebuffer[ie]);S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer[ie])}else{if(Array.isArray(S.__webglFramebuffer))for(let ie=0;ie<S.__webglFramebuffer.length;ie++)r.deleteFramebuffer(S.__webglFramebuffer[ie]);else r.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&r.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ie=0;ie<S.__webglColorRenderbuffer.length;ie++)S.__webglColorRenderbuffer[ie]&&r.deleteRenderbuffer(S.__webglColorRenderbuffer[ie]);S.__webglDepthRenderbuffer&&r.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let oe=R.textures;for(let ie=0,de=oe.length;ie<de;ie++){let ge=i.get(oe[ie]);ge.__webglTexture&&(r.deleteTexture(ge.__webglTexture),a.memory.textures--),i.remove(oe[ie])}i.remove(R)}let I=0;function U(){I=0}function k(){return I}function Q(R){I=R}function re(){let R=I;return R>=n.maxTextures&&Ve("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+n.maxTextures),I+=1,R}function W(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function ae(R,S){let X=i.get(R);if(R.isVideoTexture&&Lt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&X.__version!==R.version){let oe=R.image;if(oe===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(X,R,S);return}}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,X.__webglTexture,r.TEXTURE0+S)}function me(R,S){let X=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){dt(X,R,S);return}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,X.__webglTexture,r.TEXTURE0+S)}function Ce(R,S){let X=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){dt(X,R,S);return}t.bindTexture(r.TEXTURE_3D,X.__webglTexture,r.TEXTURE0+S)}function ce(R,S){let X=i.get(R);if(R.version>0&&X.__version!==R.version){ee(X,R,S);return}t.bindTexture(r.TEXTURE_CUBE_MAP,X.__webglTexture,r.TEXTURE0+S)}let Se={[Li]:r.REPEAT,[en]:r.CLAMP_TO_EDGE,[$a]:r.MIRRORED_REPEAT},et={[Wt]:r.NEAREST,[Ru]:r.NEAREST_MIPMAP_NEAREST,[Vr]:r.NEAREST_MIPMAP_LINEAR,[mi]:r.LINEAR,[bo]:r.LINEAR_MIPMAP_NEAREST,[Sn]:r.LINEAR_MIPMAP_LINEAR},Ne={[Du]:r.NEVER,[Pc]:r.ALWAYS,[Lu]:r.LESS,[Rc]:r.LEQUAL,[Nu]:r.EQUAL,[Cc]:r.GEQUAL,[Uu]:r.GREATER,[Ou]:r.NOTEQUAL};function $(R,S){if(S.type===Yi&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===mi||S.magFilter===bo||S.magFilter===Vr||S.magFilter===Sn||S.minFilter===mi||S.minFilter===bo||S.minFilter===Vr||S.minFilter===Sn)&&Ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,Se[S.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,Se[S.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,Se[S.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,et[S.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,et[S.minFilter]),S.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,Ne[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Wt||S.minFilter!==Vr&&S.minFilter!==Sn||S.type===Yi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");r.texParameterf(R,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,n.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function be(R,S){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",L),P(S));let oe=S.source,ie=p.get(oe);ie===void 0&&(ie={},p.set(oe,ie));let de=W(S);if(de!==R.__cacheKey){ie[de]===void 0&&(ie[de]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ie[de].usedTimes++;let ge=ie[R.__cacheKey];ge!==void 0&&(ie[R.__cacheKey].usedTimes--,ge.usedTimes===0&&V(S)),R.__cacheKey=de,R.__webglTexture=ie[de].texture}return X}function Ee(R,S,X){return Math.floor(Math.floor(R/X)/S)}function Mt(R,S,X,oe){let de=R.updateRanges;if(de.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,S.width,S.height,X,oe,S.data);else{de.sort((O,te)=>O.start-te.start);let ge=0;for(let O=1;O<de.length;O++){let te=de[ge],J=de[O],ve=te.start+te.count,pe=Ee(J.start,S.width,4),ye=Ee(te.start,S.width,4);J.start<=ve+1&&pe===ye&&Ee(J.start+J.count-1,S.width,4)===pe?te.count=Math.max(te.count,J.start+J.count-te.start):(++ge,de[ge]=J)}de.length=ge+1;let K=t.getParameter(r.UNPACK_ROW_LENGTH),j=t.getParameter(r.UNPACK_SKIP_PIXELS),fe=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,S.width);for(let O=0,te=de.length;O<te;O++){let J=de[O],ve=Math.floor(J.start/4),pe=Math.ceil(J.count/4),ye=ve%S.width,Be=Math.floor(ve/S.width),it=pe,ue=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(r.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(r.TEXTURE_2D,0,ye,Be,it,ue,X,oe,S.data)}R.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,K),t.pixelStorei(r.UNPACK_SKIP_PIXELS,j),t.pixelStorei(r.UNPACK_SKIP_ROWS,fe)}}function dt(R,S,X){let oe=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(oe=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(oe=r.TEXTURE_3D);let ie=be(R,S),de=S.source;t.bindTexture(oe,R.__webglTexture,r.TEXTURE0+X);let ge=i.get(de);if(de.version!==ge.__version||ie===!0){if(t.activeTexture(r.TEXTURE0+X),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ue=st.getPrimaries(st.workingColorSpace),Ge=S.colorSpace===En?null:st.getPrimaries(S.colorSpace),tt=S.colorSpace===En||ue===Ge?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt)}t.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment);let j=v(S.image,!1,n.maxTextureSize);j=ze(S,j);let fe=s.convert(S.format,S.colorSpace),O=s.convert(S.type),te=A(S.internalFormat,fe,O,S.normalized,S.colorSpace,S.isVideoTexture);$(oe,S);let J,ve=S.mipmaps,pe=S.isVideoTexture!==!0,ye=ge.__version===void 0||ie===!0,Be=de.dataReady,it=M(S,j);if(S.isDepthTexture)te=y(S.format===Zi,S.type),ye&&(pe?t.texStorage2D(r.TEXTURE_2D,1,te,j.width,j.height):t.texImage2D(r.TEXTURE_2D,0,te,j.width,j.height,0,fe,O,null));else if(S.isDataTexture)if(ve.length>0){pe&&ye&&t.texStorage2D(r.TEXTURE_2D,it,te,ve[0].width,ve[0].height);for(let ue=0,Ge=ve.length;ue<Ge;ue++)J=ve[ue],pe?Be&&t.texSubImage2D(r.TEXTURE_2D,ue,0,0,J.width,J.height,fe,O,J.data):t.texImage2D(r.TEXTURE_2D,ue,te,J.width,J.height,0,fe,O,J.data);S.generateMipmaps=!1}else pe?(ye&&t.texStorage2D(r.TEXTURE_2D,it,te,j.width,j.height),Be&&Mt(S,j,fe,O)):t.texImage2D(r.TEXTURE_2D,0,te,j.width,j.height,0,fe,O,j.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){pe&&ye&&t.texStorage3D(r.TEXTURE_2D_ARRAY,it,te,ve[0].width,ve[0].height,j.depth);for(let ue=0,Ge=ve.length;ue<Ge;ue++)if(J=ve[ue],S.format!==Ci)if(fe!==null)if(pe){if(Be)if(S.layerUpdates.size>0){let tt=kc(J.width,J.height,S.format,S.type);for(let we of S.layerUpdates){let bt=J.data.subarray(we*tt/J.data.BYTES_PER_ELEMENT,(we+1)*tt/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ue,0,0,we,J.width,J.height,1,fe,bt)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ue,0,0,0,J.width,J.height,j.depth,fe,J.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ue,te,J.width,J.height,j.depth,0,J.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Be&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ue,0,0,0,J.width,J.height,j.depth,fe,O,J.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ue,te,J.width,J.height,j.depth,0,fe,O,J.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{pe&&ye&&t.texStorage2D(r.TEXTURE_2D,it,te,ve[0].width,ve[0].height);for(let ue=0,Ge=ve.length;ue<Ge;ue++)J=ve[ue],S.format!==Ci?fe!==null?pe?Be&&t.compressedTexSubImage2D(r.TEXTURE_2D,ue,0,0,J.width,J.height,fe,J.data):t.compressedTexImage2D(r.TEXTURE_2D,ue,te,J.width,J.height,0,J.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Be&&t.texSubImage2D(r.TEXTURE_2D,ue,0,0,J.width,J.height,fe,O,J.data):t.texImage2D(r.TEXTURE_2D,ue,te,J.width,J.height,0,fe,O,J.data)}else if(S.isDataArrayTexture)if(pe){if(ye&&t.texStorage3D(r.TEXTURE_2D_ARRAY,it,te,j.width,j.height,j.depth),Be)if(S.layerUpdates.size>0){let ue=kc(j.width,j.height,S.format,S.type);for(let Ge of S.layerUpdates){let tt=j.data.subarray(Ge*ue/j.data.BYTES_PER_ELEMENT,(Ge+1)*ue/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Ge,j.width,j.height,1,fe,O,tt)}S.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,fe,O,j.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,te,j.width,j.height,j.depth,0,fe,O,j.data);else if(S.isData3DTexture)pe?(ye&&t.texStorage3D(r.TEXTURE_3D,it,te,j.width,j.height,j.depth),Be&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,fe,O,j.data)):t.texImage3D(r.TEXTURE_3D,0,te,j.width,j.height,j.depth,0,fe,O,j.data);else if(S.isFramebufferTexture){if(ye)if(pe)t.texStorage2D(r.TEXTURE_2D,it,te,j.width,j.height);else{let ue=j.width,Ge=j.height;for(let tt=0;tt<it;tt++)t.texImage2D(r.TEXTURE_2D,tt,te,ue,Ge,0,fe,O,null),ue>>=1,Ge>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in r){let ue=r.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),j.parentNode!==ue){ue.appendChild(j),u.add(S),ue.onpaint=Ge=>{let tt=Ge.changedElements;for(let we of u)tt.includes(we.image)&&(we.needsUpdate=!0)},ue.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,j);else{let tt=r.RGBA,we=r.RGBA,bt=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,tt,we,bt,j)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(ve.length>0){if(pe&&ye){let ue=We(ve[0]);t.texStorage2D(r.TEXTURE_2D,it,te,ue.width,ue.height)}for(let ue=0,Ge=ve.length;ue<Ge;ue++)J=ve[ue],pe?Be&&t.texSubImage2D(r.TEXTURE_2D,ue,0,0,fe,O,J):t.texImage2D(r.TEXTURE_2D,ue,te,fe,O,J);S.generateMipmaps=!1}else if(pe){if(ye){let ue=We(j);t.texStorage2D(r.TEXTURE_2D,it,te,ue.width,ue.height)}Be&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,fe,O,j)}else t.texImage2D(r.TEXTURE_2D,0,te,fe,O,j);E(S)&&S.mipmapsAutoUpdate===!0&&_(oe),ge.__version=de.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ee(R,S,X){if(S.image.length!==6)return;let oe=be(R,S),ie=S.source;t.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+X);let de=i.get(ie);if(ie.version!==de.__version||oe===!0){t.activeTexture(r.TEXTURE0+X);let ge=st.getPrimaries(st.workingColorSpace),K=S.colorSpace===En?null:st.getPrimaries(S.colorSpace),j=S.colorSpace===En||ge===K?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let fe=S.isCompressedTexture||S.image[0].isCompressedTexture,O=S.image[0]&&S.image[0].isDataTexture,te=[];for(let we=0;we<6;we++)!fe&&!O?te[we]=v(S.image[we],!0,n.maxCubemapSize):te[we]=O?S.image[we].image:S.image[we],te[we]=ze(S,te[we]);let J=te[0],ve=s.convert(S.format,S.colorSpace),pe=s.convert(S.type),ye=A(S.internalFormat,ve,pe,S.normalized,S.colorSpace),Be=S.isVideoTexture!==!0,it=de.__version===void 0||oe===!0,ue=ie.dataReady,Ge=M(S,J);$(r.TEXTURE_CUBE_MAP,S);let tt;if(S.isDepthTexture){if(ye=y(S.format===Zi,S.type),it)if(Be)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,ye,J.width,J.height);else for(let we=0;we<6;we++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ye,J.width,J.height,0,ve,pe,null)}else if(fe){Be&&it&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Ge,ye,J.width,J.height);for(let we=0;we<6;we++){tt=te[we].mipmaps;for(let bt=0;bt<tt.length;bt++){let ei=tt[bt];S.format!==Ci?ve!==null?Be?ue&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,bt,0,0,ei.width,ei.height,ve,ei.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,bt,ye,ei.width,ei.height,0,ei.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?ue&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,bt,0,0,ei.width,ei.height,ve,pe,ei.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,bt,ye,ei.width,ei.height,0,ve,pe,ei.data)}}}else{if(tt=S.mipmaps,Be&&it){tt.length>0&&Ge++;let we=We(te[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Ge,ye,we.width,we.height)}for(let we=0;we<6;we++)if(O){Be?ue&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,te[we].width,te[we].height,ve,pe,te[we].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ye,te[we].width,te[we].height,0,ve,pe,te[we].data);for(let bt=0;bt<tt.length;bt++){let wn=tt[bt].image[we].image;Be?ue&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,bt+1,0,0,wn.width,wn.height,ve,pe,wn.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,bt+1,ye,wn.width,wn.height,0,ve,pe,wn.data)}}else{Be?ue&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ve,pe,te[we]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ye,ve,pe,te[we]);for(let bt=0;bt<tt.length;bt++){let ei=tt[bt];Be?ue&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,bt+1,0,0,ve,pe,ei.image[we]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,bt+1,ye,ve,pe,ei.image[we])}}}E(S)&&S.mipmapsAutoUpdate===!0&&_(r.TEXTURE_CUBE_MAP),de.__version=ie.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function he(R,S,X,oe,ie,de){let ge=s.convert(X.format,X.colorSpace),K=s.convert(X.type),j=A(X.internalFormat,ge,K,X.normalized,X.colorSpace),fe=i.get(S),O=i.get(X);if(O.__renderTarget=S,!fe.__hasExternalTextures){let te=Math.max(1,S.width>>de),J=Math.max(1,S.height>>de);ie===r.TEXTURE_3D||ie===r.TEXTURE_2D_ARRAY?t.texImage3D(ie,de,j,te,J,S.depth,0,ge,K,null):t.texImage2D(ie,de,j,te,J,0,ge,K,null)}t.bindFramebuffer(r.FRAMEBUFFER,R),xe(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,oe,ie,O.__webglTexture,0,Tt(S)):(ie===r.TEXTURE_2D||ie>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,oe,ie,O.__webglTexture,de),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Oe(R,S,X){if(r.bindRenderbuffer(r.RENDERBUFFER,R),S.depthBuffer){let oe=S.depthTexture,ie=oe&&oe.isDepthTexture?oe.type:null,de=y(S.stencilBuffer,ie),ge=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;xe(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Tt(S),de,S.width,S.height):X?r.renderbufferStorageMultisample(r.RENDERBUFFER,Tt(S),de,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,de,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ge,r.RENDERBUFFER,R)}else{let oe=S.textures;for(let ie=0;ie<oe.length;ie++){let de=oe[ie],ge=s.convert(de.format,de.colorSpace),K=s.convert(de.type),j=A(de.internalFormat,ge,K,de.normalized,de.colorSpace);xe(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Tt(S),j,S.width,S.height):X?r.renderbufferStorageMultisample(r.RENDERBUFFER,Tt(S),j,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,j,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function He(R,S,X){let oe=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(S.depthTexture);ie.__renderTarget=S;let de=oe?S.depthTexture.image[0]:S.depthTexture.image;(!ie.__webglTexture||de.width!==S.width||de.height!==S.height)&&(de.width=S.width,de.height=S.height,S.depthTexture.needsUpdate=!0),oe?ce(S.depthTexture,0):ae(S.depthTexture,0);let ge=ie.__webglTexture,K=Tt(S),j=oe?r.TEXTURE_CUBE_MAP_POSITIVE_X+X:r.TEXTURE_2D,fe=S.depthTexture.format===Zi?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(S.depthTexture.format===_n)xe(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,fe,j,ge,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,fe,j,ge,0);else if(S.depthTexture.format===Zi)xe(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,fe,j,ge,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,fe,j,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xe(R){let S=i.get(R),X=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let oe=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),oe){let ie=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,oe.removeEventListener("dispose",ie)};oe.addEventListener("dispose",ie),S.__depthDisposeCallback=ie}S.__boundDepthTexture=oe}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(X)for(let oe=0;oe<6;oe++)He(S.__webglFramebuffer[oe],R,oe);else R.texture.mipmaps.length>0?He(S.__webglFramebuffer[0],R,0):He(S.__webglFramebuffer,R,0);else if(X){S.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[oe]),S.__webglDepthbuffer[oe]===void 0)S.__webglDepthbuffer[oe]=r.createRenderbuffer(),Oe(S.__webglDepthbuffer[oe],R,!1);else{let ie=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,de=S.__webglDepthbuffer[oe];r.bindRenderbuffer(r.RENDERBUFFER,de),r.framebufferRenderbuffer(r.FRAMEBUFFER,ie,r.RENDERBUFFER,de)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),Oe(S.__webglDepthbuffer,R,!1);else{let ie=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,de=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,de),r.framebufferRenderbuffer(r.FRAMEBUFFER,ie,r.RENDERBUFFER,de)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ot(R,S,X){let oe=i.get(R);S!==void 0&&he(oe.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),X!==void 0&&Xe(R)}function St(R){let S=R.texture,X=i.get(R),oe=i.get(S);R.addEventListener("dispose",D),P(R);let ie=R.textures,de=R.isWebGLCubeRenderTarget===!0,ge=ie.length>1;if(ge||(oe.__webglTexture===void 0&&(oe.__webglTexture=r.createTexture()),oe.__version=S.version,a.memory.textures++),de){X.__webglFramebuffer=[];for(let K=0;K<6;K++)if(S.mipmaps.length>0){X.__webglFramebuffer[K]=[];for(let j=0;j<S.mipmaps.length;j++)X.__webglFramebuffer[K][j]=r.createFramebuffer()}else X.__webglFramebuffer[K]=r.createFramebuffer()}else{if(S.mipmaps.length>0){X.__webglFramebuffer=[];for(let K=0;K<S.mipmaps.length;K++)X.__webglFramebuffer[K]=r.createFramebuffer()}else X.__webglFramebuffer=r.createFramebuffer();if(ge)for(let K=0,j=ie.length;K<j;K++){let fe=i.get(ie[K]);fe.__webglTexture===void 0&&(fe.__webglTexture=r.createTexture(),a.memory.textures++)}if(R.samples>0&&xe(R)===!1){X.__webglMultisampledFramebuffer=r.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let K=0;K<ie.length;K++){let j=ie[K];X.__webglColorRenderbuffer[K]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,X.__webglColorRenderbuffer[K]);let fe=s.convert(j.format,j.colorSpace),O=s.convert(j.type),te=A(j.internalFormat,fe,O,j.normalized,j.colorSpace,R.isXRRenderTarget===!0),J=Tt(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,J,te,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+K,r.RENDERBUFFER,X.__webglColorRenderbuffer[K])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=r.createRenderbuffer(),Oe(X.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(de){t.bindTexture(r.TEXTURE_CUBE_MAP,oe.__webglTexture),$(r.TEXTURE_CUBE_MAP,S);for(let K=0;K<6;K++)if(S.mipmaps.length>0)for(let j=0;j<S.mipmaps.length;j++)he(X.__webglFramebuffer[K][j],R,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else he(X.__webglFramebuffer[K],R,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);E(S)?_(r.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let K=0,j=ie.length;K<j;K++){let fe=ie[K],O=i.get(fe),te=r.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(te=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(te,O.__webglTexture),$(te,fe),he(X.__webglFramebuffer,R,fe,r.COLOR_ATTACHMENT0+K,te,0),E(fe)&&_(te)}t.unbindTexture()}else{let K=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(K=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(K,oe.__webglTexture),$(K,S),S.mipmaps.length>0)for(let j=0;j<S.mipmaps.length;j++)he(X.__webglFramebuffer[j],R,S,r.COLOR_ATTACHMENT0,K,j);else he(X.__webglFramebuffer,R,S,r.COLOR_ATTACHMENT0,K,0);E(S)?_(K):S.mipmaps.length>0&&r.texParameteri(K,r.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Xe(R)}function B(R){let S=R.textures;for(let X=0,oe=S.length;X<oe;X++){let ie=S[X];if(E(ie)&&ie.mipmapsAutoUpdate===!0){let de=w(R),ge=i.get(ie).__webglTexture;t.bindTexture(de,ge),_(de),t.unbindTexture()}}}let Kt=[];function wt(R){if(R.samples>0){if(xe(R)===!1){let S=R.textures,X=R.width,oe=R.height,ie=r.COLOR_BUFFER_BIT,de=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ge=i.get(R),K=S.length>1;if(K)for(let fe=0;fe<S.length;fe++)t.bindFramebuffer(r.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+fe,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,ge.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+fe,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let fe=0;fe<S.length;fe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ie|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ie|=r.STENCIL_BUFFER_BIT)),K){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ge.__webglColorRenderbuffer[fe]);let O=i.get(S[fe]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,O,0)}r.blitFramebuffer(0,0,X,oe,0,0,X,oe,ie,r.NEAREST),l===!0&&(Kt.length=0,Kt.push(r.COLOR_ATTACHMENT0+fe),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Kt.push(de),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Kt))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),K)for(let fe=0;fe<S.length;fe++){t.bindFramebuffer(r.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+fe,r.RENDERBUFFER,ge.__webglColorRenderbuffer[fe]);let O=i.get(S[fe]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,ge.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+fe,r.TEXTURE_2D,O,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let S=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}}function Tt(R){return Math.min(n.maxSamples,R.samples)}function xe(R){let S=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Lt(R){let S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function ze(R,S){let X=R.colorSpace,oe=R.format,ie=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==gr&&X!==En&&(st.getTransfer(X)===xt?(oe!==Ci||ie!==ui)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",X)),S}function We(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=re,this.resetTextureUnits=U,this.getTextureUnits=k,this.setTextureUnits=Q,this.setTexture2D=ae,this.setTexture2DArray=me,this.setTexture3D=Ce,this.setTextureCube=ce,this.rebindTextures=Ot,this.setupRenderTarget=St,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=he,this.useMultisampledRTT=xe,this.dispose=H}function Ix(r,e){function t(i,n=En){let s,a=st.getTransfer(n);if(i===ui)return r.UNSIGNED_BYTE;if(i===wo)return r.UNSIGNED_SHORT_4_4_4_4;if(i===To)return r.UNSIGNED_SHORT_5_5_5_1;if(i===bc)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Ec)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===Mc)return r.BYTE;if(i===Sc)return r.SHORT;if(i===$s)return r.UNSIGNED_SHORT;if(i===Eo)return r.INT;if(i===qi)return r.UNSIGNED_INT;if(i===Yi)return r.FLOAT;if(i===$t)return r.HALF_FLOAT;if(i===wc)return r.ALPHA;if(i===Tc)return r.RGB;if(i===Ci)return r.RGBA;if(i===_n)return r.DEPTH_COMPONENT;if(i===Zi)return r.DEPTH_STENCIL;if(i===Ac)return r.RED;if(i===Ao)return r.RED_INTEGER;if(i===Wn)return r.RG;if(i===Ro)return r.RG_INTEGER;if(i===Co)return r.RGBA_INTEGER;if(i===Wr||i===Xr||i===qr||i===Yr)if(a===xt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Wr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===qr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Yr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Wr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===qr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Yr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Po||i===Io||i===Do||i===Lo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Po)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Io)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Do)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Lo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===No||i===Uo||i===Oo||i===Fo||i===zo||i===Zr||i===Bo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===No||i===Uo)return a===xt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Oo)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Fo)return s.COMPRESSED_R11_EAC;if(i===zo)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Zr)return s.COMPRESSED_RG11_EAC;if(i===Bo)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ko||i===Ho||i===Go||i===Vo||i===Wo||i===Xo||i===qo||i===Yo||i===Zo||i===$o||i===Ko||i===Jo||i===jo||i===Qo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ko)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ho)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Go)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vo)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wo)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Xo)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===qo)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yo)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zo)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$o)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ko)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Jo)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===jo)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qo)return a===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===el||i===tl||i===il)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===el)return a===xt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===tl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===il)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===nl||i===sl||i===$r||i===rl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===nl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===sl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$r)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===rl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===bn?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}var Dx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lx=`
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

}`,eh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Rr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new mt({vertexShader:Dx,fragmentShader:Lx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new le(new At(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},th=class extends tn{constructor(e,t){super();let i=this,n=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,g=typeof XRWebGLBinding<"u",m=new eh,x={},v=t.getContextAttributes(),E=null,_=null,w=[],A=[],y=new Re,M=null,P=null,T=new ni;T.viewport=new Ft;let L=new ni;L.viewport=new Ft;let D=[T,L],F=new xo,C=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ae=w[W];return ae===void 0&&(ae=new ks,w[W]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(W){let ae=w[W];return ae===void 0&&(ae=new ks,w[W]=ae),ae.getGripSpace()},this.getHand=function(W){let ae=w[W];return ae===void 0&&(ae=new ks,w[W]=ae),ae.getHandSpace()};function G(W){let ae=A.indexOf(W.inputSource);if(ae===-1)return;let me=w[ae];me!==void 0&&(me.update(W.inputSource,W.frame,c||a),me.dispatchEvent({type:W.type,data:W.inputSource}))}function V(){n.removeEventListener("select",G),n.removeEventListener("selectstart",G),n.removeEventListener("selectend",G),n.removeEventListener("squeeze",G),n.removeEventListener("squeezestart",G),n.removeEventListener("squeezeend",G),n.removeEventListener("end",V),n.removeEventListener("inputsourceschange",se);for(let W=0;W<w.length;W++){let ae=A[W];ae!==null&&(A[W]=null,w[W].disconnect(ae))}C=null,H=null,m.reset();for(let W in x)delete x[W];if(e.setRenderTarget(E),p=null,d=null,u=null,n=null,_=null,re.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(y.width,y.height,!1),P!==null){let W=P.camera;W.fov=P.fov,W.zoom=P.zoom,W.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,i.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(n,t)),u},this.getFrame=function(){return f},this.getSession=function(){return n},this.setSession=async function(W){if(n=W,n!==null){if(E=e.getRenderTarget(),n.addEventListener("select",G),n.addEventListener("selectstart",G),n.addEventListener("selectend",G),n.addEventListener("squeeze",G),n.addEventListener("squeezestart",G),n.addEventListener("squeezeend",G),n.addEventListener("end",V),n.addEventListener("inputsourceschange",se),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(y),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Ce=null,ce=null;v.depth&&(ce=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=v.stencil?Zi:_n,Ce=v.stencil?bn:qi);let Se={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Se),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Ht(d.textureWidth,d.textureHeight,{format:Ci,type:ui,depthTexture:new Vi(d.textureWidth,d.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let me={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(n,t,me),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Ht(p.framebufferWidth,p.framebufferHeight,{format:Ci,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),re.setContext(n),re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function se(W){for(let ae=0;ae<W.removed.length;ae++){let me=W.removed[ae],Ce=A.indexOf(me);Ce>=0&&(A[Ce]=null,w[Ce].disconnect(me))}for(let ae=0;ae<W.added.length;ae++){let me=W.added[ae],Ce=A.indexOf(me);if(Ce===-1){for(let Se=0;Se<w.length;Se++)if(Se>=A.length){A.push(me),Ce=Se;break}else if(A[Se]===null){A[Se]=me,Ce=Se;break}if(Ce===-1)break}let ce=w[Ce];ce&&ce.connect(me)}}function I(W,ae){ae===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ae.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(n===null)return;let ae=W.near,me=W.far;m.texture!==null&&(m.depthNear>0&&(ae=m.depthNear),m.depthFar>0&&(me=m.depthFar)),F.near=L.near=T.near=ae,F.far=L.far=T.far=me,(C!==F.near||H!==F.far)&&(n.updateRenderState({depthNear:F.near,depthFar:F.far}),C=F.near,H=F.far),F.layers.mask=W.layers.mask|6,T.layers.mask=F.layers.mask&-5,L.layers.mask=F.layers.mask&-3;let Ce=W.parent,ce=F.cameras;I(F,Ce);for(let Se=0;Se<ce.length;Se++)I(ce[Se],Ce);F.projectionMatrix.copy(T.projectionMatrix),F.projectionMatrixInverse.copy(T.projectionMatrixInverse),P===null&&W.isPerspectiveCamera&&(P={camera:W,fov:W.fov,zoom:W.zoom}),U(W,F,Ce)};function U(W,ae,me){me===null?W.matrix.copy(ae.matrixWorld):(W.matrix.copy(me.matrixWorld),W.matrix.invert(),W.matrix.multiply(ae.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ae.projectionMatrix),W.projectionMatrixInverse.copy(ae.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=ss*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(W){return x[W]};let k=null;function Q(W,ae){if(h=ae.getViewerPose(c||a),f=ae,h!==null){let me=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let Ce=!1;me.length!==F.cameras.length&&(F.cameras.length=0,Ce=!0);for(let Ne=0;Ne<me.length;Ne++){let $=me[Ne],be=null;if(p!==null)be=p.getViewport($);else{let Mt=u.getViewSubImage(d,$);be=Mt.viewport,Ne===0&&(e.setRenderTargetTextures(_,Mt.colorTexture,Mt.depthStencilTexture),e.setRenderTarget(_))}let Ee=D[Ne];Ee===void 0&&(Ee=new ni,Ee.layers.enable(Ne),Ee.viewport=new Ft,D[Ne]=Ee),Ee.matrix.fromArray($.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray($.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(be.x,be.y,be.width,be.height),Ne===0&&(F.matrix.copy(Ee.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ce===!0&&F.cameras.push(Ee)}let ce=n.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let Ne=u.getDepthInformation(me[0]);Ne&&Ne.isValid&&Ne.texture&&m.init(Ne,n.renderState)}if(ce&&ce.includes("camera-access")&&g){e.state.unbindTexture(),u=i.getBinding();for(let Ne=0;Ne<me.length;Ne++){let $=me[Ne].camera;if($){let be=x[$];be||(be=new Rr,x[$]=be);let Ee=u.getCameraImage($);be.sourceTexture=Ee}}}}for(let me=0;me<w.length;me++){let Ce=A[me],ce=w[me];Ce!==null&&ce!==void 0&&ce.update(Ce,ae,c||a)}k&&k(W,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),f=null}let re=new dd;re.setAnimationLoop(Q),this.setAnimationLoop=function(W){k=W},this.dispose=function(){}}},Nx=new ct,Sd=new Ze;Sd.set(-1,0,0,0,1,0,0,0,1);function Ux(r,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function i(m,x){x.color.getRGB(m.fogColor.value,Fc(r)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function n(m,x,v,E,_){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?s(m,x):x.isMeshLambertMaterial?(s(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(s(m,x),u(m,x)):x.isMeshPhongMaterial?(s(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(s(m,x),d(m,x),x.isMeshPhysicalMaterial&&p(m,x,_)):x.isMeshMatcapMaterial?(s(m,x),f(m,x)):x.isMeshDepthMaterial?s(m,x):x.isMeshDistanceMaterial?(s(m,x),g(m,x)):x.isMeshNormalMaterial?s(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?l(m,x,v,E):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function s(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===qt&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===qt&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let v=e.get(x),E=v.envMap,_=v.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(Nx.makeRotationFromEuler(_)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Sd),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,v,E){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*v,m.scale.value=E*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function u(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function d(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function p(m,x,v){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===qt&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,x){x.matcap&&(m.matcap.value=x.matcap)}function g(m,x){let v=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Ox(r,e,t,i){let n={},s={};function a(v,E){let _=E.program;i.uniformBlockBinding(v,_,n[v.id])}function o(v,E){let _=n[v.id];_===void 0&&(f(v),_=l(v),n[v.id]=_,v.addEventListener("dispose",m));let w=E.program;i.updateUBOMapping(v,w);let A=e.render.frame;s[v.id]!==A&&(c(v),s[v.id]=A)}function l(v){let E=r.createBuffer(),_=v.__size,w=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,E),r.bufferData(r.UNIFORM_BUFFER,_,w),r.bindBuffer(r.UNIFORM_BUFFER,null),E}function c(v){let E=n[v.id],_=v.uniforms,w=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,E);for(let A=0,y=_.length;A<y;A++){let M=_[A];if(Array.isArray(M))for(let P=0,T=M.length;P<T;P++)h(M[P],A,P,w);else h(M,A,0,w)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(v,E,_,w){if(d(v,E,_,w)===!0){let A=v.__offset,y=v.value;if(Array.isArray(y)){let M=0;for(let P=0;P<y.length;P++){let T=y[P],L=g(T,!0);u(T,v.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,v.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,A,v.__data)}}function u(v,E,_){typeof v=="number"||typeof v=="boolean"?E[_]=v:v.isMatrix3?(E[_]=v.elements[0],E[_+1]=v.elements[1],E[_+2]=v.elements[2],E[_+3]=0,E[_+4]=v.elements[3],E[_+5]=v.elements[4],E[_+6]=v.elements[5],E[_+7]=0,E[_+8]=v.elements[6],E[_+9]=v.elements[7],E[_+10]=v.elements[8],E[_+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-_),_):v.toArray(E,_)}function d(v,E,_,w){let A=v.value,y=E+"_"+_;if(Array.isArray(A)){w[y]===void 0&&(w[y]=[]);let M=w[y],P=!1;for(let T=0;T<A.length;T++)p(A[T],M,T)===!0&&(P=!0);return P}return p(A,w,y)}function p(v,E,_){if(E[_]===void 0)return typeof v=="number"||typeof v=="boolean"?E[_]=v:ArrayBuffer.isView(v)?E[_]=v.slice():E[_]=v.clone(),!0;{let w=E[_];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return E[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function f(v){let E=v.uniforms,_=0,w=16;for(let y=0,M=E.length;y<M;y++){let P=Array.isArray(E[y])?E[y]:[E[y]];for(let T=0,L=P.length;T<L;T++){let D=P[T],F=Array.isArray(D.value)?D.value:[D.value],C=Array.isArray(E[y])||Array.isArray(D.value),H=_;for(let V=0,se=F.length;V<se;V++){let I=F[V],U=g(I,C),k=_%w,Q=k%U.boundary,re=k+Q;_+=Q,re!==0&&w-re<U.storage&&(_+=w-re),V===0&&(H=_),_+=U.storage}let G=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new G((_-H)/Float32Array.BYTES_PER_ELEMENT),D.__offset=H}}let A=_%w;return A>0&&(_+=w-A),v.__size=_,v.__cache={},this}function g(v,E){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(v){let E=v.target;E.removeEventListener("dispose",m),r.deleteBuffer(n[E.id]),delete n[E.id],delete s[E.id]}function x(){for(let v in n)r.deleteBuffer(n[v]);n={},s={}}return{bind:a,update:o,dispose:x}}var Fx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),an=null;function zx(){return an===null&&(an=new Un(Fx,16,16,Wn,$t),an.name="DFG_LUT",an.minFilter=mi,an.magFilter=mi,an.wrapS=en,an.wrapT=en,an.generateMipmaps=!1,an.needsUpdate=!0),an}var cl=class{constructor(e={}){let{canvas:t=Fu(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=ui}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let g=p,m=new Set([Co,Ro,Ao]),x=new Set([ui,qi,$s,bn,wo,To]),v=new Uint32Array(4),E=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},w=null,A=null,y=[],M=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,L=!1,D=null,F=null,C=null,H=null;this._outputColorSpace=Ut;let G=0,V=0,se=null,I=-1,U=null,k=new Ft,Q=new Ft,re=null,W=new Fe(0),ae=0,me=t.width,Ce=t.height,ce=1,Se=null,et=null,Ne=new Ft(0,0,me,Ce),$=new Ft(0,0,me,Ce),be=!1,Ee=new On,Mt=new eo,dt=!1,ee=!1,he=new ct,Oe=new N,He=new Ft,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ot=!1;function St(){return se===null?ce:1}let B=i;function Kt(b,z){return t.getContext(b,z)}let wt,Tt,xe,Lt,ze,We,R,S,X,oe,ie,de,ge,K,j,fe,O,te,J,ve,pe,ye,Be;try{let b={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",tt,!1),t.addEventListener("webglcontextcreationerror",we,!1),B===null){let z="webgl2";if(B=Kt(z,b),B===null)throw Kt(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}it()}catch(b){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",we,!1),qe("WebGLRenderer: "+b.message),b}function it(){wt=new $0(B),wt.init(),pe=new Ix(B,wt),Tt=new z0(B,wt,e,pe),xe=new Cx(B,wt),Tt.reversedDepthBuffer&&d&&xe.buffers.depth.setReversed(!0),F=B.createFramebuffer(),C=B.createFramebuffer(),H=B.createFramebuffer(),Lt=new j0(B),ze=new mx,We=new Px(B,wt,xe,ze,Tt,pe,Lt),R=new Z0(T),S=new ep(B),ye=new O0(B,S),X=new K0(B,S,Lt,ye),oe=new eg(B,X,S,ye,Lt),te=new Q0(B,Tt,We),j=new B0(ze),ie=new px(T,R,wt,Tt,ye,j),de=new Ux(T,ze),ge=new xx,K=new bx(wt),O=new U0(T,R,xe,oe,f,l),fe=new Rx(T,oe,Tt),Be=new Ox(B,Lt,Tt,xe),J=new F0(B,wt,Lt),ve=new J0(B,wt,Lt),Lt.programs=ie.programs,T.capabilities=Tt,T.extensions=wt,T.properties=ze,T.renderLists=ge,T.shadowMap=fe,T.state=xe,T.info=Lt}g!==ui&&(P=new ig(g,t.width,t.height,o,n,s));let ue=new th(T,B);this.xr=ue,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let b=wt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=wt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(b){b!==void 0&&(ce=b,this.setSize(me,Ce,!1))},this.getSize=function(b){return b.set(me,Ce)},this.setSize=function(b,z,Z=!0){if(ue.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}me=b,Ce=z,t.width=Math.floor(b*ce),t.height=Math.floor(z*ce),Z===!0&&(t.style.width=b+"px",t.style.height=z+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,b,z)},this.getDrawingBufferSize=function(b){return b.set(me*ce,Ce*ce).floor()},this.setDrawingBufferSize=function(b,z,Z){me=b,Ce=z,ce=Z,t.width=Math.floor(b*Z),t.height=Math.floor(z*Z),this.setViewport(0,0,b,z)},this.setEffects=function(b){if(g===ui){qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let z=0;z<b.length;z++)if(b[z].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(k)},this.getViewport=function(b){return b.copy(Ne)},this.setViewport=function(b,z,Z,q){b.isVector4?Ne.set(b.x,b.y,b.z,b.w):Ne.set(b,z,Z,q),xe.viewport(k.copy(Ne).multiplyScalar(St()).round())},this.getScissor=function(b){return b.copy($)},this.setScissor=function(b,z,Z,q){b.isVector4?$.set(b.x,b.y,b.z,b.w):$.set(b,z,Z,q),xe.scissor(Q.copy($).multiplyScalar(St()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(b){xe.setScissorTest(be=b)},this.setOpaqueSort=function(b){Se=b},this.setTransparentSort=function(b){et=b},this.getClearColor=function(b){return b.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(b=!0,z=!0,Z=!0){let q=0;if(b){let Y=!1;if(se!==null){let Me=se.texture.format;Y=m.has(Me)}if(Y){let Me=se.texture.type,Ie=x.has(Me),_e=O.getClearColor(),Ae=O.getClearAlpha(),Ue=_e.r,je=_e.g,ot=_e.b;Ie?(v[0]=Ue,v[1]=je,v[2]=ot,v[3]=Ae,B.clearBufferuiv(B.COLOR,0,v)):(E[0]=Ue,E[1]=je,E[2]=ot,E[3]=Ae,B.clearBufferiv(B.COLOR,0,E))}else q|=B.COLOR_BUFFER_BIT}z&&(q|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&B.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),D=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",we,!1),O.dispose(),ge.dispose(),K.dispose(),We.dispose(),ze.dispose(),R.dispose(),oe.dispose(),X.dispose(),ye.dispose(),Be.dispose(),ie.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",vh),ue.removeEventListener("sessionend",_h),Kn.stop()};function Ge(b){b.preventDefault(),vr("WebGLRenderer: Context Lost."),L=!0}function tt(){vr("WebGLRenderer: Context Restored."),L=!1;let b=Lt.autoReset,z=fe.enabled,Z=fe.autoUpdate,q=fe.needsUpdate,Y=fe.type;it(),Lt.autoReset=b,fe.enabled=z,fe.autoUpdate=Z,fe.needsUpdate=q,fe.type=Y}function we(b){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function bt(b){let z=b.target;z.removeEventListener("dispose",bt),ei(z)}function ei(b){wn(b),ze.remove(b)}function wn(b){let z=ze.get(b).programs;z!==void 0&&(z.forEach(function(Z){ie.releaseProgram(Z)}),b.isShaderMaterial&&ie.releaseShaderCache(b))}this.renderBufferDirect=function(b,z,Z,q,Y,Me){z===null&&(z=Xe);let Ie=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,_e=$d(b,z,Z,q,Y);xe.setMaterial(q,Ie);let Ae=Z.index,Ue=1;if(q.wireframe===!0){if(Ae=X.getWireframeAttribute(Z),Ae===void 0)return;Ue=2}let je=Z.drawRange,ot=Z.attributes.position,De=je.start*Ue,lt=(je.start+je.count)*Ue;Me!==null&&(De=Math.max(De,Me.start*Ue),lt=Math.min(lt,(Me.start+Me.count)*Ue)),Ae!==null?(De=Math.max(De,0),lt=Math.min(lt,Ae.count)):ot!=null&&(De=Math.max(De,0),lt=Math.min(lt,ot.count));let Yt=lt-De;if(Yt<0||Yt===1/0)return;ye.setup(Y,q,_e,Z,Ae);let Pt,Ct=J;if(Ae!==null&&(Pt=S.get(Ae),Ct=ve,Ct.setIndex(Pt)),Y.isMesh)q.wireframe===!0?(xe.setLineWidth(q.wireframeLinewidth*St()),Ct.setMode(B.LINES)):Ct.setMode(B.TRIANGLES);else if(Y.isLine){let oi=q.linewidth;oi===void 0&&(oi=1),xe.setLineWidth(oi*St()),Y.isLineSegments?Ct.setMode(B.LINES):Y.isLineLoop?Ct.setMode(B.LINE_LOOP):Ct.setMode(B.LINE_STRIP)}else Y.isPoints?Ct.setMode(B.POINTS):Y.isSprite&&Ct.setMode(B.TRIANGLES);if(Y.isBatchedMesh)if(wt.get("WEBGL_multi_draw"))Ct.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let oi=Y._multiDrawStarts,Le=Y._multiDrawCounts,fi=Y._multiDrawCount,_t=Ae?S.get(Ae).bytesPerElement:1,Jn=ze.get(q).currentProgram.getUniforms();for(let li=0;li<fi;li++)Jn.setValue(B,"_gl_DrawID",li),Ct.render(oi[li]/_t,Le[li])}else if(Y.isInstancedMesh)Ct.renderInstances(De,Yt,Y.count);else if(Z.isInstancedBufferGeometry){let oi=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Le=Math.min(Z.instanceCount,oi);Ct.renderInstances(De,Yt,Le)}else Ct.render(De,Yt)};function yh(b,z,Z,q){D!==null&&b.isNodeMaterial&&D.setObject(q,b),dt===!0&&j.setState(b,Z,!1),b.transparent===!0&&b.side===Gt&&b.forceSinglePass===!1?(b.side=qt,b.needsUpdate=!0,sr(b,z,q),b.side=Gn,b.needsUpdate=!0,sr(b,z,q),b.side=Gt):sr(b,z,q)}this.compile=function(b,z,Z=null){Z===null&&(Z=b),D!==null&&D.renderStart(b,z,Z),A=K.get(Z),A.init(z),M.push(A),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(A.pushLight(Y),Y.castShadow&&A.pushShadow(Y))}),b!==Z&&b.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(A.pushLight(Y),Y.castShadow&&A.pushShadow(Y))}),A.setupLights(),D!==null&&D.updateLights(A.state.lightsArray),ee=this.localClippingEnabled,dt=j.init(this.clippingPlanes,ee),dt===!0&&j.setGlobalState(this.clippingPlanes,z),D!==null&&fe.render(A.state.shadowsArray,Z,z);let q=new Set;return b.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Me=Y.material;if(Me)if(Array.isArray(Me))for(let Ie=0;Ie<Me.length;Ie++){let _e=Me[Ie];yh(_e,Z,z,Y),q.add(_e)}else yh(Me,Z,z,Y),q.add(Me)}),A=M.pop(),D!==null&&D.renderEnd(),q},this.compileAsync=function(b,z,Z=null){let q=this.compile(b,z,Z);return new Promise(Y=>{function Me(){if(q.forEach(function(Ie){let Ae=ze.get(Ie).currentProgram;(Ae===void 0||Ae.isReady())&&q.delete(Ie)}),q.size===0){Y(b);return}setTimeout(Me,10)}wt.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Ll=null;function Yd(b){Ll&&Ll(b)}function vh(){Kn.stop()}function _h(){Kn.start()}let Kn=new dd;Kn.setAnimationLoop(Yd),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(b){Ll=b,ue.setAnimationLoop(b),b===null?Kn.stop():Kn.start()},ue.addEventListener("sessionstart",vh),ue.addEventListener("sessionend",_h),this.render=function(b,z){if(z!==void 0&&z.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;D!==null&&D.renderStart(b,z);let Z=ue.enabled===!0&&ue.isPresenting===!0,q=P!==null&&(se===null||Z)&&P.begin(T,se);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(z),z=ue.getCamera()),b.isScene===!0&&b.onBeforeRender(T,b,z,se),A=K.get(b,M.length),A.init(z),A.state.textureUnits=We.getTextureUnits(),M.push(A),he.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Mt.setFromArrayCamera(z):Ee.setFromProjectionMatrix(he,Di,z.reversedDepth),ee=this.localClippingEnabled,dt=j.init(this.clippingPlanes,ee),w=ge.get(b,y.length),w.init(),y.push(w),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Ie=T.xr.getDepthSensingMesh();Ie!==null&&Nl(Ie,z,-1/0,T.sortObjects)}Nl(b,z,0,T.sortObjects),w.finish(),D!==null&&D.updateLights(A.state.lightsArray),T.sortObjects===!0&&w.sort(Se,et),Ot=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,Ot&&O.addToRenderList(w,b),this.info.autoReset===!0&&this.info.reset(),dt===!0&&j.beginShadows();let Y=A.state.shadowsArray;if(fe.render(Y,b,z),dt===!0&&j.endShadows(),(q&&P.hasRenderPass())===!1){let Ie=w.opaque,_e=w.transmissive;if(A.setupLights(),z.isArrayCamera){let Ae=z.cameras;if(_e.length>0)for(let Ue=0,je=Ae.length;Ue<je;Ue++){let ot=Ae[Ue];Sh(Ie,_e,b,ot)}Ot&&O.render(b);for(let Ue=0,je=Ae.length;Ue<je;Ue++){let ot=Ae[Ue];Mh(w,b,ot,ot.viewport)}}else _e.length>0&&Sh(Ie,_e,b,z),Ot&&O.render(b),Mh(w,b,z)}se!==null&&V===0&&(We.updateMultisampleRenderTarget(se),We.updateRenderTargetMipmap(se)),q&&P.end(T),b.isScene===!0&&b.onAfterRender(T,b,z),ye.resetDefaultState(),I=-1,U=null,M.pop(),M.length>0?(A=M[M.length-1],We.setTextureUnits(A.state.textureUnits),dt===!0&&j.setGlobalState(T.clippingPlanes,A.state.camera)):A=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,D!==null&&D.renderEnd()};function Nl(b,z,Z,q){if(b.visible===!1)return;if(b.layers.test(z.layers)){if(b.isGroup)Z=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(z);else if(b.isLight)A.pushLight(b),b.castShadow&&A.pushShadow(b);else if(b.isSprite){let Ie=z.isArrayCamera?Mt:Ee;if(!b.frustumCulled||b.intersectsFrustum(Ie)){q&&He.setFromMatrixPosition(b.matrixWorld).applyMatrix4(he);let _e=oe.update(b),Ae=b.material;Ae.visible&&w.push(b,_e,Ae,Z,He.z,null,z)}}else if(b.isMesh||b.isLine||b.isPoints){let Ie=z.isArrayCamera?Mt:Ee;if(!b.frustumCulled||b.intersectsFrustum(Ie)){let _e=oe.update(b),Ae=b.material;if(q&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),He.copy(b.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),He.copy(_e.boundingSphere.center)),He.applyMatrix4(b.matrixWorld).applyMatrix4(he)),Array.isArray(Ae)){let Ue=_e.groups;for(let je=0,ot=Ue.length;je<ot;je++){let De=Ue[je],lt=Ae[De.materialIndex];lt&&lt.visible&&w.push(b,_e,lt,Z,He.z,De,z)}}else Ae.visible&&w.push(b,_e,Ae,Z,He.z,null,z)}}}let Me=b.children;for(let Ie=0,_e=Me.length;Ie<_e;Ie++)Nl(Me[Ie],z,Z,q)}function Mh(b,z,Z,q){let{opaque:Y,transmissive:Me,transparent:Ie}=b;A.setupLightsView(Z),dt===!0&&j.setGlobalState(T.clippingPlanes,Z),q&&xe.viewport(k.copy(q)),Y.length>0&&ua(Y,z,Z),Me.length>0&&ua(Me,z,Z),Ie.length>0&&ua(Ie,z,Z),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Sh(b,z,Z,q){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[q.id]===void 0){let De=wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[q.id]=new Ht(1,1,{generateMipmaps:!0,type:De?$t:ui,minFilter:Sn,samples:Math.max(4,Tt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let Me=A.state.transmissionRenderTarget[q.id],Ie=q.viewport||k;Me.setSize(Ie.z*T.transmissionResolutionScale,Ie.w*T.transmissionResolutionScale);let _e=T.getRenderTarget(),Ae=T.getActiveCubeFace(),Ue=T.getActiveMipmapLevel();T.setRenderTarget(Me),T.getClearColor(W),ae=T.getClearAlpha(),ae<1&&T.setClearColor(16777215,.5),T.clear(),Ot&&O.render(Z);let je=T.toneMapping;T.toneMapping=rn;let ot=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),A.setupLightsView(q),dt===!0&&j.setGlobalState(T.clippingPlanes,q),ua(b,Z,q),We.updateMultisampleRenderTarget(Me),We.updateRenderTargetMipmap(Me),wt.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let lt=0,Yt=z.length;lt<Yt;lt++){let Pt=z[lt],{object:Ct,geometry:oi,material:Le,group:fi}=Pt;if(Le.side===Gt&&Ct.layers.test(q.layers)){let _t=Le.side;Le.side=qt,Le.needsUpdate=!0,bh(Ct,Z,q,oi,Le,fi),Le.side=_t,Le.needsUpdate=!0,De=!0}}De===!0&&(We.updateMultisampleRenderTarget(Me),We.updateRenderTargetMipmap(Me))}T.setRenderTarget(_e,Ae,Ue),T.setClearColor(W,ae),ot!==void 0&&(q.viewport=ot),T.toneMapping=je}function ua(b,z,Z){let q=z.isScene===!0?z.overrideMaterial:null;for(let Y=0,Me=b.length;Y<Me;Y++){let Ie=b[Y],{object:_e,geometry:Ae,group:Ue}=Ie,je=Ie.material;je.allowOverride===!0&&q!==null&&(je=q),_e.layers.test(Z.layers)&&bh(_e,z,Z,Ae,je,Ue)}}function bh(b,z,Z,q,Y,Me){D!==null&&Y.isNodeMaterial&&D.setObject(b,Y),b.onBeforeRender(T,z,Z,q,Y,Me),b.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Y.onBeforeRender(T,z,Z,q,b,Me),Y.transparent===!0&&Y.side===Gt&&Y.forceSinglePass===!1?(Y.side=qt,Y.needsUpdate=!0,T.renderBufferDirect(Z,z,q,Y,b,Me),Y.side=Gn,Y.needsUpdate=!0,T.renderBufferDirect(Z,z,q,Y,b,Me),Y.side=Gt):T.renderBufferDirect(Z,z,q,Y,b,Me),b.onAfterRender(T,z,Z,q,Y,Me)}function Eh(b){let z=0;for(let Z of b)Z.texture!==null&&z++;return z}function sr(b,z,Z){z.isScene!==!0&&(z=Xe);let q=ze.get(b),Y=A.state.lights,Me=A.state.shadowsArray,Ie=Y.state.version,_e=ie.getParameters(b,Y.state,Me,z,Z,A.state.lightProbeGridArray),Ae=ie.getProgramCacheKey(_e),Ue=q.programs;q.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?z.environment:null,q.fog=z.fog;let je=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;q.envMap=R.get(b.envMap||q.environment,je),q.envMapRotation=q.environment!==null&&b.envMap===null?z.environmentRotation:b.envMapRotation,Ue===void 0&&(b.addEventListener("dispose",bt),Ue=new Map,q.programs=Ue,q.programVariants=new Map);let ot=Ue.get(Ae);if(ot!==void 0){if(q.currentProgram===ot&&q.lightsStateVersion===Ie)return Th(b,_e),ot}else _e.uniforms=ie.getUniforms(b),D!==null&&b.isNodeMaterial&&D.build(b,Z,_e),b.onBeforeCompile(_e,T),ot=ie.acquireProgram(_e,Ae),Ue.set(Ae,ot),q.uniforms=_e.uniforms;let De=q.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(De.clippingPlanes=j.uniform),Th(b,_e),q.needsLights=Jd(b),q.lightsStateVersion=Ie,q.needsLights&&(De.ambientLightColor.value=Y.state.ambient,De.lightProbe.value=Y.state.probe,De.sunLights.value=Y.state.sun,De.sunLightShadows.value=Y.state.sunShadow,De.directionalLights.value=Y.state.directional,De.directionalLightShadows.value=Y.state.directionalShadow,De.spotLights.value=Y.state.spot,De.spotLightShadows.value=Y.state.spotShadow,De.rectAreaLights.value=Y.state.rectArea,De.ltc_1.value=Y.state.rectAreaLTC1,De.ltc_2.value=Y.state.rectAreaLTC2,De.pointLights.value=Y.state.point,De.pointLightShadows.value=Y.state.pointShadow,De.hemisphereLights.value=Y.state.hemi,De.sunShadowMatrix.value=Y.state.sunShadowMatrix,De.sunShadowCascade.value=Y.state.sunShadowCascade,De.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,De.spotLightMatrix.value=Y.state.spotLightMatrix,De.spotLightMap.value=Y.state.spotLightMap,De.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=Eh(A.state.lightProbeGridArray),q.currentProgram=ot,q.uniformsList=null,ot}function Zd(b,z,Z,q,Y){let Me=ze.get(b),Ie=Me.currentProgram.id+","+q+","+Y,_e=Me.programVariants.get(Ie);return _e===void 0?(_e=sr(b,z,Z),Me.programVariants.set(Ie,_e)):(Me.currentProgram=_e,Me.uniformsList=null,Me.outputColorSpace=q,Me.toneMapping=Y),_e}function wh(b){if(b.uniformsList===null){let z=b.currentProgram.getUniforms();b.uniformsList=Ks.seqWithValue(z.seq,b.uniforms)}return b.uniformsList}function Th(b,z){let Z=ze.get(b);Z.outputColorSpace=z.outputColorSpace,Z.batching=z.batching,Z.batchingColor=z.batchingColor,Z.instancing=z.instancing,Z.instancingColor=z.instancingColor,Z.instancingMorph=z.instancingMorph,Z.skinning=z.skinning,Z.morphTargets=z.morphTargets,Z.morphNormals=z.morphNormals,Z.morphColors=z.morphColors,Z.morphTargetsCount=z.morphTargetsCount,Z.numClippingPlanes=z.numClippingPlanes,Z.numIntersection=z.numClipIntersection,Z.vertexAlphas=z.vertexAlphas,Z.vertexTangents=z.vertexTangents,Z.toneMapping=z.toneMapping}function $d(b,z,Z,q,Y){z.isScene!==!0&&(z=Xe),We.resetTextureUnits();let Me=z.fog,Ie=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?z.environment:null,_e=se===null?T.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:st.workingColorSpace,Ae=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ue=R.get(q.envMap||Ie,Ae),je=q.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ot=!!Z.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),De=!!Z.morphAttributes.position,lt=!!Z.morphAttributes.normal,Yt=!!Z.morphAttributes.color,Pt=rn;q.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Pt=T.toneMapping);let Ct=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,oi=Ct!==void 0?Ct.length:0,Le=ze.get(q),fi=A.state.lights;if(dt===!0&&(ee===!0||b!==U)){let zt=b===U&&q.id===I;j.setState(q,b,zt)}let _t=!1,Jn=!1;q.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==fi.state.version||Y.isBatchedMesh&&Le.batching===!1||!Y.isBatchedMesh&&Le.batching===!0||Y.isBatchedMesh&&Le.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Le.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Le.instancing===!1||!Y.isInstancedMesh&&Le.instancing===!0||Y.isSkinnedMesh&&Le.skinning===!1||!Y.isSkinnedMesh&&Le.skinning===!0||Y.isInstancedMesh&&Le.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Le.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Le.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Le.instancingMorph===!1&&Y.morphTexture!==null||Le.envMap!==Ue||q.fog===!0&&Le.fog!==Me||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==j.numPlanes||Le.numIntersection!==j.numIntersection)||Le.vertexAlphas!==je||Le.vertexTangents!==ot||Le.morphTargets!==De||Le.morphNormals!==lt||Le.morphColors!==Yt||Le.morphTargetsCount!==oi||Le.numLightProbeGrids!==Eh(A.state.lightProbeGridArray)?_t=!0:(Le.outputColorSpace!==_e||Le.toneMapping!==Pt)&&(Jn=!0):(_t=!0,Le.__version=q.version);let li=Le.currentProgram;(_t===!0||Jn===!0)&&(li=Jn===!0?Zd(q,z,Y,_e,Pt):sr(q,z,Y),D&&q.isNodeMaterial&&D.onUpdateProgram(q,li,Le));let da=!1,Tn=!1,jn=!1,ft=li.getUniforms(),ri=Le.uniforms;if(xe.useProgram(li.program)&&(da=!0,Tn=!0,jn=!0),q.id!==I&&(I=q.id,Tn=!0),da||U!==b){xe.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ft.setValue(B,"projectionMatrix",b.projectionMatrix),ft.setValue(B,"viewMatrix",b.matrixWorldInverse);let ti=ft.map.cameraPosition;ti!==void 0&&ti.setValue(B,Oe.setFromMatrixPosition(b.matrixWorld)),Tt.logarithmicDepthBuffer&&ft.setValue(B,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ft.setValue(B,"isOrthographic",b.isOrthographicCamera===!0),U!==b&&(U=b,Tn=!0,jn=!0)}if(Le.needsLights&&(fi.state.sunShadowMap.length>0&&ft.setValue(B,"sunShadowMap",fi.state.sunShadowMap,We),fi.state.directionalShadowMap.length>0&&ft.setValue(B,"directionalShadowMap",fi.state.directionalShadowMap,We),fi.state.spotShadowMap.length>0&&ft.setValue(B,"spotShadowMap",fi.state.spotShadowMap,We),fi.state.pointShadowMap.length>0&&ft.setValue(B,"pointShadowMap",fi.state.pointShadowMap,We)),Y.isSkinnedMesh){ft.setOptional(B,Y,"bindMatrix"),ft.setOptional(B,Y,"bindMatrixInverse");let zt=Y.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),ft.setValue(B,"boneTexture",zt.boneTexture,We))}Y.isBatchedMesh&&(ft.setOptional(B,Y,"batchingTexture"),ft.setValue(B,"batchingTexture",Y._matricesTexture,We),ft.setOptional(B,Y,"batchingIdTexture"),ft.setValue(B,"batchingIdTexture",Y._indirectTexture,We),ft.setOptional(B,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ft.setValue(B,"batchingColorTexture",Y._colorsTexture,We));let Fi=Z.morphAttributes;if((Fi.position!==void 0||Fi.normal!==void 0||Fi.color!==void 0)&&te.update(Y,Z,li),(Tn||Le.receiveShadow!==Y.receiveShadow)&&(Le.receiveShadow=Y.receiveShadow,ft.setValue(B,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&z.environment!==null&&(ri.envMapIntensity.value=z.environmentIntensity),ri.dfgLUT!==void 0&&(ri.dfgLUT.value=zx()),Tn){if(ft.setValue(B,"toneMappingExposure",T.toneMappingExposure),Le.needsLights&&Kd(ri,jn),Me&&q.fog===!0&&de.refreshFogUniforms(ri,Me),de.refreshMaterialUniforms(ri,q,ce,Ce,A.state.transmissionRenderTarget[b.id]),Le.needsLights&&Le.numLightProbeGrids>0){let zt=_,ti=0;for(let dn of A.state.lightProbeGridArray)dn.texture!==null&&(zt.textures[ti]=dn.texture,zt.min[ti]=dn.boundingBox.min,zt.max[ti]=dn.boundingBox.max,zt.resolution[ti]=dn.resolution,ti++);for(let dn in zt)zt[dn].length=ti;ri.probesSH.value=zt.textures,ri.probesMin.value=zt.min,ri.probesMax.value=zt.max,ri.probesResolution.value=zt.resolution}Ks.upload(B,wh(Le),ri,We)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ks.upload(B,wh(Le),ri,We),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ft.setValue(B,"center",Y.center),ft.setValue(B,"modelViewMatrix",Y.modelViewMatrix),ft.setValue(B,"normalMatrix",Y.normalMatrix),ft.setValue(B,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){let zt=q.uniformsGroups;for(let ti=0,dn=zt.length;ti<dn;ti++){let Rh=zt[ti];Be.update(Rh,li),Be.bind(Rh,li)}}return li}function Kd(b,z){b.ambientLightColor.needsUpdate=z,b.lightProbe.needsUpdate=z,b.sunLights.needsUpdate=z,b.sunLightShadows.needsUpdate=z,b.directionalLights.needsUpdate=z,b.directionalLightShadows.needsUpdate=z,b.pointLights.needsUpdate=z,b.pointLightShadows.needsUpdate=z,b.spotLights.needsUpdate=z,b.spotLightShadows.needsUpdate=z,b.rectAreaLights.needsUpdate=z,b.hemisphereLights.needsUpdate=z}function Jd(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(b,z,Z){let q=ze.get(b);q.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ze.get(b.texture).__webglTexture=z,ze.get(b.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Z,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,z){let Z=ze.get(b);Z.__webglFramebuffer=z,Z.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(b,z=0,Z=0){se=b,G=z,V=Z;let q=null,Y=!1,Me=!1;if(b){let _e=ze.get(b);if(_e.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(B.FRAMEBUFFER,_e.__webglFramebuffer),k.copy(b.viewport),Q.copy(b.scissor),re=b.scissorTest,xe.viewport(k),xe.scissor(Q),xe.setScissorTest(re),I=-1;return}else if(_e.__webglFramebuffer===void 0)We.setupRenderTarget(b);else if(_e.__hasExternalTextures)We.rebindTextures(b,ze.get(b.texture).__webglTexture,ze.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let je=b.depthTexture;if(_e.__boundDepthTexture!==je){if(je!==null&&ze.has(je)&&(b.width!==je.image.width||b.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(b)}}let Ae=b.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(Me=!0);let Ue=ze.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ue[z])?q=Ue[z][Z]:q=Ue[z],Y=!0):b.samples>0&&We.useMultisampledRTT(b)===!1?q=ze.get(b).__webglMultisampledFramebuffer:Array.isArray(Ue)?q=Ue[Z]:q=Ue,k.copy(b.viewport),Q.copy(b.scissor),re=b.scissorTest}else k.copy(Ne).multiplyScalar(ce).floor(),Q.copy($).multiplyScalar(ce).floor(),re=be;if(Z!==0&&(q=F),xe.bindFramebuffer(B.FRAMEBUFFER,q)&&xe.drawBuffers(b,q),xe.viewport(k),xe.scissor(Q),xe.setScissorTest(re),Y){let _e=ze.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+z,_e.__webglTexture,Z)}else if(Me){let _e=z;for(let Ae=0;Ae<b.textures.length;Ae++){let Ue=ze.get(b.textures[Ae]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ae,Ue.__webglTexture,Z,_e)}}else if(b!==null&&Z!==0){let _e=ze.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,_e.__webglTexture,Z)}I=-1};function Ah(b){let z=ze.get(b);return(z.__readFormat!==b.format||z.__readType!==b.type)&&(z.__readFormat=b.format,z.__readType=b.type,z.__formatReadable=Tt.textureFormatReadable(b.format),z.__typeReadable=Tt.textureTypeReadable(b.type)),z}this.readRenderTargetPixels=function(b,z,Z,q,Y,Me,Ie,_e=0){if(!(b&&b.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=ze.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ae=Ae[Ie],Array.isArray(Ae)&&(Ae=Ae[0])),Ae){xe.bindFramebuffer(B.FRAMEBUFFER,Ae);try{let Ue=b.textures[_e],je=Ue.format,ot=Ue.type;b.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+_e);let De=Ah(Ue);if(De.__formatReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=b.width-q&&Z>=0&&Z<=b.height-Y&&B.readPixels(z,Z,q,Y,pe.convert(je),pe.convert(ot),Me)}finally{let Ue=se!==null?ze.get(se).__webglFramebuffer:null;xe.bindFramebuffer(B.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(b,z,Z,q,Y,Me,Ie,_e=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=ze.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ae=Ae[Ie],Array.isArray(Ae)&&(Ae=Ae[0])),Ae)if(z>=0&&z<=b.width-q&&Z>=0&&Z<=b.height-Y){xe.bindFramebuffer(B.FRAMEBUFFER,Ae);let Ue=b.textures[_e],je=Ue.format,ot=Ue.type;b.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+_e);let De=Ah(Ue);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,lt),B.bufferData(B.PIXEL_PACK_BUFFER,Me.byteLength,B.STREAM_READ),B.readPixels(z,Z,q,Y,pe.convert(je),pe.convert(ot),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Yt=se!==null?ze.get(se).__webglFramebuffer:null;xe.bindFramebuffer(B.FRAMEBUFFER,Yt);let Pt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Bu(B,Pt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,lt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Me),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(lt),B.deleteSync(Pt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,z=null,Z=0){let q=Math.pow(2,-Z),Y=Math.floor(b.image.width*q),Me=Math.floor(b.image.height*q),Ie=z!==null?z.x:0,_e=z!==null?z.y:0;We.setTexture2D(b,0),B.copyTexSubImage2D(B.TEXTURE_2D,Z,0,0,Ie,_e,Y,Me),xe.unbindTexture()},this.copyTextureToTexture=function(b,z,Z=null,q=null,Y=0,Me=0){let Ie,_e,Ae,Ue,je,ot,De,lt,Yt,Pt=b.isCompressedTexture?b.mipmaps[Me]:b.image;if(Z!==null)Ie=Z.max.x-Z.min.x,_e=Z.max.y-Z.min.y,Ae=Z.isBox3?Z.max.z-Z.min.z:1,Ue=Z.min.x,je=Z.min.y,ot=Z.isBox3?Z.min.z:0;else{let ft=Math.pow(2,-Y);Ie=Math.floor(Pt.width*ft),_e=Math.floor(Pt.height*ft),b.isDataArrayTexture?Ae=Pt.depth:b.isData3DTexture?Ae=Math.floor(Pt.depth*ft):Ae=1,Ue=0,je=0,ot=0}q!==null?(De=q.x,lt=q.y,Yt=q.z):(De=0,lt=0,Yt=0);let Ct=pe.convert(z.format),oi=pe.convert(z.type),Le;z.isData3DTexture?(We.setTexture3D(z,0),Le=B.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(We.setTexture2DArray(z,0),Le=B.TEXTURE_2D_ARRAY):(We.setTexture2D(z,0),Le=B.TEXTURE_2D),xe.activeTexture(B.TEXTURE0),xe.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,z.flipY),xe.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),xe.pixelStorei(B.UNPACK_ALIGNMENT,z.unpackAlignment);let fi=xe.getParameter(B.UNPACK_ROW_LENGTH),_t=xe.getParameter(B.UNPACK_IMAGE_HEIGHT),Jn=xe.getParameter(B.UNPACK_SKIP_PIXELS),li=xe.getParameter(B.UNPACK_SKIP_ROWS),da=xe.getParameter(B.UNPACK_SKIP_IMAGES);xe.pixelStorei(B.UNPACK_ROW_LENGTH,Pt.width),xe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Pt.height),xe.pixelStorei(B.UNPACK_SKIP_PIXELS,Ue),xe.pixelStorei(B.UNPACK_SKIP_ROWS,je),xe.pixelStorei(B.UNPACK_SKIP_IMAGES,ot);let Tn=b.isDataArrayTexture||b.isData3DTexture,jn=z.isDataArrayTexture||z.isData3DTexture;if(b.isDepthTexture){let ft=ze.get(b),ri=ze.get(z),Fi=ze.get(ft.__renderTarget),zt=ze.get(ri.__renderTarget);xe.bindFramebuffer(B.READ_FRAMEBUFFER,Fi.__webglFramebuffer),xe.bindFramebuffer(B.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let ti=0;ti<Ae;ti++)Tn&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ze.get(b).__webglTexture,Y,ot+ti),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ze.get(z).__webglTexture,Me,Yt+ti)),B.blitFramebuffer(Ue,je,Ue+Ie,je+_e,De,lt,De+Ie,lt+_e,B.DEPTH_BUFFER_BIT,B.NEAREST);xe.bindFramebuffer(B.READ_FRAMEBUFFER,null),xe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Y!==0||b.isRenderTargetTexture||ze.has(b)){let ft=ze.get(b),ri=ze.get(z);xe.bindFramebuffer(B.READ_FRAMEBUFFER,C),xe.bindFramebuffer(B.DRAW_FRAMEBUFFER,H);for(let Fi=0;Fi<Ae;Fi++)Tn?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ft.__webglTexture,Y,ot+Fi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ft.__webglTexture,Y),jn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ri.__webglTexture,Me,Yt+Fi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ri.__webglTexture,Me),Y!==0?B.blitFramebuffer(Ue,je,Ue+Ie,je+_e,De,lt,De+Ie,lt+_e,B.COLOR_BUFFER_BIT,B.NEAREST):jn?B.copyTexSubImage3D(Le,Me,De,lt,Yt+Fi,Ue,je,Ie,_e):B.copyTexSubImage2D(Le,Me,De,lt,Ue,je,Ie,_e);xe.bindFramebuffer(B.READ_FRAMEBUFFER,null),xe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else jn?b.isDataTexture||b.isData3DTexture?B.texSubImage3D(Le,Me,De,lt,Yt,Ie,_e,Ae,Ct,oi,Pt.data):z.isCompressedArrayTexture?B.compressedTexSubImage3D(Le,Me,De,lt,Yt,Ie,_e,Ae,Ct,Pt.data):B.texSubImage3D(Le,Me,De,lt,Yt,Ie,_e,Ae,Ct,oi,Pt):b.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Me,De,lt,Ie,_e,Ct,oi,Pt.data):b.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Me,De,lt,Pt.width,Pt.height,Ct,Pt.data):B.texSubImage2D(B.TEXTURE_2D,Me,De,lt,Ie,_e,Ct,oi,Pt);xe.pixelStorei(B.UNPACK_ROW_LENGTH,fi),xe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,_t),xe.pixelStorei(B.UNPACK_SKIP_PIXELS,Jn),xe.pixelStorei(B.UNPACK_SKIP_ROWS,li),xe.pixelStorei(B.UNPACK_SKIP_IMAGES,da),Me===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&B.generateMipmap(Le),xe.unbindTexture()},this.initRenderTarget=function(b){ze.get(b).__webglFramebuffer===void 0&&We.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?We.setTextureCube(b,0):b.isData3DTexture?We.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?We.setTexture2DArray(b,0):We.setTexture2D(b,0),xe.unbindTexture()},this.resetState=function(){G=0,V=0,se=null,xe.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};function ta(r){let e=r>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Yn(r,e,t=5,i=4){let n=ta(e),s=new Float32Array(r*r),a=1,o=0;for(let l=0;l<t;l++){let c=i<<l,h=new Float32Array(c*c);for(let u=0;u<h.length;u++)h[u]=n();for(let u=0;u<r;u++){let d=u/r*c,p=Math.floor(d),f=d-p,g=f*f*(3-2*f);for(let m=0;m<r;m++){let x=m/r*c,v=Math.floor(x),E=x-v,_=E*E*(3-2*E),w=h[p%c*c+v%c],A=h[p%c*c+(v+1)%c],y=h[(p+1)%c*c+v%c],M=h[(p+1)%c*c+(v+1)%c];s[u*r+m]+=a*((w*(1-_)+A*_)*(1-g)+(y*(1-_)+M*_)*g)}}o+=a,a*=.5}for(let l=0;l<s.length;l++)s[l]/=o;return s}function Ji(r){let e=document.createElement("canvas");return e.width=e.height=r,e}function bd(r,e,t){let i=Ji(e),n=i.getContext("2d"),s=n.createImageData(e,e);for(let a=0;a<e;a++)for(let o=0;o<e;o++){let l=r[a*e+(o-1+e)%e],c=r[a*e+(o+1)%e],h=r[(a-1+e)%e*e+o],u=r[(a+1)%e*e+o],d=(l-c)*t,p=(h-u)*t,f=1,g=Math.hypot(d,p,f),m=(a*e+o)*4;s.data[m]=(d/g*.5+.5)*255,s.data[m+1]=(p/g*.5+.5)*255,s.data[m+2]=(f/g*.5+.5)*255,s.data[m+3]=255}return n.putImageData(s,0,0),i}function Qs(r,e=!0,t=1){let i=new Ai(r);return i.wrapS=i.wrapT=Li,i.repeat.set(t,t),i.anisotropy=8,e&&(i.colorSpace=Ut),i}function ln(r,e,t,i=3){let n=Yn(r,e,6,4),s=Yn(r,e+99,4,16),a=Ji(r),o=Ji(r),l=a.getContext("2d"),c=o.getContext("2d"),h=l.createImageData(r,r),u=c.createImageData(r,r),d=new Float32Array(r*r),p=ta(e+7);for(let f=0;f<r;f++)for(let g=0;g<r;g++){let m=f*r+g,x=t(g/r,f/r,n[m],s[m],p);h.data[m*4]=x.c[0],h.data[m*4+1]=x.c[1],h.data[m*4+2]=x.c[2],h.data[m*4+3]=255;let v=Math.max(0,Math.min(255,x.r*255));u.data[m*4]=u.data[m*4+1]=u.data[m*4+2]=v,u.data[m*4+3]=255,d[m]=x.h}return l.putImageData(h,0,0),c.putImageData(u,0,0),{map:Qs(a),normalMap:Qs(bd(d,r,i),!1),roughnessMap:Qs(o,!1)}}var Bt=r=>Math.max(0,Math.min(255,r)),Ki=(r,e,t)=>r+(e-r)*t;function Ed(){let r={};return r.concrete=ln(256,11,(e,t,i,n,s)=>{let a=105+i*70+(n-.5)*25+(s()-.5)*14,o=Math.max(0,i-.62)*120;return{c:[Bt(a-o),Bt(a-o*.9),Bt(a+4-o)],r:.75+n*.2,h:i+n*.3}}),r.asphalt=ln(512,23,(e,t,i,n,s)=>{let a=s()*30,o=38+a+n*18,l=i>.56?1:i>.52?(i-.52)/.04:0,c=Ki(o,22,l);return{c:[Bt(c),Bt(c+1),Bt(c+5)],r:Ki(.55+n*.2,.04,l),h:(1-l)*(a/30)*.6}},2.5),r.drywall=ln(256,31,(e,t,i,n,s)=>{let a=t>.72,o=a?[70,74,72]:[176,172,160],l=(i-.5)*30+(s()-.5)*6,c=a?0:Math.max(0,t-.45)*25*i;return o=o.map(h=>Bt(h+l-c)),Math.abs(t-.72)<.008&&(o=[40,40,40]),{c:o,r:a?.5:.85,h:i*.4+(Math.abs(t-.72)<.01?1:0)}},2),r.brick=ln(256,47,(e,t,i,n,s)=>{let l=Math.floor(t*12),c=l%2?.5/6:0,h=(e+c)*6%1,u=t*12%1,d=h<.05||u<.09,p=Math.floor((e+c)*6)*31+l*17,f=(Math.sin(p*12.9898)*43758.5453%1+1)%1,g=d?[92,88,82]:[Ki(110,150,f),Ki(48,66,f),Ki(36,46,f)];return g=g.map(m=>Bt(m+(i-.5)*40+(s()-.5)*10)),{c:g,r:d?.95:.8,h:d?0:.6+n*.4}},4),r.wood=ln(256,59,(e,t,i,n,s)=>{let o=Math.floor(e*5),l=e*5%1,c=(Math.sin(o*78.233)*43758.5453%1+1)%1,h=Math.sin(t*40+i*8+o*3)*.5+.5,u=[Ki(96,140,c)+h*22,Ki(62,90,c)+h*14,Ki(38,52,c)+h*8];return(l<.025||(t+o*.37)%1<.008)&&(u=[30,22,16]),u=u.map(d=>Bt(d+(s()-.5)*8)),{c:u,r:.42+h*.2,h:l<.025?0:.5+h*.3}},2),r.tiles=ln(256,71,(e,t,i,n,s)=>{let o=e*4%1,l=t*4%1,c=o<.04||l<.04,h=(Math.floor(e*4)+Math.floor(t*4))%2,u=c?[70,70,66]:h?[196,194,186]:[150,160,158];return u=u.map(d=>Bt(d+(i-.5)*30)),{c:u,r:c?.9:.18+n*.15,h:c?0:1}},4),r.marble=ln(512,83,(e,t,i,n,s)=>{let a=Math.abs(Math.sin((e+t)*9+i*14+n*3)),o=Math.pow(1-a,18),l=4,c=e*l%1<.006||t*l%1<.006,h=34+i*20,u=[h+o*90,h+o*86,h+4+o*80];return c&&(u=[18,18,18]),{c:u.map(Bt),r:.08+n*.08,h:c?0:1}},1),r.carpet=ln(256,97,(e,t,i,n,s)=>{let a=s(),o=52+a*26+i*14;return{c:[Bt(o*.55),Bt(o*.62),Bt(o*.85)],r:.98,h:a}},1.5),r.container=ln(256,113,(e,t,i,n,s)=>{let a=Math.sin(e*Math.PI*24),o=Math.max(0,i-.55)*4;return{c:[Ki(255,120,o)*.55+a*10,Ki(255,60,o)*.18+a*6,Ki(255,30,o)*.12].map(c=>Bt(c+(n-.5)*20)),r:.5+o*.4,h:a*.5+.5}},4),r.crate=ln(256,131,(e,t,i,n,s)=>{let l=t*4%1<.04,c=Math.sin(e*60+i*10)*.5+.5;return{c:(l?[28,20,12]:[130+c*30,96+c*22,58+c*10]).map(u=>Bt(u+(i-.5)*40)),r:.85,h:l?0:.6+c*.4}},3),r.camoTan=ih(141,[[120,104,78],[92,80,60],[140,124,96],[70,62,48]]),r.camoBlack=ih(151,[[40,42,44],[58,60,62],[30,30,32],[72,74,70]]),r.camoGreen=ih(161,[[74,82,60],[56,62,46],[96,100,76],[44,46,36]]),r.sky=(()=>{let e=Ji(512),t=e.getContext("2d"),i=t.createLinearGradient(0,0,0,512);i.addColorStop(0,"#05070c"),i.addColorStop(.45,"#0b1220"),i.addColorStop(.75,"#1c2430"),i.addColorStop(1,"#2b2a2c"),t.fillStyle=i,t.fillRect(0,0,512,512);let n=new Ai(e);return n.colorSpace=Ut,n})(),r.flash=nh([[0,"rgba(255,250,220,1)"],[.25,"rgba(255,200,90,0.9)"],[.6,"rgba(255,120,20,0.25)"],[1,"rgba(0,0,0,0)"]],!0),r.smoke=Bx(),r.glow=nh([[0,"rgba(255,255,255,1)"],[.3,"rgba(255,255,255,0.35)"],[1,"rgba(255,255,255,0)"]]),r.bulletHole=kx(),r.blood=Hx(),r.scorch=nh([[0,"rgba(0,0,0,0.95)"],[.5,"rgba(10,8,6,0.7)"],[1,"rgba(0,0,0,0)"]]),r.screen=Gx(),r}function ih(r,e){let i=Yn(256,r,4,3),n=Yn(256,r+5,4,5),s=Ji(256),a=s.getContext("2d"),o=a.createImageData(256,256),l=ta(r);for(let c=0;c<256*256;c++){let h=0;i[c]>.55&&(h=1),n[c]>.58&&(h=2),i[c]<.38&&n[c]<.45&&(h=3);let u=e[h],d=(l()-.5)*12;o.data[c*4]=Bt(u[0]+d),o.data[c*4+1]=Bt(u[1]+d),o.data[c*4+2]=Bt(u[2]+d),o.data[c*4+3]=255}return a.putImageData(o,0,0),Qs(s,!0,2)}function nh(r,e=!1){let t=Ji(128),i=t.getContext("2d"),n=i.createRadialGradient(64,64,0,64,64,64);for(let[a,o]of r)n.addColorStop(a,o);if(i.fillStyle=n,i.fillRect(0,0,128,128),e){i.globalCompositeOperation="lighter";for(let a=0;a<6;a++){i.save(),i.translate(64,64),i.rotate(a/6*Math.PI*2+.3);let o=i.createLinearGradient(0,0,64,0);o.addColorStop(0,"rgba(255,220,150,0.9)"),o.addColorStop(1,"rgba(255,120,0,0)"),i.fillStyle=o,i.beginPath(),i.moveTo(0,-6),i.lineTo(60,0),i.lineTo(0,6),i.fill(),i.restore()}}let s=new Ai(t);return s.colorSpace=Ut,s}function Bx(){let e=Yn(128,777,5,4),t=Ji(128),i=t.getContext("2d"),n=i.createImageData(128,128);for(let a=0;a<128;a++)for(let o=0;o<128;o++){let l=a*128+o,c=Math.hypot(o-64,a-64)/64,h=Math.max(0,1-c)**1.5*(.4+e[l]*.9);n.data[l*4]=n.data[l*4+1]=n.data[l*4+2]=200+e[l]*55,n.data[l*4+3]=Bt(h*255)}i.putImageData(n,0,0);let s=new Ai(t);return s.colorSpace=Ut,s}function kx(){let r=Ji(64),e=r.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(0,0,0,1)"),t.addColorStop(.18,"rgba(10,10,10,1)"),t.addColorStop(.3,"rgba(60,55,50,0.8)"),t.addColorStop(.6,"rgba(40,35,30,0.25)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),e.strokeStyle="rgba(20,20,20,0.6)";for(let n=0;n<7;n++){let s=Math.random()*Math.PI*2;e.beginPath(),e.moveTo(32,32),e.lineTo(32+Math.cos(s)*(12+Math.random()*14),32+Math.sin(s)*(12+Math.random()*14)),e.stroke()}let i=new Ai(r);return i.colorSpace=Ut,i}function Hx(){let r=Ji(128),e=r.getContext("2d"),t=ta(5);for(let n=0;n<40;n++){let s=t()*Math.PI*2,a=t()*50;e.fillStyle=`rgba(${70+t()*40},0,0,${.5+t()*.5})`,e.beginPath(),e.arc(64+Math.cos(s)*a*t(),64+Math.sin(s)*a*t(),2+t()*14*(1-a/60),0,Math.PI*2),e.fill()}let i=new Ai(r);return i.colorSpace=Ut,i}function Gx(){let r=Ji(128),e=r.getContext("2d");e.fillStyle="#021a12",e.fillRect(0,0,128,128),e.fillStyle="#29ff9a",e.font="9px monospace";for(let i=0;i<14;i++)e.fillText(Math.random().toString(16).slice(2,18),4,10+i*9);let t=new Ai(r);return t.colorSpace=Ut,t}var sh=new Map;function rh(r,e,t=1){let i=r+JSON.stringify(e)+t;if(sh.has(i))return sh.get(i);let n=256,s=Yn(n,t,4,3),a=Yn(n,t+5,4,5),o=Yn(n,t+11,3,8),l=Ji(n),c=l.getContext("2d"),h=c.createImageData(n,n),u=new Float32Array(n*n),d=ta(t),p=[];if(r==="flecktarn")for(let g=0;g<520;g++)p.push([d()*n,d()*n,2+d()*5,1+Math.floor(d()*3)]);for(let g=0;g<n;g++)for(let m=0;m<n;m++){let x=g*n+m,v=0;if(r==="multicam")s[x]>.53&&(v=1),a[x]>.6&&(v=2),o[x]>.66&&s[x]<.5&&(v=3);else if(r==="woodland"){let y=s[x]*.7+o[x]*.3;v=y>.6?1:y<.4?2:0,a[x]>.63&&(v=3)}else if(r==="tiger"){let y=Math.sin(g/n*Math.PI*22+s[x]*12+m/n*4*Math.PI);v=y>.55?1:0,y>.8&&a[x]>.5&&(v=3),y<-.85&&(v=2)}else if(r==="digital"||r==="urban"){let y=r==="digital"?6:10,M=Math.floor(g/y)*y*n+Math.floor(m/y)*y;v=s[M]>.56?1:a[M]>.58?2:s[M]<.4&&o[M]>.5?3:0}else r==="arctic"?(v=s[x]>.6?1:a[x]>.62?3:0,o[x]>.7&&(v=2)):r==="flecktarn"&&(v=s[x]>.62?2:0);if(r==="flecktarn")for(let y of p){let M=Math.min(Math.abs(m-y[0]),n-Math.abs(m-y[0])),P=Math.min(Math.abs(g-y[1]),n-Math.abs(g-y[1]));if(M*M+P*P<y[2]*y[2]*(.7+o[x]*.6)){v=y[3];break}}let E=e[v],_=Math.sin(m*Math.PI)*Math.sin(g*Math.PI*1+1.57)*.5+.5,w=m%16===0||g%16===0?1:0,A=(d()-.5)*10+(_-.5)*10-w*6+(o[x]-.5)*18;h.data[x*4]=Bt(E[0]+A),h.data[x*4+1]=Bt(E[1]+A),h.data[x*4+2]=Bt(E[2]+A),h.data[x*4+3]=255,u[x]=_*.4+w*.5+o[x]*.3}c.putImageData(h,0,0);let f={map:Qs(l,!0,2),normalMap:Qs(bd(u,n,2.2),!1,2)};return sh.set(i,f),f}function dl(r,e=!1){let t=r[0].index!==null,i=new Set(Object.keys(r[0].attributes)),n=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,l=new It;l.morphTargetsRelative=o;let c=0;for(let h=0;h<r.length;++h){let u=r[h],d=0,p=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[f].length!==r[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<r.length;++d){let p=r[d].index;for(let f=0;f<p.count;++f)u.push(p.getX(f)+h);h+=r[d].attributes.position.count}l.setIndex(u)}for(let h in s){let u=wd(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let g=0;g<a[h].length;++g)p.push(a[h][g][d]);let f=wd(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(f)}}}return l}function wd(r){let e,t,i,n=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let a=new e(s),o=new Vt(a,t,i),l=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,p=h.count;d<p;d++)for(let f=0;f<t;f++){let g=h.getComponent(d,f);o.setComponent(d+u,f,g)}}else a.set(h.array,l);l+=h.count*t}return n!==void 0&&(o.gpuType=n),o}var ne={OUT:0,FLOOR:1,HARD:2,SOFT:3,BARRICADE:4,WINDOW:5,PROP:6,REINF:8,RUBBLE:9,WINOPEN:10,BOUND:11},ut=46,Mi=35,gt=3.2,fl=[{name:"Garagem",x0:6,z0:4,x1:14,z1:11,floor:"concrete",light:16761466,li:30},{name:"Cativeiro",x0:16,z0:4,x1:26,z1:11,floor:"wood",light:16751184,li:0},{name:"Escrit\xF3rio",x0:28,z0:4,x1:37,z1:11,floor:"carpet",light:12572927,li:28},{name:"Corredor",x0:6,z0:13,x1:37,z1:14,floor:"wood",light:14217471,li:0},{name:"Dep\xF3sito",x0:6,z0:16,x1:14,z1:23,floor:"concrete",light:16767392,li:20},{name:"Recep\xE7\xE3o",x0:16,z0:16,x1:26,z1:23,floor:"marble",light:16769720,li:34},{name:"Cozinha",x0:28,z0:16,x1:37,z1:23,floor:"tiles",light:15269876,li:30}],Rt={hostage:{x:21.5,z:7.5},extraction:{x0:1,z0:29,x1:5,z1:33},attackSpawn:[[20.5,31.5],[22.5,31.5],[24.5,31.5],[21.5,32.8],[23.5,32.8]],defendSpawn:[[19.5,9.5],[23.5,9.5],[19.5,5.5],[24.5,6.5],[21.5,10.5]],anchors:[[17.2,10.6,1,.2],[25.6,4.8,-1,.6],[33.5,10.5,0,1],[11.5,5.5,-1,.3],[21.5,17,0,1],[26,10.8,-.3,1],[16.8,4.8,1,.6],[30,22,0,-1],[8.5,22,1,-.5]],entries:[{name:"Porta principal",out:[21.5,26.5],in:[21.5,22]},{name:"Port\xE3o da garagem",out:[3,8.5],in:[7.5,8.5]},{name:"Porta da cozinha",out:[40.5,19.5],in:[36.5,19.5]},{name:"Janela do dep\xF3sito",out:[10.5,26.5],in:[10.5,22.5]},{name:"Janela do escrit\xF3rio",out:[41,7.5],in:[36.5,7.5]},{name:"Corredor oeste",out:[3,14],in:[7,14]}],breachWall:{x:15,z:7}},pl=class{constructor(){this.type=new Uint8Array(ut*Mi),this.h=new Float32Array(ut*Mi),this.hp=new Float32Array(ut*Mi),this.roof=new Uint8Array(ut*Mi),this.meshes=new Map,this.layout(),this.orig={type:this.type.slice(),h:this.h.slice(),hp:this.hp.slice()}}reset(){for(let e=0;e<this.type.length;e++){if(this.type[e]===this.orig.type[e]&&this.hp[e]===this.orig.hp[e])continue;let t=this.meshes.get(e);t&&(t.isMesh?(t.visible=!0,t.material=this.softMats):(t.planks.visible=!0,t.planks.children.forEach(i=>{i.visible=!0})))}this.type.set(this.orig.type),this.h.set(this.orig.h),this.hp.set(this.orig.hp),this.ceilingGroup&&(this.ceilingGroup.visible=!0)}idx(e,t){return t*ut+e}inb(e,t){return e>=0&&t>=0&&e<ut&&t<Mi}get(e,t){return this.inb(e,t)?this.type[t*ut+e]:ne.BOUND}set(e,t,i,n){let s=this.idx(e,t);this.type[s]=i,this.h[s]=n!==void 0?n:{[ne.HARD]:gt,[ne.SOFT]:gt,[ne.REINF]:gt,[ne.BARRICADE]:gt,[ne.WINDOW]:gt,[ne.BOUND]:4.5,[ne.WINOPEN]:.9}[i]||0,(i===ne.BARRICADE||i===ne.WINDOW)&&(this.hp[s]=i===ne.BARRICADE?260:120),i===ne.SOFT&&(this.hp[s]=1)}rect(e,t,i,n,s,a){for(let o=t;o<=n;o++)for(let l=e;l<=i;l++)this.set(l,o,s,a)}layout(){this.rect(0,0,ut-1,Mi-1,ne.OUT);for(let t=0;t<ut;t++)this.set(t,0,ne.BOUND),this.set(t,Mi-1,ne.BOUND);for(let t=0;t<Mi;t++)this.set(0,t,ne.BOUND),this.set(ut-1,t,ne.BOUND);this.rect(5,3,38,24,ne.FLOOR);for(let t=5;t<=38;t++)this.set(t,3,ne.HARD),this.set(t,24,ne.HARD);for(let t=3;t<=24;t++)this.set(5,t,ne.HARD),this.set(38,t,ne.HARD);for(let t=3;t<=24;t++)for(let i=5;i<=38;i++)this.roof[this.idx(i,t)]=1;for(let t=6;t<=37;t++)this.set(t,12,ne.SOFT),this.set(t,15,ne.SOFT);for(let t=4;t<=11;t++)this.set(15,t,ne.SOFT),this.set(27,t,ne.SOFT);for(let t=16;t<=23;t++)this.set(15,t,ne.SOFT),this.set(27,t,ne.SOFT);for(let[t,i]of[[15,12],[15,15],[27,12],[27,15]])this.set(t,i,ne.HARD);for(let t=17;t<=25;t++)this.set(t,3,ne.SOFT);for(let t=5;t<=10;t++)this.set(38,t,ne.SOFT);this.set(21,24,ne.BARRICADE),this.set(22,24,ne.BARRICADE);for(let t=7;t<=9;t++)this.set(5,t,ne.BARRICADE);this.set(38,19,ne.BARRICADE),this.set(5,13,ne.BARRICADE),this.set(5,14,ne.BARRICADE),this.set(38,14,ne.BARRICADE);for(let[t,i]of[[10,24],[32,3],[38,7],[17,24],[25,24],[33,24],[10,3],[21,3]])this.set(t,i,ne.WINDOW);for(let[t,i]of[[10,12],[32,12],[10,15],[18,15],[24,15],[32,15],[15,19],[27,18],[27,8]])this.set(t,i,ne.FLOOR);this.set(21,12,ne.BARRICADE),this.set(22,12,ne.BARRICADE),this.props=[];let e=(t,i,n,s,a,o)=>{this.rect(t,i,n,s,ne.PROP,a),this.props.push({x0:t,z0:i,x1:n,z1:s,h:a,kind:o})};e(8,6,10,9,1.45,"car"),e(12,5,13,5,1,"crate"),e(13,10,13,10,1,"crate"),e(18,5,18,6,1,"crate"),e(25,10,25,10,1,"crate"),e(23,5,24,5,.8,"table"),e(30,6,31,6,2.1,"rack"),e(34,6,35,6,2.1,"rack"),e(30,9,31,9,.8,"desk"),e(34,9,35,9,.8,"desk"),e(8,17,8,20,2.2,"shelf"),e(12,17,12,21,2.2,"shelf"),e(7,22,8,22,1,"crate"),e(19,18,23,18,1.1,"counter"),e(17,21,17,21,gt,"pillar"),e(25,21,25,21,gt,"pillar"),e(23,22,24,22,.8,"sofa"),e(29,16,34,16,1,"kitchen"),e(31,20,33,20,1,"kitchen"),e(12,28,14,29,2.4,"van"),e(30,29,32,30,2.4,"van"),e(18,27,18,27,1,"barrier"),e(25,27,25,27,1,"barrier"),e(8,26,8,26,1,"barrier"),e(36,27,36,27,1,"barrier"),e(2,10,3,11,1.5,"dumpster"),e(41,16,41,17,1.5,"dumpster"),e(41,26,42,26,1,"crate"),e(6,30,6,30,1,"barrier")}isWalk(e,t){let i=this.get(e,t);return i===ne.OUT||i===ne.FLOOR||i===ne.RUBBLE||i===ne.WINOPEN}isBlockingAt(e,t){return!this.isWalk(Math.floor(e),Math.floor(t))}roomAt(e,t){for(let i of fl)if(e>=i.x0&&e<i.x1+1&&t>=i.z0&&t<i.z1+1)return i.name;return this.roof[this.idx(Math.floor(e)|0,Math.floor(t)|0)]?"Interior":"Exterior"}inExtraction(e,t){let i=Rt.extraction;return e>=i.x0&&e<=i.x1+1&&t>=i.z0&&t<=i.z1+1}collide(e,t,i){let n=Math.floor(e),s=Math.floor(t);for(let a=s-1;a<=s+1;a++)for(let o=n-1;o<=n+1;o++){if(this.isWalk(o,a))continue;let l=Math.max(o,Math.min(e,o+1)),c=Math.max(a,Math.min(t,a+1)),h=e-l,u=t-c,d=h*h+u*u;if(d<i*i){let p=Math.sqrt(d)||1e-4;if(d===0){e+=.01;continue}e=l+h/p*i,t=c+u/p*i}}return[e,t]}ray(e,t,i,n,s,a,o,l){let c=Math.hypot(n,a),h=Math.floor(e),u=Math.floor(i),d=n>0?1:-1,p=a>0?1:-1,f=Math.abs(n)>1e-9?Math.abs(1/n):1/0,g=Math.abs(a)>1e-9?Math.abs(1/a):1/0,m=Math.abs(n)>1e-9?(n>0?h+1-e:e-h)*f:1/0,x=Math.abs(a)>1e-9?(a>0?u+1-i:i-u)*g:1/0,v=0,E=-1;for(let _=0;_<200;_++){let w=Math.min(m,x,o),A=this.inb(h,u)?u*ut+h:-1,y=A<0?5:this.h[A],M=t+s*v,P=t+s*w;if(s<0&&P<=0){let T=-t/s;if(y<=0||l&&l(h,u))return this._hit(T,e,t,i,n,s,a,0,1,0,h,u,"floor")}if(A>=0&&this.roof[A]&&s>0&&P>=gt){let T=(gt-t)/s;if(T>=v)return this._hit(T,e,t,i,n,s,a,0,-1,0,h,u,"ceiling")}if(y>0&&!(l&&l(h,u))){if(M<y&&E>=0)return this._hit(v,e,t,i,n,s,a,E===0?-d:0,0,E===1?-p:0,h,u,"wall");if(E<0&&M<y)return this._hit(0,e,t,i,n,s,a,0,1,0,h,u,"wall");if(P<y&&s<0){let T=(y-t)/s;return this._hit(T,e,t,i,n,s,a,0,1,0,h,u,"wall")}}if(w>=o||(v=w,m<x?(h+=d,m+=f,E=0):(u+=p,x+=g,E=1),c<1e-6))break}if(s<0){let _=-t/s;if(_<o)return this._hit(_,e,t,i,n,s,a,0,1,0,h,u,"floor")}return null}_hit(e,t,i,n,s,a,o,l,c,h,u,d,p){return{t:e,x:t+s*e,y:i+a*e,z:n+o*e,nx:l,ny:c,nz:h,cx:u,cz:d,kind:p,type:this.get(u,d)}}los(e,t,i,n,s,a){let o=n-e,l=s-t,c=a-i,h=Math.hypot(o,l,c);if(h<.01)return!0;let u=this.ray(e,t,i,o/h,l/h,c/h,h);return!u||u.t>=h-.05}walkable(e,t,i,n,s=.3){let a=Math.hypot(i-e,n-t),o=Math.ceil(a/.25);for(let l=0;l<=o;l++){let c=l/o,h=e+(i-e)*c,u=t+(n-t)*c;for(let[d,p]of[[s,0],[-s,0],[0,s],[0,-s],[s*.7,s*.7],[-s*.7,s*.7],[s*.7,-s*.7],[-s*.7,-s*.7]])if(!this.isWalk(Math.floor(h+d),Math.floor(u+p)))return!1}return!0}path(e,t,i,n,s={}){let a=this.idx(Math.floor(e),Math.floor(t)),o=this.idx(Math.floor(i),Math.floor(n));if(!this.passCost(o%ut,o/ut|0,s)){let y=-1,M=1e9,P=Math.floor(i),T=Math.floor(n);for(let L=T-3;L<=T+3;L++)for(let D=P-3;D<=P+3;D++)if(this.inb(D,L)&&this.isWalk(D,L)){let F=(D-P)**2+(L-T)**2;F<M&&(M=F,y=this.idx(D,L))}if(y<0)return null;o=y}let l=ut*Mi,c=new Float32Array(l).fill(1/0),h=new Int32Array(l).fill(-1),u=new Uint8Array(l),d=[],p=(y,M)=>{d.push([M,y]);let P=d.length-1;for(;P>0;){let T=P-1>>1;if(d[T][0]<=d[P][0])break;[d[T],d[P]]=[d[P],d[T]],P=T}},f=()=>{let y=d[0],M=d.pop();if(d.length){d[0]=M;let P=0;for(;;){let T=2*P+1,L=T+1,D=P;if(T<d.length&&d[T][0]<d[D][0]&&(D=T),L<d.length&&d[L][0]<d[D][0]&&(D=L),D===P)break;[d[D],d[P]]=[d[P],d[D]],P=D}}return y},g=o%ut,m=o/ut|0;c[a]=0,p(a,0);let x=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]],v=!1;for(;d.length;){let[,y]=f();if(u[y])continue;if(u[y]=1,y===o){v=!0;break}let M=y%ut,P=y/ut|0;for(let[T,L,D]of x){let F=M+T,C=P+L;if(!this.inb(F,C))continue;let H=this.passCost(F,C,s);if(!H||T&&L&&(!this.isWalk(M+T,P)||!this.isWalk(M,P+L)))continue;let G=C*ut+F,V=c[y]+D*H;V<c[G]&&(c[G]=V,h[G]=y,p(G,V+Math.hypot(F-g,C-m)))}}if(!v)return null;let E=[];for(let y=o;y!==-1;y=h[y])E.push(y);E.reverse();let _=E.map(y=>({x:y%ut+.5,z:(y/ut|0)+.5,cell:y}));_.length&&(_[_.length-1]={x:i,z:n,cell:o},this.isWalk(Math.floor(i),Math.floor(n))||(_[_.length-1]={x:o%ut+.5,z:(o/ut|0)+.5,cell:o}));let w=[_[0]],A=0;for(;A<_.length-1;){let y=_.length-1;for(;y>A+1&&!(this.walkable(_[A].x,_[A].z,_[y].x,_[y].z,.32)&&!this.anyCost(_,A,y));)y--;w.push(_[y]),A=y}return w}anyCost(e,t,i){for(let n=t;n<=i;n++){let s=this.type[e[n].cell];if(s===ne.BARRICADE||s===ne.WINDOW||s===ne.SOFT)return!0}return!1}passCost(e,t,i){let n=this.get(e,t),s=0;return n===ne.OUT||n===ne.FLOOR||n===ne.RUBBLE?s=1:n===ne.WINOPEN?s=2.5:(n===ne.BARRICADE||n===ne.WINDOW)&&i.breakable?s=n===ne.WINDOW?7:5:n===ne.SOFT&&i.breachSoft&&(s=4),s&&i.danger&&(s+=i.danger(e,t)),s}build(e,t,i){this.group=new Ye,this.ceilingGroup=new Ye,e.add(this.group),e.add(this.ceilingGroup);let n=[],s=[],a=[],o=(f,g)=>this.inb(f,g)&&this.roof[this.idx(f,g)]&&this.isInteriorCell(f,g);for(let f=0;f<Mi;f++)for(let g=0;g<ut;g++){let m=this.get(g,f);if(m===ne.HARD&&this.emitCell(g,f,gt,o,n,s,!0),m===ne.BOUND){let x=new yt(1,4.5,1);x.translate(g+.5,2.25,f+.5),ji(x,2.6),a.push(x)}}let l=(f,g,m=!0)=>{if(!f.length)return null;let x=new le(dl(f),g);return x.castShadow=m,x.receiveShadow=!0,this.group.add(x),x};l(n,i.drywall),l(s,i.brick),l(a,i.container);for(let f=0;f<Mi;f++)for(let g=0;g<ut;g++){let m=this.get(g,f);m===ne.SOFT&&this.makeSoft(g,f,o,i),(m===ne.BARRICADE||m===ne.WINDOW)&&this.makeBarricade(g,f,i,o)}let c=new le(new At(ut,Mi),i.asphalt);c.rotation.x=-Math.PI/2,c.position.set(ut/2,0,Mi/2),c.receiveShadow=!0,i.asphalt.map.repeat.set(ut/6,Mi/6),i.asphalt.normalMap.repeat.copy(i.asphalt.map.repeat),i.asphalt.roughnessMap.repeat.copy(i.asphalt.map.repeat),this.group.add(c);let h=new le(new yt(36,.12,2),i.concrete);h.position.set(22,.06,26),h.receiveShadow=!0,ji(h.geometry,2);let u=new le(new At(34,22),i.concrete);u.rotation.x=-Math.PI/2,u.position.set(22,.004,14),u.receiveShadow=!0,this.group.add(u);for(let f of fl){let g=f.x1-f.x0+1,m=f.z1-f.z0+1,x=new At(g,m);x.rotateX(-Math.PI/2),x.translate(f.x0+g/2,.01,f.z0+m/2),ji(x,f.floor==="marble"?4:f.floor==="tiles"?2:2.5);let v=new le(x,i[f.floor]);v.receiveShadow=!0,this.group.add(v)}let d=new le(new At(34,22),i.ceiling);d.rotation.x=Math.PI/2,d.position.set(22,gt,14);let p=new le(new yt(34.4,.25,22.4),i.roof);p.position.set(22,gt+.14,14),p.castShadow=!0,this.ceilingGroup.add(d,p);for(let[f,g,m,x]of[[22,2.9,34.6,.3],[22,25.1,34.6,.3],[4.9,14,.3,22.6],[39.1,14,.3,22.6]]){let v=new le(new yt(m,.5,x),i.concrete);v.position.set(f,gt+.4,g),v.castShadow=!0,this.ceilingGroup.add(v)}return this.group}isInteriorCell(e,t){return e>5&&e<38&&t>3&&t<24}emitCell(e,t,i,n,s,a){let o=[[1,0],[-1,0],[0,1],[0,-1]];for(let[c,h]of o){let u=this.get(e+c,t+h);if(u===ne.HARD||u===ne.BOUND)continue;let d=new At(1,i),p=Math.atan2(c,h);d.rotateY(p),d.translate(e+.5+c*.5,i/2,t+.5+h*.5),ji(d,3.2,!0),(n(e+c,t+h)?s:a).push(d)}let l=new At(1,1);l.rotateX(-Math.PI/2),l.translate(e+.5,i,t+.5),ji(l,3.2),a.push(l)}makeSoft(e,t,i,n){let s=[[],[]],a=[[1,0],[-1,0],[0,1],[0,-1]];for(let[p,f]of a){let g=this.get(e+p,t+f);if(g===ne.HARD||g===ne.BOUND)continue;let m=new At(1,gt);m.rotateY(Math.atan2(p,f)),m.translate(e+.5+p*.5,gt/2,t+.5+f*.5),ji(m,3.2,!0),s[i(e+p,t+f)?0:1].push(m)}let o=new At(1,1);o.rotateX(-Math.PI/2),o.translate(e+.5,gt,t+.5),ji(o,3.2),s[1].push(o);let l=[],c=[],h=0;for(let p=0;p<2;p++){if(!s[p].length)continue;let f=dl(s[p]);l.push(f),c.push([h,f.index.count,p]),h+=f.index.count}let u=dl(l);u.clearGroups();for(let[p,f,g]of c)u.addGroup(p,f,g);this.softMats=[n.drywall,n.brick];let d=new le(u,this.softMats);d.castShadow=d.receiveShadow=!0,this.group.add(d),this.meshes.set(this.idx(e,t),d)}makeBarricade(e,t,i,n){let s=this.get(e,t),a=new Ye,l=this.get(e-1,t)!==ne.FLOOR&&this.get(e-1,t)!==ne.OUT&&this.get(e+1,t)!==ne.FLOOR&&this.get(e+1,t)!==ne.OUT?0:Math.PI/2,h=!n(e,t-1)||!n(e,t+1)||!n(e-1,t)||!n(e+1,t)?i.brick:i.drywall,u=s===ne.WINDOW?2.2:2.3,d=new le(new yt(1,gt-u,1),h);d.position.set(0,u+(gt-u)/2,0),ji(d.geometry,3.2),d.castShadow=!0,a.add(d);let p=new Ye;if(s===ne.WINDOW){let f=new le(new yt(1,.9,1),h);f.position.y=.45,f.castShadow=!0,ji(f.geometry,3.2),a.add(f);let g=new le(new yt(1,1.3,.03),i.glass);g.position.y=1.55,p.add(g);for(let m=0;m<3;m++){let x=new le(new yt(1.15,.16,.05),i.plank);x.position.set(0,1.15+m*.4,.08),x.rotation.z=(m-1)*.18+.05,x.castShadow=!0,p.add(x)}}else{for(let f=0;f<6;f++){let g=new le(new yt(1.12,.2,.06),i.plank);g.position.set(0,.25+f*.37,f%2?.06:-.06),g.rotation.z=Math.sin(e*7+t*3+f*11)*.14,g.castShadow=!0,p.add(g)}for(let f of[-1,1]){let g=new le(new yt(.12,2.3,.12),i.metalDark);g.position.set(f*.48,1.15,0),a.add(g)}}a.add(p),a.position.set(e+.5,0,t+.5),a.rotation.y=l,this.group.add(a),this.meshes.set(this.idx(e,t),{group:a,planks:p})}};function ji(r,e,t=!1){let i=r.attributes.position,n=r.attributes.normal,s=r.attributes.uv;for(let a=0;a<i.count;a++){let o=i.getX(a),l=i.getY(a),c=i.getZ(a),h=Math.abs(n.getX(a)),u=Math.abs(n.getY(a)),d,p;u>.5?(d=o/e,p=c/e):h>.5?(d=c/e,p=t?l/gt:l/e):(d=o/e,p=t?l/gt:l/e),s.setXY(a,d,p)}s.needsUpdate=!0}var vt=(r,e,t,i)=>new le(new yt(r,e,t),i),Zn=(r,e,t,i,n=12)=>new le(new Qe(r,e,t,n),i);function Td(r){let e={};return e.gunMetal=new Je({color:2763824,metalness:.8,roughness:.36}),e.gunPoly=new Je({color:3356220,metalness:.15,roughness:.62}),e.gunTan=new Je({color:9402970,metalness:.1,roughness:.7}),e.gunWorn=new Je({color:3816253,metalness:.9,roughness:.3}),e.glassLens=new Wi({color:2241348,metalness:0,roughness:.05,transmission:.2,transparent:!0,opacity:.35}),e.reticleRed=new at({color:16722458,transparent:!0,opacity:.95,depthWrite:!1}),e.reticleHolo=new at({color:16726831,transparent:!0,opacity:.9,depthWrite:!1,side:Gt}),e.light=new at({color:16774368}),e.skin=new Je({color:9068616,roughness:.6}),e.glove=new Je({color:1973790,roughness:.8}),e.boot=new Je({color:1578255,roughness:.7}),e.balaclava=new Je({color:1315860,roughness:.95}),e.camoTan=new Je({map:r.camoTan,roughness:.92}),e.camoBlack=new Je({map:r.camoBlack,roughness:.92}),e.camoGreen=new Je({map:r.camoGreen,roughness:.92}),e.plateTan=new Je({color:7036229,roughness:.85}),e.plateBlack=new Je({color:2303271,roughness:.85}),e.helmetTan=new Je({color:5984832,roughness:.6,metalness:.1}),e.helmetBlack=new Je({color:1908513,roughness:.55,metalness:.1}),e.visor=new Wi({color:1118481,metalness:.6,roughness:.05,clearcoat:1}),e.nvg=new Je({color:1381653,metalness:.6,roughness:.4}),e.jeans=new Je({color:2899546,roughness:.9}),e.shirt=new Je({color:13222578,roughness:.9}),e.burlap=new Je({color:9074003,roughness:1}),e.rope=new Je({color:10521184,roughness:1}),e}function ah(r,e,t,i={}){let n=e[r],s=new Ye,a=n.len,o=n.key==="SCAR"||r==="SCAR"?t.gunTan:t.gunPoly,l=new Et,c=new Et,h,u=(d,p,f,g,m=0,x=0,v=0)=>(d.position.set(p,f,g),d.rotation.set(m,x,v),d.castShadow=!0,s.add(d),d);if(n.type==="pistol")u(vt(.03,.032,.19,t.gunWorn),0,.05,-.06),u(vt(.028,.03,.17,t.gunPoly),0,.02,-.05),u(vt(.028,.11,.045,t.gunPoly),0,-.04,.02,.22),u(vt(.006,.01,.006,t.gunMetal),0,.071,-.145),u(vt(.02,.01,.006,t.gunMetal),0,.071,.025),u(vt(.022,.02,.03,t.gunPoly),0,0,-.02),h=u(vt(.022,.09,.035,t.gunMetal),0,-.05,.025,.22),l.position.set(0,.05,-.16),c.position.set(0,.077,0);else{let d=a*.36;u(vt(.05,.06,d,r==="SCAR"?t.gunTan:t.gunMetal),0,.03,-.02),u(vt(.044,.045,d*.8,o),0,-.02,0);for(let m=0;m<9;m++)u(vt(.03,.008,.012,t.gunMetal),0,.064,-.11+m*.022);let p=a*.3;if(n.type==="shotgun")u(Zn(.017,.017,a*.55,t.gunMetal),0,.035,-d/2-a*.27,Math.PI/2),u(Zn(.016,.016,a*.42,t.gunMetal),0,0,-d/2-a*.2,Math.PI/2),u(vt(.05,.05,.16,o),0,.005,-d/2-.12);else if(!n.bullpup){u(vt(.052,.056,p,r==="AK12"?t.gunPoly:o),0,.03,-d/2-p/2);for(let m=0;m<4;m++)u(vt(.054,.006,.03,t.gunMetal),0,.06,-d/2-.03-m*.06);u(Zn(.011,.011,a*.22,t.gunMetal),0,.035,-d/2-p-a*.1,Math.PI/2),u(Zn(.016,.014,.06,t.gunMetal,8),0,.035,-d/2-p-a*.22,Math.PI/2)}if(n.bullpup&&(u(vt(.06,.1,a*.9,t.gunPoly),0,0,-.02),u(vt(.05,.02,a*.6,t.gunMetal),0,.055,-.04),u(Zn(.01,.01,.08,t.gunMetal),0,.02,-a*.5,Math.PI/2)),u(vt(.035,.1,.045,t.gunPoly),0,-.07,.05,.3),u(vt(.03,.035,.05,t.gunPoly),0,-.035,0),n.bullpup||(r==="AK12"||r==="SAIGA"?(u(vt(.04,.07,.22,t.gunPoly),0,-.01,d/2+.12),u(vt(.045,.11,.03,t.gunPoly),0,-.02,d/2+.23)):r==="VECTOR"?(u(vt(.03,.04,.2,t.gunPoly),0,0,d/2+.1),u(vt(.04,.1,.03,t.gunPoly),0,-.02,d/2+.2)):(u(Zn(.015,.015,.16,t.gunMetal),0,.02,d/2+.08,Math.PI/2),u(vt(.045,.08,.15,r==="SCAR"?t.gunTan:t.gunPoly),0,0,d/2+.15),u(vt(.048,.12,.025,t.gunPoly),0,-.01,d/2+.235))),n.type==="shotgun"&&!n.curved)h=new Et,s.add(h);else if(n.bullpup)h=new Et,s.add(h);else{let m=n.type==="dmr"?.1:n.type==="smg"?.14:.16;h=u(vt(.026,m,n.type==="smg"?.03:.06,t.gunMetal),0,-.045-m/2,-.07,n.curved?-.35:-.1),r==="VECTOR"&&(h.position.z=0)}u(Zn(.012,.012,.09,t.gunMetal),.035,.03,-d/2-.1,Math.PI/2);let f=u(Zn(.011,.011,.004,t.light),.035,.03,-d/2-.147,Math.PI/2);f.castShadow=!1;let g=n.bullpup?.1:.075;if(n.optic==="holo"){u(vt(.045,.006,.07,t.gunMetal),0,.068,-.03),u(vt(.006,.05,.07,t.gunMetal),.022,.095,-.03),u(vt(.006,.05,.07,t.gunMetal),-.022,.095,-.03),u(vt(.045,.008,.07,t.gunMetal),0,.122,-.03);let m=new le(new Mn(.0045,.0055,24),t.reticleHolo);m.position.set(0,.095,-.06),s.add(m);let x=new le(new Fn(9e-4,10),t.reticleHolo);x.position.set(0,.095,-.0605),s.add(x),u(vt(.036,.04,.003,t.glassLens),0,.095,-.064),c.position.set(0,.095,0)}else if(n.optic==="reddot"||n.optic==="acog"){let m=n.optic==="acog"?.14:.06,x=n.optic==="acog"?.019:.018;u(vt(.03,.02,.04,t.gunMetal),0,.075,-.03);let v=new le(new Qe(x,x,m,16,1,!0),t.gunMetal);v.material=t.gunMetal,v.rotation.x=Math.PI/2,v.position.set(0,.098,-.03);let E=new le(new Qe(x+.003,x+.003,m,16,1,!0),t.gunMetal);if(E.rotation.x=Math.PI/2,E.position.copy(v.position),v.material=t.gunMetal.clone(),v.material.side=qt,s.add(v,E),n.optic==="acog"){let _=new le(new nn(.0012,.003,3),t.reticleRed);_.position.set(0,.0975,-.08),s.add(_);let w=vt(.03,.03,.002,t.glassLens);w.position.set(0,.098,-.1),s.add(w)}else{let _=new le(new Fn(.0011,10),t.reticleRed);_.position.set(0,.098,-.055),s.add(_)}c.position.set(0,.098,0)}else u(vt(.006,.03,.006,t.gunMetal),0,.085,-a*.6),u(new le(new sn(.008,.002,6,16),t.gunMetal),0,.085,0),c.position.set(0,.085,0);l.position.set(0,.035,-d/2-(n.bullpup?a*.55:p+a*.26)),n.type==="shotgun"&&(l.position.z=-d/2-a*.55)}return s.add(l,c),s.traverse(d=>{d.isMesh&&(d.receiveShadow=!i.view)}),{group:s,muzzle:l,sight:c,mag:h,magHome:h?h.position.clone():null}}function Ad(r,e){let t=new Ye,i=(a,o,l,c)=>{let h=new N().subVectors(o,a),u=new le(new Xt(l,h.length(),4,10),c);return u.position.copy(a).addScaledVector(h,.5),u.quaternion.setFromUnitVectors(new N(0,1,0),h.normalize()),t.add(u),u};i(new N(.2,-.28,.35),new N(.06,-.12,.12),.045,e),i(new N(.06,-.12,.12),new N(0,-.07,.04),.036,r.glove);let n=new le(new yt(.05,.07,.08),r.glove);n.position.set(0,-.06,.04),t.add(n),i(new N(-.22,-.3,.2),new N(-.08,-.12,-.12),.045,e),i(new N(-.08,-.12,-.12),new N(-.015,-.02,-.25),.036,r.glove);let s=new le(new yt(.07,.045,.09),r.glove);return s.position.set(-.01,-.005,-.27),t.add(s),t.traverse(a=>{a.isMesh&&(a.castShadow=!1)}),t}var Dt=r=>new Je(r);function oh(r,e,t){if(t._op=t._op||{},t._op[r.id])return t._op[r.id];let i=r.look||{},n=e==="atk",s=i.camo?rh(i.camo,i.cols,r.id.length*31+r.id.charCodeAt(0)):null,a=s?Dt({map:s.map,normalMap:s.normalMap,normalScale:new Re(.6,.6),roughness:.93}):n?t.camoTan:t.camoBlack,o=i.pants==="solid"?Dt({color:new Fe(`rgb(${i.cols[3].join(",")})`),roughness:.92,normalMap:s?.normalMap}):a,l=Dt({color:i.vestCol??(n?7036229:2303271),roughness:.82,normalMap:s?.normalMap,normalScale:new Re(.4,.4)}),c=Dt({color:i.headCol??(n?5984832:1908513),roughness:i.head==="boonie"||i.head==="beanie"||i.head==="hood"||i.head==="shemagh"?.95:.55,metalness:.05}),h=Dt({color:i.skin??9068616,roughness:.55}),u=Dt({color:r.color,emissive:r.color,emissiveIntensity:.35,roughness:.5}),d=new at({color:r.color});return t._op[r.id]={camo:a,pants:o,vest:l,headMat:c,skin:h,accent:u,glow:d,L:i}}function ml(r,e,t,i){let n=e==="atk",s=oh(r,e,t),a=s.L,o=s.camo,l=s.vest,c=s.accent,h=new Ye,u=new Ye;h.add(u);let d=a.build||1;u.scale.set(d,1+(d-1)*.25,d);let p=new Ye;p.position.y=.95,u.add(p);let f={root:h,hips:p},g=($,be,Ee,Mt,dt,ee,he=0,Oe=0,He=0)=>{let Xe=new le($,be);return Xe.position.set(Mt,dt,ee),Xe.rotation.set(he,Oe,He),Xe.castShadow=!0,Xe.receiveShadow=!0,Ee.add(Xe),Xe},m=($,be,Ee)=>new yt($,be,Ee);g(m(.34,.18,.2),s.pants,p,0,0,0),g(m(.36,.05,.22),t.gunPoly,p,0,.07,0);let x=$=>{let be=new Ye;be.position.set($*.1,-.05,0),p.add(be),g(new Xt(.075,.32,4,10),s.pants,be,0,-.22,0);let Ee=new Ye;return Ee.position.set(0,-.44,0),be.add(Ee),g(new Xt(.065,.32,4,10),s.pants,Ee,0,-.2,0),a.vest==="heavy"?(g(m(.13,.3,.1),l,Ee,0,-.14,-.05),g(m(.15,.22,.1),l,be,0,-.2,-.06)):g(m(.11,.12,.08),l,Ee,0,-.02,-.06),g(m(.11,.1,.26),t.boot,Ee,0,-.42,-.05),$>0&&g(m(.05,.16,.08),t.gunPoly,be,.08,-.12,0),$<0&&(a.gear||[]).includes("pouchL")&&g(m(.05,.12,.1),l,be,-.085,-.16,0),{thigh:be,shin:Ee}},v=x(-1),E=x(1);Object.assign(f,{thighL:v.thigh,shinL:v.shin,thighR:E.thigh,shinR:E.shin});let _=new Ye;_.position.y=.08,p.add(_),f.torso=_,g(new Xt(.17,.3,4,12),o,_,0,.25,0).scale.set(1.05,1,.75);let w=a.vest||"plate";if(w==="heavy"){g(m(.44,.46,.32),l,_,0,.29,0),g(m(.3,.16,.06),l,_,0,.06,-.15);for(let $ of[-1,1])g(new pt(.12,12,8,0,Math.PI*2,0,Math.PI/2),l,_,$*.25,.47,0).scale.set(1,.8,1.1);g(m(.34,.07,.04),t.gunMetal,_,0,.5,-.17)}else if(w==="rig"){g(m(.36,.16,.2),l,_,0,.2,-.04);for(let $ of[-1,1])g(m(.05,.3,.26),t.gunPoly,_,$*.13,.4,0);for(let $=0;$<4;$++)g(m(.075,.12,.06),l,_,-.12+$*.08,.22,-.15)}else if(w==="medic"){g(m(.37,.36,.26),l,_,0,.3,0);let $=Dt({color:15263976,roughness:.7}),be=Dt({color:13637656,emissive:4194304,roughness:.6});g(m(.12,.12,.01),$,_,-.09,.34,-.136),g(m(.08,.025,.012),be,_,-.09,.34,-.142),g(m(.025,.08,.012),be,_,-.09,.34,-.142);for(let Ee=0;Ee<2;Ee++)g(m(.08,.11,.06),l,_,.06+Ee*.09,.2,-.16)}else{g(m(.38,.38,.27),l,_,0,.3,0);for(let $=0;$<3;$++)g(m(.09,.13,.06),l,_,-.11+$*.11,.2,-.16)}let A=g(m(.06,.14,.05),t.gunPoly,_,.17,.42,.1);A.add(new le(new Qe(.004,.004,.3),t.gunPoly)).position.y=.2,g(m(.1,.06,.02),c,_,.12,.44,w==="heavy"?-.165:-.14);let y=a.gear||[],M=w==="heavy"?.17:.14;if(y.includes("charges"))for(let $=0;$<2;$++)g(m(.26,.12,.07),Dt({color:5595194,roughness:.8}),_,0,.22+$*.15,M+.04),g(m(.03,.03,.02),c,_,.09,.22+$*.15,M+.08);else if(y.includes("plates")){for(let $=0;$<3;$++)g(m(.34,.44,.02),t.gunWorn,_,0,.3,M+.02+$*.025);g(m(.36,.04,.1),t.gunPoly,_,0,.53,M+.04)}else if(y.includes("medpack"))g(m(.26,.3,.14),Dt({color:2765120,roughness:.9}),_,0,.3,M+.06),g(m(.1,.03,.01),Dt({color:13637656}),_,0,.36,M+.135),g(m(.03,.1,.01),Dt({color:13637656}),_,0,.36,M+.135);else if(y.includes("fueltank")){let $=Dt({color:9054740,roughness:.45,metalness:.5});for(let Ee of[-1,1])g(new Xt(.06,.32,4,12),$,_,Ee*.07,.3,M+.07);g(new sn(.06,.012,6,14,Math.PI),t.gunMetal,_,0,.52,M+.07,Math.PI/2),g(new sn(.16,.012,6,16,Math.PI*.8),t.gunPoly,_,.16,.22,M-.02,0,Math.PI/2,0).scale.set(1,1.2,1)}else if(y.includes("backpack"))g(m(.3,.34,.16),l,_,0,.3,M+.07),g(m(.26,.1,.06),t.gunPoly,_,0,.14,M+.15);else if(y.includes("dish")){g(m(.22,.26,.12),l,_,0,.3,M+.05);let $=g(new pt(.11,14,8,0,Math.PI*2,0,Math.PI*.35),t.gunMetal,_,.14,.62,M+.04,-.6,0,.3);$.material=t.gunWorn,g(new pt(.018,8,6),s.glow,_,.14,.6,M+.06)}else if(y.includes("sensors")){g(m(.22,.24,.1),l,_,0,.3,M+.04);for(let $=0;$<3;$++)g(new Qe(.014,.004,.32,6),t.gunMetal,_,-.07+$*.07,.38,M+.1,.15),g(new pt(.016,6,4),s.glow,_,-.07+$*.07,.55,M+.12)}else y.includes("ghillie")||g(m(.2,.22,.1),l,_,0,.3,M+.04);if(y.includes("antenna")){let $=g(new Qe(.005,.003,.7),t.gunPoly,_,-.12,.75,M+.02);g(new pt(.012,6,4),s.glow,$,0,.36,0)}if(y.includes("tablet")&&g(m(.16,.11,.015),Dt({color:662042,emissive:r.color,emissiveIntensity:.5}),_,0,.18,-.2,-.5),y.includes("canisters"))for(let $=0;$<3;$++)g(new Qe(.03,.03,.11,10),Dt({color:6120560,roughness:.5,metalness:.4}),p,-.14+$*.07,.02,-.12);if(y.includes("mines"))for(let $=0;$<2;$++)g(new Qe(.06,.06,.03,14),t.gunPoly,p,-.17+$*.34,0,.06,0,0,Math.PI/2);if(y.includes("toolbelt")&&(g(m(.08,.12,.06),t.gunPoly,p,-.16,-.02,-.06),g(new Qe(.012,.012,.3,6),t.gunWorn,p,.17,-.05,.05,0,0,.1)),y.includes("ghillie")){let $=Dt({color:7233342,roughness:1,side:Gt});for(let be=0;be<14;be++){let Ee=be/14*Math.PI*2;g(new At(.05,.22+be%3*.05),$,_,Math.cos(Ee)*.2,.44,Math.sin(Ee)*.15+.02,.3*Math.sin(Ee),Ee,.2)}}let P=Dt({color:n?2784511:13707818,emissive:n?666248:5570560,emissiveIntensity:.6}),T=new Ye;T.position.y=.6,_.add(T),f.head=T;let L=s.headMat,D=a.face||"balaclava",F=a.head||"helmet",C=D==="balaclava"||D==="skull"||D==="gasmask"?t.balaclava:s.skin;if(g(new pt(.105,16,12),C,T,0,.04,0),g(new Qe(.06,.07,.1,10),C,T,0,-.06,0),D==="paint"){let $=Dt({color:2304536,roughness:.9});g(m(.2,.035,.03),$,T,0,.05,-.085),g(m(.03,.1,.03),$,T,.06,0,-.088),g(m(.03,.1,.03),$,T,-.06,0,-.088)}if((D==="bare"||D==="paint")&&(g(m(.15,.03,.03),t.visor,T,0,.06,-.095),g(m(.03,.04,.04),s.skin,T,0,.02,-.1)),D==="balaclava"&&g(m(.17,.05,.04),t.visor,T,0,.06,-.09),D==="goggles"){g(m(.19,.06,.06),t.gunPoly,T,0,.06,-.08);let $=Dt({color:1118481,emissive:r.color,emissiveIntensity:.25,metalness:.7,roughness:.1});g(m(.07,.045,.01),$,T,.045,.06,-.112),g(m(.07,.045,.01),$,T,-.045,.06,-.112),g(new sn(.108,.01,6,20),t.gunPoly,T,0,.06,0,Math.PI/2)}if(D==="thermal"){g(m(.17,.05,.04),t.visor,T,0,.06,-.09);let $=g(new Qe(.022,.026,.09,12),t.nvg,T,.04,.07,-.14,Math.PI/2);g(new Fn(.02,12),s.glow,$,0,-.046,0,Math.PI/2)}if(D==="gasmask"){let $=Dt({color:1842204,roughness:.6});g(new pt(.11,16,10,0,Math.PI*2,Math.PI*.3,Math.PI*.5),$,T,0,.03,-.01,0,0,0).scale.set(1,1,1.12);let be=Dt({color:3346952,emissive:16734736,emissiveIntensity:.35,metalness:.6,roughness:.1});for(let Ee of[-1,1])g(new Qe(.032,.032,.02,14),be,T,Ee*.045,.065,-.1,Math.PI/2);g(new Qe(.04,.045,.07,14),t.gunWorn,T,0,-.03,-.13,Math.PI/2-.3)}if(D==="skull"){let $=Dt({color:13158080,roughness:.4,metalness:.2});g(new pt(.108,16,10,-Math.PI*.8,Math.PI*.6+Math.PI,Math.PI*.25,Math.PI*.55),$,T,0,.03,-.004,0,Math.PI,0);let be=Dt({color:328965,emissive:r.color,emissiveIntensity:.9});for(let Ee of[-1,1])g(m(.045,.02,.01),be,T,Ee*.04,.06,-.11)}let H=()=>{let $=g(new pt(.128,18,12,0,Math.PI*2,0,Math.PI*.55),L,T,0,.065,.005);return $.scale.set(1,.95,1.08),$};if(F==="helmet"||F==="nvg"||F==="faceshield"){H();for(let $ of[-1,1])g(m(.012,.03,.12),t.gunMetal,T,$*.128,.1,0);g(m(.03,.07,.08),t.nvg,T,.125,.04,0),g(m(.03,.07,.08),t.nvg,T,-.125,.04,0),g(m(.05,.03,.03),c,T,0,.19,.12)}if(F==="helmet"&&g(m(.04,.05,.03),t.nvg,T,0,.17,-.11),F==="nvg"){g(m(.05,.04,.04),t.nvg,T,0,.17,-.12);let $=new Ye;$.position.set(0,.13,-.16),$.rotation.x=-.9,T.add($);let be=Dt({color:662026,emissive:3211104,emissiveIntensity:.8});[-.045,-.015,.015,.045].forEach((Ee,Mt)=>{let dt=g(new Qe(.014,.016,.07,10),t.nvg,$,Ee,0,0,Math.PI/2,0,(Mt-1.5)*.12);g(new Fn(.013,10),be,dt,0,-.036,0,Math.PI/2)})}if(F==="faceshield"){let $=new le(new pt(.15,18,10,-Math.PI*.42,Math.PI*.84,Math.PI*.32,Math.PI*.4),new Wi({color:1712680,metalness:.3,roughness:.05,transmission:.1,transparent:!0,opacity:.75,clearcoat:1}));$.rotation.y=Math.PI,$.position.set(0,.04,-.01),T.add($),g(m(.26,.02,.05),t.gunMetal,T,0,.13,-.1)}if(F==="boonie"&&(g(new Qe(.1,.115,.1,16),L,T,0,.13,0),g(new Qe(.2,.2,.012,20),L,T,0,.09,0).rotation.z=.05,g(new Qe(.117,.117,.025,16),Dt({color:3815974,roughness:1}),T,0,.1,0),g(m(.03,.07,.08),t.nvg,T,-.115,.03,0)),F==="cap"&&(g(new pt(.115,16,10,0,Math.PI*2,0,Math.PI*.5),L,T,0,.08,0),g(m(.16,.012,.1),L,T,0,.09,-.13),g(m(.04,.025,.002),c,T,0,.14,-.111),g(new sn(.12,.008,6,16,Math.PI),t.gunPoly,T,0,.06,0,0,Math.PI/2,0),g(m(.035,.07,.07),t.nvg,T,.12,.04,0),g(m(.035,.07,.07),t.nvg,T,-.12,.04,0),g(new Qe(.004,.004,.1),t.gunPoly,T,.09,-0,-.07,.3,0,1.2)),F==="hood"&&(g(new pt(.135,16,12,0,Math.PI*2,0,Math.PI*.62),L,T,0,.03,.025).scale.set(1.02,1.12,1.12),g(new nn(.16,.2,12,1,!0),L,T,0,-.08,.04)),F==="beanie"){let $=g(new pt(.114,16,10,0,Math.PI*2,0,Math.PI*.5),L,T,0,.075,.005);$.scale.y=1.15,g(new Qe(.117,.117,.04,16),L,T,0,.085,.005)}if(F==="shemagh"){let $=Dt({color:11837564,roughness:1,map:rh("digital",[[180,160,124],[150,130,96],[196,180,146],[120,100,70]],77).map});g(new pt(.122,16,12,0,Math.PI*2,0,Math.PI*.6),$,T,0,.055,0).scale.set(1,1.1,1.05),g(new Qe(.1,.12,.12,14),$,T,0,-.04,0),g(m(.12,.14,.03),$,T,0,-.02,.12,.3)}if(F==="gasmask"){g(new pt(.125,16,10,0,Math.PI*2,0,Math.PI*.5),L,T,0,.07,.01).scale.set(1,1,1.08);for(let be of[-1,1])g(m(.012,.02,.17),t.gunPoly,T,be*.112,.06,0)}let G=new Ye;G.position.y=.42,_.add(G),f.aim=G;let V=($,be,Ee,Mt)=>{let dt=new N().subVectors(be,$),ee=new le(new Xt(Ee,dt.length(),4,8),Mt);return ee.position.copy($).addScaledVector(dt,.5),ee.quaternion.setFromUnitVectors(new N(0,1,0),dt.normalize()),ee.castShadow=!0,G.add(ee),ee},se=new N(.21,.02,.02),I=new N(.21,-.2,-.12),U=new N(.07,-.13,-.27),k=new N(-.21,.02,.02),Q=new N(-.17,-.18,-.28),re=new N(-.01,-.08,-.52);if(V(se,I,.06,o),V(I,U,.05,o),V(k,Q,.06,o),V(Q,re,.05,o),w==="heavy")for(let[$,be]of[[se,I],[k,Q]])V($.clone().lerp(be,.15),$.clone().lerp(be,.6),.072,l);let W=new le(new Qe(.066,.066,.06,10),P);W.position.copy(k).lerp(Q,.35),W.quaternion.setFromUnitVectors(new N(0,1,0),new N().subVectors(Q,k).normalize()),G.add(W);let ae=W.clone();ae.position.copy(se).lerp(I,.35),ae.quaternion.setFromUnitVectors(new N(0,1,0),new N().subVectors(I,se).normalize()),G.add(ae);for(let $ of[U,re])g(new pt(.045,8,6),t.glove,G,$.x,$.y,$.z);let me=new Ye;me.position.set(.06,-.06,-.22),G.add(me),f.wmount=me,f.setWeapon=$=>{for(;me.children.length>(f.cone?1:0);)me.remove(me.children.find(Ee=>Ee!==f.cone));let be=ah($,i,t);be.group.scale.setScalar(1.1),me.add(be.group),f.muzzle=be.muzzle},f.setWeapon(r.primary);let Ce=new le(new nn(.9,7,20,1,!0),new mt({transparent:!0,depthWrite:!1,blending:ai,side:Gt,uniforms:{color:{value:new Fe(16773590)}},vertexShader:"varying float vY; varying vec3 vN; varying vec3 vV; void main(){ vY = uv.y; vec4 mv = modelViewMatrix*vec4(position,1.); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }",fragmentShader:"uniform vec3 color; varying float vY; varying vec3 vN; varying vec3 vV; void main(){ float edge = pow(abs(dot(vN, vV)), 2.0); gl_FragColor = vec4(color, vY*vY*0.06*edge); }"}));Ce.rotation.x=-Math.PI/2,Ce.position.set(.035,.03,-3.8),me.add(Ce),f.cone=Ce;let ce=new at({color:n?4764927:16724016,transparent:!0,opacity:.5,depthTest:!1,depthWrite:!1}),Se=new Ye,et=new le(new Xt(.22,.9,4,10),ce);et.position.y=1,Se.add(et);let Ne=new le(new pt(.14,10,8),ce);return Ne.position.y=1.72,Se.add(Ne),Se.renderOrder=999,et.renderOrder=Ne.renderOrder=999,Se.visible=!1,h.add(Se),f.xray=Se,f.xmat=ce,f}function gl(r,e,t){let i=e.crouchT,n=e.speedNow>.3;e.walkPhase+=t*(n?2.2+e.speedNow*1.4:0);let s=Math.sin(e.walkPhase*2),a=n?Math.min(1,e.speedNow/3.5)*.55:0;r.hips.position.y=.95-i*.38+(n?Math.abs(Math.cos(e.walkPhase*2))*.03:0),r.thighL.rotation.x=s*a-i*1.25,r.thighR.rotation.x=-s*a-i*.6,r.shinL.rotation.x=Math.max(0,-s)*a*1.2+i*1.75,r.shinR.rotation.x=Math.max(0,s)*a*1.2+i*1.6,r.thighR.position.z=i*.05,r.torso.rotation.x=-i*.18+(e.sprinting?-.12:0),r.torso.rotation.z=e.leanT*.25,r.aim.rotation.x=e.sprinting?-.7:e.pitch+i*.18,r.aim.rotation.y=e.sprinting?.6:0,r.head.rotation.x=e.pitch*.6,e.reloadT>0?(r.aim.rotation.x=-.45,r.aim.rotation.z=.3):r.aim.rotation.z=0}function Rd(r){let e=new Ye,t=(u,d,p,f,g,m,x=0)=>{let v=new le(u,d);return v.position.set(f,g,m),v.rotation.x=x,v.castShadow=!0,p.add(v),v},i=new Ye;e.add(i);let n=new Ye;i.add(n),t(new Xt(.075,.3,4,8),r.jeans,n,-.1,.1,.05,Math.PI/2),t(new Xt(.075,.3,4,8),r.jeans,n,.1,.1,.05,Math.PI/2),t(new Xt(.075,.3,4,8),r.jeans,n,-.1,.32,-.1,.25),t(new Xt(.075,.3,4,8),r.jeans,n,.1,.32,-.1,.25);let s=new Ye;i.add(s),s.visible=!1;let a=t(new Xt(.075,.7,4,8),r.jeans,s,-.1,.45,0),o=t(new Xt(.075,.7,4,8),r.jeans,s,.1,.45,0),l=new Ye;i.add(l),t(new Xt(.17,.35,4,10),r.shirt,l,0,0,0).scale.set(1,1,.7),t(new Xt(.05,.3,4,8),r.shirt,l,-.17,-.05,.1,-.5),t(new Xt(.05,.3,4,8),r.shirt,l,.17,-.05,.1,-.5),t(new sn(.06,.012,6,12),r.rope,l,0,-.15,.2),t(new pt(.12,14,10),r.burlap,l,0,.36,0).scale.set(1,1.15,1);let c=new at({color:16769354,transparent:!0,opacity:.45,depthTest:!1,depthWrite:!1}),h=new le(new Xt(.22,.6,4,8),c);return h.position.y=.7,h.renderOrder=999,e.add(h),{root:e,kneel:n,stand:s,upper:l,legL:a,legR:o,xray:h}}var cn={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var vi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Vx=new us(-1,1,1,-1,0,1),lh=class extends It{constructor(){super(),this.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ht([0,2,0,0,2,0],2))}},Wx=new lh,hn=class{constructor(e){this._mesh=new le(Wx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Vx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var er=class extends vi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof mt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=yi.clone(e.uniforms),this.material=new mt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new hn(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ia=class extends vi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let n=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}},xl=class extends vi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var yl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Re);this._width=i.width,this._height=i.height,t=new Ht(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:$t}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new er(cn),this.copyPass.material.blending=si,this.timer=new Dr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let n=0,s=this.passes.length;n<s;n++){let a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ia!==void 0&&(a instanceof ia?i=!0:a instanceof xl&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Re);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,n)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var na=class extends vi{constructor(e,t,i=null,n=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Fe}render(e,t,i){let n=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=n}};var Cd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Fe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var tr=class r extends vi{constructor(e,t=1,i,n){super(),this.strength=t,this.radius=i,this.threshold=n,this.resolution=e!==void 0?new Re(e.x,e.y):new Re(256,256),this.clearColor=new Fe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ht(s,a,{type:$t,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Ht(s,a,{type:$t,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Ht(s,a,{type:$t,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),a=Math.round(a/2)}let o=Cd;this.highPassUniforms=yi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new mt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Re(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=yi.clone(cn.uniforms),this.blendMaterial=new mt({uniforms:this.copyUniforms,vertexShader:cn.vertexShader,fragmentShader:cn.fragmentShader,premultipliedAlpha:!0,blending:ai,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Fe,this._oldClearAlpha=1,this._basic=new at,this._fsQuad=new hn(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),n=Math.round(t/2);this.renderTargetBright.setSize(i,n);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,n),this.renderTargetsVertical[s].setSize(i,n),this.separableBlurMaterials[s].uniforms.invSize.value=new Re(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(e,t,i,n,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let n=[],s=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;n.push((a*o+(a+1)*l)/c),s.push(c)}return new mt({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new Re(.5,.5)},direction:{value:new Re(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:n},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new mt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};tr.BlurDirectionX=new Re(1,0);tr.BlurDirectionY=new Re(0,1);var sa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var vl=class extends vi{constructor(){super(),this.isOutputPass=!0,this.uniforms=yi.clone(sa.uniforms),this.material=new Ws({name:sa.name,uniforms:this.uniforms,vertexShader:sa.vertexShader,fragmentShader:sa.fragmentShader}),this._fsQuad=new hn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},st.getTransfer(this._outputColorSpace)===xt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Fr?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===zr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Br?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===fs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Hr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Gr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===kr&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ra={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Re},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new ct},cameraProjectionMatrixInverse:{value:new ct},cameraWorldMatrix:{value:new ct},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new N(-1,-1,-1)},sceneBoxMax:{value:new N(1,1,1)}},vertexShader:`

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
		}`},aa={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},_l={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function Pd(r=5){let e=Math.floor(r)%2===0?Math.floor(r)+1:Math.floor(r),t=Xx(e),i=t.length,n=new Uint8Array(i*4);for(let a=0;a<i;++a){let o=t[a],l=2*Math.PI*o/i,c=new N(Math.cos(l),Math.sin(l),0).normalize();n[a*4]=(c.x*.5+.5)*255,n[a*4+1]=(c.y*.5+.5)*255,n[a*4+2]=127,n[a*4+3]=255}let s=new Un(n,e,e);return s.wrapS=Li,s.wrapT=Li,s.needsUpdate=!0,s}function Xx(r){let e=Math.floor(r)%2===0?Math.floor(r)+1:Math.floor(r),t=e*e,i=Array(t).fill(0),n=Math.floor(e/2),s=e-1;for(let a=1;a<=t;){if(n===-1&&s===e?(s=e-2,n=0):(s===e&&(s=0),n<0&&(n=e-1)),i[n*e+s]!==0){s-=2,n++;continue}else i[n*e+s]=a++;s++,n--}return i}var oa={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:ch(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Re},cameraProjectionMatrixInverse:{value:new ct},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function ch(r,e,t){let i=qx(r,e,t),n="vec3[SAMPLES](";for(let s=0;s<r;s++){let a=i[s];n+=`vec3(${a.x}, ${a.y}, ${a.z})${s<r-1?",":")"}`}return n}function qx(r,e,t){let i=[];for(let n=0;n<r;n++){let s=2*Math.PI*e*n/r,a=Math.pow(n/(r-1),t);i.push(new N(Math.cos(s),Math.sin(s),a))}return i}var Ml=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let i,n,s,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,l=Math.floor(e+o),c=Math.floor(t+o),h=(3-Math.sqrt(3))/6,u=(l+c)*h,d=l-u,p=c-u,f=e-d,g=t-p,m,x;f>g?(m=1,x=0):(m=0,x=1);let v=f-m+h,E=g-x+h,_=f-1+2*h,w=g-1+2*h,A=l&255,y=c&255,M=this.perm[A+this.perm[y]]%12,P=this.perm[A+m+this.perm[y+x]]%12,T=this.perm[A+1+this.perm[y+1]]%12,L=.5-f*f-g*g;L<0?i=0:(L*=L,i=L*L*this._dot(this.grad3[M],f,g));let D=.5-v*v-E*E;D<0?n=0:(D*=D,n=D*D*this._dot(this.grad3[P],v,E));let F=.5-_*_-w*w;return F<0?s=0:(F*=F,s=F*F*this._dot(this.grad3[T],_,w)),70*(i+n+s)}noise3d(e,t,i){let n,s,a,o,c=(e+t+i)*.3333333333333333,h=Math.floor(e+c),u=Math.floor(t+c),d=Math.floor(i+c),p=1/6,f=(h+u+d)*p,g=h-f,m=u-f,x=d-f,v=e-g,E=t-m,_=i-x,w,A,y,M,P,T;v>=E?E>=_?(w=1,A=0,y=0,M=1,P=1,T=0):v>=_?(w=1,A=0,y=0,M=1,P=0,T=1):(w=0,A=0,y=1,M=1,P=0,T=1):E<_?(w=0,A=0,y=1,M=0,P=1,T=1):v<_?(w=0,A=1,y=0,M=0,P=1,T=1):(w=0,A=1,y=0,M=1,P=1,T=0);let L=v-w+p,D=E-A+p,F=_-y+p,C=v-M+2*p,H=E-P+2*p,G=_-T+2*p,V=v-1+3*p,se=E-1+3*p,I=_-1+3*p,U=h&255,k=u&255,Q=d&255,re=this.perm[U+this.perm[k+this.perm[Q]]]%12,W=this.perm[U+w+this.perm[k+A+this.perm[Q+y]]]%12,ae=this.perm[U+M+this.perm[k+P+this.perm[Q+T]]]%12,me=this.perm[U+1+this.perm[k+1+this.perm[Q+1]]]%12,Ce=.6-v*v-E*E-_*_;Ce<0?n=0:(Ce*=Ce,n=Ce*Ce*this._dot3(this.grad3[re],v,E,_));let ce=.6-L*L-D*D-F*F;ce<0?s=0:(ce*=ce,s=ce*ce*this._dot3(this.grad3[W],L,D,F));let Se=.6-C*C-H*H-G*G;Se<0?a=0:(Se*=Se,a=Se*Se*this._dot3(this.grad3[ae],C,H,G));let et=.6-V*V-se*se-I*I;return et<0?o=0:(et*=et,o=et*et*this._dot3(this.grad3[me],V,se,I)),32*(n+s+a+o)}noise4d(e,t,i,n){let s=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,u,d,p,f,g=(e+t+i+n)*l,m=Math.floor(e+g),x=Math.floor(t+g),v=Math.floor(i+g),E=Math.floor(n+g),_=(m+x+v+E)*c,w=m-_,A=x-_,y=v-_,M=E-_,P=e-w,T=t-A,L=i-y,D=n-M,F=P>T?32:0,C=P>L?16:0,H=T>L?8:0,G=P>D?4:0,V=T>D?2:0,se=L>D?1:0,I=F+C+H+G+V+se,U=a[I][0]>=3?1:0,k=a[I][1]>=3?1:0,Q=a[I][2]>=3?1:0,re=a[I][3]>=3?1:0,W=a[I][0]>=2?1:0,ae=a[I][1]>=2?1:0,me=a[I][2]>=2?1:0,Ce=a[I][3]>=2?1:0,ce=a[I][0]>=1?1:0,Se=a[I][1]>=1?1:0,et=a[I][2]>=1?1:0,Ne=a[I][3]>=1?1:0,$=P-U+c,be=T-k+c,Ee=L-Q+c,Mt=D-re+c,dt=P-W+2*c,ee=T-ae+2*c,he=L-me+2*c,Oe=D-Ce+2*c,He=P-ce+3*c,Xe=T-Se+3*c,Ot=L-et+3*c,St=D-Ne+3*c,B=P-1+4*c,Kt=T-1+4*c,wt=L-1+4*c,Tt=D-1+4*c,xe=m&255,Lt=x&255,ze=v&255,We=E&255,R=o[xe+o[Lt+o[ze+o[We]]]]%32,S=o[xe+U+o[Lt+k+o[ze+Q+o[We+re]]]]%32,X=o[xe+W+o[Lt+ae+o[ze+me+o[We+Ce]]]]%32,oe=o[xe+ce+o[Lt+Se+o[ze+et+o[We+Ne]]]]%32,ie=o[xe+1+o[Lt+1+o[ze+1+o[We+1]]]]%32,de=.6-P*P-T*T-L*L-D*D;de<0?h=0:(de*=de,h=de*de*this._dot4(s[R],P,T,L,D));let ge=.6-$*$-be*be-Ee*Ee-Mt*Mt;ge<0?u=0:(ge*=ge,u=ge*ge*this._dot4(s[S],$,be,Ee,Mt));let K=.6-dt*dt-ee*ee-he*he-Oe*Oe;K<0?d=0:(K*=K,d=K*K*this._dot4(s[X],dt,ee,he,Oe));let j=.6-He*He-Xe*Xe-Ot*Ot-St*St;j<0?p=0:(j*=j,p=j*j*this._dot4(s[oe],He,Xe,Ot,St));let fe=.6-B*B-Kt*Kt-wt*wt-Tt*Tt;return fe<0?f=0:(fe*=fe,f=fe*fe*this._dot4(s[ie],B,Kt,wt,Tt)),27*(h+u+d+p+f)}_dot(e,t,i){return e[0]*t+e[1]*i}_dot3(e,t,i,n){return e[0]*t+e[1]*i+e[2]*n}_dot4(e,t,i,n,s){return e[0]*t+e[1]*i+e[2]*n+e[3]*s}};var ir=class r extends vi{constructor(e,t,i=512,n=512,s,a,o){super(),this.width=i,this.height=n,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Pd(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Ht(this.width,this.height,{type:$t,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new mt({defines:Object.assign({},ra.defines),uniforms:yi.clone(ra.uniforms),vertexShader:ra.vertexShader,fragmentShader:ra.fragmentShader,blending:si,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Cr,this.normalMaterial.blending=si,this.pdMaterial=new mt({defines:Object.assign({},oa.defines),uniforms:yi.clone(oa.uniforms),vertexShader:oa.vertexShader,fragmentShader:oa.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new mt({defines:Object.assign({},aa.defines),uniforms:yi.clone(aa.uniforms),vertexShader:aa.vertexShader,fragmentShader:aa.fragmentShader,blending:si}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new mt({uniforms:yi.clone(cn.uniforms),vertexShader:cn.vertexShader,fragmentShader:cn.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Or,blendDst:ds,blendEquation:Ui,blendSrcAlpha:Ur,blendDstAlpha:ds,blendEquationAlpha:Ui}),this.blendMaterial=new mt({uniforms:yi.clone(_l.uniforms),vertexShader:_l.vertexShader,fragmentShader:_l.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:_o,blendSrc:Or,blendDst:ds,blendEquation:Ui,blendSrcAlpha:Ur,blendDstAlpha:ds,blendEquationAlpha:Ui}),this._fsQuad=new hn(null),this._originalClearColor=new Fe,this.setGBuffer(s?s.depthTexture:void 0,s?s.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let n=new Vi;n.format=Zi,n.type=bn,this.normalRenderTarget=new Ht(this.width,this.height,{minFilter:Wt,magFilter:Wt,type:$t,depthTexture:n})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let i=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=ch(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,i){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case r.OUTPUT.Off:break;case r.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=si,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case r.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=si,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case r.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=si,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case r.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case r.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=si,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case r.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=si,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,i,n,s){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,n!=null&&(e.setClearColor(n),e.setClearAlpha(s||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,i,n,s){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,n=t.clearColor||n,s=t.clearAlpha||s,n!=null&&(e.setClearColor(n),e.setClearAlpha(s||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,t.push(i))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new Ml,i=e*e*4,n=new Uint8Array(i);for(let a=0;a<e;a++)for(let o=0;o<e;o++){let l=a,c=o;n[(a*e+o)*4]=(t.noise(l,c)*.5+.5)*255,n[(a*e+o)*4+1]=(t.noise(l+e,c)*.5+.5)*255,n[(a*e+o)*4+2]=(t.noise(l,c+e)*.5+.5)*255,n[(a*e+o)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}let s=new Un(n,e,e,Ci,ui);return s.wrapS=Li,s.wrapT=Li,s.needsUpdate=!0,s}};ir.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};function Id(r){let e=n=>new Je(n),t=(n,s={})=>e({map:n.map,normalMap:n.normalMap,roughnessMap:n.roughnessMap,roughness:1,...s}),i={concrete:t(r.concrete,{color:11579568}),asphalt:t(r.asphalt,{normalScale:new Re(.6,.6),envMapIntensity:1.6}),drywall:t(r.drywall,{normalScale:new Re(.4,.4)}),brick:t(r.brick,{color:11051168}),wood:t(r.wood,{envMapIntensity:.7}),tiles:t(r.tiles,{envMapIntensity:1.2}),marble:t(r.marble,{envMapIntensity:1.6}),carpet:t(r.carpet),container:t(r.container,{metalness:.5}),plank:t(r.crate),crate:t(r.crate),ceiling:e({color:5592922,roughness:.95,map:r.concrete.map}),roof:e({color:2039842,roughness:.6}),glass:new Wi({color:10467528,metalness:0,roughness:.04,transparent:!0,opacity:.22,envMapIntensity:2}),metalDark:e({color:2763823,metalness:.8,roughness:.45}),metal:e({color:9080208,metalness:.9,roughness:.3}),reinforced:e({color:6119782,metalness:.85,roughness:.35,map:r.concrete.map}),blackPlastic:e({color:1118740,roughness:.5}),vanWhite:e({color:14211806,metalness:.4,roughness:.25,envMapIntensity:1.4}),vanBlack:e({color:1316120,metalness:.4,roughness:.3}),carRed:new Wi({color:5901584,metalness:.6,roughness:.25,clearcoat:1,clearcoatRoughness:.08}),tire:e({color:789516,roughness:.9}),darkGlass:new Wi({color:658706,metalness:.2,roughness:.02,clearcoat:1}),green:e({color:1981226,metalness:.5,roughness:.6}),fabric:e({color:3878698,roughness:1}),cardboard:e({color:10254927,roughness:.95}),tubeOn:new at({color:16055295}),tubeWarm:new at({color:16767392}),bulb:new at({color:16756848}),sodium:new at({color:16752704}),redLight:new at({color:16715808}),blueLight:new at({color:1065215}),screen:new at({map:r.screen}),led:new at({color:2162560}),ledRed:new at({color:16719904}),extraction:new at({color:3997594,transparent:!0,opacity:.18,depthWrite:!1,side:Gt,blending:ai})};for(let n of["crate","plank"])i[n].map=r.crate.map;return i}function hh(r,e,t,i=.12){let n=new le(new nn(e,t,28,1,!0),new mt({transparent:!0,depthWrite:!1,blending:ai,side:Gt,uniforms:{color:{value:new Fe(r)},strength:{value:i}},vertexShader:"varying float vY; varying vec3 vN; varying vec3 vV; void main(){ vY = uv.y; vec4 mv = modelViewMatrix*vec4(position,1.); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }",fragmentShader:"uniform vec3 color; uniform float strength; varying float vY; varying vec3 vN; varying vec3 vV; void main(){ float edge = pow(abs(dot(vN, vV)), 1.6); gl_FragColor = vec4(color, pow(vY,1.6)*strength*edge); }"}));return n.renderOrder=5,n}var Sl=class{constructor(e,t,i,n){this.scene=e,this.map=t,this.T=i,this.M=n,this.flicker=[],this.policeLights=[],this.leds=[],this.lightning=0,this.nextLightning=6+Math.random()*10,this.buildProps(),this.buildDecor(),this.buildLights(),this.buildSky(),this.buildRain()}add(e,t,i,n,s=0,a=this.map.group){return e.position.set(t,i,n),e.rotation.y=s,e.traverse(o=>{o.isMesh&&(o.castShadow=o.castShadow!==!1,o.receiveShadow=!0)}),a.add(e),e}box(e,t,i,n){let s=new le(new yt(e,t,i),n);return s.castShadow=!0,s.receiveShadow=!0,s}buildProps(){let e=this.M;for(let l of this.map.props){let c=l.x1-l.x0+1,h=l.z1-l.z0+1,u=l.x0+c/2,d=l.z0+h/2,p=new Ye;switch(l.kind){case"crate":{for(let f=0;f<c*h;f++){let g=this.box(.95,.95,.95,e.crate);g.position.set(f%c-(c-1)/2,.475,Math.floor(f/c)-(h-1)/2),g.rotation.y=(Math.random()-.5)*.2,p.add(g);let m=this.box(.97,.06,.97,e.metalDark);m.position.copy(g.position),m.position.y=.2,p.add(m)}if(Math.random()>.4){let f=this.box(.6,.45,.6,e.crate);f.position.set(.1,1.18,0),f.rotation.y=.5,p.add(f)}break}case"table":case"desk":{let f=this.box(c-.1,.05,h-.1,l.kind==="desk"?e.wood:e.metalDark);f.position.y=.76,p.add(f);for(let[g,m]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let x=this.box(.05,.74,.05,e.metalDark);x.position.set(g*(c/2-.12),.37,m*(h/2-.12)),p.add(x)}if(l.kind==="desk")for(let g=0;g<c;g++){let m=this.box(.55,.34,.04,e.blackPlastic);m.position.set(g-(c-1)/2,1,.15),p.add(m);let x=new le(new At(.5,.29),e.screen);x.position.set(g-(c-1)/2,1,.128),x.rotation.y=Math.PI,p.add(x);let v=this.box(.05,.22,.05,e.blackPlastic);v.position.set(g-(c-1)/2,.86,.18),p.add(v)}else{let g=this.box(.35,.02,.25,e.blackPlastic);g.position.set(-.3,.8,0),p.add(g);let m=new le(new At(.33,.22),e.screen);m.position.set(-.3,.92,.12),m.rotation.x=-.3,p.add(m);let x=this.box(.08,.2,.06,e.blackPlastic);x.position.set(.4,.88,.1),p.add(x)}break}case"car":{let f=this.box(2,.7,4.2,e.carRed);f.position.y=.55,p.add(f);let g=this.box(1.75,.55,2.2,e.darkGlass);g.position.set(0,1.15,.2),p.add(g);let m=this.box(1.7,.06,1.9,e.carRed);m.position.set(0,1.44,.25),p.add(m);for(let[x,v]of[[-1,-1.35],[1,-1.35],[-1,1.35],[1,1.35]]){let E=new le(new Qe(.34,.34,.25,18),e.tire);E.rotation.z=Math.PI/2,E.position.set(x*.92,.34,v),E.castShadow=!0,p.add(E);let _=new le(new Qe(.2,.2,.26,10),e.metal);_.rotation.z=Math.PI/2,_.position.copy(E.position),p.add(_)}for(let x of[-.7,.7]){let v=this.box(.35,.12,.05,e.tubeWarm);v.position.set(x,.7,-2.1),p.add(v);let E=this.box(.35,.1,.05,e.redLight);E.position.set(x,.7,2.1),p.add(E)}break}case"rack":{for(let f=0;f<c;f++){let g=this.box(.9,2.05,.95,e.blackPlastic);g.position.set(f-(c-1)/2,1.025,0),p.add(g);for(let m=0;m<14;m++){let x=new le(new At(.03,.015),Math.random()>.85?e.ledRed:e.led);x.position.set(f-(c-1)/2-.3+Math.random()*.6,.25+m*.12,.48),p.add(x),this.leds.push(x);let v=x.clone();v.position.z=-.48,v.rotation.y=Math.PI,p.add(v),this.leds.push(v)}}break}case"shelf":{let f=Math.max(c,h),g=h>c;for(let m=0;m<4;m++){let x=this.box(g?.9:f-.05,.04,g?f-.05:.9,e.metalDark);x.position.y=.15+m*.62,p.add(x);for(let v=0;v<f*2;v++)if(Math.random()>.3){let E=.3+Math.random()*.25,_=this.box(E,E*.8,E,e.cardboard),w=-f/2+.3+v*.5;_.position.set(g?(Math.random()-.5)*.3:w,.17+m*.62+E*.4,g?w:(Math.random()-.5)*.3),_.rotation.y=Math.random()*.4,p.add(_)}}for(let m of[-1,1])for(let x of[-1,1]){let v=this.box(.05,2.2,.05,e.metalDark);v.position.set(g?m*.42:x*(f/2-.05),1.1,g?x*(f/2-.05):m*.42),p.add(v)}break}case"counter":case"kitchen":{let f=this.box(c-.02,.95,h-.1,l.kind==="counter"?e.wood:e.metal);f.position.y=.475,p.add(f);let g=this.box(c,.05,h,l.kind==="counter"?e.marble:e.concrete);if(g.position.y=.97,p.add(g),l.kind==="counter"){let m=this.box(.5,.35,.05,e.blackPlastic);m.position.set(0,1.18,0),p.add(m);let x=new le(new At(.46,.3),e.screen);x.position.set(0,1.18,.03),p.add(x)}break}case"pillar":{let f=this.box(.8,gt,.8,e.concrete);f.position.y=gt/2,ji(f.geometry,2),p.add(f);break}case"sofa":{let f=this.box(c-.1,.45,.9,e.fabric);f.position.y=.3,p.add(f);let g=this.box(c-.1,.5,.2,e.fabric);g.position.set(0,.7,.35),p.add(g);break}case"van":{let f=c>h,g=new Ye,m=this.box(2.1,1.9,4.8,e.vanWhite);m.position.y=1.25,g.add(m);let x=this.box(2.12,.35,4.82,e.vanBlack);x.position.y=1,g.add(x);let v=this.box(1.9,.7,.05,e.darkGlass);v.position.set(0,1.75,-2.41),g.add(v);for(let[A,y]of[[-1,-1.6],[1,-1.6],[-1,1.6],[1,1.6]]){let M=new le(new Qe(.4,.4,.3,18),e.tire);M.rotation.z=Math.PI/2,M.position.set(A*1,.4,y),M.castShadow=!0,g.add(M)}let E=this.box(1.4,.12,.3,e.blackPlastic);E.position.set(0,2.26,-1.8),g.add(E);let _=this.box(.6,.12,.28,e.redLight);_.position.set(-.4,2.32,-1.8),g.add(_);let w=this.box(.6,.12,.28,e.blueLight);w.position.set(.4,2.32,-1.8),g.add(w),this.policeLights.push({r:_,b:w});for(let A of[-.75,.75]){let y=this.box(.3,.18,.05,e.tubeOn);y.position.set(A,.85,-2.42),g.add(y)}g.rotation.y=f?Math.PI/2+(l.x0>20?Math.PI:0):0,p.add(g);break}case"barrier":{let f=new le(new Qe(.2,.4,.95,4,1),e.concrete);f.scale.set(1,1,2.6),f.rotation.y=Math.PI/4,f.position.y=.475,f.castShadow=!0;let g=this.box(.15,.95,1.6,e.concrete);g.position.y=.475,p.add(g,f);break}case"dumpster":{let f=this.box(c-.1,1.3,h-.1,e.green);f.position.y=.7,p.add(f);let g=this.box(c,.06,h,e.green);g.position.set(0,1.4,0),g.rotation.x=.12,p.add(g);break}}this.add(p,u,0,d)}let t=Rt.extraction,i=new le(new Qe(2.4,2.4,3,40,1,!0),e.extraction);i.position.set((t.x0+t.x1+1)/2,1.5,(t.z0+t.z1+1)/2),this.map.group.add(i),this.extraction=i;let n=new le(new Mn(2.2,2.4,48),e.extraction);n.rotation.x=-Math.PI/2,n.position.set(i.position.x,.03,i.position.z),this.map.group.add(n);let s=new Ye,a=this.box(.45,.05,.45,e.metalDark);a.position.y=.45,s.add(a);let o=this.box(.45,.5,.04,e.metalDark);o.position.set(0,.72,.22),s.add(o);for(let[l,c]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let h=this.box(.03,.45,.03,e.metalDark);h.position.set(l*.2,.22,c*.2),s.add(h)}this.add(s,Rt.hostage.x+.9,0,Rt.hostage.z-.6,.6);for(let[l,c]of[[16.7,10.4],[26.3,4.6],[6.8,4.8],[37.2,22.5],[42,30],[3,25]]){let h=new le(new Qe(.3,.3,.9,16),e.green);h.position.set(l,.45,c),h.castShadow=!0,this.map.group.add(h)}}buildDecor(){let e=this.M,t=this.map.group,i=(u,d,p)=>{let f=document.createElement("canvas");f.width=u,f.height=d,p(f.getContext("2d"),u,d);let g=new Ai(f);return g.colorSpace=Ut,g.anisotropy=4,g},n=(u,d,p,f,g,m,x)=>{let v=new le(new At(u,d),p);return v.position.set(f,g,m),v.rotation.y=x,t.add(v),v},s=i(256,96,(u,d,p)=>{u.fillStyle="#0c7a3c",u.fillRect(0,0,d,p),u.fillStyle="#eaffef",u.font="bold 54px sans-serif",u.textAlign="center",u.textBaseline="middle",u.fillText("SA\xCDDA \u279C",d/2,p/2+3)}),a=new at({map:s});for(let[u,d,p,f]of[[22,2.65,23.97,Math.PI],[6.03,2.65,14,Math.PI/2],[37.97,2.65,19.5,-Math.PI/2]])n(.42,.16,a,u,d,p,f);let o=(u,d,p,f)=>{let g=this.box(d-u,.32,.5,e.metal);g.position.set((u+d)/2,f,p),g.castShadow=!1,t.add(g);for(let m=u+1;m<d;m+=2.5){let x=this.box(.04,.36,.54,e.metalDark);x.position.set(m,f,p),t.add(x)}};o(6,37.9,13.35,2.92),o(6,14.9,4.5,2.9);for(let[u,d,p]of[[14.75,2.98,9185823],[14.6,2.75,3100522]]){let f=new le(new Qe(.05,.05,31.8,8),new Je({color:p,roughness:.5,metalness:.4}));f.rotation.z=Math.PI/2,f.position.set(22,d,u),t.add(f)}for(let[u,d]of[[6.2,13.2],[37.8,14.8],[27.8,22.8],[14.8,4.2]]){let p=new le(new Qe(.08,.08,.5,12),new Je({color:11538448,roughness:.35,metalness:.3}));p.position.set(u,.55,d),p.castShadow=!0,t.add(p)}let l=i(512,320,(u,d,p)=>{u.fillStyle="#8a6a44",u.fillRect(0,0,d,p);for(let g=0;g<400;g++)u.fillStyle=`rgba(60,40,20,${Math.random()*.3})`,u.fillRect(Math.random()*d,Math.random()*p,2,2);let f=[];for(let g=0;g<9;g++){let m=30+g%3*160+Math.random()*30,x=30+Math.floor(g/3)*95+Math.random()*15;u.save(),u.translate(m,x),u.rotate((Math.random()-.5)*.2),u.fillStyle=g%4?"#e9e4d6":"#d8d2bf",u.fillRect(0,0,110,70),u.fillStyle="#333";for(let v=0;v<4;v++)u.fillRect(8,10+v*13,40+Math.random()*50,4);u.restore(),f.push([m+55,x+6])}u.strokeStyle="#c0151b",u.lineWidth=2,u.beginPath(),f.forEach(([g,m],x)=>x?u.lineTo(g,m):u.moveTo(g,m)),u.stroke(),u.fillStyle="#c0151b";for(let[g,m]of f)u.beginPath(),u.arc(g,m,5,0,7),u.fill()});n(1.6,1,new Je({map:l,roughness:.9}),21.5,1.7,4.03,0);let c=i(512,256,(u,d,p)=>{u.fillStyle="#eef0f0",u.fillRect(0,0,d,p),u.strokeStyle="#1a3fa0",u.lineWidth=3,u.font="28px sans-serif",u.fillStyle="#1a3fa0",u.fillText("TURNO 02h-06h",24,44),u.strokeRect(30,70,180,120),u.beginPath(),u.moveTo(210,130),u.lineTo(330,130),u.lineTo(330,200),u.stroke(),u.fillStyle="#b01818",u.fillText("N\xC3O ABRIR",300,90)});n(1.8,.9,new Je({map:c,roughness:.2}),32.5,1.6,4.03,0);let h=i(512,256,(u,d,p)=>{u.clearRect(0,0,d,p),u.font="italic 900 120px sans-serif",u.fillStyle="rgba(230,40,60,0.85)",u.shadowColor="rgba(230,40,60,0.6)",u.shadowBlur=10,u.fillText("CORVO",30,160),u.font="700 40px sans-serif",u.fillStyle="rgba(240,240,240,0.7)",u.fillText("zona 7",330,220)});n(3,1.5,new Je({map:h,transparent:!0,depthWrite:!1,roughness:.8}),30,1.5,24.02,0);for(let[u,d,p]of[[14.97,9.5,-Math.PI/2],[37.97,11,-Math.PI/2]]){let f=this.box(.6,.8,.12,e.metalDark);f.position.set(u-Math.sin(p)*.06*-1,1.6,d),f.rotation.y=p,t.add(f)}}buildLights(){let e=this.scene,t=this.M;this.hemi=new hs(7308976,1446414,.35),e.add(this.hemi);let i=new Hn(10335999,.55);i.position.set(-30,45,-20),i.target.position.set(22,0,17),i.castShadow=!0,i.shadow.mapSize.set(2048,2048),Object.assign(i.shadow.camera,{left:-32,right:32,top:32,bottom:-32,near:10,far:120}),i.shadow.bias=-6e-4,i.shadow.normalBias=.03,e.add(i,i.target),this.moon=i;for(let a of fl){let o=(a.x0+a.x1+1)/2,l=(a.z0+a.z1+1)/2,c=a.x1-a.x0+1,h=a.z1-a.z0+1;if(a.name==="Cativeiro"){let f=new Ye;f.position.set(Rt.hostage.x,gt,Rt.hostage.z);let g=new le(new Qe(.006,.006,1.1),t.blackPlastic);g.position.y=-.55,f.add(g);let m=new le(new pt(.06,12,8),t.bulb);m.position.y=-1.12,f.add(m);let x=new le(new nn(.22,.16,16,1,!0),t.metalDark);x.position.y=-1.06,x.material=t.metalDark.clone(),x.material.side=Gt,f.add(x);let v=new Xi(16754784,60,14,Math.PI/2.6,.6,1.6);v.position.y=-1.1,v.castShadow=!0,v.shadow.mapSize.set(1024,1024),v.shadow.bias=-.001,v.shadow.camera.near=.2;let E=new Et;E.position.y=-5,f.add(E),v.target=E,f.add(v);let _=new xi(16744512,4,9,1.8);_.position.y=-1.3,f.add(_);let w=hh(16754784,2.4,2.2,.08);w.position.y=-2.2,f.add(w),this.map.ceilingGroup.add(f),this.swingLamp=f,this.flicker.push({light:v,base:60,mat:t.bulb,rate:.03,fill:_,fillBase:4});continue}let u=a.name==="Corredor"?4:2;for(let f=0;f<u;f++){let g=c>h,m=g?a.x0+c/u*(f+.5):o,x=g?l:a.z0+h/u*(f+.5),v=this.box(g?1.2:.18,.05,g?.18:1.2,a.name==="Garagem"||a.name==="Dep\xF3sito"?t.tubeWarm:t.tubeOn);v.position.set(m,gt-.04,x),v.castShadow=!1,this.map.ceilingGroup.add(v);let E=this.box(g?1.3:.26,.04,g?.26:1.3,t.metalDark);E.position.set(m,gt-.01,x),this.map.ceilingGroup.add(E)}let d=a.name==="Corredor"?14:a.li,p=new xi(a.light,d,Math.max(c,h)*.95,1.7);if(p.position.set(o,gt-.35,l),e.add(p),a.name==="Corredor"){let f=new xi(a.light,10,12,1.7);f.position.set(12,gt-.35,14),e.add(f);let g=new xi(a.light,10,12,1.7);g.position.set(32,gt-.35,14),e.add(g),this.flicker.push({light:g,base:10,rate:.12,mat:null})}if(a.name==="Escrit\xF3rio"){let f=new xi(3211152,3,5,2);f.position.set(32.5,1.4,7.4),e.add(f)}}for(let[a,o,l]of[[9,27,0],[21.5,33.3,Math.PI],[35,27,0],[2.5,18,Math.PI/2],[42.5,9,-Math.PI/2]]){let c=new Ye,h=new le(new Qe(.07,.1,6.5,10),t.metalDark);h.position.y=3.25,h.castShadow=!0,c.add(h);let u=this.box(.08,.08,1.6,t.metalDark);u.position.set(0,6.4,-.75),c.add(u);let d=this.box(.35,.12,.6,t.metalDark);d.position.set(0,6.35,-1.45),c.add(d);let p=new le(new At(.3,.5),t.sodium);p.rotation.x=Math.PI/2,p.position.set(0,6.28,-1.45),c.add(p);let f=new Xi(16751164,140,22,Math.PI/3.2,.55,1.5);f.position.set(0,6.2,-1.45);let g=new Et;g.position.set(0,0,-2.4),c.add(g),f.target=g,c.add(f);let m=hh(16751164,3.6,6.2,.09);m.position.set(0,3.1,-1.7),c.add(m),this.add(c,a,0,o,l,this.scene)}for(let a of this.policeLights){let o=new N;a.r.getWorldPosition(o);let l=new xi(16715808,0,16,1.6);l.position.copy(o).add(new N(0,.3,0));let c=new xi(2117887,0,16,1.6);c.position.copy(l.position),this.scene.add(l,c),a.red=l,a.blue=c,a.phase=Math.random()*10}let n=new Xi(14674175,260,40,Math.PI/9,.45,1.3);n.position.set(13,2.6,27.3),n.target.position.set(21.5,1.2,24),n.castShadow=!0,n.shadow.mapSize.set(1024,1024),n.shadow.bias=-8e-4,this.scene.add(n,n.target);let s=hh(14674175,2.8,10,.07);s.position.copy(n.position).lerp(n.target.position,.5),s.lookAt(n.target.position),s.rotateX(-Math.PI/2),this.scene.add(s),this.dyn=[];for(let a=0;a<4;a++){let o=new xi(16756832,0,9,2);this.scene.add(o),this.dyn.push({l:o,t:0,dur:0,peak:0})}this.fireLight=new xi(16738848,0,10,1.8),this.scene.add(this.fireLight)}flash(e,t,i,n,s=9){let a=this.dyn[0];for(let o of this.dyn)if(o.t<=0){a=o;break}else o.t<a.t&&(a=o);a.l.position.copy(e),a.l.color.setHex(t),a.l.distance=s,a.t=n,a.dur=n,a.peak=i}buildSky(){let e=new le(new pt(180,32,16),new mt({side:qt,depthWrite:!1,uniforms:{time:{value:0},flash:{value:0}},vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float time; uniform float flash; varying vec3 vP;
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
        }`}));e.position.set(22,0,17),this.scene.add(e),this.sky=e;let t=new Ye,i=new at({color:16760944}),n=new Je({color:658190,roughness:1});for(let s=0;s<70;s++){let a=s/70*Math.PI*2,o=70+Math.random()*40,l=8+Math.random()*40,c=6+Math.random()*10,h=new le(new yt(c,l,c),n);h.position.set(22+Math.cos(a)*o,l/2,17+Math.sin(a)*o),t.add(h);for(let u=0;u<6;u++)if(Math.random()>.4){let d=new le(new At(.8,1.1),i),f=Math.floor(Math.random()*4)*Math.PI/2;d.position.set(h.position.x+Math.sin(f)*(c/2+.02)+Math.cos(f)*(Math.random()-.5)*c*.8,2+Math.random()*(l-4),h.position.z+Math.cos(f)*(c/2+.02)-Math.sin(f)*(Math.random()-.5)*c*.8),d.rotation.y=f,t.add(d)}if(l>35){let u=new le(new pt(.4,6,4),new at({color:16719904}));u.position.set(h.position.x,l+.5,h.position.z),t.add(u)}}this.scene.add(t)}buildRain(){let e=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches?3500:9e3,t=new Float32Array(e*6);this.rainData=new Float32Array(e*3);for(let a=0;a<e;a++)this.rainData[a*3]=Math.random()*60-30,this.rainData[a*3+1]=Math.random()*20,this.rainData[a*3+2]=Math.random()*60-30;let i=new It;i.setAttribute("position",new Vt(t,3)),this.rain=new wr(i,new Gs({color:10465480,transparent:!0,opacity:.32,depthWrite:!1})),this.rain.frustumCulled=!1,this.scene.add(this.rain);let n=new Float32Array(600*3),s=new It;s.setAttribute("position",new Vt(n,3)),this.splash=new ls(s,new Vs({color:12570856,size:.05,transparent:!0,opacity:.6,depthWrite:!1})),this.splash.frustumCulled=!1,this.scene.add(this.splash)}update(e,t,i){let n=this.rain.geometry.attributes.position.array,s=this.rainData,a=s.length/3;for(let c=0;c<a;c++){s[c*3+1]-=e*16,s[c*3]-=e*1.5,s[c*3+1]<0&&(s[c*3+1]+=20,s[c*3]=Math.random()*60-30,s[c*3+2]=Math.random()*60-30);let h=i.x+s[c*3],u=i.z+s[c*3+2],d=s[c*3+1],p=Math.floor(h),f=Math.floor(u);p>=0&&f>=0&&p<46&&f<35&&this.map.roof[f*46+p]&&d<gt+.3&&(d=-50),n[c*6]=h,n[c*6+1]=d,n[c*6+2]=u,n[c*6+3]=h+.03,n[c*6+4]=d+.42,n[c*6+5]=u}this.rain.geometry.attributes.position.needsUpdate=!0;let o=this.splash.geometry.attributes.position.array;for(let c=0;c<o.length;c+=3){let h=i.x+Math.random()*30-15,u=i.z+Math.random()*30-15,d=Math.floor(h),p=Math.floor(u),f=d>=0&&p>=0&&d<46&&p<35&&this.map.roof[p*46+d];o[c]=h,o[c+1]=f?-50:Math.random()*.06,o[c+2]=u}this.splash.geometry.attributes.position.needsUpdate=!0,this.nextLightning-=e,this.nextLightning<0&&(this.lightning=1,this.nextLightning=12+Math.random()*20,this.thunderIn=.6+Math.random()*1.5),this.thunderIn!==void 0&&(this.thunderIn-=e,this.thunderIn<0&&(this.thunderIn=void 0,this.onThunder&&this.onThunder()));let l=this.lightning>0?Math.random()>.3?this.lightning:.1:0;this.lightning=Math.max(0,this.lightning-e*1.8),this.moon.intensity=.55+l*6,this.hemi.intensity=.35+l*1.2,this.sky.material.uniforms.flash.value=l,this.sky.material.uniforms.time.value=t;for(let c of this.policeLights){let h=(t*2.2+c.phase)%2,u=Math.sin(t*30)>0;c.red.intensity=h<1&&u?40:0,c.blue.intensity=h>=1&&u?55:0,c.r.material.color.setHex(h<1&&u?16715808:3145732),c.b.material.color.setHex(h>=1&&u?1065215:133168)}for(let c of this.flicker){let h=Math.random()<c.rate;c.light.intensity=h?c.base*.1:c.base*(.9+Math.random()*.1),c.fill&&(c.fill.intensity=h?.3:c.fillBase),c.mat&&c.mat.color.setHex(h?4202512:16756848)}this.swingLamp&&(this.swingLamp.rotation.z=Math.sin(t*1.3)*.18,this.swingLamp.rotation.x=Math.sin(t*.9)*.1);for(let c of this.dyn)c.t>0?(c.t-=e,c.l.intensity=Math.max(0,c.t/c.dur)**2*c.peak):c.l.intensity=0;if(Math.random()<.05)for(let c of this.leds)Math.random()<.2&&(c.visible=!c.visible);this.extraction&&(this.extraction.material.opacity=.12+Math.sin(t*3)*.05)}},Yx={uniforms:{tDiffuse:{value:null},time:{value:0},damage:{value:0},flash:{value:0},command:{value:0},vignette:{value:.9},grain:{value:.03},aberration:{value:.0015},suppress:{value:0},thermal:{value:0},stun:{value:0},resolution:{value:new Re(1,1)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`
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
    }`};function Dd(r,e,t,i,n,s){let a=r.getSize(new Re),o=new yl(r);o.addPass(new na(e,t));let l=null;s==="ultra"&&(l=new ir(e,t,a.x,a.y),l.output=ir.OUTPUT.Default,l.blendIntensity=.9,l.updateGtaoMaterial({radius:.6,distanceExponent:1,thickness:1,scale:1,samples:12}),o.addPass(l));let c=new na(i,n);c.clear=!1,c.clearDepth=!0,o.addPass(c);let h=new tr(new Re(a.x,a.y),s==="low"?.45:.62,.55,.72);o.addPass(h);let u=new er(Yx);return o.addPass(u),o.addPass(new vl),{composer:o,fin:u,bloom:h,gtao:l}}var la=class{constructor(e,t,i,n){this.N=i,this.pos=new Float32Array(i*3),this.vel=new Float32Array(i*3),this.col=new Float32Array(i*4),this.size=new Float32Array(i),this.life=new Float32Array(i),this.max=new Float32Array(i),this.grow=new Float32Array(i),this.grav=new Float32Array(i),this.drag=new Float32Array(i),this.a0=new Float32Array(i),this.rot=new Float32Array(i),this.next=0;let s=new It;s.setAttribute("position",new Vt(this.pos,3)),s.setAttribute("color",new Vt(this.col,4)),s.setAttribute("size",new Vt(this.size,1)),s.setAttribute("rot",new Vt(this.rot,1)),this.mat=new mt({transparent:!0,depthWrite:!1,blending:n?ai:Vn,uniforms:{map:{value:t},scale:{value:600}},vertexShader:`attribute float size; attribute vec4 color; attribute float rot; varying vec4 vC; varying float vR; uniform float scale;
        void main(){ vC = color; vR = rot; vec4 mv = modelViewMatrix*vec4(position,1.); gl_PointSize = size*scale/max(0.1,-mv.z); gl_Position = projectionMatrix*mv; }`,fragmentShader:`uniform sampler2D map; varying vec4 vC; varying float vR;
        void main(){ vec2 p = gl_PointCoord - 0.5; float c = cos(vR), s = sin(vR); p = mat2(c,-s,s,c)*p + 0.5; vec4 t = texture2D(map, p); gl_FragColor = vec4(vC.rgb*t.rgb, vC.a*t.a); if (gl_FragColor.a < 0.003) discard; }`}),this.points=new ls(s,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=n?11:10,e.add(this.points);for(let a=0;a<i;a++)this.pos[a*3+1]=-100}spawn(e,t,i,n,s,a,o,l,c,h,u,d,p,f=0,g=0){let m=this.next;return this.next=(this.next+1)%this.N,this.pos.set([e,t,i],m*3),this.vel.set([n,s,a],m*3),this.col.set([h,u,d,p],m*4),this.life[m]=o,this.max[m]=o,this.size[m]=l,this.grow[m]=c,this.grav[m]=f,this.drag[m]=g,this.a0[m]=p,this.rot[m]=Math.random()*6.28,m}update(e){for(let i=0;i<this.N;i++){if(this.life[i]<=0)continue;if(this.life[i]-=e,this.life[i]<=0){this.pos[i*3+1]=-100,this.col[i*4+3]=0;continue}let n=i*3,s=Math.max(0,1-this.drag[i]*e);this.vel[n]*=s,this.vel[n+1]=this.vel[n+1]*s-this.grav[i]*e,this.vel[n+2]*=s,this.pos[n]+=this.vel[n]*e,this.pos[n+1]+=this.vel[n+1]*e,this.pos[n+2]+=this.vel[n+2]*e,this.pos[n+1]<.01&&this.grav[i]>0&&(this.pos[n+1]=.01,this.vel[n+1]*=-.3,this.vel[n]*=.6,this.vel[n+2]*=.6),this.size[i]+=this.grow[i]*e;let a=this.life[i]/this.max[i];this.col[i*4+3]=this.a0[i]*Math.min(1,a*3)*(a<1,1),this.rot[i]+=e*.3}let t=this.points.geometry;t.attributes.position.needsUpdate=t.attributes.color.needsUpdate=t.attributes.size.needsUpdate=t.attributes.rot.needsUpdate=!0}},bl=class{constructor(e,t,i,n){this.scene=e,this.T=t,this.world=n,this.add=new la(e,t.glow,1500,!0),this.smoke=new la(e,t.smoke,1800,!1),this.fire=new la(e,t.flash,500,!0),this.decals=[];let s=new At(1,1);this.holeMat=new Je({map:t.bulletHole,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,roughness:1}),this.bloodMat=new Je({map:t.blood,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,roughness:.3}),this.scorchMat=new at({map:t.scorch,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4});for(let u=0;u<260;u++){let d=new le(s,this.holeMat);d.visible=!1,e.add(d),this.decals.push(d)}this.di=0,this.tracers=[];let a=new yt(.012,.012,1);a.translate(0,0,-.5);let o=new at({color:16765066,transparent:!0,blending:ai,depthWrite:!1});for(let u=0;u<40;u++){let d=new le(a,o.clone());d.visible=!1,e.add(d),this.tracers.push({m:d,t:0,from:new N,to:new N,len:0})}this.flashes=[];for(let u=0;u<12;u++){let d=new as(new Nn({map:t.flash,blending:ai,depthWrite:!1,transparent:!0}));d.visible=!1,e.add(d),this.flashes.push({s:d,t:0})}this.shells=[];let l=new Qe(.0045,.0045,.03,6);l.rotateZ(Math.PI/2);let c=new Je({color:13148240,metalness:1,roughness:.25});for(let u=0;u<40;u++){let d=new le(l,c);d.visible=!1,e.add(d),this.shells.push({m:d,v:new N,t:0,w:new N})}this.chunks=[];let h=new yt(1,1,1);for(let u=0;u<90;u++){let d=new le(h,i.drywall);d.castShadow=!0,d.visible=!1,e.add(d),this.chunks.push({m:d,v:new N,w:new N,t:0})}this.ci=0,this.si=0,this.ti=0,this.fi=0}decal(e,t,i="hole",n=.09){let s=this.decals[this.di];this.di=(this.di+1)%this.decals.length,s.material=i==="blood"?this.bloodMat:i==="scorch"?this.scorchMat:this.holeMat,s.position.set(e.x+t.x*.006,e.y+t.y*.006,e.z+t.z*.006),s.lookAt(e.x+t.x,e.y+t.y,e.z+t.z),s.rotateZ(Math.random()*6.28),s.scale.setScalar(n*(.8+Math.random()*.4)),s.visible=!0}clearDecals(){for(let e of this.decals)e.visible=!1}impact(e,t,i){let n=i==="metal"?14:i==="wood"?4:8;for(let a=0;a<n;a++){let o=new N(t.x+(Math.random()-.5)*1.4,t.y+(Math.random()-.5)*1.4+.3,t.z+(Math.random()-.5)*1.4).multiplyScalar(2+Math.random()*4);this.add.spawn(e.x,e.y,e.z,o.x,o.y,o.z,.15+Math.random()*.25,.025,-.05,1,.75,.4,1,9.8,1)}let s=i==="wood"?[.45,.35,.25]:[.55,.53,.5];for(let a=0;a<5;a++)this.smoke.spawn(e.x+t.x*.05,e.y+t.y*.05,e.z+t.z*.05,t.x*(.5+Math.random())+(Math.random()-.5)*.5,t.y*.5+Math.random()*.4,t.z*(.5+Math.random())+(Math.random()-.5)*.5,.7+Math.random()*.6,.12,.6,s[0],s[1],s[2],.45,-.1,2);for(let a=0;a<3;a++)this.chunk(e,t,.015+Math.random()*.02,1.2)}blood(e,t){for(let i=0;i<14;i++)this.smoke.spawn(e.x,e.y,e.z,t.x*(1+Math.random()*2)+(Math.random()-.5),t.y+(Math.random()-.3),t.z*(1+Math.random()*2)+(Math.random()-.5),.35+Math.random()*.3,.08,.5,.45,.02,.02,.85,3,3)}muzzle(e,t,i=1){let n=this.flashes[this.fi];this.fi=(this.fi+1)%this.flashes.length,n.s.position.copy(e),n.s.scale.setScalar(.35*i*(.8+Math.random()*.4)),n.s.material.rotation=Math.random()*6.28,n.s.visible=!0,n.t=.045;for(let s=0;s<3;s++)this.smoke.spawn(e.x,e.y,e.z,t.x*1.5+(Math.random()-.5)*.3,t.y*1.5+.3,t.z*1.5+(Math.random()-.5)*.3,.6,.06,.5,.7,.7,.72,.18,-.2,2.5);this.world.flash(e,16756832,18*i,.06,8)}tracer(e,t){let i=this.tracers[this.ti];this.ti=(this.ti+1)%this.tracers.length,i.from.copy(e),i.to.copy(t),i.len=e.distanceTo(t),i.t=0,i.m.position.copy(e),i.m.lookAt(t),i.m.visible=!0,i.speed=320}shell(e,t){let i=this.shells[this.si];this.si=(this.si+1)%this.shells.length,i.m.position.copy(e),i.v.copy(t),i.w.set(Math.random()*20,Math.random()*20,Math.random()*20),i.t=2.5,i.m.visible=!0,i.bounced=!1}chunk(e,t,i,n,s){let a=this.chunks[this.ci];this.ci=(this.ci+1)%this.chunks.length,a.m.position.copy(e),a.m.scale.set(i*(.5+Math.random()),i*(.5+Math.random()),i*(.5+Math.random())),s&&(a.m.material=s),a.v.set(t.x*n+(Math.random()-.5)*n,t.y*n+Math.random()*n,t.z*n+(Math.random()-.5)*n),a.w.set(Math.random()*10,Math.random()*10,Math.random()*10),a.t=4,a.m.visible=!0}explosion(e,t=1){for(let i=0;i<40*t;i++){let n=Math.random()*6.28,s=Math.random()*3.14,a=4+Math.random()*8;this.fire.spawn(e.x,e.y+.2,e.z,Math.cos(n)*Math.sin(s)*a,Math.abs(Math.cos(s))*a*.7,Math.sin(n)*Math.sin(s)*a,.25+Math.random()*.3,.5,2.5,1,.7,.35,1,0,6)}for(let i=0;i<60*t;i++){let n=Math.random()*6.28,s=Math.random()*5;this.add.spawn(e.x,e.y+.2,e.z,Math.cos(n)*s*2,Math.random()*7,Math.sin(n)*s*2,.6+Math.random()*.8,.03,0,1,.7,.3,1,9.8,.5)}for(let i=0;i<30*t;i++){let n=Math.random()*6.28,s=.5+Math.random()*2.5;this.smoke.spawn(e.x,e.y+.4,e.z,Math.cos(n)*s,.4+Math.random()*1.2,Math.sin(n)*s,3+Math.random()*3,.8,1.2,.18,.17,.16,.8,-.05,.9)}this.world.flash(e.clone().setY(e.y+.6),16748608,400*t,.5,16)}smokeCloud(e){for(let t=0;t<6;t++){let i=Math.random()*6.28,n=.4+Math.random()*1.4;this.smoke.spawn(e.x+(Math.random()-.5)*.4,.3+Math.random()*.6,e.z+(Math.random()-.5)*.4,Math.cos(i)*n,.12+Math.random()*.4,Math.sin(i)*n,7+Math.random()*3,1.3,.55,.72,.73,.75,.75,-.02,.55)}}fireArea(e,t){for(let i=0;i<3;i++){let n=Math.random()*6.28,s=Math.sqrt(Math.random())*t;this.fire.spawn(e.x+Math.cos(n)*s,.05,e.z+Math.sin(n)*s,(Math.random()-.5)*.3,1.2+Math.random()*1.5,(Math.random()-.5)*.3,.4+Math.random()*.5,.35,.6,1,.55,.2,.9,-1,1)}Math.random()<.4&&this.smoke.spawn(e.x+(Math.random()-.5)*t,1.2,e.z+(Math.random()-.5)*t,0,1,0,2.5,.6,1,.08,.07,.07,.6,-.2,.5)}sparkle(e,t){for(let i=0;i<24;i++){let n=Math.random()*6.28;this.add.spawn(e.x,e.y,e.z,Math.cos(n)*3,Math.random()*3,Math.sin(n)*3,.5,.05,-.05,t[0],t[1],t[2],1,5,2)}}ring(e,t,i=15){this.rings=this.rings||[];let n=new le(new Mn(.9,1,64),new at({color:t,transparent:!0,opacity:.9,blending:ai,depthWrite:!1,depthTest:!1,side:Gt}));n.rotation.x=-Math.PI/2,n.position.set(e.x,.1,e.z),n.renderOrder=998,this.scene.add(n),this.rings.push({m:n,t:0,maxR:i})}update(e,t){this.add.update(e),this.smoke.update(e),this.fire.update(e);let i=t?window.innerHeight*.5/Math.tan($i.degToRad(t.fov*.5)):600;this.add.mat.uniforms.scale.value=this.smoke.mat.uniforms.scale.value=this.fire.mat.uniforms.scale.value=i*.5;for(let n of this.flashes)n.t>0&&(n.t-=e,n.t<=0&&(n.s.visible=!1));for(let n of this.tracers){if(!n.m.visible)continue;n.t+=e*n.speed;let s=Math.min(3,n.len),a=Math.min(n.len,n.t),o=Math.max(0,a-s);n.m.position.copy(n.from).lerp(n.to,o/n.len),n.m.scale.set(1,1,Math.max(.01,a-o)),n.t>n.len+s&&(n.m.visible=!1)}for(let n of this.shells)n.t<=0||(n.t-=e,n.v.y-=9.8*e,n.m.position.addScaledVector(n.v,e),n.m.rotation.x+=n.w.x*e,n.m.rotation.y+=n.w.y*e,n.m.position.y<.01&&(n.m.position.y=.01,n.v.y*=-.35,n.v.x*=.5,n.v.z*=.5,n.w.multiplyScalar(.5),n.bounced||(n.bounced=!0,this.onShellBounce&&this.onShellBounce(n.m.position))),n.t<=0&&(n.m.visible=!1));for(let n of this.chunks){if(n.t<=0)continue;n.t-=e,n.v.y-=9.8*e,n.m.position.addScaledVector(n.v,e),n.m.rotation.x+=n.w.x*e,n.m.rotation.z+=n.w.z*e;let s=n.m.scale.y*.5;n.m.position.y<s&&(n.m.position.y=s,n.v.y*=-.25,n.v.x*=.6,n.v.z*=.6,n.w.multiplyScalar(.6)),n.t<=0&&(n.m.visible=!1)}if(this.rings)for(let n=this.rings.length-1;n>=0;n--){let s=this.rings[n];s.t+=e;let a=.5+s.t*s.maxR;s.m.scale.set(a,a,a),s.m.material.opacity=Math.max(0,1-s.t),s.t>1&&(this.scene.remove(s.m),s.m.geometry.dispose(),s.m.material.dispose(),this.rings.splice(n,1))}}};var El=class{constructor(){this.ctx=null,this.enabled=!0}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e;this.master=t.createGain(),this.master.gain.value=.8;let i=t.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=6,i.attack.value=.002,i.release.value=.2,this.muffle=t.createBiquadFilter(),this.muffle.type="lowpass",this.muffle.frequency.value=2e4,this.master.connect(this.muffle),this.muffle.connect(i),i.connect(t.destination),this.reverb=t.createConvolver(),this.reverb.buffer=this.impulse(1.6,2.6),this.wet=t.createGain(),this.wet.gain.value=.35,this.reverb.connect(this.wet),this.wet.connect(this.master);let n=t.sampleRate*2;this.noise=t.createBuffer(1,n,t.sampleRate);let s=this.noise.getChannelData(0);for(let l=0;l<n;l++)s[l]=Math.random()*2-1;this.brown=t.createBuffer(1,n,t.sampleRate);let a=this.brown.getChannelData(0),o=0;for(let l=0;l<n;l++)o=(o+.02*(Math.random()*2-1))/1.02,a[l]=o*3.5;this.startAmbient()}impulse(e,t){let i=this.ctx,n=i.sampleRate*e,s=i.createBuffer(2,n,i.sampleRate);for(let a=0;a<2;a++){let o=s.getChannelData(a);for(let l=0;l<n;l++)o[l]=(Math.random()*2-1)*Math.pow(1-l/n,t)}return s}setListener(e,t,i){if(!this.ctx)return;let n=this.ctx.listener,s=this.ctx.currentTime;n.positionX?(n.positionX.setValueAtTime(e.x,s),n.positionY.setValueAtTime(e.y,s),n.positionZ.setValueAtTime(e.z,s),n.forwardX.setValueAtTime(t.x,s),n.forwardY.setValueAtTime(t.y,s),n.forwardZ.setValueAtTime(t.z,s),n.upX.setValueAtTime(i.x,s),n.upY.setValueAtTime(i.y,s),n.upZ.setValueAtTime(i.z,s)):(n.setPosition(e.x,e.y,e.z),n.setOrientation(t.x,t.y,t.z,i.x,i.y,i.z))}deafen(e,t){if(!this.ctx)return;let i=this.ctx.currentTime,n=this.muffle.frequency;n.cancelScheduledValues(i),n.setValueAtTime(300+(1-e)*3e3,i),n.exponentialRampToValueAtTime(2e4,i+t)}out(e,t,i,n=3,s=.3){let a=this.ctx,o=a.createGain();o.gain.value=i;let l=o;if(t){let c=a.createBiquadFilter();c.type="lowpass",c.frequency.value=650,o.connect(c),l=c,o.gain.value=i*.55}if(e){let c=a.createPanner();c.panningModel="HRTF",c.distanceModel="inverse",c.refDistance=n,c.maxDistance=200,c.rolloffFactor=1.1,c.positionX?(c.positionX.value=e.x,c.positionY.value=e.y,c.positionZ.value=e.z):c.setPosition(e.x,e.y,e.z),l.connect(c),l=c}if(l.connect(this.master),s){let c=a.createGain();c.gain.value=s,l.connect(c),c.connect(this.reverb)}return o}noiseSrc(e=1){let t=this.ctx.createBufferSource();return t.buffer=this.noise,t.playbackRate.value=e,t}env(e,t,i,n,s){e.gain.setValueAtTime(1e-4,t),e.gain.exponentialRampToValueAtTime(n,t+i),e.gain.exponentialRampToValueAtTime(1e-4,t+i+s)}shot(e,t,i,n){if(!this.ctx)return;let s=this.ctx,a=s.currentTime,o={rifle:{f:1400,q:.6,dec:.22,thump:70,vol:1,crack:3800},smg:{f:1800,q:.8,dec:.13,thump:95,vol:.75,crack:3e3},shotgun:{f:700,q:.5,dec:.38,thump:50,vol:1.2,crack:2200},dmr:{f:1e3,q:.5,dec:.35,thump:55,vol:1.3,crack:4200},pistol:{f:1600,q:.9,dec:.14,thump:110,vol:.7,crack:3200}}[e]||{},l=this.out(t,i,(n?.55:1)*o.vol,n?1:6,.45),c=this.noiseSrc(.9+Math.random()*.2),h=s.createBiquadFilter();h.type="bandpass",h.frequency.value=o.f*(.9+Math.random()*.2),h.Q.value=o.q;let u=s.createGain();this.env(u,a,.002,1.4,o.dec),c.connect(h),h.connect(u),u.connect(l),c.start(a,Math.random()),c.stop(a+o.dec+.1);let d=this.noiseSrc(1.5),p=s.createBiquadFilter();p.type="highpass",p.frequency.value=o.crack;let f=s.createGain();this.env(f,a,.001,.9,.05),d.connect(p),p.connect(f),f.connect(l),d.start(a,Math.random()),d.stop(a+.1);let g=s.createOscillator();g.type="sine",g.frequency.setValueAtTime(o.thump*2.2,a),g.frequency.exponentialRampToValueAtTime(o.thump*.5,a+.15);let m=s.createGain();if(this.env(m,a,.002,1.2,.18),g.connect(m),m.connect(l),g.start(a),g.stop(a+.25),!n){let x=this.noiseSrc(.5),v=s.createBiquadFilter();v.type="lowpass",v.frequency.value=500;let E=s.createGain();this.env(E,a+.02,.03,.5,.9),x.connect(v),v.connect(E),E.connect(l),x.start(a,Math.random()),x.stop(a+1.1)}}play(e,t,i=!1,n=1){if(!this.ctx)return;let s=this.ctx,a=s.currentTime,o=this.out(t,i,n,2,.25),l=(h,u,d,p,f,g,m=1,x=0)=>{let v=this.noiseSrc(m),E=s.createBiquadFilter();E.type=u,E.frequency.value=h,E.Q.value=d;let _=s.createGain();this.env(_,a+x,p,f,g),v.connect(E),E.connect(_),_.connect(o),v.start(a+x,Math.random()),v.stop(a+x+p+g+.05)},c=(h,u,d,p,f,g,m=0)=>{let x=s.createOscillator();x.type=d,x.frequency.setValueAtTime(h,a+m),x.frequency.exponentialRampToValueAtTime(Math.max(1,u),a+m+p+g);let v=s.createGain();this.env(v,a+m,p,f,g),x.connect(v),v.connect(o),x.start(a+m),x.stop(a+m+p+g+.05)};switch(e){case"step":l(500+Math.random()*300,"bandpass",1.2,.005,.5,.08,.8),l(2500,"highpass",1,.002,.12,.03,1,.02);break;case"stepWet":l(900,"bandpass",.8,.005,.5,.12,.7),l(4e3,"highpass",1,.01,.2,.1);break;case"reload":l(2400,"bandpass",3,.002,.6,.04),l(1600,"bandpass",4,.002,.8,.05,1,.35),c(900,600,"square",.002,.05,.03,.36);break;case"bolt":l(3e3,"bandpass",5,.002,.7,.04),l(2e3,"bandpass",5,.002,.7,.05,1,.12);break;case"shell":c(5200,4800,"triangle",.001,.08,.08),c(6100,5900,"triangle",.001,.05,.05,.09);break;case"empty":l(3500,"bandpass",6,.001,.5,.03);break;case"hit":l(300,"lowpass",1,.002,1.2,.12),c(160,60,"sine",.002,.8,.1);break;case"hitmarker":c(1800,1700,"square",.001,.08,.04);break;case"headshot":c(2600,2400,"square",.001,.1,.05),l(6e3,"highpass",1,.001,.4,.06);break;case"impactWall":l(1800+Math.random()*800,"bandpass",1.5,.001,.6,.06);break;case"impactWood":l(700,"bandpass",2,.001,.8,.08);break;case"ricochet":c(3e3+Math.random()*1500,900,"sine",.001,.12,.35);break;case"glass":for(let h=0;h<6;h++)c(3e3+Math.random()*4e3,2e3,"sine",.001,.15,.2+Math.random()*.3,h*.04);l(6e3,"highpass",1,.002,.7,.3);break;case"wood":l(400,"bandpass",1,.003,1.2,.25,.6),l(1200,"bandpass",2,.002,.6,.15,1,.05);break;case"explosion":{let h=s.createBufferSource();h.buffer=this.brown;let u=s.createGain();this.env(u,a,.005,3.5,1.8);let d=s.createBiquadFilter();d.type="lowpass",d.frequency.setValueAtTime(3e3,a),d.frequency.exponentialRampToValueAtTime(120,a+1.5),h.connect(d),d.connect(u),u.connect(o),h.start(a),h.stop(a+2),c(90,25,"sine",.005,2.5,1.2),l(2500,"bandpass",.5,.001,1.5,.2);break}case"flashbang":l(3e3,"highpass",.5,.001,3,.25),c(80,30,"sine",.002,2,.4);break;case"pin":l(5e3,"bandpass",6,.001,.4,.04),c(2800,2700,"triangle",.001,.08,.2,.05);break;case"bounce":l(1500,"bandpass",3,.001,.5,.05);break;case"smoke":{let h=this.noiseSrc(.6),u=s.createBiquadFilter();u.type="bandpass",u.frequency.value=1800;let d=s.createGain();d.gain.setValueAtTime(1e-4,a),d.gain.exponentialRampToValueAtTime(.5,a+.1),d.gain.exponentialRampToValueAtTime(1e-4,a+3),h.connect(u),u.connect(d),d.connect(o),h.start(a),h.stop(a+3);break}case"beep":c(1900,1900,"square",.002,.15,.08);break;case"beepFast":for(let h=0;h<4;h++)c(2200,2200,"square",.002,.12,.05,h*.12);break;case"pulse":c(70,40,"sine",.01,1.5,.8),c(400,120,"sine",.01,.3,.6);break;case"heartbeat":c(60,40,"sine",.01,1.2,.12),c(55,35,"sine",.01,.9,.12,.2);break;case"emp":c(120,2400,"sawtooth",.02,.4,.6),l(4e3,"bandpass",2,.01,.6,.5);break;case"zap":c(800,200,"sawtooth",.002,.5,.4),l(3e3,"bandpass",1,.002,.8,.4);break;case"fire":{let h=s.createBufferSource();h.buffer=this.brown;let u=s.createGain();this.env(u,a,.2,1.4,1.2),h.connect(u),u.connect(o),h.start(a),h.stop(a+1.6),l(2e3,"bandpass",.5,.1,.4,1);break}case"whiz":{let h=s.createOscillator();h.type="sine";let u=s.createGain();h.frequency.setValueAtTime(2400,a),h.frequency.exponentialRampToValueAtTime(700,a+.18),this.env(u,a,.01,.25,.16),h.connect(u),u.connect(o),h.start(a),h.stop(a+.25),l(5e3,"bandpass",2,.01,.4,.12);break}case"thunder":{let h=s.createBufferSource();h.buffer=this.brown;let u=s.createGain();u.gain.setValueAtTime(1e-4,a),u.gain.exponentialRampToValueAtTime(2.2,a+.15),u.gain.exponentialRampToValueAtTime(.6,a+1),u.gain.exponentialRampToValueAtTime(1e-4,a+4);let d=s.createBiquadFilter();d.type="lowpass",d.frequency.value=400,h.loop=!0,h.connect(d),d.connect(u),u.connect(o),h.start(a),h.stop(a+4.2);break}case"ui":c(1200,1500,"sine",.002,.12,.06);break;case"uiBig":c(300,600,"sawtooth",.005,.2,.25),c(600,1200,"sine",.005,.2,.3,.1);break;case"radio":l(2500,"bandpass",2,.002,.3,.12),c(1400,1400,"square",.001,.08,.05,.13);break;case"plant":for(let h=0;h<3;h++)c(1e3+h*300,1e3+h*300,"square",.002,.12,.05,h*.1);l(800,"bandpass",3,.002,.6,.08);break;case"reinforce":l(200,"lowpass",1,.01,1.2,.5),c(220,180,"square",.01,.15,.3),l(3e3,"bandpass",4,.01,.3,.3,1,.3);break;case"melee":l(500,"bandpass",1,.002,1.3,.15);break;case"grunt":c(180,120,"sawtooth",.01,.15,.15);break;case"bandage":l(3e3,"bandpass",1,.05,.3,.6);break;case"tinnitus":{let h=s.createOscillator();h.frequency.value=4100;let u=s.createGain();u.gain.setValueAtTime(1e-4,a),u.gain.exponentialRampToValueAtTime(.12*n,a+.05),u.gain.exponentialRampToValueAtTime(1e-4,a+4.5),h.connect(u),u.connect(this.ctx.destination),h.start(a),h.stop(a+4.6);break}}}startAmbient(){let e=this.ctx,t=e.createBufferSource();t.buffer=this.noise,t.loop=!0;let i=e.createBiquadFilter();i.type="bandpass",i.frequency.value=2800,i.Q.value=.4;let n=e.createGain();n.gain.value=.09,t.connect(i),i.connect(n),n.connect(this.master),t.start(),this.rainGain=n;let s=e.createBufferSource();s.buffer=this.brown,s.loop=!0;let a=e.createGain();a.gain.value=.12;let o=e.createBiquadFilter();o.type="lowpass",o.frequency.value=260,s.connect(o),o.connect(a),a.connect(this.master),s.start();let l=e.createOscillator();l.type="triangle";let c=e.createOscillator();c.frequency.value=.18;let h=e.createGain();h.gain.value=180,c.connect(h),h.connect(l.frequency),l.frequency.value=720;let u=e.createGain();u.gain.value=.006;let d=e.createBiquadFilter();d.type="lowpass",d.frequency.value=1200,l.connect(d),d.connect(u),u.connect(this.reverb),u.connect(this.master),l.start(),c.start()}setIndoor(e){this.rainGain&&this.rainGain.gain.setTargetAtTime(e?.035:.1,this.ctx.currentTime,.4)}};var Si={HK416:{name:"HK416",cal:"5,56\xD745mm",type:"rifle",dmg:34,rpm:850,mag:30,mags:5,reload:2.4,spread:.028,ads:.0035,recoil:.016,hrecoil:.006,auto:!0,range:40,optic:"holo",len:.86,fov:48,pitch:1},M4_BENELLI:{name:"Benelli M4",cal:"12 gauge",type:"shotgun",dmg:17,pellets:9,rpm:240,mag:7,mags:4,reload:.55,perShell:!0,spread:.07,ads:.05,recoil:.05,hrecoil:.015,auto:!1,range:9,optic:"ghost",len:.96,fov:58,pitch:.55},MP5:{name:"MP5A3",cal:"9\xD719mm",type:"smg",dmg:26,rpm:800,mag:30,mags:5,reload:2.1,spread:.03,ads:.006,recoil:.009,hrecoil:.005,auto:!0,range:20,optic:"reddot",len:.68,fov:55,pitch:1.35},SCAR:{name:"FN SCAR-L",cal:"5,56\xD745mm",type:"rifle",dmg:37,rpm:625,mag:30,mags:5,reload:2.5,spread:.027,ads:.003,recoil:.018,hrecoil:.006,auto:!0,range:45,optic:"acog",len:.89,fov:38,pitch:.95},MK14:{name:"Mk 14 EBR",cal:"7,62\xD751mm",type:"dmr",dmg:64,rpm:380,mag:20,mags:4,reload:2.8,spread:.035,ads:.0012,recoil:.04,hrecoil:.008,auto:!1,range:70,optic:"acog",len:1.05,fov:30,pitch:.8},VECTOR:{name:"KRISS Vector",cal:".45 ACP",type:"smg",dmg:25,rpm:1100,mag:25,mags:5,reload:2.2,spread:.032,ads:.006,recoil:.008,hrecoil:.006,auto:!0,range:16,optic:"reddot",len:.62,fov:56,pitch:1.2},UMP45:{name:"HK UMP45",cal:".45 ACP",type:"smg",dmg:31,rpm:600,mag:25,mags:5,reload:2.3,spread:.03,ads:.0055,recoil:.012,hrecoil:.005,auto:!0,range:20,optic:"holo",len:.69,fov:55,pitch:1.1},AK12:{name:"AK-12",cal:"5,45\xD739mm",type:"rifle",dmg:36,rpm:700,mag:30,mags:5,reload:2.6,spread:.03,ads:.0035,recoil:.019,hrecoil:.008,auto:!0,range:40,optic:"reddot",len:.94,fov:50,pitch:.9,curved:!0},SAIGA:{name:"Saiga-12K",cal:"12 gauge",type:"shotgun",dmg:16,pellets:9,rpm:300,mag:10,mags:3,reload:2.9,spread:.075,ads:.055,recoil:.045,hrecoil:.016,auto:!1,range:9,optic:"reddot",len:.9,fov:58,pitch:.6,curved:!0},P90:{name:"FN P90",cal:"5,7\xD728mm",type:"smg",dmg:24,rpm:900,mag:50,mags:4,reload:2.7,spread:.03,ads:.006,recoil:.007,hrecoil:.004,auto:!0,range:22,optic:"reddot",len:.5,fov:56,pitch:1.4,bullpup:!0},GLOCK:{name:"Glock 17",cal:"9\xD719mm",type:"pistol",dmg:27,rpm:420,mag:17,mags:4,reload:1.7,spread:.035,ads:.008,recoil:.022,hrecoil:.006,auto:!1,range:18,optic:"iron",len:.2,fov:62,pitch:1.3},P226:{name:"SIG P226",cal:"9\xD719mm",type:"pistol",dmg:29,rpm:400,mag:15,mags:4,reload:1.8,spread:.034,ads:.0075,recoil:.024,hrecoil:.006,auto:!1,range:18,optic:"iron",len:.2,fov:62,pitch:1.25},USP45:{name:"HK USP .45",cal:".45 ACP",type:"pistol",dmg:35,rpm:360,mag:12,mags:4,reload:1.8,spread:.036,ads:.008,recoil:.03,hrecoil:.008,auto:!1,range:18,optic:"iron",len:.21,fov:62,pitch:1}},bi=[{id:"vulto",name:"VULTO",real:"Sgt. Iara Monteiro",origin:"Brasil \xB7 BOPE",role:"Reconhecimento",look:{camo:"multicam",cols:[[96,104,70],[128,112,80],[70,74,50],[150,136,100]],pants:"same",vest:"plate",vestCol:6052414,head:"boonie",headCol:6974024,face:"paint",skin:7031350,gear:["sensors","pouchL"],build:.95},color:3134463,primary:"HK416",secondary:"GLOCK",speed:1.06,armor:1,ability:{key:"pulse",name:"Pulso S\xEDsmico",charges:3,desc:"Crava um sensor no ch\xE3o que l\xEA vibra\xE7\xF5es de passos: revela todos os defensores num raio de 15 m atrav\xE9s das paredes por 5 s para todo o time."},gadget:"flash",bio:"Rastreadora de selva. L\xEA o pr\xE9dio como l\xEA a mata."},{id:"trovao",name:"TROV\xC3O",real:"Cb. Diego Arantes",origin:"Brasil \xB7 COT/PF",role:"Brecha pesada",look:{camo:"woodland",cols:[[70,66,50],[44,46,36],[96,84,60],[30,28,24]],pants:"same",vest:"heavy",vestCol:4867638,head:"faceshield",headCol:3815984,face:"balaclava",skin:9068616,gear:["charges","toolbelt"],build:1.12},color:16753183,primary:"M4_BENELLI",secondary:"P226",speed:.94,armor:.85,ability:{key:"breach",name:"Carga Hidr\xE1ulica",charges:2,desc:"Fixa uma carga de corte hidr\xE1ulico em parede macia, refor\xE7ada ou barricada e abre um rombo de 3 m. \xDAnica forma de atravessar paredes refor\xE7adas. Pressione F de novo para detonar."},gadget:"flash",bio:"Ex-engenheiro de demoli\xE7\xE3o. Nenhuma parede \xE9 definitiva."},{id:"egide",name:"\xC9GIDE",real:"Ten. Hana Kobayashi",origin:"Jap\xE3o \xB7 SAT",role:"M\xE9dica de combate",look:{camo:"digital",cols:[[52,64,86],[36,44,62],[74,86,104],[26,30,42]],pants:"same",vest:"medic",vestCol:2896964,head:"cap",headCol:1975862,face:"bare",skin:12884602,gear:["medpack","pouchL"],build:.92},color:7208842,primary:"MP5",secondary:"GLOCK",speed:1,armor:1,ability:{key:"stim",name:"Estimulante de Campo",charges:4,desc:"Injeta em si ou no aliado \xE0 frente: +45 de vida, estanca sangramentos e recupera membros feridos. Ordene pelo Modo Comando para curar quem precisa."},gadget:"smoke",bio:"Cirurgi\xE3 de trauma que trocou o hospital pela linha de frente."},{id:"nevoa",name:"N\xC9VOA",real:"Sgt. Mila Novak",origin:"Pol\xF4nia \xB7 GROM",role:"Oculta\xE7\xE3o t\xE9rmica",look:{camo:"urban",cols:[[118,120,124],[84,86,90],[150,152,154],[56,58,62]],pants:"same",vest:"rig",vestCol:3948356,head:"hood",headCol:4869458,face:"thermal",skin:14202010,gear:["canisters","pouchL"],build:.94},color:13224447,primary:"SCAR",secondary:"USP45",speed:1,armor:1,ability:{key:"smoke",name:"Fuma\xE7a + Visor T\xE9rmico",charges:3,desc:"Lan\xE7a granadas de fuma\xE7a espessa. Seu visor t\xE9rmico enxerga corpos quentes atrav\xE9s da fuma\xE7a e no escuro (passivo, at\xE9 25 m)."},gadget:"flash",bio:"Some na fuma\xE7a e aparece do lado errado da sala."},{id:"falcao",name:"FALC\xC3O",real:"Sgt. Omar Haddad",origin:"Jord\xE2nia \xB7 SRR",role:"Atirador / anti-gadget",look:{camo:"tiger",cols:[[150,128,90],[96,78,52],[184,162,120],[62,50,34]],pants:"same",vest:"plate",vestCol:8021832,head:"shemagh",headCol:11837564,face:"goggles",skin:10120268,gear:["ghillie","antenna"],build:1},color:16735944,primary:"MK14",secondary:"USP45",speed:.98,armor:.95,ability:{key:"emp",name:"Granada EMP",charges:2,desc:"Pulso eletromagn\xE9tico de 8 m: destr\xF3i c\xE2meras, minas e cancela o sensor de batimentos inimigo. Prepara o caminho para a invas\xE3o."},gadget:"frag",bio:"Paci\xEAncia de atirador de elite, precis\xE3o cir\xFArgica."}],Pi=[{id:"muralha",name:"MURALHA",real:"Sgt. Bruna Teixeira",origin:"Brasil \xB7 GATE",role:"Fortifica\xE7\xE3o",look:{camo:"solid",cols:[[38,40,44],[34,36,40],[44,46,50],[30,32,36]],pants:"same",vest:"heavy",vestCol:2763824,head:"faceshield",headCol:2500652,face:"balaclava",skin:8015928,gear:["plates","toolbelt"],build:1.1},color:16728128,primary:"VECTOR",secondary:"GLOCK",speed:.92,armor:.82,ability:{key:"reinforce",name:"Refor\xE7o Bal\xEDstico",charges:6,desc:"Refor\xE7a paredes macias com placas de a\xE7o: ficam imunes a tiros e explosivos comuns. S\xF3 a carga hidr\xE1ulica as atravessa."},gadget:"frag",bio:"Transforma qualquer c\xF4modo num cofre."},{id:"arapuca",name:"ARAPUCA",real:"Cb. Tom\xE1s Ferreira",origin:"Portugal \xB7 GOE",role:"Armadilhas",look:{camo:"flecktarn",cols:[[58,62,44],[34,38,28],[86,78,54],[22,22,18]],pants:"same",vest:"rig",vestCol:3817004,head:"beanie",headCol:2895398,face:"goggles",skin:12159594,gear:["mines","backpack"],build:1},color:16765503,primary:"UMP45",secondary:"P226",speed:1,armor:1,ability:{key:"trap",name:"Mina de Choque",charges:3,desc:"Mina de press\xE3o quase invis\xEDvel no ch\xE3o. Quem pisa toma 35 de dano, fica atordoado e \xE9 revelado para a equipe."},gadget:"frag",bio:"Pensa tr\xEAs passos \xE0 frente do invasor."},{id:"sentinela",name:"SENTINELA",real:"Sgt. Ana Kowalczyk",origin:"EUA \xB7 HRT",role:"Vigil\xE2ncia",look:{camo:"digital",cols:[[54,58,62],[34,36,40],[76,80,84],[22,24,26]],pants:"same",vest:"plate",vestCol:2303530,head:"nvg",headCol:1974308,face:"bare",skin:14728354,gear:["antenna","tablet"],build:.97},color:4587474,primary:"AK12",secondary:"USP45",speed:1,armor:.95,ability:{key:"camera",name:"C\xE2mera Blindada",charges:2,desc:"Fixa uma c\xE2mera de vis\xE3o noturna na parede. Atacantes no campo de vis\xE3o s\xE3o marcados para toda a equipe em tempo real."},gadget:"frag",bio:"V\xEA o pr\xE9dio inteiro sem sair do lugar."},{id:"brasa",name:"BRASA",real:"Sd. Rafael Quintero",origin:"M\xE9xico \xB7 FES",role:"Nega\xE7\xE3o de \xE1rea",look:{camo:"tiger",cols:[[46,42,36],[64,44,32],[28,26,22],[74,54,38]],pants:"solid",vest:"rig",vestCol:3812902,head:"gasmask",headCol:2762790,face:"gasmask",skin:9067070,gear:["fueltank"],build:1.05},color:16742938,primary:"SAIGA",secondary:"GLOCK",speed:.96,armor:.9,ability:{key:"fire",name:"Granada Incendi\xE1ria",charges:2,desc:"Termita que incendeia uma \xE1rea de 3 m por 10 s. Fecha corredores e expulsa invasores de cobertura."},gadget:"frag",bio:"Se n\xE3o d\xE1 pra segurar a porta, ele incendeia ela."},{id:"espectro",name:"ESPECTRO",real:"Ten. Lars Eriksen",origin:"Noruega \xB7 FSK",role:"Intelig\xEAncia",look:{camo:"arctic",cols:[[150,156,162],[110,116,124],[190,194,198],[70,76,84]],pants:"solid",vest:"plate",vestCol:3027512,head:"helmet",headCol:3817286,face:"skull",skin:15255728,gear:["dish","pouchL"],build:1.02},color:10710015,primary:"P90",secondary:"P226",speed:1.04,armor:1,ability:{key:"heartbeat",name:"Sensor de Batimentos",charges:4,desc:"Varredura card\xEDaca de 20 m: revela atacantes atrav\xE9s de paredes por 4 s para toda a equipe."},gadget:"frag",bio:"Ouve um cora\xE7\xE3o acelerado a vinte metros."}],Ld=[...bi,...Pi];var ca=class{constructor(e,t,i,n){this.game=e,this.op=t,this.team=i,this.slot=n,this.id=t.id,this.isPlayer=!1,this.kills=0,this.deaths=0,this.shots=0,this.hits=0,this.parts=null}reset(e,t,i){let n=this.op;this.x=e,this.z=t,this.yaw=i,this.pitch=0,this.vx=0,this.vz=0,this.hp=100,this.alive=!0,this.crouch=!1,this.crouchT=0,this.lean=0,this.leanT=0,this.sprinting=!1,this.speedNow=0,this.walkPhase=Math.random()*3,this.lastStep=0,this.weapons=[n.primary,n.secondary].map(s=>({key:s,w:Si[s],mag:Si[s].mag,reserve:Si[s].mag*(Si[s].mags-1)})),this.wi=0,this.fireCD=0,this.reloadT=0,this.reloadTotal=0,this.switchT=0,this.charges=n.ability.charges,this.gadgets=n.gadget==="frag"?1:2,this.bandages=2,this.bandageT=0,this.injury={leg:0,arm:0},this.bleed=0,this.stun=0,this.blind=0,this.suppress=0,this.reveal={atk:0,def:0},this.carrying=null,this.deathT=0,this.recoil=0,this.spreadBloom=0,this.lastHitBy=null,this.abilityCD=0,this.melee=0,this.path=null,this.pi=0,this.repath=0,this.target=null,this.reactT=0,this.order=null,this.state="idle",this.stuckT=0,this.burst=0,this.burstPause=0,this.aimErr=.1,this.thinkT=Math.random()*.2,this.heard=null,this.tasks=[],this.taskT=0,this.flags={},this.parts&&(this.parts.root.visible=!this.isPlayer,this.parts.root.rotation.set(0,i,0),this.parts.root.position.set(e,0,t),this.parts.setWeapon(n.primary),this.parts.xray.visible=!1)}get weapon(){return this.weapons[this.wi]}get eyeY(){return 1.62-this.crouchT*.55}get speedMul(){let e=this.op.speed*(1-this.injury.leg*.35);return this.carrying&&(e*=.72),this.stun>0&&(e*=.45),e}dir(){let e=Math.cos(this.pitch);return{x:-Math.sin(this.yaw)*e,y:Math.sin(this.pitch),z:-Math.cos(this.yaw)*e}}hitSpheres(){let e=this.eyeY,t=this.x,i=this.z;if(!this.alive)return[];let n=-Math.sin(this.yaw)*.05,s=-Math.cos(this.yaw)*.05,a=this.leanT*.3,o=Math.cos(this.yaw)*a,l=-Math.sin(this.yaw)*a;return[[t+n+o,e+.02,i+s+l,.13,"head"],[t+o*.6,e-.33,i+l*.6,.24,"torso"],[t+o*.3,e-.66,i+l*.3,.21,"torso"],[t,(e-.8)*.62,i,.19,"leg"],[t,Math.max(.15,(e-.8)*.22),i,.16,"leg"]]}damage(e,t,i,n,s){if(!this.alive)return!1;let a=this.game,o=t==="head"?4:t==="leg"||t==="arm"?.75:1;t!=="head"&&(o*=this.op.armor);let l=e*o;return this.hp-=l,this.lastHitBy=i,t==="leg"&&(this.injury.leg=Math.min(1,this.injury.leg+.5)),t==="arm"&&(this.injury.arm=Math.min(1,this.injury.arm+.5)),l>=18&&t!=="head"&&(this.bleed=Math.min(2.5,this.bleed+.6)),this.isPlayer?a.onPlayerHit(l,n,s):this.remote&&a.net?a.net.ui(this.remote,"onPlayerHit",[l,n,s]):i&&i.team!==this.team&&(this.heard={x:i.x,z:i.z,t:a.time},this.reactT=Math.min(this.reactT,.15)),this.hp<=0?(this.hp=0,a.kill(this,i,t==="head"),!0):!1}heal(e){this.hp=Math.min(100,this.hp+e),this.bleed=0,this.injury.leg=0,this.injury.arm=0}};var Zx={recruta:{react:.6,err0:.13,errMin:.035,head:.08,turn:4},veterano:{react:.38,err0:.08,errMin:.02,head:.18,turn:6.5},elite:{react:.24,err0:.05,errMin:.011,head:.3,turn:9}},$e=r=>document.getElementById(r),Qt=(r,e,t)=>Math.max(e,Math.min(t,r)),uh=(r,e)=>{let t=(e-r)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t},_i=(r,e)=>Math.atan2(-r,-e),dh={smoke:"smoke",emp:"emp",fire:"fire"},wl=class{constructor(e){Object.assign(this,e),this.keys={},this.mouse={left:!1,right:!1,pressed:!1,dx:0,dy:0},this.settings={sens:1,fov:78,difficulty:"veterano",volume:.8},this.time=0,this.running=!1,this.grenades=[],this.charges=[],this.traps=[],this.cameras=[],this.fires=[],this.smokes=[],this.dyn=new Ye,this.scene.add(this.dyn),this.killfeed=[],this.cmd={on:!1,t:0,energy:1,sel:new Set,mode:"move",pan:new N,zoom:26},this.intel={atk:new Map,def:new Map},this.soundRings=[],this.markers=[],this.gid=0,this.raycaster=new Lr,this.tmpV=new N,this.setupView(),this.hostageModel=Rd(this.mats),this.scene.add(this.hostageModel.root),this.fx.onShellBounce=t=>this.sound.play("shell",t,!1,.5),this.world.onThunder=()=>this.sound.play("thunder",null,!1,.8)}setupView(){let e=this.viewScene;this.vmHemi=new hs(12571903,3156e3,1.1),this.vmKey=new Hn(16773341,1.4),this.vmKey.position.set(.5,1,.3),this.vmFlash=new xi(16756832,0,3,2),this.vmFlash.position.set(.1,0,-.6),this.vmRim=new Hn(10335999,2),this.vmRim.position.set(-1,.4,-1),e.add(this.vmHemi,this.vmKey,this.vmFlash,this.vmRim),this.vm=new Ye,e.add(this.vm),this.vmFlashSprite=new as(new Nn({map:this.T.flash,blending:ai,depthWrite:!1,transparent:!0})),this.vmFlashSprite.visible=!1,this.vmState={kick:0,swayX:0,swayY:0,ads:0,equip:0},this.flashlight=new Xi(16773853,0,26,Math.PI/7,.4,1.4),this.flashlight.position.set(0,0,0),this.camera.add(this.flashlight),this.flashlight.target.position.set(0,0,-1),this.camera.add(this.flashlight.target),this.scene.add(this.camera)}setViewWeapon(e){for(;this.vm.children.length;)this.vm.remove(this.vm.children[0]);let t=e.weapon.key,i=ah(t,Si,this.mats,{view:!0}),n=oh(e.op,e.team,this.mats).camo,s=Ad(this.mats,n),a=new Ye;a.add(i.group),Si[t].type==="pistol"&&(s.position.set(0,-.03,.06),s.scale.setScalar(.9)),a.add(s),i.group.add(this.vmFlashSprite),this.vmFlashSprite.position.copy(i.muzzle.position).add(new N(0,0,-.04)),this.vm.add(a),this.vmModel=i,this.vmHolder=a,this.vmState.equip=1}newMatch(e,t,i,n){if(this.side=e,this.settings.difficulty=i,this.score={atk:0,def:0},this.round=0,this.agents)for(let s of this.agents)this.scene.remove(s.parts.root);this.agents=[],bi.forEach((s,a)=>this.agents.push(new ca(this,s,"atk",a))),Pi.forEach((s,a)=>this.agents.push(new ca(this,s,"def",a)));for(let s of this.agents)s.parts=ml(s.op,s.team,this.mats,Si),this.scene.add(s.parts.root);this.playerHome=this.agents.find(s=>s.op.id===t);for(let s of this.agents)s.homeRemote=null,s.homeHuman=!1,s.pname=null,s.hs=0;this.rescues=0,n&&n(this),this.startRound()}startRound(){this.round++,this.map.reset(),this.fx.clearDecals();for(let n of[this.grenades,this.charges,this.traps,this.cameras,this.fires,this.smokes]){for(let s of n)s.mesh&&this.dyn.remove(s.mesh);n.length=0}for(;this.dyn.children.length;)this.dyn.remove(this.dyn.children[0]);this.intel.atk.clear(),this.intel.def.clear(),this.killfeed=[],this.renderKillfeed();let e=Pi.length,t=[2,3,4,7,8].sort(()=>Math.random()-.5),i=[Math.random()<.5?0:6,Math.random()<.5?1:5,t[0],t[1],t[2]];for(let n of this.agents){let s=n.team==="atk"?Rt.attackSpawn[n.slot]:Rt.defendSpawn[n.slot];n.isPlayer=n===this.playerHome,n.remote=n.homeRemote||null,n.human=n.isPlayer||!!n.homeHuman,n.reset(s[0],s[1],n.team==="atk"?0:Math.PI),n.anchor=Rt.anchors[i[n.slot]],n.stage=0,n.entry=Rt.entries[[0,1,0,2,4][n.slot]],n.team==="atk"&&Math.random()<.35&&(n.entry=Rt.entries[[3,5][Math.floor(Math.random()*2)]]),n.op.id==="trovao"&&(n.entry=Rt.entries[1]),n.roamer=n.team==="def"&&(n.slot===4||n.slot===2)}this.player=this.playerHome,this.player.parts.root.visible=!1,this.setDefenderTasks(),this.hostage={x:Rt.hostage.x,z:Rt.hostage.z,state:"kneel",follower:null,hp:100,yaw:0,walk:0},this.phase="prep",this.phaseT=25,this.timeScale=1,this.roundOver=!1,this.cmd.energy=1,this.cmd.on=!1,this.cmd.sel.clear(),this.cmd.pan.set(this.player.x,0,this.player.z),this.stamina=1,this.adsT=0,this.camShake=0,this.flashT=0,this.damageT=0,this.deadCam=null,this.interactT=0,this.progress=null,this.setViewWeapon(this.player),this.running=!0,this.lastRecoil=0,this.recoilAcc=0,this.stats=this.stats||{},this.banner(`RODADA ${this.round}`,this.player.team==="atk"?"Prepara\xE7\xE3o: planeje a invas\xE3o com [T] \u2014 Modo Comando":"Prepara\xE7\xE3o: fortifique o cativeiro. Os invasores chegam em 25 s",4),this.sound.play("radio"),this.updateTeamBar(),this.net&&this.net.role==="host"&&this.net.onRoundStart()}setDefenderTasks(){let e=s=>this.agents.find(a=>a.op.id===s),t=e("muralha"),i=e("arapuca"),n=e("sentinela");t&&!t.isPlayer&&(t.tasks=[[15,7,14.5+1.5,7.5],[15,6,16.5,6.5],[15,8,16.5,8.5],[21,3,21.5,4.5],[24,3,24.5,4.5],[18,3,18.5,4.5]].map(([s,a,o,l])=>({kind:"reinforce",cx:s,cz:a,x:o,z:l}))),i&&!i.isPlayer&&(i.tasks=[[21.5,13.8],[26.5,8.5],[10.5,14]].map(([s,a])=>({kind:"trap",x:s,z:a}))),n&&!n.isPlayer&&(n.tasks=[{kind:"camera",x:7,z:14,cam:[6.06,2.5,14,-Math.PI/2]},{kind:"camera",x:21.5,z:22.6,cam:[21.5,2.6,23.94,0]}])}update(e){if(!this.running)return;if(this.net&&this.net.role==="client"){this.net.clientUpdate(e);return}let t=this.cmd.on&&this.phase==="action"&&!this.net;this.timeScale+=((t?.12:1)-this.timeScale)*Math.min(1,e*8);let i=Math.min(.05,e)*this.timeScale;this.time+=i,this.dtReal=e,this.cmd.on&&this.phase==="action"?(this.cmd.energy-=e/9,this.cmd.energy<=0&&(this.cmd.energy=0,this.toggleCommand(!1))):this.cmd.on||(this.cmd.energy=Math.min(1,this.cmd.energy+e/25)),this.cmd.t+=((this.cmd.on?1:0)-this.cmd.t)*Math.min(1,e*6),this.roundOver?(this.endT-=e,this.endT<=0&&this.afterRound()):(this.phaseT-=i,this.phase==="prep"&&this.phaseT<=0?(this.phase="action",this.phaseT=180,this.tellEach(s=>["banner","A\xC7\xC3O",s.team==="atk"?"Resgate o ref\xE9m e leve-o at\xE9 a zona de extra\xE7\xE3o":"Defenda o ref\xE9m. N\xE3o deixe sair do pr\xE9dio",2.5]),this.tellEach(()=>["uiSound","uiBig"])):this.phase==="action"&&this.phaseT<=0&&this.endRound("def","Tempo esgotado"));let n=this.player;n.alive&&this.updatePlayer(n,i);for(let s of this.agents){if(!s.alive){this.updateCorpse(s,i);continue}this.updateStatus(s,i),s.remote?this.net.updateRemote(s,i):s.isPlayer||this.updateBot(s,i),this.updateModel(s,i)}this.updateHostage(i),this.updateGadgets(i),this.updateIntel(i),this.updateCamera(e,i),this.fx.update(i,this.camera),this.world.update(i,this.time,this.camera.position),this.updateHUD(e),this.net&&this.net.hostTick(e)}tell(e,t,...i){e&&(e.isPlayer?this[t](...i):e.remote&&this.net&&this.net.ui(e.remote,t,i))}tellEach(e){let t=e(this.player);if(t&&this[t[0]](...t.slice(1)),!!this.net){for(let i of this.agents)if(i.remote){let n=e(i);n&&this.net.ui(i.remote,n[0],n.slice(1))}}}tellTeam(e,t,...i){this.tellEach(n=>n.team===e?[t,...i]:null)}radioTeam(e,t,i){this.tellEach(n=>n.team===e&&n!==t?["radio",t,i]:null)}updateStatus(e,t){if(e.bleed>0&&(e.hp-=e.bleed*t,e.hp<=0)){e.hp=0,this.kill(e,e.lastHitBy,!1,!0);return}if(e.stun=Math.max(0,e.stun-t),e.blind=Math.max(0,e.blind-t),e.suppress=Math.max(0,e.suppress-t*.8),e.reveal.atk=Math.max(0,e.reveal.atk-t),e.reveal.def=Math.max(0,e.reveal.def-t),e.fireCD-=t,e.abilityCD-=t,e.melee-=t,e.crouchT+=((e.crouch?1:0)-e.crouchT)*Math.min(1,t*10),e.leanT+=(e.lean-e.leanT)*Math.min(1,t*10),e.switchT>0&&(e.switchT-=t),e.reloadT>0&&!e.remote){e.reloadT-=t;let i=e.weapon;if(i.w.perShell)e.reloadT<=0&&i.mag<i.w.mag&&i.reserve>0&&(i.mag++,i.reserve--,this.sound.play("reload",e.isPlayer?null:this.v3(e.x,1.2,e.z),!1,.35),i.mag<i.w.mag&&i.reserve>0&&!(e.isPlayer&&this.mouse.left)&&(e.reloadT=i.w.reload));else if(e.reloadT<=0){let n=i.w.mag-i.mag,s=Math.min(n,i.reserve);i.mag+=s,i.reserve-=s}}if(e.bandageT>0&&(e.bandageT-=t,e.bandageT<=0&&e.remote&&this.net.ui(e.remote,"toast",["Torniquete aplicado"]),e.bandageT<=0&&(e.bleed=0,e.hp=Math.min(100,e.hp+10),e.injury.leg*=.5,e.injury.arm*=.5)),e.speedNow>1.8&&!e.crouch){let i=Math.floor(e.walkPhase/Math.PI);if(i!==e.lastStep){e.lastStep=i,this.recSrc=e;let n=this.v3(e.x,.1,e.z),s=e.sprinting?1:.55;if(e.isPlayer)this.sound.play(this.map.roof[Math.floor(e.z)*ut+Math.floor(e.x)]?"step":"stepWet",null,!1,.18);else{let a=!this.map.los(this.camera.position.x,this.camera.position.y,this.camera.position.z,e.x,1,e.z),o=!this.map.roof[Math.floor(e.z)*ut+Math.floor(e.x)];this.sound.play(o?"stepWet":"step",n,a,s*.9),e.team!==this.player.team&&this.player.alive&&this.soundCue(e.x,e.z,"step",a)}this.noise(e.x,e.z,e.sprinting?10:5,e.team,"step"),this.recSrc=null}}}updatePlayer(e,t){let i=this.keys,n=this.cmd.on,s=this.phase==="prep"&&e.team==="atk";if(!n){let y=.0022*this.settings.sens*(1-this.adsT*.45),M=e.injury.arm*.6;e.yaw-=this.mouse.dx*y,e.pitch=Qt(e.pitch-this.mouse.dy*y,-1.45,1.45),this.vmState.swayX+=this.mouse.dx*12e-5,this.vmState.swayY+=this.mouse.dy*12e-5;let P=(6e-4+M*.002+(1-this.stamina)*.0015)*(this.adsT>.5&&i.ShiftLeft?.15:1);e.yaw+=Math.sin(this.time*1.3)*P*t*4,e.pitch+=Math.cos(this.time*1.7)*P*t*3}this.mouse.dx=this.mouse.dy=0;let a=0,o=0;!n&&!s&&(a=(i.KeyD?1:0)-(i.KeyA?1:0),o=(i.KeyW?1:0)-(i.KeyS?1:0));let l=this.touchMove;!n&&!s&&l&&Math.hypot(l.x,l.y)>.12&&(a=l.x,o=-l.y);let c=this.mouse.right&&!n&&e.reloadT<=0&&!e.sprinting;this.adsT+=((c?1:0)-this.adsT)*Math.min(1,t*12),e.crouch=!!i.KeyC&&!n,e.sprinting=!!i.ShiftLeft&&o>0&&!e.crouch&&this.adsT<.3&&this.stamina>.05&&e.reloadT<=0&&e.injury.leg<1,this.stamina=Qt(this.stamina+(e.sprinting?-.14:.18)*t,0,1);let h=e.sprinting?5.3:e.crouch?1.5:i.AltLeft?1.4:3;h*=e.speedMul*(1-this.adsT*.4);let u=Math.max(1,Math.hypot(a,o)),d=-Math.sin(e.yaw),p=-Math.cos(e.yaw),f=Math.cos(e.yaw),g=-Math.sin(e.yaw),m=(d*o+f*a)/u*h,x=(p*o+g*a)/u*h,v=Math.min(1,t*9);if(e.vx+=(m-e.vx)*v,e.vz+=(x-e.vz)*v,this.moveAgent(e,t),e.lean=n?0:(i.KeyE?1:0)-(i.KeyQ?1:0),e.lean){let y=e.x+f*e.lean*.45,M=e.z+g*e.lean*.45;this.map.isBlockingAt(y,M)&&(e.lean*=.3)}if(n)return;let E=e.weapon;this.mouse.left&&e.reloadT>0&&E.w.perShell&&E.mag>0&&(e.reloadT=0);let _=e.fireCD<=0&&e.reloadT<=0&&e.switchT<=0&&!e.sprinting&&e.bandageT<=0&&!s;if((this.mouse.left||this.mouse.pressed)&&_&&(E.w.auto||this.mouse.pressed)&&(E.mag>0?this.fire(e):this.mouse.pressed&&(this.sound.play("empty",null,!1,.6),this.reload(e))),this.mouse.pressed=!1,!this.mouse.left||e.fireCD<-.12){let y=this.recoilAcc*Math.min(1,t*5);e.pitch-=y*.55,this.recoilAcc-=y}e.spreadBloom=Math.max(0,e.spreadBloom-t*.12);let w=this.hostage,A=w.state==="kneel"&&e.team==="atk"&&Math.hypot(w.x-e.x,w.z-e.z)<1.7&&this.phase==="action";this.canInteract=A?"Segure [X] para soltar e escoltar o ref\xE9m":w.follower===e?"[X] liberar ref\xE9m aqui":null,i.KeyX&&A?(this.interactT+=t,this.progress={t:this.interactT/1.4,label:"Soltando o ref\xE9m\u2026"},this.interactT>=1.4&&(this.net&&this.net.role==="client"?this.net.act("pick"):this.pickHostage(e),this.interactT=0,this.progress=null,i.KeyX=!1)):i.KeyX&&w.follower===e&&!this.xLatch?(this.net&&this.net.role==="client"?this.net.act("drop"):this.dropHostage(),this.xLatch=!0):(i.KeyX||(this.xLatch=!1),this.interactT>0&&(this.interactT=0,this.progress=null)),e.bandageT>0?this.progress={t:1-e.bandageT/3,label:"Aplicando torniquete\u2026"}:this.progress&&this.progress.label.startsWith("Aplicando")&&(this.progress=null)}onKey(e){let t=this.player;if(!this.running)return;if(e==="KeyT"){this.toggleCommand(!this.cmd.on);return}if(this.cmd.on){this.commandKey(e);return}if(!t.alive){e==="Space"&&this.takeOver();return}let i=this.net&&this.net.role==="client";e==="KeyR"&&this.reload(t),e==="Digit1"&&this.switchWeapon(t,0),e==="Digit2"&&this.switchWeapon(t,1),e==="KeyF"&&(i?this.net.act("ability"):this.useAbility(t)),e==="KeyG"&&(i?this.net.act("gadget"):this.throwGadget(t)),e==="KeyV"&&this.meleeAttack(t),e==="KeyH"&&t.bandages>0&&t.bandageT<=0&&(t.bleed>0||t.hp<100)&&(t.bandages--,t.bandageT=3,this.sound.play("bandage"),i&&this.net.act("bandage")),e==="KeyL"&&(this.flashOn=!this.flashOn,this.sound.play("ui"))}onWheel(e){if(this.cmd.on){this.cmd.zoom=Qt(this.cmd.zoom+e*.02,12,40);return}this.player.alive&&this.switchWeapon(this.player,this.player.wi?0:1)}switchWeapon(e,t){e.wi===t||e.switchT>0||e.carrying&&t===0||(e.wi=t,e.switchT=.55,e.reloadT=0,e.parts.setWeapon(e.weapon.key),e.isPlayer&&(this.setViewWeapon(e),this.sound.play("bolt",null,!1,.4)))}reload(e){let t=e.weapon;e.reloadT>0||t.mag>=t.w.mag||t.reserve<=0||(e.reloadT=t.w.reload*(t.mag===0&&!t.w.perShell?1.15:1)*(1+e.injury.arm*.3),e.reloadTotal=e.reloadT,this.recSrc=e,this.sound.play("reload",e.isPlayer?null:this.v3(e.x,1.2,e.z),!1,e.isPlayer?.6:.4),this.recSrc=null,!e.isPlayer&&!(this.net&&this.net.role==="client")&&this.noise(e.x,e.z,6,e.team,"reload"))}fire(e,t=0){let i=e.weapon,n=i.w;i.mag--,e.shots++,e.fireCD=60/n.rpm,!e.isPlayer&&!n.auto&&(e.fireCD=Math.max(e.fireCD,.22+Math.random()*.25));let s=e.isPlayer?this.adsT:.85,a=Math.min(1,Math.hypot(e.vx,e.vz)/3),o=$i.lerp(n.spread,n.ads,s)+a*.02*(1-s*.6)+e.spreadBloom+e.injury.arm*.008+(e.crouch?-.002:0);o=Math.max(5e-4,o)+t,e.spreadBloom=Math.min(.03,e.spreadBloom+(n.auto?.0018:.004)*(1-s*.5));let l,c=e.dir();e.isPlayer?l=this.camera.position.clone():l=this.v3(e.x,e.eyeY-.05,e.z);let h=new N;if(e.isPlayer){let x=new N(Math.cos(e.yaw),0,-Math.sin(e.yaw));h.copy(l).addScaledVector(new N(c.x,c.y,c.z),.7).addScaledVector(x,.1*(1-this.adsT)).add(new N(0,-.1*(1-this.adsT)-.03,0))}else e.parts.muzzle&&e.parts.muzzle.getWorldPosition(h);let u=n.pellets||1,d=!1,p=!1,f=[];for(let x=0;x<u;x++){let v=Math.sqrt(Math.random())*o,E=Math.random()*Math.PI*2,_=e.yaw+Math.cos(E)*v,w=e.pitch+Math.sin(E)*v,A=Math.cos(w);f.push({x:-Math.sin(_)*A,y:Math.sin(w),z:-Math.cos(_)*A})}let g=this.net&&this.net.role==="client";g?this.net.act("fire",{o:[l.x,l.y,l.z],d:f.map(x=>[x.x,x.y,x.z])}):(this.recSrc=e,f.forEach((x,v)=>{let E=this.trace(e,l,x,n,v===0||Math.random()<.3,h);E.hit&&(d=!0,E.head&&(p=!0))}),d&&(this.tell(e,"hitMarker",p),e.hits++)),this.recSrc=e;let m=!e.isPlayer&&!this.map.los(this.camera.position.x,this.camera.position.y,this.camera.position.z,e.x,e.eyeY,e.z);if(this.sound.shot(n.type,e.isPlayer?null:this.v3(e.x,e.eyeY,e.z),m,e.isPlayer),g||this.noise(e.x,e.z,38,e.team,"shot"),!e.isPlayer&&e.team!==this.player.team&&this.soundCue(e.x,e.z,"shot",m),e.isPlayer){this.vmState.kick=1,this.vmFlashSprite.visible=!0,this.vmFlashSprite.material.rotation=Math.random()*6.28,this.vmFlashSprite.scale.setScalar(n.type==="shotgun"?.28:.18),this.vmFlashT=.04,this.vmFlash.intensity=8,this.world.flash(h,16756832,14,.06,7);let x=n.recoil*(1-this.adsT*.45)*(e.crouch?.8:1)*(1+e.injury.arm*.6);e.pitch+=x,this.recoilAcc+=x,e.yaw+=(Math.random()-.45)*n.hrecoil*2,this.camShake=Math.max(this.camShake,n.type==="shotgun"||n.type==="dmr"?.5:.18);let v=new N(Math.cos(e.yaw),0,-Math.sin(e.yaw));(n.type!=="shotgun"||n.curved)&&this.fx.shell(h.clone().addScaledVector(new N(c.x,c.y,c.z),-.4),v.multiplyScalar(2+Math.random()).add(new N(0,2,0)))}else this.fx.muzzle(h,new N(c.x,c.y,c.z),n.type==="shotgun"?1.5:1);n.type==="shotgun"&&!n.curved&&i.mag>0&&setTimeout(()=>this.sound.play("bolt",e.isPlayer?null:this.v3(e.x,1.2,e.z),!1,.4),260),this.recSrc=null,i.mag===0&&!e.isPlayer&&this.reload(e)}fireRemote(e,t,i){if(!e.alive||!Array.isArray(i))return;let n=e.weapon.w;e.shots++;let s=this.v3(+t[0]||0,+t[1]||0,+t[2]||0);(!(Math.hypot(s.x-e.x,s.z-e.z)<1.5)||!(s.y>0&&s.y<2.2))&&(s=this.v3(e.x,e.eyeY,e.z));let a=i.slice(0,n.pellets||1).map(u=>{let d=this.v3(+u[0]||0,+u[1]||0,+u[2]||0);return d.lengthSq()<1e-6&&d.set(0,0,-1),d.normalize()});if(!a.length)return;let o=s.clone().addScaledVector(a[0],.7),l=!1,c=!1;this.recSrc=e,a.forEach((u,d)=>{let p=this.trace(e,s,u,n,d===0||Math.random()<.3,o);p.hit&&(l=!0,p.head&&(c=!0))}),l&&(this.tell(e,"hitMarker",c),e.hits++);let h=!this.map.los(this.camera.position.x,this.camera.position.y,this.camera.position.z,e.x,e.eyeY,e.z);this.sound.shot(n.type,this.v3(e.x,e.eyeY,e.z),h,!1),this.noise(e.x,e.z,38,e.team,"shot"),e.team!==this.player.team&&this.soundCue(e.x,e.z,"shot",h),this.fx.muzzle(o,a[0],n.type==="shotgun"?1.5:1),this.recSrc=null}uiSound(e){this.sound.play(e)}countRescue(e,t){e==="atk"&&/extra/i.test(t)&&this.playerHome.team==="atk"&&(this.rescues=(this.rescues||0)+1)}flashed(e){this.flashT=Math.max(this.flashT,e),this.sound.play("tinnitus",null,!1,Qt(e/3,.2,1)),this.sound.deafen(Qt(e/4,.3,1),e)}trace(e,t,i,n,s,a){let o=t.x,l=t.y,c=t.z,h=1,u=0,d={hit:!1,head:!1},p=null;for(let f=0;f<3;f++){let g=140-u,m=this.map.ray(o,l,c,i.x,i.y,i.z,g),x=m?m.t:g,v=null;for(let F of this.agents)if(!(F===e||!F.alive))for(let C of F.hitSpheres()){let H=fh(o,l,c,i,C[0],C[1],C[2],C[3]);if(H!==null&&H<x&&(!v||H<v.t)){let G=C[4];if(G==="torso"){let V=o+i.x*H-F.x,se=c+i.z*H-F.z;Math.hypot(V,se)>.19&&Math.random()<.6&&(G="arm")}v={t:H,b:F,zone:G}}}let E=this.hostageSpheres();for(let F of E){let C=fh(o,l,c,i,F[0],F[1],F[2],F[3]);C!==null&&C<x&&(!v||C<v.t)&&(v={t:C,hostage:!0,zone:F[4]})}for(let F of this.cameras){let C=fh(o,l,c,i,F.x,F.y,F.z,.14);C!==null&&C<x&&(!v||C<v.t)&&(v={t:C,camera:F})}this.whizCheck(e,o,l,c,i,v?v.t:x);let _=u+(v?v.t:x)>n.range?n.type==="shotgun"?.45:.82:1;if(v){let F=this.v3(o+i.x*v.t,l+i.y*v.t,c+i.z*v.t);if(p=F,v.camera){this.destroyCamera(v.camera),d.hit=!0;break}if(v.hostage){this.fx.blood(F,i),this.hostage.hp-=n.dmg*h*(v.zone==="head"?4:1),this.hostage.hp<=0&&this.hostage.state!=="dead"&&this.killHostage(e);break}let C=v.b;C.hits=C.hits||0,this.fx.blood(F,i),v.zone==="head"?this.sound.play("headshot",F,!1,.4):this.sound.play("hit",F,!1,.6),C.damage(n.dmg*h*_,v.zone,e,-i.x,-i.z),C.suppress=Math.min(1,C.suppress+.4),d.hit=!0,d.head=v.zone==="head";let H=this.map.ray(F.x,F.y,F.z,i.x,i.y,i.z,2.5);H&&this.fx.decal(H,{x:H.nx,y:H.ny,z:H.nz},"blood",.5);break}if(!m){p=this.v3(o+i.x*g,l+i.y*g,c+i.z*g);break}let w=this.v3(m.x,m.y,m.z),A={x:m.nx,y:m.ny,z:m.nz};p=w;let y=m.type,M=y===ne.BARRICADE||y===ne.WINDOW?"wood":y===ne.REINF||y===ne.PROP?"metal":"wall";this.fx.decal(w,A,"hole",y===ne.REINF?.06:.09),this.fx.impact(w,A,M);let P=!this.map.los(this.camera.position.x,this.camera.position.y,this.camera.position.z,w.x+A.x*.1,w.y+A.y*.1,w.z+A.z*.1);if(this.sound.play(M==="wood"?"impactWood":"impactWall",w,P,.5),M==="metal"&&Math.random()<.3&&this.sound.play("ricochet",w,P,.4),(y===ne.BARRICADE||y===ne.WINDOW)&&this.damageCell(m.cx,m.cz,n.dmg*h,!1,i),!((y===ne.SOFT||y===ne.BARRICADE||y===ne.WINDOW)&&m.kind==="wall"&&f<2))break;h*=n.type==="dmr"?.7:n.type==="rifle"?.55:.35,u+=m.t;let L=.02;for(;L<1.6;){let F=m.x+i.x*L,C=m.z+i.z*L;if(Math.floor(F)!==m.cx||Math.floor(C)!==m.cz)break;L+=.02}o=m.x+i.x*(L+.01),l=m.y+i.y*(L+.01),c=m.z+i.z*(L+.01);let D={x:-i.x,y:0,z:-i.z};this.fx.decal(this.v3(o-i.x*.012,l,c-i.z*.012),{x:Math.abs(A.x)>0?-A.x:0,y:0,z:Math.abs(A.z)>0?-A.z:0},"hole",.12)}return s&&p&&a&&(!e.isPlayer||Math.random()<.35)&&this.fx.tracer(a,p),d}whizCheck(e,t,i,n,s,a){let o=this.player;if(!o.alive||e===o)return;let l=this.camera.position.x-t,c=this.camera.position.y-i,h=this.camera.position.z-n,u=l*s.x+c*s.y+h*s.z;if(u<0||u>a)return;let d=t+s.x*u-this.camera.position.x,p=i+s.y*u-this.camera.position.y,f=n+s.z*u-this.camera.position.z;Math.hypot(d,p,f)<1.6&&(this.sound.play("whiz",this.v3(t+s.x*u,i+s.y*u,n+s.z*u),!1,.8),o.suppress=Math.min(1,o.suppress+.25))}hostageSpheres(){let e=this.hostage;return e.state==="dead"||e.state==="extracted"?[]:e.state==="kneel"?[[e.x,1.05,e.z,.14,"head"],[e.x,.7,e.z,.25,"torso"]]:[[e.x,1.62,e.z,.14,"head"],[e.x,1.25,e.z,.25,"torso"],[e.x,.6,e.z,.2,"torso"]]}meleeAttack(e){if(e.melee>0)return;if(e.melee=.7,this.recSrc=e,this.sound.play("melee",e.isPlayer?null:this.v3(e.x,1.2,e.z),!1,.7),this.recSrc=null,e.isPlayer&&(this.vmState.kick=1.6),this.net&&this.net.role==="client"&&e.isPlayer){this.net.act("melee");return}let t=e.dir();for(let n of this.agents){if(n===e||!n.alive)continue;let s=n.x-e.x,a=n.z-e.z,o=Math.hypot(s,a);if(o<1.4&&(s*t.x+a*t.z)/o>.6){n.damage(55,"torso",e,-t.x,-t.z),this.tell(e,"hitMarker",!1);return}}let i=this.map.ray(e.x,e.eyeY-.4,e.z,t.x,0,t.z,1.5);i&&(i.type===ne.BARRICADE||i.type===ne.WINDOW)&&this.damageCell(i.cx,i.cz,95,!1,t)}damageCell(e,t,i,n,s){let a=this.map,o=a.idx(e,t),l=a.type[o];if(l===ne.BARRICADE||l===ne.WINDOW){a.hp[o]-=i;let c=a.meshes.get(o);c&&c.planks&&c.planks.children.forEach((h,u)=>{Math.random()<.3&&a.hp[o]<140-u*30&&(h.visible=!1)}),a.hp[o]<=0&&this.breakCell(e,t,s)}else(l===ne.SOFT&&n||l===ne.REINF&&n==="breach")&&this.destroyWall(e,t)}breakCell(e,t){let i=this.map,n=i.idx(e,t),s=i.type[n],a=i.meshes.get(n);a&&a.planks&&(a.planks.visible=!1);let o=this.v3(e+.5,1.2,t+.5);if(s===ne.WINDOW){i.set(e,t,ne.WINOPEN),this.sound.play("glass",o,!1,.9);for(let l=0;l<10;l++)this.fx.chunk(o,{x:0,y:.3,z:0},.05,2,this.wmats.glass)}else i.set(e,t,ne.FLOOR),this.sound.play("wood",o,!1,1);for(let l=0;l<8;l++)this.fx.chunk(o,{x:0,y:.5,z:0},.12,2.5,this.wmats.plank);this.noise(e,t,12,"none","break")}destroyWall(e,t){let i=this.map,n=i.idx(e,t),s=i.meshes.get(n);s&&s.isMesh&&(s.visible=!1),i.reinfMesh&&i.reinfMesh.get(n)&&(i.reinfMesh.get(n).visible=!1),i.set(e,t,ne.RUBBLE);let a=this.v3(e+.5,1.4,t+.5);for(let o=0;o<14;o++)this.fx.chunk(a.clone().add(this.v3((Math.random()-.5)*.8,(Math.random()-.5)*2,(Math.random()-.5)*.8)),{x:Math.random()-.5,y:.4,z:Math.random()-.5},.08+Math.random()*.15,4,this.wmats.drywall);for(let o=0;o<4;o++){let l=new le(new yt(.2+Math.random()*.3,.1+Math.random()*.15,.2+Math.random()*.3),this.wmats.concrete);l.position.set(e+.2+Math.random()*.6,.07,t+.2+Math.random()*.6),l.rotation.y=Math.random()*3,l.castShadow=!0,this.dyn.add(l)}for(let o=0;o<10;o++)this.fx.smoke.spawn(a.x,.5+Math.random()*2,a.z,(Math.random()-.5)*2,.3,(Math.random()-.5)*2,3+Math.random()*2,.9,.9,.6,.58,.55,.6,-.02,.8)}useAbility(e,t){let i=e.op.ability.key;if(e.abilityCD>0)return!1;if(i==="breach"&&e.pendingCharge)return this.detonateCharge(e.pendingCharge),e.pendingCharge=null,!0;if(e.charges<=0)return this.tell(e,"toast","Sem cargas de habilidade"),!1;if(this.phase==="prep"&&e.team==="atk")return this.tell(e,"toast","Aguarde a fase de a\xE7\xE3o"),!1;let n=e.dir(),s=this.v3(e.x,e.eyeY,e.z),a=(()=>{switch(i){case"pulse":{this.sound.play("pulse",e.isPlayer?null:s,!1,.9),this.fx.ring(s,3134463,15);let o=0;for(let l of this.agents)l.alive&&l.team==="def"&&Math.hypot(l.x-e.x,l.z-e.z)<15&&(l.reveal.atk=5,this.setIntel("atk",l),o++);return this.tellTeam(e.team,"toast",`Pulso s\xEDsmico: ${o} defensor(es) detectado(s)`),e.abilityCD=6,!0}case"heartbeat":{this.sound.play("heartbeat",e.isPlayer?null:s,!1,1),this.fx.ring(s,10710015,20);let o=0;for(let l of this.agents)l.alive&&l.team==="atk"&&Math.hypot(l.x-e.x,l.z-e.z)<20&&!(this.jammedUntil>this.time)&&(l.reveal.def=4,this.setIntel("def",l),o++);return this.tellTeam(e.team,"toast",this.jammedUntil>this.time?"Sensor bloqueado por EMP!":`Batimentos: ${o} invasor(es) a menos de 20 m`),e.abilityCD=12,!0}case"breach":case"reinforce":case"camera":{let o=this.map.ray(s.x,s.y,s.z,n.x,n.y,n.z,i==="camera"?3:2.3);return!o||o.kind!=="wall"?(this.tell(e,"toast","Mire numa parede pr\xF3xima"),!1):i==="reinforce"?o.type!==ne.SOFT?(this.tell(e,"toast","S\xF3 paredes macias podem ser refor\xE7adas"),!1):(this.reinforceCell(o.cx,o.cz),e.abilityCD=1.2,!0):i==="breach"?[ne.SOFT,ne.REINF,ne.BARRICADE,ne.WINDOW].includes(o.type)?(e.pendingCharge=this.placeCharge(e,o),this.tell(e,"toast","Carga fixada \u2014 afaste-se e pressione [F] para detonar"),e.abilityCD=.6,!0):(this.tell(e,"toast","A carga s\xF3 funciona em paredes macias, refor\xE7adas ou barricadas"),!1):i==="camera"?o.ny!==0?(this.tell(e,"toast","Fixe a c\xE2mera numa parede"),!1):(this.placeCamera(e,o.x+o.nx*.06,Qt(o.y,1.8,2.7),o.z+o.nz*.06,_i(o.nx,o.nz)+Math.PI),!0):!1}case"trap":{let o=e.x+n.x*.7,l=e.z+n.z*.7;return this.map.isWalk(Math.floor(o),Math.floor(l))?(this.placeTrap(e,o,l),!0):!1}case"stim":{let o=e;for(let l of this.agents){if(l===e||!l.alive||l.team!==e.team)continue;let c=l.x-e.x,h=l.z-e.z,u=Math.hypot(c,h);if(t?l===t&&u<3.5:u<3&&(c*n.x+h*n.z)/u>.7){o=l;break}}return o.hp>=100&&o.bleed<=0?(this.tell(e,"toast","Ningu\xE9m ferido \xE0 frente"),!1):(o.heal(45),this.sound.play("bandage",this.v3(o.x,1.2,o.z),!1,1),this.fx.sparkle(this.v3(o.x,1.3,o.z),[.4,1,.5]),this.tell(e,"toast",o===e?"Estimulante aplicado em si":`Estimulante aplicado em ${o.op.name}`),o!==e&&this.tell(o,"toast",`${e.op.name} aplicou um estimulante em voc\xEA`),e.abilityCD=1,!0)}default:if(dh[i])return this.throwGrenade(e,dh[i],t),e.abilityCD=1,!0}return!1})();return a&&(e.charges--,this.tell(e,"flashHud","ability")),a}throwGadget(e,t){if(e.gadgets<=0){this.tell(e,"toast","Sem granadas");return}this.phase==="prep"&&e.team==="atk"||(e.gadgets--,this.throwGrenade(e,e.op.gadget,t))}throwGrenade(e,t,i){let n=e.dir(),s=this.v3(e.x+n.x*.4,e.eyeY-.1,e.z+n.z*.4),a;if(i){let l=i.x-s.x,c=i.z-s.z,h=Math.hypot(l,c),u=Qt(h/11,.35,1.2);a=this.v3(l/u,(.3-s.y+.5*9.8*u*u)/u,c/u)}else a=this.v3(n.x*13,n.y*13+2.5,n.z*13);let o=this.meshGrenade(t);this.dyn.add(o),this.grenades.push({id:++this.gid,type:t,p:s,v:a,fuse:{frag:2.6,flash:1.6,smoke:1.4,emp:1.5,fire:1.4}[t],owner:e,mesh:o}),this.sound.play("pin",e.isPlayer?null:s,!1,.6),this.radioTeam(e.team,e,{frag:"Granada!",flash:"Flash na sala!",smoke:"Lan\xE7ando fuma\xE7a!",emp:"EMP lan\xE7ado!",fire:"Incendi\xE1ria!"}[t])}meshGrenade(e){let t={frag:3820074,flash:3159098,smoke:9080208,emp:2117887,fire:11153424},i=new le(new Qe(.035,.035,.11,10),new Je({color:t[e]||3355443,metalness:.6,roughness:.4}));return i.castShadow=!0,i}meshCharge(){let e=new Ye,t=new le(new yt(.5,.7,.06),new Je({color:3882794,roughness:.8})),i=new le(new pt(.02,8,6),new at({color:16719888}));i.position.set(.15,.25,.04);let n=new le(new yt(.46,.02,.07),new Je({color:16765503}));return n.position.y=-.2,e.add(t,i,n),e.userData.led=i,e}meshTrap(){let e=new Ye,t=new le(new Qe(.16,.18,.04,16),new Je({color:1908506,roughness:.8}));t.position.y=.02;let i=new le(new pt(.012,6,4),new at({color:16719904}));return i.position.y=.05,e.add(t,i),e.userData.led=i,e}meshCamera(){let e=new Ye,t=new le(new pt(.09,14,10),new Je({color:2105892,metalness:.7,roughness:.3})),i=new le(new Qe(.035,.035,.06,12),new Je({color:328965,metalness:1,roughness:.05}));i.rotation.x=Math.PI/2,i.position.z=-.08;let n=new le(new pt(.012,6,4),new at({color:4587474}));return n.position.set(.05,.06,-.05),e.add(t,i,n),e.userData.led=n,e}placeCharge(e,t){let i=this.meshCharge(),n=i.userData.led;i.position.set(t.x+t.nx*.035,Qt(t.y,.9,1.6),t.z+t.nz*.035),i.rotation.y=Math.atan2(t.nx,t.nz),this.dyn.add(i),this.sound.play("plant",e.isPlayer?null:i.position,!1,.8);let s={id:++this.gid,cx:t.cx,cz:t.cz,nx:t.nx,nz:t.nz,mesh:i,led:n,owner:e,t:0};return this.charges.push(s),s}detonateCharge(e){let t=this.charges.indexOf(e);if(t<0)return;this.charges.splice(t,1),this.dyn.remove(e.mesh);let i=e.mesh.position.clone();this.explode(i,"breach",e.owner,3.4,110);let n=e.nx!==0?[0,1]:[1,0];for(let s of[0,-1,1]){let a=e.cx+n[0]*s,o=e.cz+n[1]*s,l=this.map.get(a,o);l===ne.SOFT||l===ne.REINF?this.destroyWall(a,o):(l===ne.BARRICADE||l===ne.WINDOW)&&this.breakCell(a,o)}}reinforceCell(e,t){let i=this.map,n=i.idx(e,t);if(i.type[n]!==ne.SOFT)return;i.set(e,t,ne.REINF);let s=i.meshes.get(n);s&&s.isMesh&&(s.material=[this.wmats.reinforced,this.wmats.reinforced]);let a=this.v3(e+.5,1.5,t+.5);this.sound.play("reinforce",a,!1,.9),this.fx.sparkle(a,[1,.8,.4])}placeTrap(e,t,i){let n=this.meshTrap(),s=n.userData.led;n.position.set(t,0,i),this.dyn.add(n),this.traps.push({id:++this.gid,x:t,z:i,mesh:n,led:s,owner:e,armT:1}),this.sound.play("plant",e.isPlayer?null:this.v3(t,.2,i),!1,.6)}placeCamera(e,t,i,n,s){let a=this.meshCamera(),o=a.userData.led;a.position.set(t,i,n),a.rotation.y=s,this.dyn.add(a),this.cameras.push({id:++this.gid,x:t,y:i,z:n,yaw:s,mesh:a,led:o,owner:e,scanT:0}),this.sound.play("plant",e.isPlayer?null:a.position,!1,.6)}destroyCamera(e){let t=this.cameras.indexOf(e);t<0||(this.cameras.splice(t,1),this.dyn.remove(e.mesh),this.fx.impact(this.v3(e.x,e.y,e.z),{x:0,y:1,z:0},"metal"),this.sound.play("zap",this.v3(e.x,e.y,e.z),!1,.6),this.tellTeam("def","toast","Uma c\xE2mera foi destru\xEDda"))}explode(e,t,i,n,s){this.fx.explosion(e,t==="breach"?1.3:1);let a=!this.map.los(this.camera.position.x,this.camera.position.y,this.camera.position.z,e.x,e.y+.3,e.z);this.sound.play("explosion",e,a,1.2),this.noise(e.x,e.z,50,i?i.team:"none","explosion");let o=this.camera.position.distanceTo(e);this.camShake=Math.max(this.camShake,Qt(1.6-o/12,0,1.4)),o<8&&this.sound.deafen(1-o/8,2.5),this.fx.decal(this.v3(e.x,.01,e.z),{x:0,y:1,z:0},"scorch",n*.7);for(let c of this.agents){if(!c.alive)continue;let h=Math.hypot(c.x-e.x,1-e.y,c.z-e.z);if(h>n||t!=="breach"&&!this.map.los(e.x,e.y+.3,e.z,c.x,c.eyeY-.4,c.z))continue;let d=s*Math.pow(1-h/n,1.1);c.damage(d,"torso",i,(c.x-e.x)/h,(c.z-e.z)/h),c.stun=Math.max(c.stun,1.5)}let l=this.hostage;if(l.state!=="dead"&&l.state!=="extracted"){let c=Math.hypot(l.x-e.x,l.z-e.z);c<n&&(t==="breach"||this.map.los(e.x,e.y+.3,e.z,l.x,.8,l.z))&&(l.hp-=s*Math.pow(1-c/n,1.1),l.hp<=0&&this.killHostage(i))}for(let c=Math.floor(e.z-2);c<=Math.floor(e.z+2);c++)for(let h=Math.floor(e.x-2);h<=Math.floor(e.x+2);h++)Math.hypot(h+.5-e.x,c+.5-e.z)<1.8&&this.damageCell(h,c,300,t==="breach"?"breach":!1)}updateGadgets(e){for(let i=this.grenades.length-1;i>=0;i--){let n=this.grenades[i];n.fuse-=e,n.v.y-=9.8*e;let s=n.p.x,a=n.p.z,o=n.p.x+n.v.x*e,l=n.p.y+n.v.y*e,c=n.p.z+n.v.z*e,h=(p,f,g)=>{let m=this.map.get(Math.floor(p),Math.floor(g)),x=this.map.h[this.map.idx(Math.floor(p),Math.floor(g))]||(m===ne.BOUND?5:0);return f<x},u=!1;h(o,l,a)?(n.v.x*=-.35,u=!0):n.p.x=o,h(n.p.x,l,c)?(n.v.z*=-.35,u=!0):n.p.z=c,n.p.y=l,n.p.y<.05&&(n.p.y=.05,n.v.y<-1&&(u=!0),n.v.y*=-.3,n.v.x*=.6,n.v.z*=.6),this.map.roof[Math.floor(n.p.z)*ut+Math.floor(n.p.x)]&&n.p.y>gt-.1&&(n.p.y=gt-.1,n.v.y=-Math.abs(n.v.y)*.3,u=!0),u&&Math.hypot(n.v.x,n.v.y,n.v.z)>1.5&&this.sound.play("bounce",n.p,!1,.5),n.mesh.position.copy(n.p),n.mesh.rotation.x+=e*8,n.mesh.rotation.z+=e*5,n.fuse<=0&&(this.grenades.splice(i,1),this.dyn.remove(n.mesh),this.detonateGrenade(n))}for(let i of this.charges)i.t+=e,i.led.visible=Math.sin(i.t*12)>0;for(let i=this.traps.length-1;i>=0;i--){let n=this.traps[i];if(n.armT-=e,n.led.visible=Math.sin(this.time*4+i)>.6,!(n.armT>0||this.phase!=="action")){for(let s of this.agents)if(!(!s.alive||s.team===n.owner.team)&&Math.hypot(s.x-n.x,s.z-n.z)<.85){this.traps.splice(i,1),this.dyn.remove(n.mesh),this.sound.play("zap",this.v3(n.x,.3,n.z),!1,1),this.fx.sparkle(this.v3(n.x,.3,n.z),[.5,.7,1]),s.damage(35,"leg",n.owner,0,0),s.stun=3.5,s.reveal.def=6,this.setIntel("def",s),this.tell(s,"toast","Voc\xEA pisou numa mina de choque!"),this.tellTeam(n.owner.team,"toast",`Mina acionada: ${s.op.name} atordoado`);break}}}for(let i of this.cameras){if(i.scanT-=e,i.scanT>0)continue;i.scanT=.3;let n=-Math.sin(i.yaw),s=-Math.cos(i.yaw);for(let a of this.agents){if(!a.alive||a.team!=="atk")continue;let o=a.x-i.x,l=a.z-i.z,c=Math.hypot(o,l);c>16||(o*n+l*s)/c<.5||this.map.los(i.x,i.y,i.z,a.x,a.eyeY-.2,a.z)&&!this.smokeBlocks(i.x,i.y,i.z,a.x,a.eyeY,a.z)&&(a.reveal.def=Math.max(a.reveal.def,1),this.setIntel("def",a))}}for(let i=this.smokes.length-1;i>=0;i--){let n=this.smokes[i];n.t-=e,n.age+=e,n.t>2&&Math.random()<e*30&&this.fx.smokeCloud(n),n.t<=0&&this.smokes.splice(i,1)}let t=0;for(let i=this.fires.length-1;i>=0;i--){let n=this.fires[i];n.t-=e,this.fx.fireArea(n,n.r),t=Math.max(t,n.t>0?1:0),this.world.fireLight.position.set(n.x,.8,n.z);for(let s of this.agents)s.alive&&Math.hypot(s.x-n.x,s.z-n.z)<n.r&&(s.hp-=14*e,s.lastHitBy=n.owner,s.hp<=0&&(s.hp=0,this.kill(s,n.owner,!1)),s.isPlayer&&(this.damageT=Math.min(1,this.damageT+e*2)));n.t<=0&&this.fires.splice(i,1)}this.world.fireLight.intensity=t?25+Math.random()*15:0}detonateGrenade(e){let t=e.p;switch(e.type){case"frag":this.explode(t,"frag",e.owner,6,150);break;case"flash":{this.sound.play("flashbang",t,!1,1.2),this.fx.explosion(t,.15),this.world.flash(t,16777215,600,.25,18);for(let i of this.agents){if(!i.alive)continue;let n=Math.hypot(i.x-t.x,i.z-t.z);if(n>14||!this.map.los(t.x,t.y+.2,t.z,i.x,i.eyeY,i.z))continue;let s=i.dir(),a=(t.x-i.x)/(n||1),o=(t.z-i.z)/(n||1),l=.35+.65*Qt(a*s.x+o*s.z+.2,0,1),c=5.5*(1-n/14)*l;i.blind=Math.max(i.blind,c),this.tell(i,"flashed",c)}break}case"smoke":this.smokes.push({x:t.x,z:t.z,r:3.4,t:15,age:0}),this.sound.play("smoke",t,!1,.8);break;case"fire":this.fires.push({x:t.x,z:t.z,r:2.6,t:10,owner:e.owner}),this.sound.play("fire",t,!1,1);break;case"emp":{this.sound.play("emp",t,!1,1),this.fx.ring(t,4227327,8);let i=0;for(let n of[...this.cameras])Math.hypot(n.x-t.x,n.z-t.z)<8&&(this.destroyCamera(n),i++);for(let n=this.traps.length-1;n>=0;n--){let s=this.traps[n];Math.hypot(s.x-t.x,s.z-t.z)<8&&(this.dyn.remove(s.mesh),this.traps.splice(n,1),this.fx.sparkle(this.v3(s.x,.2,s.z),[.4,.6,1]),i++)}this.jammedUntil=this.time+12,this.tellTeam(e.owner.team,"toast",`EMP: ${i} dispositivo(s) inimigo(s) destru\xEDdo(s)`);break}}}smokeBlocks(e,t,i,n,s,a){for(let o of this.smokes){if(o.age<.8||o.t<1)continue;let l=o.r*Math.min(1,o.age/2.5),c=n-e,h=s-t,u=a-i,d=c*c+h*h+u*u,p=((o.x-e)*c+(1.2-t)*h+(o.z-i)*u)/d;p=Qt(p,0,1);let f=e+c*p-o.x,g=t+h*p-1.2,m=i+u*p-o.z;if(f*f+g*g*.5+m*m<l*l*.7)return!0}return!1}moveAgent(e,t){let i=e.x+e.vx*t,n=e.z+e.vz*t;[i,n]=this.map.collide(i,n,.3);for(let s of this.agents){if(s===e||!s.alive)continue;let a=i-s.x,o=n-s.z,l=Math.hypot(a,o);l<.55&&l>.001&&(i=s.x+a/l*.55,n=s.z+o/l*.55)}[i,n]=this.map.collide(i,n,.3),e.speedNow=Math.hypot(i-e.x,n-e.z)/Math.max(t,1e-4),e.x=i,e.z=n}updateModel(e,t){let i=e.parts;i.root.position.set(e.x,0,e.z),i.root.rotation.y=e.yaw,gl(i,e,t);let n=e.team!==this.player.team?e.reveal[this.player.team]>0||this.player.op.id==="nevoa"&&this.thermalSees(e):this.cmd.t>.5||!this.player.alive;i.xray.visible=n&&!e.isPlayer,i.xray.visible&&(i.xmat.opacity=.35+Math.sin(this.time*8)*.15),i.cone.visible=!this.cmd.on}thermalSees(e){let t=this.player;return!t.alive||Math.hypot(e.x-t.x,e.z-t.z)>25?!1:this.smokeBlocks(this.camera.position.x,this.camera.position.y,this.camera.position.z,e.x,e.eyeY-.3,e.z)&&this.map.los(this.camera.position.x,this.camera.position.y,this.camera.position.z,e.x,e.eyeY-.3,e.z)}updateCorpse(e,t){if(e.deathT<1){e.deathT+=t*2.2;let i=Math.min(1,e.deathT),n=e.parts;n.root.rotation.set(-(i*i)*(Math.PI/2)*e.fallDir,e.yaw,0,"YXZ"),n.root.position.y=i*.15,n.xray.visible=!1,n.cone.visible=!1}}updateBot(e,t){let i=Zx[this.settings.difficulty];e.thinkT-=t,e.thinkT<=0&&(e.thinkT=.12+Math.random()*.05,this.perceive(e,i),this.think(e)),e.vx*=.8,e.vz*=.8;let n=e.target,s=0;if(e.blind>0||e.stun>.5){e.yaw+=Math.sin(this.time*3+e.slot)*t*1.5,e.blind>0&&n&&Math.random()<t*2&&e.weapon.mag>0&&e.fireCD<=0&&this.fire(e,.15),this.moveAgent(e,t);return}if(n&&n.b.alive&&n.visible){let a=n.b,o=n.head,l=a.x,c=o?a.eyeY+.02:a.eyeY-.4,h=a.z,u=l-e.x,d=h-e.z,p=Math.hypot(u,d),f=_i(u,d),g=Math.atan2(c-e.eyeY+.05,p),m=i.turn*t,x=uh(e.yaw,f);e.yaw+=Qt(x,-m,m),e.pitch+=Qt(g-e.pitch,-m,m),e.reactT-=t,e.aimErr=Math.max(i.errMin*(1+e.injury.arm+e.suppress),e.aimErr-t*.05);let v=Math.abs(x)+Math.abs(g-e.pitch);if(e.reactT<=0&&v<.08&&e.fireCD<=0&&e.reloadT<=0&&e.switchT<=0&&(e.weapon.mag<=0?e.weapon.reserve>0?this.reload(e):this.switchWeapon(e,1):this.lineSafe(e,a)&&(e.burstPause>0?e.burstPause-=t:(this.fire(e,e.aimErr),e.weapon.w.auto&&(e.burst++,e.burst>3+Math.random()*5&&(e.burst=0,e.burstPause=.2+Math.random()*.35))))),e.team==="atk"&&p>4){let E=Math.sin(this.time*1.3+e.slot*2)>0?1:-1;e.vx=Math.cos(e.yaw)*E*1.2,e.vz=-Math.sin(e.yaw)*E*1.2}e.crouch=e.team==="def"?e.slot%2===0:p>10&&e.slot%2===1,e.hp<45&&e.op.ability.key==="stim"&&e.charges>0&&this.useAbility(e),this.moveAgent(e,t);return}if(e.burst=0,e.crouch=!1,e.facePoint&&(!e.path||e.state==="hold")){let a=_i(e.facePoint.x-e.x,e.facePoint.z-e.z);e.yaw+=Qt(uh(e.yaw,a),-3*t,3*t),e.pitch*=.9}e.path&&(s=e.runSpeed?4.4:2.7,this.followPath(e,t,s*e.speedMul)&&(e.path=null,e.arrived=!0)),e.weapon.mag<e.weapon.w.mag*.5&&e.reloadT<=0&&!e.target&&this.reload(e),this.moveAgent(e,t),this.botAbilities(e,t)}lineSafe(e,t){let i=t.x-e.x,n=t.z-e.z,s=Math.hypot(i,n),a=(l,c,h)=>{let u=((l-e.x)*i+(c-e.z)*n)/(s*s);return u<0||u>1?!1:Math.hypot(e.x+i*u-l,e.z+n*u-c)<h};for(let l of this.agents)if(l!==e&&l.alive&&l.team===e.team&&a(l.x,l.z,.5))return!1;let o=this.hostage;return!((o.state==="kneel"||o.state==="follow")&&a(o.x,o.z,.6))}canSee(e,t){let i=t.x-e.x,n=t.z-e.z,s=Math.hypot(i,n);if(s>55)return!1;let a=-Math.sin(e.yaw),o=-Math.cos(e.yaw);if(s>2.5&&(i*a+n*o)/s<Math.cos(1.15)||t.crouch&&t.speedNow<.5&&s>18&&Math.random()<.5)return!1;let l=e.eyeY;for(let c of[t.eyeY,t.eyeY-.45])if(this.map.los(e.x,l,e.z,t.x,c,t.z)&&(e.op.id==="nevoa"||!this.smokeBlocks(e.x,l,e.z,t.x,c,t.z)))return!0;if(t.leanT&&Math.abs(t.leanT)>.3){let c=t.x+Math.cos(t.yaw)*t.leanT*.4,h=t.z-Math.sin(t.yaw)*t.leanT*.4;if(this.map.los(e.x,l,e.z,c,t.eyeY,h))return!0}return!1}perceive(e,t){let i=null,n=1e9;for(let s of this.agents){if(!s.alive||s.team===e.team)continue;let a=Math.hypot(s.x-e.x,s.z-e.z);a>=n||this.canSee(e,s)&&(i=s,n=a)}if(i)if(this.setIntel(e.team,i),!e.target||e.target.b!==i||!e.target.visible){let s=!e.target||e.target.b!==i;e.target={b:i,visible:!0,head:Math.random()<t.head,last:{x:i.x,z:i.z},t:this.time},s&&(e.reactT=t.react*(.7+Math.random()*.6)+n*.006+(i.crouch?.08:0),e.aimErr=t.err0*(1+Math.min(1,n/25)),Math.random()<.5&&this.radioTeam(e.team,e,`Contato! ${i.op.name} \u2014 ${this.map.roomAt(i.x,i.z)}`))}else e.target.last={x:i.x,z:i.z},e.target.t=this.time,e.target.visible=!0,Math.random()<.05&&(e.target.head=Math.random()<t.head);else e.target&&(e.target.visible=!1,(this.time-e.target.t>6||!e.target.b.alive)&&(e.target=null))}think(e){if(e.target&&e.target.visible)return;let t=this.hostage,i=null,n=null,s=!1,a=!1;if(e.order){let o=e.order;if(o.type==="move")i=o,Math.hypot(o.x-e.x,o.z-e.z)<.8&&(a=!0,n=o.face);else if(o.type==="hold")a=!0,n=o.face||null;else if(o.type==="follow"){let l=o.leader||this.player,c=l.alive?l:null;if(c){let h=(e.slot-2)*.9;i={x:c.x+Math.cos(c.yaw)*h+Math.sin(c.yaw)*1.4,z:c.z-Math.sin(c.yaw)*h+Math.cos(c.yaw)*1.4},s=Math.hypot(c.x-e.x,c.z-e.z)>5,Math.hypot(i.x-e.x,i.z-e.z)<1.2&&(a=!0,n={x:c.x-Math.sin(c.yaw)*10,z:c.z-Math.cos(c.yaw)*10})}}else if(o.type==="breach"){this.botBreachTask(e,o);return}else if(o.type==="throw"){if(Math.hypot(o.x-e.x,o.z-e.z)<12&&this.map.los(e.x,e.eyeY,e.z,o.x,.8,o.z)){e.yaw=_i(o.x-e.x,o.z-e.z),o.kind==="gadget"?this.throwGadget(e,o):this.useAbility(e,o),e.order={type:"hold"};return}i=o}else if(o.type==="heal"){let l=o.target;if(!l.alive){e.order=null;return}if(Math.hypot(l.x-e.x,l.z-e.z)<2.5){this.useAbility(e,l),e.order={type:"follow"};return}i={x:l.x,z:l.z},s=!0}e.order.type!=="move"&&e.order.type!=="throw"&&e.order.type}if(this.phase==="prep"&&e.team==="atk"){e.path=null,e.facePoint={x:21.5,z:20};return}if(!i&&!a)if(e.team==="atk"){let o=this.nearestIntel(e,"atk",14,5);if(t.follower===e)i={x:3,z:31},s=!1;else if(t.state==="follow"&&t.follower){let l=t.follower;i={x:l.x+Math.sin(e.slot)*1.5,z:l.z+Math.cos(e.slot)*1.5},s=Math.hypot(l.x-e.x,l.z-e.z)>4}else if(o&&e.slot!==1)i=o,n=o;else if(e.op.id==="trovao"&&!e.flags.breached&&this.map.get(15,7)!==ne.RUBBLE&&this.phase==="action"){this.botBreachTask(e,{cx:15,cz:7,from:{x:13.6,z:7.5}});return}else e.stage===0?(i={x:e.entry.out[0],z:e.entry.out[1]},s=!0,Math.hypot(i.x-e.x,i.z-e.z)<1.2&&this.phaseT<168&&(e.stage=1,e.op.id==="nevoa"&&e.charges>0&&(e.yaw=_i(e.entry.in[0]-e.x,e.entry.in[1]-e.z),this.useAbility(e,{x:e.entry.in[0],z:e.entry.in[1]})))):e.stage===1?(i={x:e.entry.in[0],z:e.entry.in[1]},Math.hypot(i.x-e.x,i.z-e.z)<1.2&&(e.stage=2)):(i={x:t.x+Math.cos(e.slot*1.3)*1.4,z:t.z+Math.sin(e.slot*1.3)*1.4},t.state==="kneel"&&Math.hypot(t.x-e.x,t.z-e.z)<1.8&&!this.nearestIntel(e,"atk",8,3)&&(e.rescueT=(e.rescueT||0)+.15,e.rescueT>1.4&&this.pickHostage(e)))}else{let o=t.state==="follow"&&t.follower,l=this.nearestIntel(e,"def",e.roamer?16:7,e.roamer?6:3);if(this.phase==="prep"&&e.tasks.length){this.botTask(e);return}o?(i={x:t.follower.x,z:t.follower.z},s=!0):l?(i=l,n=l):e.heard&&this.time-e.heard.t<4&&e.roamer?(i=e.heard,n=e.heard):(i={x:e.anchor[0],z:e.anchor[1]},Math.hypot(i.x-e.x,i.z-e.z)<.8&&(a=!0,n={x:e.anchor[0]+e.anchor[2]*5,z:e.anchor[1]+e.anchor[3]*5},e.heard&&this.time-e.heard.t<5&&(n=e.heard)))}if(e.heard&&this.time-e.heard.t<2.5&&!n&&(n=e.heard),e.runSpeed=s,e.facePoint=n,a){e.path=null,e.state="hold",!n&&e.order&&e.order.face&&(e.facePoint=e.order.face);return}e.state="move",i&&this.setGoal(e,i.x,i.z)}setGoal(e,t,i){if(e.repath-=.15,e.goal&&Math.hypot(e.goal.x-t,e.goal.z-i)<1&&e.path&&e.repath>0)return;e.goal={x:t,z:i},e.repath=1.5;let n=(s,a)=>{let o=0;for(let l of this.fires)Math.hypot(s+.5-l.x,a+.5-l.z)<l.r+.5&&(o+=30);return o};e.path=this.map.path(e.x,e.z,t,i,{breakable:!0,danger:this.fires.length?n:null}),e.pi=1,e.arrived=!1}followPath(e,t,i){let n=e.path;if(!n||e.pi>=n.length)return!0;let s=n[e.pi],a=Math.floor(s.x),o=Math.floor(s.z),l=this.map.get(a,o),c=s.x-e.x,h=s.z-e.z,u=Math.hypot(c,h);if((l===ne.BARRICADE||l===ne.WINDOW)&&u<1.5)return e.yaw=_i(c,h),e.pitch=-.2,e.melee<=0&&this.meleeAttack(e),!1;if(u<.35)return e.pi++,e.pi>=n.length;if(!e.target||!e.target.visible){let d=_i(c,h);(!e.facePoint||e.runSpeed)&&(e.yaw+=Qt(uh(e.yaw,d),-5*t,5*t)),e.pitch*=.9}return e.vx=c/u*i,e.vz=h/u*i,e.sprinting=i>4,e.speedNow<.2?(e.stuckT+=t,e.stuckT>1.2&&(e.stuckT=0,e.path=null,e.goal=null,e.x+=(Math.random()-.5)*.2,e.z+=(Math.random()-.5)*.2)):e.stuckT=0,!1}nearestIntel(e,t,i,n){let s=null,a=i;for(let[,o]of this.intel[t]){if(this.time-o.t>n||!o.agent.alive)continue;let l=Math.hypot(o.x-e.x,o.z-e.z);l<a&&(a=l,s=o)}return s}botTask(e){let t=e.tasks[0];if(Math.hypot(t.x-e.x,t.z-e.z)>.6){e.state="move",this.setGoal(e,t.x,t.z),e.facePoint=null;return}if(e.path=null,e.taskT+=.15,t.kind==="reinforce")e.yaw=_i(t.cx+.5-e.x,t.cz+.5-e.z),e.taskT>1.2&&(this.reinforceCell(t.cx,t.cz),e.charges--,e.tasks.shift(),e.taskT=0);else if(t.kind==="trap")e.taskT>.8&&(this.placeTrap(e,t.x,t.z),e.charges--,e.tasks.shift(),e.taskT=0);else if(t.kind==="camera"&&e.taskT>.8){let[i,n,s,a]=t.cam;this.placeCamera(e,i,n,s,a),e.charges--,e.tasks.shift(),e.taskT=0}}botBreachTask(e,t){let i=t.cx,n=t.cz,s=this.map.get(i,n);if(![ne.SOFT,ne.REINF,ne.BARRICADE,ne.WINDOW].includes(s)){e.flags.breached=!0,e.order&&e.order.type==="breach"&&(e.order=null);return}if(e.pendingCharge){let o=e.pendingCharge,l=i+.5+o.nx*3.5,c=n+.5+o.nz*3.5;if(Math.hypot(l-e.x,c-e.z)>1&&!e.flags.backT){this.setGoal(e,l,c),e.runSpeed=!0,e.flags.backT=0;return}e.flags.backT=(e.flags.backT||0)+.15,e.flags.backT>.6&&(this.useAbility(e),e.flags.breached=!0,e.flags.backT=0,e.order&&e.order.type==="breach"&&(e.order={type:"hold"}),e.stage=2,this.radioTeam(e.team,e,"Brecha aberta!"));return}if(e.charges<=0){e.flags.breached=!0;return}let a=t.from;if(!a){let o=1e9;for(let[l,c]of[[1,0],[-1,0],[0,1],[0,-1]]){let h=i+l,u=n+c;if(!this.map.isWalk(h,u))continue;let d=this.map.path(e.x,e.z,h+.5,u+.5,{breakable:!0}),p=d?d.length:1e9;p<o&&(o=p,a={x:h+.5+l*.1,z:u+.5+c*.1})}t.from=a}if(!a){e.flags.breached=!0;return}if(Math.hypot(a.x-e.x,a.z-e.z)>.5){this.setGoal(e,a.x,a.z),e.runSpeed=this.phase==="action";return}e.path=null,e.yaw=_i(i+.5-e.x,n+.5-e.z),e.pitch=-.1,this.useAbility(e)?this.radioTeam(e.team,e,"Carga fixada. Afastem-se!"):e.flags.breached=!0}botAbilities(e,t){if(this.phase!=="action"||e.abilityCD>0)return;let i=e.op.ability.key;if(e.abTimer=(e.abTimer||0)+t,i==="pulse"&&e.charges>0&&e.abTimer>14&&this.map.roof[Math.floor(e.z)*ut+Math.floor(e.x)]!==void 0&&Math.hypot(e.x-Rt.hostage.x,e.z-Rt.hostage.z)<20&&(this.useAbility(e),e.abTimer=0),i==="heartbeat"&&e.charges>0&&e.abTimer>16&&(this.useAbility(e),e.abTimer=0),i==="stim"&&e.charges>0){for(let n of this.agents)if(n.alive&&n.team===e.team&&n.hp<55&&Math.hypot(n.x-e.x,n.z-e.z)<3){e.yaw=_i(n.x-e.x,n.z-e.z),this.useAbility(e,n);break}}if(i==="emp"&&e.charges>0&&!e.flags.emp&&Math.hypot(e.x-21.5,e.z-14)<7&&(e.flags.emp=!0,e.yaw=_i(21.5-e.x,11-e.z),this.useAbility(e,{x:21.5,z:13.5})),i==="fire"&&e.charges>0&&e.abTimer>6){let n=this.nearestIntel(e,"def",14,2);n&&Math.hypot(n.x-e.x,n.z-e.z)>4&&Math.hypot(n.x-this.hostage.x,n.z-this.hostage.z)>4&&this.map.los(e.x,e.eyeY,e.z,n.x,1,n.z)&&(e.yaw=_i(n.x-e.x,n.z-e.z),this.useAbility(e,n),e.abTimer=0)}if(e.gadgets>0&&!e.flags.gThrown&&(e.team==="atk"&&e.op.gadget==="flash"&&e.stage>=2&&Math.hypot(e.x-Rt.hostage.x,e.z-Rt.hostage.z)<9&&this.map.los(e.x,e.eyeY,e.z,Rt.hostage.x,1,Rt.hostage.z-1.5)&&(e.flags.gThrown=!0,e.yaw=_i(Rt.hostage.x-e.x,Rt.hostage.z-1.5-e.z),this.throwGadget(e,{x:Rt.hostage.x,z:Rt.hostage.z-1.5})),e.team==="def"&&e.op.gadget==="frag")){let n=this.nearestIntel(e,"def",13,1.5);n&&Math.hypot(n.x-e.x,n.z-e.z)>6&&Math.hypot(n.x-this.hostage.x,n.z-this.hostage.z)>7.5&&this.map.los(e.x,e.eyeY,e.z,n.x,1,n.z)&&(e.flags.gThrown=!0,e.yaw=_i(n.x-e.x,n.z-e.z),this.throwGadget(e,n))}}setIntel(e,t){this.intel[e].set(t.id,{x:t.x,z:t.z,t:this.time,agent:t})}updateIntel(){for(let e of this.agents)e.alive&&(e.reveal.atk>0&&this.setIntel("atk",e),e.reveal.def>0&&this.setIntel("def",e))}noise(e,t,i,n,s){for(let a of this.agents){if(!a.alive||a.isPlayer||a.team===n)continue;let o=Math.hypot(a.x-e,a.z-t);o>i||!this.map.los(a.x,a.eyeY,a.z,e,1.2,t)&&o>i*.55||(a.heard={x:e+(Math.random()-.5)*2,z:t+(Math.random()-.5)*2,t:this.time},s==="shot"&&o<18&&this.intel[a.team].set("noise"+Math.floor(e)+"_"+Math.floor(t),{x:e,z:t,t:this.time-2.5,agent:{alive:!0},noise:!0}))}}soundCue(e,t,i,n){let s=this.player;Math.hypot(e-s.x,t-s.z)>(i==="shot"?40:9)||(this.soundRings.push({x:e,z:t,t:i==="shot"?1.4:.8,kind:i,occ:n}),this.soundRings.length>12&&this.soundRings.shift())}pickHostage(e){let t=this.hostage;if(t.state==="kneel"){t.state="follow",t.follower=e,e.carrying=t,this.sound.play("radio"),this.tellEach(i=>["banner","",i.team===e.team?`${e.op.name} est\xE1 escoltando o ref\xE9m \u2014 leve-o \xE0 extra\xE7\xE3o (ponto verde)`:"ALERTA: os invasores est\xE3o levando o ref\xE9m!",2.5]);for(let i of this.agents)i.team==="def"&&this.setIntel("def",e);e.wi===0&&this.switchWeapon(e,1)}}dropHostage(){let e=this.hostage;e.follower&&(e.follower.carrying=null),e.follower=null,e.state="kneel"}killHostage(e){let t=this.hostage;t.follower&&(t.follower.carrying=null),t.state="dead",t.follower=null,this.sound.play("grunt",this.v3(t.x,1,t.z)),this.roundOver||this.endRound(e&&e.team==="atk"?"def":"atk","O ref\xE9m foi morto")}updateHostage(e){let t=this.hostage,i=this.hostageModel;if(i.root.visible=t.state!=="extracted",t.state==="follow"){let n=t.follower;if(!n||!n.alive)this.dropHostage();else{let s=n.x+Math.sin(n.yaw)*.9,a=n.z+Math.cos(n.yaw)*.9,o=s-t.x,l=a-t.z,c=Math.hypot(o,l);if(c>.15){let h=Math.min(4.2,c*3.5),u=t.x+o/c*h*e,d=t.z+l/c*h*e;[u,d]=this.map.collide(u,d,.25),t.walk+=h*e*3,t.x=u,t.z=d,t.yaw=_i(o,l)}c>6&&(t.x=s,t.z=a),this.map.inExtraction(t.x,t.z)&&!this.roundOver&&(t.state="extracted",n.carrying=null,this.endRound("atk","Ref\xE9m extra\xEDdo com vida"))}}this.hostageVisual()}hostageVisual(){let e=this.hostage,t=this.hostageModel;t.root.visible=e.state!=="extracted",t.root.position.set(e.x,0,e.z),t.root.rotation.y=e.yaw;let i=e.state==="follow";t.kneel.visible=!i&&e.state!=="dead",t.stand.visible=i,t.upper.position.y=i?1.25:.72,t.legL.rotation.x=Math.sin(e.walk)*.4,t.legR.rotation.x=-Math.sin(e.walk)*.4,e.state==="dead"?(t.root.rotation.x=-Math.PI/2*.9,t.root.position.y=.2):t.root.rotation.x=0;let n=this.camera.position;t.xray.visible=e.state!=="dead"&&e.state!=="extracted"&&(this.cmd.t>.5||this.player.team==="atk"&&!this.map.los(n.x,n.y,n.z,e.x,.9,e.z)),t.xray.material.opacity=.16+Math.sin(this.time*3)*.06}kill(e,t,i){e.alive&&(e.alive=!1,e.deaths++,e.deathT=0,e.fallDir=Math.random()<.5?1:-1,e.parts.root.visible=!0,e.carrying&&this.dropHostage(),e.pendingCharge&&(this.dyn.remove(e.pendingCharge.mesh),this.charges.splice(this.charges.indexOf(e.pendingCharge),1),e.pendingCharge=null),t&&t!==e&&(t.team!==e.team?(t.kills++,i&&(t.hs=(t.hs||0)+1)):t.kills--),this.sound.play("grunt",this.v3(e.x,1.2,e.z),!1,.6),this.net&&this.net.event(["K",this.agents.indexOf(e),t?this.agents.indexOf(t):-1,i?1:0]),this.killVisual(e,t,i),this.radioTeam(e.team,null,`${e.op.name} abatido!`),e.remote&&this.net.ui(e.remote,"onDeath",[]),this.roundOver||(this.agents.some(n=>n.alive&&n.team==="atk")?this.agents.some(n=>n.alive&&n.team==="def")||this.endRound("atk","Defensores neutralizados"):this.endRound("def","Invasores neutralizados")))}killVisual(e,t,i){e.alive=!1,e.deathT=e.deathT||0,e.parts.root.visible=!0,this.killfeed.unshift({by:t&&t!==e?t:null,v:e,head:i,t:6,w:t?t.weapon.key:null}),this.killfeed.length>5&&this.killfeed.pop(),this.renderKillfeed(),e.isPlayer&&this.onDeath(),this.updateTeamBar()}onDeath(){let e=this.player;this.toggleCommand(!1),this.vm.visible=!1,this.deadCam={t:0,x:e.x,z:e.z,y:e.eyeY,yaw:e.yaw};let t=this.agents.find(i=>i.alive&&i.team===e.team&&!i.human);this.banner("VOC\xCA FOI ABATIDO",t?"[ESPA\xC7O] Transfer\xEAncia de comando: assuma um operador vivo do esquadr\xE3o":"Aguarde o fim da rodada",3)}takeOver(){let e=this.player;if(this.net&&this.net.role==="client"){this.net.act("takeover");return}let t=this.agents.find(i=>i.alive&&i.team===e.team&&!i.human);t&&this.becomePlayer(t)}becomePlayer(e){let t=this.player;t.isPlayer=!1,t.human=!1,this.player=e,e.isPlayer=!0,e.human=!0,e.order=null,e.target=null,e.path=null,e.parts.root.visible=!1,this.vm.visible=!0,this.deadCam=null,this.adsT=0,this.recoilAcc=0,this.setViewWeapon(e),this.banner("",`Voc\xEA agora \xE9 ${e.op.name} \u2014 ${e.op.ability.name} [F]`,2.5),this.sound.play("radio"),this.updateTeamBar()}endRound(e,t){this.roundOver||(this.roundOver=!0,this.score[e]++,this.endT=6,this.toggleCommand(!1),this.net&&this.net.event(["E",e,t]),this.tellEach(i=>{let n=e===i.team;return["banner",n?"RODADA VENCIDA":"RODADA PERDIDA",t,5.5,n?"win":"lose"]}),this.tellEach(()=>["uiSound","uiBig"]),this.lastRoundEnd={winner:e,reason:t},this.countRescue(e,t),this.updateTeamBar())}afterRound(){if(this.score.atk>=3||this.score.def>=3){this.running=!1,this.net&&this.net.event(["M",this.score.atk,this.score.def]),this.onMatchEnd&&this.onMatchEnd(this.score[this.player.team]>=3);return}this.startRound()}toggleCommand(e){if(e!==this.cmd.on&&!(e&&(!this.player.alive||this.roundOver))){if(e&&this.cmd.energy<.1&&this.phase==="action"){this.toast("Foco t\xE1tico recarregando\u2026");return}if(this.cmd.on=e,this.cmd.pan.set(this.player.x,0,this.player.z),$e("cmd-sub").textContent=(this.settings.touch?"Toque num operador e depois no mapa \xB7 arraste para mover a c\xE2mera":"Selecione operadores e clique no mapa")+(this.net?" \xB7 tempo real (partida online)":" \xB7 tempo a 12%"),this.map.ceilingGroup.visible=!e,document.body.classList.toggle("cmd",e),this.sound.play(e?"uiBig":"ui"),this.onCommandToggle&&this.onCommandToggle(e),e&&!this.cmd.sel.size)for(let t of this.squad())this.cmd.sel.add(t);this.renderSquad()}}squad(){return this.agents.filter(e=>e.team===this.player.team&&!e.human&&e.alive)}commandKey(e){let t=this.agents.filter(s=>s.team===this.player.team&&!s.human),i={Digit1:0,Digit2:1,Digit3:2,Digit4:3}[e];if(i!==void 0&&t[i]&&t[i].alive&&(this.keys.ShiftLeft?this.cmd.sel.has(t[i])?this.cmd.sel.delete(t[i]):this.cmd.sel.add(t[i]):(this.cmd.sel.clear(),this.cmd.sel.add(t[i]))),e==="Digit5"||e==="KeyX"){this.cmd.sel.clear();for(let s of this.squad())this.cmd.sel.add(s)}let n={KeyM:"move",KeyB:"breach",KeyG:"gadget",KeyF:"ability"};n[e]&&(this.cmd.mode=n[e]),e==="KeyH"&&this.issueOrder({type:"hold"}),e==="KeyY"&&this.issueOrder({type:"follow"}),e==="Escape"&&this.toggleCommand(!1),this.renderSquad()}commandClick(e,t,i){this.raycaster.setFromCamera({x:e,y:t},this.camera);let n=this.raycaster.ray;if(n.direction.y>=0)return;let s=-n.origin.y/n.direction.y,a=n.origin.x+n.direction.x*s,o=n.origin.z+n.direction.z*s;for(let c of this.squad())if(Math.hypot(c.x-a,c.z-o)<.9){this.cmd.sel.clear(),this.cmd.sel.add(c),this.renderSquad(),this.sound.play("ui");return}if(i){this.issueOrder({type:"hold",face:{x:a,z:o}});return}let l=this.cmd.mode;if(l==="breach"){let c=null,h=1.6;for(let d=Math.floor(o)-1;d<=Math.floor(o)+1;d++)for(let p=Math.floor(a)-1;p<=Math.floor(a)+1;p++){let f=this.map.get(p,d);if(![ne.SOFT,ne.REINF,ne.BARRICADE,ne.WINDOW].includes(f))continue;let g=Math.hypot(p+.5-a,d+.5-o);g<h&&(h=g,c={cx:p,cz:d})}if(!c){this.toast("Clique sobre uma parede destrut\xEDvel ou barricada");return}let u=[...this.cmd.sel].find(d=>d.op.ability.key==="breach"&&d.charges>0)||this.squad().find(d=>d.op.ability.key==="breach"&&d.charges>0);if(!u){this.toast("Ningu\xE9m do esquadr\xE3o tem carga de brecha");return}this.setOrder(u,{type:"breach",cx:c.cx,cz:c.cz,x:c.cx+.5,z:c.cz+.5}),this.radio(u,"Entendido, vou abrir essa parede."),this.markers.push({x:c.cx+.5,z:c.cz+.5,t:3,label:"BRECHA"});return}if(l==="gadget"||l==="ability"){let c=[...this.cmd.sel],h=c.find(u=>l==="gadget"?u.gadgets>0:dh[u.op.ability.key]&&u.charges>0)||(l==="ability"?c.find(u=>u.op.ability.key==="stim"&&u.charges>0):null);if(!h){this.toast(l==="gadget"?"Selecionados sem granadas":"Selecionados sem habilidade arremess\xE1vel");return}if(h.op.ability.key==="stim"&&l==="ability"){let u=null,d=2;for(let p of this.agents)p.alive&&p.team===h.team&&Math.hypot(p.x-a,p.z-o)<d&&(u=p,d=Math.hypot(p.x-a,p.z-o));if(!u){this.toast("Clique sobre o aliado a ser curado");return}this.setOrder(h,{type:"heal",target:u}),this.radio(h,`Indo curar ${u.op.name}.`);return}this.setOrder(h,{type:"throw",kind:l,x:a,z:o}),this.markers.push({x:a,z:o,t:3,label:l==="gadget"?h.op.gadget.toUpperCase():h.op.ability.name.toUpperCase()}),this.radio(h,"Copiado, arremessando.");return}this.issueOrder({type:"move",x:a,z:o})}setOrder(e,t){if(this.net&&this.net.role==="client"){this.net.act("order",{i:this.agents.indexOf(e),o:{...t,target:t.target?this.agents.indexOf(t.target):void 0}}),e.order=t;return}e.order=t,e.goal=null,e.path=null,e.flags.backT=0,t.type==="breach"&&(e.flags.breached=!1)}issueOrder(e){let t=[...this.cmd.sel].filter(i=>i.alive);if(!t.length){this.toast("Nenhum operador selecionado");return}t.forEach((i,n)=>{let s=t.length>1&&e.type==="move"?{x:Math.cos(n*2.1)*.8*(n?1:0),z:Math.sin(n*2.1)*.8*(n?1:0)}:{x:0,z:0};this.setOrder(i,{...e,x:(e.x||0)+s.x,z:(e.z||0)+s.z})}),e.type==="move"&&this.markers.push({x:e.x,z:e.z,t:2.5,label:"MOVER"}),this.radio(t[0],{move:"Movendo.",hold:"Segurando posi\xE7\xE3o.",follow:"Com voc\xEA."}[e.type]||"Copiado."),this.sound.play("radio")}updateCamera(e,t){let i=this.camera,n=this.player;if(this.camShake=Math.max(0,this.camShake-e*3),this.flashT=Math.max(0,this.flashT-e),this.damageT=Math.max(0,this.damageT-e*.8),this.cmd.t>.01){let l=this.keys,c=e*14;this.cmd.on&&(l.KeyW&&(this.cmd.pan.z-=c),l.KeyS&&(this.cmd.pan.z+=c),l.KeyA&&(this.cmd.pan.x-=c),l.KeyD&&(this.cmd.pan.x+=c));let h=new N(this.cmd.pan.x,this.cmd.zoom,this.cmd.pan.z+this.cmd.zoom*.45),u=this.fpPos();i.position.lerpVectors(u,h,this.ease(this.cmd.t));let d=new Ti().setFromEuler(new Gi(n.pitch,n.yaw,0,"YXZ")),p=new ct().lookAt(h,new N(this.cmd.pan.x,0,this.cmd.pan.z),new N(0,1,0)),f=new Ti().setFromRotationMatrix(p);i.quaternion.slerpQuaternions(d,f,this.ease(this.cmd.t)),i.fov=$i.lerp(this.settings.fov,50,this.cmd.t),i.updateProjectionMatrix(),this.vm.visible=this.cmd.t<.3&&n.alive}else if(n.alive){i.position.copy(this.fpPos()),i.rotation.set(n.pitch,n.yaw,-n.leanT*.2,"YXZ");let l=$i.lerp(this.settings.fov,n.weapon.w.fov,this.adsT);i.fov=l,i.updateProjectionMatrix(),this.vm.visible=!0}else{let l=this.agents.find(c=>c.alive&&c.team===n.team);if(l){let c=new N(l.x+Math.sin(l.yaw)*2.2+Math.cos(l.yaw)*.6,2.1,l.z+Math.cos(l.yaw)*2.2-Math.sin(l.yaw)*.6),[h,u]=this.map.collide(c.x,c.z,.2);c.x=h,c.z=u,i.position.lerp(c,Math.min(1,e*5)),i.lookAt(l.x-Math.sin(l.yaw)*5,1.4,l.z-Math.cos(l.yaw)*5)}else this.deadCam&&i.position.set(this.deadCam.x,.5,this.deadCam.z);this.vm.visible=!1}this.camShake>0&&(i.rotation.x+=(Math.random()-.5)*this.camShake*.02,i.rotation.y+=(Math.random()-.5)*this.camShake*.02);let s=new N(0,0,-1).applyQuaternion(i.quaternion),a=new N(0,1,0).applyQuaternion(i.quaternion);this.sound.setListener(i.position,s,a);let o=this.map.roof[Math.floor(i.position.z)*ut+Math.floor(i.position.x)];o!==this.lastIndoor&&(this.lastIndoor=o,this.sound.setIndoor(!!o)),this.flashlight.intensity=this.flashOn&&n.alive&&!this.cmd.on?45:0,this.updateViewModel(e,t)}fpPos(){let e=this.player,t=Math.cos(e.yaw),i=-Math.sin(e.yaw),n=e.speedNow>.5?Math.sin(e.walkPhase*2)*.025*Math.min(1,e.speedNow/3)*(1-this.adsT*.8):0;return new N(e.x+t*e.leanT*.4,e.eyeY+n-Math.abs(e.leanT)*.06,e.z+i*e.leanT*.4)}ease(e){return e*e*(3-2*e)}updateViewModel(e,t){let i=this.player,n=this.vmState;if(!this.vmHolder||!i.alive)return;i.walkPhase+=t*(i.speedNow>.3?2+i.speedNow*1.3:0),n.kick=Math.max(0,n.kick-e*10),n.swayX*=Math.max(0,1-e*8),n.swayY*=Math.max(0,1-e*8),n.equip=Math.max(0,n.equip-e*3);let s=i.weapon.w,a=this.vmModel,o=this.adsT,l=a.sight.position.y,c=new N(s.type==="pistol"?.14:.17,s.type==="pistol"?-.16:-.2,s.type==="pistol"?-.34:-.33),h=new N(0,-l,s.type==="pistol"?-.32:-.2+(s.optic==="acog"?.02:0)),u=c.lerp(h,this.ease(o)),d=Math.min(1,i.speedNow/3),p=(1-o*.85)*d;u.x+=Math.sin(i.walkPhase)*.012*p-n.swayX*(1-o*.7),u.y+=-Math.abs(Math.cos(i.walkPhase))*.012*p+n.swayY*(1-o*.7)-n.equip*.3,u.z+=n.kick*(s.type==="shotgun"||s.type==="dmr"?.07:.035);let f=n.kick*.05+n.swayY*.5,g=n.swayX*.6,m=0;if(i.sprinting&&(u.x-=.06,u.y-=.05,g+=.75,f-=.25),i.reloadT>0){let _=1-i.reloadT/(i.reloadTotal||1),w=Math.sin(Math.min(1,_*1.15)*Math.PI);if(f-=.35*w,m+=.5*w,u.y-=.06*w,a.mag&&a.magHome&&!s.perShell){let A=_<.5?_/.5:1-(_-.5)/.5;a.mag.position.copy(a.magHome).add(new N(0,-.25*Math.min(1,A*1.5),.05*A)),a.mag.visible=!(_>.35&&_<.55)}}else a.mag&&a.magHome&&(a.mag.position.copy(a.magHome),a.mag.visible=!0);i.bandageT>0&&(u.y-=.25,f-=.5),i.carrying&&(m-=.2),m+=-i.leanT*.1,this.vmHolder.position.copy(u),this.vmHolder.rotation.set(f,g,m),this.vmHolder.visible=i.switchT<=.3,this.vmFlashT>0&&(this.vmFlashT-=e,this.vmFlashT<=0&&(this.vmFlashSprite.visible=!1,this.vmFlash.intensity=0));let x=this.map.roof[Math.floor(i.z)*ut+Math.floor(i.x)],v=x?1.5:1;this.vmHemi.intensity+=(v-this.vmHemi.intensity)*Math.min(1,e*3),this.vmKey.intensity=(x?2.2:1.4)+this.world.lightning*4,this.vmRim.intensity=x?1.2:2;let E=this.viewCam;E.fov=$i.lerp(62,s.type==="pistol"?55:48,o),E.updateProjectionMatrix()}onPlayerHit(e,t,i){this.damageT=Math.min(1,this.damageT+e/45),this.camShake=Math.max(this.camShake,.6);let n=this.player,s=Math.atan2(t,i)-Math.atan2(-Math.sin(n.yaw),-Math.cos(n.yaw));this.hitDirs=this.hitDirs||[],this.hitDirs.push({a:s,t:1.2}),this.sound.play("hit",null,!1,.6)}hitMarker(e){let t=$e("hitmarker");t.classList.remove("show","head"),t.offsetWidth,t.classList.add("show"),e&&t.classList.add("head"),this.sound.play(e?"headshot":"hitmarker",null,!1,.5)}v3(e,t,i){return new N(e,t,i)}toast(e){let t=$e("toast");t.textContent=e,t.classList.remove("show"),t.offsetWidth,t.classList.add("show")}radio(e,t){let i=$e("radio"),n=document.createElement("div");n.className="rline";let s=document.createElement("b");for(s.textContent=e?e.op.name:"R\xC1DIO",e&&(s.style.color="#"+e.op.color.toString(16).padStart(6,"0")),n.append(s,document.createTextNode(" "+t)),i.prepend(n);i.children.length>4;)i.lastChild.remove();setTimeout(()=>n.remove(),5e3),this.sound.play("radio",null,!1,.25)}banner(e,t,i=3,n=""){let s=$e("banner");s.querySelector("h2").textContent=e,s.querySelector("p").textContent=t,s.className="show "+n,clearTimeout(this.bannerTO),this.bannerTO=setTimeout(()=>{s.className=""},i*1e3)}flashHud(e){let t=$e(e);t&&(t.classList.remove("pulse"),t.offsetWidth,t.classList.add("pulse"))}renderKillfeed(){$e("killfeed").replaceChildren(...this.killfeed.map(t=>{let i=document.createElement("div");i.className="kf "+(t.v.team===this.player.team?"ally":"enemy");let n=document.createElement("span");n.className=t.by?t.by.team==="atk"?"atk":"def":"",n.textContent=t.by?t.by.op.name:"";let s=t.by?Si[t.w||t.by.weapon.key].name:"",a=document.createElement("i");a.textContent=t.by?t.head?` ${s} \u271B `:` ${s} `:"sangramento ";let o=document.createElement("span");return o.className=t.v.team,o.textContent=t.v.op.name,i.append(n,a,o),i}))}updateTeamBar(){for(let e of["atk","def"])$e("team-"+e).replaceChildren(...this.agents.filter(i=>i.team===e).map(i=>{let n=document.createElement("div");return n.className="tm"+(i.alive?"":" dead")+(i===this.player?" me":""),n.textContent=i.op.name.slice(0,3),n.style.setProperty("--c","#"+i.op.color.toString(16).padStart(6,"0")),n}));$e("score-atk").textContent=this.score.atk,$e("score-def").textContent=this.score.def,$e("round-no").textContent="RODADA "+this.round}renderSquad(){let e=$e("squad"),t=this.agents.filter(n=>n.team===this.player.team&&!n.human),i=n=>n.alive?n.order?{move:"Movendo",hold:"Segurando",follow:"Seguindo voc\xEA",breach:"Abrindo brecha",throw:"Arremessando",heal:"Curando"}[n.order.type]:"Plano padr\xE3o":"ABATIDO";e.replaceChildren(...t.map((n,s)=>{let a=document.createElement("button");a.className="sqc"+(this.cmd.sel.has(n)?" sel":"")+(n.alive?"":" dead"),a.style.setProperty("--c","#"+n.op.color.toString(16).padStart(6,"0"));let o=document.createElement("b");o.textContent=`${s+1} \xB7 ${n.op.name}`;let l=document.createElement("small");l.textContent=i(n);let c=document.createElement("div");return c.className="sqhp",c.style.width=n.hp+"%",a.append(o,l,c),a.onclick=h=>{h.stopPropagation(),n.alive&&(h.shiftKey?this.cmd.sel.has(n)?this.cmd.sel.delete(n):this.cmd.sel.add(n):(this.cmd.sel.clear(),this.cmd.sel.add(n)),this.renderSquad())},a})),document.querySelectorAll("#cmdmodes button").forEach(n=>n.classList.toggle("on",n.dataset.mode===this.cmd.mode))}updateHUD(e){let t=this.player,i=Math.max(0,Math.ceil(this.phaseT));$e("timer").textContent=`${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`,$e("phase").textContent=this.roundOver?"FIM DA RODADA":this.phase==="prep"?"PREPARA\xC7\xC3O":"A\xC7\xC3O",$e("timer").classList.toggle("low",this.phase==="action"&&i<30),$e("op-name").textContent=t.op.name,$e("op-role").textContent=`${t.op.role} \xB7 ${t.team==="atk"?"Ataque":"Defesa"}`,$e("hp-num").textContent=Math.ceil(t.hp),$e("hp-bar").style.width=t.hp+"%",$e("hp-bar").classList.toggle("low",t.hp<35),$e("bleed").classList.toggle("on",t.bleed>0&&t.alive),$e("inj-leg").classList.toggle("on",t.injury.leg>0),$e("inj-arm").classList.toggle("on",t.injury.arm>0),$e("stamina").style.width=this.stamina*100+"%",$e("ab-name").textContent=t.op.ability.name,$e("ab-count").textContent=t.pendingCharge?"DETONAR":"\xD7"+t.charges,$e("gd-name").textContent={flash:"Flashbang",frag:"Granada de fragmenta\xE7\xE3o",smoke:"Granada de fuma\xE7a"}[t.op.gadget],$e("gd-count").textContent="\xD7"+t.gadgets,$e("bd-count").textContent="\xD7"+t.bandages;let n=t.weapon;$e("w-name").textContent=n.w.name,$e("w-cal").textContent=n.w.cal+(n.w.auto?" \xB7 AUTO":" \xB7 SEMI"),$e("ammo").textContent=n.mag,$e("reserve").textContent=n.reserve,$e("ammo").classList.toggle("low",n.mag<=n.w.mag*.25),$e("reloading").classList.toggle("on",t.reloadT>0);let s=$e("crosshair"),a=$i.lerp(n.w.spread,n.w.ads,this.adsT)+Math.min(1,Math.hypot(t.vx,t.vz)/3)*.02+t.spreadBloom,o=Math.max(3,a/Math.tan($i.degToRad(this.camera.fov/2))*innerHeight/2);s.style.setProperty("--g",o.toFixed(1)+"px"),s.style.opacity=this.adsT>.6||!t.alive||this.cmd.t>.2||t.sprinting?0:1;let l=$e("prompt");l.textContent=this.canInteract&&t.alive?this.canInteract:"";let c=$e("progress");this.progress?(c.classList.add("on"),c.querySelector("i").style.width=Qt(this.progress.t,0,1)*100+"%",c.querySelector("span").textContent=this.progress.label):c.classList.remove("on");let h=this.post.fin.uniforms;h.time.value=this.time,h.damage.value=Math.max(this.damageT*.8,t.alive?Qt((40-t.hp)/40,0,1)*.5:.6),h.flash.value=Qt(this.flashT/1.5,0,1),h.command.value=this.cmd.t,h.suppress.value=t.suppress,h.stun.value=Qt(t.stun/2,0,1),h.thermal.value=t.op.id==="nevoa"&&t.alive&&this.smokes.some(f=>Math.hypot(f.x-t.x,f.z-t.z)<12)?1:0,t.alive&&t.hp<35&&(this.hbT=(this.hbT||0)-e,this.hbT<=0&&(this.hbT=.85,this.sound.play("heartbeat",null,!1,.5)));let u=(-t.yaw*180/Math.PI%360+360)%360;$e("compass-strip").style.transform=`translateX(${-u*3}px)`,$e("compass-deg").textContent=Math.round(u)+"\xB0",$e("room").textContent=this.map.roomAt(t.x,t.z),this.hitDirs=(this.hitDirs||[]).filter(f=>(f.t-=e)>0);let d=$e("hitdirs");for(;d.children.length<this.hitDirs.length;)d.append(document.createElement("i"));[...d.children].forEach((f,g)=>{let m=this.hitDirs[g];f.style.display=m?"block":"none",m&&(f.style.transform=`rotate(${m.a}rad)`,f.style.opacity=Math.min(1,m.t))}),this.soundRings=this.soundRings.filter(f=>(f.t-=e)>0);let p=$e("sounds");for(;p.children.length<this.soundRings.length;)p.append(document.createElement("i"));if([...p.children].forEach((f,g)=>{let m=this.soundRings[g];if(f.style.display=m?"block":"none",!m)return;let x=Math.atan2(m.x-t.x,m.z-t.z)-Math.atan2(-Math.sin(t.yaw),-Math.cos(t.yaw));f.className=m.kind,f.style.transform=`rotate(${-x}rad)`,f.style.opacity=Math.min(1,m.t)*(m.occ?.6:1)}),$e("cmd-energy").style.width=this.cmd.energy*100+"%",$e("dead-hint").classList.toggle("on",!t.alive&&!this.roundOver&&this.agents.some(f=>f.alive&&f.team===t.team)),this.updateMarkers(e),this.kfT=(this.kfT||0)+e,this.kfT>1){this.kfT=0;let f=this.killfeed.length;this.killfeed=this.killfeed.filter(g=>(g.t-=1)>0),f!==this.killfeed.length&&this.renderKillfeed(),this.cmd.on&&this.renderSquad()}}updateMarkers(e){this.markers=(this.markers||[]).filter(s=>(s.t-=e)>0);let t=$e("markers"),i=[],n=(s,a,o)=>{let l=this.v3(s,a,o).project(this.camera);return l.z<1?{x:(l.x+1)/2*innerWidth,y:(1-l.y)/2*innerHeight}:null};if(this.cmd.t>.4){let s=this.agents.filter(h=>h.team===this.player.team);for(let h of s){if(!h.alive)continue;let u=n(h.x,2.1,h.z);if(!u)continue;let d=s.filter(p=>!p.human).indexOf(h);if(i.push({...u,cls:"mk ally"+(this.cmd.sel.has(h)?" sel":"")+(h.isPlayer?" me":""),text:h.isPlayer?"VOC\xCA":h.human?`${h.pname||"Aliado"} \xB7 ${h.op.name}`:`${d+1} ${h.op.name}`,color:h.op.color}),h.order&&(h.order.type==="move"||h.order.type==="throw"||h.order.type==="breach")){let p=n(h.order.x,.1,h.order.z);p&&i.push({...p,cls:"mk order",text:"\u25C6"})}}let a=this.player.team;for(let[,h]of this.intel[a]){let u=this.time-h.t;if(u>12||h.agent&&h.agent.alive===!1)continue;let d=n(h.x,1.2,h.z);d&&i.push({...d,cls:"mk enemy"+(h.noise?" noise":""),text:h.noise?"\u25C9 tiro":`${h.agent.op?h.agent.op.name:"?"} ${u<1?"":Math.floor(u)+"s"}`,op:Math.max(.25,1-u/12)})}let o=this.hostage;if(o.state!=="dead"&&o.state!=="extracted"){let h=n(o.x,1.6,o.z);h&&i.push({...h,cls:"mk hostage",text:"REF\xC9M"})}let l=Rt.extraction,c=n((l.x0+l.x1+1)/2,.5,(l.z0+l.z1+1)/2);c&&i.push({...c,cls:"mk extract",text:"EXTRA\xC7\xC3O"});for(let h of this.cameras)if(this.player.team==="def"){let u=n(h.x,h.y,h.z);u&&i.push({...u,cls:"mk cam",text:"\u25CE c\xE2mera"})}for(let h of this.traps)if(this.player.team==="def"){let u=n(h.x,.2,h.z);u&&i.push({...u,cls:"mk cam",text:"\u2715 mina"})}}else if(this.player.alive&&this.player.team==="atk"&&this.phase==="action"){let s=this.hostage;if(s.state==="follow"&&s.follower===this.player){let a=Rt.extraction,o=n((a.x0+a.x1+1)/2,1.5,(a.z0+a.z1+1)/2);o&&i.push({...o,cls:"mk extract",text:`EXTRA\xC7\xC3O ${Math.round(Math.hypot(3-this.player.x,31-this.player.z))} m`})}}for(let s of this.markers){let a=n(s.x,.3,s.z);a&&i.push({...a,cls:"mk ping",text:s.label})}for(;t.children.length<i.length;)t.append(document.createElement("div"));[...t.children].forEach((s,a)=>{let o=i[a];if(!o){s.style.display="none";return}s.style.display="block",s.className=o.cls,s.textContent=o.text,s.style.transform=`translate(${o.x.toFixed(0)}px, ${o.y.toFixed(0)}px)`,s.style.opacity=o.op??1,o.color&&s.style.setProperty("--c","#"+o.color.toString(16).padStart(6,"0"))})}};function fh(r,e,t,i,n,s,a,o){let l=n-r,c=s-e,h=a-t,u=l*i.x+c*i.y+h*i.z;if(u<0)return null;let d=l*l+c*c+h*h-u*u;return d>o*o?null:u-Math.sqrt(o*o-d)}var Oi={get(r,e){try{let t=localStorage.getItem("lv_"+r);return t===null?e:JSON.parse(t)}catch{return e}},set(r,e){try{localStorage.setItem("lv_"+r,JSON.stringify(e))}catch{}},del(r){try{localStorage.removeItem("lv_"+r)}catch{}}},Rl=Oi,ph=()=>({matches:0,wins:0,rounds:0,kills:0,deaths:0,headshots:0,rescues:0,xp:0,favorite:null,ops:{}}),$x=r=>100+(r.won?250:0)+r.kills*50+r.headshots*25+r.rescues*150+r.roundsWon*40,Cl=r=>{let e=["Recruta","Soldado","Cabo","Sargento","Subtenente","Tenente","Capit\xE3o","Major","Coronel","Lenda"],t=Math.floor(Math.sqrt(r/120));return{level:t+1,name:e[Math.min(e.length-1,Math.floor(t/3))],next:Math.pow(t+1,2)*120,cur:Math.pow(t,2)*120}},ha=null;function Nd(){if(ha)return ha;let r=typeof window<"u"&&window.claude&&typeof window.claude.use=="function"?window.claude:null;if(!r)return ha=Promise.resolve(null);let e=t=>Promise.race([t.catch(()=>null),new Promise(i=>setTimeout(()=>i(null),15e3))]);return ha=Promise.all([e(r.use("db")),e(r.use("user")),e(r.use("room"))]).then(([t,i,n])=>({db:t,user:i,room:n})),ha}async function gs(r,e,t="GET",i,n){let s=new AbortController,a=setTimeout(()=>s.abort(),8e3);try{let o=await fetch(r.replace(/\/$/,"")+e,{method:t,signal:s.signal,headers:{"Content-Type":"application/json",...n?{Authorization:"Bearer "+n}:{}},body:i?JSON.stringify(i):void 0}),l=await o.json().catch(()=>({}));if(!o.ok)throw Object.assign(new Error(l.error||"Erro "+o.status),{status:o.status});return l}finally{clearTimeout(a)}}var Tl=class{constructor(){this.mode="guest",this.server=null,this.user=null,this.listeners=new Set,this.guest=Oi.get("guest",null)||{username:"Convidado",stats:ph(),recent:[]}}on(e){return this.listeners.add(e),()=>this.listeners.delete(e)}emit(){for(let e of this.listeners)e(this)}get name(){return this.user?this.user.username:this.guest.username}get profile(){return this.user||this.guest}get loggedIn(){return!!this.user}async detectServer(){let e=[],t=Oi.get("server","");t&&e.push(t),location.protocol.startsWith("http")&&!location.hostname.endsWith("claude.ai")&&!location.hostname.endsWith("claudeusercontent.com")&&e.push(location.origin);for(let i of e)try{let n=await gs(i,"/api/health");if(n&&n.name==="linha-vermelha")return this.server=i,i}catch{}return this.server=null,null}async setServer(e){return e=String(e||"").trim().replace(/\/$/,""),e&&!/^https?:\/\//.test(e)&&(e="http://"+e),Oi.set("server",e),await this.detectServer(),this.server&&await this.restore(),this.emit(),this.server}async init(){if(await this.detectServer(),await this.restore(),!this.user){let e=await Nd();if(e&&e.db&&e.user){this.caps=e;try{this.uid=await e.user.id();let t=await e.db.doc("players/"+this.uid).get();if(t.exists){let i=t.data();this.user={username:i.name,stats:{...ph(),...i.stats},recent:i.recent||[]},this.mode="claude"}else this.claudeAvailable=!0}catch{}}}this.emit()}async restore(){let e=Oi.get("token",null);if(!(!e||!this.server))try{let t=await gs(this.server,"/api/me","GET",null,e);this.user=t.user,this.token=e,this.mode="server"}catch(t){t.status===401&&Oi.del("token")}}async register(e,t){if(this.server){let i=await gs(this.server,"/api/register","POST",{username:e,password:t});this.token=i.token,Oi.set("token",i.token),this.user=i.user,this.mode="server"}else if(this.caps&&this.uid){if(e=String(e||"").trim().slice(0,20),e.length<3)throw new Error("O codinome precisa de 3 a 20 caracteres");let i={...ph(),...this.guest.stats};await this.caps.db.doc("players/"+this.uid).set({name:e,stats:i,xp:i.xp,recent:[],created:Date.now()}),this.user={username:e,stats:i,recent:[]},this.mode="claude"}else throw new Error("Servidor offline: configure o endere\xE7o do servidor para criar uma conta");this.emit()}async login(e,t){if(!this.server)throw new Error("Servidor offline: configure o endere\xE7o do servidor para entrar");let i=await gs(this.server,"/api/login","POST",{username:e,password:t});this.token=i.token,Oi.set("token",i.token),this.user=i.user,this.mode="server",this.emit()}async logout(){if(this.mode==="server"&&this.token)try{await gs(this.server,"/api/logout","POST",{},this.token)}catch{}Oi.del("token"),this.token=null,this.mode==="server"&&(this.user=null,this.mode="guest"),this.emit()}setGuestName(e){this.guest.username=String(e||"Convidado").slice(0,20)||"Convidado",Oi.set("guest",this.guest),this.emit()}async report(e){let t=$x(e),i=n=>{let s=n.stats;s.matches++,s.wins+=e.won?1:0,s.rounds+=e.roundsWon,s.kills+=e.kills,s.deaths+=e.deaths,s.headshots+=e.headshots,s.rescues+=e.rescues,s.xp+=t,s.ops=s.ops||{},s.ops[e.operator]=(s.ops[e.operator]||0)+1,s.favorite=Object.entries(s.ops).sort((a,o)=>o[1]-a[1])[0][0],n.recent=[{played_at:Date.now(),mode:e.mode,side:e.side,operator:e.operator,won:e.won?1:0,score:e.score,kills:e.kills,deaths:e.deaths,headshots:e.headshots},...n.recent||[]].slice(0,10)};try{if(this.mode==="server"){let n=await gs(this.server,"/api/match","POST",e,this.token);this.user=n.user}else this.mode==="claude"?(i(this.user),await this.caps.db.doc("players/"+this.uid).set({name:this.user.username,stats:this.user.stats,xp:this.user.stats.xp,recent:this.user.recent,updated:Date.now()})):(i(this.guest),Oi.set("guest",this.guest))}catch{i(this.guest),Oi.set("guest",this.guest)}return this.emit(),t}async leaderboard(){return this.server?(await gs(this.server,"/api/leaderboard")).players:this.caps&&this.caps.db?(await this.caps.db.collection("players").limit(200).get()).docs.map(t=>t.data()).filter(t=>t&&t.stats).map(t=>({username:String(t.name||"?"),xp:t.stats.xp|0,matches:t.stats.matches|0,wins:t.stats.wins|0,kills:t.stats.kills|0,deaths:t.stats.deaths|0})).sort((t,i)=>i.xp-t.xp).slice(0,20):[]}},Al=class{constructor(){this.h={}}on(e,t){(this.h[e]=this.h[e]||[]).push(t)}off(e,t){t?this.h[e]&&(this.h[e]=this.h[e].filter(i=>i!==t)):delete this.h[e]}fire(e,...t){for(let i of this.h[e]||[])i(...t)}},mh=class extends Al{constructor(e){super(),this.base=e,this.kind="ws",this.rate=15}connect(e,t){return new Promise((i,n)=>{let s=this.base.replace(/^http/,"ws"),a;try{a=new WebSocket(s)}catch(l){n(l);return}this.ws=a;let o=setTimeout(()=>{n(new Error("Tempo de conex\xE3o esgotado"));try{a.close()}catch{}},8e3);a.onmessage=l=>{let c;try{c=JSON.parse(l.data)}catch{return}switch(c.t){case"welcome":this.id=c.id,a.send(JSON.stringify({t:"hello",name:e,token:t}));break;case"hello":clearTimeout(o),this.name=c.name,i(this);break;case"rooms":this.fire("rooms",c.list);break;case"joined":this.code=c.code,this.roomName=c.name,this.hostId=c.host,this.isHost=c.host===this.id,this.fire("joined",c);break;case"peer-join":this.fire("peerJoin",c.id);break;case"peer-left":this.fire("peerLeft",c.id);break;case"closed":this.code=null,this.fire("closed",c.reason);break;case"error":this.fire("error",c.error);break;case"msg":this.fire("msg",c.from,c.data);break}},a.onerror=()=>{clearTimeout(o),n(new Error("N\xE3o foi poss\xEDvel conectar ao servidor"))},a.onclose=()=>{this.code&&this.fire("closed","Conex\xE3o com o servidor perdida"),this.code=null,this.fire("disconnect")}})}raw(e){this.ws&&this.ws.readyState===1&&this.ws.send(JSON.stringify(e))}list(){this.raw({t:"list"})}rename(e,t){this.raw({t:"hello",name:e,token:t})}create(e){this.raw({t:"create",name:e})}join(e){this.raw({t:"join",code:e})}leave(){this.raw({t:"leave"}),this.code=null}info(e){this.raw({t:"info",...e})}kick(e){this.raw({t:"kick",id:e})}send(e,t="*"){this.raw({t:"msg",to:t,data:e})}setState(e){this.send(e,"*")}close(){try{this.ws.close()}catch{}}},Kx=3700,gh=class extends Al{constructor(e){super(),this.room=e,this.kind="room",this.rate=12,this.seq=0,this.ring=[],this.state=null,this.seen=new Map,this.lastState=new Map,this.known=new Set}async connect(e){this.name=e,this.unsubLobby=this.room.onPeers(t=>{let i=t.peers.find(n=>n.isMe&&n.sameTab);i&&(this.id=i.peer),this.fire("rooms",this.rooms())}),await this.room.presence({lv:{name:String(e).slice(0,20)}});for(let t=0;t<40&&!this.id;t++)await new Promise(i=>setTimeout(i,100));if(!this.id){let t=this.room.peers().find(i=>i.isMe&&i.sameTab);t&&(this.id=t.peer)}return this}rooms(){return this.room.peers().filter(e=>e.presence&&e.presence.lv&&e.presence.lv.host).map(e=>{let t=e.presence.lv;return{code:String(t.host).slice(0,8),name:String(t.room||"Sala").slice(0,32),players:t.n|0,max:10,started:!!t.st,hostName:String(t.name||"").slice(0,20)}})}list(){this.fire("rooms",this.rooms())}async enter(e,t){this.g=await this.room.join("lv-"+e.toLowerCase()),this.code=e,this.isHost=t,this.seq=0,this.ring=[],this.state=null,this.seen.clear(),this.lastState.clear(),this.known.clear(),await this.g.presence({name:String(this.name).slice(0,20),h:t?1:0,q:[]}),this.unsubGroup=this.g.onPeers(i=>this.onGroup(i))}async create(e){let t=Array.from(crypto.getRandomValues(new Uint8Array(5)),i=>"ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[i%32]).join("");try{await this.enter(t,!0),this.roomName=e,this.hostId=this.id,this.lobbyInfo={room:String(e).slice(0,32),n:1,st:0},await this.room.presence({lv:{name:this.name,host:t,...this.lobbyInfo}}),this.fire("joined",{code:t,name:e,host:this.id,you:this.id})}catch(i){this.fire("error","N\xE3o foi poss\xEDvel criar a sala ("+(i.code||i.message)+")")}}async join(e){e=String(e||"").toUpperCase().trim();try{await this.enter(e,!1);let t=null;for(let i=0;i<60&&!t;i++)t=this.g.peers().find(n=>n.presence&&n.presence.h===1&&!n.isMe),t||await new Promise(n=>setTimeout(n,100));if(!t){await this.leave(),this.fire("error","Sala n\xE3o encontrada");return}this.hostId=t.peer,this.fire("joined",{code:e,name:e,host:t.peer,you:this.id})}catch(t){this.fire("error","N\xE3o foi poss\xEDvel entrar na sala ("+(t.code||t.message)+")")}}async leave(){let e=this.g;if(this.g=null,this.code=null,this.unsubGroup&&this.unsubGroup(),e)try{await e.leave()}catch{}try{await this.room.presence({lv:{name:this.name}})}catch{}}info(e){!this.isHost||!this.lobbyInfo||(e.players!==void 0&&(this.lobbyInfo.n=e.players),e.started!==void 0&&(this.lobbyInfo.st=e.started?1:0),this.room.presence({lv:{name:this.name,host:this.code,...this.lobbyInfo}}).catch(()=>{}))}kick(){}onGroup(e){for(let t of e.left)if(!t.isMe){if(this.known.delete(t.peer),t.peer===this.hostId&&!this.isHost){this.fire("closed","O anfitri\xE3o saiu da sala"),this.leave();return}this.isHost&&this.fire("peerLeft",t.peer)}for(let t of[...e.joined,...e.updated]){if(t.isMe||!t.presence||(this.isHost&&!this.known.has(t.peer)&&(this.known.add(t.peer),this.fire("peerJoin",t.peer)),!this.isHost&&t.peer!==this.hostId))continue;let i=t.presence;if(i.s&&i.s!==this.lastState.get(t.peer)&&(this.lastState.set(t.peer,i.s),this.fire("msg",t.peer,i.s)),Array.isArray(i.q)){let n=this.seen.get(t.peer)||0,s=n;for(let a of i.q)!Array.isArray(a)||!(a[0]>n)||(s=Math.max(s,a[0]),(a[1]==="*"||a[1]===this.id)&&this.fire("msg",t.peer,a[2]));this.seen.set(t.peer,s)}}}send(e,t="*",i=!0){this.ring.push([++this.seq,t,e,i?1:0]),this.schedule()}setState(e){this.state=e,this.schedule()}schedule(){this.flushT||(this.flushT=setTimeout(()=>{this.flushT=null,this.flush()},45))}flush(){if(!this.g)return;let t=JSON.stringify({name:this.name,h:this.isHost?1:0,s:this.state}).length+JSON.stringify(this.ring).length;for(;t>Kx&&this.ring.length;){let i=this.ring.findIndex(n=>!n[3]);i<0&&(i=0),t-=JSON.stringify(this.ring[i]).length+1,this.ring.splice(i,1)}this.ring.length>60&&this.ring.splice(0,this.ring.length-60),this.g.presence({name:this.name,h:this.isHost?1:0,s:this.state,q:this.ring.map(i=>[i[0],i[1],i[2]])}).catch(()=>{})}close(){this.leave(),this.unsubLobby&&this.unsubLobby()}};async function Ud(r){if(r.server){let t=new mh(r.server);return await t.connect(r.name,r.token||null),t}let e=await Nd();if(e&&e.room){let t=new gh(e.room);return await t.connect(r.name),t}throw new Error("Nenhum servidor multiplayer dispon\xEDvel")}var ke=r=>Math.round(r*100)/100,$n=r=>Math.round(r*1e3)/1e3,Pl=r=>r&&typeof r.x=="number"?[$n(r.x),$n(r.y||0),$n(r.z)]:null,Il=r=>Array.isArray(r)?new N(+r[0]||0,+r[1]||0,+r[2]||0):null,Od={decal:[0,1],impact:[0,1],blood:[0,1],muzzle:[0,1],tracer:[0,1],shell:[0,1],chunk:[0,1],explosion:[0],sparkle:[0],ring:[0]},Fd=new Set(["step","stepWet","reload","bolt","shell","empty","hit","headshot","impactWall","impactWood","ricochet","glass","wood","explosion","flashbang","pin","bounce","smoke","beep","beepFast","pulse","heartbeat","emp","zap","fire","plant","reinforce","melee","grunt","bandage"]),Jx=new Set(["reload","bolt","step","stepWet","melee","empty","bandage"]),zd=new Set(["toast","banner","radio","hitMarker","onPlayerHit","flashed","flashHud","uiSound","onDeath"]),Bd=["kneel","follow","dead","extracted"],kd=["frag","flash","smoke","emp","fire"],jx=new Set(["fire","melee","ability","gadget","bandage","pick","drop","takeover","order"]),Dl=class{constructor(e,t){this.g=e,Object.assign(this,t),this.depth=0,this.mute=0,this.events=[],this.priv=new Map,this.tickT=0,this.inT=0,this.seq=0,this.inputs=new Map,this.mats=new Map,this.matNames=new Map;for(let[i,n]of Object.entries(e.wmats))n&&n.isMaterial&&(this.mats.set(i,n),this.matNames.set(n,i));this.gmesh={g:new Map,c:new Map,tr:new Map,cm:new Map},this.wrap(),e.net=this,this.onMsg=(i,n)=>this.receive(i,n),this.link.on("msg",this.onMsg)}dispose(){this.link.off("msg",this.onMsg);for(let[e,t,i]of this.wrapped||[])e[t]=i;this.g.net=null}idx(e){return e?this.g.agents.indexOf(e):-1}wrap(){let e=this.g,t=this;this.wrapped=[];let i=(a,o,l)=>{let c=a[o];this.wrapped.push([a,o,c]),a[o]=function(...h){if(!t.mute){t.role==="host"&&t.depth===0&&l&&l(h),t.depth++;try{return c.apply(a,h)}finally{t.depth--}}}},n=()=>this.idx(e.recSrc);for(let[a,o]of Object.entries(Od))i(e.fx,a,l=>{let c=l.map((h,u)=>o.includes(u)?Pl(h):h&&h.isMaterial?"m:"+(this.matNames.get(h)||""):typeof h=="number"?$n(h):Array.isArray(h)?h.map($n):typeof h=="string"?h:null);this.event(["F",a,c,n()],!1)});let s=()=>e.player?[ke(e.player.x),ke(e.player.eyeY),ke(e.player.z)]:null;i(e.sound,"shot",a=>this.event(["S",a[0],a[1]?Pl(a[1]):s(),n()],!1)),i(e.sound,"play",a=>{Fd.has(a[0])&&this.event(["P",a[0],a[1]?Pl(a[1]):s(),ke(a[3]??1),n()],!1)}),i(e.world,"flash",a=>this.event(["W",Pl(a[0]),a[1],ke(a[2]),ke(a[3]),ke(a[4]??9),n()],!1));for(let a of["breakCell","destroyWall","reinforceCell"])i(e,a,o=>this.event(["C",a,o[0]|0,o[1]|0]))}event(e,t=!0){this.role==="host"&&(this.events.push(e),t||(this.fxCount=(this.fxCount||0)+1))}ui(e,t,i){if(this.role!=="host"||!zd.has(t))return;let n=t==="radio"?[this.idx(i[0]),String(i[1])]:i.map(s=>typeof s=="number"?$n(s):s);this.priv.has(e)||this.priv.set(e,[]),this.priv.get(e).push(["U",t,n])}act(e,t={}){this.role==="client"&&this.link.send({k:"act",a:e,...t},"*",!0)}onRoundStart(){let e=this.g;this.event(["R",e.round,e.agents.map(t=>[ke(t.x),ke(t.z),ke(t.yaw)])]),this.flush(!0)}hostTick(e){this.tickT-=e,!(this.tickT>0)&&(this.tickT=1/this.link.rate,this.flush(!1))}flush(){let e=this.g;if(this.events.length){let t=this.events;t.length>160&&(t=t.filter((i,n)=>i[0]!=="F"&&i[0]!=="P"||n>t.length-120)),this.sendChunks(t,"*"),this.events=[]}for(let[t,i]of this.priv)i.length&&(this.sendChunks(i,t),this.priv.set(t,[]));this.link.setState(this.snapshot())}sendChunks(e,t){let i=this.link.kind==="room"?2200:6e4,n=[],s=0,a=()=>{if(n.length){let o=n.some(l=>l[0]!=="F"&&l[0]!=="P"&&l[0]!=="S"&&l[0]!=="W");this.link.send({k:"ev",e:n},t,o)}n=[],s=0};for(let o of e){let l=JSON.stringify(o).length;s+l>i&&a(),n.push(o),s+=l}a()}snapshot(){let e=this.g,t=e.agents.map(n=>{let s=(n.alive?1:0)|(n.crouch?2:0)|(n.sprinting?4:0)|(n.reloadT>0?8:0)|(n.carrying?16:0)|(n.human?32:0)|(n.pendingCharge?64:0),a=n.weapons[0],o=n.weapons[1];return[ke(n.x),ke(n.z),ke(n.yaw),ke(n.pitch),s,ke(n.leanT),n.wi,Math.round(n.hp),ke(n.reveal.atk),ke(n.reveal.def),ke(n.speedNow),ke(n.bleed),ke(n.stun),ke(n.blind),n.charges,n.gadgets,n.bandages,ke(n.injury.leg),ke(n.injury.arm),n.kills,n.deaths,n.hs||0,a.mag,a.reserve,o.mag,o.reserve,ke(n.suppress),ke(n.bandageT)]}),i=e.hostage;return{k:"s",n:++this.seq,ph:e.phase==="action"?1:0,t:ke(e.phaseT),sc:[e.score.atk,e.score.def],r:e.round,ro:e.roundOver?1:0,jam:ke(Math.max(0,(e.jammedUntil||0)-e.time)),a:t,h:[ke(i.x),ke(i.z),ke(i.yaw),Bd.indexOf(i.state),ke(i.walk),this.idx(i.follower)],g:e.grenades.map(n=>[n.id,kd.indexOf(n.type),ke(n.p.x),ke(n.p.y),ke(n.p.z)]),c:e.charges.map(n=>[n.id,ke(n.mesh.position.x),ke(n.mesh.position.y),ke(n.mesh.position.z),ke(n.mesh.rotation.y)]),tr:e.traps.map(n=>[n.id,ke(n.x),ke(n.z)]),cm:e.cameras.map(n=>[n.id,ke(n.x),ke(n.y),ke(n.z),ke(n.yaw)]),sm:e.smokes.map(n=>[ke(n.x),ke(n.z),ke(n.r),ke(n.t),ke(n.age)]),fi:e.fires.map(n=>[ke(n.x),ke(n.z),ke(n.r),ke(n.t)])}}agentOf(e){return this.g.agents.find(t=>t.remote===e)}updateRemote(e,t){let i=this.inputs.get(e.remote);if(!i){e.speedNow=0;return}let n=this.g,s=+i.x,a=+i.z;Number.isFinite(s)&&Number.isFinite(a)&&Math.hypot(s-e.x,a-e.z)<6&&!n.map.isBlockingAt(s,a)&&(e.x=s,e.z=a),Number.isFinite(+i.yaw)&&(e.yaw=+i.yaw),Number.isFinite(+i.pitch)&&(e.pitch=Math.max(-1.5,Math.min(1.5,+i.pitch))),e.crouch=!!i.c,e.sprinting=!!i.s,e.lean=Math.max(-1,Math.min(1,+i.l||0)),e.speedNow=Math.max(0,Math.min(7,+i.sp||0)),e.vx=e.vz=0;let o=i.wi===1?1:0;o!==e.wi&&!(e.carrying&&o===0)&&(e.wi=o,e.parts.setWeapon(e.weapon.key)),Array.isArray(i.am)&&e.weapons.forEach((l,c)=>{l.mag=Math.max(0,Math.min(l.w.mag,i.am[c*2]|0)),l.reserve=Math.max(0,Math.min(l.w.mag*l.w.mags,i.am[c*2+1]|0))}),e.reloadT=i.rl?.5:0}receive(e,t){if(!(!t||typeof t!="object")){if(this.role==="host"){let i=this.agentOf(e);if(t.k==="in"){this.inputs.set(e,t);return}t.k==="act"&&i&&jx.has(t.a)&&this.hostAct(i,e,t);return}if(e===this.link.hostId){if(t.k==="s")this.applySnapshot(t);else if(t.k==="ev"&&Array.isArray(t.e))for(let i of t.e)this.applyEvent(i)}}}hostAct(e,t,i){let n=this.g;if(i.a==="takeover"){if(e.alive)return;let s=n.agents.find(a=>a.alive&&a.team===e.team&&!a.human);if(!s)return;e.remote=null,s.remote=t,s.human=!0,s.pname=e.pname,s.order=null,s.target=null,s.path=null,this.inputs.delete(t),this.priv.has(t)||this.priv.set(t,[]),this.priv.get(t).push(["N",this.idx(s)]),n.updateTeamBar();return}if(!(!e.alive||n.roundOver&&i.a!=="order"))switch(i.a){case"fire":Array.isArray(i.o)&&Array.isArray(i.d)&&n.fireRemote(e,i.o,i.d);break;case"melee":n.meleeAttack(e);break;case"ability":n.useAbility(e);break;case"gadget":n.throwGadget(e);break;case"bandage":e.bandages>0&&e.bandageT<=0&&(e.bandages--,e.bandageT=3,n.sound.play("bandage",n.v3(e.x,1.2,e.z),!1,.6));break;case"pick":{let s=n.hostage;s.state==="kneel"&&e.team==="atk"&&n.phase==="action"&&Math.hypot(s.x-e.x,s.z-e.z)<2.3&&n.pickHostage(e);break}case"drop":n.hostage.follower===e&&n.dropHostage();break;case"order":{let s=n.agents[i.i|0];if(!s||!s.alive||s.team!==e.team||s.human||!i.o||typeof i.o!="object")return;let a={type:String(i.o.type),x:+i.o.x||0,z:+i.o.z||0};if(!["move","hold","follow","breach","throw","heal"].includes(a.type)||(i.o.face&&(a.face={x:+i.o.face.x||0,z:+i.o.face.z||0}),a.type==="breach"&&(a.cx=i.o.cx|0,a.cz=i.o.cz|0),a.type==="throw"&&(a.kind=i.o.kind==="gadget"?"gadget":"ability"),a.type==="heal"&&(a.target=n.agents[i.o.target|0],!a.target)))return;a.type==="follow"&&(a.leader=e),n.setOrder(s,a);break}}}applySnapshot(e){let t=this.g;if(!(!t.agents||e.n<=(this.lastN||0))){if(this.lastN=e.n,t.phase=e.ph?"action":"prep",Math.abs(t.phaseT-e.t)>.5&&(t.phaseT=e.t),t.score.atk=e.sc[0],t.score.def=e.sc[1],t.roundOver=!!e.ro,t.jammedUntil=t.time+(e.jam||0),(e.a||[]).forEach((i,n)=>{let s=t.agents[n];if(!s||!Array.isArray(i))return;let a=i[4];s===t.player||(s.net={x:i[0],z:i[1],yaw:i[2],pitch:i[3]},s.netFirst===void 0&&(s.x=i[0],s.z=i[1],s.yaw=i[2],s.netFirst=!1),s.crouch=!!(a&2),s.sprinting=!!(a&4),s.lean=i[5],s.speedNow=i[10],s.reloadT=a&8?.5:0,i[6]!==s.wi&&(s.wi=i[6],s.parts.setWeapon(s.weapon.key)),s.weapons[0].mag=i[22],s.weapons[0].reserve=i[23],s.weapons[1].mag=i[24],s.weapons[1].reserve=i[25],s.bandageT=i[27]),s.hp=i[7],s.reveal.atk=i[8],s.reveal.def=i[9],s.bleed=i[11],s.stun=i[12],s.blind=i[13],s.charges=i[14],s.gadgets=i[15],s.bandages=i[16],s.injury.leg=i[17],s.injury.arm=i[18],s.kills=i[19],s.deaths=i[20],s.hs=i[21],s.suppress=Math.max(s.suppress,i[26]),s.carrying=a&16?t.hostage:null,s.human=!!(a&32)||s===t.player,s.pendingCharge=a&64?{}:null;let l=!!(a&1);!l&&s.alive?(s.fallDir=1,s.deathT=0,t.killVisual(s,null,!1)):l&&!s.alive&&(s.alive=!0,s.parts.root.rotation.set(0,s.yaw,0),s.parts.root.position.y=0,s.parts.root.visible=s!==t.player)}),e.h){let i=t.hostage;i.net={x:e.h[0],z:e.h[1],yaw:e.h[2]},i.state=Bd[e.h[3]]||"kneel",i.walk=e.h[4],i.follower=e.h[5]>=0?t.agents[e.h[5]]:null}this.syncGadgets(e),t.smokes=(e.sm||[]).map((i,n)=>{let s=t.smokes[n];return{x:i[0],z:i[1],r:i[2],t:i[3],age:s&&Math.abs(s.x-i[0])<.01?s.age:i[4]}}),t.fires=(e.fi||[]).map(i=>({x:i[0],z:i[1],r:i[2],t:i[3]})),this.started||(this.started=!0)}}syncGadgets(e){let t=this.g,i=(n,s,a,o)=>{let l=this.gmesh[n],c=new Set;for(let h of s||[]){c.add(h[0]);let u=l.get(h[0]);u?o(u,h,!1):(u=a(h),t.dyn.add(u),l.set(h[0],u),o(u,h,!0))}for(let[h,u]of l)c.has(h)||(t.dyn.remove(u),l.delete(h))};i("g",e.g,n=>t.meshGrenade(kd[n[1]]),(n,s,a)=>{n.userData.target=new N(s[2],s[3],s[4]),a&&n.position.copy(n.userData.target)}),i("c",e.c,()=>t.meshCharge(),(n,s)=>{n.position.set(s[1],s[2],s[3]),n.rotation.y=s[4]}),i("tr",e.tr,()=>t.meshTrap(),(n,s)=>n.position.set(s[1],0,s[2])),i("cm",e.cm,()=>t.meshCamera(),(n,s)=>{n.position.set(s[1],s[2],s[3]),n.rotation.y=s[4]}),t.cameras=(e.cm||[]).map(n=>({id:n[0],x:n[1],y:n[2],z:n[3],yaw:n[4]})),t.traps=(e.tr||[]).map(n=>({id:n[0],x:n[1],z:n[2]}))}clearGadgets(){for(let e of Object.values(this.gmesh)){for(let t of e.values())this.g.dyn.remove(t);e.clear()}}applyEvent(e){let t=this.g;if(!Array.isArray(e))return;let i=t.player?this.idx(t.player):-1,n=t.camera.position,s=a=>!t.map.los(n.x,n.y,n.z,a.x,a.y+.1,a.z);try{switch(e[0]){case"F":{let a=e[1],o=Od[a];if(!o||!Array.isArray(e[2])||e[3]===i&&(a==="muzzle"||a==="shell"))return;let l=e[2].map((c,h)=>o.includes(h)?Il(c):typeof c=="string"&&c.startsWith("m:")?this.mats.get(c.slice(2))||t.wmats.concrete:c);if(a==="explosion"){let c=l[0],h=n.distanceTo(c);t.camShake=Math.max(t.camShake,Math.max(0,Math.min(1.4,1.6-h/12))),h<8&&t.sound.deafen(1-h/8,2.5)}t.fx[a](...l);break}case"S":{if(e[3]===i)return;let a=Il(e[2]);if(a){t.sound.shot(String(e[1]),a,s(a),!1);let o=t.agents[e[3]];o&&o.team!==t.player.team&&t.soundCue(a.x,a.z,"shot",s(a))}break}case"P":{if(!Fd.has(e[1])||e[4]===i&&Jx.has(e[1]))return;let a=Il(e[2]);if(t.sound.play(e[1],a,a?s(a):!1,+e[3]||1),a&&(e[1]==="step"||e[1]==="stepWet")){let o=t.agents[e[4]];o&&o.team!==t.player.team&&t.player.alive&&t.soundCue(a.x,a.z,"step",s(a))}break}case"W":{if(e[6]===i)return;let a=Il(e[1]);a&&t.world.flash(a,e[2],e[3],e[4],e[5]);break}case"C":{if(!["breakCell","destroyWall","reinforceCell"].includes(e[1]))return;this.mute++;try{t[e[1]](e[2]|0,e[3]|0)}finally{this.mute--}break}case"K":{let a=t.agents[e[1]],o=t.agents[e[2]]||null;a&&a.alive&&(a.fallDir=Math.random()<.5?1:-1,a.deathT=0,t.killVisual(a,o,!!e[3]));break}case"R":this.clientRound(e[1]|0,e[2]);break;case"E":t.roundOver=!0,t.toggleCommand(!1),t.lastRoundEnd={winner:e[1],reason:e[2]},t.countRescue(e[1],String(e[2])),t.updateTeamBar();break;case"M":t.score.atk=e[1],t.score.def=e[2],t.running=!1,t.onMatchEnd&&t.onMatchEnd(t.score[t.player.team]>=3);break;case"N":this.takeControl(e[1]|0);break;case"U":{if(!zd.has(e[1])||!Array.isArray(e[2]))return;let a=e[1]==="radio"?[t.agents[e[2][0]]||null,String(e[2][1])]:e[2];t[e[1]](...a);break}}}catch(a){this.warned||(this.warned=!0,console.warn("evento de rede ignorado",e[0],a))}}takeControl(e){let t=this.g,i=t.agents[e];!i||!i.alive||(i.x=i.net?i.net.x:i.x,i.z=i.net?i.net.z:i.z,t.becomePlayer(i))}clientRound(e,t){let i=this.g;this.clearGadgets(),i.round=e-1,i.startRound(),Array.isArray(t)&&t.forEach((n,s)=>{let a=i.agents[s];a&&Array.isArray(n)&&(a.x=n[0],a.z=n[1],a.yaw=n[2],a.net=null,a.netFirst=void 0)}),i.cmd.pan.set(i.player.x,0,i.player.z)}clientUpdate(e){let t=this.g,i=Math.min(.05,e);t.time+=i,t.timeScale=1,t.cmd.on&&t.phase==="action"?(t.cmd.energy-=e/9,t.cmd.energy<=0&&(t.cmd.energy=0,t.toggleCommand(!1))):t.cmd.on||(t.cmd.energy=Math.min(1,t.cmd.energy+e/25)),t.cmd.t+=((t.cmd.on?1:0)-t.cmd.t)*Math.min(1,e*6),t.roundOver||(t.phaseT=Math.max(0,t.phaseT-i));let n=t.player;n.alive&&(t.updatePlayer(n,i),this.ownStatus(n,i));let s=Math.min(1,i*14);for(let l of t.agents){if(l!==n&&l.net&&l.alive){Math.hypot(l.net.x-l.x,l.net.z-l.z)>4&&(l.x=l.net.x,l.z=l.net.z),l.x+=(l.net.x-l.x)*s,l.z+=(l.net.z-l.z)*s;let c=(l.net.yaw-l.yaw)%(Math.PI*2);c>Math.PI&&(c-=Math.PI*2),c<-Math.PI&&(c+=Math.PI*2),l.yaw+=c*s,l.pitch+=(l.net.pitch-l.pitch)*s}if(!l.alive){t.updateCorpse(l,i);continue}l.crouchT+=((l.crouch?1:0)-l.crouchT)*Math.min(1,i*10),l.leanT+=(l.lean-l.leanT)*Math.min(1,i*10),l.reveal.atk=Math.max(0,l.reveal.atk-i),l.reveal.def=Math.max(0,l.reveal.def-i),l.suppress=Math.max(0,l.suppress-i*.8),t.updateModel(l,i)}let a=t.hostage;a.net&&(a.x+=(a.net.x-a.x)*s,a.z+=(a.net.z-a.z)*s,a.yaw=a.net.yaw,Math.hypot(a.net.x-a.x,a.net.z-a.z)>4&&(a.x=a.net.x,a.z=a.net.z)),t.hostageVisual();for(let l of this.gmesh.g.values())l.userData.target&&l.position.lerp(l.userData.target,s),l.rotation.x+=i*8,l.rotation.z+=i*5;for(let l of this.gmesh.c.values())l.userData.led&&(l.userData.led.visible=Math.sin(t.time*12)>0);for(let l of this.gmesh.tr.values())l.userData.led&&(l.userData.led.visible=Math.sin(t.time*4)>.6);for(let l of t.smokes)l.age+=i,l.t>2&&Math.random()<i*30&&t.fx.smokeCloud(l);let o=0;for(let l of t.fires)t.fx.fireArea(l,l.r),o=1,t.world.fireLight.position.set(l.x,.8,l.z),n.alive&&Math.hypot(n.x-l.x,n.z-l.z)<l.r&&(t.damageT=Math.min(1,t.damageT+i*2));t.world.fireLight.intensity=o?25+Math.random()*15:0,t.updateIntel(i),t.updateCamera(e,i),t.fx.update(i,t.camera),t.world.update(i,t.time,t.camera.position),t.updateHUD(e),this.inT-=e,this.inT<=0&&this.started&&(this.inT=1/(this.link.kind==="room"?15:20),this.link.setState({k:"in",x:ke(n.x),z:ke(n.z),yaw:$n(n.yaw),pitch:$n(n.pitch),c:n.crouch?1:0,s:n.sprinting?1:0,l:ke(n.lean),sp:ke(n.speedNow),wi:n.wi,rl:n.reloadT>0?1:0,am:[n.weapons[0].mag,n.weapons[0].reserve,n.weapons[1].mag,n.weapons[1].reserve]}))}ownStatus(e,t){let i=this.g;if(e.fireCD-=t,e.melee-=t,e.crouchT+=((e.crouch?1:0)-e.crouchT)*Math.min(1,t*10),e.leanT+=(e.lean-e.leanT)*Math.min(1,t*10),e.switchT>0&&(e.switchT-=t),e.reloadT>0){e.reloadT-=t;let n=e.weapon;if(n.w.perShell)e.reloadT<=0&&n.mag<n.w.mag&&n.reserve>0&&(n.mag++,n.reserve--,i.sound.play("reload",null,!1,.35),n.mag<n.w.mag&&n.reserve>0&&!i.mouse.left&&(e.reloadT=n.w.reload));else if(e.reloadT<=0){let s=Math.min(n.w.mag-n.mag,n.reserve);n.mag+=s,n.reserve-=s}}if(e.bandageT>0&&(e.bandageT-=t),e.speedNow>1.8&&!e.crouch){let n=Math.floor(e.walkPhase/Math.PI);n!==e.lastStep&&(e.lastStep=n,i.sound.play(i.map.roof[Math.floor(e.z)*46+Math.floor(e.x)]?"step":"stepWet",null,!1,.18))}}};function Hd(r,e,t,i){for(let n of r.agents){let s=e.find(a=>a.op===n.op.id);n.homeRemote=i==="host"&&s&&s.id!==t?s.id:null,n.homeHuman=!!s,n.pname=s?s.name:null}}var Pe=r=>document.getElementById(r),Gd=r=>"#"+r.toString(16).padStart(6,"0"),Vd=r=>(Ld.find(e=>e.id===r)||{name:r||"\u2014"}).name,kt=(r,e,t)=>{let i=document.createElement(r);return e&&(i.className=e),t!==void 0&&(i.textContent=t),i};function Wd(r){let{game:e,sound:t,show:i}=r,n=new Tl,s={acc:n,net:null,link:null},a="login",o=(I,U,k="")=>{let Q=Pe(I);Q.textContent=U,Q.className="msg "+k},l=()=>{let I=n.profile,U=Cl(I.stats.xp||0);Pe("chip-name").textContent=n.loggedIn?I.username:`${n.name} (convidado)`,Pe("chip-lvl").textContent=`NV ${U.level}`,Pe("chip-dot").className="dot "+(n.loggedIn?"on":"")},c=()=>{l();let I=n.server;Pe("srv-dot").className="dot "+(I||n.caps?"on":"off"),Pe("srv-status").textContent=I?`Servidor online: ${I}`:n.caps?"P\xE1gina do Claude: perfil salvo na sua conta Claude":"Servidor offline \u2014 jogando como convidado (dados salvos s\xF3 neste aparelho)",document.activeElement!==Pe("srv-url")&&(Pe("srv-url").value=Rl.get("server",""));let U=!I&&(n.caps||n.mode==="claude");Pe("acc-tabs").style.display=U?"none":"",Pe("acc-pass-f").style.display=U?"none":"",Pe("acc-pass2-f").style.display=!U&&a==="register"?"":"none",Pe("acc-user-l").textContent=U?"CODINOME":"USU\xC1RIO",Pe("acc-submit").textContent=U?"CRIAR PERFIL":a==="login"?"ENTRAR":"CRIAR CONTA",Pe("acc-pass").autocomplete=a==="login"?"current-password":"new-password",Pe("acc-hint").textContent=U?"Sua identidade vem da sua conta Claude: escolha um codinome e suas estat\xEDsticas ficam salvas.":I?a==="login"?"Entre para salvar abates, vit\xF3rias e XP no banco de dados do servidor.":"Usu\xE1rio de 3 a 20 caracteres; senha com pelo menos 6. A senha \xE9 guardada com hash (scrypt) \u2014 nunca em texto puro.":"Para criar conta e jogar pela Internet, rode o servidor (npm start) e informe o endere\xE7o acima. Sem servidor, seu progresso fica salvo localmente.",document.querySelectorAll("#acc-tabs button").forEach(Se=>Se.classList.toggle("on",Se.dataset.tab===a));let k=n.loggedIn;Pe("acc-forms").style.display=k?"none":"",Pe("acc-profile").style.display="flex";let Q=n.profile,re=Q.stats,W=Cl(re.xp||0);Pe("pf-name").textContent=Q.username,Pe("pf-rank").textContent=`${W.name.toUpperCase()} \xB7 N\xCDVEL ${W.level}`+(k?"":" \xB7 CONVIDADO"),Pe("pf-xp").style.width=Math.min(100,(re.xp-W.cur)/Math.max(1,W.next-W.cur)*100)+"%",Pe("pf-xpt").textContent=`${re.xp} XP \xB7 pr\xF3ximo n\xEDvel em ${W.next-re.xp} XP`,Pe("acc-logout").style.display=k&&n.mode==="server"?"":"none";let ae=re.deaths?(re.kills/re.deaths).toFixed(2):re.kills.toFixed(2),me=re.matches?Math.round(re.wins/re.matches*100)+"%":"\u2014",Ce=[[re.matches,"Partidas"],[re.wins,"Vit\xF3rias"],[me,"Taxa de vit\xF3ria"],[ae,"K/D"],[re.kills,"Abates"],[re.deaths,"Mortes"],[re.headshots,"Tiros na cabe\xE7a"],[re.rescues,"Resgates"],[Vd(re.favorite),"Operador favorito"]];Pe("pf-stats").replaceChildren(...Ce.map(([Se,et])=>{let Ne=kt("div");return Ne.append(kt("b","",String(Se)),kt("span","",et)),Ne}));let ce=Q.recent||[];Pe("pf-recent").replaceChildren(...ce.length?ce.map(Se=>{let et=kt("div","li "+(Se.won?"win":"loss"));return et.append(kt("b","",Se.won?"VIT\xD3RIA":"DERROTA"),kt("span","",`${Vd(Se.operator)} \xB7 ${Se.side==="atk"?"Ataque":"Defesa"} \xB7 ${Se.score} \xB7 ${Se.kills}/${Se.deaths}`),kt("small","",`${Se.mode==="online"?"online":"bots"} \xB7 ${new Date(Se.played_at).toLocaleDateString()}`)),et}):[kt("div","note","Nenhuma partida registrada ainda.")])},h=async()=>{try{let I=await n.leaderboard();Pe("leaderboard").replaceChildren(...I.length?I.map((U,k)=>{let Q=kt("div","li");return Q.append(kt("b","",`${k+1}. ${U.username}`),kt("span","note",`NV ${Cl(U.xp).level} \xB7 ${U.wins}V \xB7 ${U.kills} abates`),kt("small","",`${U.xp} XP`)),Q}):[kt("div","note","Ranking vazio \u2014 jogue uma partida logado para aparecer aqui.")])}catch{Pe("leaderboard").replaceChildren(kt("div","note",n.server||n.caps?"N\xE3o foi poss\xEDvel carregar o ranking.":"O ranking global precisa do servidor online."))}};n.on(c);let u=n.init().then(c).catch(()=>{});l();let d=()=>{t.init(),t.play("ui"),i("account"),r.setMode("account"),c(),h()};Pe("btn-account").onclick=d,Pe("acct-chip").onclick=d,Pe("acc-close").onclick=()=>{t.play("ui"),r.toMenu()},document.querySelectorAll("#acc-tabs button").forEach(I=>I.onclick=()=>{a=I.dataset.tab,o("acc-msg",""),c()}),Pe("srv-connect").onclick=async()=>{Pe("srv-status").textContent="Conectando\u2026";let I=await n.setServer(Pe("srv-url").value);c(),h(),o("acc-msg",I?"Servidor conectado.":"N\xE3o foi poss\xEDvel alcan\xE7ar o servidor nesse endere\xE7o.",I?"ok":"err")},Pe("acc-form").onsubmit=async I=>{I.preventDefault();let U=Pe("acc-user").value.trim(),k=Pe("acc-pass").value,Q=Pe("acc-pass2").value,re=!n.server&&n.caps;if(!re&&a==="register"&&k!==Q){o("acc-msg","As senhas n\xE3o conferem","err");return}Pe("acc-submit").disabled=!0,o("acc-msg","Aguarde\u2026");try{re||a==="register"?await n.register(U,k):await n.login(U,k),Pe("acc-pass").value=Pe("acc-pass2").value="",o("acc-msg","Bem-vindo, "+n.name+"!","ok"),t.play("uiBig"),h()}catch(W){o("acc-msg",W.message||"Falha","err")}Pe("acc-submit").disabled=!1},Pe("acc-logout").onclick=async()=>{await n.logout(),o("acc-msg","Voc\xEA saiu da conta."),c()},s.report=async I=>{let U=await n.report(I);Pe("end-xp").textContent=`+${U} XP`+(n.loggedIn?` \xB7 salvo em ${n.mode==="server"?"sua conta":"seu perfil"}`:" \xB7 progresso de convidado (entre numa conta para salvar online)")};let p=null,f=null,g={team:"atk",op:null},m=Rl.get("difficulty","veterano"),x=(I,U="")=>o("mp-msg",I,U),v=(I,U)=>{Pe("mp-dot").className="dot "+(I?"on":"off"),Pe("mp-status").textContent=U},E=()=>p&&p.isHost,_=async()=>{if(p)return p;v(!1,"Conectando\u2026"),await u,n.server||await n.detectServer();try{return p=await Ud(n),s.link=p,v(!0,p.kind==="ws"?`Conectado ao servidor ${n.server}`:"Conectado \xE0s salas desta p\xE1gina (quem abrir o mesmo link pode entrar)"),p.on("rooms",w),p.on("joined",P),p.on("error",I=>{x(I,"err"),o("lb-msg",I,"err")}),p.on("closed",I=>T(I)),p.on("disconnect",()=>{v(!1,"Desconectado"),p=null,s.link=null}),p.on("peerJoin",()=>{}),p.on("peerLeft",I=>L(I)),p.on("msg",(I,U)=>D(I,U)),p.list(),p}catch(I){return p=null,v(!1,"Sem servidor multiplayer"),x(n.server?I.message:"Para jogar online, rode o servidor do jogo (npm start) e informe o endere\xE7o em CONTA, ou abra a vers\xE3o publicada no Claude.","err"),null}},w=I=>{Pe("mp-rooms").replaceChildren(...I&&I.length?I.map(k=>{let Q=kt("button","li");return Q.append(kt("b","",k.name),kt("span","note",`${k.hostName?"por "+k.hostName+" \xB7 ":""}${k.code}`),kt("small","",k.started?"EM JOGO":`${k.players}/${k.max}`)),Q.disabled=k.started,Q.onclick=async()=>{let re=await _();re&&(x("Entrando\u2026"),re.join(k.code))},Q}):[kt("div","note",p?"Nenhuma sala aberta. Crie uma!":"Conecte-se para ver as salas.")])};Pe("btn-mp").onclick=async()=>{t.init(),t.play("uiBig"),i("mp"),r.setMode("mp"),Pe("mp-name").value=n.name,Pe("mp-name").disabled=n.loggedIn,Pe("mp-room").value=`Sala de ${n.name}`,Pe("mp-help").textContent="Partidas 5\xD75: cada pessoa escolhe um operador; as vagas restantes viram bots. O criador da sala hospeda a simula\xE7\xE3o \u2014 quanto melhor a conex\xE3o dele, melhor para todos.",A();let I=await _();I&&I.list()},Pe("mp-close").onclick=()=>{t.play("ui"),f&&G(),r.toMenu()},Pe("mp-refresh").onclick=async()=>{let I=await _();I&&I.list()},Pe("mp-name").onchange=()=>{n.loggedIn||n.setGuestName(Pe("mp-name").value.trim())},Pe("mp-create").onclick=async()=>{n.loggedIn||n.setGuestName(Pe("mp-name").value.trim());let I=await _();I&&(I.rename?I.rename(n.name,n.token||null):I.name=n.name,x("Criando sala\u2026"),I.create(Pe("mp-room").value.trim()||`Sala de ${n.name}`))},Pe("mp-join").onclick=async()=>{n.loggedIn||n.setGuestName(Pe("mp-name").value.trim());let I=Pe("mp-code").value.trim().toUpperCase();if(!I){x("Digite o c\xF3digo da sala","err");return}let U=await _();U&&(U.rename?U.rename(n.name,n.token||null):U.name=n.name,x("Entrando\u2026"),U.join(I))};let A=()=>{let I=!!f;Pe("mp-lobby").style.display=I?"flex":"none",Pe("mp-browse").style.display=I?"none":"flex",Pe("mp-rooms-card").style.display=I?"none":"flex"},y=(I,U,k)=>{let Q=I==="atk"?bi:Pi,re=new Set(U.filter(ae=>ae.id!==k).map(ae=>ae.op)),W=Q.find(ae=>!re.has(ae.id));return W?W.id:null},M=()=>{E()&&(p.send({k:"lobby",players:f.players,diff:m,name:f.name,code:f.code}),p.info({players:f.players.length,started:!!f.started}),H())},P=I=>{x(""),f={code:I.code,name:I.name,host:I.host,players:[],started:!1},p.isHost?(g={team:"atk",op:"vulto"},f.players.push({id:p.id,name:n.name,team:"atk",op:"vulto",host:!0}),M()):(p.send({k:"hi",name:n.name}),o("lb-msg","Aguardando o anfitri\xE3o\u2026")),A(),H(),t.play("radio")},T=I=>{let U=s.net;se(),f=null,A(),x(I||"A sala foi fechada","err"),U&&r.getMode()!=="mp"&&(r.abortMatch(I||"A sala foi fechada"),i("mp"),r.setMode("mp")),p&&p.list()},L=I=>{if(!(!E()||!f)){if(f.players=f.players.filter(U=>U.id!==I),s.net){let U=e.agents&&e.agents.find(k=>k.remote===I||k.homeRemote===I);for(let k of e.agents||[])(k.remote===I||k.homeRemote===I)&&(k.remote=null,k.homeRemote=null,k.homeHuman=!1,k.human=!1,k.pname=null);U&&e.radio(null,`${U.pname||"Um jogador"} saiu \u2014 um bot assumiu ${U.op.name}`),s.net.inputs.delete(I)}M()}},D=(I,U)=>{if(!(!U||typeof U!="object"||!f)){if(E()){if(U.k==="hi"){if(f.started){p.send({k:"busy"},I);return}if(f.players.length>=10){p.send({k:"full"},I);return}if(f.players.some(W=>W.id===I))return;let k=f.players.filter(W=>W.team==="atk").length,Q=k<=f.players.length-k?"atk":"def",re=y(Q,f.players)||y(Q==="atk"?"def":"atk",f.players);f.players.push({id:I,name:String(U.name||"Convidado").slice(0,20),team:bi.some(W=>W.id===re)?"atk":"def",op:re}),M(),e.toast&&t.play("radio")}else if(U.k==="pick"){let k=f.players.find(Q=>Q.id===I);if(!k||f.started)return;F(k,U.team,U.op),M()}return}if(I===p.hostId)if(U.k==="lobby"&&Array.isArray(U.players)){f.players=U.players.filter(Q=>Q&&typeof Q.id=="string").slice(0,10).map(Q=>({id:Q.id,name:String(Q.name||"?").slice(0,20),team:Q.team==="def"?"def":"atk",op:String(Q.op||""),host:!!Q.host})),f.name=String(U.name||f.name).slice(0,32),f.code=String(U.code||f.code).slice(0,8),m=["recruta","veterano","elite"].includes(U.diff)?U.diff:"veterano";let k=f.players.find(Q=>Q.id===p.id);k&&(g={team:k.team,op:k.op}),o("lb-msg",""),H()}else U.k==="busy"||U.k==="full"?(T(U.k==="busy"?"Partida j\xE1 em andamento nessa sala":"Sala cheia"),p&&p.leave()):U.k==="start"&&Array.isArray(U.roster)&&V(U.roster,U.diff,!1)}},F=(I,U,k)=>{U=U==="def"?"def":"atk",(U==="atk"?bi:Pi).some(re=>re.id===k)||(k=y(U,f.players,I.id)),!(!k||f.players.some(re=>re.id!==I.id&&re.op===k))&&(f.players.filter(re=>re.id!==I.id&&re.team===U).length>=5||(I.team=U,I.op=k))},C=(I,U)=>{if(f)if(t.play("ui"),E()){let k=f.players.find(Q=>Q.id===p.id);F(k,I,U),g={team:k.team,op:k.op},M()}else g={team:I,op:U},p.send({k:"pick",team:I,op:U}),H()},H=()=>{if(!f)return;Pe("lb-name").textContent=(f.name||"SALA").toUpperCase()+(E()?" \xB7 VOC\xCA \xC9 O ANFITRI\xC3O":""),Pe("lb-code").textContent=f.code;for(let U of["atk","def"]){let k=U==="atk"?bi:Pi;Pe("lb-"+U).replaceChildren(...k.map(Q=>{let re=f.players.find(ae=>ae.op===Q.id),W=kt("div","pslot"+(re?"":" bot")+(re&&p&&re.id===p.id?" me":""));return W.style.setProperty("--c",Gd(Q.color)),W.append(kt("b","",Q.name),kt("span","",re?re.name+(re.host?" \u2605":""):"BOT")),W}))}document.querySelectorAll("#lb-side button").forEach(U=>{U.classList.toggle("on",U.dataset.side===g.team),U.onclick=()=>C(U.dataset.side,y(U.dataset.side,f.players,p.id))}),document.querySelectorAll("#lb-diff button").forEach(U=>{U.classList.toggle("on",U.dataset.diff===m),U.disabled=!E(),U.onclick=()=>{m=U.dataset.diff,Rl.set("difficulty",m),M()}});let I=g.team==="atk"?bi:Pi;Pe("lb-ops").replaceChildren(...I.map(U=>{let k=kt("button",U.id===g.op?"on":"",U.name);k.style.setProperty("--c",Gd(U.color));let Q=f.players.find(re=>re.op===U.id);return k.disabled=!!Q&&Q.id!==p.id,k.title=U.role,k.onclick=()=>C(g.team,U.id),k})),Pe("lb-start").style.display=E()?"":"none",Pe("lb-start").disabled=!E()||f.started,E()||o("lb-msg",f.started?"Partida em andamento\u2026":"Aguardando o anfitri\xE3o iniciar a partida\u2026")};Pe("lb-leave").onclick=()=>G();let G=()=>{se(),p&&p.leave(),f=null,A(),p&&p.list()};Pe("lb-start").onclick=()=>{if(!E()||!f)return;let I=f.players.filter(U=>U.op).map(U=>({id:U.id,name:U.name,op:U.op}));f.started=!0,p.send({k:"start",roster:I,diff:m}),M(),V(I,m,!0)};let V=(I,U,k)=>{let Q=I.find(W=>W.id===p.id);if(!Q){o("lb-msg","Voc\xEA n\xE3o est\xE1 no elenco desta partida","err");return}se(),f.started=!0;let re=bi.some(W=>W.id===Q.op)?"atk":"def";s.net=new Dl(e,{role:k?"host":"client",link:p,roster:I,me:p.id}),e.newMatch(re,Q.op,["recruta","veterano","elite"].includes(U)?U:"veterano",W=>Hd(W,I,p.id,k?"host":"client")),r.enterPlay("online")},se=()=>{s.net&&(s.net.dispose(),s.net=null)};return s.backToLobby=()=>{se(),f&&(f.started=!1,E()&&M()),i("mp"),r.setMode("mp"),A(),H()},s.leaveMatch=()=>{E(),G()},s.inRoom=()=>!!f,s}var xh=r=>document.getElementById(r),nr=typeof matchMedia<"u"&&(matchMedia("(pointer: coarse)").matches||"ontouchstart"in window)&&!matchMedia("(pointer: fine)").matches,Xd=[["t-fire","FOGO","fire","fire"],["t-fire2","FOGO","fire2","fire"],["t-ads","MIRA","ads","ads"],["t-reload","R","reload","KeyR"],["t-crouch","AGACH.","crouch","toggle:KeyC"],["t-jump","CORRER","sprint","toggle:ShiftLeft"],["t-ability","HAB.","ability","KeyF"],["t-gadget","GRAN.","gadget","KeyG"],["t-swap","\u21C4","swap","swap"],["t-melee","FACA","melee","KeyV"],["t-interact","REF\xC9M","interact","hold:KeyX"],["t-bandage","\u271A","bandage","KeyH"],["t-leanl","\u25C0","leanl","hold:KeyQ"],["t-leanr","\u25B6","leanr","hold:KeyE"],["t-cmd","COMANDO","cmd","KeyT"],["t-light","\u2600","light","KeyL"],["t-score","PLACAR","score","score"],["t-pause","II","pause","pause"],["t-takeover","ASSUMIR OPERADOR","takeover","Space"]];function qd({game:r,canvas:e,sound:t,getMode:i,pause:n}){if(!nr)return;document.body.classList.add("touch");let s=document.createElement("div");s.id="touch",s.innerHTML='<div id="t-stick"><i></i></div>';for(let[y,M,P]of Xd){let T=document.createElement("button");T.id=y,T.className="tb "+P,T.textContent=M,T.type="button",T.setAttribute("aria-label",M),s.append(T)}document.body.append(s);let a=y=>{try{navigator.vibrate&&navigator.vibrate(y)}catch{}},o=xh("t-stick"),l=o.querySelector("i"),c=null,h=0,u=0,d=60,p=(y,M)=>{let P=Math.hypot(y,M),T=P>d?d/P:1;y*=T,M*=T,l.style.transform=`translate(${y}px, ${M}px)`;let L=y/d,D=M/d;r.keys.KeyW=D<-.3,r.keys.KeyS=D>.3,r.keys.KeyA=L<-.3,r.keys.KeyD=L>.3,g||(r.keys.ShiftLeft=D<-.92&&P>=d),r.touchMove={x:L,y:D}},f=new Map,g=!1,m=()=>2.2*(r.settings.touchSens||1),x=y=>{if(i()!=="play")return;let M=y.target;M.closest&&M.closest(".tb")||r.cmd.on||(y.clientX<innerWidth*.4&&c===null?(c=y.pointerId,h=y.clientX,u=y.clientY,o.style.left=h-70+"px",o.style.top=u-70+"px",o.classList.add("on"),p(0,0)):f.set(y.pointerId,{x:y.clientX,y:y.clientY}),y.preventDefault())},v=y=>{if(y.pointerId===c){p(y.clientX-h,y.clientY-u),y.preventDefault();return}let M=f.get(y.pointerId);M&&(r.mouse.dx+=(y.clientX-M.x)*m(),r.mouse.dy+=(y.clientY-M.y)*m(),M.x=y.clientX,M.y=y.clientY,y.preventDefault())},E=y=>{y.pointerId===c&&(c=null,p(0,0),o.classList.remove("on"),r.touchMove=null),f.delete(y.pointerId)};e.addEventListener("pointerdown",x,{passive:!1}),addEventListener("pointermove",v,{passive:!1}),addEventListener("pointerup",E),addEventListener("pointercancel",E);let _=new Set;for(let[y,,,M]of Xd){let P=xh(y),T=null,L=0,D=0;P.addEventListener("pointerdown",C=>{if(C.preventDefault(),C.stopPropagation(),i()==="play")if(t.init(),P.classList.add("down"),P.setPointerCapture&&P.setPointerCapture(C.pointerId),M==="fire")r.mouse.left=!0,r.mouse.pressed=!0,T=C.pointerId,L=C.clientX,D=C.clientY,a(8);else if(M==="ads")r.mouse.right=!r.mouse.right,P.classList.toggle("on",r.mouse.right);else if(M==="swap")r.onWheel(30);else if(M==="score")document.getElementById("scoreboard").classList.toggle("show");else if(M==="pause")n();else if(M.startsWith("toggle:")){let H=M.slice(7),G=!_.has(H);G?_.add(H):_.delete(H),r.keys[H]=G,P.classList.toggle("on",G),H==="ShiftLeft"&&(g=G)}else M.startsWith("hold:")?r.keys[M.slice(5)]=!0:(r.keys[M]=!0,r.onKey(M),setTimeout(()=>{r.keys[M]=!1},80),a(12))}),P.addEventListener("pointermove",C=>{T===C.pointerId&&(r.mouse.dx+=(C.clientX-L)*m(),r.mouse.dy+=(C.clientY-D)*m(),L=C.clientX,D=C.clientY)});let F=C=>{P.classList.remove("down"),M==="fire"?(r.mouse.left=!1,T=null):M.startsWith("hold:")&&(r.keys[M.slice(5)]=!1)};P.addEventListener("pointerup",F),P.addEventListener("pointercancel",F)}let w=null;e.addEventListener("pointerdown",y=>{i()==="play"&&r.cmd.on&&(w={x:y.clientX,y:y.clientY,moved:0,id:y.pointerId})}),addEventListener("pointermove",y=>{if(!w||w.id!==y.pointerId||!r.cmd.on)return;let M=y.clientX-w.x,P=y.clientY-w.y;w.moved+=Math.abs(M)+Math.abs(P),r.cmd.pan.x-=M*r.cmd.zoom/innerHeight*1.2,r.cmd.pan.z-=P*r.cmd.zoom/innerHeight*1.2,w.x=y.clientX,w.y=y.clientY}),addEventListener("pointerup",y=>{!w||w.id!==y.pointerId||(w.moved<12&&r.cmd.on&&r.commandClick(y.clientX/innerWidth*2-1,-(y.clientY/innerHeight)*2+1,!1),w=null)}),setInterval(()=>{let y=r.player;if(!y||i()!=="play")return;document.body.classList.toggle("t-dead",!y.alive),document.body.classList.toggle("t-near",!!r.canInteract),document.body.classList.toggle("t-hurt",y.alive&&(y.bleed>0||y.hp<60)&&y.bandages>0);let M=xh("t-ability");M.textContent=y.pendingCharge?"DETONAR":y.op.ability.name.split(" ")[0].toUpperCase().slice(0,9)},250);let A=()=>{let y=document.documentElement;!document.fullscreenElement&&y.requestFullscreen&&y.requestFullscreen({navigationUI:"hide"}).then(()=>{try{screen.orientation.lock("landscape").catch(()=>{})}catch{}}).catch(()=>{})};document.addEventListener("pointerdown",y=>{y.target.closest&&y.target.closest("#btn-play,#btn-deploy,#lb-start,#btn-mp")&&A()},!0),r.settings.touch=!0}var Ke=r=>document.getElementById(r),un={get(r,e){try{let t=localStorage.getItem("lv_"+r);return t===null?e:JSON.parse(t)}catch{return e}},set(r,e){try{localStorage.setItem("lv_"+r,JSON.stringify(e))}catch{}}};async function Qx(){let r=(ee,he)=>{Ke("load-text").textContent=ee,Ke("load-bar").style.width=he+"%"},e=()=>new Promise(ee=>requestAnimationFrame(()=>setTimeout(ee,0)));r("Gerando materiais procedurais\u2026",10),await e();let t=new cl({antialias:!1,powerPreference:"high-performance"});t.setSize(innerWidth,innerHeight),t.toneMapping=fs,t.toneMappingExposure=1.05,t.outputColorSpace=Ut,t.shadowMap.enabled=!0,t.shadowMap.type=vo,Ke("game").appendChild(t.domElement);let i=Ed();r("Erguendo o armaz\xE9m\u2026",35),await e();let n=new rs;n.fog=new Mr(1053724,.022);let s=new ni(78,innerWidth/innerHeight,.03,400);s.rotation.order="YXZ";let a=new rs,o=new ni(62,innerWidth/innerHeight,.01,10),l=new rs,c=new le(new pt(50,32,16),new mt({side:qt,vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 vP; void main(){ float y = vP.y; vec3 c = mix(vec3(0.05,0.045,0.04), vec3(0.03,0.04,0.07), smoothstep(-0.2,0.6,y)); c += vec3(0.25,0.14,0.06)*pow(1.-abs(y),8.); gl_FragColor = vec4(c,1.); }"}));l.add(c);let h=(ee,he,Oe,He,Xe,Ot)=>{let St=new le(new At(Xe,Ot),new at({color:ee,side:Gt}));St.position.set(he,Oe,He),St.lookAt(0,0,0),l.add(St)};h(16752704,20,15,10,6,3),h(16752704,-18,14,-12,6,3),h(16719920,25,4,-20,4,2),h(2117887,-25,4,20,4,2),h(14674175,0,30,0,12,12);let d=new Js(t).fromScene(l,.04).texture;n.environment=d,n.environmentIntensity=.55,a.environment=d,a.environmentIntensity=2.2;let p=Td(i),f=Id(i),g=new pl;g.build(n,i,f),r("Acendendo as luzes e chamando a chuva\u2026",60),await e();let m=new Sl(n,g,i,f),x=new bl(n,i,f,m),v=new El,E=un.get("quality",nr?"low":"high"),_={sens:un.get("sens",1),fov:un.get("fov",78),volume:un.get("volume",.8)},w,A=()=>{let ee=Math.min(devicePixelRatio,E==="low"?.75:E==="ultra"?2:1.25);t.setPixelRatio(ee),t.setSize(innerWidth,innerHeight),t.shadowMap.enabled=E!=="low",n.traverse(he=>{he.material&&(Array.isArray(he.material)?he.material:[he.material]).forEach(He=>{He.needsUpdate=!0})}),w&&w.composer.dispose(),w=Dd(t,n,s,a,o,E),w.composer.setPixelRatio(ee),w.composer.setSize(innerWidth,innerHeight),w.fin.uniforms.resolution.value.set(innerWidth,innerHeight),y&&(y.post=w)},y=null;A(),y=new wl({renderer:t,scene:n,camera:s,viewScene:a,viewCam:o,T:i,mats:p,wmats:f,map:g,world:m,fx:x,sound:v,post:w}),Object.assign(y.settings,_),r("Pronto",100),await e(),Ke("loading").classList.add("hide"),Ke("menu").classList.add("show");let M=new Ye;n.add(M);let P=new Xi(16777215,0,14,Math.PI/7,.5,1.2);P.position.set(22,6,31),n.add(P,P.target);let T=[],L=ee=>{M.clear(),T=[],(ee==="atk"?bi:Pi).forEach((Oe,He)=>{let Xe=ml(Oe,ee,p,Si);Xe.root.position.set(18.5+He*1.75,0,30.2),Xe.root.rotation.y=Math.PI+(He-2)*-.12,Xe.cone.visible=!1,M.add(Xe.root),T.push(Xe)})},D="menu",F=un.get("side","atk"),C=0,H=un.get("difficulty","veterano"),G=ee=>{for(let he of["menu","select","pause","endscreen","account","mp"])Ke(he).classList.toggle("show",he===ee);document.body.classList.toggle("playing",ee===null),document.body.classList.toggle("menu-on",ee==="menu")},V="solo",se=()=>{let ee=F==="atk"?bi:Pi;Ke("ops").replaceChildren(...ee.map((Xe,Ot)=>{let St=document.createElement("button");St.className="opc"+(Ot===C?" sel":""),St.style.setProperty("--c","#"+Xe.color.toString(16).padStart(6,"0"));let B=document.createElement("b");B.textContent=Xe.name;let Kt=document.createElement("small");return Kt.textContent=Xe.role,St.append(B,Kt),St.onclick=()=>{C=Ot,v.play("ui"),se()},St}));let he=ee[C],Oe=Si[he.primary],He=Si[he.secondary];Ke("od-name").textContent=he.name,Ke("od-name").style.color="#"+he.color.toString(16).padStart(6,"0"),Ke("od-real").textContent=`${he.real} \xB7 ${he.origin}`,Ke("od-bio").textContent=he.bio,Ke("od-ab").textContent=he.ability.name+` (\xD7${he.ability.charges})`,Ke("od-abd").textContent=he.ability.desc,Ke("od-w1").textContent=`${Oe.name} \u2014 ${Oe.cal}`,Ke("od-w2").textContent=`${He.name} \u2014 ${He.cal}`,Ke("od-g").textContent={flash:"Flashbang \xD72",frag:"Granada de fragmenta\xE7\xE3o \xD71",smoke:"Granada de fuma\xE7a \xD72"}[he.gadget],Ke("od-speed").style.width=(he.speed-.85)/.25*100+"%",Ke("od-armor").style.width=(1.05-he.armor)/.25*100+"%",document.querySelectorAll("#sidepick button").forEach(Xe=>Xe.classList.toggle("on",Xe.dataset.side===F)),document.querySelectorAll("#diffpick button").forEach(Xe=>Xe.classList.toggle("on",Xe.dataset.diff===H))};document.querySelectorAll("#sidepick button").forEach(ee=>ee.onclick=()=>{F=ee.dataset.side,un.set("side",F),C=0,L(F),se(),v.play("ui")}),document.querySelectorAll("#diffpick button").forEach(ee=>ee.onclick=()=>{H=ee.dataset.diff,un.set("difficulty",H),se(),v.play("ui")}),Ke("btn-play").onclick=()=>{v.init(),v.play("uiBig"),D="select",L(F),se(),G("select")},Ke("btn-help").onclick=()=>{Ke("help").classList.toggle("show")},Ke("btn-help2").onclick=()=>{Ke("help").classList.toggle("show")},Ke("help").onclick=()=>Ke("help").classList.remove("show"),Ke("btn-back").onclick=()=>{D="menu",M.clear(),G("menu")};let I=ee=>{V=ee,M.clear(),P.intensity=0,Ke("end-xp").textContent="",Ke("btn-again").textContent=ee==="online"?"VOLTAR AO LOBBY":"NOVA PARTIDA",Ke("btn-quit").textContent=ee==="online"?"SAIR DA PARTIDA":"ABANDONAR PARTIDA",Ke("btn-resume").textContent="CONTINUAR",D="play",G(null),ce(),nr&&y.toast("Controles de toque ativos \u2014 gire o aparelho na horizontal")};Ke("btn-deploy").onclick=()=>{v.init();let ee=F==="atk"?bi:Pi;y.newMatch(F,ee[C].id,H),I("solo")};let U=()=>{D="menu",M.clear(),G("menu")},k=()=>{y.running=!1,document.body.classList.remove("cmd"),g.ceilingGroup.visible=!0,y.cmd.on=!1,Q()};Ke("btn-resume").onclick=()=>{D="play",G(null),ce()},Ke("btn-quit").onclick=()=>{k(),V==="online"?(Se.leaveMatch(),D="mp",G("mp")):(D="menu",G("menu"))},Ke("btn-again").onclick=()=>{if(Q(),V==="online"){Se.backToLobby();return}D="select",L(F),se(),G("select")};let Q=()=>{if(y.agents)for(let ee of y.agents)n.remove(ee.parts.root);y.agents=null,y.hostageModel.root.visible=!0};y.onMatchEnd=ee=>{D="end",document.exitPointerLock&&document.exitPointerLock(),document.body.classList.remove("cmd"),g.ceilingGroup.visible=!0;let he=y.playerHome;Se.report({mode:V,side:he.team,operator:he.op.id,won:ee,score:`${y.score.atk}-${y.score.def}`,kills:Math.max(0,he.kills),deaths:he.deaths,headshots:he.hs||0,rescues:y.rescues||0,roundsWon:y.score[he.team]}),Ke("end-title").textContent=ee?"MISS\xC3O CUMPRIDA":"MISS\xC3O FRACASSADA",Ke("end-title").className=ee?"win":"lose",Ke("end-score").textContent=`Ataque ${y.score.atk} \xD7 ${y.score.def} Defesa`,re(Ke("end-table")),G("endscreen")};let re=ee=>{let he=[...y.agents].sort((Oe,He)=>Oe.team===He.team?He.kills-Oe.kills:Oe.team==="atk"?-1:1);ee.replaceChildren(...he.map(Oe=>{let He=document.createElement("tr");He.className=Oe.team+(Oe===y.player||Oe===y.playerHome?" me":"");let Xe=Oe.shots?Math.round(Oe.hits/Oe.shots*100)+"%":"\u2014";for(let Ot of[Oe.op.name,Oe.team==="atk"?"Ataque":"Defesa",Oe.kills,Oe.deaths,Oe.isPlayer||Oe===y.playerHome?Xe:"\u2014",Oe.alive?"vivo":"abatido"]){let St=document.createElement("td");St.textContent=Ot,He.append(St)}return He}))},W=(ee,he,Oe)=>{let He=Ke(ee),Xe=Ke(ee+"-v");He.value=_[he],Xe.textContent=Oe(_[he]),He.oninput=()=>{_[he]=+He.value,y.settings[he]=+He.value,Xe.textContent=Oe(+He.value),un.set(he,+He.value),he==="volume"&&v.master&&(v.master.gain.value=+He.value)}};W("set-sens","sens",ee=>ee.toFixed(2)),W("set-fov","fov",ee=>ee+"\xB0"),W("set-volume","volume",ee=>Math.round(ee*100)+"%");let ae=Ke("set-quality");ae.value=E,ae.onchange=()=>{E=ae.value,un.set("quality",E),A()};let me=t.domElement,Ce=!1;function ce(){if(nr)return;let ee=()=>{try{let he=me.requestPointerLock();he&&he.catch&&he.catch(()=>{})}catch{}};try{let he=me.requestPointerLock({unadjustedMovement:!0});he&&he.catch&&he.catch(ee)}catch{ee()}}let Se=Wd({game:y,sound:v,show:G,toMenu:U,enterPlay:I,setMode:ee=>{D=ee},getMode:()=>D,abortMatch:ee=>{k(),y.toast(ee)}});qd({game:y,canvas:me,sound:v,getMode:()=>D,pause:()=>{D==="play"&&(D="paused",G("pause"))}}),G("menu"),y.onCommandToggle=ee=>{ee?(Ce=!0,document.exitPointerLock()):D==="play"&&(Ce=!1,ce())},document.addEventListener("pointerlockchange",()=>{let ee=document.pointerLockElement===me;document.body.classList.toggle("locked",ee),!ee&&D==="play"&&!Ce&&!y.cmd.on&&(D="paused",G("pause"))}),me.addEventListener("mousedown",ee=>{if(!(D!=="play"||nr)){if(y.cmd.on){y.commandClick(ee.clientX/innerWidth*2-1,-(ee.clientY/innerHeight)*2+1,ee.button===2);return}if(document.pointerLockElement!==me&&!et){ce();return}ee.button===0&&(y.mouse.left=!0,y.mouse.pressed=!0),ee.button===2&&(y.mouse.right=!0)}}),addEventListener("mouseup",ee=>{ee.button===0&&(y.mouse.left=!1),ee.button===2&&(y.mouse.right=!1)});let et=!1;document.addEventListener("pointerlockerror",()=>{et=!0,y.toast&&D==="play"&&y.toast("Mouse livre: o navegador bloqueou a captura do cursor")}),addEventListener("mousemove",ee=>{(document.pointerLockElement===me||et&&!y.cmd.on)&&D==="play"&&(y.mouse.dx+=ee.movementX,y.mouse.dy+=ee.movementY)}),addEventListener("contextmenu",ee=>ee.preventDefault()),addEventListener("wheel",ee=>{D==="play"&&y.onWheel(Math.sign(ee.deltaY)*30)},{passive:!0}),addEventListener("keydown",ee=>{if(D!=="play"){ee.code==="Escape"&&D==="paused"&&(D="play",G(null),ce());return}if(["Tab","Space","AltLeft","KeyF","KeyH","KeyG"].includes(ee.code)&&ee.preventDefault(),ee.code==="Tab"&&(re(Ke("sb-table")),Ke("scoreboard").classList.add("show")),ee.code==="Escape"&&y.cmd.on){y.toggleCommand(!1);return}y.keys[ee.code]=!0,ee.repeat||y.onKey(ee.code)}),addEventListener("keyup",ee=>{y.keys[ee.code]=!1,ee.code==="Tab"&&Ke("scoreboard").classList.remove("show")}),addEventListener("blur",()=>{y.keys={},y.mouse.left=y.mouse.right=!1}),document.querySelectorAll("#cmdmodes button").forEach(ee=>ee.onclick=he=>{he.stopPropagation();let Oe=ee.dataset.mode;if(Oe==="hold")y.issueOrder({type:"hold"});else if(Oe==="follow")y.issueOrder({type:"follow"});else if(Oe==="all"){y.cmd.sel.clear();for(let He of y.squad())y.cmd.sel.add(He)}else y.cmd.mode=Oe;y.renderSquad(),v.play("ui")}),Ke("cmd-exit").onclick=ee=>{ee.stopPropagation(),y.toggleCommand(!1)},addEventListener("resize",()=>{s.aspect=o.aspect=innerWidth/innerHeight,s.updateProjectionMatrix(),o.updateProjectionMatrix(),t.setSize(innerWidth,innerHeight),w.composer.setSize(innerWidth,innerHeight),w.fin.uniforms.resolution.value.set(innerWidth,innerHeight)});let Ne=performance.now(),$=0,be=0,Ee=0,Mt=new N;function dt(ee){requestAnimationFrame(dt);let he=Math.min(.1,(ee-Ne)/1e3);if(Ne=ee,$+=he,be+=he,Ee++,be>.5&&(Ke("fps").textContent=Math.round(Ee/be)+" fps",be=0,Ee=0),D==="play"||D==="paused"&&y.net&&y.running)y.update(he);else{if(D==="select"){let Oe=18.5+C*1.75;Mt.set(Oe+.4,1.55,33),s.position.lerp(Mt,Math.min(1,he*3)),s.fov+=(38-s.fov)*Math.min(1,he*3),s.updateProjectionMatrix(),s.lookAt(Oe,1.25,30.2),P.position.set(Oe,5.5,32.5),P.target.position.set(Oe,.8,30.2),P.intensity=45,T.forEach((He,Xe)=>{gl(He,{crouchT:0,speedNow:0,walkPhase:0,leanT:0,sprinting:!1,pitch:Xe===C?.05:-.5,reloadT:0},he),He.root.rotation.y+=((Xe===C?Math.PI+Math.sin($*.6)*.35:Math.PI+(Xe-C)*-.25)-He.root.rotation.y)*Math.min(1,he*4),He.xray.visible=!1})}else if(D==="menu"||D==="end"){P.intensity=0;let Oe=Math.sin($*.045);s.position.set(24+Oe*9,1.45+Math.sin($*.21)*.08,31.6-Math.abs(Oe)*1.2),s.fov=50,s.updateProjectionMatrix(),s.lookAt(22+Oe*3.5,2.4,22)}D!=="paused"&&(x.update(he,s),m.update(he,$,s.position)),y.vm.visible=!1,w.fin.uniforms.time.value=$,w.fin.uniforms.command.value=0,w.fin.uniforms.damage.value=0,w.fin.uniforms.flash.value=0,w.fin.uniforms.suppress.value=0,w.fin.uniforms.stun.value=0}w.composer.render()}requestAnimationFrame(dt),window.__game=y}Qx().catch(r=>{console.error(r);let e=document.getElementById("load-text");e&&(e.textContent="Falha ao iniciar o WebGL: "+r.message)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
