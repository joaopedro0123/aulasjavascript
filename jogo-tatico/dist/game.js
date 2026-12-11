(()=>{var dd=0,ch=1,fd=2;var da=1,ol=2,ur=3,Qi=0,Zt=1,Nt=2,ln=0,es=1,un=2,hh=3,uh=4,ll=5;var Xn=100,pd=101,md=102,gd=103,xd=104,Es=200,yd=201,vd=202,_d=203,dh=204,fh=205,fa=206,Md=207,pa=208,bd=209,Sd=210,Ed=211,wd=212,Td=213,Ad=214,To=0,Ao=1,Ro=2,$s=3,Co=4,Po=5,Io=6,Do=7,ph=0,Rd=1,Cd=2,pi=0,ma=1,ga=2,xa=3,ws=4,ya=5,va=6,_a=7;var mh=300,Ts=301,dr=302,cl=303,hl=304,Hn=1e3,di=1001,Lo=1002,Yt=1003,Pd=1004;var Ma=1005;var _n=1006,ul=1007;var Li=1008;var gn=1009,gh=1010,xh=1011,fr=1012,dl=1013,ri=1014,ai=1015,Jt=1016,fl=1017,pl=1018,Ni=1020,yh=35902,vh=35899,_h=1021,Mh=1022,On=1023,Ii=1026,oi=1027,bh=1028,ml=1029,ts=1030,gl=1031;var xl=1033,ba=33776,Sa=33777,Ea=33778,wa=33779,yl=35840,vl=35841,_l=35842,Ml=35843,bl=36196,Sl=37492,El=37496,wl=37488,Tl=37489,Ta=37490,Al=37491,Rl=37808,Cl=37809,Pl=37810,Il=37811,Dl=37812,Ll=37813,Nl=37814,Ul=37815,Ol=37816,Fl=37817,kl=37818,zl=37819,Bl=37820,Hl=37821,Gl=36492,Vl=36494,Wl=36495,Xl=36283,ql=36284,Aa=36285,Yl=36286;var Or=2300,No=2301,Eo=2302,$c=2303,Kc=2400,Jc=2401,jc=2402;var Id=3200;var Ra=0,Dd=1,Ui="",Dt="srgb",Fr="srgb-linear",kr="linear",Tt="srgb";var wo=7680;var Ld=519,Nd=512,Ud=513,Od=514,Sh=515,Fd=516,kd=517,Eh=518,wh=519,Th=35044;var Ah="300 es",Bn=2e3,Ks=2001;function g0(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function x0(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function zr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function zd(){let r=zr("canvas");return r.style.display="block",r}var wu={},Js=null;function Br(...r){let e="THREE."+r.shift();Js?Js("log",e,...r):console.log(e,...r)}function Bd(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Qe(...r){r=Bd(r);let e="THREE."+r.shift();if(Js)Js("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function nt(...r){r=Bd(r);let e="THREE."+r.shift();if(Js)Js("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function ps(...r){let e=r.join(" ");e in wu||(wu[e]=!0,Qe(...r))}function Hd(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Gd={[To]:To,[Ro]:Io,[Co]:Co,[$s]:Po,[Ao]:Ao,[Io]:Ro,[Do]:Do,[Po]:$s},fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tu=1234567,Dr=Math.PI/180,ms=180/Math.PI;function Oi(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[r&255]+pn[r>>8&255]+pn[r>>16&255]+pn[r>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function ft(r,e,t){return Math.max(e,Math.min(t,r))}function Rh(r,e){return(r%e+e)%e}function y0(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function v0(r,e,t){return r!==e?(t-r)/(e-r):0}function Lr(r,e,t){return(1-t)*r+t*e}function _0(r,e,t,n){return Lr(r,e,1-Math.exp(-t*n))}function M0(r,e=1){return e-Math.abs(Rh(r,e*2)-e)}function b0(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function S0(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function E0(r,e){return r+Math.floor(Math.random()*(e-r+1))}function w0(r,e){return r+Math.random()*(e-r)}function T0(r){return r*(.5-Math.random())}function A0(r){r!==void 0&&(Tu=r);let e=Tu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function R0(r){return r*Dr}function C0(r){return r*ms}function P0(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function I0(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Ch(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function D0(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),f=s((n-e)/2),m=a((n-e)/2);switch(i){case"XYX":r.set(o*h,l*u,l*d,o*c);break;case"YZY":r.set(l*d,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*d,o*h,o*c);break;case"XZX":r.set(o*h,l*m,l*f,o*c);break;case"YXY":r.set(l*f,o*h,l*m,o*c);break;case"ZYZ":r.set(l*m,l*f,o*h,o*c);break;default:Qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Zl(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ph(r,e){if(e.constructor===Float32Array)return r;let t=Zl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function Ih(r,e){if(e.constructor===Float32Array)return r;let t=Zl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var li={DEG2RAD:Dr,RAD2DEG:ms,generateUUID:Oi,clamp:ft,euclideanModulo:Rh,mapLinear:y0,inverseLerp:v0,lerp:Lr,damp:_0,pingpong:M0,smoothstep:b0,smootherstep:S0,randInt:E0,randFloat:w0,randFloatSpread:T0,seededRandom:A0,degToRad:R0,radToDeg:C0,isPowerOfTwo:P0,ceilPowerOfTwo:I0,floorPowerOfTwo:Ch,setQuaternionFromProperEuler:D0,normalize:Ih,denormalize:Ph},Fh=class Fh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Fh.prototype.isVector2=!0;var fe=Fh,Ln=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=s[a+0],f=s[a+1],m=s[a+2],x=s[a+3];if(u!==x||l!==d||c!==f||h!==m){let g=l*d+c*f+h*m+u*x;g<0&&(d=-d,f=-f,m=-m,x=-x,g=-g);let p=1-o;if(g<.9995){let v=Math.acos(g),_=Math.sin(v);p=Math.sin(p*v)/_,o=Math.sin(o*v)/_,l=l*p+d*o,c=c*p+f*o,h=h*p+m*o,u=u*p+x*o}else{l=l*p+d*o,c=c*p+f*o,h=h*p+m*o,u=u*p+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],d=s[a+1],f=s[a+2],m=s[a+3];return e[t]=o*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-o*f,e[t+2]=c*m+h*f+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),d=l(n/2),f=l(i/2),m=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(s-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},kh=class kh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Au.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Au.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-s*i),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ec.copy(this).projectOnVector(e),this.sub(Ec)}reflect(e){return this.sub(Ec.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};kh.prototype.isVector3=!0;var L=kh,Ec=new L,Au=new Ln,zh=class zh{constructor(e,t,n,i,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=i[0],g=i[3],p=i[6],v=i[1],_=i[4],M=i[7],w=i[2],E=i[5],y=i[8];return s[0]=a*x+o*v+l*w,s[3]=a*g+o*_+l*E,s[6]=a*p+o*M+l*y,s[1]=c*x+h*v+u*w,s[4]=c*g+h*_+u*E,s[7]=c*p+h*M+u*y,s[2]=d*x+f*v+m*w,s[5]=d*g+f*_+m*E,s[8]=d*p+f*M+m*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,f=c*s-a*l,m=t*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(i*c-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=d*x,e[4]=(h*t-i*l)*x,e[5]=(i*s-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ps("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wc.makeScale(e,t)),this}rotate(e){return ps("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wc.makeRotation(-e)),this}translate(e,t){return ps("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};zh.prototype.isMatrix3=!0;var it=zh,wc=new it,Ru=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cu=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function L0(){let r={enabled:!0,workingColorSpace:Fr,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Tt&&(i.r=Pi(i.r),i.g=Pi(i.g),i.b=Pi(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Tt&&(i.r=Zs(i.r),i.g=Zs(i.g),i.b=Zs(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ui?kr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Fr]:{primaries:e,whitePoint:n,transfer:kr,toXYZ:Ru,fromXYZ:Cu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:Ru,fromXYZ:Cu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}}),r}var gt=L0();function Pi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Zs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Is,Uo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Is===void 0&&(Is=zr("canvas")),Is.width=e.width,Is.height=e.height;let i=Is.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Is}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=zr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Pi(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pi(t[n]/255)*255):t[n]=Pi(t[n]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},N0=0,js=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Oi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Tc(i[a].image)):s.push(Tc(i[a]))}else s=Tc(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Tc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Uo.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}var U0=0,Ac=new L,Mn=class r extends fi{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=di,i=di,s=_n,a=Li,o=On,l=gn,c=r.DEFAULT_ANISOTROPY,h=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=Oi(),this.name="",this.source=new js(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ac).x}get height(){return this.source.getSize(Ac).y}get depth(){return this.source.getSize(Ac).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hn:e.x=e.x-Math.floor(e.x);break;case di:e.x=e.x<0?0:1;break;case Lo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hn:e.y=e.y-Math.floor(e.y);break;case di:e.y=e.y<0?0:1;break;case Lo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=mh;Mn.DEFAULT_ANISOTROPY=1;var Bh=class Bh{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,M=(f+1)/2,w=(p+1)/2,E=(h+d)/4,y=(u+x)/4,S=(m+g)/4;return _>M&&_>w?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=E/n,s=y/n):M>w?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=E/i,s=S/i):w<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(w),n=y/s,i=S/s),this.set(n,i,s,t),this}let v=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bh.prototype.isVector4=!0;var Ht=Bh,Oo=class extends fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Mn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new js(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qt=class extends Oo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Hr=class extends Mn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fo=class extends Mn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var al=class al{constructor(e,t,n,i,s,a,o,l,c,h,u,d,f,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,h,u,d,f,m,x,g)}set(e,t,n,i,s,a,o,l,c,h,u,d,f,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new al().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Ds.setFromMatrixColumn(e,0).length(),s=1/Ds.setFromMatrixColumn(e,1).length(),a=1/Ds.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,f=a*u,m=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,x=c*u;t[0]=d+x*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,m=o*h,x=o*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,m=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,f=a*c,m=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(O0,e,F0)}lookAt(e,t,n){let i=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),zi.crossVectors(n,In),zi.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),zi.crossVectors(n,In)),zi.normalize(),Za.crossVectors(In,zi),i[0]=zi.x,i[4]=Za.x,i[8]=In.x,i[1]=zi.y,i[5]=Za.y,i[9]=In.y,i[2]=zi.z,i[6]=Za.z,i[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],v=n[3],_=n[7],M=n[11],w=n[15],E=i[0],y=i[4],S=i[8],P=i[12],C=i[1],N=i[5],R=i[9],z=i[13],I=i[2],q=i[6],Y=i[10],B=i[14],ie=i[3],U=i[7],k=i[11],b=i[15];return s[0]=a*E+o*C+l*I+c*ie,s[4]=a*y+o*N+l*q+c*U,s[8]=a*S+o*R+l*Y+c*k,s[12]=a*P+o*z+l*B+c*b,s[1]=h*E+u*C+d*I+f*ie,s[5]=h*y+u*N+d*q+f*U,s[9]=h*S+u*R+d*Y+f*k,s[13]=h*P+u*z+d*B+f*b,s[2]=m*E+x*C+g*I+p*ie,s[6]=m*y+x*N+g*q+p*U,s[10]=m*S+x*R+g*Y+p*k,s[14]=m*P+x*z+g*B+p*b,s[3]=v*E+_*C+M*I+w*ie,s[7]=v*y+_*N+M*q+w*U,s[11]=v*S+_*R+M*Y+w*k,s[15]=v*P+_*z+M*B+w*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15],v=l*f-c*d,_=o*f-c*u,M=o*d-l*u,w=a*f-c*h,E=a*d-l*h,y=a*u-o*h;return t*(x*v-g*_+p*M)-n*(m*v-g*w+p*E)+i*(m*_-x*w+p*y)-s*(m*M-x*E+g*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(s*h-o*l)+i*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],v=t*o-n*a,_=t*l-i*a,M=t*c-s*a,w=n*l-i*o,E=n*c-s*o,y=i*c-s*l,S=h*x-u*m,P=h*g-d*m,C=h*p-f*m,N=u*g-d*x,R=u*p-f*x,z=d*p-f*g,I=v*z-_*R+M*N+w*C-E*P+y*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/I;return e[0]=(o*z-l*R+c*N)*q,e[1]=(i*R-n*z-s*N)*q,e[2]=(x*y-g*E+p*w)*q,e[3]=(d*E-u*y-f*w)*q,e[4]=(l*C-a*z-c*P)*q,e[5]=(t*z-i*C+s*P)*q,e[6]=(g*M-m*y-p*_)*q,e[7]=(h*y-d*M+f*_)*q,e[8]=(a*R-o*C+c*S)*q,e[9]=(n*C-t*R-s*S)*q,e[10]=(m*E-x*M+p*v)*q,e[11]=(u*M-h*E-f*v)*q,e[12]=(o*P-a*N-l*S)*q,e[13]=(t*N-n*P+i*S)*q,e[14]=(x*_-m*w-g*v)*q,e[15]=(h*w-u*_+d*v)*q,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,f=s*h,m=s*u,x=a*h,g=a*u,p=o*u,v=l*c,_=l*h,M=l*u,w=n.x,E=n.y,y=n.z;return i[0]=(1-(x+p))*w,i[1]=(f+M)*w,i[2]=(m-_)*w,i[3]=0,i[4]=(f-M)*E,i[5]=(1-(d+p))*E,i[6]=(g+v)*E,i[7]=0,i[8]=(m+_)*y,i[9]=(g-v)*y,i[10]=(1-(d+x))*y,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=Ds.set(i[0],i[1],i[2]).length(),o=Ds.set(i[4],i[5],i[6]).length(),l=Ds.set(i[8],i[9],i[10]).length();s<0&&(a=-a),jn.copy(this);let c=1/a,h=1/o,u=1/l;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=u,jn.elements[9]*=u,jn.elements[10]*=u,t.setFromRotationMatrix(jn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,s,a,o=Bn,l=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),m,x;if(l)m=s/(a-s),x=a*s/(a-s);else if(o===Bn)m=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Ks)m=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=Bn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),m,x;if(l)m=1/(a-s),x=a/(a-s);else if(o===Bn)m=-2/(a-s),x=-(a+s)/(a-s);else if(o===Ks)m=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};al.prototype.isMatrix4=!0;var ut=al,Ds=new L,jn=new ut,O0=new L(0,0,0),F0=new L(1,1,1),zi=new L,Za=new L,In=new L,Pu=new ut,Iu=new Ln,ni=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Pu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Iu.setFromEuler(this),this.setFromQuaternion(Iu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var Qs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},k0=0,Du=new L,Ls=new Ln,Ei=new ut,$a=new L,Sr=new L,z0=new L,B0=new Ln,Lu=new L(1,0,0),Nu=new L(0,1,0),Uu=new L(0,0,1),Ou={type:"added"},H0={type:"removed"},Ns={type:"childadded",child:null},Rc={type:"childremoved",child:null},Lt=class r extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new L,t=new ni,n=new Ln,i=new L(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ut},normalMatrix:{value:new it}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.premultiply(Ls),this}rotateX(e){return this.rotateOnAxis(Lu,e)}rotateY(e){return this.rotateOnAxis(Nu,e)}rotateZ(e){return this.rotateOnAxis(Uu,e)}translateOnAxis(e,t){return Du.copy(e).applyQuaternion(this.quaternion),this.position.add(Du.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lu,e)}translateY(e){return this.translateOnAxis(Nu,e)}translateZ(e){return this.translateOnAxis(Uu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$a.copy(e):$a.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Sr,$a,this.up):Ei.lookAt($a,Sr,this.up),this.quaternion.setFromRotationMatrix(Ei),i&&(Ei.extractRotation(i.matrixWorld),Ls.setFromRotationMatrix(Ei),this.quaternion.premultiply(Ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ou),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(H0),Rc.child=e,this.dispatchEvent(Rc),Rc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ou),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,e,z0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,B0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Lt.DEFAULT_UP=new L(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fe=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},G0={type:"move"},er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(G0)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Fe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},Ka={h:0,s:0,l:0};function Cc(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=gt.workingColorSpace){if(e=Rh(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Cc(a,s,e+1/3),this.g=Cc(a,s,e),this.b=Cc(a,s,e-1/3)}return gt.colorSpaceToWorking(this,i),this}setStyle(e,t=Dt){function n(s){s!==void 0&&parseFloat(s)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){let n=Vd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}copyLinearToSRGB(e){return this.r=Zs(e.r),this.g=Zs(e.g),this.b=Zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return gt.workingToColorSpace(mn.copy(this),e),Math.round(ft(mn.r*255,0,255))*65536+Math.round(ft(mn.g*255,0,255))*256+Math.round(ft(mn.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(mn.copy(this),t);let n=mn.r,i=mn.g,s=mn.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=Dt){gt.workingToColorSpace(mn.copy(this),e);let t=mn.r,n=mn.g,i=mn.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Bi),this.setHSL(Bi.h+e,Bi.s+t,Bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bi),e.getHSL(Ka);let n=Lr(Bi.h,Ka.h,t),i=Lr(Bi.s,Ka.s,t),s=Lr(Bi.l,Ka.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Ve;Ve.NAMES=Vd;var Gr=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ve(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var gs=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Qn=new L,wi=new L,Pc=new L,Ti=new L,Us=new L,Os=new L,Fu=new L,Ic=new L,Dc=new L,Lc=new L,Nc=new Ht,Uc=new Ht,Oc=new Ht,Ci=class r{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Qn.subVectors(e,t),i.cross(Qn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Qn.subVectors(i,t),wi.subVectors(n,t),Pc.subVectors(e,t);let a=Qn.dot(Qn),o=Qn.dot(wi),l=Qn.dot(Pc),c=wi.dot(wi),h=wi.dot(Pc),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return s.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,Ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ti.x),l.addScaledVector(a,Ti.y),l.addScaledVector(o,Ti.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return Nc.setScalar(0),Uc.setScalar(0),Oc.setScalar(0),Nc.fromBufferAttribute(e,t),Uc.fromBufferAttribute(e,n),Oc.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Nc,s.x),a.addScaledVector(Uc,s.y),a.addScaledVector(Oc,s.z),a}static isFrontFacing(e,t,n,i){return Qn.subVectors(n,t),wi.subVectors(e,t),Qn.cross(wi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Qn.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;Us.subVectors(i,n),Os.subVectors(s,n),Ic.subVectors(e,n);let l=Us.dot(Ic),c=Os.dot(Ic);if(l<=0&&c<=0)return t.copy(n);Dc.subVectors(e,i);let h=Us.dot(Dc),u=Os.dot(Dc);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Us,a);Lc.subVectors(e,s);let f=Us.dot(Lc),m=Os.dot(Lc);if(m>=0&&f<=m)return t.copy(s);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Os,o);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Fu.subVectors(s,i),o=(u-h)/(u-h+(f-m)),t.copy(i).addScaledVector(Fu,o);let p=1/(g+x+d);return a=x*p,o=d*p,t.copy(n).addScaledVector(Us,a).addScaledVector(Os,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wi=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ei):ei.fromBufferAttribute(s,a),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ja.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ja.copy(n.boundingBox)),Ja.applyMatrix4(e.matrixWorld),this.union(Ja)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Er),ja.subVectors(this.max,Er),Fs.subVectors(e.a,Er),ks.subVectors(e.b,Er),zs.subVectors(e.c,Er),Hi.subVectors(ks,Fs),Gi.subVectors(zs,ks),cs.subVectors(Fs,zs);let t=[0,-Hi.z,Hi.y,0,-Gi.z,Gi.y,0,-cs.z,cs.y,Hi.z,0,-Hi.x,Gi.z,0,-Gi.x,cs.z,0,-cs.x,-Hi.y,Hi.x,0,-Gi.y,Gi.x,0,-cs.y,cs.x,0];return!Fc(t,Fs,ks,zs,ja)||(t=[1,0,0,0,1,0,0,0,1],!Fc(t,Fs,ks,zs,ja))?!1:(Qa.crossVectors(Hi,Gi),t=[Qa.x,Qa.y,Qa.z],Fc(t,Fs,ks,zs,ja))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ai=[new L,new L,new L,new L,new L,new L,new L,new L],ei=new L,Ja=new Wi,Fs=new L,ks=new L,zs=new L,Hi=new L,Gi=new L,cs=new L,Er=new L,ja=new L,Qa=new L,hs=new L;function Fc(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){hs.fromArray(r,s);let o=i.x*Math.abs(hs.x)+i.y*Math.abs(hs.y)+i.z*Math.abs(hs.z),l=e.dot(hs),c=t.dot(hs),h=n.dot(hs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Kt=new L,eo=new fe,V0=0,Bt=class extends fi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:V0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Th,this.updateRanges=[],this.gpuType=ai,this.version=0,this._normalizationScale=e!==void 0?Zl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix3(e),this.setXY(t,eo.x,eo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ph(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ih(e,this.array)}};var Vr=class extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Wr=class extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var at=class extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},W0=new Wi,wr=new L,kc=new L,Xi=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):W0.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wr.subVectors(e,this.center);let t=wr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(wr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wr.copy(e.center).add(kc)),this.expandByPoint(wr.copy(e.center).sub(kc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},X0=0,zn=new ut,zc=new Lt,Bs=new L,Dn=new Wi,Tr=new Wi,rn=new L,Ct=class r extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(g0(e)?Wr:Vr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new it().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,n){return zn.makeTranslation(e,t,n),this.applyMatrix4(zn),this}scale(e,t,n){return zn.makeScale(e,t,n),this.applyMatrix4(zn),this}lookAt(e){return zc.lookAt(e),zc.updateMatrix(),this.applyMatrix4(zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new at(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Dn.setFromBufferAttribute(s),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Tr.setFromBufferAttribute(o),this.morphTargetsRelative?(rn.addVectors(Dn.min,Tr.min),Dn.expandByPoint(rn),rn.addVectors(Dn.max,Tr.max),Dn.expandByPoint(rn)):(Dn.expandByPoint(Tr.min),Dn.expandByPoint(Tr.max))}Dn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)rn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(rn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)rn.fromBufferAttribute(o,c),l&&(Bs.fromBufferAttribute(e,c),rn.add(Bs)),i=Math.max(i,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Bt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new L,l[P]=new L;let h=new L,u=new L,d=new L,f=new fe,m=new fe,x=new fe,g=new L,p=new L;function v(P,C,N){c[P]=c[C]=c[N]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,N),f.fromBufferAttribute(s,P),m.fromBufferAttribute(s,C),x.fromBufferAttribute(s,N),u.sub(h),d.sub(h),m.sub(f),x.sub(f);let R=1/(m.x*x.y-x.x*m.y);isFinite(R)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(R),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(R),o[P].add(g),o[C].add(g),o[N].add(g),l[P].add(p),l[C].add(p),l[N].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let P=0,C=_.length;P<C;++P){let N=_[P],R=N.start,z=N.count;for(let I=R,q=R+z;I<q;I+=3)v(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let M=new L,w=new L,E=new L,y=new L;function S(P){E.fromBufferAttribute(i,P),y.copy(E);let C=o[P];M.copy(C),M.sub(E.multiplyScalar(E.dot(C))).normalize(),w.crossVectors(y,C);let R=w.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,R)}for(let P=0,C=n.count;P<C;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new L,s=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new Bt(d,h,u)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Th,this.updateRanges=[],this.version=0,this.uuid=Oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ku(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ku(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ku(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=Oi()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}var vn=new L,tr=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Zl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Br("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Br("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ph(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ih(e,this.data.array)}},Bc=new L,q0=new L,Y0=new it,ti=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Bc.subVectors(n,t).cross(q0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Bc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Y0.getNormalMatrix(e),i=this.coplanarPoint(Bc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Z0=0,Gn=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=es,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dh,this.blendDst=fh,this.blendEquation=Xn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ld,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wo,this.stencilZFail=wo,this.stencilZPass=wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ti().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new fe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},qi=class extends Gn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Hs,Ar=new L,Gs=new L,Vs=new L,Ws=new fe,Rr=new fe,Wd=new ut,to=new L,Cr=new L,no=new L,zu=new fe,Hc=new fe,Bu=new fe,xs=class extends Lt{constructor(e=new qi){if(super(),this.isSprite=!0,this.type="Sprite",Hs===void 0){Hs=new Ct;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Xr(t,5);Hs.setIndex([0,1,2,0,2,3]),Hs.setAttribute("position",new tr(n,3,0,!1)),Hs.setAttribute("uv",new tr(n,2,3,!1))}this.geometry=Hs,this.material=e,this.center=new fe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&nt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gs.setFromMatrixScale(this.matrixWorld),Wd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Vs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gs.multiplyScalar(-Vs.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let a=this.center;io(to.set(-.5,-.5,0),Vs,a,Gs,i,s),io(Cr.set(.5,-.5,0),Vs,a,Gs,i,s),io(no.set(.5,.5,0),Vs,a,Gs,i,s),zu.set(0,0),Hc.set(1,0),Bu.set(1,1);let o=e.ray.intersectTriangle(to,Cr,no,!1,Ar);if(o===null&&(io(Cr.set(-.5,.5,0),Vs,a,Gs,i,s),Hc.set(0,1),o=e.ray.intersectTriangle(to,no,Cr,!1,Ar),o===null))return;let l=e.ray.origin.distanceTo(Ar);l<e.near||l>e.far||t.push({distance:l,point:Ar.clone(),uv:Ci.getInterpolation(Ar,to,Cr,no,zu,Hc,Bu,new fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function io(r,e,t,n,i,s){Ws.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(Rr.x=s*Ws.x-i*Ws.y,Rr.y=i*Ws.x+s*Ws.y):Rr.copy(Ws),r.copy(e),r.x+=Rr.x,r.y+=Rr.y,r.applyMatrix4(Wd)}var Ri=new L,Gc=new L,so=new L,ro=new L,ys=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Gc.copy(e).add(t).multiplyScalar(.5),so.copy(t).sub(e).normalize(),ro.copy(this.origin).sub(Gc);let s=e.distanceTo(t)*.5,a=-this.direction.dot(so),o=ro.dot(this.direction),l=-ro.dot(so),c=ro.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=s*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Gc).addScaledVector(so,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ri.subVectors(e.center,this.origin);let n=Ri.dot(this.direction),i=Ri.dot(Ri)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,n,i,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,m=t.x-a.x,x=t.y-a.y,g=t.z-a.z,p=n.x-a.x,v=n.y-a.y,_=n.z-a.z,M=Math.abs(l),w=Math.abs(c),E=Math.abs(h),y,S,P,C,N,R,z,I,q,Y,B,ie;if(M>=w&&M>=E?(P=l,R=u,q=m,ie=p,l>=0?(y=c,S=h,C=d,N=f,z=x,I=g,Y=v,B=_):(y=h,S=c,C=f,N=d,z=g,I=x,Y=_,B=v)):w>=E?(P=c,R=d,q=x,ie=v,c>=0?(y=h,S=l,C=f,N=u,z=g,I=m,Y=_,B=p):(y=l,S=h,C=u,N=f,z=m,I=g,Y=p,B=_)):(P=h,R=f,q=g,ie=_,h>=0?(y=l,S=c,C=u,N=d,z=m,I=x,Y=p,B=v):(y=c,S=l,C=d,N=u,z=x,I=m,Y=v,B=p)),P===0)return null;let U=y/P,k=S/P,b=1/P,F=C-U*R,H=N-k*R,O=z-U*q,Z=I-k*q,se=Y-U*ie,pe=B-k*ie,le=se*Z-pe*O,he=F*pe-H*se,Ce=O*H-Z*F;if(i){if(le<0||he<0||Ce<0)return null}else if((le<0||he<0||Ce<0)&&(le>0||he>0||Ce>0))return null;let Te=le+he+Ce;if(Te===0)return null;let ze=b*(le*R+he*q+Ce*ie);return(Te>0?ze<0:ze>0)?null:this.at(ze/Te,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pt=class extends Gn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Hu=new ut,us=new ys,ao=new Xi,Gu=new L,oo=new L,lo=new L,co=new L,Vc=new L,ho=new L,Vu=new L,uo=new L,me=class extends Lt{constructor(e=new Ct,t=new pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){ho.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Vc.fromBufferAttribute(u,e),a?ho.addScaledVector(Vc,h):ho.addScaledVector(Vc.sub(t),h))}t.add(ho)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(s),us.copy(e.ray).recast(e.near),!(ao.containsPoint(us.origin)===!1&&(us.intersectSphere(ao,Gu)===null||us.origin.distanceToSquared(Gu)>(e.far-e.near)**2))&&(Hu.copy(s).invert(),us.copy(e.ray).applyMatrix4(Hu),!(n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,us)))}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),_=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let M=v,w=_;M<w;M+=3){let E=o.getX(M),y=o.getX(M+1),S=o.getX(M+2);i=fo(this,p,e,n,c,h,u,E,y,S),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let v=o.getX(g),_=o.getX(g+1),M=o.getX(g+2);i=fo(this,a,e,n,c,h,u,v,_,M),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),_=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=v,w=_;M<w;M+=3){let E=M,y=M+1,S=M+2;i=fo(this,p,e,n,c,h,u,E,y,S),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let v=g,_=g+1,M=g+2;i=fo(this,a,e,n,c,h,u,v,_,M),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function $0(r,e,t,n,i,s,a,o){let l;if(e.side===Zt?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,e.side===Qi,o),l===null)return null;uo.copy(o),uo.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(uo);return c<t.near||c>t.far?null:{distance:c,point:uo.clone(),object:r}}function fo(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,oo),r.getVertexPosition(l,lo),r.getVertexPosition(c,co);let h=$0(r,e,t,n,oo,lo,co,Vu);if(h){let u=new L;Ci.getBarycoord(Vu,oo,lo,co,u),i&&(h.uv=Ci.getInterpolatedAttribute(i,o,l,c,u,new fe)),s&&(h.uv1=Ci.getInterpolatedAttribute(s,o,l,c,u,new fe)),a&&(h.normal=Ci.getInterpolatedAttribute(a,o,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};Ci.getNormal(oo,lo,co,d.normal),h.face=d,h.barycoord=u}return h}var Yi=class extends Mn{constructor(e=null,t=1,n=1,i,s,a,o,l,c=Yt,h=Yt,u,d){super(null,a,o,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ds=new Xi,K0=new fe(.5,.5),po=new L,Zi=class{constructor(e=new ti,t=new ti,n=new ti,i=new ti,s=new ti,a=new ti){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Bn,n=!1){let i=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],m=s[8],x=s[9],g=s[10],p=s[11],v=s[12],_=s[13],M=s[14],w=s[15];if(i[0].setComponents(c-a,f-h,p-m,w-v).normalize(),i[1].setComponents(c+a,f+h,p+m,w+v).normalize(),i[2].setComponents(c+o,f+u,p+x,w+_).normalize(),i[3].setComponents(c-o,f-u,p-x,w-_).normalize(),n)i[4].setComponents(l,d,g,M).normalize(),i[5].setComponents(c-l,f-d,p-g,w-M).normalize();else if(i[4].setComponents(c-l,f-d,p-g,w-M).normalize(),t===Bn)i[5].setComponents(c+l,f+d,p+g,w+M).normalize();else if(t===Ks)i[5].setComponents(l,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){ds.center.set(0,0,0);let t=K0.distanceTo(e.center);return ds.radius=.7071067811865476+t,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(po.x=i.normal.x>0?e.max.x:e.min.x,po.y=i.normal.y>0?e.max.y:e.min.y,po.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(po)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wu=new ut,ko=class r{constructor(){this.coordinateSystem=Bn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];Wu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new Zi),n[i].setFromProjectionMatrix(Wu,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Zi),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new r().copy(this)}};var nr=class extends Gn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},zo=new L,Bo=new L,Xu=new ut,Pr=new ys,mo=new Xi,Wc=new L,qu=new L,Ho=class extends Lt{constructor(e=new Ct,t=new nr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)zo.fromBufferAttribute(t,i-1),Bo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=zo.distanceTo(Bo);e.setAttribute("lineDistance",new at(n,1))}else Qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(i),mo.radius+=s,e.ray.intersectsSphere(mo)===!1)return;Xu.copy(i).invert(),Pr.copy(e.ray).applyMatrix4(Xu);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=c){let p=h.getX(x),v=h.getX(x+1),_=go(this,e,Pr,l,p,v,x);_&&t.push(_)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(f),p=go(this,e,Pr,l,x,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=c){let p=go(this,e,Pr,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=go(this,e,Pr,l,m-1,f,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function go(r,e,t,n,i,s,a){let o=r.geometry.attributes.position;if(zo.fromBufferAttribute(o,i),Bo.fromBufferAttribute(o,s),t.distanceSqToSegment(zo,Bo,Wc,qu)>n)return;Wc.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Wc);if(!(c<e.near||c>e.far))return{distance:c,point:qu.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var Yu=new L,Zu=new L,qr=class extends Ho{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Yu.fromBufferAttribute(t,i),Zu.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Yu.distanceTo(Zu);e.setAttribute("lineDistance",new at(n,1))}else Qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ir=class extends Gn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$u=new ut,Qc=new ys,xo=new Xi,yo=new L,vs=class extends Lt{constructor(e=new Ct,t=new ir){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xo.copy(n.boundingSphere),xo.applyMatrix4(i),xo.radius+=s,e.ray.intersectsSphere(xo)===!1)return;$u.copy(i).invert(),Qc.copy(e.ray).applyMatrix4($u);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,x=f;m<x;m++){let g=c.getX(m);yo.fromBufferAttribute(u,g),Ku(yo,g,l,i,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,x=f;m<x;m++)yo.fromBufferAttribute(u,m),Ku(yo,m,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Ku(r,e,t,n,i,s,a){let o=Qc.distanceSqToPoint(r);if(o<t){let l=new L;Qc.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Yr=class extends Mn{constructor(e=[],t=Ts,n,i,s,a,o,l,c,h){super(e,t,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hn=class extends Mn{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ii=class extends Mn{constructor(e,t,n=ri,i,s,a,o=Yt,l=Yt,c,h=Ii,u=1){if(h!==Ii&&h!==oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new js(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Zr=class extends ii{constructor(e,t=ri,n=Ts,i,s,a=Yt,o=Yt,l,c=Ii){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},$r=class extends Mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Je=class r extends Ct{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,a,s,0),m("z","y","x",1,-1,n,t,-e,a,s,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(u,2));function m(x,g,p,v,_,M,w,E,y,S,P){let C=M/y,N=w/S,R=M/2,z=w/2,I=E/2,q=y+1,Y=S+1,B=0,ie=0,U=new L;for(let k=0;k<Y;k++){let b=k*N-z;for(let F=0;F<q;F++){let H=F*C-R;U[x]=H*v,U[g]=b*_,U[p]=I,c.push(U.x,U.y,U.z),U[x]=0,U[g]=0,U[p]=E>0?1:-1,h.push(U.x,U.y,U.z),u.push(F/y),u.push(1-k/S),B+=1}}for(let k=0;k<S;k++)for(let b=0;b<y;b++){let F=d+b+q*k,H=d+b+q*(k+1),O=d+(b+1)+q*(k+1),Z=d+(b+1)+q*k;l.push(F,H,Z),l.push(H,O,Z),ie+=6}o.addGroup(f,ie,P),f+=ie,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},bn=class r extends Ct{constructor(e=1,t=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,m=n*2+s,x=i+1,g=new L,p=new L;for(let v=0;v<=m;v++){let _=0,M=0,w=0,E=0;if(v<=n){let P=v/n,C=P*Math.PI/2;M=-h-e*Math.cos(C),w=e*Math.sin(C),E=-e*Math.cos(C),_=P*u}else if(v<=n+s){let P=(v-n)/s;M=-h+P*t,w=e,E=0,_=u+P*d}else{let P=(v-n-s)/n,C=P*Math.PI/2;M=h+e*Math.sin(C),w=e*Math.cos(C),E=e*Math.sin(C),_=u+d+P*u}let y=Math.max(0,Math.min(1,_/f)),S=0;v===0?S=.5/i:v===m&&(S=-.5/i);for(let P=0;P<=i;P++){let C=P/i,N=C*Math.PI*2,R=Math.sin(N),z=Math.cos(N);p.x=-w*z,p.y=M,p.z=w*R,o.push(p.x,p.y,p.z),g.set(-w*z,E,w*R),g.normalize(),l.push(g.x,g.y,g.z),c.push(C+S,y)}if(v>0){let P=(v-1)*x;for(let C=0;C<i;C++){let N=P+C,R=P+C+1,z=v*x+C,I=v*x+C+1;a.push(N,R,z),a.push(R,I,z)}}}this.setIndex(a),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Vn=class r extends Ct{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new L,h=new fe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(o,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},bt=class r extends Ct{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],f=[],m=0,x=[],g=n/2,p=0;v(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(f,2));function v(){let M=new L,w=new L,E=0,y=(t-e)/n;for(let S=0;S<=s;S++){let P=[],C=S/s,N=C*(t-e)+e;for(let R=0;R<=i;R++){let z=R/i,I=z*l+o,q=Math.sin(I),Y=Math.cos(I);w.x=N*q,w.y=-C*n+g,w.z=N*Y,u.push(w.x,w.y,w.z),M.set(q,y,Y).normalize(),d.push(M.x,M.y,M.z),f.push(z,1-C),P.push(m++)}x.push(P)}for(let S=0;S<i;S++)for(let P=0;P<s;P++){let C=x[P][S],N=x[P+1][S],R=x[P+1][S+1],z=x[P][S+1];(e>0||P!==0)&&(h.push(C,N,z),E+=3),(t>0||P!==s-1)&&(h.push(N,R,z),E+=3)}c.addGroup(p,E,0),p+=E}function _(M){let w=m,E=new fe,y=new L,S=0,P=M===!0?e:t,C=M===!0?1:-1;for(let R=1;R<=i;R++)u.push(0,g*C,0),d.push(0,C,0),f.push(.5,.5),m++;let N=m;for(let R=0;R<=i;R++){let I=R/i*l+o,q=Math.cos(I),Y=Math.sin(I);y.x=P*Y,y.y=g*C,y.z=P*q,u.push(y.x,y.y,y.z),d.push(0,C,0),E.x=q*.5+.5,E.y=Y*.5*C+.5,f.push(E.x,E.y),m++}for(let R=0;R<i;R++){let z=w+R,I=N+R;M===!0?h.push(I,I+1,z):h.push(I+1,I,z),S+=3}c.addGroup(p,S,M===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Wn=class r extends bt{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(s-1);let h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=t||(a.isVector2?new fe:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,i=[],s=[],a=[],o=new L,l=new ut;for(let f=0;f<=e;f++){let m=f/e;i[f]=this.getTangentAt(m,new L)}s[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ft(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(ft(s[0].dot(s[e]),-1,1));f/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(i[m],f*m)),a[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},sr=class extends Nn{constructor(e=0,t=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new fe){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Go=class extends sr{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Dh(){let r=0,e=0,t=0,n=0;function i(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(s){let a=s*s,o=a*s;return r+e*s+t*a+n*o}}}var Ju=new L,ju=new L,Xc=new Dh,qc=new Dh,Yc=new Dh,rr=class extends Nn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new L){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%s]:(ju.subVectors(i[0],i[1]).add(i[0]),c=ju);let u=i[o%s],d=i[(o+1)%s];if(this.closed||o+2<s?h=i[(o+2)%s]:(Ju.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Ju),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Xc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,x,g),qc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,x,g),Yc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Xc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),qc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Yc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Xc.calc(l),qc.calc(l),Yc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Qu(r,e,t,n,i){let s=(n-e)*.5,a=(i-t)*.5,o=r*r,l=r*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*r+t}function J0(r,e){let t=1-r;return t*t*e}function j0(r,e){return 2*(1-r)*r*e}function Q0(r,e){return r*r*e}function Nr(r,e,t,n){return J0(r,e)+j0(r,t)+Q0(r,n)}function ep(r,e){let t=1-r;return t*t*t*e}function tp(r,e){let t=1-r;return 3*t*t*r*e}function np(r,e){return 3*(1-r)*r*r*e}function ip(r,e){return r*r*r*e}function Ur(r,e,t,n,i){return ep(r,e)+tp(r,t)+np(r,n)+ip(r,i)}var Kr=class extends Nn{constructor(e=new fe,t=new fe,n=new fe,i=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new fe){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ur(e,i.x,s.x,a.x,o.x),Ur(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vo=class extends Nn{constructor(e=new L,t=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new L){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ur(e,i.x,s.x,a.x,o.x),Ur(e,i.y,s.y,a.y,o.y),Ur(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jr=class extends Nn{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wo=class extends Nn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jr=class extends Nn{constructor(e=new fe,t=new fe,n=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new fe){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Nr(e,i.x,s.x,a.x),Nr(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qr=class extends Nn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Nr(e,i.x,s.x,a.x),Nr(e,i.y,s.y,a.y),Nr(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ea=class extends Nn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Qu(o,l.x,c.x,h.x,u.x),Qu(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new fe().fromArray(i))}return this}},Xo=Object.freeze({__proto__:null,ArcCurve:Go,CatmullRomCurve3:rr,CubicBezierCurve:Kr,CubicBezierCurve3:Vo,EllipseCurve:sr,LineCurve:Jr,LineCurve3:Wo,QuadraticBezierCurve:jr,QuadraticBezierCurve3:Qr,SplineCurve:ea}),qo=class extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Xo[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},ta=class extends qo{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Jr(this.currentPoint.clone(),new fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new jr(this.currentPoint.clone(),new fe(e,t),new fe(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new Kr(this.currentPoint.clone(),new fe(e,t),new fe(n,i),new fe(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ea(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,a,o,l),this}absellipse(e,t,n,i,s,a,o,l){let c=new sr(e,t,n,i,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ar=class extends ta{constructor(e){super(e),this.uuid=Oi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new ta().fromJSON(i))}return this}};function sp(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=Xd(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=cp(r,e,s,t)),r.length>80*t){o=r[0],l=r[1];let h=o,u=l;for(let d=t;d<i;d+=t){let f=r[d],m=r[d+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return na(s,a,t,o,l,c,0),a}function Xd(r,e,t,n,i){let s;if(i===_p(r,e,t,n)>0)for(let a=e;a<t;a+=n)s=ed(a/n|0,r[a],r[a+1],s);else for(let a=t-n;a>=e;a-=n)s=ed(a/n|0,r[a],r[a+1],s);return s&&or(s,s.next)&&(sa(s),s=s.next),s}function _s(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(or(t,t.next)||Vt(t.prev,t,t.next)===0)){if(sa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function na(r,e,t,n,i,s,a){if(!r)return;!a&&s&&pp(r,n,i,s);let o=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?ap(r,n,i,s):rp(r)){e.push(l.i,r.i,c.i),sa(r),r=c.next,o=c.next;continue}if(r=c,r===o){a?a===1?(r=op(_s(r),e),na(r,e,t,n,i,s,2)):a===2&&lp(r,e,t,n,i,s):na(_s(r),e,t,n,i,s,1);break}}}function rp(r){let e=r.prev,t=r,n=r.next;if(Vt(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,s,a),u=Math.min(o,l,c),d=Math.max(i,s,a),f=Math.max(o,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Ir(i,o,s,l,a,c,m.x,m.y)&&Vt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ap(r,e,t,n){let i=r.prev,s=r,a=r.next;if(Vt(i,s,a)>=0)return!1;let o=i.x,l=s.x,c=a.x,h=i.y,u=s.y,d=a.y,f=Math.min(o,l,c),m=Math.min(h,u,d),x=Math.max(o,l,c),g=Math.max(h,u,d),p=eh(f,m,e,t,n),v=eh(x,g,e,t,n),_=r.prevZ,M=r.nextZ;for(;_&&_.z>=p&&M&&M.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==i&&_!==a&&Ir(o,h,l,u,c,d,_.x,_.y)&&Vt(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=f&&M.x<=x&&M.y>=m&&M.y<=g&&M!==i&&M!==a&&Ir(o,h,l,u,c,d,M.x,M.y)&&Vt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==i&&_!==a&&Ir(o,h,l,u,c,d,_.x,_.y)&&Vt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=x&&M.y>=m&&M.y<=g&&M!==i&&M!==a&&Ir(o,h,l,u,c,d,M.x,M.y)&&Vt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function op(r,e){let t=r;do{let n=t.prev,i=t.next.next;!or(n,i)&&Yd(n,t,t.next,i)&&ia(n,i)&&ia(i,n)&&(e.push(n.i,t.i,i.i),sa(t),sa(t.next),t=r=i),t=t.next}while(t!==r);return _s(t)}function lp(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&xp(a,o)){let l=Zd(a,o);a=_s(a,a.next),l=_s(l,l.next),na(a,e,t,n,i,s,0),na(l,e,t,n,i,s,0);return}o=o.next}a=a.next}while(a!==r)}function cp(r,e,t,n){let i=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*n,l=s<a-1?e[s+1]*n:r.length,c=Xd(r,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(gp(c))}i.sort(hp);for(let s=0;s<i.length;s++)t=up(i[s],t);return t}function hp(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function up(r,e){let t=dp(r,e);if(!t)return e;let n=Zd(t,r);return _s(n,n.next),_s(t,t.next)}function dp(r,e){let t=e,n=r.x,i=r.y,s=-1/0,a;if(or(r,t))return t;do{if(or(r,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&qd(i<c?n:s,i,l,c,i<c?s:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);ia(t,r)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&fp(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function fp(r,e){return Vt(r.prev,r,e.prev)<0&&Vt(e.next,r,r.next)<0}function pp(r,e,t,n){let i=r;do i.z===0&&(i.z=eh(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,mp(i)}function mp(r){let e,t=1;do{let n=r,i;r=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=a}s.nextZ=null,t*=2}while(e>1);return r}function eh(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function gp(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function qd(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function Ir(r,e,t,n,i,s,a,o){return!(r===a&&e===o)&&qd(r,e,t,n,i,s,a,o)}function xp(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!yp(r,e)&&(ia(r,e)&&ia(e,r)&&vp(r,e)&&(Vt(r.prev,r,e.prev)||Vt(r,e.prev,e))||or(r,e)&&Vt(r.prev,r,r.next)>0&&Vt(e.prev,e,e.next)>0)}function Vt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function or(r,e){return r.x===e.x&&r.y===e.y}function Yd(r,e,t,n){let i=_o(Vt(r,e,t)),s=_o(Vt(r,e,n)),a=_o(Vt(t,n,r)),o=_o(Vt(t,n,e));return!!(i!==s&&a!==o||i===0&&vo(r,t,e)||s===0&&vo(r,n,e)||a===0&&vo(t,r,n)||o===0&&vo(t,e,n))}function vo(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function _o(r){return r>0?1:r<0?-1:0}function yp(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&Yd(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function ia(r,e){return Vt(r.prev,r,r.next)<0?Vt(r,e,r.next)>=0&&Vt(r,r.prev,e)>=0:Vt(r,e,r.prev)<0||Vt(r,r.next,e)<0}function vp(r,e){let t=r,n=!1,i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function Zd(r,e){let t=th(r.i,r.x,r.y),n=th(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function ed(r,e,t,n){let i=th(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function sa(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function th(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _p(r,e,t,n){let i=0;for(let s=e,a=t-n;s<t;s+=n)i+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return i}var nh=class{static triangulate(e,t,n=2){return sp(e,t,n)}},fs=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];td(e),nd(n,e);let a=e.length;t.forEach(td);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,nd(n,t[l]);let o=nh.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function td(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function nd(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var ra=class r extends Ct{constructor(e=new ar([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new at(i,3)),this.setAttribute("uv",new at(s,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Mp,_,M=!1,w,E,y,S;if(p){_=p.getSpacedPoints(h),M=!0,d=!1;let oe=p.isCatmullRomCurve3?p.closed:!1;w=p.computeFrenetFrames(h,oe),E=new L,y=new L,S=new L}d||(g=0,f=0,m=0,x=0);let P=o.extractPoints(c),C=P.shape,N=P.holes;if(!fs.isClockWise(C)){C=C.reverse();for(let oe=0,ye=N.length;oe<ye;oe++){let ve=N[oe];fs.isClockWise(ve)&&(N[oe]=ve.reverse())}}function z(oe){let ve=10000000000000001e-36,$=oe[0];for(let Q=1;Q<=oe.length;Q++){let _e=Q%oe.length,G=oe[_e],ee=G.x-$.x,ge=G.y-$.y,Ue=ee*ee+ge*ge,V=Math.max(Math.abs(G.x),Math.abs(G.y),Math.abs($.x),Math.abs($.y)),ot=ve*V*V;if(Ue<=ot){oe.splice(_e,1),Q--;continue}$=G}}z(C),N.forEach(z);let I=N.length,q=C;for(let oe=0;oe<I;oe++){let ye=N[oe];C=C.concat(ye)}function Y(oe,ye,ve){return ye||nt("ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(ye,ve)}let B=C.length;function ie(oe,ye,ve){let $,Q,_e,G=oe.x-ye.x,ee=oe.y-ye.y,ge=ve.x-oe.x,Ue=ve.y-oe.y,V=G*G+ee*ee,ot=G*Ue-ee*ge;if(Math.abs(ot)>Number.EPSILON){let et=Math.sqrt(V),St=Math.sqrt(ge*ge+Ue*Ue),Se=ye.x-ee/et,Mt=ye.y+G/et,qe=ve.x-Ue/St,je=ve.y+ge/St,D=((qe-Se)*Ue-(je-Mt)*ge)/(G*Ue-ee*ge);$=Se+G*D-oe.x,Q=Mt+ee*D-oe.y;let T=$*$+Q*Q;if(T<=2)return new fe($,Q);_e=Math.sqrt(T/2)}else{let et=!1;G>Number.EPSILON?ge>Number.EPSILON&&(et=!0):G<-Number.EPSILON?ge<-Number.EPSILON&&(et=!0):Math.sign(ee)===Math.sign(Ue)&&(et=!0),et?($=-ee,Q=G,_e=Math.sqrt(V)):($=G,Q=ee,_e=Math.sqrt(V/2))}return new fe($/_e,Q/_e)}let U=[];for(let oe=0,ye=q.length,ve=ye-1,$=oe+1;oe<ye;oe++,ve++,$++)ve===ye&&(ve=0),$===ye&&($=0),U[oe]=ie(q[oe],q[ve],q[$]);let k=[],b,F=U.concat();for(let oe=0,ye=I;oe<ye;oe++){let ve=N[oe];b=[];for(let $=0,Q=ve.length,_e=Q-1,G=$+1;$<Q;$++,_e++,G++)_e===Q&&(_e=0),G===Q&&(G=0),b[$]=ie(ve[$],ve[_e],ve[G]);k.push(b),F=F.concat(b)}let H;if(g===0)H=fs.triangulateShape(q,N);else{let oe=[],ye=[];for(let ve=0;ve<g;ve++){let $=ve/g,Q=f*Math.cos($*Math.PI/2),_e=m*Math.sin($*Math.PI/2)+x;for(let G=0,ee=q.length;G<ee;G++){let ge=Y(q[G],U[G],_e);he(ge.x,ge.y,-Q),$===0&&oe.push(ge)}for(let G=0,ee=I;G<ee;G++){let ge=N[G];b=k[G];let Ue=[];for(let V=0,ot=ge.length;V<ot;V++){let et=Y(ge[V],b[V],_e);he(et.x,et.y,-Q),$===0&&Ue.push(et)}$===0&&ye.push(Ue)}}H=fs.triangulateShape(oe,ye)}let O=H.length,Z=m+x;for(let oe=0;oe<B;oe++){let ye=d?Y(C[oe],F[oe],Z):C[oe];M?(y.copy(w.normals[0]).multiplyScalar(ye.x),E.copy(w.binormals[0]).multiplyScalar(ye.y),S.copy(_[0]).add(y).add(E),he(S.x,S.y,S.z)):he(ye.x,ye.y,0)}for(let oe=1;oe<=h;oe++)for(let ye=0;ye<B;ye++){let ve=d?Y(C[ye],F[ye],Z):C[ye];M?(y.copy(w.normals[oe]).multiplyScalar(ve.x),E.copy(w.binormals[oe]).multiplyScalar(ve.y),S.copy(_[oe]).add(y).add(E),he(S.x,S.y,S.z)):he(ve.x,ve.y,u/h*oe)}for(let oe=g-1;oe>=0;oe--){let ye=oe/g,ve=f*Math.cos(ye*Math.PI/2),$=m*Math.sin(ye*Math.PI/2)+x;for(let Q=0,_e=q.length;Q<_e;Q++){let G=Y(q[Q],U[Q],$);he(G.x,G.y,u+ve)}for(let Q=0,_e=N.length;Q<_e;Q++){let G=N[Q];b=k[Q];for(let ee=0,ge=G.length;ee<ge;ee++){let Ue=Y(G[ee],b[ee],$);M?he(Ue.x,Ue.y+_[h-1].y,_[h-1].x+ve):he(Ue.x,Ue.y,u+ve)}}}se(),pe();function se(){let oe=i.length/3;if(d){let ye=0,ve=B*ye;for(let $=0;$<O;$++){let Q=H[$];Ce(Q[2]+ve,Q[1]+ve,Q[0]+ve)}ye=h+g*2,ve=B*ye;for(let $=0;$<O;$++){let Q=H[$];Ce(Q[0]+ve,Q[1]+ve,Q[2]+ve)}}else{for(let ye=0;ye<O;ye++){let ve=H[ye];Ce(ve[2],ve[1],ve[0])}for(let ye=0;ye<O;ye++){let ve=H[ye];Ce(ve[0]+B*h,ve[1]+B*h,ve[2]+B*h)}}n.addGroup(oe,i.length/3-oe,0)}function pe(){let oe=i.length/3,ye=0;le(q,ye),ye+=q.length;for(let ve=0,$=N.length;ve<$;ve++){let Q=N[ve];le(Q,ye),ye+=Q.length}n.addGroup(oe,i.length/3-oe,1)}function le(oe,ye){let ve=oe.length;for(;--ve>=0;){let $=ve,Q=ve-1;Q<0&&(Q=oe.length-1);for(let _e=0,G=h+g*2;_e<G;_e++){let ee=B*_e,ge=B*(_e+1),Ue=ye+$+ee,V=ye+Q+ee,ot=ye+Q+ge,et=ye+$+ge;Te(Ue,V,ot,et)}}}function he(oe,ye,ve){l.push(oe),l.push(ye),l.push(ve)}function Ce(oe,ye,ve){ze(oe),ze(ye),ze(ve);let $=i.length/3,Q=v.generateTopUV(n,i,$-3,$-2,$-1);tt(Q[0]),tt(Q[1]),tt(Q[2])}function Te(oe,ye,ve,$){ze(oe),ze(ye),ze($),ze(ye),ze(ve),ze($);let Q=i.length/3,_e=v.generateSideWallUV(n,i,Q-6,Q-3,Q-2,Q-1);tt(_e[0]),tt(_e[1]),tt(_e[3]),tt(_e[1]),tt(_e[2]),tt(_e[3])}function ze(oe){i.push(l[oe*3+0]),i.push(l[oe*3+1]),i.push(l[oe*3+2])}function tt(oe){s.push(oe.x),s.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return bp(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Xo[i.type]().fromJSON(i)),new r(n,e.options)}},Mp={generateTopUV:function(r,e,t,n,i){let s=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new fe(s,a),new fe(o,l),new fe(c,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],m=e[i*3+2],x=e[s*3],g=e[s*3+1],p=e[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new fe(a,1-l),new fe(c,1-u),new fe(d,1-m),new fe(x,1-p)]:[new fe(o,1-l),new fe(h,1-u),new fe(f,1-m),new fe(g,1-p)]}};function bp(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var vt=class r extends Ct{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let v=p*d-a;for(let _=0;_<c;_++){let M=_*u-s;m.push(M,-v,0),x.push(0,0,1),g.push(_/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let _=v+c*p,M=v+c*(p+1),w=v+1+c*(p+1),E=v+1+c*p;f.push(_,M,E),f.push(M,w,E)}this.setIndex(f),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Di=class r extends Ct{constructor(e=.5,t=1,n=32,i=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/i,f=new L,m=new fe;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let p=s+g/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let x=0;x<i;x++){let g=x*(n+1);for(let p=0;p<n;p++){let v=p+g,_=v,M=v+n+1,w=v+n+2,E=v+1;o.push(_,M,E),o.push(M,w,E)}}this.setIndex(o),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ft=class r extends Ct{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new L,d=new L,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let v=[],_=p/n,M=a+_*o,w=e*Math.cos(M),E=Math.sqrt(e*e-w*w),y=0;p===0&&a===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){let P=S/t,C=i+P*s;u.x=-E*Math.cos(C),u.y=w,u.z=E*Math.sin(C),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(P+y,1-_),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let _=h[p][v+1],M=h[p][v],w=h[p+1][v],E=h[p+1][v+1];(p!==0||a>0)&&f.push(_,M,E),(p!==n-1||l<Math.PI)&&f.push(M,w,E)}this.setIndex(f),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Pt=class r extends Ct{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],d=new L,f=new L,m=new L;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let p=0;p<=i;p++){let v=p/i*s;f.x=(e+t*Math.cos(g))*Math.cos(v),f.y=(e+t*Math.cos(g))*Math.sin(v),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(p/i),u.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=i;g++){let p=(i+1)*x+g-1,v=(i+1)*(x-1)+g-1,_=(i+1)*(x-1)+g,M=(i+1)*x+g;l.push(p,v,M),l.push(v,_,M)}this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var aa=class r extends Ct{constructor(e=new Qr(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,c=new fe,h=new L,u=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(f,2));function x(){for(let _=0;_<t;_++)g(_);g(s===!1?t:0),v(),p()}function g(_){h=e.getPointAt(_/t,h);let M=a.normals[_],w=a.binormals[_];for(let E=0;E<=i;E++){let y=E/i*Math.PI*2,S=Math.sin(y),P=-Math.cos(y);l.x=P*M.x+S*w.x,l.y=P*M.y+S*w.y,l.z=P*M.z+S*w.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let _=1;_<=t;_++)for(let M=1;M<=i;M++){let w=(i+1)*(_-1)+(M-1),E=(i+1)*_+(M-1),y=(i+1)*_+M,S=(i+1)*(_-1)+M;m.push(w,E,S),m.push(E,y,S)}}function v(){for(let _=0;_<=t;_++)for(let M=0;M<=i;M++)c.x=_/t,c.y=M/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Xo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function As(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];if(id(i))i.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(id(i[0])){let s=[];for(let a=0,o=i.length;a<o;a++)s[a]=i[a].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function xn(r){let e={};for(let t=0;t<r.length;t++){let n=As(r[t]);for(let i in n)e[i]=n[i]}return e}function id(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Sp(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Lh(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var En={clone:As,merge:xn},Ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wt=class extends Gn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ep,this.fragmentShader=wp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=As(e.uniforms),this.uniformsGroups=Sp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ve().setHex(i.value);break;case"v2":this.uniforms[n].value=new fe().fromArray(i.value);break;case"v3":this.uniforms[n].value=new L().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ht().fromArray(i.value);break;case"m3":this.uniforms[n].value=new it().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ut().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},lr=class extends wt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xe=class extends Gn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ra,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},on=class extends Xe{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ft(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ps('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ps('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var oa=class extends Gn{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ra,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var Yo=class extends Gn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zo=class extends Gn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xs(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Mo(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var $i=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$o=class extends $i{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kc,endingEnd:Kc}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jc:s=e,o=2*t-n;break;case jc:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Jc:a=e,l=2*n-t;break;case jc:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,v=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,_=(-1-f)*g+(1.5+f)*x+.5*m,M=f*g-f*x;for(let w=0;w!==o;++w)s[w]=p*a[h+w]+v*a[c+w]+_*a[l+w]+M*a[u+w];return s}},Ko=class extends $i{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},Jo=class extends $i{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},jo=class extends $i{interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-t)/(i-t),x=1-m;for(let g=0;g!==o;++g)s[g]=a[c+g]*x+a[l+g]*m;return s}let d=o*2,f=e-1;for(let m=0;m!==o;++m){let x=a[c+m],g=a[l+m],p=f*d+m*2,v=u[p],_=u[p+1],M=e*d+m*2,w=h[M],E=h[M+1],y=Ap(n,t,v,w,i);s[m]=$d(y,x,_,E,g)}return s}};function $d(r,e,t,n,i){let s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*n+r*r*r*i}function Tp(r,e,t,n,i){let s=1-r;return 3*s*s*(t-e)+6*s*r*(n-t)+3*r*r*(i-n)}function Ap(r,e,t,n,i){let s=(r-e)/(i-e);for(let a=0;a<8;a++){let o=$d(s,e,t,n,i)-r;if(Math.abs(o)<1e-10)break;let l=Tp(s,e,t,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Un=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xs(t,this.TimeBufferType),this.values=Xs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Xs(e.times,Array),values:Xs(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Mo(e.settings)&&(n.settings={inTangents:Xs(e.settings.inTangents,Array),outTangents:Xs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new jo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Or:t=this.InterpolantFactoryMethodDiscrete;break;case No:t=this.InterpolantFactoryMethodLinear;break;case Eo:t=this.InterpolantFactoryMethodSmooth;break;case $c:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Or;case this.InterpolantFactoryMethodLinear:return No;case this.InterpolantFactoryMethodSmooth:return Eo;case this.InterpolantFactoryMethodBezier:return $c}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Mo(this.settings)&&(sd(this.settings.inTangents,e),sd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Mo(this.settings)&&(rd(this.settings.inTangents,e),rd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(nt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){nt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){nt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&x0(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){nt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Eo,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[d+m]||x!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Mo(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function sd(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]+=e}function rd(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]*=e}Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=No;var Ki=class extends Un{constructor(e,t,n){super(e,t,n)}};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Or;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends Un{constructor(e,t,n,i){super(e,t,n,i)}};Qo.prototype.ValueTypeName="color";var el=class extends Un{constructor(e,t,n,i){super(e,t,n,i)}};el.prototype.ValueTypeName="number";var tl=class extends $i{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ln.slerpFlat(s,0,a,c-o,a,c,l);return s}},la=class extends Un{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new tl(this.times,this.values,this.getValueSize(),e)}};la.prototype.ValueTypeName="quaternion";la.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends Un{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Or;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends Un{constructor(e,t,n,i){super(e,t,n,i)}};nl.prototype.ValueTypeName="vector";var il=class{constructor(e,t,n){let i=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Kd=new il,sl=class{constructor(e){this.manager=e!==void 0?e:Kd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};sl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ms=class extends Lt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},bs=class extends Ms{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Zc=new ut,ad=new L,od=new L,cr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zi,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ad.setFromMatrixPosition(e.matrixWorld),t.position.copy(ad),od.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(od),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Zc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Zc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=i?i.z/s.x:1,o=i?i.w/s.y:1,l=i?i.x/s.x:0,c=i?i.y/s.y:0;e.coordinateSystem===Ks||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Zc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},bo=new L,So=new Ln,ui=new L,ca=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bo,So,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bo,So,ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(bo,So,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bo,So,ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Vi=new L,ld=new fe,cd=new fe,an=class extends ca{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ms*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Dr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ms*2*Math.atan(Math.tan(Dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z)}getViewSize(e,t){return this.getViewBounds(e,ld,cd),t.subVectors(cd,ld)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Dr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ih=class extends cr{constructor(){super(new an(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ms*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},si=class extends Ms{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new ih}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},sh=class extends cr{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0}},Sn=class extends Ms{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new sh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ss=class extends ca{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rh=class extends cr{constructor(){super(new Ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ji=class extends Ms{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new rh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var qs=-90,Ys=1,hr=class extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new an(qs,Ys,e,t);i.layers=this.layers,this.add(i);let s=new an(qs,Ys,e,t);s.layers=this.layers,this.add(s);let a=new an(qs,Ys,e,t);a.layers=this.layers,this.add(a);let o=new an(qs,Ys,e,t);o.layers=this.layers,this.add(o);let l=new an(qs,Ys,e,t);l.layers=this.layers,this.add(l);let c=new an(qs,Ys,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},rl=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ha=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Rp.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Rp(){this._document.hidden===!1&&this.reset()}var Nh="\\[\\]\\.:\\/",Cp=new RegExp("["+Nh+"]","g"),Uh="[^"+Nh+"]",Pp="[^"+Nh.replace("\\.","")+"]",Ip=/((?:WC+[\/:])*)/.source.replace("WC",Uh),Dp=/(WCOD+)?/.source.replace("WCOD",Pp),Lp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uh),Np=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uh),Up=new RegExp("^"+Ip+Dp+Lp+Np+"$"),Op=["material","materials","bones","map"],ah=class{constructor(e,t,n){let i=n||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},zt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cp,"")}static parseTrackName(e){let t=Up.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Op.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;nt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=ah;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $y=new Float32Array(1);var hd=new ut,ua=class{constructor(e,t,n=0,i=1/0){this.ray=new ys(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Qs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):nt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return hd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hd),this}intersectObject(e,t=!0,n=[]){return oh(e,this,n,t),n.sort(ud),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)oh(e[i],this,n,t);return n.sort(ud),n}};function ud(r,e){return r.distance-e.distance}function oh(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let a=0,o=s.length;a<o;a++)oh(s[a],e,t,!0)}}var Hh=class Hh{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}};Hh.prototype.isMatrix2=!0;var lh=Hh;function Oh(r,e,t,n){let i=Fp(n);switch(t){case _h:return r*e;case bh:return r*e/i.components*i.byteLength;case ml:return r*e/i.components*i.byteLength;case ts:return r*e*2/i.components*i.byteLength;case gl:return r*e*2/i.components*i.byteLength;case Mh:return r*e*3/i.components*i.byteLength;case On:return r*e*4/i.components*i.byteLength;case xl:return r*e*4/i.components*i.byteLength;case ba:case Sa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Ea:case wa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case vl:case Ml:return Math.max(r,16)*Math.max(e,8)/4;case yl:case _l:return Math.max(r,8)*Math.max(e,8)/2;case bl:case Sl:case wl:case Tl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case El:case Ta:case Al:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Il:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Ol:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case kl:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case zl:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Bl:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Hl:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Gl:case Vl:case Wl:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Xl:case ql:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Aa:case Yl:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Fp(r){switch(r){case gn:case gh:return{byteLength:1,components:1};case fr:case xh:case Jt:return{byteLength:2,components:1};case fl:case pl:return{byteLength:2,components:4};case ri:case dl:case ai:return{byteLength:4,components:1};case yh:case vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function vf(){let r=null,e=!1,t=null,n=null;function i(s,a){n=r.requestAnimationFrame(i),t(s,a)}return{start:function(){e!==!0&&t!==null&&r!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Vp(r){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(r.bindBuffer(c,o),u.length===0)r.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}var Wp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xp=`#ifdef USE_ALPHAHASH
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
#endif`,qp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$p=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kp=`#ifdef USE_AOMAP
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
#endif`,Jp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jp=`#ifdef USE_BATCHING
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
#endif`,Qp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,im=`#ifdef USE_IRIDESCENCE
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
#endif`,sm=`#ifdef USE_BUMPMAP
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
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,fm=`#define PI 3.141592653589793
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
} // validated`,pm=`vec3 transformedNormal = objectNormal;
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
#endif`,mm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ym=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vm="gl_FragColor = linearToOutputTexel( gl_FragColor );",_m=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mm=`#ifdef USE_ENVMAP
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
#endif`,bm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Sm=`#ifdef USE_ENVMAP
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
#endif`,Em=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wm=`#ifdef USE_ENVMAP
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
#endif`,Tm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Am=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pm=`#ifdef USE_GRADIENTMAP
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
}`,Im=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Um=`#ifdef USE_ENVMAP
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
#endif`,Om=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,km=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bm=`PhysicalMaterial material;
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
#endif`,Hm=`uniform sampler2D dfgLUT;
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
}`,Gm=`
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
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Km=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qm=`#if defined( USE_POINTS_UV )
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
#endif`,eg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ng=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ig=`#if defined( USE_MORPHCOLORS )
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
#endif`,sg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rg=`#ifdef USE_MORPHTARGETS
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
#endif`,ag=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,og=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ug=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dg=`#ifdef USE_NORMALMAP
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
#endif`,fg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_g=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Eg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ag=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rg=`float getShadowMask() {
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
}`,Cg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pg=`#ifdef USE_SKINNING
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
#endif`,Ig=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dg=`#ifdef USE_SKINNING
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
#endif`,Lg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ng=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ug=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Og=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fg=`#ifdef USE_TRANSMISSION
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
#endif`,kg=`#ifdef USE_TRANSMISSION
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
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wg=`uniform sampler2D t2D;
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
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qg=`uniform float backgroundBlurriness;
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
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`#include <common>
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
}`,Kg=`#if DEPTH_PACKING == 3200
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
}`,Jg=`#define DISTANCE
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
}`,jg=`#define DISTANCE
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
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ex=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tx=`uniform float scale;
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
}`,nx=`uniform vec3 diffuse;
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
}`,ix=`#include <common>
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
}`,sx=`uniform vec3 diffuse;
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
}`,rx=`#define LAMBERT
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
}`,ax=`#define LAMBERT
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
}`,ox=`#define MATCAP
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
}`,lx=`#define MATCAP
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
}`,cx=`#define NORMAL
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
}`,hx=`#define NORMAL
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
}`,ux=`#define PHONG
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
}`,dx=`#define PHONG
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
}`,fx=`#define STANDARD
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
}`,px=`#define STANDARD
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
}`,mx=`#define TOON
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
}`,gx=`#define TOON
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
}`,xx=`uniform float size;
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
}`,yx=`uniform vec3 diffuse;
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
}`,vx=`#include <common>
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
}`,_x=`uniform vec3 color;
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
}`,Mx=`uniform float rotation;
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
}`,bx=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:Wp,alphahash_pars_fragment:Xp,alphamap_fragment:qp,alphamap_pars_fragment:Yp,alphatest_fragment:Zp,alphatest_pars_fragment:$p,aomap_fragment:Kp,aomap_pars_fragment:Jp,batching_pars_vertex:jp,batching_vertex:Qp,begin_vertex:em,beginnormal_vertex:tm,bsdfs:nm,iridescence_fragment:im,bumpmap_pars_fragment:sm,clipping_planes_fragment:rm,clipping_planes_pars_fragment:am,clipping_planes_pars_vertex:om,clipping_planes_vertex:lm,color_fragment:cm,color_pars_fragment:hm,color_pars_vertex:um,color_vertex:dm,common:fm,defaultnormal_vertex:pm,displacementmap_pars_vertex:mm,displacementmap_vertex:gm,emissivemap_fragment:xm,emissivemap_pars_fragment:ym,colorspace_fragment:vm,colorspace_pars_fragment:_m,envmap_fragment:Mm,envmap_common_pars_fragment:bm,envmap_pars_fragment:Sm,envmap_pars_vertex:Em,envmap_physical_pars_fragment:Um,envmap_vertex:wm,fog_vertex:Tm,fog_pars_vertex:Am,fog_fragment:Rm,fog_pars_fragment:Cm,gradientmap_pars_fragment:Pm,lightmap_pars_fragment:Im,lights_lambert_fragment:Dm,lights_lambert_pars_fragment:Lm,lights_pars_begin:Nm,lights_toon_fragment:Om,lights_toon_pars_fragment:Fm,lights_phong_fragment:km,lights_phong_pars_fragment:zm,lights_physical_fragment:Bm,lights_physical_pars_fragment:Hm,lights_fragment_begin:Gm,lights_fragment_maps:Vm,lights_fragment_end:Wm,lightprobes_pars_fragment:Xm,logdepthbuf_fragment:qm,logdepthbuf_pars_fragment:Ym,logdepthbuf_pars_vertex:Zm,logdepthbuf_vertex:$m,map_fragment:Km,map_pars_fragment:Jm,map_particle_fragment:jm,map_particle_pars_fragment:Qm,metalnessmap_fragment:eg,metalnessmap_pars_fragment:tg,morphinstance_vertex:ng,morphcolor_vertex:ig,morphnormal_vertex:sg,morphtarget_pars_vertex:rg,morphtarget_vertex:ag,normal_fragment_begin:og,normal_fragment_maps:lg,normal_pars_fragment:cg,normal_pars_vertex:hg,normal_vertex:ug,normalmap_pars_fragment:dg,clearcoat_normal_fragment_begin:fg,clearcoat_normal_fragment_maps:pg,clearcoat_pars_fragment:mg,iridescence_pars_fragment:gg,opaque_fragment:xg,packing:yg,premultiplied_alpha_fragment:vg,project_vertex:_g,dithering_fragment:Mg,dithering_pars_fragment:bg,roughnessmap_fragment:Sg,roughnessmap_pars_fragment:Eg,shadowmap_pars_fragment:wg,shadowmap_pars_vertex:Tg,shadowmap_vertex:Ag,shadowmask_pars_fragment:Rg,skinbase_vertex:Cg,skinning_pars_vertex:Pg,skinning_vertex:Ig,skinnormal_vertex:Dg,specularmap_fragment:Lg,specularmap_pars_fragment:Ng,tonemapping_fragment:Ug,tonemapping_pars_fragment:Og,transmission_fragment:Fg,transmission_pars_fragment:kg,uv_pars_fragment:zg,uv_pars_vertex:Bg,uv_vertex:Hg,worldpos_vertex:Gg,background_vert:Vg,background_frag:Wg,backgroundCube_vert:Xg,backgroundCube_frag:qg,cube_vert:Yg,cube_frag:Zg,depth_vert:$g,depth_frag:Kg,distance_vert:Jg,distance_frag:jg,equirect_vert:Qg,equirect_frag:ex,linedashed_vert:tx,linedashed_frag:nx,meshbasic_vert:ix,meshbasic_frag:sx,meshlambert_vert:rx,meshlambert_frag:ax,meshmatcap_vert:ox,meshmatcap_frag:lx,meshnormal_vert:cx,meshnormal_frag:hx,meshphong_vert:ux,meshphong_frag:dx,meshphysical_vert:fx,meshphysical_frag:px,meshtoon_vert:mx,meshtoon_frag:gx,points_vert:xx,points_frag:yx,shadow_vert:vx,shadow_frag:_x,sprite_vert:Mx,sprite_frag:bx},Ne={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},gi={basic:{uniforms:xn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:xn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:xn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:xn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:xn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Ve(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:xn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:xn([Ne.points,Ne.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:xn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:xn([Ne.common,Ne.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:xn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:xn([Ne.sprite,Ne.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:xn([Ne.common,Ne.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:xn([Ne.lights,Ne.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};gi.physical={uniforms:xn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var $l={r:0,b:0,g:0},Sx=new ut,_f=new it;_f.set(-1,0,0,0,1,0,0,0,1);function Ex(r,e,t,n,i,s){let a=new Ve(0),o=i===!0?0:1,l,c,h=null,u=0,d=null;function f(v){let _=v.isScene===!0?v.background:null;if(_&&_.isTexture){let M=v.backgroundBlurriness>0;_=e.get(_,M)}return _}function m(v){let _=!1,M=f(v);M===null?g(a,o):M&&M.isColor&&(g(M,1),_=!0);let w=r.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function x(v,_){let M=f(_);M&&M.isCubeTexture?(c===void 0&&(c=new me(new Je(1,1,1),new wt({name:"BackgroundCubeMaterial",uniforms:As(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Sx.makeRotationFromEuler(_.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_f),c.material.toneMapped=gt.getTransfer(M.colorSpace)!==Tt,(h!==M||u!==M.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,d=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new me(new vt(2,2),new wt({name:"BackgroundMaterial",uniforms:As(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=gt.getTransfer(M.colorSpace)!==Tt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,d=r.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,_){v.getRGB($l,Lh(r)),t.buffers.color.setClear($l.r,$l.g,$l.b,_,s)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),o=_,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,g(a,o)},render:m,addToRenderList:x,dispose:p}}function wx(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,a=!1;function o(N,R,z,I,q){let Y=!1,B=u(N,I,z,R);s!==B&&(s=B,c(s.object)),Y=f(N,I,z,q),Y&&m(N,I,z,q),q!==null&&e.update(q,r.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,M(N,R,z,I),q!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return r.createVertexArray()}function c(N){return r.bindVertexArray(N)}function h(N){return r.deleteVertexArray(N)}function u(N,R,z,I){let q=I.wireframe===!0,Y=n[R.id];Y===void 0&&(Y={},n[R.id]=Y);let B=N.isInstancedMesh===!0?N.id:0,ie=Y[B];ie===void 0&&(ie={},Y[B]=ie);let U=ie[z.id];U===void 0&&(U={},ie[z.id]=U);let k=U[q];return k===void 0&&(k=d(l()),U[q]=k),k}function d(N){let R=[],z=[],I=[];for(let q=0;q<t;q++)R[q]=0,z[q]=0,I[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:z,attributeDivisors:I,object:N,attributes:{},index:null}}function f(N,R,z,I){let q=s.attributes,Y=R.attributes,B=0,ie=z.getAttributes();for(let U in ie)if(ie[U].location>=0){let b=q[U],F=Y[U];if(F===void 0&&(U==="instanceMatrix"&&N.instanceMatrix&&(F=N.instanceMatrix),U==="instanceColor"&&N.instanceColor&&(F=N.instanceColor)),b===void 0||b.attribute!==F||F&&b.data!==F.data)return!0;B++}return s.attributesNum!==B||s.index!==I}function m(N,R,z,I){let q={},Y=R.attributes,B=0,ie=z.getAttributes();for(let U in ie)if(ie[U].location>=0){let b=Y[U];b===void 0&&(U==="instanceMatrix"&&N.instanceMatrix&&(b=N.instanceMatrix),U==="instanceColor"&&N.instanceColor&&(b=N.instanceColor));let F={};F.attribute=b,b&&b.data&&(F.data=b.data),q[U]=F,B++}s.attributes=q,s.attributesNum=B,s.index=I}function x(){let N=s.newAttributes;for(let R=0,z=N.length;R<z;R++)N[R]=0}function g(N){p(N,0)}function p(N,R){let z=s.newAttributes,I=s.enabledAttributes,q=s.attributeDivisors;z[N]=1,I[N]===0&&(r.enableVertexAttribArray(N),I[N]=1),q[N]!==R&&(r.vertexAttribDivisor(N,R),q[N]=R)}function v(){let N=s.newAttributes,R=s.enabledAttributes;for(let z=0,I=R.length;z<I;z++)R[z]!==N[z]&&(r.disableVertexAttribArray(z),R[z]=0)}function _(N,R,z,I,q,Y,B){B===!0?r.vertexAttribIPointer(N,R,z,q,Y):r.vertexAttribPointer(N,R,z,I,q,Y)}function M(N,R,z,I){x();let q=I.attributes,Y=z.getAttributes(),B=R.defaultAttributeValues;for(let ie in Y){let U=Y[ie];if(U.location>=0){let k=q[ie];if(k===void 0&&(ie==="instanceMatrix"&&N.instanceMatrix&&(k=N.instanceMatrix),ie==="instanceColor"&&N.instanceColor&&(k=N.instanceColor)),k!==void 0){let b=k.normalized,F=k.itemSize,H=e.get(k);if(H===void 0)continue;let O=H.buffer,Z=H.type,se=H.bytesPerElement,pe=Z===r.INT||Z===r.UNSIGNED_INT||k.gpuType===dl;if(k.isInterleavedBufferAttribute){let le=k.data,he=le.isInterleavedBuffer===!0?le.stride:le.itemSize,Ce=k.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let Te=0;Te<U.locationSize;Te++)p(U.location+Te,le.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Te=0;Te<U.locationSize;Te++)g(U.location+Te);r.bindBuffer(r.ARRAY_BUFFER,O);for(let Te=0;Te<U.locationSize;Te++)_(U.location+Te,F/U.locationSize,Z,b,he*se,(Ce+F/U.locationSize*Te)*se,pe)}else{if(k.isInstancedBufferAttribute){for(let le=0;le<U.locationSize;le++)p(U.location+le,k.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let le=0;le<U.locationSize;le++)g(U.location+le);r.bindBuffer(r.ARRAY_BUFFER,O);for(let le=0;le<U.locationSize;le++)_(U.location+le,F/U.locationSize,Z,b,F*se,F/U.locationSize*le*se,pe)}}else if(B!==void 0){let b=B[ie];if(b!==void 0)switch(b.length){case 2:r.vertexAttrib2fv(U.location,b);break;case 3:r.vertexAttrib3fv(U.location,b);break;case 4:r.vertexAttrib4fv(U.location,b);break;default:r.vertexAttrib1fv(U.location,b)}}}}v()}function w(){P();for(let N in n){let R=n[N];for(let z in R){let I=R[z];for(let q in I){let Y=I[q];for(let B in Y)h(Y[B].object),delete Y[B];delete I[q]}}delete n[N]}}function E(N){if(n[N.id]===void 0)return;let R=n[N.id];for(let z in R){let I=R[z];for(let q in I){let Y=I[q];for(let B in Y)h(Y[B].object),delete Y[B];delete I[q]}}delete n[N.id]}function y(N){for(let R in n){let z=n[R];for(let I in z){let q=z[I];if(q[N.id]===void 0)continue;let Y=q[N.id];for(let B in Y)h(Y[B].object),delete Y[B];delete q[N.id]}}}function S(N){for(let R in n){let z=n[R],I=N.isInstancedMesh===!0?N.id:0,q=z[I];if(q!==void 0){for(let Y in q){let B=q[Y];for(let ie in B)h(B[ie].object),delete B[ie];delete q[Y]}delete z[I],Object.keys(z).length===0&&delete n[R]}}}function P(){C(),a=!0,s!==i&&(s=i,c(s.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function Tx(r,e,t){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(r.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function Ax(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(y){return!(y!==On&&n.convert(y)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let S=y===Jt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==gn&&y!==ai&&!S&&n.convert(y)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Qe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),_=r.getParameter(r.MAX_VARYING_VECTORS),M=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=r.getParameter(r.MAX_SAMPLES),E=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:M,maxSamples:w,samples:E}}function Rx(r){let e=this,t=null,n=0,i=!1,s=!1,a=new ti,o=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=r.get(u);if(!i||m===null||m.length===0||s&&!g)s?h(null):c();else{let v=s?0:n,_=v*4,M=p.clippingState||null;l.value=M,M=h(m,d,_,f);for(let w=0;w!==_;++w)M[w]=t[w];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,M=f;_!==x;++_,M+=4)a.copy(u[_]).applyMatrix4(v,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var Ia=class extends qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Yr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Je(5,5,5),s=new wt({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:ln});s.uniforms.tEquirect.value=t;let a=new me(i,s),o=t.minFilter;return t.minFilter===Li&&(t.minFilter=_n),new hr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},Jd=256,Cx=3,Px=20,Mf=256,bf=16,Ix=3,Dx=new L,Lx=new Ve,mr=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new hr(1,10,null),this._boxMesh=new me(new Je(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:a=256,position:o=Dx}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Lx));let g=new hr(n,i,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ef(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Jd,Ch(e))}_fromTexture(e,t){e.mapping===Ts||e.mapping===dr?this._setSize(e.image.length===0?Jd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=jd(e,!1,!1),n=Math.log2(e)-Cx;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=jd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ts||e.mapping===dr?(this._cubemapMaterial===null&&(this._cubemapMaterial=ef()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Nx(),this._integrationMaterial=Ux());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/bf);for(let a=0;a<=n;a++){let o=r.lodToRoughness(a,n);if(a>n-Ix)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Mf*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ox());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(s,0,n)}};function jd(r,e,t){return new Ia(r,{minFilter:Li,generateMipmaps:e,type:Jt,colorSpace:Fr,depthBuffer:t})}function Da(r,e,t){return new wt({name:r,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:Zt,blending:ln,depthTest:!1,depthWrite:!1})}function Nx(){return Da("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Mf}u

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
	`)}function Ux(){return Da("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bf}},`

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
	`)}function Ox(){return Da("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Px}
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
	`)}function Qd(){return Da("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ef(){return Da("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Fx(r){let e=new WeakMap,t=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):s(d)}function s(d){if(d&&d.isTexture){let f=d.mapping;if(f===cl||f===hl)if(e.has(d)){let m=e.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let x=new Ia(m.height);return x.fromEquirectangularTexture(r,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===cl||f===hl,x=f===Ts||f===dr;if(m||x){let g=t.get(d),p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new mr(r)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return m&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new mr(r)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===cl?d.mapping=Ts:f===hl&&(d.mapping=dr),d}function l(d){let f=0,m=6;for(let x=0;x<m;x++)d[x]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function kx(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ps("WebGLRenderer: "+n+" extension not supported."),i}}}function zx(r,e,t,n){let i={},s=new WeakMap,a=new FinalizationRegistry(m=>delete i[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete i[m.id],a.unregister(m);let x=s.get(m);x&&(e.remove(x),s.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(m){let x=m.attributes;for(let g in x)e.update(x[g],r.ARRAY_BUFFER)}function u(m){let x=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let v=x!==null?x.array.length:g.array.length/3-1,_=g.count>=65535?Wr:Vr,M=new _(Math.ceil(v/3)*6,1),w=M.array;if(x!==null){let y=x.array;p=x.version;for(let S=0,P=0;S<v;S+=3){let C=y[S+0],N=y[S+1],R=y[S+2];w[P++]=C,w[P++]=N,w[P++]=N,w[P++]=R,w[P++]=R,w[P++]=C}}else{p=g.version;for(let y=0,S=0;y<v;y+=3){let P=y+0,C=y+1,N=y+2;w[S++]=P,w[S++]=C,w[S++]=C,w[S++]=N,w[S++]=N,w[S++]=P}}M.version=p;let E=s.get(m);E&&e.remove(E),s.set(m,M)}function d(m){let x=s.get(m);if(x){let g=m.index;g!==null&&x.version<g.version&&u(m)}else u(m);return s.get(m)}function f(){for(let m in i){let x=i[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Bx(r,e,t){let n;function i(u){n=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,d){r.drawElements(n,d,s,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(r.drawElementsInstanced(n,d,s,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,u,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];t.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Hx(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:nt("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Gx(r,e,t){let n=new WeakMap,i=new Ht;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let P=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;f===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let M=o.attributes.position.count*_,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let E=new Float32Array(M*w*4*u),y=new Hr(E,M,w,u);y.type=ai,y.needsUpdate=!0;let S=_*4;for(let C=0;C<u;C++){let N=g[C],R=p[C],z=v[C],I=M*w*4*C;for(let q=0;q<N.count;q++){let Y=q*S;f===!0&&(i.fromBufferAttribute(N,q),E[I+Y+0]=i.x,E[I+Y+1]=i.y,E[I+Y+2]=i.z,E[I+Y+3]=0),m===!0&&(i.fromBufferAttribute(R,q),E[I+Y+4]=i.x,E[I+Y+5]=i.y,E[I+Y+6]=i.z,E[I+Y+7]=0),x===!0&&(i.fromBufferAttribute(z,q),E[I+Y+8]=i.x,E[I+Y+9]=i.y,E[I+Y+10]=i.z,E[I+Y+11]=z.itemSize===4?i.w:1)}}d={count:u,texture:y,size:new fe(M,w)},n.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",m),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function Vx(r,e,t,n,i){let s=new WeakMap;function a(c){let h=i.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return d}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Wx={[ma]:"LINEAR_TONE_MAPPING",[ga]:"REINHARD_TONE_MAPPING",[xa]:"CINEON_TONE_MAPPING",[ws]:"ACES_FILMIC_TONE_MAPPING",[va]:"AGX_TONE_MAPPING",[_a]:"NEUTRAL_TONE_MAPPING",[ya]:"CUSTOM_TONE_MAPPING"};function Xx(r,e,t,n,i,s){let a=new qt(e,t,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ct;h.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new at([0,2,0,0,2,0],2));let u=new lr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new me(h,u),f=new Ss(-1,1,1,-1,0,1),m=null,x=null,g=!1,p,v=null,_=[],M=!1;this.setSize=function(w,E){a.setSize(w,E),o!==null&&o.setSize(w,E),l!==null&&l.setSize(w,E);for(let y=0;y<_.length;y++){let S=_[y];S.setSize&&S.setSize(w,E)}},this.setEffects=function(w){_=w,M=_.length>0&&_[0].isRenderPass===!0;let E=a.width,y=a.height;_.length>0&&o===null&&(o=new qt(E,y,{type:Jt,depthBuffer:!1,stencilBuffer:!1}),l=new qt(E,y,{type:Jt,depthBuffer:!1,stencilBuffer:!1}));let S=i===!0&&_.some(P=>P.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new ii(E,y),s===!0&&(c.format=oi,c.type=Ni)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let P=0;P<_.length;P++){let C=_[P];C.setSize&&C.setSize(E,y),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(w,E){if(g||w.toneMapping===pi&&_.length===0)return!1;if(v=E,E!==null){let y=E.width,S=E.height;(a.width!==y||a.height!==S)&&this.setSize(y,S)}return M===!1&&w.setRenderTarget(a),p=w.toneMapping,w.toneMapping=pi,!0},this.hasRenderPass=function(){return M},this.end=function(w,E){w.toneMapping=p,g=!0;let y=a,S=o;for(let P=0;P<_.length;P++){let C=_[P];C.enabled!==!1&&(C.render(w,S,y,E),C.needsSwap!==!1&&(y=S,S=S===o?l:o))}if(m!==w.outputColorSpace||x!==w.toneMapping){m=w.outputColorSpace,x=w.toneMapping,u.defines={},gt.getTransfer(m)===Tt&&(u.defines.SRGB_TRANSFER="");let P=Wx[x];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,w.setRenderTarget(v),w.render(d,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Sf=new Mn,Ef=new ii(1,1),wf=new Zr(1),Tf=new Hr,Af=new Fo,Rf=new Yr,tf=[],nf=[],sf=new Float32Array(16),rf=new Float32Array(9),af=new Float32Array(4);function gr(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=tf[i];if(s===void 0&&(s=new Float32Array(i),tf[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function jt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Qt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function jl(r,e){let t=nf[e];t===void 0&&(t=new Int32Array(e),nf[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function qx(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Yx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;r.uniform2fv(this.addr,e),Qt(t,e)}}function Zx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;r.uniform3fv(this.addr,e),Qt(t,e)}}function $x(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;r.uniform4fv(this.addr,e),Qt(t,e)}}function Kx(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;af.set(n),r.uniformMatrix2fv(this.addr,!1,af),Qt(t,n)}}function Jx(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;rf.set(n),r.uniformMatrix3fv(this.addr,!1,rf),Qt(t,n)}}function jx(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;sf.set(n),r.uniformMatrix4fv(this.addr,!1,sf),Qt(t,n)}}function Qx(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function e1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;r.uniform2iv(this.addr,e),Qt(t,e)}}function t1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;r.uniform3iv(this.addr,e),Qt(t,e)}}function n1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;r.uniform4iv(this.addr,e),Qt(t,e)}}function i1(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function s1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;r.uniform2uiv(this.addr,e),Qt(t,e)}}function r1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;r.uniform3uiv(this.addr,e),Qt(t,e)}}function a1(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;r.uniform4uiv(this.addr,e),Qt(t,e)}}function Ql(r){return r.version===0&&(r.compareFunction=wh,r.needsUpdate=!0),r}function o1(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=Ql(Ef):s=Sf,t.setTexture2D(e||s,i)}function l1(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Af,i)}function c1(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=Ql(wf):s=Rf,t.setTextureCube(e||s,i)}function h1(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Tf,i)}function u1(r){switch(r){case 5126:return qx;case 35664:return Yx;case 35665:return Zx;case 35666:return $x;case 35674:return Kx;case 35675:return Jx;case 35676:return jx;case 5124:case 35670:return Qx;case 35667:case 35671:return e1;case 35668:case 35672:return t1;case 35669:case 35673:return n1;case 5125:return i1;case 36294:return s1;case 36295:return r1;case 36296:return a1;case 35678:case 36198:case 36298:case 36306:case 35682:return o1;case 35679:case 36299:case 36307:return l1;case 35680:case 36300:case 36308:case 36293:return c1;case 36289:case 36303:case 36311:case 36292:return h1}}function d1(r,e){r.uniform1fv(this.addr,e)}function f1(r,e){let t=gr(e,this.size,2);r.uniform2fv(this.addr,t)}function p1(r,e){let t=gr(e,this.size,3);r.uniform3fv(this.addr,t)}function m1(r,e){let t=gr(e,this.size,4);r.uniform4fv(this.addr,t)}function g1(r,e){let t=gr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function x1(r,e){let t=gr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function y1(r,e){let t=gr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function v1(r,e){r.uniform1iv(this.addr,e)}function _1(r,e){r.uniform2iv(this.addr,e)}function M1(r,e){r.uniform3iv(this.addr,e)}function b1(r,e){r.uniform4iv(this.addr,e)}function S1(r,e){r.uniform1uiv(this.addr,e)}function E1(r,e){r.uniform2uiv(this.addr,e)}function w1(r,e){r.uniform3uiv(this.addr,e)}function T1(r,e){r.uniform4uiv(this.addr,e)}function A1(r,e,t){let n=this.cache,i=e.length,s=jl(t,i);jt(n,s)||(r.uniform1iv(this.addr,s),Qt(n,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=Ql(Ef):a=Sf;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,s[o])}function R1(r,e,t){let n=this.cache,i=e.length,s=jl(t,i);jt(n,s)||(r.uniform1iv(this.addr,s),Qt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Af,s[a])}function C1(r,e,t){let n=this.cache,i=e.length,s=jl(t,i);jt(n,s)||(r.uniform1iv(this.addr,s),Qt(n,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=Ql(wf):a=Rf;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,s[o])}function P1(r,e,t){let n=this.cache,i=e.length,s=jl(t,i);jt(n,s)||(r.uniform1iv(this.addr,s),Qt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Tf,s[a])}function I1(r){switch(r){case 5126:return d1;case 35664:return f1;case 35665:return p1;case 35666:return m1;case 35674:return g1;case 35675:return x1;case 35676:return y1;case 5124:case 35670:return v1;case 35667:case 35671:return _1;case 35668:case 35672:return M1;case 35669:case 35673:return b1;case 5125:return S1;case 36294:return E1;case 36295:return w1;case 36296:return T1;case 35678:case 36198:case 36298:case 36306:case 35682:return A1;case 35679:case 36299:case 36307:return R1;case 35680:case 36300:case 36308:case 36293:return C1;case 36289:case 36303:case 36311:case 36292:return P1}}var Wh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=u1(t.type)}},Xh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=I1(t.type)}},qh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},Gh=/(\w+)(\])?(\[|\.)?/g;function of(r,e){r.seq.push(e),r.map[e.id]=e}function D1(r,e,t){let n=r.name,i=n.length;for(Gh.lastIndex=0;;){let s=Gh.exec(n),a=Gh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){of(t,c===void 0?new Wh(o,r,e):new Xh(o,r,e));break}else{let u=t.map[o];u===void 0&&(u=new qh(o),of(t,u)),t=u}}}var pr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);D1(o,l,this)}let i=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):s.push(a);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function lf(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var L1=37297,N1=0;function U1(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var cf=new it;function O1(r){gt._getMatrix(cf,gt.workingColorSpace,r);let e=`mat3( ${cf.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(r)){case kr:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function hf(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+U1(r.getShaderSource(e),o)}else return s}function F1(r,e){let t=O1(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var k1={[ma]:"Linear",[ga]:"Reinhard",[xa]:"Cineon",[ws]:"ACESFilmic",[va]:"AgX",[_a]:"Neutral",[ya]:"Custom"};function z1(r,e){let t=k1[e];return t===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Kl=new L;function B1(){gt.getLuminanceCoefficients(Kl);let r=Kl.x.toFixed(4),e=Kl.y.toFixed(4),t=Kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function H1(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pa).join(`
`)}function G1(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function V1(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function Pa(r){return r!==""}function uf(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function df(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var W1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yh(r){return r.replace(W1,X1)}function X1(r,e){let t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yh(t)}var q1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ff(r){return r.replace(q1,Y1)}function Y1(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function pf(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}var Z1={[da]:"SHADOWMAP_TYPE_PCF",[ur]:"SHADOWMAP_TYPE_VSM"};function $1(r){return Z1[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var K1={[dr]:"ENVMAP_MODE_REFRACTION"};function J1(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":K1[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var j1={[ph]:"ENVMAP_BLENDING_MULTIPLY",[Rd]:"ENVMAP_BLENDING_MIX",[Cd]:"ENVMAP_BLENDING_ADD"};function Q1(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":j1[r.combine]||"ENVMAP_BLENDING_NONE"}function ey(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=$1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=J1(t),u=Q1(t),d=H1(t),f=G1(s),m=i.createProgram(),x,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Pa).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Pa).join(`
`),g.length>0&&(g+=`
`)):(x=[pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pa).join(`
`),g=[pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pi?"#define TONE_MAPPING":"",t.toneMapping!==pi?dt.tonemapping_pars_fragment:"",t.toneMapping!==pi?z1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,F1("linearToOutputTexel",t.outputColorSpace),B1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pa).join(`
`)),a=Yh(a),a=uf(a,t),a=df(a,t),o=Yh(o),o=uf(o,t),o=df(o,t),a=ff(a),o=ff(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=p+x+a,_=p+g+o,M=lf(i,i.VERTEX_SHADER,v),w=lf(i,i.FRAGMENT_SHADER,_);i.attachShader(m,M),i.attachShader(m,w),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function E(C){if(r.debug.checkShaderErrors){let N=i.getProgramInfoLog(m)||"",R=i.getShaderInfoLog(M)||"",z=i.getShaderInfoLog(w)||"",I=N.trim(),q=R.trim(),Y=z.trim(),B=!0,ie=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(B=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,m,M,w);else{let U=hf(i,M,"vertex"),k=hf(i,w,"fragment");nt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+U+`
`+k)}else I!==""?Qe("WebGLProgram: Program Info Log:",I):(q===""||Y==="")&&(ie=!1);ie&&(C.diagnostics={runnable:B,programLog:I,vertexShader:{log:q,prefix:x},fragmentShader:{log:Y,prefix:g}})}i.deleteShader(M),i.deleteShader(w),y=new pr(i,m),S=V1(i,m)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(m,L1)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=N1++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=w,this}var ty=0,Zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new $h(e),t.set(e,n)),n}},$h=class{constructor(e){this.id=ty++,this.code=e,this.usedTimes=0}};function ny(r){return r===ts||r===Ta||r===Aa}function iy(r,e,t,n,i,s){let a=new Qs,o=new Zh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,S,P,C,N,R){let z=C.fog,I=N.geometry,q=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,Y=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,B=e.get(y.envMap||q,Y),ie=d[y.type],U=n.precision;y.precision!==null&&(U=n.getMaxPrecision(y.precision),U!==y.precision&&Qe("WebGLProgram.getParameters:",y.precision,"not supported, using",U,"instead."));let k=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,b=k!==void 0?k.length:0,F=0;I.morphAttributes.position!==void 0&&(F=1),I.morphAttributes.normal!==void 0&&(F=2),I.morphAttributes.color!==void 0&&(F=3);let H,O,Z,se;if(ie){let Le=gi[ie];H=Le.vertexShader,O=Le.fragmentShader}else{H=y.vertexShader,O=y.fragmentShader;let Le=o.getVertexShaderStage(y),It=o.getFragmentShaderStage(y);o.update(y,Le,It),Z=Le.id,se=It.id}let pe=r.getRenderTarget(),le=r.state.buffers.depth.getReversed(),he=N.isInstancedMesh===!0,Ce=N.isBatchedMesh===!0,Te=!!y.map,ze=!!y.matcap,tt=!!B,oe=tt&&B.isPMREMTexture===!0,ye=!!y.aoMap,ve=!!y.lightMap,$=!!y.bumpMap&&y.wireframe===!1,Q=!!y.normalMap,_e=!!y.displacementMap,G=!!y.emissiveMap,ee=!!y.metalnessMap,ge=!!y.roughnessMap,Ue=y.anisotropy>0,V=y.clearcoat>0,ot=y.diffuseRoughness>0,et=y.dispersion>0,St=y.retroreflectivity>0,Se=y.iridescence>0,Mt=y.sheen>0,qe=y.transmission>0,je=Ue&&!!y.anisotropyMap,D=V&&!!y.clearcoatMap,T=V&&!!y.clearcoatNormalMap,K=V&&!!y.clearcoatRoughnessMap,xe=ot&&!!y.diffuseRoughnessMap,de=Se&&!!y.iridescenceMap,be=Se&&!!y.iridescenceThicknessMap,Ae=Mt&&!!y.sheenColorMap,re=Mt&&!!y.sheenRoughnessMap,ce=!!y.specularMap,Ee=!!y.specularColorMap,W=!!y.specularIntensityMap,ue=qe&&!!y.transmissionMap,ae=qe&&!!y.thicknessMap,Pe=!!y.gradientMap,we=!!y.alphaMap,Re=y.alphaTest>0,Ye=!!y.alphaHash,ht=!!y.extensions,Me=pi;y.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(Me=r.toneMapping);let Ke=oe?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,ct={shaderID:ie,shaderType:y.type,shaderName:y.name,vertexShader:H,fragmentShader:O,defines:y.defines,customVertexShaderID:Z,customFragmentShaderID:se,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:U,batching:Ce,batchingColor:Ce&&N._colorsTexture!==null,instancing:he,instancingColor:he&&N.instanceColor!==null,instancingMorph:he&&N.morphTexture!==null,outputColorSpace:pe===null?r.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Te,matcap:ze,envMap:tt,envMapMode:tt&&B.mapping,envMapPMREM:oe,envMapMaxLod:oe?Ke.length-1:null,envMapSize:oe?Ke[0].width:null,aoMap:ye,lightMap:ve,bumpMap:$,normalMap:Q,displacementMap:_e,emissiveMap:G,normalMapObjectSpace:Q&&y.normalMapType===Dd,normalMapTangentSpace:Q&&y.normalMapType===Ra,packedNormalMap:Q&&y.normalMapType===Ra&&ny(y.normalMap.format),metalnessMap:ee,roughnessMap:ge,anisotropy:Ue,anisotropyMap:je,clearcoat:V,clearcoatMap:D,clearcoatNormalMap:T,clearcoatRoughnessMap:K,diffuseRoughness:ot,diffuseRoughnessMap:xe,dispersion:et,retroreflection:St,iridescence:Se,iridescenceMap:de,iridescenceThicknessMap:be,sheen:Mt,sheenColorMap:Ae,sheenRoughnessMap:re,specularMap:ce,specularColorMap:Ee,specularIntensityMap:W,transmission:qe,transmissionMap:ue,thicknessMap:ae,gradientMap:Pe,opaque:y.transparent===!1&&y.blending===es&&y.alphaToCoverage===!1,alphaMap:we,alphaTest:Re,alphaHash:Ye,combine:y.combine,mapUv:Te&&f(y.map.channel),aoMapUv:ye&&f(y.aoMap.channel),lightMapUv:ve&&f(y.lightMap.channel),bumpMapUv:$&&f(y.bumpMap.channel),normalMapUv:Q&&f(y.normalMap.channel),displacementMapUv:_e&&f(y.displacementMap.channel),emissiveMapUv:G&&f(y.emissiveMap.channel),metalnessMapUv:ee&&f(y.metalnessMap.channel),roughnessMapUv:ge&&f(y.roughnessMap.channel),anisotropyMapUv:je&&f(y.anisotropyMap.channel),clearcoatMapUv:D&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:de&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:be&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:re&&f(y.sheenRoughnessMap.channel),specularMapUv:ce&&f(y.specularMap.channel),specularColorMapUv:Ee&&f(y.specularColorMap.channel),specularIntensityMapUv:W&&f(y.specularIntensityMap.channel),transmissionMapUv:ue&&f(y.transmissionMap.channel),thicknessMapUv:ae&&f(y.thicknessMap.channel),alphaMapUv:we&&f(y.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Q||Ue),vertexNormals:!!I.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!I.attributes.uv&&(Te||we),fog:!!z,useFog:y.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||I.attributes.normal===void 0&&Q===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:le,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:b,morphTextureStride:F,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:R.filter(Le=>Le.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:Me,decodeVideoTexture:Te&&y.map.isVideoTexture===!0&&gt.getTransfer(y.map.colorSpace)===Tt,decodeVideoTextureEmissive:G&&y.emissiveMap.isVideoTexture===!0&&gt.getTransfer(y.emissiveMap.colorSpace)===Tt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Nt,flipSided:y.side===Zt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ht&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&y.extensions.multiDraw===!0||Ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ct.vertexUv1s=l.has(1),ct.vertexUv2s=l.has(2),ct.vertexUv3s=l.has(3),l.clear(),ct}function x(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let P in y.defines)S.push(P),S.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(g(S,y),p(S,y),S.push(r.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function g(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function p(y,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let S=d[y.type],P;if(S){let C=gi[S];P=En.clone(C.uniforms)}else P=y.uniforms;return P}function _(y,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new ey(r,S,y,i),c.push(P),h.set(S,P)),P}function M(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function w(y){o.remove(y)}function E(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:v,acquireProgram:_,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:E}}function sy(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function ry(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function mf(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function gf(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,x,g,p){let v=r[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:p},r[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=m,v.materialVariant=a(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=g,v.group=p),e++,v}function l(d,f,m,x,g,p,v){v.reversedDepth===!0&&(g=-g);let _=o(d,f,m,x,g,p);m.transmission>0?n.push(_):m.transparent===!0?i.push(_):t.push(_)}function c(d,f,m,x,g,p){let v=o(d,f,m,x,g,p);m.transmission>0?n.unshift(v):m.transparent===!0?i.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||ry),n.length>1&&n.sort(f||mf),i.length>1&&i.sort(f||mf)}function u(){for(let d=e,f=r.length;d<f;d++){let m=r[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:u,sort:h}}function ay(){let r=new WeakMap;function e(n,i){let s=r.get(n),a;return s===void 0?(a=new gf,r.set(n,[a])):i>=s.length?(a=new gf,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function oy(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Ve};break;case"SpotLight":t={position:new L,direction:new L,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new L,halfWidth:new L,halfHeight:new L};break}return r[e.id]=t,t}}}function ly(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var cy=0;function hy(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function uy(r){let e=new oy,t=ly(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let i=new L,s=new ut,a=new ut;function o(c){let h=0,u=0,d=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,v=0,_=0,M=0,w=0,E=0,y=0,S=0,P=0,C=0;c.sort(hy);for(let R=0,z=c.length;R<z;R++){let I=c[R],q=I.color,Y=I.intensity,B=I.distance,ie=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ts?ie=I.shadow.map.texture:ie=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=q.r*Y,u+=q.g*Y,d+=q.b*Y;else if(I.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(I.sh.coefficients[U],Y);C++}else if(I.isSunLight){let U=e.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let k=I.shadow,b=t.get(I);b.shadowIntensity=k.intensity,b.shadowBias=k.bias,b.shadowNormalBias=k.normalBias,b.shadowRadius=k.radius,b.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[m]=b,n.sunShadowMap[m]=ie;let F=k.getViewportCount();for(let H=0;H<F;H++)n.sunShadowMatrix[x+H]=k.getMatrix(H),n.sunShadowCascade[x+H]=k._cascadeData[H];x+=F,m++}n.sun[f]=U,f++}else if(I.isDirectionalLight){let U=e.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let k=I.shadow,b=t.get(I);b.shadowIntensity=k.intensity,b.shadowBias=k.bias,b.shadowNormalBias=k.normalBias,b.shadowRadius=k.radius,b.shadowMapSize=k.mapSize,n.directionalShadow[g]=b,n.directionalShadowMap[g]=ie,n.directionalShadowMatrix[g]=I.shadow.matrix,w++}n.directional[g]=U,g++}else if(I.isSpotLight){let U=e.get(I);U.position.setFromMatrixPosition(I.matrixWorld),U.color.copy(q).multiplyScalar(Y),U.distance=B,U.coneCos=Math.cos(I.angle),U.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),U.decay=I.decay,n.spot[v]=U;let k=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,k.updateMatrices(I),I.castShadow&&P++),n.spotLightMatrix[v]=k.matrix,I.castShadow){let b=t.get(I);b.shadowIntensity=k.intensity,b.shadowBias=k.bias,b.shadowNormalBias=k.normalBias,b.shadowRadius=k.radius,b.shadowMapSize=k.mapSize,n.spotShadow[v]=b,n.spotShadowMap[v]=ie,y++}v++}else if(I.isRectAreaLight){let U=e.get(I);U.color.copy(q).multiplyScalar(Y),U.halfWidth.set(I.width*.5,0,0),U.halfHeight.set(0,I.height*.5,0),n.rectArea[_]=U,_++}else if(I.isPointLight){let U=e.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),U.distance=I.distance,U.decay=I.decay,I.castShadow){let k=I.shadow,b=t.get(I);b.shadowIntensity=k.intensity,b.shadowBias=k.bias,b.shadowNormalBias=k.normalBias,b.shadowRadius=k.radius,b.shadowMapSize=k.mapSize,b.shadowCameraNear=k.camera.near,b.shadowCameraFar=k.camera.far,n.pointShadow[p]=b,n.pointShadowMap[p]=ie,n.pointShadowMatrix[p]=I.shadow.matrix,E++}n.point[p]=U,p++}else if(I.isHemisphereLight){let U=e.get(I);U.skyColor.copy(I.color).multiplyScalar(Y),U.groundColor.copy(I.groundColor).multiplyScalar(Y),n.hemi[M]=U,M++}}_>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let N=n.hash;(N.sunLength!==f||N.directionalLength!==g||N.pointLength!==p||N.spotLength!==v||N.rectAreaLength!==_||N.hemiLength!==M||N.numSunShadows!==m||N.numDirectionalShadows!==w||N.numPointShadows!==E||N.numSpotShadows!==y||N.numSpotMaps!==S||N.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=g,n.spot.length=v,n.rectArea.length=_,n.point.length=p,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=C,N.sunLength=f,N.directionalLength=g,N.pointLength=p,N.spotLength=v,N.rectAreaLength=_,N.hemiLength=M,N.numSunShadows=m,N.numDirectionalShadows=w,N.numPointShadows=E,N.numSpotShadows=y,N.numSpotMaps=S,N.numLightProbes=C,n.version=cy++)}function l(c,h){let u=0,d=0,f=0,m=0,x=0,g=0,p=h.matrixWorldInverse;for(let v=0,_=c.length;v<_;v++){let M=c[v];if(M.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(p),u++}else if(M.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(p),d++}else if(M.isSpotLight){let w=n.spot[m];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(p),m++}else if(M.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(p),a.identity(),s.copy(M.matrixWorld),s.premultiply(p),a.extractRotation(s),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function xf(r){let e=new uy(r),t=[],n=[],i=[];function s(u){h.camera=u,t.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function dy(r){let e=new WeakMap;function t(i,s=0){let a=e.get(i),o;return a===void 0?(o=new xf(r),e.set(i,[o])):s>=a.length?(o=new xf(r),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var fy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,py=`uniform sampler2D shadow_pass;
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
}`,my=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],gy=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],yf=new ut,Ca=new L,Vh=new L;function xy(r,e,t){let n=new Zi,i=new fe,s=new fe,a=new Ht,o=new Yo,l=new Zo,c={},h=t.maxTextureSize,u={[Qi]:Zt,[Zt]:Qi,[Nt]:Nt},d=new wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:fy,fragmentShader:py}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ct;m.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new me(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=da;let p=this.type;this.render=function(E,y,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===ol&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=da);let P=r.getRenderTarget(),C=r.getActiveCubeFace(),N=r.getActiveMipmapLevel(),R=r.state;R.setBlending(ln),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let z=p!==this.type;z&&y.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(q=>q.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,q=E.length;I<q;I++){let Y=E[I],B=Y.shadow;if(B===void 0){Qe("WebGLShadowMap:",Y,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);let ie=B.getFrameExtents();i.multiply(ie),s.copy(B.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/ie.x),i.x=s.x*ie.x,B.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/ie.y),i.y=s.y*ie.y,B.mapSize.y=s.y));let U=r.state.buffers.depth.getReversed();if(B.camera._reversedDepth=U,B.map===null||z===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===ur){if(Y.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new qt(i.x,i.y,{format:ts,type:Jt,minFilter:_n,magFilter:_n,generateMipmaps:!1}),B.map.texture.name=Y.name+".shadowMap",B.map.depthTexture=new ii(i.x,i.y,ai),B.map.depthTexture.name=Y.name+".shadowMapDepth",B.map.depthTexture.format=Ii,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Yt,B.map.depthTexture.magFilter=Yt}else Y.isPointLight?(B.map=new Ia(i.x),B.map.depthTexture=new Zr(i.x,ri)):(B.map=new qt(i.x,i.y),B.map.depthTexture=new ii(i.x,i.y,ri)),B.map.depthTexture.name=Y.name+".shadowMap",B.map.depthTexture.format=Ii,this.type===da?(B.map.depthTexture.compareFunction=U?Eh:Sh,B.map.depthTexture.minFilter=_n,B.map.depthTexture.magFilter=_n):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Yt,B.map.depthTexture.magFilter=Yt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==i.x||B.map.height!==i.y)&&B.map.setSize(i.x,i.y);let k=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();Y.isPointLight!==!0&&B.updateMatrices(Y,S);let b=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let F=0;F<k;F++){let H=B.getCamera(F);if(Y.isPointLight){let O=B.camera,Z=B.matrix,se=Y.distance||O.far;se!==O.far&&(O.far=se,O.updateProjectionMatrix()),Ca.setFromMatrixPosition(Y.matrixWorld),O.position.copy(Ca),Vh.copy(O.position),Vh.add(my[F]),O.up.copy(gy[F]),O.lookAt(Vh),O.updateMatrixWorld(),Z.makeTranslation(-Ca.x,-Ca.y,-Ca.z),yf.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),B._frustum.setFromProjectionMatrix(yf,O.coordinateSystem,O.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)r.setRenderTarget(B.map,F),r.clear();else{F===0&&(r.setRenderTarget(B.map),r.clear());let O=B.getViewport(F);a.set(s.x*O.x,s.y*O.y,s.x*O.z,s.y*O.w),R.viewport(a)}n=B.getFrustum(F),M(y,S,H,Y,b,this.type)}B.isPointLightShadow!==!0&&this.type===ur&&v(B,S),B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,r.setRenderTarget(P,C,N)};function v(E,y){let S=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new qt(i.x,i.y,{format:ts,type:Jt}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(y,null,S,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(y,null,S,f,x,null)}function _(E,y,S,P){let C=null,N=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)C=N;else if(C=S.isPointLight===!0?l:o,r.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let R=C.uuid,z=y.uuid,I=c[R];I===void 0&&(I={},c[R]=I);let q=I[z];q===void 0&&(q=C.clone(),I[z]=q,y.addEventListener("dispose",w)),C=q}if(C.visible=y.visible,C.wireframe=y.wireframe,P===ur?C.side=y.shadowSide!==null?y.shadowSide:y.side:C.side=y.shadowSide!==null?y.shadowSide:u[y.side],C.alphaMap=y.alphaMap,C.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,C.map=y.map,C.clipShadows=y.clipShadows,C.clippingPlanes=y.clippingPlanes,C.clipIntersection=y.clipIntersection,C.displacementMap=y.displacementMap,C.displacementScale=y.displacementScale,C.displacementBias=y.displacementBias,C.wireframeLinewidth=y.wireframeLinewidth,C.linewidth=y.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let R=r.properties.get(C);R.light=S}return C}function M(E,y,S,P,C,N){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&N===ur)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let I=e.update(E),q=E.material;if(Array.isArray(q)){let Y=I.groups;for(let B=0,ie=Y.length;B<ie;B++){let U=Y[B],k=q[U.materialIndex];if(k&&k.visible){let b=_(E,k,P,N);E.onBeforeShadow(r,E,y,S,I,b,U),r.renderBufferDirect(S,null,I,b,E,U),E.onAfterShadow(r,E,y,S,I,b,U)}}}else if(q.visible){let Y=_(E,q,P,N);E.onBeforeShadow(r,E,y,S,I,Y,null),r.renderBufferDirect(S,null,I,Y,E,null),E.onAfterShadow(r,E,y,S,I,Y,null)}}let z=E.children;for(let I=0,q=z.length;I<q;I++)M(z[I],y,S,P,C,N)}function w(E){E.target.removeEventListener("dispose",w);for(let S in c){let P=c[S],C=E.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function yy(r,e){function t(){let W=!1,ue=new Ht,ae=null,Pe=new Ht(0,0,0,0);return{setMask:function(we){ae!==we&&!W&&(r.colorMask(we,we,we,we),ae=we)},setLocked:function(we){W=we},setClear:function(we,Re,Ye,ht,Me){Me===!0&&(we*=ht,Re*=ht,Ye*=ht),ue.set(we,Re,Ye,ht),Pe.equals(ue)===!1&&(r.clearColor(we,Re,Ye,ht),Pe.copy(ue))},reset:function(){W=!1,ae=null,Pe.set(-1,0,0,0)}}}function n(){let W=!1,ue=!1,ae=null,Pe=null,we=null;return{setReversed:function(Re){if(ue!==Re){let Ye=e.get("EXT_clip_control");Re?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),ue=Re;let ht=we;we=null,this.setClear(ht)}},getReversed:function(){return ue},setTest:function(Re){Re?le(r.DEPTH_TEST):he(r.DEPTH_TEST)},setMask:function(Re){ae!==Re&&!W&&(r.depthMask(Re),ae=Re)},setFunc:function(Re){if(ue&&(Re=Gd[Re]),Pe!==Re){switch(Re){case To:r.depthFunc(r.NEVER);break;case Ao:r.depthFunc(r.ALWAYS);break;case Ro:r.depthFunc(r.LESS);break;case $s:r.depthFunc(r.LEQUAL);break;case Co:r.depthFunc(r.EQUAL);break;case Po:r.depthFunc(r.GEQUAL);break;case Io:r.depthFunc(r.GREATER);break;case Do:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Pe=Re}},setLocked:function(Re){W=Re},setClear:function(Re){we!==Re&&(we=Re,ue&&(Re=1-Re),r.clearDepth(Re))},reset:function(){W=!1,ae=null,Pe=null,we=null,ue=!1}}}function i(){let W=!1,ue=null,ae=null,Pe=null,we=null,Re=null,Ye=null,ht=null,Me=null;return{setTest:function(Ke){W||(Ke?le(r.STENCIL_TEST):he(r.STENCIL_TEST))},setMask:function(Ke){ue!==Ke&&!W&&(r.stencilMask(Ke),ue=Ke)},setFunc:function(Ke,ct,Le){(ae!==Ke||Pe!==ct||we!==Le)&&(r.stencilFunc(Ke,ct,Le),ae=Ke,Pe=ct,we=Le)},setOp:function(Ke,ct,Le){(Re!==Ke||Ye!==ct||ht!==Le)&&(r.stencilOp(Ke,ct,Le),Re=Ke,Ye=ct,ht=Le)},setLocked:function(Ke){W=Ke},setClear:function(Ke){Me!==Ke&&(r.clearStencil(Ke),Me=Ke)},reset:function(){W=!1,ue=null,ae=null,Pe=null,we=null,Re=null,Ye=null,ht=null,Me=null}}}let s=new t,a=new n,o=new i,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],x=null,g=!1,p=null,v=null,_=null,M=null,w=null,E=null,y=null,S=new Ve(0,0,0),P=0,C=!1,N=null,R=null,z=null,I=null,q=null,Y=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,ie=0,U=r.getParameter(r.VERSION);U.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(U)[1]),B=ie>=1):U.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),B=ie>=2);let k=null,b={},F=r.getParameter(r.SCISSOR_BOX),H=r.getParameter(r.VIEWPORT),O=new Ht().fromArray(F),Z=new Ht().fromArray(H);function se(W,ue,ae,Pe){let we=new Uint8Array(4),Re=r.createTexture();r.bindTexture(W,Re),r.texParameteri(W,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(W,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ye=0;Ye<ae;Ye++)W===r.TEXTURE_3D||W===r.TEXTURE_2D_ARRAY?r.texImage3D(ue,0,r.RGBA,1,1,Pe,0,r.RGBA,r.UNSIGNED_BYTE,we):r.texImage2D(ue+Ye,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,we);return Re}let pe={};pe[r.TEXTURE_2D]=se(r.TEXTURE_2D,r.TEXTURE_2D,1),pe[r.TEXTURE_CUBE_MAP]=se(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[r.TEXTURE_2D_ARRAY]=se(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),pe[r.TEXTURE_3D]=se(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(r.DEPTH_TEST),a.setFunc($s),$(!1),Q(ch),le(r.CULL_FACE),ye(ln);function le(W){h[W]!==!0&&(r.enable(W),h[W]=!0)}function he(W){h[W]!==!1&&(r.disable(W),h[W]=!1)}function Ce(W,ue){return d[W]!==ue?(r.bindFramebuffer(W,ue),d[W]=ue,W===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=ue),W===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=ue),!0):!1}function Te(W,ue){let ae=m,Pe=!1;if(W){ae=f.get(ue),ae===void 0&&(ae=[],f.set(ue,ae));let we=W.textures;if(ae.length!==we.length||ae[0]!==r.COLOR_ATTACHMENT0){for(let Re=0,Ye=we.length;Re<Ye;Re++)ae[Re]=r.COLOR_ATTACHMENT0+Re;ae.length=we.length,Pe=!0}}else ae[0]!==r.BACK&&(ae[0]=r.BACK,Pe=!0);Pe&&r.drawBuffers(ae)}function ze(W){return x!==W?(r.useProgram(W),x=W,!0):!1}let tt={[Xn]:r.FUNC_ADD,[pd]:r.FUNC_SUBTRACT,[md]:r.FUNC_REVERSE_SUBTRACT};tt[gd]=r.MIN,tt[xd]=r.MAX;let oe={[Es]:r.ZERO,[yd]:r.ONE,[vd]:r.SRC_COLOR,[dh]:r.SRC_ALPHA,[Sd]:r.SRC_ALPHA_SATURATE,[pa]:r.DST_COLOR,[fa]:r.DST_ALPHA,[_d]:r.ONE_MINUS_SRC_COLOR,[fh]:r.ONE_MINUS_SRC_ALPHA,[bd]:r.ONE_MINUS_DST_COLOR,[Md]:r.ONE_MINUS_DST_ALPHA,[Ed]:r.CONSTANT_COLOR,[wd]:r.ONE_MINUS_CONSTANT_COLOR,[Td]:r.CONSTANT_ALPHA,[Ad]:r.ONE_MINUS_CONSTANT_ALPHA};function ye(W,ue,ae,Pe,we,Re,Ye,ht,Me,Ke){if(W===ln){g===!0&&(he(r.BLEND),g=!1);return}if(g===!1&&(le(r.BLEND),g=!0),W!==ll){if(W!==p||Ke!==C){if((v!==Xn||w!==Xn)&&(r.blendEquation(r.FUNC_ADD),v=Xn,w=Xn),Ke)switch(W){case es:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case un:r.blendFunc(r.ONE,r.ONE);break;case hh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case uh:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:nt("WebGLState: Invalid blending: ",W);break}else switch(W){case es:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case un:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case hh:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uh:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",W);break}_=null,M=null,E=null,y=null,S.set(0,0,0),P=0,p=W,C=Ke}return}we=we||ue,Re=Re||ae,Ye=Ye||Pe,(ue!==v||we!==w)&&(r.blendEquationSeparate(tt[ue],tt[we]),v=ue,w=we),(ae!==_||Pe!==M||Re!==E||Ye!==y)&&(r.blendFuncSeparate(oe[ae],oe[Pe],oe[Re],oe[Ye]),_=ae,M=Pe,E=Re,y=Ye),(ht.equals(S)===!1||Me!==P)&&(r.blendColor(ht.r,ht.g,ht.b,Me),S.copy(ht),P=Me),p=W,C=!1}function ve(W,ue){W.side===Nt?he(r.CULL_FACE):le(r.CULL_FACE);let ae=W.side===Zt;ue&&(ae=!ae),$(ae),W.blending===es&&W.transparent===!1?ye(ln):ye(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),s.setMask(W.colorWrite);let Pe=W.stencilWrite;o.setTest(Pe),Pe&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),G(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?le(r.SAMPLE_ALPHA_TO_COVERAGE):he(r.SAMPLE_ALPHA_TO_COVERAGE)}function $(W){N!==W&&(W?r.frontFace(r.CW):r.frontFace(r.CCW),N=W)}function Q(W){W!==dd?(le(r.CULL_FACE),W!==R&&(W===ch?r.cullFace(r.BACK):W===fd?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):he(r.CULL_FACE),R=W}function _e(W){W!==z&&(B&&r.lineWidth(W),z=W)}function G(W,ue,ae){W?(le(r.POLYGON_OFFSET_FILL),(I!==ue||q!==ae)&&(I=ue,q=ae,a.getReversed()&&(ue=-ue,ae=-ae),r.polygonOffset(ue,ae))):he(r.POLYGON_OFFSET_FILL)}function ee(W){W?le(r.SCISSOR_TEST):he(r.SCISSOR_TEST)}function ge(W){W===void 0&&(W=r.TEXTURE0+Y-1),k!==W&&(r.activeTexture(W),k=W)}function Ue(W,ue,ae){ae===void 0&&(k===null?ae=r.TEXTURE0+Y-1:ae=k);let Pe=b[ae];Pe===void 0&&(Pe={type:void 0,texture:void 0},b[ae]=Pe),(Pe.type!==W||Pe.texture!==ue)&&(k!==ae&&(r.activeTexture(ae),k=ae),r.bindTexture(W,ue||pe[W]),Pe.type=W,Pe.texture=ue)}function V(){let W=b[k];W!==void 0&&W.type!==void 0&&(r.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function ot(){try{r.compressedTexImage2D(...arguments)}catch(W){nt("WebGLState:",W)}}function et(){try{r.compressedTexImage3D(...arguments)}catch(W){nt("WebGLState:",W)}}function St(){try{r.texSubImage2D(...arguments)}catch(W){nt("WebGLState:",W)}}function Se(){try{r.texSubImage3D(...arguments)}catch(W){nt("WebGLState:",W)}}function Mt(){try{r.compressedTexSubImage2D(...arguments)}catch(W){nt("WebGLState:",W)}}function qe(){try{r.compressedTexSubImage3D(...arguments)}catch(W){nt("WebGLState:",W)}}function je(){try{r.texStorage2D(...arguments)}catch(W){nt("WebGLState:",W)}}function D(){try{r.texStorage3D(...arguments)}catch(W){nt("WebGLState:",W)}}function T(){try{r.texImage2D(...arguments)}catch(W){nt("WebGLState:",W)}}function K(){try{r.texImage3D(...arguments)}catch(W){nt("WebGLState:",W)}}function xe(W){return u[W]!==void 0?u[W]:r.getParameter(W)}function de(W,ue){u[W]!==ue&&(r.pixelStorei(W,ue),u[W]=ue)}function be(W){O.equals(W)===!1&&(r.scissor(W.x,W.y,W.z,W.w),O.copy(W))}function Ae(W){Z.equals(W)===!1&&(r.viewport(W.x,W.y,W.z,W.w),Z.copy(W))}function re(W,ue){let ae=c.get(ue);ae===void 0&&(ae=new WeakMap,c.set(ue,ae));let Pe=ae.get(W);Pe===void 0&&(Pe=r.getUniformBlockIndex(ue,W.name),r.uniformBlockBinding(ue,Pe,Pe),ae.set(W,Pe))}function ce(W,ue,ae){let we=c.get(ue).get(W);l[we]!==ae&&(r.bindBufferBase(r.UNIFORM_BUFFER,we,ae),l[we]=ae)}function Ee(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},u={},k=null,b={},d={},l={},f=new WeakMap,m=[],x=null,g=!1,p=null,v=null,_=null,M=null,w=null,E=null,y=null,S=new Ve(0,0,0),P=0,C=!1,N=null,R=null,z=null,I=null,q=null,O.set(0,0,r.canvas.width,r.canvas.height),Z.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:le,disable:he,bindFramebuffer:Ce,drawBuffers:Te,useProgram:ze,setBlending:ye,setMaterial:ve,setFlipSided:$,setCullFace:Q,setLineWidth:_e,setPolygonOffset:G,setScissorTest:ee,activeTexture:ge,bindTexture:Ue,unbindTexture:V,compressedTexImage2D:ot,compressedTexImage3D:et,texImage2D:T,texImage3D:K,pixelStorei:de,getParameter:xe,updateUBOMapping:re,uniformBlockBinding:ce,texStorage2D:je,texStorage3D:D,texSubImage2D:St,texSubImage3D:Se,compressedTexSubImage2D:Mt,compressedTexSubImage3D:qe,scissor:be,viewport:Ae,reset:Ee}}function vy(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,x=new FinalizationRegistry(D=>m.delete(D)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,T){return g?new OffscreenCanvas(D,T):zr("canvas")}function v(D,T,K){let xe=1,de=je(D);if((de.width>K||de.height>K)&&(xe=K/Math.max(de.width,de.height)),xe<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let be=Math.floor(xe*de.width),Ae=Math.floor(xe*de.height);d===void 0&&(d=p(be,Ae));let re=T?p(be,Ae):d;return re.width=be,re.height=Ae,re.getContext("2d").drawImage(D,0,0,be,Ae),Qe("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+be+"x"+Ae+")."),re}else return"data"in D&&Qe("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),D;return D}function _(D){return D.generateMipmaps}function M(D){r.generateMipmap(D)}function w(D){return D.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?r.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function E(D,T,K,xe,de,be=!1){if(D!==null){if(r[D]!==void 0)return r[D];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Ae;xe&&(Ae=e.get("EXT_texture_norm16"),Ae||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=T;if(T===r.RED&&(K===r.FLOAT&&(re=r.R32F),K===r.HALF_FLOAT&&(re=r.R16F),K===r.UNSIGNED_BYTE&&(re=r.R8),K===r.UNSIGNED_SHORT&&Ae&&(re=Ae.R16_EXT),K===r.SHORT&&Ae&&(re=Ae.R16_SNORM_EXT)),T===r.RED_INTEGER&&(K===r.UNSIGNED_BYTE&&(re=r.R8UI),K===r.UNSIGNED_SHORT&&(re=r.R16UI),K===r.UNSIGNED_INT&&(re=r.R32UI),K===r.BYTE&&(re=r.R8I),K===r.SHORT&&(re=r.R16I),K===r.INT&&(re=r.R32I)),T===r.RG&&(K===r.FLOAT&&(re=r.RG32F),K===r.HALF_FLOAT&&(re=r.RG16F),K===r.UNSIGNED_BYTE&&(re=r.RG8),K===r.UNSIGNED_SHORT&&Ae&&(re=Ae.RG16_EXT),K===r.SHORT&&Ae&&(re=Ae.RG16_SNORM_EXT)),T===r.RG_INTEGER&&(K===r.UNSIGNED_BYTE&&(re=r.RG8UI),K===r.UNSIGNED_SHORT&&(re=r.RG16UI),K===r.UNSIGNED_INT&&(re=r.RG32UI),K===r.BYTE&&(re=r.RG8I),K===r.SHORT&&(re=r.RG16I),K===r.INT&&(re=r.RG32I)),T===r.RGB_INTEGER&&(K===r.UNSIGNED_BYTE&&(re=r.RGB8UI),K===r.UNSIGNED_SHORT&&(re=r.RGB16UI),K===r.UNSIGNED_INT&&(re=r.RGB32UI),K===r.BYTE&&(re=r.RGB8I),K===r.SHORT&&(re=r.RGB16I),K===r.INT&&(re=r.RGB32I)),T===r.RGBA_INTEGER&&(K===r.UNSIGNED_BYTE&&(re=r.RGBA8UI),K===r.UNSIGNED_SHORT&&(re=r.RGBA16UI),K===r.UNSIGNED_INT&&(re=r.RGBA32UI),K===r.BYTE&&(re=r.RGBA8I),K===r.SHORT&&(re=r.RGBA16I),K===r.INT&&(re=r.RGBA32I)),T===r.RGB&&(K===r.UNSIGNED_SHORT&&Ae&&(re=Ae.RGB16_EXT),K===r.SHORT&&Ae&&(re=Ae.RGB16_SNORM_EXT),K===r.UNSIGNED_INT_5_9_9_9_REV&&(re=r.RGB9_E5),K===r.UNSIGNED_INT_10F_11F_11F_REV&&(re=r.R11F_G11F_B10F)),T===r.RGBA){let ce=be?kr:gt.getTransfer(de);K===r.FLOAT&&(re=r.RGBA32F),K===r.HALF_FLOAT&&(re=r.RGBA16F),K===r.UNSIGNED_BYTE&&(re=ce===Tt?r.SRGB8_ALPHA8:r.RGBA8),K===r.UNSIGNED_SHORT&&Ae&&(re=Ae.RGBA16_EXT),K===r.SHORT&&Ae&&(re=Ae.RGBA16_SNORM_EXT),K===r.UNSIGNED_SHORT_4_4_4_4&&(re=r.RGBA4),K===r.UNSIGNED_SHORT_5_5_5_1&&(re=r.RGB5_A1)}return(re===r.R16F||re===r.R32F||re===r.RG16F||re===r.RG32F||re===r.RGBA16F||re===r.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function y(D,T){let K;return D?T===null||T===ri||T===Ni?K=r.DEPTH24_STENCIL8:T===ai?K=r.DEPTH32F_STENCIL8:T===fr&&(K=r.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ri||T===Ni?K=r.DEPTH_COMPONENT24:T===ai?K=r.DEPTH_COMPONENT32F:T===fr&&(K=r.DEPTH_COMPONENT16),K}function S(D,T){return _(D)===!0||D.isFramebufferTexture&&D.minFilter!==Yt&&D.minFilter!==_n?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function P(D){let T=new WeakRef(D);n.get(D).__ref=T,m.add(T),x.register(D,T,T)}function C(D){let T=n.get(D).__ref;T!==void 0&&(m.delete(T),x.unregister(T))}function N(D){z(D.target)}function R(D){I(D.target)}function z(D){D.removeEventListener("dispose",N),C(D),Y(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function I(D){D.removeEventListener("dispose",R),C(D),ie(D)}function q(){for(let D of m){let T=D.deref();T!==void 0&&(T.isRenderTarget===!0?I(T):z(T))}m.clear(),u.clear()}function Y(D){let T=n.get(D);if(T.__webglInit===void 0)return;let K=D.source,xe=f.get(K);if(xe){let de=xe[T.__cacheKey];de.usedTimes--,de.usedTimes===0&&B(D),Object.keys(xe).length===0&&f.delete(K)}n.remove(D)}function B(D){let T=n.get(D);r.deleteTexture(T.__webglTexture);let K=D.source,xe=f.get(K);delete xe[T.__cacheKey],a.memory.textures--}function ie(D){let T=n.get(D);T.__depthDisposeCallback&&T.__depthDisposeCallback();let K=D.depthTexture;if(K&&K.renderTarget===D&&z(K),D.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(T.__webglFramebuffer[de]))for(let be=0;be<T.__webglFramebuffer[de].length;be++)r.deleteFramebuffer(T.__webglFramebuffer[de][be]);else r.deleteFramebuffer(T.__webglFramebuffer[de]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[de])}else{if(Array.isArray(T.__webglFramebuffer))for(let de=0;de<T.__webglFramebuffer.length;de++)r.deleteFramebuffer(T.__webglFramebuffer[de]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let de=0;de<T.__webglColorRenderbuffer.length;de++)T.__webglColorRenderbuffer[de]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[de]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let xe=D.textures;for(let de=0,be=xe.length;de<be;de++){let Ae=n.get(xe[de]);Ae.__webglTexture&&(r.deleteTexture(Ae.__webglTexture),a.memory.textures--),n.remove(xe[de])}n.remove(D)}let U=0;function k(){U=0}function b(){return U}function F(D){U=D}function H(){let D=U;return D>=i.maxTextures&&Qe("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+i.maxTextures),U+=1,D}function O(D){let T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.mipmapsAutoUpdate),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function Z(D,T){let K=n.get(D);if(D.isVideoTexture&&Mt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&K.__version!==D.version){let xe=D.image;if(xe===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(K,D,T);return}}else D.isExternalTexture&&(K.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,K.__webglTexture,r.TEXTURE0+T)}function se(D,T){let K=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&K.__version!==D.version){ve(K,D,T);return}else D.isExternalTexture&&(K.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,K.__webglTexture,r.TEXTURE0+T)}function pe(D,T){let K=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&K.__version!==D.version){ve(K,D,T);return}t.bindTexture(r.TEXTURE_3D,K.__webglTexture,r.TEXTURE0+T)}function le(D,T){let K=n.get(D);if(D.version>0&&K.__version!==D.version){$(K,D,T);return}t.bindTexture(r.TEXTURE_CUBE_MAP,K.__webglTexture,r.TEXTURE0+T)}let he={[Hn]:r.REPEAT,[di]:r.CLAMP_TO_EDGE,[Lo]:r.MIRRORED_REPEAT},Ce={[Yt]:r.NEAREST,[Pd]:r.NEAREST_MIPMAP_NEAREST,[Ma]:r.NEAREST_MIPMAP_LINEAR,[_n]:r.LINEAR,[ul]:r.LINEAR_MIPMAP_NEAREST,[Li]:r.LINEAR_MIPMAP_LINEAR},Te={[Nd]:r.NEVER,[wh]:r.ALWAYS,[Ud]:r.LESS,[Sh]:r.LEQUAL,[Od]:r.EQUAL,[Eh]:r.GEQUAL,[Fd]:r.GREATER,[kd]:r.NOTEQUAL};function ze(D,T){if(T.type===ai&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===_n||T.magFilter===ul||T.magFilter===Ma||T.magFilter===Li||T.minFilter===_n||T.minFilter===ul||T.minFilter===Ma||T.minFilter===Li)&&Qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(D,r.TEXTURE_WRAP_S,he[T.wrapS]),r.texParameteri(D,r.TEXTURE_WRAP_T,he[T.wrapT]),(D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY)&&r.texParameteri(D,r.TEXTURE_WRAP_R,he[T.wrapR]),r.texParameteri(D,r.TEXTURE_MAG_FILTER,Ce[T.magFilter]),r.texParameteri(D,r.TEXTURE_MIN_FILTER,Ce[T.minFilter]),T.compareFunction&&(r.texParameteri(D,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(D,r.TEXTURE_COMPARE_FUNC,Te[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Yt||T.minFilter!==Ma&&T.minFilter!==Li||T.type===ai&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");r.texParameterf(D,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function tt(D,T){let K=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",N),P(T));let xe=T.source,de=f.get(xe);de===void 0&&(de={},f.set(xe,de));let be=O(T);if(be!==D.__cacheKey){de[be]===void 0&&(de[be]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,K=!0),de[be].usedTimes++;let Ae=de[D.__cacheKey];Ae!==void 0&&(de[D.__cacheKey].usedTimes--,Ae.usedTimes===0&&B(T)),D.__cacheKey=be,D.__webglTexture=de[be].texture}return K}function oe(D,T,K){return Math.floor(Math.floor(D/K)/T)}function ye(D,T,K,xe){let be=D.updateRanges;if(be.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,K,xe,T.data);else{be.sort((W,ue)=>W.start-ue.start);let Ae=0;for(let W=1;W<be.length;W++){let ue=be[Ae],ae=be[W],Pe=ue.start+ue.count,we=oe(ae.start,T.width,4),Re=oe(ue.start,T.width,4);ae.start<=Pe+1&&we===Re&&oe(ae.start+ae.count-1,T.width,4)===we?ue.count=Math.max(ue.count,ae.start+ae.count-ue.start):(++Ae,be[Ae]=ae)}be.length=Ae+1;let re=t.getParameter(r.UNPACK_ROW_LENGTH),ce=t.getParameter(r.UNPACK_SKIP_PIXELS),Ee=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let W=0,ue=be.length;W<ue;W++){let ae=be[W],Pe=Math.floor(ae.start/4),we=Math.ceil(ae.count/4),Re=Pe%T.width,Ye=Math.floor(Pe/T.width),ht=we,Me=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,Re),t.pixelStorei(r.UNPACK_SKIP_ROWS,Ye),t.texSubImage2D(r.TEXTURE_2D,0,Re,Ye,ht,Me,K,xe,T.data)}D.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,re),t.pixelStorei(r.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(r.UNPACK_SKIP_ROWS,Ee)}}function ve(D,T,K){let xe=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(xe=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(xe=r.TEXTURE_3D);let de=tt(D,T),be=T.source;t.bindTexture(xe,D.__webglTexture,r.TEXTURE0+K);let Ae=n.get(be);if(be.version!==Ae.__version||de===!0){if(t.activeTexture(r.TEXTURE0+K),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Me=gt.getPrimaries(gt.workingColorSpace),Ke=T.colorSpace===Ui?null:gt.getPrimaries(T.colorSpace),ct=T.colorSpace===Ui||Me===Ke?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct)}t.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment);let ce=v(T.image,!1,i.maxTextureSize);ce=qe(T,ce);let Ee=s.convert(T.format,T.colorSpace),W=s.convert(T.type),ue=E(T.internalFormat,Ee,W,T.normalized,T.colorSpace,T.isVideoTexture);ze(xe,T);let ae,Pe=T.mipmaps,we=T.isVideoTexture!==!0,Re=Ae.__version===void 0||de===!0,Ye=be.dataReady,ht=S(T,ce);if(T.isDepthTexture)ue=y(T.format===oi,T.type),Re&&(we?t.texStorage2D(r.TEXTURE_2D,1,ue,ce.width,ce.height):t.texImage2D(r.TEXTURE_2D,0,ue,ce.width,ce.height,0,Ee,W,null));else if(T.isDataTexture)if(Pe.length>0){we&&Re&&t.texStorage2D(r.TEXTURE_2D,ht,ue,Pe[0].width,Pe[0].height);for(let Me=0,Ke=Pe.length;Me<Ke;Me++)ae=Pe[Me],we?Ye&&t.texSubImage2D(r.TEXTURE_2D,Me,0,0,ae.width,ae.height,Ee,W,ae.data):t.texImage2D(r.TEXTURE_2D,Me,ue,ae.width,ae.height,0,Ee,W,ae.data);T.generateMipmaps=!1}else we?(Re&&t.texStorage2D(r.TEXTURE_2D,ht,ue,ce.width,ce.height),Ye&&ye(T,ce,Ee,W)):t.texImage2D(r.TEXTURE_2D,0,ue,ce.width,ce.height,0,Ee,W,ce.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){we&&Re&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ht,ue,Pe[0].width,Pe[0].height,ce.depth);for(let Me=0,Ke=Pe.length;Me<Ke;Me++)if(ae=Pe[Me],T.format!==On)if(Ee!==null)if(we){if(Ye)if(T.layerUpdates.size>0){let ct=Oh(ae.width,ae.height,T.format,T.type);for(let Le of T.layerUpdates){let It=ae.data.subarray(Le*ct/ae.data.BYTES_PER_ELEMENT,(Le+1)*ct/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Me,0,0,Le,ae.width,ae.height,1,Ee,It)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Me,0,0,0,ae.width,ae.height,ce.depth,Ee,ae.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Me,ue,ae.width,ae.height,ce.depth,0,ae.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?Ye&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,Me,0,0,0,ae.width,ae.height,ce.depth,Ee,W,ae.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Me,ue,ae.width,ae.height,ce.depth,0,Ee,W,ae.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{we&&Re&&t.texStorage2D(r.TEXTURE_2D,ht,ue,Pe[0].width,Pe[0].height);for(let Me=0,Ke=Pe.length;Me<Ke;Me++)ae=Pe[Me],T.format!==On?Ee!==null?we?Ye&&t.compressedTexSubImage2D(r.TEXTURE_2D,Me,0,0,ae.width,ae.height,Ee,ae.data):t.compressedTexImage2D(r.TEXTURE_2D,Me,ue,ae.width,ae.height,0,ae.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?Ye&&t.texSubImage2D(r.TEXTURE_2D,Me,0,0,ae.width,ae.height,Ee,W,ae.data):t.texImage2D(r.TEXTURE_2D,Me,ue,ae.width,ae.height,0,Ee,W,ae.data)}else if(T.isDataArrayTexture)if(we){if(Re&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ht,ue,ce.width,ce.height,ce.depth),Ye)if(T.layerUpdates.size>0){let Me=Oh(ce.width,ce.height,T.format,T.type);for(let Ke of T.layerUpdates){let ct=ce.data.subarray(Ke*Me/ce.data.BYTES_PER_ELEMENT,(Ke+1)*Me/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Ke,ce.width,ce.height,1,Ee,W,ct)}T.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Ee,W,ce.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,ue,ce.width,ce.height,ce.depth,0,Ee,W,ce.data);else if(T.isData3DTexture)we?(Re&&t.texStorage3D(r.TEXTURE_3D,ht,ue,ce.width,ce.height,ce.depth),Ye&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Ee,W,ce.data)):t.texImage3D(r.TEXTURE_3D,0,ue,ce.width,ce.height,ce.depth,0,Ee,W,ce.data);else if(T.isFramebufferTexture){if(Re)if(we)t.texStorage2D(r.TEXTURE_2D,ht,ue,ce.width,ce.height);else{let Me=ce.width,Ke=ce.height;for(let ct=0;ct<ht;ct++)t.texImage2D(r.TEXTURE_2D,ct,ue,Me,Ke,0,Ee,W,null),Me>>=1,Ke>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in r){let Me=r.canvas;if(Me.hasAttribute("layoutsubtree")||Me.setAttribute("layoutsubtree","true"),ce.parentNode!==Me){Me.appendChild(ce),u.add(T),Me.onpaint=Ke=>{let ct=Ke.changedElements;for(let Le of u)ct.includes(Le.image)&&(Le.needsUpdate=!0)},Me.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,ce);else{let ct=r.RGBA,Le=r.RGBA,It=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,ct,Le,It,ce)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(Pe.length>0){if(we&&Re){let Me=je(Pe[0]);t.texStorage2D(r.TEXTURE_2D,ht,ue,Me.width,Me.height)}for(let Me=0,Ke=Pe.length;Me<Ke;Me++)ae=Pe[Me],we?Ye&&t.texSubImage2D(r.TEXTURE_2D,Me,0,0,Ee,W,ae):t.texImage2D(r.TEXTURE_2D,Me,ue,Ee,W,ae);T.generateMipmaps=!1}else if(we){if(Re){let Me=je(ce);t.texStorage2D(r.TEXTURE_2D,ht,ue,Me.width,Me.height)}Ye&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ee,W,ce)}else t.texImage2D(r.TEXTURE_2D,0,ue,Ee,W,ce);_(T)&&T.mipmapsAutoUpdate===!0&&M(xe),Ae.__version=be.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function $(D,T,K){if(T.image.length!==6)return;let xe=tt(D,T),de=T.source;t.bindTexture(r.TEXTURE_CUBE_MAP,D.__webglTexture,r.TEXTURE0+K);let be=n.get(de);if(de.version!==be.__version||xe===!0){t.activeTexture(r.TEXTURE0+K);let Ae=gt.getPrimaries(gt.workingColorSpace),re=T.colorSpace===Ui?null:gt.getPrimaries(T.colorSpace),ce=T.colorSpace===Ui||Ae===re?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let Ee=T.isCompressedTexture||T.image[0].isCompressedTexture,W=T.image[0]&&T.image[0].isDataTexture,ue=[];for(let Le=0;Le<6;Le++)!Ee&&!W?ue[Le]=v(T.image[Le],!0,i.maxCubemapSize):ue[Le]=W?T.image[Le].image:T.image[Le],ue[Le]=qe(T,ue[Le]);let ae=ue[0],Pe=s.convert(T.format,T.colorSpace),we=s.convert(T.type),Re=E(T.internalFormat,Pe,we,T.normalized,T.colorSpace),Ye=T.isVideoTexture!==!0,ht=be.__version===void 0||xe===!0,Me=de.dataReady,Ke=S(T,ae);ze(r.TEXTURE_CUBE_MAP,T);let ct;if(T.isDepthTexture){if(Re=y(T.format===oi,T.type),ht)if(Ye)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,Re,ae.width,ae.height);else for(let Le=0;Le<6;Le++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Re,ae.width,ae.height,0,Pe,we,null)}else if(Ee){Ye&&ht&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Ke,Re,ae.width,ae.height);for(let Le=0;Le<6;Le++){ct=ue[Le].mipmaps;for(let It=0;It<ct.length;It++){let nn=ct[It];T.format!==On?Pe!==null?Ye?Me&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,It,0,0,nn.width,nn.height,Pe,nn.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,It,Re,nn.width,nn.height,0,nn.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?Me&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,It,0,0,nn.width,nn.height,Pe,we,nn.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,It,Re,nn.width,nn.height,0,Pe,we,nn.data)}}}else{if(ct=T.mipmaps,Ye&&ht){ct.length>0&&Ke++;let Le=je(ue[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Ke,Re,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(W){Ye?Me&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,ue[Le].width,ue[Le].height,Pe,we,ue[Le].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Re,ue[Le].width,ue[Le].height,0,Pe,we,ue[Le].data);for(let It=0;It<ct.length;It++){let Fi=ct[It].image[Le].image;Ye?Me&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,It+1,0,0,Fi.width,Fi.height,Pe,we,Fi.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,It+1,Re,Fi.width,Fi.height,0,Pe,we,Fi.data)}}else{Ye?Me&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,Pe,we,ue[Le]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Re,Pe,we,ue[Le]);for(let It=0;It<ct.length;It++){let nn=ct[It];Ye?Me&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,It+1,0,0,Pe,we,nn.image[Le]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,It+1,Re,Pe,we,nn.image[Le])}}}_(T)&&T.mipmapsAutoUpdate===!0&&M(r.TEXTURE_CUBE_MAP),be.__version=de.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function Q(D,T,K,xe,de,be){let Ae=s.convert(K.format,K.colorSpace),re=s.convert(K.type),ce=E(K.internalFormat,Ae,re,K.normalized,K.colorSpace),Ee=n.get(T),W=n.get(K);if(W.__renderTarget=T,!Ee.__hasExternalTextures){let ue=Math.max(1,T.width>>be),ae=Math.max(1,T.height>>be);de===r.TEXTURE_3D||de===r.TEXTURE_2D_ARRAY?t.texImage3D(de,be,ce,ue,ae,T.depth,0,Ae,re,null):t.texImage2D(de,be,ce,ue,ae,0,Ae,re,null)}t.bindFramebuffer(r.FRAMEBUFFER,D),Se(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,xe,de,W.__webglTexture,0,St(T)):(de===r.TEXTURE_2D||de>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,xe,de,W.__webglTexture,be),t.bindFramebuffer(r.FRAMEBUFFER,null)}function _e(D,T,K){if(r.bindRenderbuffer(r.RENDERBUFFER,D),T.depthBuffer){let xe=T.depthTexture,de=xe&&xe.isDepthTexture?xe.type:null,be=y(T.stencilBuffer,de),Ae=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;Se(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,St(T),be,T.width,T.height):K?r.renderbufferStorageMultisample(r.RENDERBUFFER,St(T),be,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,be,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ae,r.RENDERBUFFER,D)}else{let xe=T.textures;for(let de=0;de<xe.length;de++){let be=xe[de],Ae=s.convert(be.format,be.colorSpace),re=s.convert(be.type),ce=E(be.internalFormat,Ae,re,be.normalized,be.colorSpace);Se(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,St(T),ce,T.width,T.height):K?r.renderbufferStorageMultisample(r.RENDERBUFFER,St(T),ce,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,ce,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function G(D,T,K){let xe=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let de=n.get(T.depthTexture);de.__renderTarget=T;let be=xe?T.depthTexture.image[0]:T.depthTexture.image;(!de.__webglTexture||be.width!==T.width||be.height!==T.height)&&(be.width=T.width,be.height=T.height,T.depthTexture.needsUpdate=!0),xe?le(T.depthTexture,0):Z(T.depthTexture,0);let Ae=de.__webglTexture,re=St(T),ce=xe?r.TEXTURE_CUBE_MAP_POSITIVE_X+K:r.TEXTURE_2D,Ee=T.depthTexture.format===oi?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ii)Se(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Ee,ce,Ae,0,re):r.framebufferTexture2D(r.FRAMEBUFFER,Ee,ce,Ae,0);else if(T.depthTexture.format===oi)Se(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Ee,ce,Ae,0,re):r.framebufferTexture2D(r.FRAMEBUFFER,Ee,ce,Ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ee(D){let T=n.get(D),K=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){let xe=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),xe){let de=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,xe.removeEventListener("dispose",de)};xe.addEventListener("dispose",de),T.__depthDisposeCallback=de}T.__boundDepthTexture=xe}if(D.depthTexture&&!T.__autoAllocateDepthBuffer)if(K)for(let xe=0;xe<6;xe++)G(T.__webglFramebuffer[xe],D,xe);else D.texture.mipmaps.length>0?G(T.__webglFramebuffer[0],D,0):G(T.__webglFramebuffer,D,0);else if(K){T.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[xe]),T.__webglDepthbuffer[xe]===void 0)T.__webglDepthbuffer[xe]=r.createRenderbuffer(),_e(T.__webglDepthbuffer[xe],D,!1);else{let de=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,be=T.__webglDepthbuffer[xe];r.bindRenderbuffer(r.RENDERBUFFER,be),r.framebufferRenderbuffer(r.FRAMEBUFFER,de,r.RENDERBUFFER,be)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),_e(T.__webglDepthbuffer,D,!1);else{let de=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,be=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,be),r.framebufferRenderbuffer(r.FRAMEBUFFER,de,r.RENDERBUFFER,be)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function ge(D,T,K){let xe=n.get(D);T!==void 0&&Q(xe.__webglFramebuffer,D,D.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),K!==void 0&&ee(D)}function Ue(D){let T=D.texture,K=n.get(D),xe=n.get(T);D.addEventListener("dispose",R),P(D);let de=D.textures,be=D.isWebGLCubeRenderTarget===!0,Ae=de.length>1;if(Ae||(xe.__webglTexture===void 0&&(xe.__webglTexture=r.createTexture()),xe.__version=T.version,a.memory.textures++),be){K.__webglFramebuffer=[];for(let re=0;re<6;re++)if(T.mipmaps.length>0){K.__webglFramebuffer[re]=[];for(let ce=0;ce<T.mipmaps.length;ce++)K.__webglFramebuffer[re][ce]=r.createFramebuffer()}else K.__webglFramebuffer[re]=r.createFramebuffer()}else{if(T.mipmaps.length>0){K.__webglFramebuffer=[];for(let re=0;re<T.mipmaps.length;re++)K.__webglFramebuffer[re]=r.createFramebuffer()}else K.__webglFramebuffer=r.createFramebuffer();if(Ae)for(let re=0,ce=de.length;re<ce;re++){let Ee=n.get(de[re]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=r.createTexture(),a.memory.textures++)}if(D.samples>0&&Se(D)===!1){K.__webglMultisampledFramebuffer=r.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let re=0;re<de.length;re++){let ce=de[re];K.__webglColorRenderbuffer[re]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,K.__webglColorRenderbuffer[re]);let Ee=s.convert(ce.format,ce.colorSpace),W=s.convert(ce.type),ue=E(ce.internalFormat,Ee,W,ce.normalized,ce.colorSpace,D.isXRRenderTarget===!0),ae=St(D);r.renderbufferStorageMultisample(r.RENDERBUFFER,ae,ue,D.width,D.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+re,r.RENDERBUFFER,K.__webglColorRenderbuffer[re])}r.bindRenderbuffer(r.RENDERBUFFER,null),D.depthBuffer&&(K.__webglDepthRenderbuffer=r.createRenderbuffer(),_e(K.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(be){t.bindTexture(r.TEXTURE_CUBE_MAP,xe.__webglTexture),ze(r.TEXTURE_CUBE_MAP,T);for(let re=0;re<6;re++)if(T.mipmaps.length>0)for(let ce=0;ce<T.mipmaps.length;ce++)Q(K.__webglFramebuffer[re][ce],D,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+re,ce);else Q(K.__webglFramebuffer[re],D,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);_(T)?M(r.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Ae){for(let re=0,ce=de.length;re<ce;re++){let Ee=de[re],W=n.get(Ee),ue=r.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ue=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ue,W.__webglTexture),ze(ue,Ee),Q(K.__webglFramebuffer,D,Ee,r.COLOR_ATTACHMENT0+re,ue,0),_(Ee)&&M(ue)}t.unbindTexture()}else{let re=r.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(re=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(re,xe.__webglTexture),ze(re,T),T.mipmaps.length>0)for(let ce=0;ce<T.mipmaps.length;ce++)Q(K.__webglFramebuffer[ce],D,T,r.COLOR_ATTACHMENT0,re,ce);else Q(K.__webglFramebuffer,D,T,r.COLOR_ATTACHMENT0,re,0);_(T)?M(re):T.mipmaps.length>0&&r.texParameteri(re,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&ee(D)}function V(D){let T=D.textures;for(let K=0,xe=T.length;K<xe;K++){let de=T[K];if(_(de)&&de.mipmapsAutoUpdate===!0){let be=w(D),Ae=n.get(de).__webglTexture;t.bindTexture(be,Ae),M(be),t.unbindTexture()}}}let ot=[];function et(D){if(D.samples>0){if(Se(D)===!1){let T=D.textures,K=D.width,xe=D.height,de=r.COLOR_BUFFER_BIT,be=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ae=n.get(D),re=T.length>1;if(re)for(let Ee=0;Ee<T.length;Ee++)t.bindFramebuffer(r.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ee,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Ae.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ee,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Ee=0;Ee<T.length;Ee++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(de|=r.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(de|=r.STENCIL_BUFFER_BIT)),re){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ee]);let W=n.get(T[Ee]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,W,0)}r.blitFramebuffer(0,0,K,xe,0,0,K,xe,de,r.NEAREST),l===!0&&(ot.length=0,ot.push(r.COLOR_ATTACHMENT0+Ee),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&ot.push(be),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ot))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),re)for(let Ee=0;Ee<T.length;Ee++){t.bindFramebuffer(r.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ee,r.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ee]);let W=n.get(T[Ee]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Ae.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ee,r.TEXTURE_2D,W,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let T=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function St(D){return Math.min(i.maxSamples,D.samples)}function Se(D){let T=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Mt(D){let T=a.render.frame;h.get(D)!==T&&(h.set(D,T),D.update())}function qe(D,T){let K=D.colorSpace,xe=D.format,de=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||K!==Fr&&K!==Ui&&(gt.getTransfer(K)===Tt?(xe!==On||de!==gn)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",K)),T}function je(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=k,this.getTextureUnits=b,this.setTextureUnits=F,this.setTexture2D=Z,this.setTexture2DArray=se,this.setTexture3D=pe,this.setTextureCube=le,this.rebindTextures=ge,this.setupRenderTarget=Ue,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=Se,this.dispose=q}function _y(r,e){function t(n,i=Ui){let s,a=gt.getTransfer(i);if(n===gn)return r.UNSIGNED_BYTE;if(n===fl)return r.UNSIGNED_SHORT_4_4_4_4;if(n===pl)return r.UNSIGNED_SHORT_5_5_5_1;if(n===yh)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===vh)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===gh)return r.BYTE;if(n===xh)return r.SHORT;if(n===fr)return r.UNSIGNED_SHORT;if(n===dl)return r.INT;if(n===ri)return r.UNSIGNED_INT;if(n===ai)return r.FLOAT;if(n===Jt)return r.HALF_FLOAT;if(n===_h)return r.ALPHA;if(n===Mh)return r.RGB;if(n===On)return r.RGBA;if(n===Ii)return r.DEPTH_COMPONENT;if(n===oi)return r.DEPTH_STENCIL;if(n===bh)return r.RED;if(n===ml)return r.RED_INTEGER;if(n===ts)return r.RG;if(n===gl)return r.RG_INTEGER;if(n===xl)return r.RGBA_INTEGER;if(n===ba||n===Sa||n===Ea||n===wa)if(a===Tt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ba)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ea)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ba)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ea)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yl||n===vl||n===_l||n===Ml)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===yl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_l)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ml)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bl||n===Sl||n===El||n===wl||n===Tl||n===Ta||n===Al)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===bl||n===Sl)return a===Tt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===El)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===wl)return s.COMPRESSED_R11_EAC;if(n===Tl)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Ta)return s.COMPRESSED_RG11_EAC;if(n===Al)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Rl||n===Cl||n===Pl||n===Il||n===Dl||n===Ll||n===Nl||n===Ul||n===Ol||n===Fl||n===kl||n===zl||n===Bl||n===Hl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Rl)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cl)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pl)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Il)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dl)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ll)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nl)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ul)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ol)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fl)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kl)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zl)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bl)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hl)return a===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gl||n===Vl||n===Wl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Gl)return a===Tt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xl||n===ql||n===Aa||n===Yl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Xl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ql)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Aa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ni?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var My=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,by=`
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

}`,Kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new $r(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new wt({vertexShader:My,fragmentShader:by,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new me(new vt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jh=class extends fi{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new Kh,p={},v=t.getContextAttributes(),_=null,M=null,w=[],E=[],y=new fe,S=null,P=null,C=new an;C.viewport=new Ht;let N=new an;N.viewport=new Ht;let R=[C,N],z=new rl,I=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let Z=w[O];return Z===void 0&&(Z=new er,w[O]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(O){let Z=w[O];return Z===void 0&&(Z=new er,w[O]=Z),Z.getGripSpace()},this.getHand=function(O){let Z=w[O];return Z===void 0&&(Z=new er,w[O]=Z),Z.getHandSpace()};function Y(O){let Z=E.indexOf(O.inputSource);if(Z===-1)return;let se=w[Z];se!==void 0&&(se.update(O.inputSource,O.frame,c||a),se.dispatchEvent({type:O.type,data:O.inputSource}))}function B(){i.removeEventListener("select",Y),i.removeEventListener("selectstart",Y),i.removeEventListener("selectend",Y),i.removeEventListener("squeeze",Y),i.removeEventListener("squeezestart",Y),i.removeEventListener("squeezeend",Y),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",ie);for(let O=0;O<w.length;O++){let Z=E[O];Z!==null&&(E[O]=null,w[O].disconnect(Z))}I=null,q=null,g.reset();for(let O in p)delete p[O];if(e.setRenderTarget(_),f=null,d=null,u=null,i=null,M=null,H.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(y.width,y.height,!1),P!==null){let O=P.camera;O.fov=P.fov,O.zoom=P.zoom,O.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){s=O,n.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,n.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(O){if(i=O,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",Y),i.addEventListener("selectstart",Y),i.addEventListener("selectend",Y),i.addEventListener("squeeze",Y),i.addEventListener("squeezestart",Y),i.addEventListener("squeezeend",Y),i.addEventListener("end",B),i.addEventListener("inputsourceschange",ie),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,pe=null,le=null;v.depth&&(le=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=v.stencil?oi:Ii,pe=v.stencil?Ni:ri);let he={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(he),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new qt(d.textureWidth,d.textureHeight,{format:On,type:gn,depthTexture:new ii(d.textureWidth,d.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let se={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,se),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new qt(f.framebufferWidth,f.framebufferHeight,{format:On,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),H.setContext(i),H.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ie(O){for(let Z=0;Z<O.removed.length;Z++){let se=O.removed[Z],pe=E.indexOf(se);pe>=0&&(E[pe]=null,w[pe].disconnect(se))}for(let Z=0;Z<O.added.length;Z++){let se=O.added[Z],pe=E.indexOf(se);if(pe===-1){for(let he=0;he<w.length;he++)if(he>=E.length){E.push(se),pe=he;break}else if(E[he]===null){E[he]=se,pe=he;break}if(pe===-1)break}let le=w[pe];le&&le.connect(se)}}function U(O,Z){Z===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(Z.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(i===null)return;let Z=O.near,se=O.far;g.texture!==null&&(g.depthNear>0&&(Z=g.depthNear),g.depthFar>0&&(se=g.depthFar)),z.near=N.near=C.near=Z,z.far=N.far=C.far=se,(I!==z.near||q!==z.far)&&(i.updateRenderState({depthNear:z.near,depthFar:z.far}),I=z.near,q=z.far),z.layers.mask=O.layers.mask|6,C.layers.mask=z.layers.mask&-5,N.layers.mask=z.layers.mask&-3;let pe=O.parent,le=z.cameras;U(z,pe);for(let he=0;he<le.length;he++)U(le[he],pe);z.projectionMatrix.copy(C.projectionMatrix),z.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&O.isPerspectiveCamera&&(P={camera:O,fov:O.fov,zoom:O.zoom}),k(O,z,pe)};function k(O,Z,se){se===null?O.matrix.copy(Z.matrixWorld):(O.matrix.copy(se.matrixWorld),O.matrix.invert(),O.matrix.multiply(Z.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(Z.projectionMatrix),O.projectionMatrixInverse.copy(Z.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=ms*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(O){l=O,d!==null&&(d.fixedFoveation=O),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=O)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(O){return p[O]};let b=null;function F(O,Z){if(h=Z.getViewerPose(c||a),m=Z,h!==null){let se=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let pe=!1;se.length!==z.cameras.length&&(z.cameras.length=0,pe=!0);for(let Te=0;Te<se.length;Te++){let ze=se[Te],tt=null;if(f!==null)tt=f.getViewport(ze);else{let ye=u.getViewSubImage(d,ze);tt=ye.viewport,Te===0&&(e.setRenderTargetTextures(M,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(M))}let oe=R[Te];oe===void 0&&(oe=new an,oe.layers.enable(Te),oe.viewport=new Ht,R[Te]=oe),oe.matrix.fromArray(ze.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(ze.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(tt.x,tt.y,tt.width,tt.height),Te===0&&(z.matrix.copy(oe.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),pe===!0&&z.cameras.push(oe)}let le=i.enabledFeatures;if(le&&le.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Te=u.getDepthInformation(se[0]);Te&&Te.isValid&&Te.texture&&g.init(Te,i.renderState)}if(le&&le.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Te=0;Te<se.length;Te++){let ze=se[Te].camera;if(ze){let tt=p[ze];tt||(tt=new $r,p[ze]=tt);let oe=u.getCameraImage(ze);tt.sourceTexture=oe}}}}for(let se=0;se<w.length;se++){let pe=E[se],le=w[se];pe!==null&&le!==void 0&&le.update(pe,Z,c||a)}b&&b(O,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),m=null}let H=new vf;H.setAnimationLoop(F),this.setAnimationLoop=function(O){b=O},this.dispose=function(){}}},Sy=new ut,Cf=new it;Cf.set(-1,0,0,0,1,0,0,0,1);function Ey(r,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Lh(r)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,v,_,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(g,p):p.isMeshLambertMaterial?(s(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,M)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),x(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,v,_):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Zt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Zt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=e.get(p),_=v.envMap,M=v.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(Sy.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Cf),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=_*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Zt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function wy(r,e,t,n){let i={},s={};function a(v,_){let M=_.program;n.uniformBlockBinding(v,M,i[v.id])}function o(v,_){let M=i[v.id];M===void 0&&(m(v),M=l(v),i[v.id]=M,v.addEventListener("dispose",g));let w=_.program;n.updateUBOMapping(v,w);let E=e.render.frame;s[v.id]!==E&&(c(v),s[v.id]=E)}function l(v){let _=r.createBuffer(),M=v.__size,w=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,M,w),r.bindBuffer(r.UNIFORM_BUFFER,null),_}function c(v){let _=i[v.id],M=v.uniforms,w=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let E=0,y=M.length;E<y;E++){let S=M[E];if(Array.isArray(S))for(let P=0,C=S.length;P<C;P++)h(S[P],E,P,w);else h(S,E,0,w)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(v,_,M,w){if(d(v,_,M,w)===!0){let E=v.__offset,y=v.value;if(Array.isArray(y)){let S=0;for(let P=0;P<y.length;P++){let C=y[P],N=x(C,!0);u(C,v.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,v.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,E,v.__data)}}function u(v,_,M){typeof v=="number"||typeof v=="boolean"?_[M]=v:v.isMatrix3?(_[M]=v.elements[0],_[M+1]=v.elements[1],_[M+2]=v.elements[2],_[M+3]=0,_[M+4]=v.elements[3],_[M+5]=v.elements[4],_[M+6]=v.elements[5],_[M+7]=0,_[M+8]=v.elements[6],_[M+9]=v.elements[7],_[M+10]=v.elements[8],_[M+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-M),M):v.toArray(_,M)}function d(v,_,M,w){let E=v.value,y=_+"_"+M;if(Array.isArray(E)){w[y]===void 0&&(w[y]=[]);let S=w[y],P=!1;for(let C=0;C<E.length;C++)f(E[C],S,C)===!0&&(P=!0);return P}return f(E,w,y)}function f(v,_,M){if(_[M]===void 0)return typeof v=="number"||typeof v=="boolean"?_[M]=v:ArrayBuffer.isView(v)?_[M]=v.slice():_[M]=v.clone(),!0;{let w=_[M];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return _[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function m(v){let _=v.uniforms,M=0,w=16;for(let y=0,S=_.length;y<S;y++){let P=Array.isArray(_[y])?_[y]:[_[y]];for(let C=0,N=P.length;C<N;C++){let R=P[C],z=Array.isArray(R.value)?R.value:[R.value],I=Array.isArray(_[y])||Array.isArray(R.value),q=M;for(let B=0,ie=z.length;B<ie;B++){let U=z[B],k=x(U,I),b=M%w,F=b%k.boundary,H=b+F;M+=F,H!==0&&w-H<k.storage&&(M+=w-H),B===0&&(q=M),M+=k.storage}let Y=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new Y((M-q)/Float32Array.BYTES_PER_ELEMENT),R.__offset=q}}let E=M%w;return E>0&&(M+=w-E),v.__size=M,v.__cache={},this}function x(v,_){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(v){let _=v.target;_.removeEventListener("dispose",g),r.deleteBuffer(i[_.id]),delete i[_.id],delete s[_.id]}function p(){for(let v in i)r.deleteBuffer(i[v]);i={},s={}}return{bind:a,update:o,dispose:p}}var Ty=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mi=null;function Ay(){return mi===null&&(mi=new Yi(Ty,16,16,ts,Jt),mi.name="DFG_LUT",mi.minFilter=_n,mi.magFilter=_n,mi.wrapS=di,mi.wrapT=di,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}var Jl=class{constructor(e={}){let{canvas:t=zd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=gn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=f,g=new Set([xl,gl,ml]),p=new Set([gn,ri,fr,Ni,fl,pl]),v=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},w=null,E=null,y=[],S=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,R=null,z=null,I=null,q=null;this._outputColorSpace=Dt;let Y=0,B=0,ie=null,U=-1,k=null,b=new Ht,F=new Ht,H=null,O=new Ve(0),Z=0,se=t.width,pe=t.height,le=1,he=null,Ce=null,Te=new Ht(0,0,se,pe),ze=new Ht(0,0,se,pe),tt=!1,oe=new Zi,ye=new ko,ve=!1,$=!1,Q=new ut,_e=new L,G=new Ht,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function Ue(){return ie===null?le:1}let V=n;function ot(A,X){return t.getContext(A,X)}let et,St,Se,Mt,qe,je,D,T,K,xe,de,be,Ae,re,ce,Ee,W,ue,ae,Pe,we,Re,Ye;try{let A={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",ct,!1),t.addEventListener("webglcontextcreationerror",Le,!1),V===null){let X="webgl2";if(V=ot(X,A),V===null)throw ot(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ht()}catch(A){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),nt("WebGLRenderer: "+A.message),A}function ht(){et=new kx(V),et.init(),we=new _y(V,et),St=new Ax(V,et,e,we),Se=new yy(V,et),St.reversedDepthBuffer&&d&&Se.buffers.depth.setReversed(!0),z=V.createFramebuffer(),I=V.createFramebuffer(),q=V.createFramebuffer(),Mt=new Hx(V),qe=new sy,je=new vy(V,et,Se,qe,St,we,Mt),D=new Fx(C),T=new Vp(V),Re=new wx(V,T),K=new zx(V,T,Mt,Re),xe=new Vx(V,K,T,Re,Mt),ue=new Gx(V,St,je),ce=new Rx(qe),de=new iy(C,D,et,St,Re,ce),be=new Ey(C,qe),Ae=new ay,re=new dy(et),W=new Ex(C,D,Se,xe,m,l),Ee=new xy(C,xe,St),Ye=new wy(V,Mt,St,Se),ae=new Tx(V,et,Mt),Pe=new Bx(V,et,Mt),Mt.programs=de.programs,C.capabilities=St,C.extensions=et,C.properties=qe,C.renderLists=Ae,C.shadowMap=Ee,C.state=Se,C.info=Mt}x!==gn&&(P=new Xx(x,t.width,t.height,o,i,s));let Me=new Jh(C,V);this.xr=Me,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let A=et.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=et.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(A){A!==void 0&&(le=A,this.setSize(se,pe,!1))},this.getSize=function(A){return A.set(se,pe)},this.setSize=function(A,X,te=!0){if(Me.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}se=A,pe=X,t.width=Math.floor(A*le),t.height=Math.floor(X*le),te===!0&&(t.style.width=A+"px",t.style.height=X+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,X)},this.getDrawingBufferSize=function(A){return A.set(se*le,pe*le).floor()},this.setDrawingBufferSize=function(A,X,te){se=A,pe=X,le=te,t.width=Math.floor(A*te),t.height=Math.floor(X*te),this.setViewport(0,0,A,X)},this.setEffects=function(A){if(x===gn){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let X=0;X<A.length;X++)if(A[X].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(b)},this.getViewport=function(A){return A.copy(Te)},this.setViewport=function(A,X,te,J){A.isVector4?Te.set(A.x,A.y,A.z,A.w):Te.set(A,X,te,J),Se.viewport(b.copy(Te).multiplyScalar(Ue()).round())},this.getScissor=function(A){return A.copy(ze)},this.setScissor=function(A,X,te,J){A.isVector4?ze.set(A.x,A.y,A.z,A.w):ze.set(A,X,te,J),Se.scissor(F.copy(ze).multiplyScalar(Ue()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(A){Se.setScissorTest(tt=A)},this.setOpaqueSort=function(A){he=A},this.setTransparentSort=function(A){Ce=A},this.getClearColor=function(A){return A.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor(...arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha(...arguments)},this.clear=function(A=!0,X=!0,te=!0){let J=0;if(A){let j=!1;if(ie!==null){let De=ie.texture.format;j=g.has(De)}if(j){let De=ie.texture.type,Be=p.has(De),Ie=W.getClearColor(),Oe=W.getClearAlpha(),We=Ie.r,lt=Ie.g,xt=Ie.b;Be?(v[0]=We,v[1]=lt,v[2]=xt,v[3]=Oe,V.clearBufferuiv(V.COLOR,0,v)):(_[0]=We,_[1]=lt,_[2]=xt,_[3]=Oe,V.clearBufferiv(V.COLOR,0,_))}else J|=V.COLOR_BUFFER_BIT}X&&(J|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(J|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&V.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),R=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),W.dispose(),Ae.dispose(),re.dispose(),je.dispose(),qe.dispose(),D.dispose(),xe.dispose(),K.dispose(),Re.dispose(),Ye.dispose(),de.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",mu),Me.removeEventListener("sessionend",gu),as.stop()};function Ke(A){A.preventDefault(),Br("WebGLRenderer: Context Lost."),N=!0}function ct(){Br("WebGLRenderer: Context Restored."),N=!1;let A=Mt.autoReset,X=Ee.enabled,te=Ee.autoUpdate,J=Ee.needsUpdate,j=Ee.type;ht(),Mt.autoReset=A,Ee.enabled=X,Ee.autoUpdate=te,Ee.needsUpdate=J,Ee.type=j}function Le(A){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function It(A){let X=A.target;X.removeEventListener("dispose",It),nn(X)}function nn(A){Fi(A),qe.remove(A)}function Fi(A){let X=qe.get(A).programs;X!==void 0&&(X.forEach(function(te){de.releaseProgram(te)}),A.isShaderMaterial&&de.releaseShaderCache(A))}this.renderBufferDirect=function(A,X,te,J,j,De){X===null&&(X=ee);let Be=j.isMesh&&j.matrixWorld.determinantAffine()<0,Ie=f0(A,X,te,J,j);Se.setMaterial(J,Be);let Oe=te.index,We=1;if(J.wireframe===!0){if(Oe=K.getWireframeAttribute(te),Oe===void 0)return;We=2}let lt=te.drawRange,xt=te.attributes.position,He=lt.start*We,yt=(lt.start+lt.count)*We;De!==null&&(He=Math.max(He,De.start*We),yt=Math.min(yt,(De.start+De.count)*We)),Oe!==null?(He=Math.max(He,0),yt=Math.min(yt,Oe.count)):xt!=null&&(He=Math.max(He,0),yt=Math.min(yt,xt.count));let $t=yt-He;if($t<0||$t===1/0)return;Re.setup(j,J,Ie,te,Oe);let kt,Ot=ae;if(Oe!==null&&(kt=T.get(Oe),Ot=Pe,Ot.setIndex(kt)),j.isMesh)J.wireframe===!0?(Se.setLineWidth(J.wireframeLinewidth*Ue()),Ot.setMode(V.LINES)):Ot.setMode(V.TRIANGLES);else if(j.isLine){let dn=J.linewidth;dn===void 0&&(dn=1),Se.setLineWidth(dn*Ue()),j.isLineSegments?Ot.setMode(V.LINES):j.isLineLoop?Ot.setMode(V.LINE_LOOP):Ot.setMode(V.LINE_STRIP)}else j.isPoints?Ot.setMode(V.POINTS):j.isSprite&&Ot.setMode(V.TRIANGLES);if(j.isBatchedMesh)if(et.get("WEBGL_multi_draw"))Ot.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let dn=j._multiDrawStarts,Ge=j._multiDrawCounts,yn=j._multiDrawCount,Rt=Oe?T.get(Oe).bytesPerElement:1,os=qe.get(J).currentProgram.getUniforms();for(let fn=0;fn<yn;fn++)os.setValue(V,"_gl_DrawID",fn),Ot.render(dn[fn]/Rt,Ge[fn])}else if(j.isInstancedMesh)Ot.renderInstances(He,$t,j.count);else if(te.isInstancedBufferGeometry){let dn=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Ge=Math.min(te.instanceCount,dn);Ot.renderInstances(He,$t,Ge)}else Ot.render(He,$t)};function pu(A,X,te,J){R!==null&&A.isNodeMaterial&&R.setObject(J,A),ve===!0&&ce.setState(A,te,!1),A.transparent===!0&&A.side===Nt&&A.forceSinglePass===!1?(A.side=Zt,A.needsUpdate=!0,br(A,X,J),A.side=Qi,A.needsUpdate=!0,br(A,X,J),A.side=Nt):br(A,X,J)}this.compile=function(A,X,te=null){te===null&&(te=A),R!==null&&R.renderStart(A,X,te),E=re.get(te),E.init(X),S.push(E),te.traverseVisible(function(j){j.isLight&&j.layers.test(X.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),A!==te&&A.traverseVisible(function(j){j.isLight&&j.layers.test(X.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),E.setupLights(),R!==null&&R.updateLights(E.state.lightsArray),$=this.localClippingEnabled,ve=ce.init(this.clippingPlanes,$),ve===!0&&ce.setGlobalState(this.clippingPlanes,X),R!==null&&Ee.render(E.state.shadowsArray,te,X);let J=new Set;return A.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let De=j.material;if(De)if(Array.isArray(De))for(let Be=0;Be<De.length;Be++){let Ie=De[Be];pu(Ie,te,X,j),J.add(Ie)}else pu(De,te,X,j),J.add(De)}),E=S.pop(),R!==null&&R.renderEnd(),J},this.compileAsync=function(A,X,te=null){let J=this.compile(A,X,te);return new Promise(j=>{function De(){if(J.forEach(function(Be){let Oe=qe.get(Be).currentProgram;(Oe===void 0||Oe.isReady())&&J.delete(Be)}),J.size===0){j(A);return}setTimeout(De,10)}et.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let bc=null;function u0(A){bc&&bc(A)}function mu(){as.stop()}function gu(){as.start()}let as=new vf;as.setAnimationLoop(u0),typeof self<"u"&&as.setContext(self),this.setAnimationLoop=function(A){bc=A,Me.setAnimationLoop(A),A===null?as.stop():as.start()},Me.addEventListener("sessionstart",mu),Me.addEventListener("sessionend",gu),this.render=function(A,X){if(X!==void 0&&X.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;R!==null&&R.renderStart(A,X);let te=Me.enabled===!0&&Me.isPresenting===!0,J=P!==null&&(ie===null||te)&&P.begin(C,ie);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(X),X=Me.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,X,ie),E=re.get(A,S.length),E.init(X),E.state.textureUnits=je.getTextureUnits(),S.push(E),Q.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?ye.setFromArrayCamera(X):oe.setFromProjectionMatrix(Q,Bn,X.reversedDepth),$=this.localClippingEnabled,ve=ce.init(this.clippingPlanes,$),w=Ae.get(A,y.length),w.init(),y.push(w),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){let Be=C.xr.getDepthSensingMesh();Be!==null&&Sc(Be,X,-1/0,C.sortObjects)}Sc(A,X,0,C.sortObjects),w.finish(),R!==null&&R.updateLights(E.state.lightsArray),C.sortObjects===!0&&w.sort(he,Ce),ge=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,ge&&W.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),ve===!0&&ce.beginShadows();let j=E.state.shadowsArray;if(Ee.render(j,A,X),ve===!0&&ce.endShadows(),(J&&P.hasRenderPass())===!1){let Be=w.opaque,Ie=w.transmissive;if(E.setupLights(),X.isArrayCamera){let Oe=X.cameras;if(Ie.length>0)for(let We=0,lt=Oe.length;We<lt;We++){let xt=Oe[We];yu(Be,Ie,A,xt)}ge&&W.render(A);for(let We=0,lt=Oe.length;We<lt;We++){let xt=Oe[We];xu(w,A,xt,xt.viewport)}}else Ie.length>0&&yu(Be,Ie,A,X),ge&&W.render(A),xu(w,A,X)}ie!==null&&B===0&&(je.updateMultisampleRenderTarget(ie),je.updateRenderTargetMipmap(ie)),J&&P.end(C),A.isScene===!0&&A.onAfterRender(C,A,X),Re.resetDefaultState(),U=-1,k=null,S.pop(),S.length>0?(E=S[S.length-1],je.setTextureUnits(E.state.textureUnits),ve===!0&&ce.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,R!==null&&R.renderEnd()};function Sc(A,X,te,J){if(A.visible===!1)return;if(A.layers.test(X.layers)){if(A.isGroup)te=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(X);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){let Be=X.isArrayCamera?ye:oe;if(!A.frustumCulled||A.intersectsFrustum(Be)){J&&G.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Q);let Ie=xe.update(A),Oe=A.material;Oe.visible&&w.push(A,Ie,Oe,te,G.z,null,X)}}else if(A.isMesh||A.isLine||A.isPoints){let Be=X.isArrayCamera?ye:oe;if(!A.frustumCulled||A.intersectsFrustum(Be)){let Ie=xe.update(A),Oe=A.material;if(J&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),G.copy(A.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),G.copy(Ie.boundingSphere.center)),G.applyMatrix4(A.matrixWorld).applyMatrix4(Q)),Array.isArray(Oe)){let We=Ie.groups;for(let lt=0,xt=We.length;lt<xt;lt++){let He=We[lt],yt=Oe[He.materialIndex];yt&&yt.visible&&w.push(A,Ie,yt,te,G.z,He,X)}}else Oe.visible&&w.push(A,Ie,Oe,te,G.z,null,X)}}}let De=A.children;for(let Be=0,Ie=De.length;Be<Ie;Be++)Sc(De[Be],X,te,J)}function xu(A,X,te,J){let{opaque:j,transmissive:De,transparent:Be}=A;E.setupLightsView(te),ve===!0&&ce.setGlobalState(C.clippingPlanes,te),J&&Se.viewport(b.copy(J)),j.length>0&&qa(j,X,te),De.length>0&&qa(De,X,te),Be.length>0&&qa(Be,X,te),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function yu(A,X,te,J){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[J.id]===void 0){let He=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[J.id]=new qt(1,1,{generateMipmaps:!0,type:He?Jt:gn,minFilter:Li,samples:Math.max(4,St.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}let De=E.state.transmissionRenderTarget[J.id],Be=J.viewport||b;De.setSize(Be.z*C.transmissionResolutionScale,Be.w*C.transmissionResolutionScale);let Ie=C.getRenderTarget(),Oe=C.getActiveCubeFace(),We=C.getActiveMipmapLevel();C.setRenderTarget(De),C.getClearColor(O),Z=C.getClearAlpha(),Z<1&&C.setClearColor(16777215,.5),C.clear(),ge&&W.render(te);let lt=C.toneMapping;C.toneMapping=pi;let xt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),E.setupLightsView(J),ve===!0&&ce.setGlobalState(C.clippingPlanes,J),qa(A,te,J),je.updateMultisampleRenderTarget(De),je.updateRenderTargetMipmap(De),et.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let yt=0,$t=X.length;yt<$t;yt++){let kt=X[yt],{object:Ot,geometry:dn,material:Ge,group:yn}=kt;if(Ge.side===Nt&&Ot.layers.test(J.layers)){let Rt=Ge.side;Ge.side=Zt,Ge.needsUpdate=!0,vu(Ot,te,J,dn,Ge,yn),Ge.side=Rt,Ge.needsUpdate=!0,He=!0}}He===!0&&(je.updateMultisampleRenderTarget(De),je.updateRenderTargetMipmap(De))}C.setRenderTarget(Ie,Oe,We),C.setClearColor(O,Z),xt!==void 0&&(J.viewport=xt),C.toneMapping=lt}function qa(A,X,te){let J=X.isScene===!0?X.overrideMaterial:null;for(let j=0,De=A.length;j<De;j++){let Be=A[j],{object:Ie,geometry:Oe,group:We}=Be,lt=Be.material;lt.allowOverride===!0&&J!==null&&(lt=J),Ie.layers.test(te.layers)&&vu(Ie,X,te,Oe,lt,We)}}function vu(A,X,te,J,j,De){R!==null&&j.isNodeMaterial&&R.setObject(A,j),A.onBeforeRender(C,X,te,J,j,De),A.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),j.onBeforeRender(C,X,te,J,A,De),j.transparent===!0&&j.side===Nt&&j.forceSinglePass===!1?(j.side=Zt,j.needsUpdate=!0,C.renderBufferDirect(te,X,J,j,A,De),j.side=Qi,j.needsUpdate=!0,C.renderBufferDirect(te,X,J,j,A,De),j.side=Nt):C.renderBufferDirect(te,X,J,j,A,De),A.onAfterRender(C,X,te,J,j,De)}function _u(A){let X=0;for(let te of A)te.texture!==null&&X++;return X}function br(A,X,te){X.isScene!==!0&&(X=ee);let J=qe.get(A),j=E.state.lights,De=E.state.shadowsArray,Be=j.state.version,Ie=de.getParameters(A,j.state,De,X,te,E.state.lightProbeGridArray),Oe=de.getProgramCacheKey(Ie),We=J.programs;J.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?X.environment:null,J.fog=X.fog;let lt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;J.envMap=D.get(A.envMap||J.environment,lt),J.envMapRotation=J.environment!==null&&A.envMap===null?X.environmentRotation:A.envMapRotation,We===void 0&&(A.addEventListener("dispose",It),We=new Map,J.programs=We,J.programVariants=new Map);let xt=We.get(Oe);if(xt!==void 0){if(J.currentProgram===xt&&J.lightsStateVersion===Be)return bu(A,Ie),xt}else Ie.uniforms=de.getUniforms(A),R!==null&&A.isNodeMaterial&&R.build(A,te,Ie),A.onBeforeCompile(Ie,C),xt=de.acquireProgram(Ie,Oe),We.set(Oe,xt),J.uniforms=Ie.uniforms;let He=J.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(He.clippingPlanes=ce.uniform),bu(A,Ie),J.needsLights=m0(A),J.lightsStateVersion=Be,J.needsLights&&(He.ambientLightColor.value=j.state.ambient,He.lightProbe.value=j.state.probe,He.sunLights.value=j.state.sun,He.sunLightShadows.value=j.state.sunShadow,He.directionalLights.value=j.state.directional,He.directionalLightShadows.value=j.state.directionalShadow,He.spotLights.value=j.state.spot,He.spotLightShadows.value=j.state.spotShadow,He.rectAreaLights.value=j.state.rectArea,He.ltc_1.value=j.state.rectAreaLTC1,He.ltc_2.value=j.state.rectAreaLTC2,He.pointLights.value=j.state.point,He.pointLightShadows.value=j.state.pointShadow,He.hemisphereLights.value=j.state.hemi,He.sunShadowMatrix.value=j.state.sunShadowMatrix,He.sunShadowCascade.value=j.state.sunShadowCascade,He.directionalShadowMatrix.value=j.state.directionalShadowMatrix,He.spotLightMatrix.value=j.state.spotLightMatrix,He.spotLightMap.value=j.state.spotLightMap,He.pointShadowMatrix.value=j.state.pointShadowMatrix),J.numLightProbeGrids=_u(E.state.lightProbeGridArray),J.currentProgram=xt,J.uniformsList=null,xt}function d0(A,X,te,J,j){let De=qe.get(A),Be=De.currentProgram.id+","+J+","+j,Ie=De.programVariants.get(Be);return Ie===void 0?(Ie=br(A,X,te),De.programVariants.set(Be,Ie)):(De.currentProgram=Ie,De.uniformsList=null,De.outputColorSpace=J,De.toneMapping=j),Ie}function Mu(A){if(A.uniformsList===null){let X=A.currentProgram.getUniforms();A.uniformsList=pr.seqWithValue(X.seq,A.uniforms)}return A.uniformsList}function bu(A,X){let te=qe.get(A);te.outputColorSpace=X.outputColorSpace,te.batching=X.batching,te.batchingColor=X.batchingColor,te.instancing=X.instancing,te.instancingColor=X.instancingColor,te.instancingMorph=X.instancingMorph,te.skinning=X.skinning,te.morphTargets=X.morphTargets,te.morphNormals=X.morphNormals,te.morphColors=X.morphColors,te.morphTargetsCount=X.morphTargetsCount,te.numClippingPlanes=X.numClippingPlanes,te.numIntersection=X.numClipIntersection,te.vertexAlphas=X.vertexAlphas,te.vertexTangents=X.vertexTangents,te.toneMapping=X.toneMapping}function f0(A,X,te,J,j){X.isScene!==!0&&(X=ee),je.resetTextureUnits();let De=X.fog,Be=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?X.environment:null,Ie=ie===null?C.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:gt.workingColorSpace,Oe=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,We=D.get(J.envMap||Be,Oe),lt=J.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,xt=!!te.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),He=!!te.morphAttributes.position,yt=!!te.morphAttributes.normal,$t=!!te.morphAttributes.color,kt=pi;J.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(kt=C.toneMapping);let Ot=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,dn=Ot!==void 0?Ot.length:0,Ge=qe.get(J),yn=E.state.lights;if(ve===!0&&($===!0||A!==k)){let Gt=A===k&&J.id===U;ce.setState(J,A,Gt)}let Rt=!1,os=!1;J.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==yn.state.version||j.isBatchedMesh&&Ge.batching===!1||!j.isBatchedMesh&&Ge.batching===!0||j.isBatchedMesh&&Ge.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Ge.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Ge.instancing===!1||!j.isInstancedMesh&&Ge.instancing===!0||j.isSkinnedMesh&&Ge.skinning===!1||!j.isSkinnedMesh&&Ge.skinning===!0||j.isInstancedMesh&&Ge.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ge.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ge.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ge.instancingMorph===!1&&j.morphTexture!==null||Ge.envMap!==We||J.fog===!0&&Ge.fog!==De||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==ce.numPlanes||Ge.numIntersection!==ce.numIntersection)||Ge.vertexAlphas!==lt||Ge.vertexTangents!==xt||Ge.morphTargets!==He||Ge.morphNormals!==yt||Ge.morphColors!==$t||Ge.morphTargetsCount!==dn||Ge.numLightProbeGrids!==_u(E.state.lightProbeGridArray)?Rt=!0:(Ge.outputColorSpace!==Ie||Ge.toneMapping!==kt)&&(os=!0):(Rt=!0,Ge.__version=J.version);let fn=Ge.currentProgram;(Rt===!0||os===!0)&&(fn=os===!0?d0(J,X,j,Ie,kt):br(J,X,j),R&&J.isNodeMaterial&&R.onUpdateProgram(J,fn,Ge));let Ya=!1,ki=!1,ls=!1,Et=fn.getUniforms(),cn=Ge.uniforms;if(Se.useProgram(fn.program)&&(Ya=!0,ki=!0,ls=!0),J.id!==U&&(U=J.id,ki=!0),Ya||k!==A){Se.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Et.setValue(V,"projectionMatrix",A.projectionMatrix),Et.setValue(V,"viewMatrix",A.matrixWorldInverse);let sn=Et.map.cameraPosition;sn!==void 0&&sn.setValue(V,_e.setFromMatrixPosition(A.matrixWorld)),St.logarithmicDepthBuffer&&Et.setValue(V,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Et.setValue(V,"isOrthographic",A.isOrthographicCamera===!0),k!==A&&(k=A,ki=!0,ls=!0)}if(Ge.needsLights&&(yn.state.sunShadowMap.length>0&&Et.setValue(V,"sunShadowMap",yn.state.sunShadowMap,je),yn.state.directionalShadowMap.length>0&&Et.setValue(V,"directionalShadowMap",yn.state.directionalShadowMap,je),yn.state.spotShadowMap.length>0&&Et.setValue(V,"spotShadowMap",yn.state.spotShadowMap,je),yn.state.pointShadowMap.length>0&&Et.setValue(V,"pointShadowMap",yn.state.pointShadowMap,je)),j.isSkinnedMesh){Et.setOptional(V,j,"bindMatrix"),Et.setOptional(V,j,"bindMatrixInverse");let Gt=j.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),Et.setValue(V,"boneTexture",Gt.boneTexture,je))}j.isBatchedMesh&&(Et.setOptional(V,j,"batchingTexture"),Et.setValue(V,"batchingTexture",j._matricesTexture,je),Et.setOptional(V,j,"batchingIdTexture"),Et.setValue(V,"batchingIdTexture",j._indirectTexture,je),Et.setOptional(V,j,"batchingColorTexture"),j._colorsTexture!==null&&Et.setValue(V,"batchingColorTexture",j._colorsTexture,je));let Jn=te.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&ue.update(j,te,fn),(ki||Ge.receiveShadow!==j.receiveShadow)&&(Ge.receiveShadow=j.receiveShadow,Et.setValue(V,"receiveShadow",j.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&X.environment!==null&&(cn.envMapIntensity.value=X.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=Ay()),ki){if(Et.setValue(V,"toneMappingExposure",C.toneMappingExposure),Ge.needsLights&&p0(cn,ls),De&&J.fog===!0&&be.refreshFogUniforms(cn,De),be.refreshMaterialUniforms(cn,J,le,pe,E.state.transmissionRenderTarget[A.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){let Gt=M,sn=0;for(let Si of E.state.lightProbeGridArray)Si.texture!==null&&(Gt.textures[sn]=Si.texture,Gt.min[sn]=Si.boundingBox.min,Gt.max[sn]=Si.boundingBox.max,Gt.resolution[sn]=Si.resolution,sn++);for(let Si in Gt)Gt[Si].length=sn;cn.probesSH.value=Gt.textures,cn.probesMin.value=Gt.min,cn.probesMax.value=Gt.max,cn.probesResolution.value=Gt.resolution}pr.upload(V,Mu(Ge),cn,je)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(pr.upload(V,Mu(Ge),cn,je),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Et.setValue(V,"center",j.center),Et.setValue(V,"modelViewMatrix",j.modelViewMatrix),Et.setValue(V,"normalMatrix",j.normalMatrix),Et.setValue(V,"modelMatrix",j.matrixWorld),J.uniformsGroups!==void 0){let Gt=J.uniformsGroups;for(let sn=0,Si=Gt.length;sn<Si;sn++){let Eu=Gt[sn];Ye.update(Eu,fn),Ye.bind(Eu,fn)}}return fn}function p0(A,X){A.ambientLightColor.needsUpdate=X,A.lightProbe.needsUpdate=X,A.sunLights.needsUpdate=X,A.sunLightShadows.needsUpdate=X,A.directionalLights.needsUpdate=X,A.directionalLightShadows.needsUpdate=X,A.pointLights.needsUpdate=X,A.pointLightShadows.needsUpdate=X,A.spotLights.needsUpdate=X,A.spotLightShadows.needsUpdate=X,A.rectAreaLights.needsUpdate=X,A.hemisphereLights.needsUpdate=X}function m0(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(A,X,te){let J=qe.get(A);J.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),qe.get(A.texture).__webglTexture=X,qe.get(A.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:te,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,X){let te=qe.get(A);te.__webglFramebuffer=X,te.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(A,X=0,te=0){ie=A,Y=X,B=te;let J=null,j=!1,De=!1;if(A){let Ie=qe.get(A);if(Ie.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(V.FRAMEBUFFER,Ie.__webglFramebuffer),b.copy(A.viewport),F.copy(A.scissor),H=A.scissorTest,Se.viewport(b),Se.scissor(F),Se.setScissorTest(H),U=-1;return}else if(Ie.__webglFramebuffer===void 0)je.setupRenderTarget(A);else if(Ie.__hasExternalTextures)je.rebindTextures(A,qe.get(A.texture).__webglTexture,qe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let lt=A.depthTexture;if(Ie.__boundDepthTexture!==lt){if(lt!==null&&qe.has(lt)&&(A.width!==lt.image.width||A.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(A)}}let Oe=A.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(De=!0);let We=qe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(We[X])?J=We[X][te]:J=We[X],j=!0):A.samples>0&&je.useMultisampledRTT(A)===!1?J=qe.get(A).__webglMultisampledFramebuffer:Array.isArray(We)?J=We[te]:J=We,b.copy(A.viewport),F.copy(A.scissor),H=A.scissorTest}else b.copy(Te).multiplyScalar(le).floor(),F.copy(ze).multiplyScalar(le).floor(),H=tt;if(te!==0&&(J=z),Se.bindFramebuffer(V.FRAMEBUFFER,J)&&Se.drawBuffers(A,J),Se.viewport(b),Se.scissor(F),Se.setScissorTest(H),j){let Ie=qe.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ie.__webglTexture,te)}else if(De){let Ie=X;for(let Oe=0;Oe<A.textures.length;Oe++){let We=qe.get(A.textures[Oe]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Oe,We.__webglTexture,te,Ie)}}else if(A!==null&&te!==0){let Ie=qe.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ie.__webglTexture,te)}U=-1};function Su(A){let X=qe.get(A);return(X.__readFormat!==A.format||X.__readType!==A.type)&&(X.__readFormat=A.format,X.__readType=A.type,X.__formatReadable=St.textureFormatReadable(A.format),X.__typeReadable=St.textureTypeReadable(A.type)),X}this.readRenderTargetPixels=function(A,X,te,J,j,De,Be,Ie=0){if(!(A&&A.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Be!==void 0&&(Oe=Oe[Be],Array.isArray(Oe)&&(Oe=Oe[0])),Oe){Se.bindFramebuffer(V.FRAMEBUFFER,Oe);try{let We=A.textures[Ie],lt=We.format,xt=We.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ie);let He=Su(We);if(He.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(He.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=A.width-J&&te>=0&&te<=A.height-j&&V.readPixels(X,te,J,j,we.convert(lt),we.convert(xt),De)}finally{let We=ie!==null?qe.get(ie).__webglFramebuffer:null;Se.bindFramebuffer(V.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(A,X,te,J,j,De,Be,Ie=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Be!==void 0&&(Oe=Oe[Be],Array.isArray(Oe)&&(Oe=Oe[0])),Oe)if(X>=0&&X<=A.width-J&&te>=0&&te<=A.height-j){Se.bindFramebuffer(V.FRAMEBUFFER,Oe);let We=A.textures[Ie],lt=We.format,xt=We.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ie);let He=Su(We);if(He.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(He.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let yt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,yt),V.bufferData(V.PIXEL_PACK_BUFFER,De.byteLength,V.STREAM_READ),V.readPixels(X,te,J,j,we.convert(lt),we.convert(xt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let $t=ie!==null?qe.get(ie).__webglFramebuffer:null;Se.bindFramebuffer(V.FRAMEBUFFER,$t);let kt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Hd(V,kt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,yt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,De),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(yt),V.deleteSync(kt),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,X=null,te=0){let J=Math.pow(2,-te),j=Math.floor(A.image.width*J),De=Math.floor(A.image.height*J),Be=X!==null?X.x:0,Ie=X!==null?X.y:0;je.setTexture2D(A,0),V.copyTexSubImage2D(V.TEXTURE_2D,te,0,0,Be,Ie,j,De),Se.unbindTexture()},this.copyTextureToTexture=function(A,X,te=null,J=null,j=0,De=0){let Be,Ie,Oe,We,lt,xt,He,yt,$t,kt=A.isCompressedTexture?A.mipmaps[De]:A.image;if(te!==null)Be=te.max.x-te.min.x,Ie=te.max.y-te.min.y,Oe=te.isBox3?te.max.z-te.min.z:1,We=te.min.x,lt=te.min.y,xt=te.isBox3?te.min.z:0;else{let Et=Math.pow(2,-j);Be=Math.floor(kt.width*Et),Ie=Math.floor(kt.height*Et),A.isDataArrayTexture?Oe=kt.depth:A.isData3DTexture?Oe=Math.floor(kt.depth*Et):Oe=1,We=0,lt=0,xt=0}J!==null?(He=J.x,yt=J.y,$t=J.z):(He=0,yt=0,$t=0);let Ot=we.convert(X.format),dn=we.convert(X.type),Ge;X.isData3DTexture?(je.setTexture3D(X,0),Ge=V.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(je.setTexture2DArray(X,0),Ge=V.TEXTURE_2D_ARRAY):(je.setTexture2D(X,0),Ge=V.TEXTURE_2D),Se.activeTexture(V.TEXTURE0),Se.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,X.flipY),Se.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Se.pixelStorei(V.UNPACK_ALIGNMENT,X.unpackAlignment);let yn=Se.getParameter(V.UNPACK_ROW_LENGTH),Rt=Se.getParameter(V.UNPACK_IMAGE_HEIGHT),os=Se.getParameter(V.UNPACK_SKIP_PIXELS),fn=Se.getParameter(V.UNPACK_SKIP_ROWS),Ya=Se.getParameter(V.UNPACK_SKIP_IMAGES);Se.pixelStorei(V.UNPACK_ROW_LENGTH,kt.width),Se.pixelStorei(V.UNPACK_IMAGE_HEIGHT,kt.height),Se.pixelStorei(V.UNPACK_SKIP_PIXELS,We),Se.pixelStorei(V.UNPACK_SKIP_ROWS,lt),Se.pixelStorei(V.UNPACK_SKIP_IMAGES,xt);let ki=A.isDataArrayTexture||A.isData3DTexture,ls=X.isDataArrayTexture||X.isData3DTexture;if(A.isDepthTexture){let Et=qe.get(A),cn=qe.get(X),Jn=qe.get(Et.__renderTarget),Gt=qe.get(cn.__renderTarget);Se.bindFramebuffer(V.READ_FRAMEBUFFER,Jn.__webglFramebuffer),Se.bindFramebuffer(V.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let sn=0;sn<Oe;sn++)ki&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,qe.get(A).__webglTexture,j,xt+sn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,qe.get(X).__webglTexture,De,$t+sn)),V.blitFramebuffer(We,lt,We+Be,lt+Ie,He,yt,He+Be,yt+Ie,V.DEPTH_BUFFER_BIT,V.NEAREST);Se.bindFramebuffer(V.READ_FRAMEBUFFER,null),Se.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(j!==0||A.isRenderTargetTexture||qe.has(A)){let Et=qe.get(A),cn=qe.get(X);Se.bindFramebuffer(V.READ_FRAMEBUFFER,I),Se.bindFramebuffer(V.DRAW_FRAMEBUFFER,q);for(let Jn=0;Jn<Oe;Jn++)ki?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Et.__webglTexture,j,xt+Jn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Et.__webglTexture,j),ls?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,cn.__webglTexture,De,$t+Jn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,cn.__webglTexture,De),j!==0?V.blitFramebuffer(We,lt,We+Be,lt+Ie,He,yt,He+Be,yt+Ie,V.COLOR_BUFFER_BIT,V.NEAREST):ls?V.copyTexSubImage3D(Ge,De,He,yt,$t+Jn,We,lt,Be,Ie):V.copyTexSubImage2D(Ge,De,He,yt,We,lt,Be,Ie);Se.bindFramebuffer(V.READ_FRAMEBUFFER,null),Se.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ls?A.isDataTexture||A.isData3DTexture?V.texSubImage3D(Ge,De,He,yt,$t,Be,Ie,Oe,Ot,dn,kt.data):X.isCompressedArrayTexture?V.compressedTexSubImage3D(Ge,De,He,yt,$t,Be,Ie,Oe,Ot,kt.data):V.texSubImage3D(Ge,De,He,yt,$t,Be,Ie,Oe,Ot,dn,kt):A.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,De,He,yt,Be,Ie,Ot,dn,kt.data):A.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,De,He,yt,kt.width,kt.height,Ot,kt.data):V.texSubImage2D(V.TEXTURE_2D,De,He,yt,Be,Ie,Ot,dn,kt);Se.pixelStorei(V.UNPACK_ROW_LENGTH,yn),Se.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Rt),Se.pixelStorei(V.UNPACK_SKIP_PIXELS,os),Se.pixelStorei(V.UNPACK_SKIP_ROWS,fn),Se.pixelStorei(V.UNPACK_SKIP_IMAGES,Ya),De===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&V.generateMipmap(Ge),Se.unbindTexture()},this.initRenderTarget=function(A){qe.get(A).__webglFramebuffer===void 0&&je.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?je.setTextureCube(A,0):A.isData3DTexture?je.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?je.setTexture2DArray(A,0):je.setTexture2D(A,0),Se.unbindTexture()},this.resetState=function(){Y=0,B=0,ie=null,Se.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};function Rs(r){let e=r>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function yi(r,e,t=5,n=4){let i=Rs(e),s=new Float32Array(r*r),a=1,o=0;for(let l=0;l<t;l++){let c=n<<l,h=new Float32Array(c*c);for(let u=0;u<h.length;u++)h[u]=i();for(let u=0;u<r;u++){let d=u/r*c,f=Math.floor(d),m=d-f,x=m*m*(3-2*m);for(let g=0;g<r;g++){let p=g/r*c,v=Math.floor(p),_=p-v,M=_*_*(3-2*_),w=h[f%c*c+v%c],E=h[f%c*c+(v+1)%c],y=h[(f+1)%c*c+v%c],S=h[(f+1)%c*c+(v+1)%c];s[u*r+g]+=a*((w*(1-M)+E*M)*(1-x)+(y*(1-M)+S*M)*x)}}o+=a,a*=.5}for(let l=0;l<s.length;l++)s[l]/=o;return s}function Fn(r){let e=document.createElement("canvas");return e.width=e.height=r,e}function tc(r,e,t){let n=Fn(e),i=n.getContext("2d"),s=i.createImageData(e,e);for(let a=0;a<e;a++)for(let o=0;o<e;o++){let l=r[a*e+(o-1+e)%e],c=r[a*e+(o+1)%e],h=r[(a-1+e)%e*e+o],u=r[(a+1)%e*e+o],d=(l-c)*t,f=(h-u)*t,m=1,x=Math.hypot(d,f,m),g=(a*e+o)*4;s.data[g]=(d/x*.5+.5)*255,s.data[g+1]=(f/x*.5+.5)*255,s.data[g+2]=(m/x*.5+.5)*255,s.data[g+3]=255}return i.putImageData(s,0,0),n}function vi(r,e=!0,t=1){let n=new hn(r);return n.wrapS=n.wrapT=Hn,n.repeat.set(t,t),n.anisotropy=8,e&&(n.colorSpace=Dt),n}function xi(r,e,t,n=3){let i=yi(r,e,6,4),s=yi(r,e+99,4,16),a=Fn(r),o=Fn(r),l=a.getContext("2d"),c=o.getContext("2d"),h=l.createImageData(r,r),u=c.createImageData(r,r),d=new Float32Array(r*r),f=Rs(e+7);for(let m=0;m<r;m++)for(let x=0;x<r;x++){let g=m*r+x,p=t(x/r,m/r,i[g],s[g],f);h.data[g*4]=p.c[0],h.data[g*4+1]=p.c[1],h.data[g*4+2]=p.c[2],h.data[g*4+3]=255;let v=Math.max(0,Math.min(255,p.r*255));u.data[g*4]=u.data[g*4+1]=u.data[g*4+2]=v,u.data[g*4+3]=255,d[g]=p.h}return l.putImageData(h,0,0),c.putImageData(u,0,0),{map:vi(a),normalMap:vi(tc(d,r,n),!1),roughnessMap:vi(o,!1)}}var Wt=r=>Math.max(0,Math.min(255,r)),hi=(r,e,t)=>r+(e-r)*t;function Pf(){let r={};return r.concrete=xi(256,11,(e,t,n,i,s)=>{let a=105+n*70+(i-.5)*25+(s()-.5)*14,o=Math.max(0,n-.62)*120;return{c:[Wt(a-o),Wt(a-o*.9),Wt(a+4-o)],r:.75+i*.2,h:n+i*.3}}),r.asphalt=xi(512,23,(e,t,n,i,s)=>{let a=s()*30,o=38+a+i*18,l=n>.56?1:n>.52?(n-.52)/.04:0,c=hi(o,22,l);return{c:[Wt(c),Wt(c+1),Wt(c+5)],r:hi(.55+i*.2,.04,l),h:(1-l)*(a/30)*.6}},2.5),r.drywall=xi(256,31,(e,t,n,i,s)=>{let a=t>.72,o=a?[70,74,72]:[176,172,160],l=(n-.5)*30+(s()-.5)*6,c=a?0:Math.max(0,t-.45)*25*n;return o=o.map(h=>Wt(h+l-c)),Math.abs(t-.72)<.008&&(o=[40,40,40]),{c:o,r:a?.5:.85,h:n*.4+(Math.abs(t-.72)<.01?1:0)}},2),r.brick=xi(256,47,(e,t,n,i,s)=>{let l=Math.floor(t*12),c=l%2?.5/6:0,h=(e+c)*6%1,u=t*12%1,d=h<.05||u<.09,f=Math.floor((e+c)*6)*31+l*17,m=(Math.sin(f*12.9898)*43758.5453%1+1)%1,x=d?[92,88,82]:[hi(110,150,m),hi(48,66,m),hi(36,46,m)];return x=x.map(g=>Wt(g+(n-.5)*40+(s()-.5)*10)),{c:x,r:d?.95:.8,h:d?0:.6+i*.4}},4),r.wood=xi(256,59,(e,t,n,i,s)=>{let o=Math.floor(e*5),l=e*5%1,c=(Math.sin(o*78.233)*43758.5453%1+1)%1,h=Math.sin(t*40+n*8+o*3)*.5+.5,u=[hi(96,140,c)+h*22,hi(62,90,c)+h*14,hi(38,52,c)+h*8];return(l<.025||(t+o*.37)%1<.008)&&(u=[30,22,16]),u=u.map(d=>Wt(d+(s()-.5)*8)),{c:u,r:.42+h*.2,h:l<.025?0:.5+h*.3}},2),r.tiles=xi(256,71,(e,t,n,i,s)=>{let o=e*4%1,l=t*4%1,c=o<.04||l<.04,h=(Math.floor(e*4)+Math.floor(t*4))%2,u=c?[70,70,66]:h?[196,194,186]:[150,160,158];return u=u.map(d=>Wt(d+(n-.5)*30)),{c:u,r:c?.9:.18+i*.15,h:c?0:1}},4),r.marble=xi(512,83,(e,t,n,i,s)=>{let a=Math.abs(Math.sin((e+t)*9+n*14+i*3)),o=Math.pow(1-a,18),l=4,c=e*l%1<.006||t*l%1<.006,h=34+n*20,u=[h+o*90,h+o*86,h+4+o*80];return c&&(u=[18,18,18]),{c:u.map(Wt),r:.08+i*.08,h:c?0:1}},1),r.carpet=xi(256,97,(e,t,n,i,s)=>{let a=s(),o=52+a*26+n*14;return{c:[Wt(o*.55),Wt(o*.62),Wt(o*.85)],r:.98,h:a}},1.5),r.container=xi(256,113,(e,t,n,i,s)=>{let a=Math.sin(e*Math.PI*24),o=Math.max(0,n-.55)*4;return{c:[hi(255,120,o)*.55+a*10,hi(255,60,o)*.18+a*6,hi(255,30,o)*.12].map(c=>Wt(c+(i-.5)*20)),r:.5+o*.4,h:a*.5+.5}},4),r.crate=xi(256,131,(e,t,n,i,s)=>{let l=t*4%1<.04,c=Math.sin(e*60+n*10)*.5+.5;return{c:(l?[28,20,12]:[130+c*30,96+c*22,58+c*10]).map(u=>Wt(u+(n-.5)*40)),r:.85,h:l?0:.6+c*.4}},3),r.camoTan=jh(141,[[120,104,78],[92,80,60],[140,124,96],[70,62,48]]),r.camoBlack=jh(151,[[40,42,44],[58,60,62],[30,30,32],[72,74,70]]),r.camoGreen=jh(161,[[74,82,60],[56,62,46],[96,100,76],[44,46,36]]),r.sky=(()=>{let e=Fn(512),t=e.getContext("2d"),n=t.createLinearGradient(0,0,0,512);n.addColorStop(0,"#05070c"),n.addColorStop(.45,"#0b1220"),n.addColorStop(.75,"#1c2430"),n.addColorStop(1,"#2b2a2c"),t.fillStyle=n,t.fillRect(0,0,512,512);let i=new hn(e);return i.colorSpace=Dt,i})(),r.flash=Qh([[0,"rgba(255,250,220,1)"],[.25,"rgba(255,200,90,0.9)"],[.6,"rgba(255,120,20,0.25)"],[1,"rgba(0,0,0,0)"]],!0),r.smoke=Ry(),r.glow=Qh([[0,"rgba(255,255,255,1)"],[.3,"rgba(255,255,255,0.35)"],[1,"rgba(255,255,255,0)"]]),r.bulletHole=Cy(),r.blood=Py(),r.scorch=Qh([[0,"rgba(0,0,0,0.95)"],[.5,"rgba(10,8,6,0.7)"],[1,"rgba(0,0,0,0)"]]),r.screen=Iy(),r}function jh(r,e){let n=yi(256,r,4,3),i=yi(256,r+5,4,5),s=Fn(256),a=s.getContext("2d"),o=a.createImageData(256,256),l=Rs(r);for(let c=0;c<256*256;c++){let h=0;n[c]>.55&&(h=1),i[c]>.58&&(h=2),n[c]<.38&&i[c]<.45&&(h=3);let u=e[h],d=(l()-.5)*12;o.data[c*4]=Wt(u[0]+d),o.data[c*4+1]=Wt(u[1]+d),o.data[c*4+2]=Wt(u[2]+d),o.data[c*4+3]=255}return a.putImageData(o,0,0),vi(s,!0,2)}function Qh(r,e=!1){let t=Fn(128),n=t.getContext("2d"),i=n.createRadialGradient(64,64,0,64,64,64);for(let[a,o]of r)i.addColorStop(a,o);if(n.fillStyle=i,n.fillRect(0,0,128,128),e){n.globalCompositeOperation="lighter";for(let a=0;a<6;a++){n.save(),n.translate(64,64),n.rotate(a/6*Math.PI*2+.3);let o=n.createLinearGradient(0,0,64,0);o.addColorStop(0,"rgba(255,220,150,0.9)"),o.addColorStop(1,"rgba(255,120,0,0)"),n.fillStyle=o,n.beginPath(),n.moveTo(0,-6),n.lineTo(60,0),n.lineTo(0,6),n.fill(),n.restore()}}let s=new hn(t);return s.colorSpace=Dt,s}function Ry(){let e=yi(128,777,5,4),t=Fn(128),n=t.getContext("2d"),i=n.createImageData(128,128);for(let a=0;a<128;a++)for(let o=0;o<128;o++){let l=a*128+o,c=Math.hypot(o-64,a-64)/64,h=Math.max(0,1-c)**1.5*(.4+e[l]*.9);i.data[l*4]=i.data[l*4+1]=i.data[l*4+2]=200+e[l]*55,i.data[l*4+3]=Wt(h*255)}n.putImageData(i,0,0);let s=new hn(t);return s.colorSpace=Dt,s}function Cy(){let r=Fn(64),e=r.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(0,0,0,1)"),t.addColorStop(.18,"rgba(10,10,10,1)"),t.addColorStop(.3,"rgba(60,55,50,0.8)"),t.addColorStop(.6,"rgba(40,35,30,0.25)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),e.strokeStyle="rgba(20,20,20,0.6)";for(let i=0;i<7;i++){let s=Math.random()*Math.PI*2;e.beginPath(),e.moveTo(32,32),e.lineTo(32+Math.cos(s)*(12+Math.random()*14),32+Math.sin(s)*(12+Math.random()*14)),e.stroke()}let n=new hn(r);return n.colorSpace=Dt,n}function Py(){let r=Fn(128),e=r.getContext("2d"),t=Rs(5);for(let i=0;i<40;i++){let s=t()*Math.PI*2,a=t()*50;e.fillStyle=`rgba(${70+t()*40},0,0,${.5+t()*.5})`,e.beginPath(),e.arc(64+Math.cos(s)*a*t(),64+Math.sin(s)*a*t(),2+t()*14*(1-a/60),0,Math.PI*2),e.fill()}let n=new hn(r);return n.colorSpace=Dt,n}function Iy(){let r=Fn(128),e=r.getContext("2d");e.fillStyle="#021a12",e.fillRect(0,0,128,128),e.fillStyle="#29ff9a",e.font="9px monospace";for(let n=0;n<14;n++)e.fillText(Math.random().toString(16).slice(2,18),4,10+n*9);let t=new hn(r);return t.colorSpace=Dt,t}var eu=new Map;function tu(r,e,t=1){let n=r+JSON.stringify(e)+t;if(eu.has(n))return eu.get(n);let i=256,s=yi(i,t,4,3),a=yi(i,t+5,4,5),o=yi(i,t+11,3,8),l=Fn(i),c=l.getContext("2d"),h=c.createImageData(i,i),u=new Float32Array(i*i),d=Rs(t),f=[];if(r==="flecktarn")for(let x=0;x<520;x++)f.push([d()*i,d()*i,2+d()*5,1+Math.floor(d()*3)]);for(let x=0;x<i;x++)for(let g=0;g<i;g++){let p=x*i+g,v=0;if(r==="multicam")s[p]>.53&&(v=1),a[p]>.6&&(v=2),o[p]>.66&&s[p]<.5&&(v=3);else if(r==="woodland"){let y=s[p]*.7+o[p]*.3;v=y>.6?1:y<.4?2:0,a[p]>.63&&(v=3)}else if(r==="tiger"){let y=Math.sin(x/i*Math.PI*22+s[p]*12+g/i*4*Math.PI);v=y>.55?1:0,y>.8&&a[p]>.5&&(v=3),y<-.85&&(v=2)}else if(r==="digital"||r==="urban"){let y=r==="digital"?6:10,S=Math.floor(x/y)*y*i+Math.floor(g/y)*y;v=s[S]>.56?1:a[S]>.58?2:s[S]<.4&&o[S]>.5?3:0}else r==="arctic"?(v=s[p]>.6?1:a[p]>.62?3:0,o[p]>.7&&(v=2)):r==="flecktarn"&&(v=s[p]>.62?2:0);if(r==="flecktarn")for(let y of f){let S=Math.min(Math.abs(g-y[0]),i-Math.abs(g-y[0])),P=Math.min(Math.abs(x-y[1]),i-Math.abs(x-y[1]));if(S*S+P*P<y[2]*y[2]*(.7+o[p]*.6)){v=y[3];break}}let _=e[v],M=Math.sin(g*Math.PI)*Math.sin(x*Math.PI*1+1.57)*.5+.5,w=g%16===0||x%16===0?1:0,E=(d()-.5)*10+(M-.5)*10-w*6+(o[p]-.5)*18;h.data[p*4]=Wt(_[0]+E),h.data[p*4+1]=Wt(_[1]+E),h.data[p*4+2]=Wt(_[2]+E),h.data[p*4+3]=255,u[p]=M*.4+w*.5+o[p]*.3}c.putImageData(h,0,0);let m={map:vi(l,!0,2),normalMap:vi(tc(u,i,2.2),!1,2)};return eu.set(n,m),m}var ec=null;function If(){if(ec)return ec;let r=128,e=Fn(r),t=e.getContext("2d"),n=t.createImageData(r,r),i=new Float32Array(r*r),s=Rs(4242),a=yi(r,91,4,6);for(let o=0;o<r;o++)for(let l=0;l<r;l++){let c=o*r+l,h=o%32,u=h>=4&&h<18,d=u&&l%32<3,f=u&&(h===4||h===17),m=u?.92:.78;f&&(m=.6),d&&(m=.68),u&&(l+h)%2===0&&(m-=.04),m+=(a[c]-.5)*.18+(s()-.5)*.05;let x=Math.max(0,Math.min(255,m*255));n.data[c*4]=n.data[c*4+1]=n.data[c*4+2]=x,n.data[c*4+3]=255,i[c]=(u?.8:.2)-(f?.3:0)-(d?.2:0)+a[c]*.15}return t.putImageData(n,0,0),ec={map:vi(e,!0,1),normalMap:vi(tc(i,r,3),!1,1)},ec}function Df(){let e=Fn(256),t=e.getContext("2d"),n=t.createImageData(256,256),i=new Float32Array(256*256),s=yi(256,17,5,16),a=Rs(5);for(let o=0;o<256;o++)for(let l=0;l<256;l++){let c=o*256+l,h=l%128<3||o%128<3,u=a()<.06?-18:0,d=h?120:200+(s[c]-.5)*22+u;n.data[c*4]=d,n.data[c*4+1]=d,n.data[c*4+2]=d*.97,n.data[c*4+3]=255,i[c]=h?0:.6+s[c]*.2+u/60}return t.putImageData(n,0,0),{map:vi(e),normalMap:vi(tc(i,256,2.5),!1)}}function ns(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,l=new Ct;l.morphTargetsRelative=o;let c=0;for(let h=0;h<r.length;++h){let u=r[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(u.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==r[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0,u=[];for(let d=0;d<r.length;++d){let f=r[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=r[d].attributes.position.count}l.setIndex(u)}for(let h in s){let u=Lf(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let m=Lf(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Lf(r){let e,t,n,i=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let a=new e(s),o=new Bt(a,t,n),l=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let x=h.getComponent(d,m);o.setComponent(d+u,m,x)}}else a.set(h.array,l);l+=h.count*t}return i!==void 0&&(o.gpuType=i),o}var ne={OUT:0,FLOOR:1,HARD:2,SOFT:3,BARRICADE:4,WINDOW:5,PROP:6,REINF:8,RUBBLE:9,WINOPEN:10,BOUND:11},_t=46,wn=35,$e=3.2,Na=[{name:"Garagem",x0:6,z0:4,x1:14,z1:11,floor:"concrete",light:16761466,li:30},{name:"Cativeiro",x0:16,z0:4,x1:26,z1:11,floor:"wood",light:16751184,li:0},{name:"Escrit\xF3rio",x0:28,z0:4,x1:37,z1:11,floor:"carpet",light:12572927,li:28},{name:"Corredor",x0:6,z0:13,x1:37,z1:14,floor:"wood",light:14217471,li:0},{name:"Dep\xF3sito",x0:6,z0:16,x1:14,z1:23,floor:"concrete",light:16767392,li:20},{name:"Recep\xE7\xE3o",x0:16,z0:16,x1:26,z1:23,floor:"marble",light:16769720,li:34},{name:"Cozinha",x0:28,z0:16,x1:37,z1:23,floor:"tiles",light:15269876,li:30}],Ut={hostage:{x:21.5,z:7.5},extraction:{x0:1,z0:29,x1:5,z1:33},attackSpawn:[[20.5,31.5],[22.5,31.5],[24.5,31.5],[21.5,32.8],[23.5,32.8]],defendSpawn:[[19.5,9.5],[23.5,9.5],[19.5,5.5],[24.5,6.5],[21.5,10.5]],anchors:[[17.2,10.6,1,.2],[25.6,4.8,-1,.6],[33.5,10.5,0,1],[11.5,5.5,-1,.3],[21.5,17,0,1],[26,10.8,-.3,1],[16.8,4.8,1,.6],[30,22,0,-1],[8.5,22,1,-.5]],entries:[{name:"Porta principal",out:[21.5,26.5],in:[21.5,22]},{name:"Port\xE3o da garagem",out:[3,8.5],in:[7.5,8.5]},{name:"Porta da cozinha",out:[40.5,19.5],in:[36.5,19.5]},{name:"Janela do dep\xF3sito",out:[10.5,26.5],in:[10.5,22.5]},{name:"Janela do escrit\xF3rio",out:[41,7.5],in:[36.5,7.5]},{name:"Corredor oeste",out:[3,14],in:[7,14]}],breachWall:{x:15,z:7}},Nf={Garagem:{paint:11776168,skirt:"curb"},Cativeiro:{paint:10260338,skirt:"curb",stain:1},Escrit\u00F3rio:{paint:12766422,skirt:"wood",rail:1},Corredor:{paint:14076852,skirt:"wood",rail:1},Dep\u00F3sito:{paint:11450022,skirt:"curb"},Recep\u00E7\u00E3o:{paint:14997178,skirt:"wood",wainscot:1},Cozinha:{paint:13951706,skirt:"wood",tiles:1}},nc=new Ve;function La(r,e,t=.72){nc.set(e);let n=r.attributes.position,i=n.count,s=new Float32Array(i*3);for(let a=0;a<i;a++){let o=n.getY(a),l=t+(1-t)*Math.min(1,o/1.4);s[a*3]=nc.r*l,s[a*3+1]=nc.g*l,s[a*3+2]=nc.b*l}return r.setAttribute("color",new Bt(s,3)),r}function xr(r,e,t,n,i,s,a,o=1.5){let l=new Je(1,s,a);return l.rotateY(Math.atan2(t,n)),l.translate(r+.5+t*(.5+a/2),i+s/2,e+.5+n*(.5+a/2)),qn(l,o),l}var ic=class{constructor(){this.type=new Uint8Array(_t*wn),this.h=new Float32Array(_t*wn),this.hp=new Float32Array(_t*wn),this.roof=new Uint8Array(_t*wn),this.meshes=new Map,this.layout(),this.orig={type:this.type.slice(),h:this.h.slice(),hp:this.hp.slice()}}reset(){for(let e=0;e<this.type.length;e++){if(this.type[e]===this.orig.type[e]&&this.hp[e]===this.orig.hp[e])continue;let t=this.meshes.get(e);t&&(t.isMesh?(t.visible=!0,t.material=this.softMats):(t.planks.visible=!0,t.planks.children.forEach(n=>{n.visible=!0})))}this.type.set(this.orig.type),this.h.set(this.orig.h),this.hp.set(this.orig.hp),this.ceilingGroup&&(this.ceilingGroup.visible=!0)}idx(e,t){return t*_t+e}inb(e,t){return e>=0&&t>=0&&e<_t&&t<wn}get(e,t){return this.inb(e,t)?this.type[t*_t+e]:ne.BOUND}set(e,t,n,i){let s=this.idx(e,t);this.type[s]=n,this.h[s]=i!==void 0?i:{[ne.HARD]:$e,[ne.SOFT]:$e,[ne.REINF]:$e,[ne.BARRICADE]:$e,[ne.WINDOW]:$e,[ne.BOUND]:4.5,[ne.WINOPEN]:.9}[n]||0,(n===ne.BARRICADE||n===ne.WINDOW)&&(this.hp[s]=n===ne.BARRICADE?260:120),n===ne.SOFT&&(this.hp[s]=1)}rect(e,t,n,i,s,a){for(let o=t;o<=i;o++)for(let l=e;l<=n;l++)this.set(l,o,s,a)}layout(){this.rect(0,0,_t-1,wn-1,ne.OUT);for(let t=0;t<_t;t++)this.set(t,0,ne.BOUND),this.set(t,wn-1,ne.BOUND);for(let t=0;t<wn;t++)this.set(0,t,ne.BOUND),this.set(_t-1,t,ne.BOUND);this.rect(5,3,38,24,ne.FLOOR);for(let t=5;t<=38;t++)this.set(t,3,ne.HARD),this.set(t,24,ne.HARD);for(let t=3;t<=24;t++)this.set(5,t,ne.HARD),this.set(38,t,ne.HARD);for(let t=3;t<=24;t++)for(let n=5;n<=38;n++)this.roof[this.idx(n,t)]=1;for(let t=6;t<=37;t++)this.set(t,12,ne.SOFT),this.set(t,15,ne.SOFT);for(let t=4;t<=11;t++)this.set(15,t,ne.SOFT),this.set(27,t,ne.SOFT);for(let t=16;t<=23;t++)this.set(15,t,ne.SOFT),this.set(27,t,ne.SOFT);for(let[t,n]of[[15,12],[15,15],[27,12],[27,15]])this.set(t,n,ne.HARD);for(let t=17;t<=25;t++)this.set(t,3,ne.SOFT);for(let t=5;t<=10;t++)this.set(38,t,ne.SOFT);this.set(21,24,ne.BARRICADE),this.set(22,24,ne.BARRICADE);for(let t=7;t<=9;t++)this.set(5,t,ne.BARRICADE);this.set(38,19,ne.BARRICADE),this.set(5,13,ne.BARRICADE),this.set(5,14,ne.BARRICADE),this.set(38,14,ne.BARRICADE);for(let[t,n]of[[10,24],[32,3],[38,7],[17,24],[25,24],[33,24],[10,3],[21,3]])this.set(t,n,ne.WINDOW);for(let[t,n]of[[10,12],[32,12],[10,15],[18,15],[24,15],[32,15],[15,19],[27,18],[27,8]])this.set(t,n,ne.FLOOR);this.set(21,12,ne.BARRICADE),this.set(22,12,ne.BARRICADE),this.props=[];let e=(t,n,i,s,a,o)=>{this.rect(t,n,i,s,ne.PROP,a),this.props.push({x0:t,z0:n,x1:i,z1:s,h:a,kind:o})};e(8,6,10,9,1.45,"car"),e(12,5,13,5,1,"crate"),e(13,10,13,10,1,"crate"),e(18,5,18,6,1,"crate"),e(25,10,25,10,1,"crate"),e(23,5,24,5,.8,"table"),e(30,6,31,6,2.1,"rack"),e(34,6,35,6,2.1,"rack"),e(30,9,31,9,.8,"desk"),e(34,9,35,9,.8,"desk"),e(8,17,8,20,2.2,"shelf"),e(12,17,12,21,2.2,"shelf"),e(7,22,8,22,1,"crate"),e(19,18,23,18,1.1,"counter"),e(17,21,17,21,$e,"pillar"),e(25,21,25,21,$e,"pillar"),e(23,22,24,22,.8,"sofa"),e(29,16,34,16,1,"kitchen"),e(31,20,33,20,1,"kitchen"),e(12,28,14,29,2.4,"van"),e(30,29,32,30,2.4,"van"),e(18,27,18,27,1,"barrier"),e(25,27,25,27,1,"barrier"),e(8,26,8,26,1,"barrier"),e(36,27,36,27,1,"barrier"),e(2,10,3,11,1.5,"dumpster"),e(41,16,41,17,1.5,"dumpster"),e(41,26,42,26,1,"crate"),e(6,30,6,30,1,"barrier"),e(7,4,9,4,.95,"workbench"),e(6,11,6,11,.9,"tires"),e(14,4,14,4,1.15,"toolcab"),e(28,4,29,4,1.35,"filing"),e(37,11,37,11,1.3,"cooler"),e(37,16,37,16,1.95,"fridge"),e(35,22,36,22,.78,"dining"),e(6,16,6,16,.6,"pallets"),e(14,16,14,16,1.2,"pallets"),e(16,16,16,16,1.2,"plant"),e(26,16,26,16,1.2,"plant"),e(16,23,16,23,1.2,"plant"),e(26,23,26,23,1.2,"plant"),e(39,11,39,12,1.1,"ac"),e(4,20,4,21,1.1,"ac"),e(16,27,16,27,.75,"sandbags"),e(27,27,27,27,.75,"sandbags"),e(43,21,43,22,1.4,"generator")}isWalk(e,t){let n=this.get(e,t);return n===ne.OUT||n===ne.FLOOR||n===ne.RUBBLE||n===ne.WINOPEN}isBlockingAt(e,t){return!this.isWalk(Math.floor(e),Math.floor(t))}roomAt(e,t){for(let n of Na)if(e>=n.x0&&e<n.x1+1&&t>=n.z0&&t<n.z1+1)return n.name;return this.roof[this.idx(Math.floor(e)|0,Math.floor(t)|0)]?"Interior":"Exterior"}inExtraction(e,t){let n=Ut.extraction;return e>=n.x0&&e<=n.x1+1&&t>=n.z0&&t<=n.z1+1}collide(e,t,n){let i=Math.floor(e),s=Math.floor(t);for(let a=s-1;a<=s+1;a++)for(let o=i-1;o<=i+1;o++){if(this.isWalk(o,a))continue;let l=Math.max(o,Math.min(e,o+1)),c=Math.max(a,Math.min(t,a+1)),h=e-l,u=t-c,d=h*h+u*u;if(d<n*n){let f=Math.sqrt(d)||1e-4;if(d===0){e+=.01;continue}e=l+h/f*n,t=c+u/f*n}}return[e,t]}ray(e,t,n,i,s,a,o,l){let c=Math.hypot(i,a),h=Math.floor(e),u=Math.floor(n),d=i>0?1:-1,f=a>0?1:-1,m=Math.abs(i)>1e-9?Math.abs(1/i):1/0,x=Math.abs(a)>1e-9?Math.abs(1/a):1/0,g=Math.abs(i)>1e-9?(i>0?h+1-e:e-h)*m:1/0,p=Math.abs(a)>1e-9?(a>0?u+1-n:n-u)*x:1/0,v=0,_=-1;for(let M=0;M<200;M++){let w=Math.min(g,p,o),E=this.inb(h,u)?u*_t+h:-1,y=E<0?5:this.h[E],S=t+s*v,P=t+s*w;if(s<0&&P<=0){let C=-t/s;if(y<=0||l&&l(h,u))return this._hit(C,e,t,n,i,s,a,0,1,0,h,u,"floor")}if(E>=0&&this.roof[E]&&s>0&&P>=$e){let C=($e-t)/s;if(C>=v)return this._hit(C,e,t,n,i,s,a,0,-1,0,h,u,"ceiling")}if(y>0&&!(l&&l(h,u))){if(S<y&&_>=0)return this._hit(v,e,t,n,i,s,a,_===0?-d:0,0,_===1?-f:0,h,u,"wall");if(_<0&&S<y)return this._hit(0,e,t,n,i,s,a,0,1,0,h,u,"wall");if(P<y&&s<0){let C=(y-t)/s;return this._hit(C,e,t,n,i,s,a,0,1,0,h,u,"wall")}}if(w>=o||(v=w,g<p?(h+=d,g+=m,_=0):(u+=f,p+=x,_=1),c<1e-6))break}if(s<0){let M=-t/s;if(M<o)return this._hit(M,e,t,n,i,s,a,0,1,0,h,u,"floor")}return null}_hit(e,t,n,i,s,a,o,l,c,h,u,d,f){return{t:e,x:t+s*e,y:n+a*e,z:i+o*e,nx:l,ny:c,nz:h,cx:u,cz:d,kind:f,type:this.get(u,d)}}los(e,t,n,i,s,a){let o=i-e,l=s-t,c=a-n,h=Math.hypot(o,l,c);if(h<.01)return!0;let u=this.ray(e,t,n,o/h,l/h,c/h,h);return!u||u.t>=h-.05}walkable(e,t,n,i,s=.3){let a=Math.hypot(n-e,i-t),o=Math.ceil(a/.25);for(let l=0;l<=o;l++){let c=l/o,h=e+(n-e)*c,u=t+(i-t)*c;for(let[d,f]of[[s,0],[-s,0],[0,s],[0,-s],[s*.7,s*.7],[-s*.7,s*.7],[s*.7,-s*.7],[-s*.7,-s*.7]])if(!this.isWalk(Math.floor(h+d),Math.floor(u+f)))return!1}return!0}path(e,t,n,i,s={}){let a=this.idx(Math.floor(e),Math.floor(t)),o=this.idx(Math.floor(n),Math.floor(i));if(!this.passCost(o%_t,o/_t|0,s)){let y=-1,S=1e9,P=Math.floor(n),C=Math.floor(i);for(let N=C-3;N<=C+3;N++)for(let R=P-3;R<=P+3;R++)if(this.inb(R,N)&&this.isWalk(R,N)){let z=(R-P)**2+(N-C)**2;z<S&&(S=z,y=this.idx(R,N))}if(y<0)return null;o=y}let l=_t*wn,c=new Float32Array(l).fill(1/0),h=new Int32Array(l).fill(-1),u=new Uint8Array(l),d=[],f=(y,S)=>{d.push([S,y]);let P=d.length-1;for(;P>0;){let C=P-1>>1;if(d[C][0]<=d[P][0])break;[d[C],d[P]]=[d[P],d[C]],P=C}},m=()=>{let y=d[0],S=d.pop();if(d.length){d[0]=S;let P=0;for(;;){let C=2*P+1,N=C+1,R=P;if(C<d.length&&d[C][0]<d[R][0]&&(R=C),N<d.length&&d[N][0]<d[R][0]&&(R=N),R===P)break;[d[R],d[P]]=[d[P],d[R]],P=R}}return y},x=o%_t,g=o/_t|0;c[a]=0,f(a,0);let p=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]],v=!1;for(;d.length;){let[,y]=m();if(u[y])continue;if(u[y]=1,y===o){v=!0;break}let S=y%_t,P=y/_t|0;for(let[C,N,R]of p){let z=S+C,I=P+N;if(!this.inb(z,I))continue;let q=this.passCost(z,I,s);if(!q||C&&N&&(!this.isWalk(S+C,P)||!this.isWalk(S,P+N)))continue;let Y=I*_t+z,B=c[y]+R*q;B<c[Y]&&(c[Y]=B,h[Y]=y,f(Y,B+Math.hypot(z-x,I-g)))}}if(!v)return null;let _=[];for(let y=o;y!==-1;y=h[y])_.push(y);_.reverse();let M=_.map(y=>({x:y%_t+.5,z:(y/_t|0)+.5,cell:y}));M.length&&(M[M.length-1]={x:n,z:i,cell:o},this.isWalk(Math.floor(n),Math.floor(i))||(M[M.length-1]={x:o%_t+.5,z:(o/_t|0)+.5,cell:o}));let w=[M[0]],E=0;for(;E<M.length-1;){let y=M.length-1;for(;y>E+1&&!(this.walkable(M[E].x,M[E].z,M[y].x,M[y].z,.32)&&!this.anyCost(M,E,y));)y--;w.push(M[y]),E=y}return w}anyCost(e,t,n){for(let i=t;i<=n;i++){let s=this.type[e[i].cell];if(s===ne.BARRICADE||s===ne.WINDOW||s===ne.SOFT)return!0}return!1}passCost(e,t,n){let i=this.get(e,t),s=0;return i===ne.OUT||i===ne.FLOOR||i===ne.RUBBLE?s=1:i===ne.WINOPEN?s=2.5:(i===ne.BARRICADE||i===ne.WINDOW)&&n.breakable?s=i===ne.WINDOW?7:5:i===ne.SOFT&&n.breachSoft&&(s=4),s&&n.danger&&(s+=n.danger(e,t)),s}build(e,t,n){this.group=new Fe,this.ceilingGroup=new Fe,e.add(this.group),e.add(this.ceilingGroup);let i=[],s=[],a=[];this.trim={};let o=(p,v)=>this.inb(p,v)&&this.roof[this.idx(p,v)]&&this.isInteriorCell(p,v);for(let p=0;p<wn;p++)for(let v=0;v<_t;v++){let _=this.get(v,p);if(_===ne.HARD&&this.emitCell(v,p,$e,o,i,s,!0),_===ne.BOUND){let M=new Je(1,4.5,1);M.translate(v+.5,2.25,p+.5),qn(M,2.6),a.push(M)}}let l=(p,v,_=!0)=>{if(!p.length)return null;let M=new me(ns(p),v);return M.castShadow=_,M.receiveShadow=!0,this.group.add(M),M};l(i,n.paint),l(s,n.brick),l(a,n.container);let c=this.trim.skirting||(this.trim.skirting=[]),h=[],u=p=>p===ne.SOFT||p===ne.HARD||p===ne.REINF||p===ne.BARRICADE;for(let p=4;p<24;p++)for(let v=6;v<38;v++){if(this.get(v,p)!==ne.FLOOR)continue;let _=u(this.get(v-1,p))&&u(this.get(v+1,p)),M=u(this.get(v,p-1))&&u(this.get(v,p+1));if(!_&&!M)continue;let w=(y,S,P,C,N,R)=>{let z=new Je(y,S,P);return z.translate(C,N,R),qn(z,1.5),z},E=2.25;if(_){c.push(w(.07,E,1.06,v+.035,E/2,p+.5),w(.07,E,1.06,v+.965,E/2,p+.5),w(1,.08,1.06,v+.5,E+.04,p+.5));let y=w(1,$e-E,1,v+.5,E+($e-E)/2,p+.5);h.push(La(y,14209216,1))}else{c.push(w(1.06,E,.07,v+.5,E/2,p+.035),w(1.06,E,.07,v+.5,E/2,p+.965),w(1.06,.08,1,v+.5,E+.04,p+.5));let y=w(1,$e-E,1,v+.5,E+($e-E)/2,p+.5);h.push(La(y,14209216,1))}this.doorways=this.doorways||[],this.doorways.push([v,p,_])}l(h,n.paint);for(let[p,v]of Object.entries(this.trim))l(v,n[p],!1);this.trim=null;for(let p=0;p<wn;p++)for(let v=0;v<_t;v++){let _=this.get(v,p);_===ne.SOFT&&this.makeSoft(v,p,o,n),(_===ne.BARRICADE||_===ne.WINDOW)&&this.makeBarricade(v,p,n,o)}let d=new me(new vt(_t,wn),n.asphalt);d.rotation.x=-Math.PI/2,d.position.set(_t/2,0,wn/2),d.receiveShadow=!0,n.asphalt.map.repeat.set(_t/6,wn/6),n.asphalt.normalMap.repeat.copy(n.asphalt.map.repeat),n.asphalt.roughnessMap.repeat.copy(n.asphalt.map.repeat),this.group.add(d);let f=new me(new Je(36,.12,2),n.concrete);f.position.set(22,.06,26),f.receiveShadow=!0,qn(f.geometry,2);let m=new me(new vt(34,22),n.concrete);m.rotation.x=-Math.PI/2,m.position.set(22,.004,14),m.receiveShadow=!0,this.group.add(m);for(let p of Na){let v=p.x1-p.x0+1,_=p.z1-p.z0+1,M=new vt(v,_);M.rotateX(-Math.PI/2),M.translate(p.x0+v/2,.01,p.z0+_/2),qn(M,p.floor==="marble"?4:p.floor==="tiles"?2:2.5);let w=new me(M,n[p.floor]);w.receiveShadow=!0,this.group.add(w)}let x=new me(new vt(34,22),n.ceiling);x.rotation.x=Math.PI/2,x.position.set(22,$e,14);for(let p of Na){let v=p.x1-p.x0+1,_=p.z1-p.z0+1,M=["Escrit\xF3rio","Recep\xE7\xE3o","Cozinha","Corredor"].includes(p.name),w=new vt(v,_);w.rotateX(Math.PI/2),w.translate(p.x0+v/2,$e-.004,p.z0+_/2),qn(w,M?1.2:3);let E=new me(w,M?n.ceilTile:n.ceiling);if(E.receiveShadow=!0,this.ceilingGroup.add(E),!M){let y=[];for(let P=p.x0+1.5;P<p.x1+.5;P+=2.5){let C=new Je(.06,.28,_);C.translate(P,$e-.14,p.z0+_/2);let N=new Je(.2,.03,_);N.translate(P,$e-.28,p.z0+_/2),y.push(C,N)}let S=new me(ns(y),n.metalDark);S.castShadow=!0,this.ceilingGroup.add(S)}}let g=new me(new Je(34.4,.25,22.4),n.roof);g.position.set(22,$e+.14,14),g.castShadow=!0,this.ceilingGroup.add(x,g);for(let[p,v,_,M]of[[22,2.9,34.6,.3],[22,25.1,34.6,.3],[4.9,14,.3,22.6],[39.1,14,.3,22.6]]){let w=new me(new Je(_,.5,M),n.concrete);w.position.set(p,$e+.4,v),w.castShadow=!0,this.ceilingGroup.add(w)}return this.group}isInteriorCell(e,t){return e>5&&e<38&&t>3&&t<24}emitCell(e,t,n,i,s,a){let o=[[1,0],[-1,0],[0,1],[0,-1]];for(let[c,h]of o){let u=this.get(e+c,t+h);if(u===ne.HARD||u===ne.BOUND)continue;let d=new vt(1,n),f=Math.atan2(c,h);if(d.rotateY(f),d.translate(e+.5+c*.5,n/2,t+.5+h*.5),qn(d,3.2,!0),i(e+c,t+h)){let m=Nf[this.roomAt(e+c+.5,t+h+.5)];s.push(La(d,m?m.paint:13157564)),m&&this.trim&&this.addTrim(this.trim,e,t,c,h,m)}else a.push(d)}let l=new vt(1,1);l.rotateX(-Math.PI/2),l.translate(e+.5,n,t+.5),qn(l,3.2),a.push(l)}addTrim(e,t,n,i,s,a){let o=(l,c)=>(e[l]||(e[l]=[])).push(c);a.skirt==="wood"?o("skirting",xr(t,n,i,s,0,.1,.02)):o("curb",xr(t,n,i,s,0,.14,.04,2)),a.rail&&o("skirting",xr(t,n,i,s,.95,.05,.025)),a.wainscot&&(o("wainscot",xr(t,n,i,s,.1,.9,.018,1.2)),o("skirting",xr(t,n,i,s,1,.06,.035))),a.tiles&&o("walltile",xr(t,n,i,s,.1,1.3,.012,1))}makeSoft(e,t,n,i){let s=[[],[]],a={},o=[[1,0],[-1,0],[0,1],[0,-1]];for(let[m,x]of o){let g=this.get(e+m,t+x);if(g===ne.HARD||g===ne.BOUND)continue;let p=new vt(1,$e);p.rotateY(Math.atan2(m,x)),p.translate(e+.5+m*.5,$e/2,t+.5+x*.5),qn(p,3.2,!0);let v=n(e+m,t+x),_=v?Nf[this.roomAt(e+m+.5,t+x+.5)]:null;s[v?0:1].push(La(p,_?_.paint:v?13157564:16777215,v?.72:1)),_&&this.addTrim(a,e,t,m,x,_)}let l=new vt(1,1);l.rotateX(-Math.PI/2),l.translate(e+.5,$e,t+.5),qn(l,3.2),s[1].push(La(l,16777215,1));let c=[],h=[],u=0;for(let m=0;m<2;m++){if(!s[m].length)continue;let x=ns(s[m]);c.push(x),h.push([u,x.index.count,m]),u+=x.index.count}let d=ns(c);d.clearGroups();for(let[m,x,g]of h)d.addGroup(m,x,g);this.softMats=[i.paint,i.brick];let f=new me(d,this.softMats);f.castShadow=f.receiveShadow=!0;for(let[m,x]of Object.entries(a)){let g=new me(ns(x),i[m]);g.receiveShadow=!0,f.add(g)}this.group.add(f),this.meshes.set(this.idx(e,t),f)}makeBarricade(e,t,n,i){let s=this.get(e,t),a=new Fe,l=this.get(e-1,t)!==ne.FLOOR&&this.get(e-1,t)!==ne.OUT&&this.get(e+1,t)!==ne.FLOOR&&this.get(e+1,t)!==ne.OUT?0:Math.PI/2,h=!i(e,t-1)||!i(e,t+1)||!i(e-1,t)||!i(e+1,t)?n.brick:n.drywall,u=s===ne.WINDOW?2.2:2.3,d=new me(new Je(1,$e-u,1),h);d.position.set(0,u+($e-u)/2,0),qn(d.geometry,3.2),d.castShadow=!0,a.add(d);let f=new Fe;if(s===ne.WINDOW){let m=new me(new Je(1,.9,1),h);m.position.y=.45,m.castShadow=!0,qn(m.geometry,3.2),a.add(m);let x=new me(new Je(1,1.3,.03),n.glass);x.position.y=1.55,f.add(x);for(let g=0;g<3;g++){let p=new me(new Je(1.15,.16,.05),n.plank);p.position.set(0,1.15+g*.4,.08),p.rotation.z=(g-1)*.18+.05,p.castShadow=!0,f.add(p)}}else{for(let m=0;m<6;m++){let x=new me(new Je(1.12,.2,.06),n.plank);x.position.set(0,.25+m*.37,m%2?.06:-.06),x.rotation.z=Math.sin(e*7+t*3+m*11)*.14,x.castShadow=!0,f.add(x)}for(let m of[-1,1]){let x=new me(new Je(.12,2.3,.12),n.metalDark);x.position.set(m*.48,1.15,0),a.add(x)}}a.add(f),a.position.set(e+.5,0,t+.5),a.rotation.y=l,this.group.add(a),this.meshes.set(this.idx(e,t),{group:a,planks:f})}};function qn(r,e,t=!1){let n=r.attributes.position,i=r.attributes.normal,s=r.attributes.uv;for(let a=0;a<n.count;a++){let o=n.getX(a),l=n.getY(a),c=n.getZ(a),h=Math.abs(i.getX(a)),u=Math.abs(i.getY(a)),d,f;u>.5?(d=o/e,f=c/e):h>.5?(d=c/e,f=t?l/$e:l/e):(d=o/e,f=t?l/$e:l/e),s.setXY(a,d,f)}s.needsUpdate=!0}var Ua=new L;function Yn(r,e,t,n,i,s){let a=2*Math.PI*i/4,o=Math.max(s-2*i,0),l=Math.PI/4;Ua.copy(e),Ua[n]=0,Ua.normalize();let c=.5*a/(a+o),h=1-Ua.angleTo(r)/l;return Math.sign(Ua[t])===1?h*c:o/(a+o)+c+c*(1-h)}var Zn=class r extends Je{constructor(e=1,t=1,n=1,i=2,s=.1){let a=i*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new L,c=new L,h=new L(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,x=new L,g=.5/a;for(let p=0,v=0;p<u.length;p+=3,v+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*s,u[p+1]=h.y*Math.sign(l.y)+c.y*s,u[p+2]=h.z*Math.sign(l.z)+c.z*s,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/m)){case 0:x.set(1,0,0),f[v+0]=Yn(x,c,"z","y",s,n),f[v+1]=1-Yn(x,c,"y","z",s,t);break;case 1:x.set(-1,0,0),f[v+0]=1-Yn(x,c,"z","y",s,n),f[v+1]=1-Yn(x,c,"y","z",s,t);break;case 2:x.set(0,1,0),f[v+0]=1-Yn(x,c,"x","z",s,e),f[v+1]=Yn(x,c,"z","x",s,n);break;case 3:x.set(0,-1,0),f[v+0]=1-Yn(x,c,"x","z",s,e),f[v+1]=1-Yn(x,c,"z","x",s,n);break;case 4:x.set(0,0,1),f[v+0]=1-Yn(x,c,"x","y",s,e),f[v+1]=1-Yn(x,c,"y","x",s,t);break;case 5:x.set(0,0,-1),f[v+0]=Yn(x,c,"x","y",s,e),f[v+1]=1-Yn(x,c,"y","x",s,t);break}}static fromJSON(e){return new r(e.width,e.height,e.depth,e.segments,e.radius)}};var Uf=["position","normal","uv"],Dy=new ut,Of=new ut;function Ly(r,e){let t=r.geometry.clone();if(!t.index){let i=t.attributes.position.count,s=new(i>65535?Uint32Array:Uint16Array)(i);for(let a=0;a<i;a++)s[a]=a;t.setIndex(new Bt(s,1))}let n=r.material.vertexColors?[...Uf,"color"]:Uf;for(let i of Object.keys(t.attributes))n.includes(i)||t.deleteAttribute(i);return t.attributes.uv?(t.morphAttributes={},t.clearGroups(),t.applyMatrix4(e),t):null}function is(r,{deep:e=!1,skip:t=null}={}){let n=s=>s.isMesh&&!s.isInstancedMesh&&!s.isSkinnedMesh&&!Array.isArray(s.material)&&!s.userData.keep&&!(t&&t(s))&&s.children.every(a=>a.isMesh),i=(s,a)=>{let o=new Map;for(let l of a){let c=l.mesh.material.uuid+(l.mesh.castShadow?"|s":"")+(l.mesh.renderOrder?"|"+l.mesh.renderOrder:"");o.has(c)||o.set(c,[]),o.get(c).push(l)}for(let l of o.values()){if(l.length<2)continue;let c=[],h=!0;for(let f of l){let m=Ly(f.mesh,f.matrix);if(m)c.push(m);else{h=!1;break}}let u=h?ns(c):null;if(!u)continue;for(let f of l)f.mesh.parent&&f.mesh.parent.remove(f.mesh);let d=new me(u,l[0].mesh.material);d.castShadow=l[0].mesh.castShadow,d.receiveShadow=!0,d.renderOrder=l[0].mesh.renderOrder,s.add(d),c.forEach(f=>f.dispose())}};if(e){r.updateMatrixWorld(!0),Of.copy(r.matrixWorld).invert();let s=[],a=o=>{for(let l of o.children)l.userData.keep||t&&t(l)||(n(l)&&!l.children.length?s.push({mesh:l,matrix:Dy.multiplyMatrices(Of,l.matrixWorld).clone()}):a(l))};a(r),i(r,s)}else{let s=a=>{if(a.userData.keep||t&&t(a))return;let o=[];for(let l of[...a.children])n(l)&&!l.children.length?(l.updateMatrix(),o.push({mesh:l,matrix:l.matrix.clone()})):s(l);i(a,o)};s(r)}return r}var At=(r,e,t,n)=>new me(new Je(r,e,t),n),ss=(r,e,t,n,i=12)=>new me(new bt(r,e,t,i),n);function zf(r){let e={};return e.gunMetal=new Xe({color:2763824,metalness:.8,roughness:.36}),e.gunPoly=new Xe({color:3356220,metalness:.15,roughness:.62}),e.gunTan=new Xe({color:9402970,metalness:.1,roughness:.7}),e.gunWorn=new Xe({color:3816253,metalness:.9,roughness:.3}),e.glassLens=new on({color:2241348,metalness:0,roughness:.05,transmission:.2,transparent:!0,opacity:.35}),e.reticleRed=new pt({color:16722458,transparent:!0,opacity:.95,depthWrite:!1}),e.reticleHolo=new pt({color:16726831,transparent:!0,opacity:.9,depthWrite:!1,side:Nt}),e.light=new pt({color:16774368}),e.skin=new Xe({color:9068616,roughness:.6}),e.glove=new Xe({color:1973790,roughness:.8}),e.boot=new Xe({color:1578255,roughness:.7}),e.balaclava=new Xe({color:1315860,roughness:.95}),e.camoTan=new Xe({map:r.camoTan,roughness:.92}),e.camoBlack=new Xe({map:r.camoBlack,roughness:.92}),e.camoGreen=new Xe({map:r.camoGreen,roughness:.92}),e.plateTan=new Xe({color:7036229,roughness:.85}),e.plateBlack=new Xe({color:2303271,roughness:.85}),e.helmetTan=new Xe({color:5984832,roughness:.6,metalness:.1}),e.helmetBlack=new Xe({color:1908513,roughness:.55,metalness:.1}),e.visor=new on({color:1118481,metalness:.6,roughness:.05,clearcoat:1}),e.nvg=new Xe({color:1381653,metalness:.6,roughness:.4}),e.jeans=new Xe({color:2899546,roughness:.9}),e.shirt=new Xe({color:13222578,roughness:.9}),e.burlap=new Xe({color:9074003,roughness:1}),e.rope=new Xe({color:10521184,roughness:1}),e}function nu(r,e,t,n={}){let i=e[r],s=new Fe,a=i.len,o=i.key==="SCAR"||r==="SCAR"?t.gunTan:t.gunPoly,l=new Lt,c=new Lt,h,u=(d,f,m,x,g=0,p=0,v=0)=>(d.position.set(f,m,x),d.rotation.set(g,p,v),d.castShadow=!0,s.add(d),d);if(i.type==="pistol")u(At(.03,.032,.19,t.gunWorn),0,.05,-.06),u(At(.028,.03,.17,t.gunPoly),0,.02,-.05),u(At(.028,.11,.045,t.gunPoly),0,-.04,.02,.22),u(At(.006,.01,.006,t.gunMetal),0,.071,-.145),u(At(.02,.01,.006,t.gunMetal),0,.071,.025),u(At(.022,.02,.03,t.gunPoly),0,0,-.02),h=u(At(.022,.09,.035,t.gunMetal),0,-.05,.025,.22),l.position.set(0,.05,-.16),c.position.set(0,.077,0);else{let d=a*.36;u(At(.05,.06,d,r==="SCAR"?t.gunTan:t.gunMetal),0,.03,-.02),u(At(.044,.045,d*.8,o),0,-.02,0);for(let g=0;g<9;g++)u(At(.03,.008,.012,t.gunMetal),0,.064,-.11+g*.022);let f=a*.3;if(i.type==="shotgun")u(ss(.017,.017,a*.55,t.gunMetal),0,.035,-d/2-a*.27,Math.PI/2),u(ss(.016,.016,a*.42,t.gunMetal),0,0,-d/2-a*.2,Math.PI/2),u(At(.05,.05,.16,o),0,.005,-d/2-.12);else if(!i.bullpup){u(At(.052,.056,f,r==="AK12"?t.gunPoly:o),0,.03,-d/2-f/2);for(let g=0;g<4;g++)u(At(.054,.006,.03,t.gunMetal),0,.06,-d/2-.03-g*.06);u(ss(.011,.011,a*.22,t.gunMetal),0,.035,-d/2-f-a*.1,Math.PI/2),u(ss(.016,.014,.06,t.gunMetal,8),0,.035,-d/2-f-a*.22,Math.PI/2)}if(i.bullpup&&(u(At(.06,.1,a*.9,t.gunPoly),0,0,-.02),u(At(.05,.02,a*.6,t.gunMetal),0,.055,-.04),u(ss(.01,.01,.08,t.gunMetal),0,.02,-a*.5,Math.PI/2)),u(At(.035,.1,.045,t.gunPoly),0,-.07,.05,.3),u(At(.03,.035,.05,t.gunPoly),0,-.035,0),i.bullpup||(r==="AK12"||r==="SAIGA"?(u(At(.04,.07,.22,t.gunPoly),0,-.01,d/2+.12),u(At(.045,.11,.03,t.gunPoly),0,-.02,d/2+.23)):r==="VECTOR"?(u(At(.03,.04,.2,t.gunPoly),0,0,d/2+.1),u(At(.04,.1,.03,t.gunPoly),0,-.02,d/2+.2)):(u(ss(.015,.015,.16,t.gunMetal),0,.02,d/2+.08,Math.PI/2),u(At(.045,.08,.15,r==="SCAR"?t.gunTan:t.gunPoly),0,0,d/2+.15),u(At(.048,.12,.025,t.gunPoly),0,-.01,d/2+.235))),i.type==="shotgun"&&!i.curved)h=new Lt,s.add(h);else if(i.bullpup)h=new Lt,s.add(h);else{let g=i.type==="dmr"?.1:i.type==="smg"?.14:.16;h=u(At(.026,g,i.type==="smg"?.03:.06,t.gunMetal),0,-.045-g/2,-.07,i.curved?-.35:-.1),r==="VECTOR"&&(h.position.z=0)}u(ss(.012,.012,.09,t.gunMetal),.035,.03,-d/2-.1,Math.PI/2);let m=u(ss(.011,.011,.004,t.light),.035,.03,-d/2-.147,Math.PI/2);m.castShadow=!1;let x=i.bullpup?.1:.075;if(i.optic==="holo"){u(At(.045,.006,.07,t.gunMetal),0,.068,-.03),u(At(.006,.05,.07,t.gunMetal),.022,.095,-.03),u(At(.006,.05,.07,t.gunMetal),-.022,.095,-.03),u(At(.045,.008,.07,t.gunMetal),0,.122,-.03);let g=new me(new Di(.0045,.0055,24),t.reticleHolo);g.position.set(0,.095,-.06),s.add(g);let p=new me(new Vn(9e-4,10),t.reticleHolo);p.position.set(0,.095,-.0605),s.add(p),u(At(.036,.04,.003,t.glassLens),0,.095,-.064),c.position.set(0,.095,0)}else if(i.optic==="reddot"||i.optic==="acog"){let g=i.optic==="acog"?.14:.06,p=i.optic==="acog"?.019:.018;u(At(.03,.02,.04,t.gunMetal),0,.075,-.03);let v=new me(new bt(p,p,g,16,1,!0),t.gunMetal);v.material=t.gunMetal,v.rotation.x=Math.PI/2,v.position.set(0,.098,-.03);let _=new me(new bt(p+.003,p+.003,g,16,1,!0),t.gunMetal);if(_.rotation.x=Math.PI/2,_.position.copy(v.position),v.material=t.gunMetal.clone(),v.material.side=Zt,s.add(v,_),i.optic==="acog"){let M=new me(new Wn(.0012,.003,3),t.reticleRed);M.position.set(0,.0975,-.08),s.add(M);let w=At(.03,.03,.002,t.glassLens);w.position.set(0,.098,-.1),s.add(w)}else{let M=new me(new Vn(.0011,10),t.reticleRed);M.position.set(0,.098,-.055),s.add(M)}c.position.set(0,.098,0)}else u(At(.006,.03,.006,t.gunMetal),0,.085,-a*.6),u(new me(new Pt(.008,.002,6,16),t.gunMetal),0,.085,0),c.position.set(0,.085,0);l.position.set(0,.035,-d/2-(i.bullpup?a*.55:f+a*.26)),i.type==="shotgun"&&(l.position.z=-d/2-a*.55)}return s.add(l,c),s.traverse(d=>{d.isMesh&&(d.receiveShadow=!n.view)}),{group:s,muzzle:l,sight:c,mag:h,magHome:h?h.position.clone():null}}function Bf(r,e,t=null){let n=new Fe,i=t?t.glove:r.glove,s=t?t.knuckle:r.glove,a=new L(0,1,0),o=(E,y,S)=>{E.quaternion.setFromUnitVectors(a,new L().subVectors(S,y).normalize())},l=(E,y,S,P)=>{let C=new L().subVectors(y,E),N=new me(new bn(S,C.length(),4,12),P);return N.position.copy(E).addScaledVector(C,.5),o(N,E,y),n.add(N),N},c=(E,y,S,P,C)=>{let N=new me(E,y);return N.position.copy(S).lerp(P,C),o(N,S,P),n.add(N),N},h=new L(.2,-.28,.35),u=new L(.06,-.12,.12),d=new L(0,-.07,.04),f=new L(-.22,-.3,.2),m=new L(-.08,-.12,-.12),x=new L(-.015,-.02,-.25);l(h,u,.045,e),l(f,m,.045,e),c(new bt(.05,.048,.04,14),e,h,u,.93),c(new bt(.05,.048,.04,14),e,f,m,.93),l(u,d,.036,i),l(m,x,.036,i);let g=new me(new Zn(.055,.075,.085,1,.018),i);g.position.set(0,-.06,.04),n.add(g);let p=new me(new Zn(.075,.05,.095,1,.016),i);p.position.set(-.01,-.005,-.27),n.add(p);let v=new me(new Zn(.06,.03,.05,1,.01),s);v.position.set(.024,-.04,.03),n.add(v);let _=new me(new Zn(.07,.02,.06,1,.008),s);_.position.set(-.01,.022,-.27),n.add(_);let M=new me(new bn(.013,.05,3,8),i);M.position.set(-.045,0,-.24),M.rotation.set(1.2,0,.4),n.add(M);let w=c(new bt(.041,.041,.025,14),r.gunPoly,m,x,.12);return n.traverse(E=>{E.isMesh&&(E.castShadow=!1)}),n}var mt=r=>new Xe(r),Ny=(r,e,t,n=.012)=>Math.min(r,e,t)<.025||n<.006?new Je(r,e,t):new Zn(r,e,t,1,Math.max(.001,Math.min(n,r/2-.001,e/2-.001,t/2-.001))),Ff=r=>(r.boundingSphere||r.computeBoundingSphere(),r.boundingSphere.radius);function iu(r,e,t){if(t._op=t._op||{},t._op[r.id])return t._op[r.id];let n=r.look||{},i=e==="atk",s=n.camo?tu(n.camo,n.cols,r.id.length*31+r.id.charCodeAt(0)):null,a=s?mt({map:s.map,normalMap:s.normalMap,normalScale:new fe(.6,.6),roughness:.93}):i?t.camoTan:t.camoBlack,o=n.pants==="solid"?mt({color:new Ve(`rgb(${n.cols[3].join(",")})`),roughness:.92,normalMap:s?.normalMap}):a,l=If(),c=n.vestCol??(i?7036229:2303271),h=mt({color:c,roughness:.86,map:l.map,normalMap:l.normalMap,normalScale:new fe(.8,.8)}),u=mt({color:c,roughness:.84,normalMap:s?.normalMap,normalScale:new fe(.35,.35)}),d=mt({color:new Ve(c).multiplyScalar(.62),roughness:.9,map:l.map}),f=mt({color:n.headCol??(i?5984832:1908513),roughness:n.head==="boonie"||n.head==="beanie"||n.head==="hood"||n.head==="shemagh"?.95:.55,metalness:.05,normalMap:n.head==="boonie"||n.head==="beanie"||n.head==="hood"?s?.normalMap:null}),m=mt({color:n.skin??9068616,roughness:.55}),x=mt({color:new Ve(n.skin??9068616).multiplyScalar(.7),roughness:.5}),g=mt({color:1709072,roughness:.9}),p=mt({color:r.color,emissive:r.color,emissiveIntensity:.35,roughness:.5}),v=new pt({color:r.color}),_=["multicam","tiger","woodland"].includes(n.camo)&&i&&n.cols&&n.cols[0][0]>80,M=mt({color:_?6968635:i?3879462:1315602,roughness:.78}),w=mt({color:789516,roughness:.95}),E=mt({color:_?5917238:i?3025444:1447446,roughness:.82}),y=mt({color:986895,roughness:.6});return t._op[r.id]={camo:a,pants:o,vest:h,pouch:u,strap:d,headMat:f,skin:m,lip:x,hair:g,accent:p,glow:v,boot:M,sole:w,glove:E,knuckle:y,L:n}}function sc(r,e,t,n){let i=e==="atk",s=iu(r,e,t),a=s.L,o=s.camo,l=s.vest,c=s.accent,h=s.pouch,u=s.strap,d=new Fe,f=new Fe;d.add(f);let m=a.build||1;f.scale.set(m,1+(m-1)*.25,m);let x=new Fe;x.position.y=.95,f.add(x);let g={root:d,hips:x,body:f},p=(G,ee,ge,Ue,V,ot,et=0,St=0,Se=0)=>{let Mt=new me(G,ee);return Mt.position.set(Ue,V,ot),Mt.rotation.set(et,St,Se),Mt.castShadow=Ff(G)>.06,Mt.receiveShadow=!0,ge.add(Mt),Mt},v=(G,ee,ge,Ue)=>{let V=new Fe;return V.position.set(ee,ge,Ue),G.add(V),V},_=Ny,M=(G,ee,ge=8)=>new bn(G,ee,3,ge),w=(G,ee=12,ge=8,...Ue)=>new Ft(G,ee,ge,...Ue),E=(G,ee,ge,Ue=12,V=!1)=>new bt(G,ee,ge,Ue,1,V),y=a.vest||"plate",S=a.gear||[];p(M(.1,.16,12),s.pants,x,0,0,0,0,0,Math.PI/2).scale.set(1,1,1.05),p(_(.39,.075,.26,.03),u,x,0,.07,0),p(_(.07,.05,.02,.006),t.gunMetal,x,0,.07,-.135),p(_(.13,.1,.07,.02),h,x,.02,.03,.15),p(_(.1,.015,.075,.005),c,x,.02,.085,.15);for(let G of[-1,1])p(_(.045,.1,.06,.012),h,x,G*.17,.03,-.09);p(_(.12,.14,.09,.03),h,x,-.15,-.02,.1);let P=G=>{let ee=v(x,G*.1,-.05,0);p(w(.085),s.pants,ee,0,0,0),p(M(.08,.3),s.pants,ee,0,-.21,0),p(_(.04,.13,.12,.012),s.pants,ee,G*.078,-.24,0),p(_(.046,.035,.13,.01),s.pants,ee,G*.08,-.17,0);let ge=v(ee,0,-.44,0);p(w(.07),s.pants,ge,0,0,0),p(M(.066,.26),s.pants,ge,0,-.17,0),y==="heavy"&&(p(_(.14,.28,.08,.03),l,ge,0,-.14,-.05),p(_(.16,.22,.09,.03),l,ee,0,-.2,-.06)),p(w(.072,12,8,0,Math.PI*2,0,Math.PI/2),t.gunPoly,ge,0,0,-.035,-Math.PI/2).scale.set(1.05,.9,1.35),p(new Pt(.07,.009,4,14),u,ge,0,-.06,0,Math.PI/2),p(E(.073,.07,.15),s.boot,ge,0,-.32,0),p(new Pt(.073,.007,4,14),s.sole,ge,0,-.25,0,Math.PI/2);let V=v(ge,0,-.38,0);if(p(_(.105,.09,.25,.035),s.boot,V,0,-.03,-.05),p(_(.115,.032,.275,.012),s.sole,V,0,-.085,-.052),p(_(.05,.012,.11,.004),s.sole,V,0,.012,-.085,-.28),G>0){p(_(.03,.2,.11,.01),t.gunPoly,ee,.1,-.16,.01),p(_(.032,.08,.045,.01),t.gunPoly,ee,.105,-.02,.03,.3);for(let ot of[-.12,-.24])p(new Pt(.084,.008,4,14),u,ee,0,ot,0,Math.PI/2)}return G<0&&S.includes("pouchL")&&p(_(.05,.12,.1,.015),h,ee,-.09,-.16,0),{thigh:ee,shin:ge,foot:V}},C=P(-1),N=P(1);Object.assign(g,{thighL:C.thigh,shinL:C.shin,footL:C.foot,thighR:N.thigh,shinR:N.shin,footR:N.foot});let R=new Fe;R.position.y=.08,x.add(R),g.torso=R,p(M(.17,.3,14),o,R,0,.25,0).scale.set(1.05,1,.75),p(new Pt(.075,.022,6,16),o,R,0,.54,.005,Math.PI/2);let z=y==="heavy"?.17:.14,I=(G,ee,ge,Ue=!0)=>{for(let V=0;V<G;V++){let ot=(V-(G-1)/2)*.095;p(_(.085,.13,.065,.015),h,R,ot,ee,ge),Ue?p(_(.09,.03,.072,.01),h,R,ot,ee+.07,ge-.003):p(_(.06,.04,.03,.006),t.gunPoly,R,ot,ee+.08,ge+.005)}};if(y==="heavy"){p(_(.42,.44,.1,.03),l,R,0,.3,-.11),p(_(.42,.46,.1,.03),l,R,0,.3,.11);for(let G of[-1,1])p(_(.08,.36,.26,.03),l,R,G*.2,.27,0);p(_(.3,.17,.06,.02),l,R,0,.05,-.16);for(let G of[-1,1])p(w(.125,14,8,0,Math.PI*2,0,Math.PI/2),l,R,G*.25,.47,0).scale.set(1,.8,1.15),p(new Pt(.12,.01,4,16),u,R,G*.25,.47,0,Math.PI/2);p(_(.34,.08,.3,.03),l,R,0,.53,0),I(3,.2,-.185)}else if(y==="rig"){p(_(.37,.17,.08,.025),l,R,0,.2,-.1);for(let ee of[-1,1])p(_(.05,.32,.27,.01),u,R,ee*.12,.39,0);let G=p(_(.05,.42,.02,.008),u,R,0,.32,.145,0,0,.6);p(_(.05,.42,.02,.008),u,R,0,.32,.146,0,0,-.6),G.name="x",I(4,.24,-.15,!1)}else if(y==="medic"){p(_(.38,.36,.08,.025),l,R,0,.31,-.11),p(_(.38,.38,.08,.025),l,R,0,.31,.11);for(let ge of[-1,1])p(_(.06,.2,.2,.02),u,R,ge*.185,.24,0);let G=mt({color:15263976,roughness:.7}),ee=mt({color:13637656,emissive:4194304,roughness:.6});p(_(.12,.12,.012,.004),G,R,-.09,.38,-.156),p(_(.08,.025,.012),ee,R,-.09,.38,-.163),p(_(.025,.08,.012),ee,R,-.09,.38,-.163),p(E(.018,.018,.12,8),mt({color:1118481,roughness:.6}),R,.12,.42,-.16,0,0,.3),I(2,.22,-.17)}else{p(_(.37,.37,.08,.025),l,R,0,.31,-.11),p(_(.37,.39,.08,.025),l,R,0,.31,.11);for(let G of[-1,1])p(_(.06,.2,.2,.02),u,R,G*.185,.24,0);I(3,.21,-.17),p(_(.2,.09,.035,.012),h,R,0,.37,-.165)}if(y!=="rig")for(let G of[-1,1])p(_(.08,.035,.26,.012),u,R,G*.11,.5,0),p(_(.085,.04,.1,.015),h,R,G*.11,.51,-.05);let q=p(_(.065,.15,.05,.012),t.gunPoly,R,-.2,.33,.06);if(q.add(new me(E(.005,.004,.32,6),t.gunPoly)).position.y=.22,p(new Pt(.1,.006,4,12,Math.PI*.8),t.gunPoly,R,-.14,.4,-.06,0,1.2,.4),p(_(.04,.05,.025,.008),t.gunPoly,R,-.08,.45,-.165),p(_(.1,.06,.012,.004),c,R,.1,.44,y==="heavy"?-.165:y==="rig"?-.12:-.156),S.includes("charges"))for(let G=0;G<2;G++)p(_(.27,.12,.07,.02),mt({color:5595194,roughness:.8}),R,0,.22+G*.15,z+.06),p(_(.03,.03,.02),c,R,.09,.22+G*.15,z+.1),p(E(.006,.006,.2,6),mt({color:13148192}),R,-.05,.22+G*.15,z+.1,0,0,Math.PI/2);else if(S.includes("plates")){for(let G=0;G<3;G++)p(_(.34,.44,.02,.006),t.gunWorn,R,0,.3,z+.04+G*.025);p(_(.36,.04,.1,.01),t.gunPoly,R,0,.53,z+.06);for(let G of[-1,1])p(_(.02,.46,.1,.005),u,R,G*.16,.3,z+.07)}else if(S.includes("medpack")){p(_(.27,.32,.15,.04),mt({color:2765120,roughness:.9}),R,0,.3,z+.08),p(_(.1,.03,.01),mt({color:13637656}),R,0,.36,z+.16),p(_(.03,.1,.01),mt({color:13637656}),R,0,.36,z+.16);for(let G of[-1,1])p(_(.06,.2,.06,.02),mt({color:2765120,roughness:.9}),R,G*.17,.26,z+.08)}else if(S.includes("fueltank")){let G=mt({color:9054740,roughness:.45,metalness:.5});for(let ge of[-1,1])p(M(.065,.32,14),G,R,ge*.075,.3,z+.08),p(E(.02,.02,.04,8),t.gunMetal,R,ge*.075,.53,z+.08);p(new Pt(.075,.012,6,14,Math.PI),t.gunMetal,R,0,.53,z+.08,0,0,0),p(new Pt(.16,.014,6,16,Math.PI*.8),t.gunPoly,R,.16,.22,z-.02,0,Math.PI/2,0).scale.set(1,1.2,1);for(let ge=0;ge<2;ge++)p(_(.3,.03,.17,.01),u,R,0,.18+ge*.25,z+.08)}else if(S.includes("backpack"))p(_(.31,.35,.17,.05),h,R,0,.3,z+.08),p(_(.27,.11,.07,.03),h,R,0,.16,z+.18),p(_(.33,.02,.19,.008),u,R,0,.38,z+.08);else if(S.includes("dish")){p(_(.23,.27,.12,.03),h,R,0,.3,z+.06);let G=p(w(.11,16,8,0,Math.PI*2,0,Math.PI*.35),t.gunWorn,R,.14,.62,z+.04,-.6,0,.3);p(E(.008,.008,.2,6),t.gunMetal,R,.13,.5,z+.05,-.3,0,.2),p(w(.018,8,6),s.glow,R,.14,.6,z+.06)}else if(S.includes("sensors")){p(_(.23,.25,.1,.03),h,R,0,.3,z+.05);for(let G=0;G<3;G++)p(E(.014,.004,.32,6),t.gunMetal,R,-.07+G*.07,.38,z+.1,.15),p(w(.016,6,4),s.glow,R,-.07+G*.07,.55,z+.12)}else S.includes("ghillie")||(p(_(.21,.23,.1,.03),h,R,0,.3,z+.05),p(E(.006,.006,.25,6),t.gunPoly,R,.12,.42,z-.04,.3,0,.2));if(S.includes("antenna")){let G=p(E(.005,.003,.7,6),t.gunPoly,R,-.12,.75,z+.03);p(w(.012,6,4),s.glow,G,0,.36,0)}if(S.includes("tablet")&&(p(_(.17,.12,.015,.006),t.gunPoly,R,0,.19,-.2,-.5),p(new vt(.15,.1),mt({color:662042,emissive:r.color,emissiveIntensity:.6}),R,0,.192,-.209,-.5-Math.PI,0,Math.PI)),S.includes("canisters"))for(let G=0;G<3;G++)p(E(.03,.03,.11,10),mt({color:6120560,roughness:.5,metalness:.4}),x,-.14+G*.07,.02,-.13),p(E(.012,.012,.03,6),t.gunMetal,x,-.14+G*.07,.09,-.13);if(S.includes("mines"))for(let G=0;G<2;G++)p(E(.06,.06,.03,14),t.gunPoly,x,-.19+G*.38,0,.06,0,0,Math.PI/2),p(w(.01,6,4),t.ledRed||c,x,-.205+G*.41,0,.06);if(S.includes("toolbelt")&&(p(_(.08,.12,.06,.015),h,x,-.17,-.02,-.06),p(E(.012,.012,.3,6),t.gunWorn,x,.18,-.05,.06,0,0,.1),p(_(.05,.03,.08,.005),t.gunWorn,x,.18,.1,.06)),S.includes("ghillie")){let G=mt({color:7233342,roughness:1,side:Nt}),ee=mt({color:5196334,roughness:1,side:Nt});for(let ge=0;ge<22;ge++){let Ue=ge/22*Math.PI*2;p(new vt(.05,.22+ge%3*.06),ge%2?G:ee,R,Math.cos(Ue)*.21,.44,Math.sin(Ue)*.16+.03,.3*Math.sin(Ue),Ue,.2)}}let Y=mt({color:i?2784511:13707818,emissive:i?666248:5570560,emissiveIntensity:.6}),B=new Fe;B.position.y=.6,R.add(B),g.head=B;let ie=s.headMat,U=a.face||"balaclava",k=a.head||"helmet",b=U==="balaclava"||U==="skull"||U==="gasmask",F=b?t.balaclava:s.skin;if(p(w(.105,14,10),F,B,0,.045,0).scale.set(.94,1.08,1.02),p(w(.08,14,10),F,B,0,-.015,-.025).scale.set(1,.85,1.05),p(E(.055,.065,.12,12),F,B,0,-.07,.005),!["hood","shemagh","gasmask"].includes(k)&&!["helmet","nvg","faceshield","cap"].includes(k))for(let G of[-1,1])p(w(.028,8,6),F,B,G*.1,.035,.01).scale.set(.45,1,.75);if(!b&&(p(_(.024,.045,.035,.01),s.skin,B,0,.03,-.103,.25),p(_(.042,.008,.012,.003),s.lip,B,0,-.022,-.098),U==="bare")){for(let G of[-1,1])p(w(.012,8,6),t.balaclava,B,G*.035,.058,-.093),p(_(.04,.009,.014,.003),s.hair,B,G*.036,.077,-.097,0,0,-G*.12);p(w(.08,12,8,0,Math.PI*2,Math.PI*.55,Math.PI*.35),s.hair,B,0,-.012,-.027).scale.set(1.04,.9,1.08)}if(U==="paint"){let G=mt({color:2304536,roughness:.9});p(_(.19,.035,.03,.01),G,B,0,.05,-.088),p(_(.03,.1,.03,.01),G,B,.06,0,-.088),p(_(.03,.1,.03,.01),G,B,-.06,0,-.088),p(_(.15,.03,.03,.01),t.visor,B,0,.06,-.097)}if(U==="balaclava"&&(p(_(.17,.045,.04,.015),s.skin,B,0,.058,-.088),p(_(.16,.035,.03,.01),t.visor,B,0,.06,-.1)),U==="goggles"){p(_(.19,.06,.06,.02),t.gunPoly,B,0,.06,-.08);let G=mt({color:1118481,emissive:r.color,emissiveIntensity:.25,metalness:.7,roughness:.1});p(_(.075,.045,.01,.004),G,B,.045,.06,-.112),p(_(.075,.045,.01,.004),G,B,-.045,.06,-.112),p(new Pt(.108,.01,6,20),u,B,0,.06,0,Math.PI/2)}if(U==="thermal"){p(_(.17,.05,.04,.015),t.visor,B,0,.06,-.09);let G=p(E(.022,.026,.09,12),t.nvg,B,.04,.07,-.14,Math.PI/2);p(new Vn(.02,12),s.glow,G,0,-.046,0,Math.PI/2),p(_(.02,.06,.02,.005),t.nvg,B,.04,.11,-.12)}if(U==="gasmask"){let G=mt({color:1842204,roughness:.6});p(w(.112,16,10,0,Math.PI*2,Math.PI*.3,Math.PI*.5),G,B,0,.03,-.012).scale.set(1,1,1.12);let ee=mt({color:3346952,emissive:16734736,emissiveIntensity:.35,metalness:.6,roughness:.1});for(let ge of[-1,1])p(E(.033,.033,.02,14),ee,B,ge*.045,.065,-.1,Math.PI/2),p(new Pt(.034,.006,4,14),t.gunMetal,B,ge*.045,.065,-.11);p(E(.04,.045,.07,14),t.gunWorn,B,0,-.03,-.13,Math.PI/2-.3),p(E(.046,.046,.012,14),t.gunMetal,B,0,-.04,-.165,Math.PI/2-.3)}if(U==="skull"){let G=mt({color:13158080,roughness:.4,metalness:.2});p(w(.11,16,10,-Math.PI*.8,Math.PI*.6+Math.PI,Math.PI*.25,Math.PI*.55),G,B,0,.03,-.006,0,Math.PI,0);let ee=mt({color:328965,emissive:r.color,emissiveIntensity:.9});for(let ge of[-1,1])p(_(.045,.02,.01,.004),ee,B,ge*.04,.06,-.113);for(let ge=0;ge<5;ge++)p(_(.006,.03,.006),t.balaclava,B,-.03+ge*.015,-.03,-.108)}let H=()=>{let G=p(w(.13,16,8,0,Math.PI*2,0,Math.PI*.55),ie,B,0,.068,.005);return G.scale.set(1,.95,1.08),p(new Pt(.126,.008,4,24),t.gunPoly,B,0,.05,.005,Math.PI/2).scale.set(1,1.08,1),p(new Pt(.128,.005,4,24),u,B,0,.12,.005,Math.PI/2).scale.set(1,1.08,1),p(_(.085,.06,.04,.012),ie,B,0,.11,.13),p(_(.05,.035,.008,.004),c,B,0,.16,.115,-.6),p(new Pt(.1,.005,4,12,Math.PI),u,B,0,.03,-.01,.35,0,Math.PI),G},O=(G=.125)=>{for(let ee of[-1,1])p(E(.045,.045,.04,14),t.nvg,B,ee*G,.03,0,0,0,Math.PI/2),p(E(.03,.03,.01,10),t.gunPoly,B,ee*(G+.022),.03,0,0,0,Math.PI/2);p(E(.004,.004,.11,6),t.gunPoly,B,.1,-.01,-.07,.3,0,1.15),p(w(.012,6,4),t.balaclava,B,.05,-.03,-.11)};if(k==="helmet"||k==="nvg"||k==="faceshield"){H(),O();for(let G of[-1,1])p(_(.012,.03,.13,.004),t.gunMetal,B,G*.13,.1,0);p(_(.055,.035,.02,.006),t.gunMetal,B,0,.15,-.128),p(_(.05,.03,.03,.008),c,B,0,.19,.11)}if(k==="helmet"&&(p(_(.04,.05,.03,.008),t.nvg,B,0,.17,-.12),p(E(.018,.02,.06,10),t.gunWorn,B,.135,.1,-.04,Math.PI/2)),k==="nvg"){p(_(.05,.04,.04,.008),t.nvg,B,0,.17,-.13);let G=new Fe;G.position.set(0,.13,-.17),G.rotation.x=-.9,B.add(G),p(_(.13,.03,.03,.008),t.nvg,G,0,.02,0);let ee=mt({color:662026,emissive:3211104,emissiveIntensity:.8});[-.045,-.015,.015,.045].forEach((ge,Ue)=>{let V=p(E(.014,.016,.07,10),t.nvg,G,ge,0,0,Math.PI/2,0,(Ue-1.5)*.12);p(new Vn(.013,10),ee,V,0,-.036,0,Math.PI/2)}),p(_(.04,.05,.03,.01),t.nvg,B,0,.1,.14)}if(k==="faceshield"){let G=new me(w(.15,18,10,-Math.PI*.42,Math.PI*.84,Math.PI*.32,Math.PI*.4),new on({color:1712680,metalness:.3,roughness:.05,transmission:.1,transparent:!0,opacity:.75,clearcoat:1}));G.rotation.y=Math.PI,G.position.set(0,.04,-.01),B.add(G),p(_(.26,.02,.05,.008),t.gunMetal,B,0,.13,-.1);for(let ee of[-1,1])p(E(.014,.014,.02,8),t.gunMetal,B,ee*.13,.12,-.06,0,0,Math.PI/2)}if(k==="boonie"){p(E(.1,.115,.1,18),ie,B,0,.14,0),p(E(.2,.2,.012,22),ie,B,0,.095,0).rotation.z=.05,p(E(.117,.117,.025,18),mt({color:3815974,roughness:1}),B,0,.105,0);for(let G=0;G<6;G++){let ee=G/6*Math.PI*2;p(new vt(.02,.06),mt({color:5200430,roughness:1,side:Nt}),B,Math.cos(ee)*.115,.13,Math.sin(ee)*.115,.3,-ee,0)}p(E(.045,.045,.04,14),t.nvg,B,-.115,.03,0,0,0,Math.PI/2)}if(k==="cap"&&(p(w(.115,16,10,0,Math.PI*2,0,Math.PI*.5),ie,B,0,.085,0),p(_(.16,.012,.11,.005),ie,B,0,.09,-.13,.08),p(_(.04,.025,.004),c,B,0,.14,-.111),p(new Pt(.12,.008,6,16,Math.PI),t.gunPoly,B,0,.06,0,0,Math.PI/2,0),O(.12)),k==="hood"&&(p(w(.135,16,12,0,Math.PI*2,0,Math.PI*.62),ie,B,0,.03,.025).scale.set(1.02,1.12,1.12),p(new Wn(.16,.2,14,1,!0),ie,B,0,-.08,.04)),k==="beanie"){let G=p(w(.114,16,10,0,Math.PI*2,0,Math.PI*.5),ie,B,0,.078,.005);G.scale.y=1.15,p(E(.118,.118,.045,16),ie,B,0,.09,.005),O(.115)}if(k==="shemagh"){let G=mt({color:11837564,roughness:1,map:tu("digital",[[180,160,124],[150,130,96],[196,180,146],[120,100,70]],77).map});p(w(.122,16,12,0,Math.PI*2,0,Math.PI*.6),G,B,0,.058,0).scale.set(1,1.1,1.05),p(E(.1,.12,.12,14),G,B,0,-.04,0),p(_(.12,.16,.03,.01),G,B,0,-.03,.12,.3),p(new Pt(.11,.012,6,18),G,B,0,.11,0,Math.PI/2-.15)}if(k==="gasmask"){p(w(.126,16,10,0,Math.PI*2,0,Math.PI*.5),ie,B,0,.072,.01).scale.set(1,1,1.08);for(let ee of[-1,1])p(_(.012,.02,.17,.004),u,B,ee*.112,.06,0);p(_(.1,.012,.012,.004),u,B,0,.1,.12)}let Z=new Fe;Z.position.y=.42,R.add(Z),g.aim=Z;let se=(G,ee,ge,Ue)=>{let V=new L().subVectors(ee,G),ot=new me(M(ge,V.length(),10),Ue);return ot.position.copy(G).addScaledVector(V,.5),ot.quaternion.setFromUnitVectors(new L(0,1,0),V.normalize()),ot.castShadow=ge>.04,Z.add(ot),ot},pe=(G,ee,ge,Ue,V,ot)=>{let et=new me(Ue,V);return et.position.copy(G).lerp(ee,ge),et.quaternion.setFromUnitVectors(new L(0,1,0),new L().subVectors(ee,G).normalize()),ot&&et.scale.set(...ot),et.castShadow=Ff(Ue)>.06,Z.add(et),et},le=new L(.21,.02,.02),he=new L(.21,-.2,-.12),Ce=new L(.07,-.13,-.27),Te=new L(-.21,.02,.02),ze=new L(-.17,-.18,-.28),tt=new L(-.01,-.08,-.52);for(let[G,ee,ge]of[[le,he,Ce],[Te,ze,tt]])p(w(.075,12,8),o,Z,G.x,G.y,G.z).scale.set(1,.9,1),se(G,ee,.062,o),se(ee,ge,.052,o),p(w(.06,10,6),o,Z,ee.x,ee.y,ee.z),pe(ee,ge,.1,w(.055,10,6,0,Math.PI*2,0,Math.PI/2),t.gunPoly,[1.05,.7,1.15]),pe(ee,ge,.82,E(.058,.055,.06,12),o),pe(G,ee,.32,E(.066,.066,.06,12),Y),pe(G,ee,.58,_(.09,.07,.03,.008),c).translateZ(0);if(y==="heavy")for(let[G,ee]of[[le,he],[Te,ze]])se(G.clone().lerp(ee,.15),G.clone().lerp(ee,.6),.074,l);for(let[G,ee]of[[Ce,he],[tt,ze]]){let ge=pe(ee,G,1.08,_(.06,.09,.075,.025),s.glove);pe(ee,G,1.2,_(.065,.035,.05,.01),s.knuckle).translateZ(-.02)}pe(ze,tt,.88,E(.057,.057,.025,12),t.gunPoly);let oe=new Fe;oe.position.set(.06,-.06,-.22),Z.add(oe),g.wmount=oe,oe.userData.keep=!0,g.setWeapon=G=>{for(;oe.children.length>(g.cone?1:0);)oe.remove(oe.children.find(ge=>ge!==g.cone));let ee=nu(G,n,t);ee.group.scale.setScalar(1.1),oe.add(ee.group),g.muzzle=ee.muzzle},g.setWeapon(r.primary),se(new L(.16,.06,.05),new L(.06,-.12,-.12),.008,u);let ye=new me(new Wn(.9,7,20,1,!0),new wt({transparent:!0,depthWrite:!1,blending:un,side:Nt,uniforms:{color:{value:new Ve(16773590)}},vertexShader:"varying float vY; varying vec3 vN; varying vec3 vV; void main(){ vY = uv.y; vec4 mv = modelViewMatrix*vec4(position,1.); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }",fragmentShader:"uniform vec3 color; varying float vY; varying vec3 vN; varying vec3 vV; void main(){ float edge = pow(abs(dot(vN, vV)), 2.0); gl_FragColor = vec4(color, vY*vY*0.06*edge); }"}));ye.rotation.x=-Math.PI/2,ye.position.set(.035,.03,-3.8),oe.add(ye),g.cone=ye;let ve=new pt({color:i?4764927:16724016,transparent:!0,opacity:.5,depthTest:!1,depthWrite:!1}),$=new Fe;$.userData.keep=!0;let Q=new me(new bn(.22,.9,4,10),ve);Q.position.y=1,$.add(Q);let _e=new me(new Ft(.14,10,8),ve);return _e.position.y=1.72,$.add(_e),$.renderOrder=999,Q.renderOrder=_e.renderOrder=999,$.visible=!1,d.add($),g.xray=$,g.xmat=ve,is(d),g}var kf=(r,e,t)=>Math.max(e,Math.min(t,r));function rc(r,e,t){t=kf(t||0,0,.1);let n=e._an;(!n||n.p!==r)&&(n=e._an={p:r,t:Math.random()*10,f:0,r:0,px:e.x,pz:e.z,yaw:e.yaw||0,turn:0,mw:0,ph:e.walkPhase||0,run:0}),n.t+=t;let i=0,s=0;e.x!==void 0&&t>0&&(i=(e.x-n.px)/t,s=(e.z-n.pz)/t,n.px=e.x,n.pz=e.z),i*i+s*s>100&&(i=s=0);let a=e.yaw||0,o=Math.sin(a),l=Math.cos(a),c=1-Math.exp(-t*9);n.f+=(-(i*o+s*l)-n.f)*c,n.r+=(i*l-s*o-n.r)*c;let h=a-n.yaw;h=Math.atan2(Math.sin(h),Math.cos(h)),n.yaw=a,n.turn+=((t>0?h/t:0)-n.turn)*c;let u=e.alive!==!1,d=Math.hypot(n.f,n.r),f=e.crouchT||0,m=u&&d>.3,x=u&&!m&&Math.abs(n.turn)>1.6,g=U=>1-Math.exp(-t*U);n.mw+=((m?Math.min(1,d/1.3):x?.45:0)-n.mw)*g(7),n.run+=((m&&(e.sprinting||d>4.2)?1:0)-n.run)*g(6);let p=n.mw,v=n.run,_=(1.9+v*.75)*(1-f*.35);n.ph+=t*Math.PI*2*(m?d/_:x?1.3:0),e.isPlayer||(e.walkPhase=n.ph);let M=1,w=0;d>.15?(M=n.f/d,w=n.r/d):x&&(M=0,w=Math.sign(n.turn));let E=M<-.3?1:0,y=f*(1-p),S=f*p,P=p*(.42+v*.4)*(1-f*.3)*(x?.5:1),C=p*(.85+v*.9)*(x?.6:1),N=(U,k,b,F,H)=>{let O=Math.sin(F),Z=Math.cos(F),se=Math.max(0,Z),pe=O*P*M+v*.12*p,le=O*P*w*.6,he=se*C+Math.max(0,-Z)*.12*p+(E?se*.2:0),Ce=pe+S*.75,Te=-he-S*1.15,ze=-(Ce+Te)*.85+(Math.max(0,-O*M)*-.35+se*.25)*p*(1-v*.3);H<0?(Ce=Ce*(1-y)+1.45*y,Te=Te*(1-y)-1.45*y,ze=ze*(1-y)+0*y):(Ce=Ce*(1-y)+.12*y,Te=Te*(1-y)-1.72*y,ze=ze*(1-y)+.95*y),U.rotation.x=Ce,U.rotation.z=le*(1-y)+H*.03*(1-p)-H*.06*y,k.rotation.x=Te,b&&(b.rotation.x=ze)};N(r.thighL,r.shinL,r.footL,n.ph,-1),N(r.thighR,r.shinR,r.footR,n.ph+Math.PI,1);let R=Math.sin(n.ph),z=Math.cos(n.ph*2),I=Math.sin(n.t*1.7)*(1-p),q=p*(.024*(1-v)*z-.04*v*z)*(1-f*.5);r.hips.position.y=.95-f*.36-S*.02+q-v*p*.04,r.hips.position.x=R*.022*p*(1-v)+Math.sin(n.t*.45)*.008*(1-p),r.hips.rotation.y=R*.13*p*M,r.hips.rotation.z=R*.05*p,r.thighR.position.z=y*.06;let Y=-.06*p*M-v*.2*p-f*.18+(E?.05*p:0);r.torso.rotation.x=Y+I*.012+(e.sprinting?-.06:0),r.torso.rotation.y=-r.hips.rotation.y*.85-R*.06*v,r.torso.rotation.z=(e.leanT||0)*.25-r.hips.rotation.z*.6-w*.04*p;let B=e.pitch||0;r.head.rotation.x=B*.6-r.torso.rotation.x*.7,r.head.rotation.y=kf(n.turn*.06,-.35,.35)-r.torso.rotation.y*.5,r.head.rotation.z=-r.torso.rotation.z*.4;let ie=e.sprinting?1:0;r.aim.rotation.x=ie?-.7+Math.sin(n.ph)*.08:B+f*.18-r.torso.rotation.x+z*.025*p+Math.sin(n.t*1.7+.6)*.008*(1-p),r.aim.rotation.y=ie?.6+R*.12:-r.torso.rotation.y*.5,r.aim.position.y=.42+(ie?Math.abs(Math.cos(n.ph))*.02:0),e.reloadT>0?(r.aim.rotation.x=-.45+Math.sin(n.t*9)*.03,r.aim.rotation.z=.3):r.aim.rotation.z=ie?R*.1:0}function Hf(r){let e=new Fe,t=(m,x,g,p,v,_,M=0,w=0,E=0)=>{let y=new me(m,x);return y.position.set(p,v,_),y.rotation.set(M,w,E),y.castShadow=!0,g.add(y),y},n=new Fe;e.add(n);let i=r._shoe||(r._shoe=new Xe({color:3811870,roughness:.6})),s=r._tape||(r._tape=new Xe({color:9211016,roughness:.4,metalness:.2})),a=new Fe;n.add(a);for(let m of[-1,1])t(new bn(.078,.3,4,10),r.jeans,a,m*.1,.09,.05,Math.PI/2),t(new bn(.08,.3,4,10),r.jeans,a,m*.1,.32,-.1,.25),t(new Je(.09,.08,.22),i,a,m*.1,.05,.3,.9);let o=new Fe;n.add(o),o.visible=!1;let l=m=>{let x=new Fe;return x.position.set(m*.1,.9,0),o.add(x),t(new bn(.078,.72,4,10),r.jeans,x,0,-.44,0),t(new Je(.1,.08,.24),i,x,0,-.86,-.05),x},c=l(-1),h=l(1),u=new Fe;n.add(u),t(new bn(.17,.35,4,12),r.shirt,u,0,0,0).scale.set(1,1,.7);for(let m=0;m<4;m++)t(new Ft(.008,6,4),r.rope,u,0,.12-m*.08,-.12);t(new bn(.05,.3,4,8),r.shirt,u,-.17,-.05,.1,-.5),t(new bn(.05,.3,4,8),r.shirt,u,.17,-.05,.1,-.5);for(let m of[-1,1])t(new Ft(.045,8,6),r.skin,u,m*.05,-.2,.2);t(new Pt(.06,.012,6,12),r.rope,u,0,-.15,.2),t(new Pt(.05,.014,6,12),s,u,0,-.19,.2,.3),t(new bt(.055,.065,.1,10),r.skin,u,0,.27,0),t(new Ft(.12,14,10),r.burlap,u,0,.36,0).scale.set(1,1.15,1),t(new Pt(.075,.01,6,14),r.rope,u,0,.27,0,Math.PI/2);let d=new pt({color:16769354,transparent:!0,opacity:.45,depthTest:!1,depthWrite:!1}),f=new me(new bn(.22,.6,4,8),d);return f.position.y=.7,f.renderOrder=999,e.add(f),{root:e,kneel:a,stand:o,upper:u,legL:c,legR:h,xray:f}}var _i={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Tn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Uy=new Ss(-1,1,1,-1,0,1),su=class extends Ct{constructor(){super(),this.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new at([0,2,0,0,2,0],2))}},Oy=new su,Mi=class{constructor(e){this._mesh=new me(Oy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Uy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var yr=class extends Tn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof wt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=En.clone(e.uniforms),this.material=new wt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Mi(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Oa=class extends Tn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}},ac=class extends Tn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var oc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new fe);this._width=n.width,this._height=n.height,t=new qt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Jt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new yr(_i),this.copyPass.material.blending=ln,this.timer=new ha}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Oa!==void 0&&(a instanceof Oa?n=!0:a instanceof ac&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new fe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Fa=class extends Tn{constructor(e,t,n=null,i=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ve}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}};var Gf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ve(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var vr=class r extends Tn{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new fe(e.x,e.y):new fe(256,256),this.clearColor=new Ve(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new qt(s,a,{type:Jt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new qt(s,a,{type:Jt,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new qt(s,a,{type:Jt,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),a=Math.round(a/2)}let o=Gf;this.highPassUniforms=En.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new wt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new fe(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=En.clone(_i.uniforms),this.blendMaterial=new wt({uniforms:this.copyUniforms,vertexShader:_i.vertexShader,fragmentShader:_i.fragmentShader,premultipliedAlpha:!0,blending:un,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ve,this._oldClearAlpha=1,this._basic=new pt,this._fsQuad=new Mi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new fe(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let i=[],s=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;i.push((a*o+(a+1)*l)/c),s.push(c)}return new wt({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new fe(.5,.5)},direction:{value:new fe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new wt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};vr.BlurDirectionX=new fe(1,0);vr.BlurDirectionY=new fe(0,1);var ka={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var lc=class extends Tn{constructor(){super(),this.isOutputPass=!0,this.uniforms=En.clone(ka.uniforms),this.material=new lr({name:ka.name,uniforms:this.uniforms,vertexShader:ka.vertexShader,fragmentShader:ka.fragmentShader}),this._fsQuad=new Mi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},gt.getTransfer(this._outputColorSpace)===Tt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ma?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ga?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===xa?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ws?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===va?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===_a?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ya&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var za={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new fe},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new ut},cameraProjectionMatrixInverse:{value:new ut},cameraWorldMatrix:{value:new ut},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new L(-1,-1,-1)},sceneBoxMax:{value:new L(1,1,1)}},vertexShader:`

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
		}`},Ba={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},cc={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function Vf(r=5){let e=Math.floor(r)%2===0?Math.floor(r)+1:Math.floor(r),t=Fy(e),n=t.length,i=new Uint8Array(n*4);for(let a=0;a<n;++a){let o=t[a],l=2*Math.PI*o/n,c=new L(Math.cos(l),Math.sin(l),0).normalize();i[a*4]=(c.x*.5+.5)*255,i[a*4+1]=(c.y*.5+.5)*255,i[a*4+2]=127,i[a*4+3]=255}let s=new Yi(i,e,e);return s.wrapS=Hn,s.wrapT=Hn,s.needsUpdate=!0,s}function Fy(r){let e=Math.floor(r)%2===0?Math.floor(r)+1:Math.floor(r),t=e*e,n=Array(t).fill(0),i=Math.floor(e/2),s=e-1;for(let a=1;a<=t;){if(i===-1&&s===e?(s=e-2,i=0):(s===e&&(s=0),i<0&&(i=e-1)),n[i*e+s]!==0){s-=2,i++;continue}else n[i*e+s]=a++;s++,i--}return n}var Ha={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:ru(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new fe},cameraProjectionMatrixInverse:{value:new ut},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function ru(r,e,t){let n=ky(r,e,t),i="vec3[SAMPLES](";for(let s=0;s<r;s++){let a=n[s];i+=`vec3(${a.x}, ${a.y}, ${a.z})${s<r-1?",":")"}`}return i}function ky(r,e,t){let n=[];for(let i=0;i<r;i++){let s=2*Math.PI*e*i/r,a=Math.pow(i/(r-1),t);n.push(new L(Math.cos(s),Math.sin(s),a))}return n}var hc=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,i,s,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,l=Math.floor(e+o),c=Math.floor(t+o),h=(3-Math.sqrt(3))/6,u=(l+c)*h,d=l-u,f=c-u,m=e-d,x=t-f,g,p;m>x?(g=1,p=0):(g=0,p=1);let v=m-g+h,_=x-p+h,M=m-1+2*h,w=x-1+2*h,E=l&255,y=c&255,S=this.perm[E+this.perm[y]]%12,P=this.perm[E+g+this.perm[y+p]]%12,C=this.perm[E+1+this.perm[y+1]]%12,N=.5-m*m-x*x;N<0?n=0:(N*=N,n=N*N*this._dot(this.grad3[S],m,x));let R=.5-v*v-_*_;R<0?i=0:(R*=R,i=R*R*this._dot(this.grad3[P],v,_));let z=.5-M*M-w*w;return z<0?s=0:(z*=z,s=z*z*this._dot(this.grad3[C],M,w)),70*(n+i+s)}noise3d(e,t,n){let i,s,a,o,c=(e+t+n)*.3333333333333333,h=Math.floor(e+c),u=Math.floor(t+c),d=Math.floor(n+c),f=1/6,m=(h+u+d)*f,x=h-m,g=u-m,p=d-m,v=e-x,_=t-g,M=n-p,w,E,y,S,P,C;v>=_?_>=M?(w=1,E=0,y=0,S=1,P=1,C=0):v>=M?(w=1,E=0,y=0,S=1,P=0,C=1):(w=0,E=0,y=1,S=1,P=0,C=1):_<M?(w=0,E=0,y=1,S=0,P=1,C=1):v<M?(w=0,E=1,y=0,S=0,P=1,C=1):(w=0,E=1,y=0,S=1,P=1,C=0);let N=v-w+f,R=_-E+f,z=M-y+f,I=v-S+2*f,q=_-P+2*f,Y=M-C+2*f,B=v-1+3*f,ie=_-1+3*f,U=M-1+3*f,k=h&255,b=u&255,F=d&255,H=this.perm[k+this.perm[b+this.perm[F]]]%12,O=this.perm[k+w+this.perm[b+E+this.perm[F+y]]]%12,Z=this.perm[k+S+this.perm[b+P+this.perm[F+C]]]%12,se=this.perm[k+1+this.perm[b+1+this.perm[F+1]]]%12,pe=.6-v*v-_*_-M*M;pe<0?i=0:(pe*=pe,i=pe*pe*this._dot3(this.grad3[H],v,_,M));let le=.6-N*N-R*R-z*z;le<0?s=0:(le*=le,s=le*le*this._dot3(this.grad3[O],N,R,z));let he=.6-I*I-q*q-Y*Y;he<0?a=0:(he*=he,a=he*he*this._dot3(this.grad3[Z],I,q,Y));let Ce=.6-B*B-ie*ie-U*U;return Ce<0?o=0:(Ce*=Ce,o=Ce*Ce*this._dot3(this.grad3[se],B,ie,U)),32*(i+s+a+o)}noise4d(e,t,n,i){let s=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,u,d,f,m,x=(e+t+n+i)*l,g=Math.floor(e+x),p=Math.floor(t+x),v=Math.floor(n+x),_=Math.floor(i+x),M=(g+p+v+_)*c,w=g-M,E=p-M,y=v-M,S=_-M,P=e-w,C=t-E,N=n-y,R=i-S,z=P>C?32:0,I=P>N?16:0,q=C>N?8:0,Y=P>R?4:0,B=C>R?2:0,ie=N>R?1:0,U=z+I+q+Y+B+ie,k=a[U][0]>=3?1:0,b=a[U][1]>=3?1:0,F=a[U][2]>=3?1:0,H=a[U][3]>=3?1:0,O=a[U][0]>=2?1:0,Z=a[U][1]>=2?1:0,se=a[U][2]>=2?1:0,pe=a[U][3]>=2?1:0,le=a[U][0]>=1?1:0,he=a[U][1]>=1?1:0,Ce=a[U][2]>=1?1:0,Te=a[U][3]>=1?1:0,ze=P-k+c,tt=C-b+c,oe=N-F+c,ye=R-H+c,ve=P-O+2*c,$=C-Z+2*c,Q=N-se+2*c,_e=R-pe+2*c,G=P-le+3*c,ee=C-he+3*c,ge=N-Ce+3*c,Ue=R-Te+3*c,V=P-1+4*c,ot=C-1+4*c,et=N-1+4*c,St=R-1+4*c,Se=g&255,Mt=p&255,qe=v&255,je=_&255,D=o[Se+o[Mt+o[qe+o[je]]]]%32,T=o[Se+k+o[Mt+b+o[qe+F+o[je+H]]]]%32,K=o[Se+O+o[Mt+Z+o[qe+se+o[je+pe]]]]%32,xe=o[Se+le+o[Mt+he+o[qe+Ce+o[je+Te]]]]%32,de=o[Se+1+o[Mt+1+o[qe+1+o[je+1]]]]%32,be=.6-P*P-C*C-N*N-R*R;be<0?h=0:(be*=be,h=be*be*this._dot4(s[D],P,C,N,R));let Ae=.6-ze*ze-tt*tt-oe*oe-ye*ye;Ae<0?u=0:(Ae*=Ae,u=Ae*Ae*this._dot4(s[T],ze,tt,oe,ye));let re=.6-ve*ve-$*$-Q*Q-_e*_e;re<0?d=0:(re*=re,d=re*re*this._dot4(s[K],ve,$,Q,_e));let ce=.6-G*G-ee*ee-ge*ge-Ue*Ue;ce<0?f=0:(ce*=ce,f=ce*ce*this._dot4(s[xe],G,ee,ge,Ue));let Ee=.6-V*V-ot*ot-et*et-St*St;return Ee<0?m=0:(Ee*=Ee,m=Ee*Ee*this._dot4(s[de],V,ot,et,St)),27*(h+u+d+f+m)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,i){return e[0]*t+e[1]*n+e[2]*i}_dot4(e,t,n,i,s){return e[0]*t+e[1]*n+e[2]*i+e[3]*s}};var _r=class r extends Tn{constructor(e,t,n=512,i=512,s,a,o){super(),this.width=n,this.height=i,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Vf(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new qt(this.width,this.height,{type:Jt,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new wt({defines:Object.assign({},za.defines),uniforms:En.clone(za.uniforms),vertexShader:za.vertexShader,fragmentShader:za.fragmentShader,blending:ln,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new oa,this.normalMaterial.blending=ln,this.pdMaterial=new wt({defines:Object.assign({},Ha.defines),uniforms:En.clone(Ha.uniforms),vertexShader:Ha.vertexShader,fragmentShader:Ha.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new wt({defines:Object.assign({},Ba.defines),uniforms:En.clone(Ba.uniforms),vertexShader:Ba.vertexShader,fragmentShader:Ba.fragmentShader,blending:ln}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new wt({uniforms:En.clone(_i.uniforms),vertexShader:_i.vertexShader,fragmentShader:_i.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:pa,blendDst:Es,blendEquation:Xn,blendSrcAlpha:fa,blendDstAlpha:Es,blendEquationAlpha:Xn}),this.blendMaterial=new wt({uniforms:En.clone(cc.uniforms),vertexShader:cc.vertexShader,fragmentShader:cc.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:ll,blendSrc:pa,blendDst:Es,blendEquation:Xn,blendSrcAlpha:fa,blendDstAlpha:Es,blendEquationAlpha:Xn}),this._fsQuad=new Mi(null),this._originalClearColor=new Ve,this.setGBuffer(s?s.depthTexture:void 0,s?s.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let i=new ii;i.format=oi,i.type=Ni,this.normalRenderTarget=new qt(this.width,this.height,{minFilter:Yt,magFilter:Yt,type:Jt,depthTexture:i})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=ru(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case r.OUTPUT.Off:break;case r.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=ln,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case r.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=ln,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case r.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=ln,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case r.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case r.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=ln,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case r.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=ln,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,i,s){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,i!=null&&(e.setClearColor(i),e.setClearAlpha(s||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,i,s){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,i=t.clearColor||i,s=t.clearAlpha||s,i!=null&&(e.setClearColor(i),e.setClearAlpha(s||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new hc,n=e*e*4,i=new Uint8Array(n);for(let a=0;a<e;a++)for(let o=0;o<e;o++){let l=a,c=o;i[(a*e+o)*4]=(t.noise(l,c)*.5+.5)*255,i[(a*e+o)*4+1]=(t.noise(l+e,c)*.5+.5)*255,i[(a*e+o)*4+2]=(t.noise(l,c+e)*.5+.5)*255,i[(a*e+o)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}let s=new Yi(i,e,e,On,gn);return s.wrapS=Hn,s.wrapT=Hn,s.needsUpdate=!0,s}};_r.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var An=(()=>{let r=98765;return()=>(r=r*16807%2147483647)/2147483647})();function $n(r,e,t){let n=document.createElement("canvas");n.width=r,n.height=e,t(n.getContext("2d"),r,e);let i=new hn(n);return i.colorSpace=Dt,i.anisotropy=4,i}function Xf(r){let e=r.M,t=r.map,n=new Fe,i=new Fe,s=(b,F,H,O,Z,se=0,pe=0,le=0,he=n)=>{let Ce=new me(b,F);return Ce.position.set(H,O,Z),Ce.rotation.set(se,pe,le),b.boundingSphere||b.computeBoundingSphere(),Ce.castShadow=b.boundingSphere.radius>.15,Ce.receiveShadow=!0,he.add(Ce),Ce},a=(b,F,H,O,Z,se,pe,le,he,Ce,Te)=>s(new Je(b,F,H),O,Z,se,pe,le,he,Ce,Te),o=(b,F,H,O,Z,se,pe,le,he,Ce,Te,ze)=>s(new Zn(b,F,H,1,Math.min(O,b/2-.001,F/2-.001,H/2-.001)),Z,se,pe,le,he,Ce,Te,ze),l=(b,F,H,O,Z,se,pe,le,he,Ce,Te=14,ze)=>s(new bt(b,F,H,Te),O,Z,se,pe,le,he,Ce,ze),c=(b,F,H,O,Z,se,pe=0,le=n)=>{let he=new me(new vt(b,F),H);return he.position.set(O,Z,se),he.rotation.set(-Math.PI/2,0,pe),he.receiveShadow=!0,le.add(he),he},h=(b,F,H,O,Z)=>{b.position.x=F,b.position.z=H,b.rotation.y=Math.atan2(O,Z);let se=Math.floor(F-O*.3),pe=Math.floor(H-Z*.3),le=t.get(se,pe),he=t.meshes.get(t.idx(se,pe));return le===ne.SOFT&&he&&he.isMesh?(b.traverse(Ce=>{Ce.isMesh&&(Ce.castShadow=!1)}),is(b,{deep:!0}),he.add(b)):n.add(b),b},u=(b,F,H,O,Z,se,pe,le,he=e.skirting)=>{let Ce=new Fe;Ce.position.y=Z,s(new Je(b+.08,F+.08,.03),he,0,0,.015,0,0,0,Ce);let Te=new me(new vt(b,F),new Xe({map:H,roughness:.5}));return Te.position.z=.032,Ce.add(Te),h(Ce,O,se,pe,le)},d=(b,F)=>$n(256,192,(H,O,Z)=>{let se=H.createLinearGradient(0,0,0,Z);se.addColorStop(0,F[0]),se.addColorStop(.6,F[1]),se.addColorStop(1,F[2]),H.fillStyle=se,H.fillRect(0,0,O,Z);let pe=b,le=()=>(pe=pe*16807%2147483647)/2147483647;H.fillStyle="rgba(20,30,20,0.7)",H.beginPath(),H.moveTo(0,Z*.7);for(let he=0;he<=O;he+=16)H.lineTo(he,Z*(.55+le()*.15));H.lineTo(O,Z),H.lineTo(0,Z),H.fill();for(let he=0;he<400;he++)H.fillStyle=`rgba(255,255,255,${le()*.05})`,H.fillRect(le()*O,le()*Z,3,3)}),f=(b,F,H,O)=>$n(192,256,(Z,se,pe)=>{Z.fillStyle=H,Z.fillRect(0,0,se,pe),Z.fillStyle=O,Z.font="bold 30px sans-serif",Z.textAlign="center",b.split(`
`).forEach((le,he)=>Z.fillText(le,se/2,70+he*36)),Z.font="15px sans-serif",F.split(`
`).forEach((le,he)=>Z.fillText(le,se/2,170+he*20)),Z.strokeStyle=O,Z.lineWidth=6,Z.strokeRect(8,8,se-16,pe-16)}),m=$n(128,128,(b,F)=>{b.fillStyle="#f2f0ea",b.beginPath(),b.arc(64,64,60,0,7),b.fill(),b.strokeStyle="#222",b.lineWidth=3;for(let H=0;H<12;H++){let O=H/12*Math.PI*2;b.beginPath(),b.moveTo(64+Math.cos(O)*48,64+Math.sin(O)*48),b.lineTo(64+Math.cos(O)*56,64+Math.sin(O)*56),b.stroke()}b.lineWidth=5,b.beginPath(),b.moveTo(64,64),b.lineTo(64+28*Math.cos(-2.3),64+28*Math.sin(-2.3)),b.stroke(),b.lineWidth=3,b.beginPath(),b.moveTo(64,64),b.lineTo(64+44*Math.cos(-.4),64+44*Math.sin(-.4)),b.stroke(),b.strokeStyle="#c01818",b.lineWidth=1.5,b.beginPath(),b.moveTo(64,64),b.lineTo(64+50*Math.cos(1.2),64+50*Math.sin(1.2)),b.stroke()}),x=(b,F,H,O,Z)=>{let se=new Fe;se.position.y=F,s(new bt(.17,.17,.05,24),e.blackPlastic,0,0,.025,Math.PI/2,0,0,se);let pe=new me(new Vn(.15,24),new Xe({map:m,roughness:.3}));return pe.position.z=.052,se.add(pe),h(se,b,H,O,Z)},g=(b,F,H,O,Z)=>{let se=new Fe;return se.position.y=F,s(new Je(.14,.2,.03),e.steel,0,0,.015,0,0,0,se),s(new bt(.07,.11,.16,14,1,!0),e.wallLamp,0,.02,.1,0,0,0,se),h(se,b,H,O,Z)},p=(b,F,H,O,Z)=>{let se=new Fe;return se.position.y=F,s(new Je(.08,.12,.012),e.plasticWhite,0,0,.006,0,0,0,se),h(se,b,H,O,Z)},v=(b,F,H,O,Z,se,pe,le,he)=>{let Ce=new Fe;Ce.position.y=Z;let Te=new me(new vt(F,H),he||new Xe({map:b,roughness:.6,transparent:!0}));return Te.position.z=.012,Ce.add(Te),s(new Je(F,H,.01),e.metalDark,0,0,.004,0,0,0,Ce),h(Ce,O,se,pe,le)};for(let b of[11.5,19.5,29.5,35.5])g(b,2.15,14.999,0,-1);for(let b of[8.2,23.5,34.5])p(b,.3,13.001,0,1);u(.9,.62,d(11,["#6a8ab8","#d8b878","#3a4a2a"]),13,1.6,13.001,0,1),u(.7,.5,d(23,["#2a2a40","#8a4a3a","#1a1a1a"]),29,1.6,13.001,0,1),u(.6,.8,f(`CORVO
LOG\xCDSTICA`,`seguran\xE7a em
primeiro lugar`,"#1c2a3a","#f0c030"),21.5,1.55,14.999,0,-1);{let b=new Fe;b.position.y=1.3,s(new Je(.6,.75,.16),e.plasticRed,0,0,.08,0,0,0,b),s(new Je(.5,.6,.01),e.glass,0,0,.165,0,0,0,b),s(new Pt(.17,.045,8,20),e.plasticRed,0,.02,.08,0,0,0,b),h(b,15.5,13.001,0,1)}let _=(b,F,H)=>{let O=new Fe;O.position.set(b,$e-.15,F),O.rotation.y=H,s(new Je(.06,.12,.06),e.plasticWhite,0,.05,0,0,0,0,O);let Z=s(new bt(.05,.05,.22,12),e.plasticWhite,0,-.03,.1,Math.PI/2-.4,0,0,O);s(new Ft(.012,6,4),e.ledRed,.03,-0,.2,0,0,0,O),n.add(O)};_(6.15,13.1,Math.PI*.75),_(37.85,14.9,-Math.PI*.25),_(16.2,16.2,Math.PI*.25),_(37.8,4.2,-Math.PI*.75);let M=$n(512,128,(b,F,H)=>{b.clearRect(0,0,F,H),b.fillStyle="#d9b25a",b.font="bold 74px serif",b.textAlign="center",b.fillText("CORVO",F/2,72),b.font="26px sans-serif",b.fillText("L O G \xCD S T I C A   &   T R A N S P O R T E S",F/2,112)});v(M,2.4,.6,21.5,2.35,16.001,0,1,new Xe({map:M,transparent:!0,metalness:.7,roughness:.3,emissive:2759680,emissiveMap:M})),u(1,.7,d(41,["#c86a3a","#e8c890","#2a3a2a"]),16.001,1.7,21.3,1,0),u(1,.7,d(57,["#3a5a8a","#a8c8e8","#1a2a1a"]),26.999,1.7,21,-1,0),x(26.999,2.4,17,-1,0);let w=$n(256,160,(b,F,H)=>{b.fillStyle="#5a1c1c",b.fillRect(0,0,F,H),b.strokeStyle="#c8a060",b.lineWidth=6,b.strokeRect(10,10,F-20,H-20),b.lineWidth=2,b.strokeRect(22,22,F-44,H-44);for(let O=0;O<6;O++)b.beginPath(),b.arc(F/2,H/2,10+O*9,0,7),b.stroke()});c(2.6,1.7,new Xe({map:w,roughness:1}),23.5,.013,22.45);for(let[b,F]of[[18.5,17.3],[22.8,19.5],[20.2,19.2]])c(.21,.29,e.paper,b,.014,F,An()*3);u(.4,.55,f("JUN",`1 2 3 4 5 6 7
8 9 10 11 12 13
14 15 16 17 18`,"#f4f4f0","#222"),36.2,1.6,4.001,0,1,e.plasticWhite),u(1.2,.8,$n(256,170,(b,F,H)=>{b.fillStyle="#c8c0a0",b.fillRect(0,0,F,H),b.strokeStyle="#4a6a8a",b.lineWidth=3;for(let O=0;O<8;O++)b.beginPath(),b.moveTo(0,20+O*20),b.bezierCurveTo(80,10+O*22,160,40+O*18,F,25+O*20),b.stroke();b.fillStyle="#c0151b";for(let O=0;O<6;O++)b.beginPath(),b.arc(30+O*37,40+O*53%110,5,0,7),b.fill()}),28.001,1.6,5.8,1,0),x(28.001,2.45,10.2,1,0);let E=$n(256,192,(b,F,H)=>{b.fillStyle="#a07a50",b.fillRect(0,0,F,H);for(let O=0;O<1200;O++)b.fillStyle=`rgba(60,40,20,${Math.random()*.4})`,b.fillRect(Math.random()*F,Math.random()*H,2,2);for(let O=0;O<7;O++)b.fillStyle=["#fff8a0","#f0f0f0","#a0e0ff"][O%3],b.fillRect(15+O%4*58,15+Math.floor(O/4)*85,48,60)});u(.9,.65,E,37.999,1.55,8,-1,0,e.wood);for(let[b,F]of[[33.2,4.35],[37.6,9.4]])l(.15,.12,.32,e.metalDark,b,.16,F,0,0,0,12),c(.2,.2,e.paper,b,.31,F,.3);for(let b=0;b<10;b++)c(.21,.29,e.paper,29+An()*7.5,.014+b*5e-4,7.3+An()*1.2,An()*6);x(29.6,2.3,23.999,0,-1),u(.45,.6,f(`LAVE AS
M\xC3OS`,`higiene \xE9
obrigat\xF3ria`,"#e8f4f0","#1a6a4a"),37.999,1.55,22.2,-1,0,e.plasticWhite),l(.16,.14,.45,e.steel,35.6,.225,16.3),l(.165,.165,.03,e.steel,35.6,.46,16.3),l(.17,.15,.3,e.plasticYellow,28.5,.15,22.6),l(.012,.012,1.2,e.wood,28.55,.7,22.55,.15,0,.1,6);for(let b=0;b<6;b++)s(new Vn(.04+An()*.05,3),e.plasticWhite,32+An()*1.2,.014,21.3+An()*.8,-Math.PI/2,0,An()*6).castShadow=!1;{a(.3,.2,.25,e.plasticYellow,9.5,$e-.42,7.5);for(let H=0;H<16;H++)s(new Pt(.025,.007,4,8),e.steel,9.5+.05,$e-.56-H*.045,7.5,0,H%2?Math.PI/2:0,Math.PI/2);s(new Pt(.05,.012,6,12,Math.PI*1.4),e.steel,9.5+.05,$e-1.3,7.5,0,0,Math.PI*.8)}for(let[b,F,H]of[[13.6,6.3,e.plasticRed],[13.3,6.4,e.green],[6.4,10,e.plasticRed]])o(.18,.38,.3,.02,H,b,.19,F,0,An(),0),a(.04,.06,.04,e.blackPlastic,b,.4,F);l(.012,.012,1.3,e.wood,6.15,.65,5.5,0,0,.25,6),o(.25,.08,.06,.02,e.plasticRed,6.3,.05,5.5),c(.5,.5,e.steel,11.5,.012,8.6);let y=$n(256,32,(b,F,H)=>{for(let O=-2;O<20;O++)b.fillStyle=O%2?"#111":"#e8b810",b.beginPath(),b.moveTo(O*16,0),b.lineTo(O*16+16,0),b.lineTo(O*16,H),b.lineTo(O*16-16,H),b.fill()}),S=new Xe({map:y,roughness:.6});{let b=c(3,.22,S,6.25,.012,8.5,Math.PI/2);b.castShadow=!1}for(let[b,F,H]of[[9.3,7.2,.6],[8.6,9.8,.4],[12.2,9,.3]]){let O=new me(new Vn(H,20),e.stain);O.rotation.x=-Math.PI/2,O.position.set(b,.013,F),O.scale.set(1,.7+An()*.4,1),n.add(O)}v($n(256,128,(b,F,H)=>{b.fillStyle="#c01818",b.fillRect(0,0,F,H),b.fillStyle="#fff",b.font="bold 40px sans-serif",b.textAlign="center",b.fillText("PROIBIDO",F/2,52),b.fillText("FUMAR",F/2,100)}),.5,.25,6.001,2,5.5,1,0);{let b=new Fe;b.position.set(24.1,0,8.6),b.rotation.y=.15,n.add(b),o(.95,.18,1.95,.06,e.mattress,0,.09,0,0,0,0,b),o(.5,.1,.3,.04,e.plasticWhite,0,.21,-.7,.1,0,0,b),c(.9,1.2,e.fabricBlue,.05,.19,.3,.2,b)}l(.15,.12,.3,(e.blueLight===void 0,e.plasticBlue),16.6,.15,8.6),l(.15,.12,.3,e.steel,16.5,.15,9.1);for(let b=0;b<7;b++){let F=19.6+An()*.5,H=4.3+An()*.3;l(.035,.035,.24,new on({color:10143976,roughness:.05,transparent:!0,opacity:.5}),F,b<5?.12:.03,H,b<5?0:Math.PI/2,0,0,8)}for(let b=0;b<12;b++)s(new Pt(.035,.009,4,8),e.steel,22+b*.05,.012,7+Math.sin(b)*.06,b%2?Math.PI/2:0,0,0);{let b=new Fe;b.position.set(19.4,0,7.6),b.rotation.y=-Math.PI/2,n.add(b);for(let F=0;F<3;F++){let H=F/3*Math.PI*2;l(.01,.01,1.4,e.metalDark,Math.cos(H)*.22,.66,Math.sin(H)*.22,Math.sin(H)*.3,0,-Math.cos(H)*.3,6,b)}o(.18,.12,.24,.02,e.blackPlastic,0,1.4,0,0,0,0,b),l(.04,.045,.1,e.blackPlastic,0,1.4,-.15,Math.PI/2,0,0,12,b),s(new Ft(.012,6,4),e.ledRed,.06,1.48,-.1,0,0,0,b)}let P=$n(256,128,(b,F,H)=>{b.clearRect(0,0,F,H),b.strokeStyle="rgba(30,25,20,0.8)",b.lineWidth=4;for(let O=0;O<4;O++){for(let Z=0;Z<4;Z++)b.beginPath(),b.moveTo(20+O*58+Z*10,30),b.lineTo(22+O*58+Z*10,95),b.stroke();b.beginPath(),b.moveTo(14+O*58,80),b.lineTo(60+O*58,40),b.stroke()}});v(P,.8,.4,16.001,1,6.2,1,0,new Xe({map:P,transparent:!0,depthWrite:!1,roughness:1}));for(let b=0;b<5;b++)l(.035,.035,.1,e.steel,25+An()*.6,b<3?.05:.035,9+An()*.5,b<3?0:Math.PI/2,0,0,10);o(.4,.04,.4,.01,e.cardboard,25.4,.02,9.4,0,.4,0);{let b=new Fe;b.position.set(13.4,0,22.7),b.rotation.y=Math.PI/2,n.add(b);for(let F of[-.2,.2])a(.16,.06,1.1,e.orange,F,.06,-.1,0,0,0,b);a(.55,.3,.2,e.orange,0,.2,.5,0,0,0,b),l(.015,.015,1.1,e.metalDark,0,.75,.75,-.35,0,0,6,b),a(.3,.03,.03,e.blackPlastic,0,1.25,.95,0,0,0,b);for(let F of[-.2,.2])l(.04,.04,.05,e.blackPlastic,F,.04,-.6,0,0,Math.PI/2,8,b)}let C=new Xe({color:14725136,roughness:.7});for(let b of[9.1,10.9]){let F=c(.08,6.8,C,b,.013,19.6);F.castShadow=!1}{let b=new Fe;b.position.set(6.25,0,19),b.rotation.z=-.22,n.add(b);for(let F of[-.2,.2])a(.05,2.4,.05,e.steel,.25,1.2,F,0,0,0,b);for(let F=0;F<7;F++)a(.03,.03,.4,e.steel,.25,.25+F*.3,0,0,0,0,b)}v($n(256,128,(b,F,H)=>{b.fillStyle="#f0c020",b.fillRect(0,0,F,H),b.fillStyle="#111",b.font="bold 34px sans-serif",b.textAlign="center",b.fillText("\xC1REA",F/2,52),b.fillText("RESTRITA",F/2,96)}),.5,.25,6.001,2,20.5,1,0);let N=[],R=[];for(let b=3;b<=24;b++)for(let F=5;F<=38;F++){let H=t.get(F,b);if(H===ne.HARD||H===ne.SOFT||H===ne.WINDOW)for(let[O,Z]of[[1,0],[-1,0],[0,1],[0,-1]]){let se=t.get(F+O,b+Z);if(se!==ne.OUT&&se!==ne.PROP||t.roof[t.idx(F+O,b+Z)])continue;let pe=new Je(1,.45,.06);if(pe.rotateY(Math.atan2(O,Z)),pe.translate(F+.5+O*.53,.225,b+.5+Z*.53),N.push(pe),H===ne.WINDOW)for(let le of[1,-1]){let he=new Je(1.12,.06,.14);he.rotateY(Math.atan2(O,Z)),he.translate(F+.5+O*le*.55,.9,b+.5+Z*le*.55),R.push(he)}}}let z=new me(Wf(N),e.concrete);if(z.receiveShadow=!0,z.castShadow=!0,n.add(z),R.length){let b=new me(Wf(R),e.concrete);b.castShadow=!0,n.add(b)}for(let[b,F]of[[4.9,2.9],[39.1,2.9],[4.9,25.1],[39.1,25.1],[21.5-4,25.05],[30.5,25.05]]){l(.06,.06,$e+.5,e.metalDark,b,($e+.5)/2,F,0,0,0,10);for(let H=1;H<4;H++)a(.16,.03,.03,e.metalDark,b,H*.9,F);l(.09,.06,.2,e.metalDark,b,.1,F+(F>20?.1:-.1),.6*(F>20?1:-1),0,0,10)}let I=(b,F,H,O)=>{let Z=new Fe;Z.position.y=2.6,s(new Je(.3,.18,.12),e.metalDark,0,0,.06,0,0,0,Z),s(new Je(.24,.1,.02),e.wallLamp,0,-.02,.125,0,0,0,Z),Z.position.x=b,Z.position.z=F,Z.rotation.y=Math.atan2(H,O),n.add(Z)};I(22,24.999+0,0,1),I(38.999+.001,20.6,1,0),I(5-.001,6.4,-1,0),I(5-.001,15.4,-1,0);{let b=new Fe;b.position.set(39,1.3,22.5),b.rotation.y=Math.PI/2,n.add(b),o(.5,.7,.18,.02,e.steel,0,0,.09,0,0,0,b),a(.2,.2,.01,e.darkGlass,0,.1,.185,0,0,0,b),l(.03,.03,2,e.metalDark,.15,1.35,.05,0,0,0,8,b)}let q=(b,F,H,O,Z,se,pe)=>{let le=[];for(let Ce=0;Ce<=12;Ce++){let Te=Ce/12;le.push(new L(b+(O-b)*Te,F+(Z-F)*Te-Math.sin(Te*Math.PI)*pe,H+(se-H)*Te))}let he=new me(new aa(new rr(le),16,.012,4),e.blackPlastic);he.castShadow=!1,n.add(he)};q(42.5,6.3,9,39,3.1,11.5,.5),q(42.5,6.1,9,39,3,12,.6),q(9,6.3,27,12,3.1,25,.4),q(35,6.3,27,31,3.1,25,.4);for(let[b,F]of[[12,8],[31,19],[33.5,7]]){let H=new Fe;H.position.set(b,$e+.27,F),i.add(H),o(1.2,.6,.9,.03,e.plasticWhite,0,.3,0,0,0,0,H),l(.32,.32,.04,e.metalDark,0,.62,0,0,0,0,20,H),a(1.24,.06,.94,e.metalDark,0,.03,0,0,0,0,H)}for(let[b,F]of[[18,6],[24,20],[9,19],[35,13]]){let H=new Fe;H.position.set(b,$e+.27,F),i.add(H),l(.12,.12,.5,e.steel,0,.25,0,0,0,0,12,H),l(.2,.2,.12,e.steel,0,.52,0,0,0,0,12,H)}{let b=new Fe;b.position.set(27,$e+.27,5.5),i.add(b),l(.75,.75,1.3,e.plasticBlue,0,.85,0,0,0,0,20,b),l(.78,.7,.12,e.plasticBlue,0,1.56,0,0,0,0,20,b);for(let[F,H]of[[-1,-1],[1,-1],[-1,1],[1,1]])a(.06,.25,.06,e.steel,F*.5,.12,H*.5,0,0,0,b)}{let b=new Fe;b.position.set(8,$e+.27,4.5),i.add(b),l(.02,.03,3.2,e.steel,0,1.6,0,0,0,0,6,b);for(let F=0;F<4;F++)a(.9-F*.15,.02,.02,e.steel,0,2.2+F*.25,0,0,0,0,b);s(new Ft(.035,6,4),e.redLight,0,3.22,0,0,0,0,b)}for(let b=6;b<38;b+=3)a(.04,.06,.3,e.metalDark,b+.5,$e+.3,14);let Y=$n(512,32,(b,F,H)=>{b.fillStyle="#f2c200",b.fillRect(0,0,F,H),b.fillStyle="#111",b.font="bold 22px sans-serif";for(let O=0;O<3;O++)b.fillText("POL\xCDCIA  N\xC3O ULTRAPASSE",6+O*170,24)}),B=new Xe({map:Y,roughness:.6,side:Nt}),ie=(b,F,H,O,Z=.9)=>{let se=Math.hypot(H-b,O-F),pe=new me(new vt(se,.07),B);pe.position.set((b+H)/2,Z-.04,(F+O)/2),pe.rotation.set(0,-Math.atan2(O-F,H-b),.02),Y.repeat.set(1,1),n.add(pe)};ie(18.5,27.5,25.5,27.5),ie(8.5,26.5,12.2,28.2),ie(32.8,29.5,36.5,27.5),ie(16.5,27.5,18.5,27.5);let U=(b,F)=>{l(.03,.17,.55,e.orange,b,.3,F,0,0,0,14),a(.38,.04,.38,e.orange,b,.02,F),l(.105,.13,.08,e.plasticWhite,b,.28,F,0,0,0,14)};for(let[b,F]of[[15.6,28],[15.8,30.2],[29,28.4],[33.6,31.2],[19.6,25.6],[24.4,25.6]])U(b,F);for(let[b,F]of[[2.4,12.7],[3.5,12.5],[3,13],[41.6,18.6],[40.9,18.4]]){let H=s(new Ft(.32,10,8),e.trash,b,.22,F);H.scale.set(1,.75,.9),H.rotation.y=An()*3,s(new Wn(.08,.14,6),e.trash,b,.5,F)}for(let[b,F]of[[21.5,30.5],[9.5,32]]){l(.42,.42,.03,e.metalDark,b,.015,F,0,0,0,24).castShadow=!1;for(let H=-2;H<=2;H++)a(.6-Math.abs(H)*.1,.005,.03,e.blackPlastic,b,.033,F+H*.12)}let k=new Xe({color:14474448,roughness:.6,transparent:!0,opacity:.8});for(let b=3;b<44;b+=3){let F=c(1.6,.12,k,b,.012,31.6);F.castShadow=!1}for(let b=0;b<6;b++){let F=c(.45,2,k,19.2+b*.85,.012,28.2);F.castShadow=!1}{let b=new me(new Je(36,.16,.18),e.concrete);b.position.set(22,.08,27),b.receiveShadow=!0,n.add(b)}is(n,{deep:!0}),is(i,{deep:!0}),t.group.add(n),t.ceilingGroup.add(i)}function Wf(r){let e=[],t=[],n=[],i=[],s=0;for(let o of r){let l=o.attributes.position,c=o.attributes.normal,h=o.attributes.uv;for(let d=0;d<l.count;d++)e.push(l.getX(d),l.getY(d),l.getZ(d)),t.push(c.getX(d),c.getY(d),c.getZ(d)),n.push(l.getX(d)/2+l.getZ(d)/2,l.getY(d)/2);let u=o.index.array;for(let d=0;d<u.length;d++)i.push(u[d]+s);s+=l.count}let a=new Ct;return a.setAttribute("position",new at(e,3)),a.setAttribute("normal",new at(t,3)),a.setAttribute("uv",new at(n,2)),a.setIndex(i),a}var Yf=(r,e,t,n)=>new Zn(r,e,t,1,Math.max(.001,Math.min(n,r/2-.001,e/2-.001,t/2-.001))),en=(()=>{let r=1337;return()=>(r=r*16807%2147483647)/2147483647})();function Cs(r){let e=(t,n,i,s,a,o=0,l=0,c=0)=>{let h=new me(t,n);return h.position.set(i,s,a),h.rotation.set(o,l,c),t.boundingSphere||t.computeBoundingSphere(),h.castShadow=t.boundingSphere.radius>.12,h.receiveShadow=!0,r.add(h),h};return{put:e,box:(t,n,i,s,a,o,l,c,h,u)=>e(new Je(t,n,i),s,a,o,l,c,h,u),rbox:(t,n,i,s,a,o,l,c,h,u,d)=>e(Yf(t,n,i,s),a,o,l,c,h,u,d),cyl:(t,n,i,s,a,o,l,c,h,u,d=16)=>e(new bt(t,n,i,d),s,a,o,l,c,h,u),sph:(t,n,i,s,a,o=12,l=8)=>e(new Ft(t,o,l),n,i,s,a),tor:(t,n,i,s,a,o,l,c,h,u=Math.PI*2)=>e(new Pt(t,n,8,20,u),i,s,a,o,l,c,h),plane:(t,n,i,s,a,o,l,c,h)=>{let u=e(new vt(t,n),i,s,a,o,l,c,h);return u.castShadow=!1,u}}}function zy(r,e,t){let n=document.createElement("canvas");n.width=r,n.height=e,t(n.getContext("2d"),r,e);let i=new hn(n);return i.colorSpace=Dt,i.anisotropy=4,i}var qf={};function Ga(r,e,t,n){return qf[r]||(qf[r]=new Xe({map:zy(e,t,n),roughness:.6,transparent:!0}))}function By(r,e){let t=(u,d)=>{let f=r.get(u,d);return f!==ne.FLOOR&&f!==ne.OUT&&f!==ne.PROP&&f!==ne.RUBBLE&&f!==ne.WINOPEN},n=u=>u.filter(([d,f])=>t(d,f)).length,i=[],s=[];for(let u=e.x0;u<=e.x1;u++)i.push(u);for(let u=e.z0;u<=e.z1;u++)s.push(u);let a=n(i.map(u=>[u,e.z0-1])),o=n(i.map(u=>[u,e.z1+1])),l=n(s.map(u=>[e.x0-1,u])),c=n(s.map(u=>[e.x1+1,u])),h=Math.max(a,o,l,c);return h===0||h===a?0:h===o?Math.PI:h===l?Math.PI/2:-Math.PI/2}function Zf(r,e,t){let n=r.M,i=Cs(t),s=e.x1-e.x0+1,a=e.z1-e.z0+1,o=By(r.map,e),l=Math.abs(Math.abs(o)-Math.PI/2)<.01,c=l?a:s,h=l?s:a,u=new Fe;u.rotation.y=o,t.add(u);let d=Cs(u);switch(e.kind){case"crate":{for(let f=0;f<s*a;f++){let m=new Fe;m.position.set(f%s-(s-1)/2,0,Math.floor(f/s)-(a-1)/2),m.rotation.y=(en()-.5)*.2,t.add(m);let x=Cs(m);x.box(.92,.92,.92,n.crate,0,.47,0);for(let[p,v]of[[-1,-1],[1,-1],[-1,1],[1,1]])x.box(.07,.95,.07,n.plank,p*.45,.475,v*.45);for(let p of[.04,.9])x.box(.96,.07,.07,n.plank,0,p,.45),x.box(.96,.07,.07,n.plank,0,p,-.45),x.box(.07,.07,.96,n.plank,.45,p,0),x.box(.07,.07,.96,n.plank,-.45,p,0);x.box(.9,.06,.04,n.plank,0,.47,.465,0,0,.8),x.box(.9,.06,.04,n.plank,0,.47,-.465,0,0,-.8);let g=Ga("stencil",256,128,(p,v,_)=>{p.clearRect(0,0,v,_),p.fillStyle="rgba(20,20,20,0.75)",p.font="bold 44px monospace",p.fillText("FR\xC1GIL",40,60),p.font="28px monospace",p.fillText("\u25B2\u25B2  LOTE 7-C",40,104)});x.plane(.5,.25,g,.12,.62,.502),x.plane(.5,.25,g,-.12,.62,-.502,0,Math.PI,0)}en()>.4&&(i.rbox(.6,.45,.6,.02,n.crate,.1,1.18,0,0,.5),i.box(.62,.04,.62,n.metalDark,.1,1.2,0,0,.5));break}case"table":{d.box(c-.1,.04,h-.15,n.metalDark,0,.76,0);for(let[m,x]of[[-1,-1],[1,-1],[-1,1],[1,1]])d.cyl(.02,.02,.74,n.steel,m*(c/2-.14),.37,x*(h/2-.16),0,0,0,8);d.box(c-.3,.03,.03,n.steel,0,.2,0),d.rbox(.34,.018,.24,.006,n.blackPlastic,-.35,.79,.05),d.rbox(.34,.22,.012,.006,n.blackPlastic,-.35,.9,-.07,-.25),d.plane(.31,.19,n.screen,-.35,.9,-.062,-.25),d.rbox(.07,.19,.05,.01,n.blackPlastic,.45,.875,-.05),d.cyl(.004,.004,.18,n.blackPlastic,.47,1.05,-.05,0,0,0,5);let f=Ga("tmap",256,192,(m,x,g)=>{m.fillStyle="#d9d2bc",m.fillRect(0,0,x,g),m.strokeStyle="#5a4a3a",m.lineWidth=2;for(let p=0;p<9;p++)m.strokeRect(20+p%3*75,20+Math.floor(p/3)*52,70,48);m.strokeStyle="#c0151b",m.lineWidth=4,m.beginPath(),m.moveTo(30,170),m.lineTo(120,90),m.lineTo(200,60),m.stroke(),m.fillStyle="#c0151b",m.font="bold 22px sans-serif",m.fillText("X",196,66)});d.plane(.42,.3,f,.08,.782,.1,-Math.PI/2,0,.2),d.cyl(.04,.035,.09,n.plasticWhite,.3,.825,.2),d.tor(.025,.007,n.plasticWhite,.345,.825,.2,0,0,Math.PI/2),d.cyl(.05,.05,.015,n.steel,.55,.785,.22);break}case"desk":{for(let f=0;f<c;f++){let m=f-(c-1)/2;d.box(.94,.04,h-.15,n.wood,m,.75,0),d.box(.38,.7,h-.2,n.metalDark,m+.26,.37,0);for(let p=0;p<3;p++)d.box(.36,.005,.005,n.blackPlastic,m+.26,.2+p*.2,(h-.2)/2+.003),d.box(.1,.015,.02,n.steel,m+.26,.28+p*.2,(h-.2)/2+.01);d.box(.03,.7,h-.25,n.metalDark,m-.44,.37,0),d.box(.85,.35,.02,n.metalDark,m-.05,.5,-(h-.2)/2+.02),d.rbox(.55,.33,.03,.008,n.blackPlastic,m,1,-.15),d.plane(.51,.29,n.screen,m,1,-.134),d.box(.05,.2,.04,n.blackPlastic,m,.87,-.18),d.box(.22,.01,.16,n.blackPlastic,m,.775,-.18),d.rbox(.42,.02,.14,.005,n.blackPlastic,m,.78,.08),d.rbox(.06,.02,.1,.01,n.blackPlastic,m+.3,.78,.1),d.plane(.21,.29,n.paper,m-.32,.772,.05,-Math.PI/2,0,.3),d.plane(.21,.29,n.paper,m-.3,.774,.02,-Math.PI/2,0,-.1),d.cyl(.04,.035,.1,n.plasticRed,m+.38,.82,-.2);let x=new Fe;x.position.set(m-.05,0,h/2+.05),x.rotation.y=(en()-.5)*.8,u.add(x);let g=Cs(x);g.rbox(.46,.08,.44,.03,n.fabricBlue,0,.47,0),g.rbox(.44,.5,.07,.03,n.fabricBlue,0,.78,.22,-.12),g.cyl(.025,.025,.3,n.chrome,0,.29,0,0,0,0,8);for(let p=0;p<5;p++){let v=p/5*Math.PI*2;g.box(.28,.025,.04,n.blackPlastic,Math.cos(v)*.14,.09,Math.sin(v)*.14,0,-v,0),g.sph(.025,n.blackPlastic,Math.cos(v)*.27,.03,Math.sin(v)*.27,6,4)}for(let p of[-1,1])g.box(.04,.18,.04,n.blackPlastic,p*.24,.58,.02),g.box(.06,.03,.24,n.blackPlastic,p*.24,.67,0)}break}case"car":{let f=n.carRed;i.rbox(1.86,.55,4.3,.18,f,0,.62,0),i.rbox(1.8,.18,1.15,.12,f,0,.86,-1.5,.08),i.rbox(1.8,.16,.8,.12,f,0,.86,1.72,-.05),i.rbox(1.62,.5,2.05,.14,n.darkGlass,0,1.12,.15),i.rbox(1.58,.06,1.6,.05,f,0,1.4,.2);for(let x of[-1,1])i.box(.05,.5,.08,f,x*.8,1.12,-.83,.5,0,0),i.box(.05,.46,.08,f,x*.8,1.12,.2),i.box(.05,.48,.08,f,x*.8,1.12,1.12,-.45,0,0);for(let[x,g]of[[-1,-1.35],[1,-1.35],[-1,1.38],[1,1.38]])i.cyl(.33,.33,.24,n.tire,x*.86,.34,g,0,0,Math.PI/2,20),i.cyl(.21,.21,.25,n.chrome,x*.86,.34,g,0,0,Math.PI/2,10),i.cyl(.07,.07,.26,n.metalDark,x*.86,.34,g,0,0,Math.PI/2,8),i.put(new bt(.4,.4,.06,20,1,!0,0,Math.PI),n.vanBlack,x*.94,.42,g,Math.PI/2,0,Math.PI/2);for(let x of[-2.18,2.18])i.rbox(1.9,.18,.12,.05,n.vanBlack,0,.42,x);i.box(.9,.16,.03,n.metalDark,0,.62,-2.16);for(let x of[-.68,.68])i.rbox(.34,.12,.05,.02,n.tubeWarm,x,.7,-2.14),i.rbox(.36,.1,.05,.02,n.redLight,x,.72,2.15);let m=Ga("plate",256,80,(x,g,p)=>{x.fillStyle="#eef0f2",x.fillRect(0,0,g,p),x.fillStyle="#1c3f9a",x.fillRect(0,0,g,18),x.fillStyle="#111",x.font="bold 46px monospace",x.fillText("CRV-7E21",18,66)});i.plane(.4,.13,m,0,.45,-2.25,0,Math.PI,0),i.plane(.4,.13,m,0,.5,2.25);for(let x of[-1,1]){i.rbox(.12,.08,.16,.03,f,x*.98,1,-.72);for(let g of[-.45,.65])i.box(.02,.02,.18,n.chrome,x*.935,.78,g);i.box(.005,.45,.005,n.vanBlack,x*.932,.62,.15)}break}case"rack":{for(let f=0;f<c;f++){let m=f-(c-1)/2;d.rbox(.62,2.05,.95,.02,n.blackPlastic,m,1.025,0),d.box(.56,1.9,.02,n.metalDark,m,1.03,.48);for(let x=0;x<14;x++){d.box(.5,.08,.01,n.steel,m,.2+x*.125,.492);let g=new me(new vt(.03,.015),en()>.85?n.ledRed:n.led);g.position.set(m-.2+en()*.4,.22+x*.125,.498),g.userData.keep=!0,u.add(g),r.leds.push(g)}for(let x=0;x<4;x++)d.cyl(.012,.012,1.6,x%2?n.plasticBlue:n.plasticYellow,m-.25+x*.03,1.2,-.47,0,0,0,6)}break}case"shelf":{let f=Math.max(s,a),m=a>s,x=new Fe;m&&(x.rotation.y=Math.PI/2),t.add(x);let g=Cs(x);for(let p=0;p<4;p++){let v=.15+p*.62;g.box(f-.05,.035,.9,n.metalDark,0,v,0),g.box(f-.05,.08,.03,n.orange,0,v+.02,.45),g.box(f-.05,.08,.03,n.orange,0,v+.02,-.45);for(let _=0;_<f*2;_++)if(en()>.28){let M=.28+en()*.26,w=-f/2+.3+_*.5,E=g.box(M,M*.8,M,n.cardboard,w,v+.02+M*.4,(en()-.5)*.3,0,en()*.4,0);g.box(M*.2,.005,M+.002,n.tape,E.position.x,E.position.y+M*.4+.002,E.position.z,0,E.rotation.y,0)}}for(let p of[-1,1])for(let v of[-1,1])g.box(.06,2.2,.06,n.orange,p*(f/2-.05),1.1,v*.43);for(let p of[-1,1])g.box(.03,1.9,.03,n.steel,p*(f/2-.05),1.1,0,.42,0,0),g.box(.03,1.9,.03,n.steel,p*(f/2-.05),1.1,0,-.42,0,0);break}case"counter":{d.rbox(c-.02,.95,h-.15,.02,n.wood,0,.475,0);for(let f=0;f<c;f++)d.box(.84,.7,.015,n.wainscot||n.wood,f-(c-1)/2,.5,-(h-.15)/2-.006);d.rbox(c+.06,.05,h+.04,.015,n.marble,0,.98,0),d.rbox(c-.2,.06,.25,.01,n.marble,0,1.17,-h/2+.06);for(let f of[-c/2+.2,c/2-.2])d.box(.04,.16,.2,n.wood,f,1.08,-h/2+.06);d.rbox(.5,.33,.04,.01,n.blackPlastic,0,1.2,.15),d.plane(.46,.29,n.screen,0,1.2,.172),d.rbox(.2,.06,.16,.02,n.blackPlastic,.6,1.035,.2),d.sph(.04,n.chrome,-.7,1.24,-h/2+.06,10,6),d.plane(.21,.29,n.paper,-.3,1.008,.25,-Math.PI/2,0,.2);break}case"kitchen":{let f=h<=1&&!l&&e.z0>18;d.box(c-.02,.88,h-.12,n.plasticWhite,0,.47,0),d.box(c-.04,.08,h-.2,n.blackPlastic,0,.04,.02),d.rbox(c,.05,h,.012,n.concrete,0,.94,0);let m=Math.round(c/.6);for(let x=0;x<m;x++){let g=-c/2+(x+.5)*(c/m);d.box(c/m-.02,.8,.02,n.plasticWhite,g,.47,(h-.12)/2+.012),d.box(.14,.02,.02,n.chrome,g,.78,(h-.12)/2+.035),f&&(d.box(c/m-.02,.8,.02,n.plasticWhite,g,.47,-(h-.12)/2-.012),d.box(.14,.02,.02,n.chrome,g,.78,-(h-.12)/2-.035))}if(f){for(let x=0;x<3;x++)d.cyl(.18,.18,.05,n.leather,-.8+x*.8,.72,h/2+.35),d.cyl(.02,.02,.7,n.chrome,-.8+x*.8,.36,h/2+.35,0,0,0,8),d.tor(.16,.01,n.chrome,-.8+x*.8,.25,h/2+.35,Math.PI/2,0,0);d.cyl(.14,.1,.08,n.plasticWhite,.3,1,0);for(let x=0;x<3;x++)d.sph(.04,x?n.plasticYellow:n.plasticRed,.27+x*.03,1.05,(x-1)*.04,8,6)}else{d.box(.6,.02,.42,n.chrome,-c/2+.9,.955,.02),d.box(.5,.12,.34,n.steel,-c/2+.9,.9,.02),d.cyl(.015,.015,.25,n.chrome,-c/2+.9,1.08,-.2,0,0,0,8),d.cyl(.012,.012,.18,n.chrome,-c/2+.9,1.2,-.13,Math.PI/2,0,0,8),d.box(.62,.02,.56,n.blackPlastic,.4,.97,0);for(let[x,g]of[[-.14,-.13],[.14,-.13],[-.14,.13],[.14,.13]])d.tor(.065,.008,n.metalDark,.4+x,.985,g,Math.PI/2,0,0);d.rbox(.5,.3,.38,.02,n.steel,c/2-.5,1.12,-.05),d.box(.32,.2,.01,n.darkGlass,c/2-.56,1.12,.145),d.cyl(.07,.08,.2,n.steel,-.6,1.07,.05),d.box(c-.02,.7,.35,n.plasticWhite,0,1.95,-h/2+.17);for(let x=0;x<m;x++){let g=-c/2+(x+.5)*(c/m);d.box(c/m-.02,.66,.015,n.plasticWhite,g,1.95,-h/2+.355),d.box(.02,.12,.02,n.chrome,g+.2,1.72,-h/2+.37)}d.box(.7,.1,.4,n.steel,.4,1.55,-h/2+.2)}break}case"pillar":{let f=i.box(.8,$e,.8,n.concrete,0,$e/2,0);Hy(f.geometry),i.box(.88,.12,.88,n.skirting||n.metalDark,0,.06,0),i.box(.9,.12,.9,n.concrete,0,$e-.06,0);for(let[m,x]of[[-1,-1],[1,-1],[-1,1],[1,1]])i.box(.04,$e-.3,.04,n.steel,m*.41,$e/2,x*.41);break}case"sofa":{d.rbox(c-.1,.25,.9,.05,n.fabric,0,.2,0);for(let f=0;f<2;f++){let m=(f-.5)*(c-.5)/2;d.rbox((c-.5)/2-.02,.14,.7,.06,n.fabric,m,.39,.05),d.rbox((c-.5)/2-.02,.45,.18,.07,n.fabric,m,.66,-.33,-.15)}for(let f of[-1,1])d.rbox(.2,.55,.9,.07,n.fabric,f*(c/2-.15),.38,0);d.rbox(.38,.32,.12,.06,n.plasticRed,-c/2+.5,.58,-.18,-.3,.4,0);for(let[f,m]of[[-1,-1],[1,-1],[-1,1],[1,1]])d.cyl(.025,.02,.08,n.wood,f*(c/2-.12),.04,m*.38,0,0,0,6);d.rbox(1,.04,.5,.01,n.darkGlass,0,.42,.95);for(let[f,m]of[[-1,-1],[1,-1],[-1,1],[1,1]])d.box(.03,.4,.03,n.chrome,f*.46,.2,.95+m*.21);d.plane(.22,.3,n.paper,.2,.445,.95,-Math.PI/2,0,.4);break}case"van":{let f=s>a,m=new Fe;t.add(m);let x=Cs(m);x.rbox(2.1,1.75,4.9,.14,n.vanWhite,0,1.3,.05),x.rbox(2,.85,1.1,.2,n.vanWhite,0,.82,-2.35),x.rbox(1.92,.72,.06,.03,n.darkGlass,0,1.72,-1.8,-.35);for(let M of[-1,1])x.box(.03,.55,.9,n.darkGlass,M*1.055,1.72,-1.2),x.box(.03,.4,1.6,n.darkGlass,M*1.055,1.78,.9),x.rbox(.08,.2,.12,.03,n.vanBlack,M*1.13,1.5,-1.75);x.rbox(2.14,.38,4.94,.05,n.vanBlack,0,.98,.05),x.rbox(2.04,.2,.14,.05,n.vanBlack,0,.45,-2.92),x.rbox(2.04,.2,.14,.05,n.vanBlack,0,.45,2.52),x.box(1.2,.22,.03,n.metalDark,0,.78,-2.91);for(let[M,w]of[[-1,-1.7],[1,-1.7],[-1,1.7],[1,1.7]])x.cyl(.4,.4,.3,n.tire,M*1,.4,w,0,0,Math.PI/2,20),x.cyl(.24,.24,.31,n.steel,M*1,.4,w,0,0,Math.PI/2,10);let g=Ga("policia",512,128,(M,w,E)=>{M.clearRect(0,0,w,E),M.fillStyle="#e8ecf2",M.font="bold 92px sans-serif",M.fillText("POL\xCDCIA",40,96)});for(let M of[-1,1])x.plane(1.9,.48,g,M*1.072,.98,.3,0,M*Math.PI/2,0);let p=x.rbox(1.4,.12,.3,.04,n.blackPlastic,0,2.24,-1.5),v=x.rbox(.6,.12,.28,.04,n.redLight,-.4,2.31,-1.5);v.userData.keep=!0;let _=x.rbox(.6,.12,.28,.04,n.blueLight,.4,2.31,-1.5);_.userData.keep=!0,r.policeLights.push({r:v,b:_});for(let M of[-.75,.75])x.rbox(.3,.18,.05,.03,n.tubeOn,M,.95,-2.9);for(let M of[-.85,.85])x.rbox(.18,.3,.05,.03,n.redLight,M,1.1,2.53);x.box(1,.04,2.6,n.steel,0,2.2,.8),m.rotation.y=f?Math.PI/2+(e.x0>20?Math.PI:0):0;break}case"barrier":{let f=new ar;f.moveTo(-.3,0),f.lineTo(.3,0),f.lineTo(.3,.08),f.lineTo(.12,.3),f.lineTo(.08,.95),f.lineTo(-.08,.95),f.lineTo(-.12,.3),f.lineTo(-.3,.08),f.closePath();let m=new ra(f,{depth:1.8,bevelEnabled:!1});m.translate(0,0,-.9);let x=i.put(m,n.concrete,0,0,0);x.rotation.y=en()*.3-.15,i.box(.25,.12,.02,n.orange,0,.7,.91),i.box(.25,.12,.02,n.orange,0,.7,-.91),i.box(.18,.12,.5,n.orange,0,.6,0,0,0,0).scale.set(1,1,.02);break}case"dumpster":{d.put(new bt(.71,.6,1.25,4,1),n.green,0,.75,0,0,Math.PI/4,0).scale.set(c/1,1,h/1*.95),d.rbox(c+.05,.06,h+.05,.02,n.green,0,1.42,-.02,-.14),d.box(c+.1,.08,.08,n.metalDark,0,1.3,h/2);for(let f of[-1,1])d.cyl(.09,.09,.06,n.tire,f*(c/2-.2),.09,h/2-.2,0,0,Math.PI/2,12),d.cyl(.09,.09,.06,n.tire,f*(c/2-.2),.09,-h/2+.2,0,0,Math.PI/2,12),d.box(.04,.04,h*.8,n.metalDark,f*(c/2+.04),1,0);for(let f=0;f<3;f++)d.sph(.25,n.trash,-.4+f*.4,1.38,.2,10,8).scale.set(1,.7,1);break}case"workbench":{d.rbox(c-.05,.06,h-.2,.01,n.pallet,0,.92,.05);for(let f of[-1,1])for(let m of[-1,1])d.box(.05,.9,.05,n.steel,f*(c/2-.1),.45,.05+m*.3);d.box(c-.2,.03,h-.3,n.metalDark,0,.25,.05),d.box(c-.1,1,.02,n.cardboard,0,1.55,-h/2+.06);for(let f=0;f<9;f++){let m=-c/2+.3+f*(c-.6)/8;d.box(.025,.2+f%3*.06,.015,f%2?n.plasticRed:n.steel,m,1.6-f%2*.2,-h/2+.08,0,0,(f%3-1)*.2)}d.box(.18,.12,.12,n.metalDark,-c/2+.3,1.01,.2),d.box(.04,.04,.22,n.steel,-c/2+.3,1.04,.28),d.rbox(.5,.22,.24,.02,n.plasticRed,.4,1.06,0),d.box(.3,.03,.03,n.blackPlastic,.4,1.19,0),d.cyl(.11,.11,.3,n.steel,c/2-.3,.17,.25),d.cyl(.11,.11,.02,n.plasticRed,c/2-.3,.33,.25),d.cyl(.06,.08,.1,n.metalDark,-.2,1.75,-.05,.6,0,0),d.box(.02,.4,.02,n.metalDark,-.2,1.45,-.2,.4,0,0);break}case"tires":{for(let f=0;f<4;f++)i.tor(.3,.12,n.tire,(en()-.5)*.08,.12+f*.22,(en()-.5)*.08,Math.PI/2,0,0),i.cyl(.19,.19,.06,n.metalDark,0,.12+f*.22,0,0,0,0,12);break}case"toolcab":{d.rbox(c-.1,.95,h-.35,.02,n.plasticRed,0,.55,0);for(let f=0;f<6;f++)d.box(c-.16,.005,.01,n.blackPlastic,0,.2+f*.13,(h-.35)/2+.004),d.box(c*.6,.02,.025,n.chrome,0,.26+f*.13,(h-.35)/2+.015);for(let f of[-1,1])for(let m of[-1,1])d.cyl(.04,.04,.03,n.blackPlastic,f*(c/2-.15),.04,m*.15,0,0,Math.PI/2,10);d.rbox(c-.2,.06,h-.4,.01,n.steel,0,1.05,0),d.rbox(.36,.06,.1,.01,n.plasticYellow,.3,1.11,.05,0,.4,0);break}case"filing":{for(let f=0;f<c;f++){let m=f-(c-1)/2;d.rbox(.46,1.3,.62,.015,n.steel,m,.65,-.1);for(let x=0;x<4;x++)d.box(.42,.29,.015,n.steel,m,.18+x*.31,.215),d.box(.14,.025,.03,n.chrome,m,.27+x*.31,.235),d.box(.08,.03,.005,n.paper,m,.22+x*.31,.226)}d.rbox(.3,.12,.24,.01,n.cardboard,-.2,1.36,-.1),d.cyl(.08,.06,.16,n.soil,.25,1.38,-.1);for(let f=0;f<6;f++)d.plane(.08,.25,n.leaf,.25,1.55,-.1,.2,f,.25);break}case"cooler":{d.rbox(.36,1,.36,.03,n.plasticWhite,0,.5,0),d.cyl(.14,.14,.36,new on({color:5939424,roughness:.05,transmission:.3,transparent:!0,opacity:.6}),0,1.18,0),d.cyl(.05,.14,.06,n.plasticBlue,0,1.39,0);for(let f of[-.07,.07])d.box(.03,.04,.04,f<0?n.plasticBlue:n.plasticRed,f,.72,.19);d.box(.2,.02,.1,n.metalDark,0,.55,.15),d.cyl(.04,.035,.09,n.paper,.12,1.05,.12);break}case"fridge":{d.rbox(.8,1.9,.72,.03,n.steel,0,.95,-.1),d.box(.78,.005,.01,n.blackPlastic,0,1.35,.265),d.box(.03,.5,.04,n.chrome,.33,1.6,.29),d.box(.03,.4,.04,n.chrome,.33,1,.29);let f=Ga("fmag",128,128,(m,x,g)=>{m.fillStyle="#f4efe4",m.fillRect(0,0,x,g),m.fillStyle="#222",m.font="16px sans-serif",["leite","p\xE3o","caf\xE9","pilhas AA","fita silver"].forEach((p,v)=>m.fillText("- "+p,10,26+v*20))});d.plane(.16,.2,f,-.15,1.55,.267);break}case"dining":{d.rbox(c-.3,.04,h-.2,.01,n.wood,0,.76,0);for(let[f,m]of[[-1,-1],[1,-1],[-1,1],[1,1]])d.box(.05,.74,.05,n.wood,f*(c/2-.25),.37,m*(h/2-.2));for(let[f,m,x]of[[-.45,.62,0],[.45,.62,.15],[-.45,-.62,Math.PI],[.45,-.62,Math.PI-.2]]){let g=new Fe;g.position.set(f,0,m*h/1.4),g.rotation.y=x,u.add(g);let p=Cs(g);p.box(.4,.04,.4,n.wood,0,.45,0);for(let[v,_]of[[-1,-1],[1,-1],[-1,1],[1,1]])p.box(.03,.45,.03,n.wood,v*.17,.225,_*.17);p.box(.4,.45,.03,n.wood,0,.7,.19)}d.cyl(.1,.08,.03,n.plasticWhite,-.2,.79,.1),d.cyl(.1,.08,.03,n.plasticWhite,.25,.79,-.15),d.cyl(.03,.03,.22,new on({color:2779690,roughness:.05,transparent:!0,opacity:.7}),.05,.89,0);break}case"pallets":{let f=e.h>1?2:1;for(let m=0;m<f;m++){let x=m*.62;for(let g=0;g<3;g++)i.box(.95,.025,.12,n.pallet,0,x+.135,-.4+g*.4);for(let g=0;g<5;g++)i.box(.1,.025,.95,n.pallet,-.42+g*.21,x+.15,0);for(let g=0;g<3;g++)for(let p=0;p<3;p++)i.box(.1,.1,.1,n.pallet,-.42+p*.42,x+.07,-.42+g*.42);for(let g=0;g<4;g++)i.box(.42,.42,.42,n.cardboard,-.22+g%2*.44,x+.38,-.22+Math.floor(g/2)*.44,0,en()*.1,0);i.box(.92,.46,.92,new on({color:16777215,roughness:.15,transparent:!0,opacity:.18,depthWrite:!1}),0,x+.39,0)}break}case"plant":{i.cyl(.24,.18,.45,n.blackPlastic,0,.225,0,0,0,0,18),i.cyl(.22,.22,.02,n.soil,0,.43,0,0,0,0,16),i.cyl(.025,.03,.9,n.wood,0,.85,0,.05,0,.04,6);for(let f=0;f<26;f++){let m=f*2.4,x=.12+en()*.22,g=.7+en()*.75;i.put(new vt(.1,.18),n.leaf,Math.cos(m)*x,g,Math.sin(m)*x,-.6+en()*.4,-m,en()*.5).castShadow=!0}break}case"ac":{let f=Math.max(1,Math.round(c));for(let m=0;m<f;m++){let x=(m-(f-1)/2)*.95;d.rbox(.82,.75,.42,.02,n.plasticWhite,x,.5,0),d.cyl(.26,.26,.02,n.metalDark,x,.52,.21,Math.PI/2,0,0,20),d.cyl(.05,.05,.03,n.steel,x,.52,.22,Math.PI/2,0,0,10);for(let g=0;g<6;g++)d.box(.52,.01,.01,n.steel,x,.32+g*.075,.225);d.box(.86,.12,.44,n.metalDark,x,.06,0),d.cyl(.02,.02,1.8,n.chrome,x+.32,1.7,-.15,0,0,0,6),d.cyl(.015,.015,1.8,n.blackPlastic,x+.36,1.7,-.15,0,0,0,6)}break}case"sandbags":{for(let f=0;f<3;f++)for(let m=0;m<3-(f===2?1:0);m++)i.put(Yf(.55,.2,.32,.09),n.sandbag,-.3+m*.3+f%2*.15+0,.1+f*.2,(en()-.5)*.06,0,(en()-.5)*.3+Math.PI/2,0).scale.set(1,1,1);break}case"generator":{d.box(.7,.55,.5,n.plasticYellow,0,.45,0);for(let f of[-1,1])d.box(.04,.04,.6,n.metalDark,f*.38,.12,0),d.box(.04,.75,.04,n.metalDark,f*.38,.45,.28),d.box(.04,.75,.04,n.metalDark,f*.38,.45,-.28),d.box(.04,.04,.6,n.metalDark,f*.38,.8,0);d.cyl(.15,.15,.06,n.metalDark,0,.45,.26,Math.PI/2,0,0,16),d.cyl(.08,.08,.2,n.metalDark,-.25,.8,0,0,0,Math.PI/2,10),d.rbox(.3,.3,.16,.03,n.plasticRed,.6,.15,.3),d.tor(.5,.015,n.blackPlastic,-.2,.02,.6,Math.PI/2,0,0,Math.PI*1.2);break}}}function Hy(r){let e=r.attributes.position,t=r.attributes.normal,n=r.attributes.uv;for(let i=0;i<e.count;i++){let s=Math.abs(t.getX(i)),a=Math.abs(t.getY(i));n.setXY(i,a>.5?e.getX(i)/2:s>.5?e.getZ(i)/2:e.getX(i)/2,a>.5?e.getZ(i)/2:e.getY(i)/2)}}function $f(r){let e=s=>new Xe(s),t=(s,a={})=>e({map:s.map,normalMap:s.normalMap,roughnessMap:s.roughnessMap,roughness:1,...a}),n={concrete:t(r.concrete,{color:11579568}),asphalt:t(r.asphalt,{normalScale:new fe(.6,.6),envMapIntensity:1.6}),drywall:t(r.drywall,{normalScale:new fe(.4,.4)}),brick:t(r.brick,{color:11051168}),wood:t(r.wood,{envMapIntensity:.7}),tiles:t(r.tiles,{envMapIntensity:1.2}),marble:t(r.marble,{envMapIntensity:1.6}),carpet:t(r.carpet),container:t(r.container,{metalness:.5}),plank:t(r.crate),crate:t(r.crate),ceiling:e({color:5592922,roughness:.95,map:r.concrete.map}),roof:e({color:2039842,roughness:.6}),glass:new on({color:10467528,metalness:0,roughness:.04,transparent:!0,opacity:.22,envMapIntensity:2}),metalDark:e({color:2763823,metalness:.8,roughness:.45}),metal:e({color:9080208,metalness:.9,roughness:.3}),reinforced:e({color:6119782,metalness:.85,roughness:.35,map:r.concrete.map}),blackPlastic:e({color:1118740,roughness:.5}),vanWhite:e({color:14211806,metalness:.4,roughness:.25,envMapIntensity:1.4}),vanBlack:e({color:1316120,metalness:.4,roughness:.3}),carRed:new on({color:5901584,metalness:.6,roughness:.25,clearcoat:1,clearcoatRoughness:.08}),tire:e({color:789516,roughness:.9}),darkGlass:new on({color:658706,metalness:.2,roughness:.02,clearcoat:1}),green:e({color:1981226,metalness:.5,roughness:.6}),fabric:e({color:3878698,roughness:1}),cardboard:e({color:10254927,roughness:.95}),tubeOn:new pt({color:16055295}),tubeWarm:new pt({color:16767392}),bulb:new pt({color:16756848}),sodium:new pt({color:16752704}),redLight:new pt({color:16715808}),blueLight:new pt({color:1065215}),screen:new pt({map:r.screen}),led:new pt({color:2162560}),ledRed:new pt({color:16719904}),extraction:new pt({color:3997594,transparent:!0,opacity:.18,depthWrite:!1,side:Nt,blending:un})};for(let s of["crate","plank"])n[s].map=r.crate.map;n.paint=t(r.drywall,{normalScale:new fe(.4,.4),vertexColors:!0}),n.skirting=e({color:3812900,roughness:.55}),n.curb=t(r.concrete,{color:8026228}),n.wainscot=t(r.wood,{color:9071180,envMapIntensity:.8}),n.walltile=t(r.tiles,{envMapIntensity:1.2,color:14674404});let i=Df();return n.ceilTile=e({map:i.map,normalMap:i.normalMap,roughness:.95}),n.paper=e({color:15262936,roughness:.9,side:Nt}),n.plasticWhite=e({color:14211284,roughness:.4}),n.plasticBlue=e({color:2775706,roughness:.5}),n.plasticRed=e({color:11017244,roughness:.45}),n.plasticYellow=e({color:14198800,roughness:.45}),n.orange=e({color:16734736,roughness:.5}),n.chrome=e({color:13619926,metalness:1,roughness:.15}),n.steel=e({color:10132898,metalness:.85,roughness:.35}),n.rust=e({color:6961698,metalness:.4,roughness:.8}),n.leaf=e({color:3103270,roughness:.8,side:Nt}),n.soil=e({color:2760212,roughness:1}),n.leather=e({color:1840402,roughness:.5}),n.fabricBlue=e({color:2372170,roughness:1}),n.mattress=e({color:10130048,roughness:1}),n.sandbag=t(r.crate,{color:10127970,roughness:1}),n.pallet=t(r.wood,{color:10123858}),n.tape=e({color:15909376,roughness:.6,side:Nt}),n.trash=e({color:1118740,roughness:.25,metalness:.1}),n.stain=e({color:0,transparent:!0,opacity:.35,depthWrite:!1,roughness:.2}),n.water=new on({color:658448,roughness:.02,metalness:.1,transparent:!0,opacity:.55,depthWrite:!1,clearcoat:1}),n.ledYellow=new pt({color:16760864}),n.wallLamp=new pt({color:16769712}),n}function au(r,e,t,n=.12){let i=new me(new Wn(e,t,28,1,!0),new wt({transparent:!0,depthWrite:!1,blending:un,side:Nt,uniforms:{color:{value:new Ve(r)},strength:{value:n}},vertexShader:"varying float vY; varying vec3 vN; varying vec3 vV; void main(){ vY = uv.y; vec4 mv = modelViewMatrix*vec4(position,1.); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }",fragmentShader:"uniform vec3 color; uniform float strength; varying float vY; varying vec3 vN; varying vec3 vV; void main(){ float edge = pow(abs(dot(vN, vV)), 1.6); gl_FragColor = vec4(color, pow(vY,1.6)*strength*edge); }"}));return i.renderOrder=5,i}var uc=class{constructor(e,t,n,i){this.scene=e,this.map=t,this.T=n,this.M=i,this.flicker=[],this.policeLights=[],this.leds=[],this.lightning=0,this.nextLightning=6+Math.random()*10,this.buildProps(),this.buildDecor(),Xf(this),this.buildLights(),this.buildSky(),this.buildRain()}add(e,t,n,i,s=0,a=this.map.group){return e.position.set(t,n,i),e.rotation.y=s,e.traverse(o=>{o.isMesh&&(o.castShadow=o.castShadow!==!1,o.receiveShadow=!0)}),a.add(e),e}box(e,t,n,i){let s=new me(new Je(e,t,n),i);return s.castShadow=!0,s.receiveShadow=!0,s}buildProps(){let e=this.M;for(let l of this.map.props){let c=l.x1-l.x0+1,h=l.z1-l.z0+1,u=l.x0+c/2,d=l.z0+h/2,f=new Fe;Zf(this,l,f),is(f,{deep:!0}),this.add(f,u,0,d)}let t=Ut.extraction,n=new me(new bt(2.4,2.4,3,40,1,!0),e.extraction);n.position.set((t.x0+t.x1+1)/2,1.5,(t.z0+t.z1+1)/2),this.map.group.add(n),this.extraction=n;let i=new me(new Di(2.2,2.4,48),e.extraction);i.rotation.x=-Math.PI/2,i.position.set(n.position.x,.03,n.position.z),this.map.group.add(i);let s=new Fe,a=this.box(.45,.05,.45,e.metalDark);a.position.y=.45,s.add(a);let o=this.box(.45,.5,.04,e.metalDark);o.position.set(0,.72,.22),s.add(o);for(let[l,c]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let h=this.box(.03,.45,.03,e.metalDark);h.position.set(l*.2,.22,c*.2),s.add(h)}this.add(s,Ut.hostage.x+.9,0,Ut.hostage.z-.6,.6);for(let[l,c]of[[16.7,10.4],[26.3,4.6],[6.8,4.8],[37.2,22.5],[42,30],[3,25]]){let h=new me(new bt(.3,.3,.9,16),e.green);h.position.set(l,.45,c),h.castShadow=!0,this.map.group.add(h)}}buildDecor(){let e=this.M,t=this.map.group,n=(u,d,f)=>{let m=document.createElement("canvas");m.width=u,m.height=d,f(m.getContext("2d"),u,d);let x=new hn(m);return x.colorSpace=Dt,x.anisotropy=4,x},i=(u,d,f,m,x,g,p)=>{let v=new me(new vt(u,d),f);return v.position.set(m,x,g),v.rotation.y=p,t.add(v),v},s=n(256,96,(u,d,f)=>{u.fillStyle="#0c7a3c",u.fillRect(0,0,d,f),u.fillStyle="#eaffef",u.font="bold 54px sans-serif",u.textAlign="center",u.textBaseline="middle",u.fillText("SA\xCDDA \u279C",d/2,f/2+3)}),a=new pt({map:s});for(let[u,d,f,m]of[[22,2.65,23.97,Math.PI],[6.03,2.65,14,Math.PI/2],[37.97,2.65,19.5,-Math.PI/2]])i(.42,.16,a,u,d,f,m);let o=(u,d,f,m)=>{let x=this.box(d-u,.32,.5,e.metal);x.position.set((u+d)/2,m,f),x.castShadow=!1,t.add(x);for(let g=u+1;g<d;g+=2.5){let p=this.box(.04,.36,.54,e.metalDark);p.position.set(g,m,f),t.add(p)}};o(6,37.9,13.35,2.92),o(6,14.9,4.5,2.9);for(let[u,d,f]of[[14.75,2.98,9185823],[14.6,2.75,3100522]]){let m=new me(new bt(.05,.05,31.8,8),new Xe({color:f,roughness:.5,metalness:.4}));m.rotation.z=Math.PI/2,m.position.set(22,d,u),t.add(m)}for(let[u,d]of[[6.2,13.2],[37.8,14.8],[27.8,22.8],[14.8,4.2]]){let f=new me(new bt(.08,.08,.5,12),new Xe({color:11538448,roughness:.35,metalness:.3}));f.position.set(u,.55,d),f.castShadow=!0,t.add(f)}let l=n(512,320,(u,d,f)=>{u.fillStyle="#8a6a44",u.fillRect(0,0,d,f);for(let x=0;x<400;x++)u.fillStyle=`rgba(60,40,20,${Math.random()*.3})`,u.fillRect(Math.random()*d,Math.random()*f,2,2);let m=[];for(let x=0;x<9;x++){let g=30+x%3*160+Math.random()*30,p=30+Math.floor(x/3)*95+Math.random()*15;u.save(),u.translate(g,p),u.rotate((Math.random()-.5)*.2),u.fillStyle=x%4?"#e9e4d6":"#d8d2bf",u.fillRect(0,0,110,70),u.fillStyle="#333";for(let v=0;v<4;v++)u.fillRect(8,10+v*13,40+Math.random()*50,4);u.restore(),m.push([g+55,p+6])}u.strokeStyle="#c0151b",u.lineWidth=2,u.beginPath(),m.forEach(([x,g],p)=>p?u.lineTo(x,g):u.moveTo(x,g)),u.stroke(),u.fillStyle="#c0151b";for(let[x,g]of m)u.beginPath(),u.arc(x,g,5,0,7),u.fill()});i(1.6,1,new Xe({map:l,roughness:.9}),21.5,1.7,4.03,0);let c=n(512,256,(u,d,f)=>{u.fillStyle="#eef0f0",u.fillRect(0,0,d,f),u.strokeStyle="#1a3fa0",u.lineWidth=3,u.font="28px sans-serif",u.fillStyle="#1a3fa0",u.fillText("TURNO 02h-06h",24,44),u.strokeRect(30,70,180,120),u.beginPath(),u.moveTo(210,130),u.lineTo(330,130),u.lineTo(330,200),u.stroke(),u.fillStyle="#b01818",u.fillText("N\xC3O ABRIR",300,90)});i(1.8,.9,new Xe({map:c,roughness:.2}),32.5,1.6,4.03,0);let h=n(512,256,(u,d,f)=>{u.clearRect(0,0,d,f),u.font="italic 900 120px sans-serif",u.fillStyle="rgba(230,40,60,0.85)",u.shadowColor="rgba(230,40,60,0.6)",u.shadowBlur=10,u.fillText("CORVO",30,160),u.font="700 40px sans-serif",u.fillStyle="rgba(240,240,240,0.7)",u.fillText("zona 7",330,220)});i(3,1.5,new Xe({map:h,transparent:!0,depthWrite:!1,roughness:.8}),30,1.5,24.02,0);for(let[u,d,f]of[[14.97,9.5,-Math.PI/2],[37.97,11,-Math.PI/2]]){let m=this.box(.6,.8,.12,e.metalDark);m.position.set(u-Math.sin(f)*.06*-1,1.6,d),m.rotation.y=f,t.add(m)}}buildLights(){let e=this.scene,t=this.M;this.hemi=new bs(7308976,1446414,.35),e.add(this.hemi);let n=new ji(10335999,.55);n.position.set(-30,45,-20),n.target.position.set(22,0,17),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-32,right:32,top:32,bottom:-32,near:10,far:120}),n.shadow.bias=-6e-4,n.shadow.normalBias=.03,e.add(n,n.target),this.moon=n;for(let a of Na){let o=(a.x0+a.x1+1)/2,l=(a.z0+a.z1+1)/2,c=a.x1-a.x0+1,h=a.z1-a.z0+1;if(a.name==="Cativeiro"){let m=new Fe;m.position.set(Ut.hostage.x,$e,Ut.hostage.z);let x=new me(new bt(.006,.006,1.1),t.blackPlastic);x.position.y=-.55,m.add(x);let g=new me(new Ft(.06,12,8),t.bulb);g.position.y=-1.12,m.add(g);let p=new me(new Wn(.22,.16,16,1,!0),t.metalDark);p.position.y=-1.06,p.material=t.metalDark.clone(),p.material.side=Nt,m.add(p);let v=new si(16754784,60,14,Math.PI/2.6,.6,1.6);v.position.y=-1.1,v.castShadow=!0,v.shadow.mapSize.set(1024,1024),v.shadow.bias=-.001,v.shadow.camera.near=.2;let _=new Lt;_.position.y=-5,m.add(_),v.target=_,m.add(v);let M=new Sn(16744512,4,9,1.8);M.position.y=-1.3,m.add(M);let w=au(16754784,2.4,2.2,.08);w.position.y=-2.2,m.add(w),this.map.ceilingGroup.add(m),this.swingLamp=m,this.flicker.push({light:v,base:60,mat:t.bulb,rate:.03,fill:M,fillBase:4});continue}let u=a.name==="Corredor"?4:2;for(let m=0;m<u;m++){let x=c>h,g=x?a.x0+c/u*(m+.5):o,p=x?l:a.z0+h/u*(m+.5),v=this.box(x?1.2:.18,.05,x?.18:1.2,a.name==="Garagem"||a.name==="Dep\xF3sito"?t.tubeWarm:t.tubeOn);v.position.set(g,$e-.04,p),v.castShadow=!1,this.map.ceilingGroup.add(v);let _=this.box(x?1.3:.26,.04,x?.26:1.3,t.metalDark);_.position.set(g,$e-.01,p),this.map.ceilingGroup.add(_)}let d=a.name==="Corredor"?14:a.li,f=new Sn(a.light,d,Math.max(c,h)*.95,1.7);if(f.position.set(o,$e-.35,l),e.add(f),a.name==="Corredor"){let m=new Sn(a.light,10,12,1.7);m.position.set(12,$e-.35,14),e.add(m);let x=new Sn(a.light,10,12,1.7);x.position.set(32,$e-.35,14),e.add(x),this.flicker.push({light:x,base:10,rate:.12,mat:null})}if(a.name==="Escrit\xF3rio"){let m=new Sn(3211152,3,5,2);m.position.set(32.5,1.4,7.4),e.add(m)}}for(let[a,o,l]of[[9,27,0],[21.5,33.3,Math.PI],[35,27,0],[2.5,18,Math.PI/2],[42.5,9,-Math.PI/2]]){let c=new Fe,h=new me(new bt(.07,.1,6.5,10),t.metalDark);h.position.y=3.25,h.castShadow=!0,c.add(h);let u=this.box(.08,.08,1.6,t.metalDark);u.position.set(0,6.4,-.75),c.add(u);let d=this.box(.35,.12,.6,t.metalDark);d.position.set(0,6.35,-1.45),c.add(d);let f=new me(new vt(.3,.5),t.sodium);f.rotation.x=Math.PI/2,f.position.set(0,6.28,-1.45),c.add(f);let m=new si(16751164,140,22,Math.PI/3.2,.55,1.5);m.position.set(0,6.2,-1.45);let x=new Lt;x.position.set(0,0,-2.4),c.add(x),m.target=x,c.add(m);let g=au(16751164,3.6,6.2,.09);g.position.set(0,3.1,-1.7),c.add(g),this.add(c,a,0,o,l,this.scene)}for(let a of this.policeLights){let o=new L;a.r.getWorldPosition(o);let l=new Sn(16715808,0,16,1.6);l.position.copy(o).add(new L(0,.3,0));let c=new Sn(2117887,0,16,1.6);c.position.copy(l.position),this.scene.add(l,c),a.red=l,a.blue=c,a.phase=Math.random()*10}let i=new si(14674175,260,40,Math.PI/9,.45,1.3);i.position.set(13,2.6,27.3),i.target.position.set(21.5,1.2,24),i.castShadow=!0,i.shadow.mapSize.set(1024,1024),i.shadow.bias=-8e-4,this.scene.add(i,i.target);let s=au(14674175,2.8,10,.07);s.position.copy(i.position).lerp(i.target.position,.5),s.lookAt(i.target.position),s.rotateX(-Math.PI/2),this.scene.add(s),this.dyn=[];for(let a=0;a<4;a++){let o=new Sn(16756832,0,9,2);this.scene.add(o),this.dyn.push({l:o,t:0,dur:0,peak:0})}this.fireLight=new Sn(16738848,0,10,1.8),this.scene.add(this.fireLight)}flash(e,t,n,i,s=9){let a=this.dyn[0];for(let o of this.dyn)if(o.t<=0){a=o;break}else o.t<a.t&&(a=o);a.l.position.copy(e),a.l.color.setHex(t),a.l.distance=s,a.t=i,a.dur=i,a.peak=n}buildSky(){let e=new me(new Ft(180,32,16),new wt({side:Zt,depthWrite:!1,uniforms:{time:{value:0},flash:{value:0}},vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float time; uniform float flash; varying vec3 vP;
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
        }`}));e.position.set(22,0,17),this.scene.add(e),this.sky=e;let t=new Fe,n=new pt({color:16760944}),i=new Xe({color:658190,roughness:1});for(let s=0;s<70;s++){let a=s/70*Math.PI*2,o=70+Math.random()*40,l=8+Math.random()*40,c=6+Math.random()*10,h=new me(new Je(c,l,c),i);h.position.set(22+Math.cos(a)*o,l/2,17+Math.sin(a)*o),t.add(h);for(let u=0;u<6;u++)if(Math.random()>.4){let d=new me(new vt(.8,1.1),n),m=Math.floor(Math.random()*4)*Math.PI/2;d.position.set(h.position.x+Math.sin(m)*(c/2+.02)+Math.cos(m)*(Math.random()-.5)*c*.8,2+Math.random()*(l-4),h.position.z+Math.cos(m)*(c/2+.02)-Math.sin(m)*(Math.random()-.5)*c*.8),d.rotation.y=m,t.add(d)}if(l>35){let u=new me(new Ft(.4,6,4),new pt({color:16719904}));u.position.set(h.position.x,l+.5,h.position.z),t.add(u)}}this.scene.add(t)}buildRain(){let e=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches?3500:9e3,t=new Float32Array(e*6);this.rainData=new Float32Array(e*3);for(let a=0;a<e;a++)this.rainData[a*3]=Math.random()*60-30,this.rainData[a*3+1]=Math.random()*20,this.rainData[a*3+2]=Math.random()*60-30;let n=new Ct;n.setAttribute("position",new Bt(t,3)),this.rain=new qr(n,new nr({color:10465480,transparent:!0,opacity:.32,depthWrite:!1})),this.rain.frustumCulled=!1,this.scene.add(this.rain);let i=new Float32Array(600*3),s=new Ct;s.setAttribute("position",new Bt(i,3)),this.splash=new vs(s,new ir({color:12570856,size:.05,transparent:!0,opacity:.6,depthWrite:!1})),this.splash.frustumCulled=!1,this.scene.add(this.splash)}update(e,t,n){let i=this.rain.geometry.attributes.position.array,s=this.rainData,a=s.length/3;for(let c=0;c<a;c++){s[c*3+1]-=e*16,s[c*3]-=e*1.5,s[c*3+1]<0&&(s[c*3+1]+=20,s[c*3]=Math.random()*60-30,s[c*3+2]=Math.random()*60-30);let h=n.x+s[c*3],u=n.z+s[c*3+2],d=s[c*3+1],f=Math.floor(h),m=Math.floor(u);f>=0&&m>=0&&f<46&&m<35&&this.map.roof[m*46+f]&&d<$e+.3&&(d=-50),i[c*6]=h,i[c*6+1]=d,i[c*6+2]=u,i[c*6+3]=h+.03,i[c*6+4]=d+.42,i[c*6+5]=u}this.rain.geometry.attributes.position.needsUpdate=!0;let o=this.splash.geometry.attributes.position.array;for(let c=0;c<o.length;c+=3){let h=n.x+Math.random()*30-15,u=n.z+Math.random()*30-15,d=Math.floor(h),f=Math.floor(u),m=d>=0&&f>=0&&d<46&&f<35&&this.map.roof[f*46+d];o[c]=h,o[c+1]=m?-50:Math.random()*.06,o[c+2]=u}this.splash.geometry.attributes.position.needsUpdate=!0,this.nextLightning-=e,this.nextLightning<0&&(this.lightning=1,this.nextLightning=12+Math.random()*20,this.thunderIn=.6+Math.random()*1.5),this.thunderIn!==void 0&&(this.thunderIn-=e,this.thunderIn<0&&(this.thunderIn=void 0,this.onThunder&&this.onThunder()));let l=this.lightning>0?Math.random()>.3?this.lightning:.1:0;this.lightning=Math.max(0,this.lightning-e*1.8),this.moon.intensity=.55+l*6,this.hemi.intensity=.35+l*1.2,this.sky.material.uniforms.flash.value=l,this.sky.material.uniforms.time.value=t;for(let c of this.policeLights){let h=(t*2.2+c.phase)%2,u=Math.sin(t*30)>0;c.red.intensity=h<1&&u?40:0,c.blue.intensity=h>=1&&u?55:0,c.r.material.color.setHex(h<1&&u?16715808:3145732),c.b.material.color.setHex(h>=1&&u?1065215:133168)}for(let c of this.flicker){let h=Math.random()<c.rate;c.light.intensity=h?c.base*.1:c.base*(.9+Math.random()*.1),c.fill&&(c.fill.intensity=h?.3:c.fillBase),c.mat&&c.mat.color.setHex(h?4202512:16756848)}this.swingLamp&&(this.swingLamp.rotation.z=Math.sin(t*1.3)*.18,this.swingLamp.rotation.x=Math.sin(t*.9)*.1);for(let c of this.dyn)c.t>0?(c.t-=e,c.l.intensity=Math.max(0,c.t/c.dur)**2*c.peak):c.l.intensity=0;if(Math.random()<.05)for(let c of this.leds)Math.random()<.2&&(c.visible=!c.visible);this.extraction&&(this.extraction.material.opacity=.12+Math.sin(t*3)*.05)}},Gy={uniforms:{tDiffuse:{value:null},time:{value:0},damage:{value:0},flash:{value:0},command:{value:0},vignette:{value:.9},grain:{value:.03},aberration:{value:.0015},suppress:{value:0},thermal:{value:0},stun:{value:0},resolution:{value:new fe(1,1)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`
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
    }`};function Kf(r,e,t,n,i,s){let a=r.getSize(new fe),o=new oc(r);o.addPass(new Fa(e,t));let l=null;s==="ultra"&&(l=new _r(e,t,a.x,a.y),l.output=_r.OUTPUT.Default,l.blendIntensity=.9,l.updateGtaoMaterial({radius:.6,distanceExponent:1,thickness:1,scale:1,samples:12}),o.addPass(l));let c=new Fa(n,i);c.clear=!1,c.clearDepth=!0,o.addPass(c);let h=new vr(new fe(a.x,a.y),s==="low"?.45:.62,.55,.72);o.addPass(h);let u=new yr(Gy);return o.addPass(u),o.addPass(new lc),{composer:o,fin:u,bloom:h,gtao:l}}var Va=class{constructor(e,t,n,i){this.N=n,this.pos=new Float32Array(n*3),this.vel=new Float32Array(n*3),this.col=new Float32Array(n*4),this.size=new Float32Array(n),this.life=new Float32Array(n),this.max=new Float32Array(n),this.grow=new Float32Array(n),this.grav=new Float32Array(n),this.drag=new Float32Array(n),this.a0=new Float32Array(n),this.rot=new Float32Array(n),this.next=0;let s=new Ct;s.setAttribute("position",new Bt(this.pos,3)),s.setAttribute("color",new Bt(this.col,4)),s.setAttribute("size",new Bt(this.size,1)),s.setAttribute("rot",new Bt(this.rot,1)),this.mat=new wt({transparent:!0,depthWrite:!1,blending:i?un:es,uniforms:{map:{value:t},scale:{value:600}},vertexShader:`attribute float size; attribute vec4 color; attribute float rot; varying vec4 vC; varying float vR; uniform float scale;
        void main(){ vC = color; vR = rot; vec4 mv = modelViewMatrix*vec4(position,1.); gl_PointSize = size*scale/max(0.1,-mv.z); gl_Position = projectionMatrix*mv; }`,fragmentShader:`uniform sampler2D map; varying vec4 vC; varying float vR;
        void main(){ vec2 p = gl_PointCoord - 0.5; float c = cos(vR), s = sin(vR); p = mat2(c,-s,s,c)*p + 0.5; vec4 t = texture2D(map, p); gl_FragColor = vec4(vC.rgb*t.rgb, vC.a*t.a); if (gl_FragColor.a < 0.003) discard; }`}),this.points=new vs(s,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=i?11:10,e.add(this.points);for(let a=0;a<n;a++)this.pos[a*3+1]=-100}spawn(e,t,n,i,s,a,o,l,c,h,u,d,f,m=0,x=0){let g=this.next;return this.next=(this.next+1)%this.N,this.pos.set([e,t,n],g*3),this.vel.set([i,s,a],g*3),this.col.set([h,u,d,f],g*4),this.life[g]=o,this.max[g]=o,this.size[g]=l,this.grow[g]=c,this.grav[g]=m,this.drag[g]=x,this.a0[g]=f,this.rot[g]=Math.random()*6.28,g}update(e){for(let n=0;n<this.N;n++){if(this.life[n]<=0)continue;if(this.life[n]-=e,this.life[n]<=0){this.pos[n*3+1]=-100,this.col[n*4+3]=0;continue}let i=n*3,s=Math.max(0,1-this.drag[n]*e);this.vel[i]*=s,this.vel[i+1]=this.vel[i+1]*s-this.grav[n]*e,this.vel[i+2]*=s,this.pos[i]+=this.vel[i]*e,this.pos[i+1]+=this.vel[i+1]*e,this.pos[i+2]+=this.vel[i+2]*e,this.pos[i+1]<.01&&this.grav[n]>0&&(this.pos[i+1]=.01,this.vel[i+1]*=-.3,this.vel[i]*=.6,this.vel[i+2]*=.6),this.size[n]+=this.grow[n]*e;let a=this.life[n]/this.max[n];this.col[n*4+3]=this.a0[n]*Math.min(1,a*3)*(a<1,1),this.rot[n]+=e*.3}let t=this.points.geometry;t.attributes.position.needsUpdate=t.attributes.color.needsUpdate=t.attributes.size.needsUpdate=t.attributes.rot.needsUpdate=!0}},dc=class{constructor(e,t,n,i){this.scene=e,this.T=t,this.world=i,this.add=new Va(e,t.glow,1500,!0),this.smoke=new Va(e,t.smoke,1800,!1),this.fire=new Va(e,t.flash,500,!0),this.decals=[];let s=new vt(1,1);this.holeMat=new Xe({map:t.bulletHole,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,roughness:1}),this.bloodMat=new Xe({map:t.blood,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,roughness:.3}),this.scorchMat=new pt({map:t.scorch,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4});for(let u=0;u<260;u++){let d=new me(s,this.holeMat);d.visible=!1,e.add(d),this.decals.push(d)}this.di=0,this.tracers=[];let a=new Je(.012,.012,1);a.translate(0,0,-.5);let o=new pt({color:16765066,transparent:!0,blending:un,depthWrite:!1});for(let u=0;u<40;u++){let d=new me(a,o.clone());d.visible=!1,e.add(d),this.tracers.push({m:d,t:0,from:new L,to:new L,len:0})}this.flashes=[];for(let u=0;u<12;u++){let d=new xs(new qi({map:t.flash,blending:un,depthWrite:!1,transparent:!0}));d.visible=!1,e.add(d),this.flashes.push({s:d,t:0})}this.shells=[];let l=new bt(.0045,.0045,.03,6);l.rotateZ(Math.PI/2);let c=new Xe({color:13148240,metalness:1,roughness:.25});for(let u=0;u<40;u++){let d=new me(l,c);d.visible=!1,e.add(d),this.shells.push({m:d,v:new L,t:0,w:new L})}this.chunks=[];let h=new Je(1,1,1);for(let u=0;u<90;u++){let d=new me(h,n.drywall);d.castShadow=!0,d.visible=!1,e.add(d),this.chunks.push({m:d,v:new L,w:new L,t:0})}this.ci=0,this.si=0,this.ti=0,this.fi=0}decal(e,t,n="hole",i=.09){let s=this.decals[this.di];this.di=(this.di+1)%this.decals.length,s.material=n==="blood"?this.bloodMat:n==="scorch"?this.scorchMat:this.holeMat,s.position.set(e.x+t.x*.006,e.y+t.y*.006,e.z+t.z*.006),s.lookAt(e.x+t.x,e.y+t.y,e.z+t.z),s.rotateZ(Math.random()*6.28),s.scale.setScalar(i*(.8+Math.random()*.4)),s.visible=!0}clearDecals(){for(let e of this.decals)e.visible=!1}impact(e,t,n){let i=n==="metal"?14:n==="wood"?4:8;for(let a=0;a<i;a++){let o=new L(t.x+(Math.random()-.5)*1.4,t.y+(Math.random()-.5)*1.4+.3,t.z+(Math.random()-.5)*1.4).multiplyScalar(2+Math.random()*4);this.add.spawn(e.x,e.y,e.z,o.x,o.y,o.z,.15+Math.random()*.25,.025,-.05,1,.75,.4,1,9.8,1)}let s=n==="wood"?[.45,.35,.25]:[.55,.53,.5];for(let a=0;a<5;a++)this.smoke.spawn(e.x+t.x*.05,e.y+t.y*.05,e.z+t.z*.05,t.x*(.5+Math.random())+(Math.random()-.5)*.5,t.y*.5+Math.random()*.4,t.z*(.5+Math.random())+(Math.random()-.5)*.5,.7+Math.random()*.6,.12,.6,s[0],s[1],s[2],.45,-.1,2);for(let a=0;a<3;a++)this.chunk(e,t,.015+Math.random()*.02,1.2)}blood(e,t){for(let n=0;n<14;n++)this.smoke.spawn(e.x,e.y,e.z,t.x*(1+Math.random()*2)+(Math.random()-.5),t.y+(Math.random()-.3),t.z*(1+Math.random()*2)+(Math.random()-.5),.35+Math.random()*.3,.08,.5,.45,.02,.02,.85,3,3)}muzzle(e,t,n=1){let i=this.flashes[this.fi];this.fi=(this.fi+1)%this.flashes.length,i.s.position.copy(e),i.s.scale.setScalar(.35*n*(.8+Math.random()*.4)),i.s.material.rotation=Math.random()*6.28,i.s.visible=!0,i.t=.045;for(let s=0;s<3;s++)this.smoke.spawn(e.x,e.y,e.z,t.x*1.5+(Math.random()-.5)*.3,t.y*1.5+.3,t.z*1.5+(Math.random()-.5)*.3,.6,.06,.5,.7,.7,.72,.18,-.2,2.5);this.world.flash(e,16756832,18*n,.06,8)}tracer(e,t){let n=this.tracers[this.ti];this.ti=(this.ti+1)%this.tracers.length,n.from.copy(e),n.to.copy(t),n.len=e.distanceTo(t),n.t=0,n.m.position.copy(e),n.m.lookAt(t),n.m.visible=!0,n.speed=320}shell(e,t){let n=this.shells[this.si];this.si=(this.si+1)%this.shells.length,n.m.position.copy(e),n.v.copy(t),n.w.set(Math.random()*20,Math.random()*20,Math.random()*20),n.t=2.5,n.m.visible=!0,n.bounced=!1}chunk(e,t,n,i,s){let a=this.chunks[this.ci];this.ci=(this.ci+1)%this.chunks.length,a.m.position.copy(e),a.m.scale.set(n*(.5+Math.random()),n*(.5+Math.random()),n*(.5+Math.random())),s&&(a.m.material=s),a.v.set(t.x*i+(Math.random()-.5)*i,t.y*i+Math.random()*i,t.z*i+(Math.random()-.5)*i),a.w.set(Math.random()*10,Math.random()*10,Math.random()*10),a.t=4,a.m.visible=!0}explosion(e,t=1){for(let n=0;n<40*t;n++){let i=Math.random()*6.28,s=Math.random()*3.14,a=4+Math.random()*8;this.fire.spawn(e.x,e.y+.2,e.z,Math.cos(i)*Math.sin(s)*a,Math.abs(Math.cos(s))*a*.7,Math.sin(i)*Math.sin(s)*a,.25+Math.random()*.3,.5,2.5,1,.7,.35,1,0,6)}for(let n=0;n<60*t;n++){let i=Math.random()*6.28,s=Math.random()*5;this.add.spawn(e.x,e.y+.2,e.z,Math.cos(i)*s*2,Math.random()*7,Math.sin(i)*s*2,.6+Math.random()*.8,.03,0,1,.7,.3,1,9.8,.5)}for(let n=0;n<30*t;n++){let i=Math.random()*6.28,s=.5+Math.random()*2.5;this.smoke.spawn(e.x,e.y+.4,e.z,Math.cos(i)*s,.4+Math.random()*1.2,Math.sin(i)*s,3+Math.random()*3,.8,1.2,.18,.17,.16,.8,-.05,.9)}this.world.flash(e.clone().setY(e.y+.6),16748608,400*t,.5,16)}smokeCloud(e){for(let t=0;t<6;t++){let n=Math.random()*6.28,i=.4+Math.random()*1.4;this.smoke.spawn(e.x+(Math.random()-.5)*.4,.3+Math.random()*.6,e.z+(Math.random()-.5)*.4,Math.cos(n)*i,.12+Math.random()*.4,Math.sin(n)*i,7+Math.random()*3,1.3,.55,.72,.73,.75,.75,-.02,.55)}}fireArea(e,t){for(let n=0;n<3;n++){let i=Math.random()*6.28,s=Math.sqrt(Math.random())*t;this.fire.spawn(e.x+Math.cos(i)*s,.05,e.z+Math.sin(i)*s,(Math.random()-.5)*.3,1.2+Math.random()*1.5,(Math.random()-.5)*.3,.4+Math.random()*.5,.35,.6,1,.55,.2,.9,-1,1)}Math.random()<.4&&this.smoke.spawn(e.x+(Math.random()-.5)*t,1.2,e.z+(Math.random()-.5)*t,0,1,0,2.5,.6,1,.08,.07,.07,.6,-.2,.5)}sparkle(e,t){for(let n=0;n<24;n++){let i=Math.random()*6.28;this.add.spawn(e.x,e.y,e.z,Math.cos(i)*3,Math.random()*3,Math.sin(i)*3,.5,.05,-.05,t[0],t[1],t[2],1,5,2)}}ring(e,t,n=15){this.rings=this.rings||[];let i=new me(new Di(.9,1,64),new pt({color:t,transparent:!0,opacity:.9,blending:un,depthWrite:!1,depthTest:!1,side:Nt}));i.rotation.x=-Math.PI/2,i.position.set(e.x,.1,e.z),i.renderOrder=998,this.scene.add(i),this.rings.push({m:i,t:0,maxR:n})}update(e,t){this.add.update(e),this.smoke.update(e),this.fire.update(e);let n=t?window.innerHeight*.5/Math.tan(li.degToRad(t.fov*.5)):600;this.add.mat.uniforms.scale.value=this.smoke.mat.uniforms.scale.value=this.fire.mat.uniforms.scale.value=n*.5;for(let i of this.flashes)i.t>0&&(i.t-=e,i.t<=0&&(i.s.visible=!1));for(let i of this.tracers){if(!i.m.visible)continue;i.t+=e*i.speed;let s=Math.min(3,i.len),a=Math.min(i.len,i.t),o=Math.max(0,a-s);i.m.position.copy(i.from).lerp(i.to,o/i.len),i.m.scale.set(1,1,Math.max(.01,a-o)),i.t>i.len+s&&(i.m.visible=!1)}for(let i of this.shells)i.t<=0||(i.t-=e,i.v.y-=9.8*e,i.m.position.addScaledVector(i.v,e),i.m.rotation.x+=i.w.x*e,i.m.rotation.y+=i.w.y*e,i.m.position.y<.01&&(i.m.position.y=.01,i.v.y*=-.35,i.v.x*=.5,i.v.z*=.5,i.w.multiplyScalar(.5),i.bounced||(i.bounced=!0,this.onShellBounce&&this.onShellBounce(i.m.position))),i.t<=0&&(i.m.visible=!1));for(let i of this.chunks){if(i.t<=0)continue;i.t-=e,i.v.y-=9.8*e,i.m.position.addScaledVector(i.v,e),i.m.rotation.x+=i.w.x*e,i.m.rotation.z+=i.w.z*e;let s=i.m.scale.y*.5;i.m.position.y<s&&(i.m.position.y=s,i.v.y*=-.25,i.v.x*=.6,i.v.z*=.6,i.w.multiplyScalar(.6)),i.t<=0&&(i.m.visible=!1)}if(this.rings)for(let i=this.rings.length-1;i>=0;i--){let s=this.rings[i];s.t+=e;let a=.5+s.t*s.maxR;s.m.scale.set(a,a,a),s.m.material.opacity=Math.max(0,1-s.t),s.t>1&&(this.scene.remove(s.m),s.m.geometry.dispose(),s.m.material.dispose(),this.rings.splice(i,1))}}};var fc=class{constructor(){this.ctx=null,this.enabled=!0}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e;this.master=t.createGain(),this.master.gain.value=.8;let n=t.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=6,n.attack.value=.002,n.release.value=.2,this.muffle=t.createBiquadFilter(),this.muffle.type="lowpass",this.muffle.frequency.value=2e4,this.master.connect(this.muffle),this.muffle.connect(n),n.connect(t.destination),this.reverb=t.createConvolver(),this.reverb.buffer=this.impulse(1.6,2.6),this.wet=t.createGain(),this.wet.gain.value=.35,this.reverb.connect(this.wet),this.wet.connect(this.master);let i=t.sampleRate*2;this.noise=t.createBuffer(1,i,t.sampleRate);let s=this.noise.getChannelData(0);for(let l=0;l<i;l++)s[l]=Math.random()*2-1;this.brown=t.createBuffer(1,i,t.sampleRate);let a=this.brown.getChannelData(0),o=0;for(let l=0;l<i;l++)o=(o+.02*(Math.random()*2-1))/1.02,a[l]=o*3.5;this.startAmbient()}impulse(e,t){let n=this.ctx,i=n.sampleRate*e,s=n.createBuffer(2,i,n.sampleRate);for(let a=0;a<2;a++){let o=s.getChannelData(a);for(let l=0;l<i;l++)o[l]=(Math.random()*2-1)*Math.pow(1-l/i,t)}return s}setListener(e,t,n){if(!this.ctx)return;let i=this.ctx.listener,s=this.ctx.currentTime;i.positionX?(i.positionX.setValueAtTime(e.x,s),i.positionY.setValueAtTime(e.y,s),i.positionZ.setValueAtTime(e.z,s),i.forwardX.setValueAtTime(t.x,s),i.forwardY.setValueAtTime(t.y,s),i.forwardZ.setValueAtTime(t.z,s),i.upX.setValueAtTime(n.x,s),i.upY.setValueAtTime(n.y,s),i.upZ.setValueAtTime(n.z,s)):(i.setPosition(e.x,e.y,e.z),i.setOrientation(t.x,t.y,t.z,n.x,n.y,n.z))}deafen(e,t){if(!this.ctx)return;let n=this.ctx.currentTime,i=this.muffle.frequency;i.cancelScheduledValues(n),i.setValueAtTime(300+(1-e)*3e3,n),i.exponentialRampToValueAtTime(2e4,n+t)}out(e,t,n,i=3,s=.3){let a=this.ctx,o=a.createGain();o.gain.value=n;let l=o;if(t){let c=a.createBiquadFilter();c.type="lowpass",c.frequency.value=650,o.connect(c),l=c,o.gain.value=n*.55}if(e){let c=a.createPanner();c.panningModel="HRTF",c.distanceModel="inverse",c.refDistance=i,c.maxDistance=200,c.rolloffFactor=1.1,c.positionX?(c.positionX.value=e.x,c.positionY.value=e.y,c.positionZ.value=e.z):c.setPosition(e.x,e.y,e.z),l.connect(c),l=c}if(l.connect(this.master),s){let c=a.createGain();c.gain.value=s,l.connect(c),c.connect(this.reverb)}return o}noiseSrc(e=1){let t=this.ctx.createBufferSource();return t.buffer=this.noise,t.playbackRate.value=e,t}env(e,t,n,i,s){e.gain.setValueAtTime(1e-4,t),e.gain.exponentialRampToValueAtTime(i,t+n),e.gain.exponentialRampToValueAtTime(1e-4,t+n+s)}shot(e,t,n,i){if(!this.ctx)return;let s=this.ctx,a=s.currentTime,o={rifle:{f:1400,q:.6,dec:.22,thump:70,vol:1,crack:3800},smg:{f:1800,q:.8,dec:.13,thump:95,vol:.75,crack:3e3},shotgun:{f:700,q:.5,dec:.38,thump:50,vol:1.2,crack:2200},dmr:{f:1e3,q:.5,dec:.35,thump:55,vol:1.3,crack:4200},pistol:{f:1600,q:.9,dec:.14,thump:110,vol:.7,crack:3200}}[e]||{},l=this.out(t,n,(i?.55:1)*o.vol,i?1:6,.45),c=this.noiseSrc(.9+Math.random()*.2),h=s.createBiquadFilter();h.type="bandpass",h.frequency.value=o.f*(.9+Math.random()*.2),h.Q.value=o.q;let u=s.createGain();this.env(u,a,.002,1.4,o.dec),c.connect(h),h.connect(u),u.connect(l),c.start(a,Math.random()),c.stop(a+o.dec+.1);let d=this.noiseSrc(1.5),f=s.createBiquadFilter();f.type="highpass",f.frequency.value=o.crack;let m=s.createGain();this.env(m,a,.001,.9,.05),d.connect(f),f.connect(m),m.connect(l),d.start(a,Math.random()),d.stop(a+.1);let x=s.createOscillator();x.type="sine",x.frequency.setValueAtTime(o.thump*2.2,a),x.frequency.exponentialRampToValueAtTime(o.thump*.5,a+.15);let g=s.createGain();if(this.env(g,a,.002,1.2,.18),x.connect(g),g.connect(l),x.start(a),x.stop(a+.25),!i){let p=this.noiseSrc(.5),v=s.createBiquadFilter();v.type="lowpass",v.frequency.value=500;let _=s.createGain();this.env(_,a+.02,.03,.5,.9),p.connect(v),v.connect(_),_.connect(l),p.start(a,Math.random()),p.stop(a+1.1)}}play(e,t,n=!1,i=1){if(!this.ctx)return;let s=this.ctx,a=s.currentTime,o=this.out(t,n,i,2,.25),l=(h,u,d,f,m,x,g=1,p=0)=>{let v=this.noiseSrc(g),_=s.createBiquadFilter();_.type=u,_.frequency.value=h,_.Q.value=d;let M=s.createGain();this.env(M,a+p,f,m,x),v.connect(_),_.connect(M),M.connect(o),v.start(a+p,Math.random()),v.stop(a+p+f+x+.05)},c=(h,u,d,f,m,x,g=0)=>{let p=s.createOscillator();p.type=d,p.frequency.setValueAtTime(h,a+g),p.frequency.exponentialRampToValueAtTime(Math.max(1,u),a+g+f+x);let v=s.createGain();this.env(v,a+g,f,m,x),p.connect(v),v.connect(o),p.start(a+g),p.stop(a+g+f+x+.05)};switch(e){case"step":l(500+Math.random()*300,"bandpass",1.2,.005,.5,.08,.8),l(2500,"highpass",1,.002,.12,.03,1,.02);break;case"stepWet":l(900,"bandpass",.8,.005,.5,.12,.7),l(4e3,"highpass",1,.01,.2,.1);break;case"reload":l(2400,"bandpass",3,.002,.6,.04),l(1600,"bandpass",4,.002,.8,.05,1,.35),c(900,600,"square",.002,.05,.03,.36);break;case"bolt":l(3e3,"bandpass",5,.002,.7,.04),l(2e3,"bandpass",5,.002,.7,.05,1,.12);break;case"shell":c(5200,4800,"triangle",.001,.08,.08),c(6100,5900,"triangle",.001,.05,.05,.09);break;case"empty":l(3500,"bandpass",6,.001,.5,.03);break;case"hit":l(300,"lowpass",1,.002,1.2,.12),c(160,60,"sine",.002,.8,.1);break;case"hitmarker":c(1800,1700,"square",.001,.08,.04);break;case"headshot":c(2600,2400,"square",.001,.1,.05),l(6e3,"highpass",1,.001,.4,.06);break;case"impactWall":l(1800+Math.random()*800,"bandpass",1.5,.001,.6,.06);break;case"impactWood":l(700,"bandpass",2,.001,.8,.08);break;case"ricochet":c(3e3+Math.random()*1500,900,"sine",.001,.12,.35);break;case"glass":for(let h=0;h<6;h++)c(3e3+Math.random()*4e3,2e3,"sine",.001,.15,.2+Math.random()*.3,h*.04);l(6e3,"highpass",1,.002,.7,.3);break;case"wood":l(400,"bandpass",1,.003,1.2,.25,.6),l(1200,"bandpass",2,.002,.6,.15,1,.05);break;case"explosion":{let h=s.createBufferSource();h.buffer=this.brown;let u=s.createGain();this.env(u,a,.005,3.5,1.8);let d=s.createBiquadFilter();d.type="lowpass",d.frequency.setValueAtTime(3e3,a),d.frequency.exponentialRampToValueAtTime(120,a+1.5),h.connect(d),d.connect(u),u.connect(o),h.start(a),h.stop(a+2),c(90,25,"sine",.005,2.5,1.2),l(2500,"bandpass",.5,.001,1.5,.2);break}case"flashbang":l(3e3,"highpass",.5,.001,3,.25),c(80,30,"sine",.002,2,.4);break;case"pin":l(5e3,"bandpass",6,.001,.4,.04),c(2800,2700,"triangle",.001,.08,.2,.05);break;case"bounce":l(1500,"bandpass",3,.001,.5,.05);break;case"smoke":{let h=this.noiseSrc(.6),u=s.createBiquadFilter();u.type="bandpass",u.frequency.value=1800;let d=s.createGain();d.gain.setValueAtTime(1e-4,a),d.gain.exponentialRampToValueAtTime(.5,a+.1),d.gain.exponentialRampToValueAtTime(1e-4,a+3),h.connect(u),u.connect(d),d.connect(o),h.start(a),h.stop(a+3);break}case"beep":c(1900,1900,"square",.002,.15,.08);break;case"beepFast":for(let h=0;h<4;h++)c(2200,2200,"square",.002,.12,.05,h*.12);break;case"pulse":c(70,40,"sine",.01,1.5,.8),c(400,120,"sine",.01,.3,.6);break;case"heartbeat":c(60,40,"sine",.01,1.2,.12),c(55,35,"sine",.01,.9,.12,.2);break;case"emp":c(120,2400,"sawtooth",.02,.4,.6),l(4e3,"bandpass",2,.01,.6,.5);break;case"zap":c(800,200,"sawtooth",.002,.5,.4),l(3e3,"bandpass",1,.002,.8,.4);break;case"fire":{let h=s.createBufferSource();h.buffer=this.brown;let u=s.createGain();this.env(u,a,.2,1.4,1.2),h.connect(u),u.connect(o),h.start(a),h.stop(a+1.6),l(2e3,"bandpass",.5,.1,.4,1);break}case"whiz":{let h=s.createOscillator();h.type="sine";let u=s.createGain();h.frequency.setValueAtTime(2400,a),h.frequency.exponentialRampToValueAtTime(700,a+.18),this.env(u,a,.01,.25,.16),h.connect(u),u.connect(o),h.start(a),h.stop(a+.25),l(5e3,"bandpass",2,.01,.4,.12);break}case"thunder":{let h=s.createBufferSource();h.buffer=this.brown;let u=s.createGain();u.gain.setValueAtTime(1e-4,a),u.gain.exponentialRampToValueAtTime(2.2,a+.15),u.gain.exponentialRampToValueAtTime(.6,a+1),u.gain.exponentialRampToValueAtTime(1e-4,a+4);let d=s.createBiquadFilter();d.type="lowpass",d.frequency.value=400,h.loop=!0,h.connect(d),d.connect(u),u.connect(o),h.start(a),h.stop(a+4.2);break}case"ui":c(1200,1500,"sine",.002,.12,.06);break;case"uiBig":c(300,600,"sawtooth",.005,.2,.25),c(600,1200,"sine",.005,.2,.3,.1);break;case"radio":l(2500,"bandpass",2,.002,.3,.12),c(1400,1400,"square",.001,.08,.05,.13);break;case"plant":for(let h=0;h<3;h++)c(1e3+h*300,1e3+h*300,"square",.002,.12,.05,h*.1);l(800,"bandpass",3,.002,.6,.08);break;case"reinforce":l(200,"lowpass",1,.01,1.2,.5),c(220,180,"square",.01,.15,.3),l(3e3,"bandpass",4,.01,.3,.3,1,.3);break;case"melee":l(500,"bandpass",1,.002,1.3,.15);break;case"grunt":c(180,120,"sawtooth",.01,.15,.15);break;case"bandage":l(3e3,"bandpass",1,.05,.3,.6);break;case"tinnitus":{let h=s.createOscillator();h.frequency.value=4100;let u=s.createGain();u.gain.setValueAtTime(1e-4,a),u.gain.exponentialRampToValueAtTime(.12*i,a+.05),u.gain.exponentialRampToValueAtTime(1e-4,a+4.5),h.connect(u),u.connect(this.ctx.destination),h.start(a),h.stop(a+4.6);break}}}startAmbient(){let e=this.ctx,t=e.createBufferSource();t.buffer=this.noise,t.loop=!0;let n=e.createBiquadFilter();n.type="bandpass",n.frequency.value=2800,n.Q.value=.4;let i=e.createGain();i.gain.value=.09,t.connect(n),n.connect(i),i.connect(this.master),t.start(),this.rainGain=i;let s=e.createBufferSource();s.buffer=this.brown,s.loop=!0;let a=e.createGain();a.gain.value=.12;let o=e.createBiquadFilter();o.type="lowpass",o.frequency.value=260,s.connect(o),o.connect(a),a.connect(this.master),s.start();let l=e.createOscillator();l.type="triangle";let c=e.createOscillator();c.frequency.value=.18;let h=e.createGain();h.gain.value=180,c.connect(h),h.connect(l.frequency),l.frequency.value=720;let u=e.createGain();u.gain.value=.006;let d=e.createBiquadFilter();d.type="lowpass",d.frequency.value=1200,l.connect(d),d.connect(u),u.connect(this.reverb),u.connect(this.master),l.start(),c.start()}setIndoor(e){this.rainGain&&this.rainGain.gain.setTargetAtTime(e?.035:.1,this.ctx.currentTime,.4)}};var Cn={HK416:{name:"HK416",cal:"5,56\xD745mm",type:"rifle",dmg:34,rpm:850,mag:30,mags:5,reload:2.4,spread:.028,ads:.0035,recoil:.016,hrecoil:.006,auto:!0,range:40,optic:"holo",len:.86,fov:48,pitch:1},M4_BENELLI:{name:"Benelli M4",cal:"12 gauge",type:"shotgun",dmg:17,pellets:9,rpm:240,mag:7,mags:4,reload:.55,perShell:!0,spread:.07,ads:.05,recoil:.05,hrecoil:.015,auto:!1,range:9,optic:"ghost",len:.96,fov:58,pitch:.55},MP5:{name:"MP5A3",cal:"9\xD719mm",type:"smg",dmg:26,rpm:800,mag:30,mags:5,reload:2.1,spread:.03,ads:.006,recoil:.009,hrecoil:.005,auto:!0,range:20,optic:"reddot",len:.68,fov:55,pitch:1.35},SCAR:{name:"FN SCAR-L",cal:"5,56\xD745mm",type:"rifle",dmg:37,rpm:625,mag:30,mags:5,reload:2.5,spread:.027,ads:.003,recoil:.018,hrecoil:.006,auto:!0,range:45,optic:"acog",len:.89,fov:38,pitch:.95},MK14:{name:"Mk 14 EBR",cal:"7,62\xD751mm",type:"dmr",dmg:64,rpm:380,mag:20,mags:4,reload:2.8,spread:.035,ads:.0012,recoil:.04,hrecoil:.008,auto:!1,range:70,optic:"acog",len:1.05,fov:30,pitch:.8},VECTOR:{name:"KRISS Vector",cal:".45 ACP",type:"smg",dmg:25,rpm:1100,mag:25,mags:5,reload:2.2,spread:.032,ads:.006,recoil:.008,hrecoil:.006,auto:!0,range:16,optic:"reddot",len:.62,fov:56,pitch:1.2},UMP45:{name:"HK UMP45",cal:".45 ACP",type:"smg",dmg:31,rpm:600,mag:25,mags:5,reload:2.3,spread:.03,ads:.0055,recoil:.012,hrecoil:.005,auto:!0,range:20,optic:"holo",len:.69,fov:55,pitch:1.1},AK12:{name:"AK-12",cal:"5,45\xD739mm",type:"rifle",dmg:36,rpm:700,mag:30,mags:5,reload:2.6,spread:.03,ads:.0035,recoil:.019,hrecoil:.008,auto:!0,range:40,optic:"reddot",len:.94,fov:50,pitch:.9,curved:!0},SAIGA:{name:"Saiga-12K",cal:"12 gauge",type:"shotgun",dmg:16,pellets:9,rpm:300,mag:10,mags:3,reload:2.9,spread:.075,ads:.055,recoil:.045,hrecoil:.016,auto:!1,range:9,optic:"reddot",len:.9,fov:58,pitch:.6,curved:!0},P90:{name:"FN P90",cal:"5,7\xD728mm",type:"smg",dmg:24,rpm:900,mag:50,mags:4,reload:2.7,spread:.03,ads:.006,recoil:.007,hrecoil:.004,auto:!0,range:22,optic:"reddot",len:.5,fov:56,pitch:1.4,bullpup:!0},GLOCK:{name:"Glock 17",cal:"9\xD719mm",type:"pistol",dmg:27,rpm:420,mag:17,mags:4,reload:1.7,spread:.035,ads:.008,recoil:.022,hrecoil:.006,auto:!1,range:18,optic:"iron",len:.2,fov:62,pitch:1.3},P226:{name:"SIG P226",cal:"9\xD719mm",type:"pistol",dmg:29,rpm:400,mag:15,mags:4,reload:1.8,spread:.034,ads:.0075,recoil:.024,hrecoil:.006,auto:!1,range:18,optic:"iron",len:.2,fov:62,pitch:1.25},USP45:{name:"HK USP .45",cal:".45 ACP",type:"pistol",dmg:35,rpm:360,mag:12,mags:4,reload:1.8,spread:.036,ads:.008,recoil:.03,hrecoil:.008,auto:!1,range:18,optic:"iron",len:.21,fov:62,pitch:1}},Pn=[{id:"vulto",name:"VULTO",real:"Sgt. Iara Monteiro",origin:"Brasil \xB7 BOPE",role:"Reconhecimento",look:{camo:"multicam",cols:[[96,104,70],[128,112,80],[70,74,50],[150,136,100]],pants:"same",vest:"plate",vestCol:6052414,head:"boonie",headCol:6974024,face:"paint",skin:7031350,gear:["sensors","pouchL"],build:.95},color:3134463,primary:"HK416",secondary:"GLOCK",speed:1.06,armor:1,ability:{key:"pulse",name:"Pulso S\xEDsmico",charges:3,desc:"Crava um sensor no ch\xE3o que l\xEA vibra\xE7\xF5es de passos: revela todos os defensores num raio de 15 m atrav\xE9s das paredes por 5 s para todo o time."},gadget:"flash",bio:"Rastreadora de selva. L\xEA o pr\xE9dio como l\xEA a mata."},{id:"trovao",name:"TROV\xC3O",real:"Cb. Diego Arantes",origin:"Brasil \xB7 COT/PF",role:"Brecha pesada",look:{camo:"woodland",cols:[[70,66,50],[44,46,36],[96,84,60],[30,28,24]],pants:"same",vest:"heavy",vestCol:4867638,head:"faceshield",headCol:3815984,face:"balaclava",skin:9068616,gear:["charges","toolbelt"],build:1.12},color:16753183,primary:"M4_BENELLI",secondary:"P226",speed:.94,armor:.85,ability:{key:"breach",name:"Carga Hidr\xE1ulica",charges:2,desc:"Fixa uma carga de corte hidr\xE1ulico em parede macia, refor\xE7ada ou barricada e abre um rombo de 3 m. \xDAnica forma de atravessar paredes refor\xE7adas. Pressione F de novo para detonar."},gadget:"flash",bio:"Ex-engenheiro de demoli\xE7\xE3o. Nenhuma parede \xE9 definitiva."},{id:"egide",name:"\xC9GIDE",real:"Ten. Hana Kobayashi",origin:"Jap\xE3o \xB7 SAT",role:"M\xE9dica de combate",look:{camo:"digital",cols:[[52,64,86],[36,44,62],[74,86,104],[26,30,42]],pants:"same",vest:"medic",vestCol:2896964,head:"cap",headCol:1975862,face:"bare",skin:12884602,gear:["medpack","pouchL"],build:.92},color:7208842,primary:"MP5",secondary:"GLOCK",speed:1,armor:1,ability:{key:"stim",name:"Estimulante de Campo",charges:4,desc:"Injeta em si ou no aliado \xE0 frente: +45 de vida, estanca sangramentos e recupera membros feridos. Ordene pelo Modo Comando para curar quem precisa."},gadget:"smoke",bio:"Cirurgi\xE3 de trauma que trocou o hospital pela linha de frente."},{id:"nevoa",name:"N\xC9VOA",real:"Sgt. Mila Novak",origin:"Pol\xF4nia \xB7 GROM",role:"Oculta\xE7\xE3o t\xE9rmica",look:{camo:"urban",cols:[[118,120,124],[84,86,90],[150,152,154],[56,58,62]],pants:"same",vest:"rig",vestCol:3948356,head:"hood",headCol:4869458,face:"thermal",skin:14202010,gear:["canisters","pouchL"],build:.94},color:13224447,primary:"SCAR",secondary:"USP45",speed:1,armor:1,ability:{key:"smoke",name:"Fuma\xE7a + Visor T\xE9rmico",charges:3,desc:"Lan\xE7a granadas de fuma\xE7a espessa. Seu visor t\xE9rmico enxerga corpos quentes atrav\xE9s da fuma\xE7a e no escuro (passivo, at\xE9 25 m)."},gadget:"flash",bio:"Some na fuma\xE7a e aparece do lado errado da sala."},{id:"falcao",name:"FALC\xC3O",real:"Sgt. Omar Haddad",origin:"Jord\xE2nia \xB7 SRR",role:"Atirador / anti-gadget",look:{camo:"tiger",cols:[[150,128,90],[96,78,52],[184,162,120],[62,50,34]],pants:"same",vest:"plate",vestCol:8021832,head:"shemagh",headCol:11837564,face:"goggles",skin:10120268,gear:["ghillie","antenna"],build:1},color:16735944,primary:"MK14",secondary:"USP45",speed:.98,armor:.95,ability:{key:"emp",name:"Granada EMP",charges:2,desc:"Pulso eletromagn\xE9tico de 8 m: destr\xF3i c\xE2meras, minas e cancela o sensor de batimentos inimigo. Prepara o caminho para a invas\xE3o."},gadget:"frag",bio:"Paci\xEAncia de atirador de elite, precis\xE3o cir\xFArgica."}],kn=[{id:"muralha",name:"MURALHA",real:"Sgt. Bruna Teixeira",origin:"Brasil \xB7 GATE",role:"Fortifica\xE7\xE3o",look:{camo:"solid",cols:[[38,40,44],[34,36,40],[44,46,50],[30,32,36]],pants:"same",vest:"heavy",vestCol:2763824,head:"faceshield",headCol:2500652,face:"balaclava",skin:8015928,gear:["plates","toolbelt"],build:1.1},color:16728128,primary:"VECTOR",secondary:"GLOCK",speed:.92,armor:.82,ability:{key:"reinforce",name:"Refor\xE7o Bal\xEDstico",charges:6,desc:"Refor\xE7a paredes macias com placas de a\xE7o: ficam imunes a tiros e explosivos comuns. S\xF3 a carga hidr\xE1ulica as atravessa."},gadget:"frag",bio:"Transforma qualquer c\xF4modo num cofre."},{id:"arapuca",name:"ARAPUCA",real:"Cb. Tom\xE1s Ferreira",origin:"Portugal \xB7 GOE",role:"Armadilhas",look:{camo:"flecktarn",cols:[[58,62,44],[34,38,28],[86,78,54],[22,22,18]],pants:"same",vest:"rig",vestCol:3817004,head:"beanie",headCol:2895398,face:"goggles",skin:12159594,gear:["mines","backpack"],build:1},color:16765503,primary:"UMP45",secondary:"P226",speed:1,armor:1,ability:{key:"trap",name:"Mina de Choque",charges:3,desc:"Mina de press\xE3o quase invis\xEDvel no ch\xE3o. Quem pisa toma 35 de dano, fica atordoado e \xE9 revelado para a equipe."},gadget:"frag",bio:"Pensa tr\xEAs passos \xE0 frente do invasor."},{id:"sentinela",name:"SENTINELA",real:"Sgt. Ana Kowalczyk",origin:"EUA \xB7 HRT",role:"Vigil\xE2ncia",look:{camo:"digital",cols:[[54,58,62],[34,36,40],[76,80,84],[22,24,26]],pants:"same",vest:"plate",vestCol:2303530,head:"nvg",headCol:1974308,face:"bare",skin:14728354,gear:["antenna","tablet"],build:.97},color:4587474,primary:"AK12",secondary:"USP45",speed:1,armor:.95,ability:{key:"camera",name:"C\xE2mera Blindada",charges:2,desc:"Fixa uma c\xE2mera de vis\xE3o noturna na parede. Atacantes no campo de vis\xE3o s\xE3o marcados para toda a equipe em tempo real."},gadget:"frag",bio:"V\xEA o pr\xE9dio inteiro sem sair do lugar."},{id:"brasa",name:"BRASA",real:"Sd. Rafael Quintero",origin:"M\xE9xico \xB7 FES",role:"Nega\xE7\xE3o de \xE1rea",look:{camo:"tiger",cols:[[46,42,36],[64,44,32],[28,26,22],[74,54,38]],pants:"solid",vest:"rig",vestCol:3812902,head:"gasmask",headCol:2762790,face:"gasmask",skin:9067070,gear:["fueltank"],build:1.05},color:16742938,primary:"SAIGA",secondary:"GLOCK",speed:.96,armor:.9,ability:{key:"fire",name:"Granada Incendi\xE1ria",charges:2,desc:"Termita que incendeia uma \xE1rea de 3 m por 10 s. Fecha corredores e expulsa invasores de cobertura."},gadget:"frag",bio:"Se n\xE3o d\xE1 pra segurar a porta, ele incendeia ela."},{id:"espectro",name:"ESPECTRO",real:"Ten. Lars Eriksen",origin:"Noruega \xB7 FSK",role:"Intelig\xEAncia",look:{camo:"arctic",cols:[[150,156,162],[110,116,124],[190,194,198],[70,76,84]],pants:"solid",vest:"plate",vestCol:3027512,head:"helmet",headCol:3817286,face:"skull",skin:15255728,gear:["dish","pouchL"],build:1.02},color:10710015,primary:"P90",secondary:"P226",speed:1.04,armor:1,ability:{key:"heartbeat",name:"Sensor de Batimentos",charges:4,desc:"Varredura card\xEDaca de 20 m: revela atacantes atrav\xE9s de paredes por 4 s para toda a equipe."},gadget:"frag",bio:"Ouve um cora\xE7\xE3o acelerado a vinte metros."}],Jf=[...Pn,...kn];var Wa=class{constructor(e,t,n,i){this.game=e,this.op=t,this.team=n,this.slot=i,this.id=t.id,this.isPlayer=!1,this.kills=0,this.deaths=0,this.shots=0,this.hits=0,this.parts=null}reset(e,t,n){let i=this.op;this.x=e,this.z=t,this.yaw=n,this.pitch=0,this.vx=0,this.vz=0,this.hp=100,this.alive=!0,this.crouch=!1,this.crouchT=0,this.lean=0,this.leanT=0,this.sprinting=!1,this.speedNow=0,this.walkPhase=Math.random()*3,this.lastStep=0,this.weapons=[i.primary,i.secondary].map(s=>({key:s,w:Cn[s],mag:Cn[s].mag,reserve:Cn[s].mag*(Cn[s].mags-1)})),this.wi=0,this.fireCD=0,this.reloadT=0,this.reloadTotal=0,this.switchT=0,this.charges=i.ability.charges,this.gadgets=i.gadget==="frag"?1:2,this.bandages=2,this.bandageT=0,this.injury={leg:0,arm:0},this.bleed=0,this.stun=0,this.blind=0,this.suppress=0,this.reveal={atk:0,def:0},this.carrying=null,this.deathT=0,this.recoil=0,this.spreadBloom=0,this.lastHitBy=null,this.abilityCD=0,this.melee=0,this.path=null,this.pi=0,this.repath=0,this.target=null,this.reactT=0,this.order=null,this.state="idle",this.stuckT=0,this.burst=0,this.burstPause=0,this.aimErr=.1,this.thinkT=Math.random()*.2,this.heard=null,this.tasks=[],this.taskT=0,this.flags={},this.parts&&(this.parts.root.visible=!this.isPlayer,this.parts.root.rotation.set(0,n,0),this.parts.root.position.set(e,0,t),this.parts.setWeapon(i.primary),this.parts.xray.visible=!1)}get weapon(){return this.weapons[this.wi]}get eyeY(){return 1.62-this.crouchT*.55}get speedMul(){let e=this.op.speed*(1-this.injury.leg*.35);return this.carrying&&(e*=.72),this.stun>0&&(e*=.45),e}dir(){let e=Math.cos(this.pitch);return{x:-Math.sin(this.yaw)*e,y:Math.sin(this.pitch),z:-Math.cos(this.yaw)*e}}hitSpheres(){let e=this.eyeY,t=this.x,n=this.z;if(!this.alive)return[];let i=-Math.sin(this.yaw)*.05,s=-Math.cos(this.yaw)*.05,a=this.leanT*.3,o=Math.cos(this.yaw)*a,l=-Math.sin(this.yaw)*a;return[[t+i+o,e+.02,n+s+l,.13,"head"],[t+o*.6,e-.33,n+l*.6,.24,"torso"],[t+o*.3,e-.66,n+l*.3,.21,"torso"],[t,(e-.8)*.62,n,.19,"leg"],[t,Math.max(.15,(e-.8)*.22),n,.16,"leg"]]}damage(e,t,n,i,s){if(!this.alive)return!1;let a=this.game,o=t==="head"?4:t==="leg"||t==="arm"?.75:1;t!=="head"&&(o*=this.op.armor);let l=e*o;return this.hp-=l,this.lastHitBy=n,t==="leg"&&(this.injury.leg=Math.min(1,this.injury.leg+.5)),t==="arm"&&(this.injury.arm=Math.min(1,this.injury.arm+.5)),l>=18&&t!=="head"&&(this.bleed=Math.min(2.5,this.bleed+.6)),this.isPlayer?a.onPlayerHit(l,i,s):this.remote&&a.net?a.net.ui(this.remote,"onPlayerHit",[l,i,s]):n&&n.team!==this.team&&(this.heard={x:n.x,z:n.z,t:a.time},this.reactT=Math.min(this.reactT,.15)),this.hp<=0?(this.hp=0,a.kill(this,n,t==="head"),!0):!1}heal(e){this.hp=Math.min(100,this.hp+e),this.bleed=0,this.injury.leg=0,this.injury.arm=0}};var Vy={recruta:{react:.6,err0:.13,errMin:.035,head:.08,turn:4},veterano:{react:.38,err0:.08,errMin:.02,head:.18,turn:6.5},elite:{react:.24,err0:.05,errMin:.011,head:.3,turn:9}},st=r=>document.getElementById(r),tn=(r,e,t)=>Math.max(e,Math.min(t,r)),ou=(r,e)=>{let t=(e-r)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t},Rn=(r,e)=>Math.atan2(-r,-e),lu={smoke:"smoke",emp:"emp",fire:"fire"},pc=class{constructor(e){Object.assign(this,e),this.keys={},this.mouse={left:!1,right:!1,pressed:!1,dx:0,dy:0},this.settings={sens:1,fov:78,difficulty:"veterano",volume:.8},this.time=0,this.running=!1,this.grenades=[],this.charges=[],this.traps=[],this.cameras=[],this.fires=[],this.smokes=[],this.dyn=new Fe,this.scene.add(this.dyn),this.killfeed=[],this.cmd={on:!1,t:0,energy:1,sel:new Set,mode:"move",pan:new L,zoom:26},this.intel={atk:new Map,def:new Map},this.soundRings=[],this.markers=[],this.gid=0,this.raycaster=new ua,this.tmpV=new L,this.setupView(),this.hostageModel=Hf(this.mats),this.scene.add(this.hostageModel.root),this.fx.onShellBounce=t=>this.sound.play("shell",t,!1,.5),this.world.onThunder=()=>this.sound.play("thunder",null,!1,.8)}setupView(){let e=this.viewScene;this.vmHemi=new bs(12571903,3156e3,1.1),this.vmKey=new ji(16773341,1.4),this.vmKey.position.set(.5,1,.3),this.vmFlash=new Sn(16756832,0,3,2),this.vmFlash.position.set(.1,0,-.6),this.vmRim=new ji(10335999,2),this.vmRim.position.set(-1,.4,-1),e.add(this.vmHemi,this.vmKey,this.vmFlash,this.vmRim),this.vm=new Fe,e.add(this.vm),this.vmFlashSprite=new xs(new qi({map:this.T.flash,blending:un,depthWrite:!1,transparent:!0})),this.vmFlashSprite.visible=!1,this.vmState={kick:0,swayX:0,swayY:0,ads:0,equip:0},this.flashlight=new si(16773853,0,26,Math.PI/7,.4,1.4),this.flashlight.position.set(0,0,0),this.camera.add(this.flashlight),this.flashlight.target.position.set(0,0,-1),this.camera.add(this.flashlight.target),this.scene.add(this.camera)}setViewWeapon(e){for(;this.vm.children.length;)this.vm.remove(this.vm.children[0]);let t=e.weapon.key,n=nu(t,Cn,this.mats,{view:!0}),i=iu(e.op,e.team,this.mats),s=Bf(this.mats,i.camo,i),a=new Fe;a.add(n.group),Cn[t].type==="pistol"&&(s.position.set(0,-.03,.06),s.scale.setScalar(.9)),a.add(s),n.group.add(this.vmFlashSprite),this.vmFlashSprite.position.copy(n.muzzle.position).add(new L(0,0,-.04)),this.vm.add(a),this.vmModel=n,this.vmHolder=a,this.vmState.equip=1}newMatch(e,t,n,i){if(this.side=e,this.settings.difficulty=n,this.score={atk:0,def:0},this.round=0,this.agents)for(let s of this.agents)this.scene.remove(s.parts.root);this.agents=[],Pn.forEach((s,a)=>this.agents.push(new Wa(this,s,"atk",a))),kn.forEach((s,a)=>this.agents.push(new Wa(this,s,"def",a)));for(let s of this.agents)s.parts=sc(s.op,s.team,this.mats,Cn),this.scene.add(s.parts.root);this.playerHome=this.agents.find(s=>s.op.id===t);for(let s of this.agents)s.homeRemote=null,s.homeHuman=!1,s.pname=null,s.hs=0;this.rescues=0,i&&i(this),this.startRound()}startRound(){this.round++,this.map.reset(),this.fx.clearDecals();for(let i of[this.grenades,this.charges,this.traps,this.cameras,this.fires,this.smokes]){for(let s of i)s.mesh&&this.dyn.remove(s.mesh);i.length=0}for(;this.dyn.children.length;)this.dyn.remove(this.dyn.children[0]);this.intel.atk.clear(),this.intel.def.clear(),this.killfeed=[],this.renderKillfeed();let e=kn.length,t=[2,3,4,7,8].sort(()=>Math.random()-.5),n=[Math.random()<.5?0:6,Math.random()<.5?1:5,t[0],t[1],t[2]];for(let i of this.agents){let s=i.team==="atk"?Ut.attackSpawn[i.slot]:Ut.defendSpawn[i.slot];i.isPlayer=i===this.playerHome,i.remote=i.homeRemote||null,i.human=i.isPlayer||!!i.homeHuman,i.reset(s[0],s[1],i.team==="atk"?0:Math.PI),i.anchor=Ut.anchors[n[i.slot]],i.stage=0,i.entry=Ut.entries[[0,1,0,2,4][i.slot]],i.team==="atk"&&Math.random()<.35&&(i.entry=Ut.entries[[3,5][Math.floor(Math.random()*2)]]),i.op.id==="trovao"&&(i.entry=Ut.entries[1]),i.roamer=i.team==="def"&&(i.slot===4||i.slot===2)}this.player=this.playerHome,this.player.parts.root.visible=!1,this.setDefenderTasks(),this.hostage={x:Ut.hostage.x,z:Ut.hostage.z,state:"kneel",follower:null,hp:100,yaw:0,walk:0},this.phase="prep",this.phaseT=25,this.timeScale=1,this.roundOver=!1,this.cmd.energy=1,this.cmd.on=!1,this.cmd.sel.clear(),this.cmd.pan.set(this.player.x,0,this.player.z),this.stamina=1,this.adsT=0,this.camShake=0,this.flashT=0,this.damageT=0,this.deadCam=null,this.interactT=0,this.progress=null,this.setViewWeapon(this.player),this.running=!0,this.lastRecoil=0,this.recoilAcc=0,this.stats=this.stats||{},this.banner(`RODADA ${this.round}`,this.player.team==="atk"?"Prepara\xE7\xE3o: planeje a invas\xE3o com [T] \u2014 Modo Comando":"Prepara\xE7\xE3o: fortifique o cativeiro. Os invasores chegam em 25 s",4),this.sound.play("radio"),this.updateTeamBar(),this.net&&this.net.role==="host"&&this.net.onRoundStart()}setDefenderTasks(){let e=s=>this.agents.find(a=>a.op.id===s),t=e("muralha"),n=e("arapuca"),i=e("sentinela");t&&!t.isPlayer&&(t.tasks=[[15,7,14.5+1.5,7.5],[15,6,16.5,6.5],[15,8,16.5,8.5],[21,3,21.5,4.5],[24,3,24.5,4.5],[18,3,18.5,4.5]].map(([s,a,o,l])=>({kind:"reinforce",cx:s,cz:a,x:o,z:l}))),n&&!n.isPlayer&&(n.tasks=[[21.5,13.8],[26.5,8.5],[10.5,14]].map(([s,a])=>({kind:"trap",x:s,z:a}))),i&&!i.isPlayer&&(i.tasks=[{kind:"camera",x:7,z:14,cam:[6.06,2.5,14,-Math.PI/2]},{kind:"camera",x:21.5,z:22.6,cam:[21.5,2.6,23.94,0]}])}update(e){if(!this.running)return;if(this.net&&this.net.role==="client"){this.net.clientUpdate(e);return}let t=this.cmd.on&&this.phase==="action"&&!this.net;this.timeScale+=((t?.12:1)-this.timeScale)*Math.min(1,e*8);let n=Math.min(.05,e)*this.timeScale;this.time+=n,this.dtReal=e,this.cmd.on&&this.phase==="action"?(this.cmd.energy-=e/9,this.cmd.energy<=0&&(this.cmd.energy=0,this.toggleCommand(!1))):this.cmd.on||(this.cmd.energy=Math.min(1,this.cmd.energy+e/25)),this.cmd.t+=((this.cmd.on?1:0)-this.cmd.t)*Math.min(1,e*6),this.roundOver?(this.endT-=e,this.endT<=0&&this.afterRound()):(this.phaseT-=n,this.phase==="prep"&&this.phaseT<=0?(this.phase="action",this.phaseT=180,this.tellEach(s=>["banner","A\xC7\xC3O",s.team==="atk"?"Resgate o ref\xE9m e leve-o at\xE9 a zona de extra\xE7\xE3o":"Defenda o ref\xE9m. N\xE3o deixe sair do pr\xE9dio",2.5]),this.tellEach(()=>["uiSound","uiBig"])):this.phase==="action"&&this.phaseT<=0&&this.endRound("def","Tempo esgotado"));let i=this.player;i.alive&&this.updatePlayer(i,n);for(let s of this.agents){if(!s.alive){this.updateCorpse(s,n);continue}this.updateStatus(s,n),s.remote?this.net.updateRemote(s,n):s.isPlayer||this.updateBot(s,n),this.updateModel(s,n)}this.updateHostage(n),this.updateGadgets(n),this.updateIntel(n),this.updateCamera(e,n),this.fx.update(n,this.camera),this.world.update(n,this.time,this.camera.position),this.updateHUD(e),this.net&&this.net.hostTick(e)}tell(e,t,...n){e&&(e.isPlayer?this[t](...n):e.remote&&this.net&&this.net.ui(e.remote,t,n))}tellEach(e){let t=e(this.player);if(t&&this[t[0]](...t.slice(1)),!!this.net){for(let n of this.agents)if(n.remote){let i=e(n);i&&this.net.ui(n.remote,i[0],i.slice(1))}}}tellTeam(e,t,...n){this.tellEach(i=>i.team===e?[t,...n]:null)}radioTeam(e,t,n){this.tellEach(i=>i.team===e&&i!==t?["radio",t,n]:null)}updateStatus(e,t){if(e.bleed>0&&(e.hp-=e.bleed*t,e.hp<=0)){e.hp=0,this.kill(e,e.lastHitBy,!1,!0);return}if(e.stun=Math.max(0,e.stun-t),e.blind=Math.max(0,e.blind-t),e.suppress=Math.max(0,e.suppress-t*.8),e.reveal.atk=Math.max(0,e.reveal.atk-t),e.reveal.def=Math.max(0,e.reveal.def-t),e.fireCD-=t,e.abilityCD-=t,e.melee-=t,e.crouchT+=((e.crouch?1:0)-e.crouchT)*Math.min(1,t*10),e.leanT+=(e.lean-e.leanT)*Math.min(1,t*10),e.switchT>0&&(e.switchT-=t),e.reloadT>0&&!e.remote){e.reloadT-=t;let n=e.weapon;if(n.w.perShell)e.reloadT<=0&&n.mag<n.w.mag&&n.reserve>0&&(n.mag++,n.reserve--,this.sound.play("reload",e.isPlayer?null:this.v3(e.x,1.2,e.z),!1,.35),n.mag<n.w.mag&&n.reserve>0&&!(e.isPlayer&&this.mouse.left)&&(e.reloadT=n.w.reload));else if(e.reloadT<=0){let i=n.w.mag-n.mag,s=Math.min(i,n.reserve);n.mag+=s,n.reserve-=s}}if(e.bandageT>0&&(e.bandageT-=t,e.bandageT<=0&&e.remote&&this.net.ui(e.remote,"toast",["Torniquete aplicado"]),e.bandageT<=0&&(e.bleed=0,e.hp=Math.min(100,e.hp+10),e.injury.leg*=.5,e.injury.arm*=.5)),e.speedNow>1.8&&!e.crouch){let n=Math.floor(e.walkPhase/Math.PI);if(n!==e.lastStep){e.lastStep=n,this.recSrc=e;let i=this.v3(e.x,.1,e.z),s=e.sprinting?1:.55;if(e.isPlayer)this.sound.play(this.map.roof[Math.floor(e.z)*_t+Math.floor(e.x)]?"step":"stepWet",null,!1,.18);else{let a=!this.map.los(this.camera.position.x,this.camera.position.y,this.camera.position.z,e.x,1,e.z),o=!this.map.roof[Math.floor(e.z)*_t+Math.floor(e.x)];this.sound.play(o?"stepWet":"step",i,a,s*.9),e.team!==this.player.team&&this.player.alive&&this.soundCue(e.x,e.z,"step",a)}this.noise(e.x,e.z,e.sprinting?10:5,e.team,"step"),this.recSrc=null}}}updatePlayer(e,t){let n=this.keys,i=this.cmd.on,s=this.phase==="prep"&&e.team==="atk";if(!i){let y=.0022*this.settings.sens*(1-this.adsT*.45),S=e.injury.arm*.6;e.yaw-=this.mouse.dx*y,e.pitch=tn(e.pitch-this.mouse.dy*y,-1.45,1.45),this.vmState.swayX+=this.mouse.dx*12e-5,this.vmState.swayY+=this.mouse.dy*12e-5;let P=(6e-4+S*.002+(1-this.stamina)*.0015)*(this.adsT>.5&&n.ShiftLeft?.15:1);e.yaw+=Math.sin(this.time*1.3)*P*t*4,e.pitch+=Math.cos(this.time*1.7)*P*t*3}this.mouse.dx=this.mouse.dy=0;let a=0,o=0;!i&&!s&&(a=(n.KeyD?1:0)-(n.KeyA?1:0),o=(n.KeyW?1:0)-(n.KeyS?1:0));let l=this.touchMove;!i&&!s&&l&&Math.hypot(l.x,l.y)>.12&&(a=l.x,o=-l.y);let c=this.mouse.right&&!i&&e.reloadT<=0&&!e.sprinting;this.adsT+=((c?1:0)-this.adsT)*Math.min(1,t*12),e.crouch=!!n.KeyC&&!i,e.sprinting=!!n.ShiftLeft&&o>0&&!e.crouch&&this.adsT<.3&&this.stamina>.05&&e.reloadT<=0&&e.injury.leg<1,this.stamina=tn(this.stamina+(e.sprinting?-.14:.18)*t,0,1);let h=e.sprinting?5.3:e.crouch?1.5:n.AltLeft?1.4:3;h*=e.speedMul*(1-this.adsT*.4);let u=Math.max(1,Math.hypot(a,o)),d=-Math.sin(e.yaw),f=-Math.cos(e.yaw),m=Math.cos(e.yaw),x=-Math.sin(e.yaw),g=(d*o+m*a)/u*h,p=(f*o+x*a)/u*h,v=Math.min(1,t*9);if(e.vx+=(g-e.vx)*v,e.vz+=(p-e.vz)*v,this.moveAgent(e,t),e.lean=i?0:(n.KeyE?1:0)-(n.KeyQ?1:0),e.lean){let y=e.x+m*e.lean*.45,S=e.z+x*e.lean*.45;this.map.isBlockingAt(y,S)&&(e.lean*=.3)}if(i)return;let _=e.weapon;this.mouse.left&&e.reloadT>0&&_.w.perShell&&_.mag>0&&(e.reloadT=0);let M=e.fireCD<=0&&e.reloadT<=0&&e.switchT<=0&&!e.sprinting&&e.bandageT<=0&&!s;if((this.mouse.left||this.mouse.pressed)&&M&&(_.w.auto||this.mouse.pressed)&&(_.mag>0?this.fire(e):this.mouse.pressed&&(this.sound.play("empty",null,!1,.6),this.reload(e))),this.mouse.pressed=!1,!this.mouse.left||e.fireCD<-.12){let y=this.recoilAcc*Math.min(1,t*5);e.pitch-=y*.55,this.recoilAcc-=y}e.spreadBloom=Math.max(0,e.spreadBloom-t*.12);let w=this.hostage,E=w.state==="kneel"&&e.team==="atk"&&Math.hypot(w.x-e.x,w.z-e.z)<1.7&&this.phase==="action";this.canInteract=E?"Segure [X] para soltar e escoltar o ref\xE9m":w.follower===e?"[X] liberar ref\xE9m aqui":null,n.KeyX&&E?(this.interactT+=t,this.progress={t:this.interactT/1.4,label:"Soltando o ref\xE9m\u2026"},this.interactT>=1.4&&(this.net&&this.net.role==="client"?this.net.act("pick"):this.pickHostage(e),this.interactT=0,this.progress=null,n.KeyX=!1)):n.KeyX&&w.follower===e&&!this.xLatch?(this.net&&this.net.role==="client"?this.net.act("drop"):this.dropHostage(),this.xLatch=!0):(n.KeyX||(this.xLatch=!1),this.interactT>0&&(this.interactT=0,this.progress=null)),e.bandageT>0?this.progress={t:1-e.bandageT/3,label:"Aplicando torniquete\u2026"}:this.progress&&this.progress.label.startsWith("Aplicando")&&(this.progress=null)}onKey(e){let t=this.player;if(!this.running)return;if(e==="KeyT"){this.toggleCommand(!this.cmd.on);return}if(this.cmd.on){this.commandKey(e);return}if(!t.alive){e==="Space"&&this.takeOver();return}let n=this.net&&this.net.role==="client";e==="KeyR"&&this.reload(t),e==="Digit1"&&this.switchWeapon(t,0),e==="Digit2"&&this.switchWeapon(t,1),e==="KeyF"&&(n?this.net.act("ability"):this.useAbility(t)),e==="KeyG"&&(n?this.net.act("gadget"):this.throwGadget(t)),e==="KeyV"&&this.meleeAttack(t),e==="KeyH"&&t.bandages>0&&t.bandageT<=0&&(t.bleed>0||t.hp<100)&&(t.bandages--,t.bandageT=3,this.sound.play("bandage"),n&&this.net.act("bandage")),e==="KeyL"&&(this.flashOn=!this.flashOn,this.sound.play("ui"))}onWheel(e){if(this.cmd.on){this.cmd.zoom=tn(this.cmd.zoom+e*.02,12,40);return}this.player.alive&&this.switchWeapon(this.player,this.player.wi?0:1)}switchWeapon(e,t){e.wi===t||e.switchT>0||e.carrying&&t===0||(e.wi=t,e.switchT=.55,e.reloadT=0,e.parts.setWeapon(e.weapon.key),e.isPlayer&&(this.setViewWeapon(e),this.sound.play("bolt",null,!1,.4)))}reload(e){let t=e.weapon;e.reloadT>0||t.mag>=t.w.mag||t.reserve<=0||(e.reloadT=t.w.reload*(t.mag===0&&!t.w.perShell?1.15:1)*(1+e.injury.arm*.3),e.reloadTotal=e.reloadT,this.recSrc=e,this.sound.play("reload",e.isPlayer?null:this.v3(e.x,1.2,e.z),!1,e.isPlayer?.6:.4),this.recSrc=null,!e.isPlayer&&!(this.net&&this.net.role==="client")&&this.noise(e.x,e.z,6,e.team,"reload"))}fire(e,t=0){let n=e.weapon,i=n.w;n.mag--,e.shots++,e.fireCD=60/i.rpm,!e.isPlayer&&!i.auto&&(e.fireCD=Math.max(e.fireCD,.22+Math.random()*.25));let s=e.isPlayer?this.adsT:.85,a=Math.min(1,Math.hypot(e.vx,e.vz)/3),o=li.lerp(i.spread,i.ads,s)+a*.02*(1-s*.6)+e.spreadBloom+e.injury.arm*.008+(e.crouch?-.002:0);o=Math.max(5e-4,o)+t,e.spreadBloom=Math.min(.03,e.spreadBloom+(i.auto?.0018:.004)*(1-s*.5));let l,c=e.dir();e.isPlayer?l=this.camera.position.clone():l=this.v3(e.x,e.eyeY-.05,e.z);let h=new L;if(e.isPlayer){let p=new L(Math.cos(e.yaw),0,-Math.sin(e.yaw));h.copy(l).addScaledVector(new L(c.x,c.y,c.z),.7).addScaledVector(p,.1*(1-this.adsT)).add(new L(0,-.1*(1-this.adsT)-.03,0))}else e.parts.muzzle&&e.parts.muzzle.getWorldPosition(h);let u=i.pellets||1,d=!1,f=!1,m=[];for(let p=0;p<u;p++){let v=Math.sqrt(Math.random())*o,_=Math.random()*Math.PI*2,M=e.yaw+Math.cos(_)*v,w=e.pitch+Math.sin(_)*v,E=Math.cos(w);m.push({x:-Math.sin(M)*E,y:Math.sin(w),z:-Math.cos(M)*E})}let x=this.net&&this.net.role==="client";x?this.net.act("fire",{o:[l.x,l.y,l.z],d:m.map(p=>[p.x,p.y,p.z])}):(this.recSrc=e,m.forEach((p,v)=>{let _=this.trace(e,l,p,i,v===0||Math.random()<.3,h);_.hit&&(d=!0,_.head&&(f=!0))}),d&&(this.tell(e,"hitMarker",f),e.hits++)),this.recSrc=e;let g=!e.isPlayer&&!this.map.los(this.camera.position.x,this.camera.position.y,this.camera.position.z,e.x,e.eyeY,e.z);if(this.sound.shot(i.type,e.isPlayer?null:this.v3(e.x,e.eyeY,e.z),g,e.isPlayer),x||this.noise(e.x,e.z,38,e.team,"shot"),!e.isPlayer&&e.team!==this.player.team&&this.soundCue(e.x,e.z,"shot",g),e.isPlayer){this.vmState.kick=1,this.vmFlashSprite.visible=!0,this.vmFlashSprite.material.rotation=Math.random()*6.28,this.vmFlashSprite.scale.setScalar(i.type==="shotgun"?.28:.18),this.vmFlashT=.04,this.vmFlash.intensity=8,this.world.flash(h,16756832,14,.06,7);let p=i.recoil*(1-this.adsT*.45)*(e.crouch?.8:1)*(1+e.injury.arm*.6);e.pitch+=p,this.recoilAcc+=p,e.yaw+=(Math.random()-.45)*i.hrecoil*2,this.camShake=Math.max(this.camShake,i.type==="shotgun"||i.type==="dmr"?.5:.18);let v=new L(Math.cos(e.yaw),0,-Math.sin(e.yaw));(i.type!=="shotgun"||i.curved)&&this.fx.shell(h.clone().addScaledVector(new L(c.x,c.y,c.z),-.4),v.multiplyScalar(2+Math.random()).add(new L(0,2,0)))}else this.fx.muzzle(h,new L(c.x,c.y,c.z),i.type==="shotgun"?1.5:1);i.type==="shotgun"&&!i.curved&&n.mag>0&&setTimeout(()=>this.sound.play("bolt",e.isPlayer?null:this.v3(e.x,1.2,e.z),!1,.4),260),this.recSrc=null,n.mag===0&&!e.isPlayer&&this.reload(e)}fireRemote(e,t,n){if(!e.alive||!Array.isArray(n))return;let i=e.weapon.w;e.shots++;let s=this.v3(+t[0]||0,+t[1]||0,+t[2]||0);(!(Math.hypot(s.x-e.x,s.z-e.z)<1.5)||!(s.y>0&&s.y<2.2))&&(s=this.v3(e.x,e.eyeY,e.z));let a=n.slice(0,i.pellets||1).map(u=>{let d=this.v3(+u[0]||0,+u[1]||0,+u[2]||0);return d.lengthSq()<1e-6&&d.set(0,0,-1),d.normalize()});if(!a.length)return;let o=s.clone().addScaledVector(a[0],.7),l=!1,c=!1;this.recSrc=e,a.forEach((u,d)=>{let f=this.trace(e,s,u,i,d===0||Math.random()<.3,o);f.hit&&(l=!0,f.head&&(c=!0))}),l&&(this.tell(e,"hitMarker",c),e.hits++);let h=!this.map.los(this.camera.position.x,this.camera.position.y,this.camera.position.z,e.x,e.eyeY,e.z);this.sound.shot(i.type,this.v3(e.x,e.eyeY,e.z),h,!1),this.noise(e.x,e.z,38,e.team,"shot"),e.team!==this.player.team&&this.soundCue(e.x,e.z,"shot",h),this.fx.muzzle(o,a[0],i.type==="shotgun"?1.5:1),this.recSrc=null}uiSound(e){this.sound.play(e)}countRescue(e,t){e==="atk"&&/extra/i.test(t)&&this.playerHome.team==="atk"&&(this.rescues=(this.rescues||0)+1)}flashed(e){this.flashT=Math.max(this.flashT,e),this.sound.play("tinnitus",null,!1,tn(e/3,.2,1)),this.sound.deafen(tn(e/4,.3,1),e)}trace(e,t,n,i,s,a){let o=t.x,l=t.y,c=t.z,h=1,u=0,d={hit:!1,head:!1},f=null;for(let m=0;m<3;m++){let x=140-u,g=this.map.ray(o,l,c,n.x,n.y,n.z,x),p=g?g.t:x,v=null;for(let z of this.agents)if(!(z===e||!z.alive))for(let I of z.hitSpheres()){let q=cu(o,l,c,n,I[0],I[1],I[2],I[3]);if(q!==null&&q<p&&(!v||q<v.t)){let Y=I[4];if(Y==="torso"){let B=o+n.x*q-z.x,ie=c+n.z*q-z.z;Math.hypot(B,ie)>.19&&Math.random()<.6&&(Y="arm")}v={t:q,b:z,zone:Y}}}let _=this.hostageSpheres();for(let z of _){let I=cu(o,l,c,n,z[0],z[1],z[2],z[3]);I!==null&&I<p&&(!v||I<v.t)&&(v={t:I,hostage:!0,zone:z[4]})}for(let z of this.cameras){let I=cu(o,l,c,n,z.x,z.y,z.z,.14);I!==null&&I<p&&(!v||I<v.t)&&(v={t:I,camera:z})}this.whizCheck(e,o,l,c,n,v?v.t:p);let M=u+(v?v.t:p)>i.range?i.type==="shotgun"?.45:.82:1;if(v){let z=this.v3(o+n.x*v.t,l+n.y*v.t,c+n.z*v.t);if(f=z,v.camera){this.destroyCamera(v.camera),d.hit=!0;break}if(v.hostage){this.fx.blood(z,n),this.hostage.hp-=i.dmg*h*(v.zone==="head"?4:1),this.hostage.hp<=0&&this.hostage.state!=="dead"&&this.killHostage(e);break}let I=v.b;I.hits=I.hits||0,this.fx.blood(z,n),v.zone==="head"?this.sound.play("headshot",z,!1,.4):this.sound.play("hit",z,!1,.6),I.damage(i.dmg*h*M,v.zone,e,-n.x,-n.z),I.suppress=Math.min(1,I.suppress+.4),d.hit=!0,d.head=v.zone==="head";let q=this.map.ray(z.x,z.y,z.z,n.x,n.y,n.z,2.5);q&&this.fx.decal(q,{x:q.nx,y:q.ny,z:q.nz},"blood",.5);break}if(!g){f=this.v3(o+n.x*x,l+n.y*x,c+n.z*x);break}let w=this.v3(g.x,g.y,g.z),E={x:g.nx,y:g.ny,z:g.nz};f=w;let y=g.type,S=y===ne.BARRICADE||y===ne.WINDOW?"wood":y===ne.REINF||y===ne.PROP?"metal":"wall";this.fx.decal(w,E,"hole",y===ne.REINF?.06:.09),this.fx.impact(w,E,S);let P=!this.map.los(this.camera.position.x,this.camera.position.y,this.camera.position.z,w.x+E.x*.1,w.y+E.y*.1,w.z+E.z*.1);if(this.sound.play(S==="wood"?"impactWood":"impactWall",w,P,.5),S==="metal"&&Math.random()<.3&&this.sound.play("ricochet",w,P,.4),(y===ne.BARRICADE||y===ne.WINDOW)&&this.damageCell(g.cx,g.cz,i.dmg*h,!1,n),!((y===ne.SOFT||y===ne.BARRICADE||y===ne.WINDOW)&&g.kind==="wall"&&m<2))break;h*=i.type==="dmr"?.7:i.type==="rifle"?.55:.35,u+=g.t;let N=.02;for(;N<1.6;){let z=g.x+n.x*N,I=g.z+n.z*N;if(Math.floor(z)!==g.cx||Math.floor(I)!==g.cz)break;N+=.02}o=g.x+n.x*(N+.01),l=g.y+n.y*(N+.01),c=g.z+n.z*(N+.01);let R={x:-n.x,y:0,z:-n.z};this.fx.decal(this.v3(o-n.x*.012,l,c-n.z*.012),{x:Math.abs(E.x)>0?-E.x:0,y:0,z:Math.abs(E.z)>0?-E.z:0},"hole",.12)}return s&&f&&a&&(!e.isPlayer||Math.random()<.35)&&this.fx.tracer(a,f),d}whizCheck(e,t,n,i,s,a){let o=this.player;if(!o.alive||e===o)return;let l=this.camera.position.x-t,c=this.camera.position.y-n,h=this.camera.position.z-i,u=l*s.x+c*s.y+h*s.z;if(u<0||u>a)return;let d=t+s.x*u-this.camera.position.x,f=n+s.y*u-this.camera.position.y,m=i+s.z*u-this.camera.position.z;Math.hypot(d,f,m)<1.6&&(this.sound.play("whiz",this.v3(t+s.x*u,n+s.y*u,i+s.z*u),!1,.8),o.suppress=Math.min(1,o.suppress+.25))}hostageSpheres(){let e=this.hostage;return e.state==="dead"||e.state==="extracted"?[]:e.state==="kneel"?[[e.x,1.05,e.z,.14,"head"],[e.x,.7,e.z,.25,"torso"]]:[[e.x,1.62,e.z,.14,"head"],[e.x,1.25,e.z,.25,"torso"],[e.x,.6,e.z,.2,"torso"]]}meleeAttack(e){if(e.melee>0)return;if(e.melee=.7,this.recSrc=e,this.sound.play("melee",e.isPlayer?null:this.v3(e.x,1.2,e.z),!1,.7),this.recSrc=null,e.isPlayer&&(this.vmState.kick=1.6),this.net&&this.net.role==="client"&&e.isPlayer){this.net.act("melee");return}let t=e.dir();for(let i of this.agents){if(i===e||!i.alive)continue;let s=i.x-e.x,a=i.z-e.z,o=Math.hypot(s,a);if(o<1.4&&(s*t.x+a*t.z)/o>.6){i.damage(55,"torso",e,-t.x,-t.z),this.tell(e,"hitMarker",!1);return}}let n=this.map.ray(e.x,e.eyeY-.4,e.z,t.x,0,t.z,1.5);n&&(n.type===ne.BARRICADE||n.type===ne.WINDOW)&&this.damageCell(n.cx,n.cz,95,!1,t)}damageCell(e,t,n,i,s){let a=this.map,o=a.idx(e,t),l=a.type[o];if(l===ne.BARRICADE||l===ne.WINDOW){a.hp[o]-=n;let c=a.meshes.get(o);c&&c.planks&&c.planks.children.forEach((h,u)=>{Math.random()<.3&&a.hp[o]<140-u*30&&(h.visible=!1)}),a.hp[o]<=0&&this.breakCell(e,t,s)}else(l===ne.SOFT&&i||l===ne.REINF&&i==="breach")&&this.destroyWall(e,t)}breakCell(e,t){let n=this.map,i=n.idx(e,t),s=n.type[i],a=n.meshes.get(i);a&&a.planks&&(a.planks.visible=!1);let o=this.v3(e+.5,1.2,t+.5);if(s===ne.WINDOW){n.set(e,t,ne.WINOPEN),this.sound.play("glass",o,!1,.9);for(let l=0;l<10;l++)this.fx.chunk(o,{x:0,y:.3,z:0},.05,2,this.wmats.glass)}else n.set(e,t,ne.FLOOR),this.sound.play("wood",o,!1,1);for(let l=0;l<8;l++)this.fx.chunk(o,{x:0,y:.5,z:0},.12,2.5,this.wmats.plank);this.noise(e,t,12,"none","break")}destroyWall(e,t){let n=this.map,i=n.idx(e,t),s=n.meshes.get(i);s&&s.isMesh&&(s.visible=!1),n.reinfMesh&&n.reinfMesh.get(i)&&(n.reinfMesh.get(i).visible=!1),n.set(e,t,ne.RUBBLE);let a=this.v3(e+.5,1.4,t+.5);for(let o=0;o<14;o++)this.fx.chunk(a.clone().add(this.v3((Math.random()-.5)*.8,(Math.random()-.5)*2,(Math.random()-.5)*.8)),{x:Math.random()-.5,y:.4,z:Math.random()-.5},.08+Math.random()*.15,4,this.wmats.drywall);for(let o=0;o<4;o++){let l=new me(new Je(.2+Math.random()*.3,.1+Math.random()*.15,.2+Math.random()*.3),this.wmats.concrete);l.position.set(e+.2+Math.random()*.6,.07,t+.2+Math.random()*.6),l.rotation.y=Math.random()*3,l.castShadow=!0,this.dyn.add(l)}for(let o=0;o<10;o++)this.fx.smoke.spawn(a.x,.5+Math.random()*2,a.z,(Math.random()-.5)*2,.3,(Math.random()-.5)*2,3+Math.random()*2,.9,.9,.6,.58,.55,.6,-.02,.8)}useAbility(e,t){let n=e.op.ability.key;if(e.abilityCD>0)return!1;if(n==="breach"&&e.pendingCharge)return this.detonateCharge(e.pendingCharge),e.pendingCharge=null,!0;if(e.charges<=0)return this.tell(e,"toast","Sem cargas de habilidade"),!1;if(this.phase==="prep"&&e.team==="atk")return this.tell(e,"toast","Aguarde a fase de a\xE7\xE3o"),!1;let i=e.dir(),s=this.v3(e.x,e.eyeY,e.z),a=(()=>{switch(n){case"pulse":{this.sound.play("pulse",e.isPlayer?null:s,!1,.9),this.fx.ring(s,3134463,15);let o=0;for(let l of this.agents)l.alive&&l.team==="def"&&Math.hypot(l.x-e.x,l.z-e.z)<15&&(l.reveal.atk=5,this.setIntel("atk",l),o++);return this.tellTeam(e.team,"toast",`Pulso s\xEDsmico: ${o} defensor(es) detectado(s)`),e.abilityCD=6,!0}case"heartbeat":{this.sound.play("heartbeat",e.isPlayer?null:s,!1,1),this.fx.ring(s,10710015,20);let o=0;for(let l of this.agents)l.alive&&l.team==="atk"&&Math.hypot(l.x-e.x,l.z-e.z)<20&&!(this.jammedUntil>this.time)&&(l.reveal.def=4,this.setIntel("def",l),o++);return this.tellTeam(e.team,"toast",this.jammedUntil>this.time?"Sensor bloqueado por EMP!":`Batimentos: ${o} invasor(es) a menos de 20 m`),e.abilityCD=12,!0}case"breach":case"reinforce":case"camera":{let o=this.map.ray(s.x,s.y,s.z,i.x,i.y,i.z,n==="camera"?3:2.3);return!o||o.kind!=="wall"?(this.tell(e,"toast","Mire numa parede pr\xF3xima"),!1):n==="reinforce"?o.type!==ne.SOFT?(this.tell(e,"toast","S\xF3 paredes macias podem ser refor\xE7adas"),!1):(this.reinforceCell(o.cx,o.cz),e.abilityCD=1.2,!0):n==="breach"?[ne.SOFT,ne.REINF,ne.BARRICADE,ne.WINDOW].includes(o.type)?(e.pendingCharge=this.placeCharge(e,o),this.tell(e,"toast","Carga fixada \u2014 afaste-se e pressione [F] para detonar"),e.abilityCD=.6,!0):(this.tell(e,"toast","A carga s\xF3 funciona em paredes macias, refor\xE7adas ou barricadas"),!1):n==="camera"?o.ny!==0?(this.tell(e,"toast","Fixe a c\xE2mera numa parede"),!1):(this.placeCamera(e,o.x+o.nx*.06,tn(o.y,1.8,2.7),o.z+o.nz*.06,Rn(o.nx,o.nz)+Math.PI),!0):!1}case"trap":{let o=e.x+i.x*.7,l=e.z+i.z*.7;return this.map.isWalk(Math.floor(o),Math.floor(l))?(this.placeTrap(e,o,l),!0):!1}case"stim":{let o=e;for(let l of this.agents){if(l===e||!l.alive||l.team!==e.team)continue;let c=l.x-e.x,h=l.z-e.z,u=Math.hypot(c,h);if(t?l===t&&u<3.5:u<3&&(c*i.x+h*i.z)/u>.7){o=l;break}}return o.hp>=100&&o.bleed<=0?(this.tell(e,"toast","Ningu\xE9m ferido \xE0 frente"),!1):(o.heal(45),this.sound.play("bandage",this.v3(o.x,1.2,o.z),!1,1),this.fx.sparkle(this.v3(o.x,1.3,o.z),[.4,1,.5]),this.tell(e,"toast",o===e?"Estimulante aplicado em si":`Estimulante aplicado em ${o.op.name}`),o!==e&&this.tell(o,"toast",`${e.op.name} aplicou um estimulante em voc\xEA`),e.abilityCD=1,!0)}default:if(lu[n])return this.throwGrenade(e,lu[n],t),e.abilityCD=1,!0}return!1})();return a&&(e.charges--,this.tell(e,"flashHud","ability")),a}throwGadget(e,t){if(e.gadgets<=0){this.tell(e,"toast","Sem granadas");return}this.phase==="prep"&&e.team==="atk"||(e.gadgets--,this.throwGrenade(e,e.op.gadget,t))}throwGrenade(e,t,n){let i=e.dir(),s=this.v3(e.x+i.x*.4,e.eyeY-.1,e.z+i.z*.4),a;if(n){let l=n.x-s.x,c=n.z-s.z,h=Math.hypot(l,c),u=tn(h/11,.35,1.2);a=this.v3(l/u,(.3-s.y+.5*9.8*u*u)/u,c/u)}else a=this.v3(i.x*13,i.y*13+2.5,i.z*13);let o=this.meshGrenade(t);this.dyn.add(o),this.grenades.push({id:++this.gid,type:t,p:s,v:a,fuse:{frag:2.6,flash:1.6,smoke:1.4,emp:1.5,fire:1.4}[t],owner:e,mesh:o}),this.sound.play("pin",e.isPlayer?null:s,!1,.6),this.radioTeam(e.team,e,{frag:"Granada!",flash:"Flash na sala!",smoke:"Lan\xE7ando fuma\xE7a!",emp:"EMP lan\xE7ado!",fire:"Incendi\xE1ria!"}[t])}meshGrenade(e){let t={frag:3820074,flash:3159098,smoke:9080208,emp:2117887,fire:11153424},n=new me(new bt(.035,.035,.11,10),new Xe({color:t[e]||3355443,metalness:.6,roughness:.4}));return n.castShadow=!0,n}meshCharge(){let e=new Fe,t=new me(new Je(.5,.7,.06),new Xe({color:3882794,roughness:.8})),n=new me(new Ft(.02,8,6),new pt({color:16719888}));n.position.set(.15,.25,.04);let i=new me(new Je(.46,.02,.07),new Xe({color:16765503}));return i.position.y=-.2,e.add(t,n,i),e.userData.led=n,e}meshTrap(){let e=new Fe,t=new me(new bt(.16,.18,.04,16),new Xe({color:1908506,roughness:.8}));t.position.y=.02;let n=new me(new Ft(.012,6,4),new pt({color:16719904}));return n.position.y=.05,e.add(t,n),e.userData.led=n,e}meshCamera(){let e=new Fe,t=new me(new Ft(.09,14,10),new Xe({color:2105892,metalness:.7,roughness:.3})),n=new me(new bt(.035,.035,.06,12),new Xe({color:328965,metalness:1,roughness:.05}));n.rotation.x=Math.PI/2,n.position.z=-.08;let i=new me(new Ft(.012,6,4),new pt({color:4587474}));return i.position.set(.05,.06,-.05),e.add(t,n,i),e.userData.led=i,e}placeCharge(e,t){let n=this.meshCharge(),i=n.userData.led;n.position.set(t.x+t.nx*.035,tn(t.y,.9,1.6),t.z+t.nz*.035),n.rotation.y=Math.atan2(t.nx,t.nz),this.dyn.add(n),this.sound.play("plant",e.isPlayer?null:n.position,!1,.8);let s={id:++this.gid,cx:t.cx,cz:t.cz,nx:t.nx,nz:t.nz,mesh:n,led:i,owner:e,t:0};return this.charges.push(s),s}detonateCharge(e){let t=this.charges.indexOf(e);if(t<0)return;this.charges.splice(t,1),this.dyn.remove(e.mesh);let n=e.mesh.position.clone();this.explode(n,"breach",e.owner,3.4,110);let i=e.nx!==0?[0,1]:[1,0];for(let s of[0,-1,1]){let a=e.cx+i[0]*s,o=e.cz+i[1]*s,l=this.map.get(a,o);l===ne.SOFT||l===ne.REINF?this.destroyWall(a,o):(l===ne.BARRICADE||l===ne.WINDOW)&&this.breakCell(a,o)}}reinforceCell(e,t){let n=this.map,i=n.idx(e,t);if(n.type[i]!==ne.SOFT)return;n.set(e,t,ne.REINF);let s=n.meshes.get(i);s&&s.isMesh&&(s.material=[this.wmats.reinforced,this.wmats.reinforced]);let a=this.v3(e+.5,1.5,t+.5);this.sound.play("reinforce",a,!1,.9),this.fx.sparkle(a,[1,.8,.4])}placeTrap(e,t,n){let i=this.meshTrap(),s=i.userData.led;i.position.set(t,0,n),this.dyn.add(i),this.traps.push({id:++this.gid,x:t,z:n,mesh:i,led:s,owner:e,armT:1}),this.sound.play("plant",e.isPlayer?null:this.v3(t,.2,n),!1,.6)}placeCamera(e,t,n,i,s){let a=this.meshCamera(),o=a.userData.led;a.position.set(t,n,i),a.rotation.y=s,this.dyn.add(a),this.cameras.push({id:++this.gid,x:t,y:n,z:i,yaw:s,mesh:a,led:o,owner:e,scanT:0}),this.sound.play("plant",e.isPlayer?null:a.position,!1,.6)}destroyCamera(e){let t=this.cameras.indexOf(e);t<0||(this.cameras.splice(t,1),this.dyn.remove(e.mesh),this.fx.impact(this.v3(e.x,e.y,e.z),{x:0,y:1,z:0},"metal"),this.sound.play("zap",this.v3(e.x,e.y,e.z),!1,.6),this.tellTeam("def","toast","Uma c\xE2mera foi destru\xEDda"))}explode(e,t,n,i,s){this.fx.explosion(e,t==="breach"?1.3:1);let a=!this.map.los(this.camera.position.x,this.camera.position.y,this.camera.position.z,e.x,e.y+.3,e.z);this.sound.play("explosion",e,a,1.2),this.noise(e.x,e.z,50,n?n.team:"none","explosion");let o=this.camera.position.distanceTo(e);this.camShake=Math.max(this.camShake,tn(1.6-o/12,0,1.4)),o<8&&this.sound.deafen(1-o/8,2.5),this.fx.decal(this.v3(e.x,.01,e.z),{x:0,y:1,z:0},"scorch",i*.7);for(let c of this.agents){if(!c.alive)continue;let h=Math.hypot(c.x-e.x,1-e.y,c.z-e.z);if(h>i||t!=="breach"&&!this.map.los(e.x,e.y+.3,e.z,c.x,c.eyeY-.4,c.z))continue;let d=s*Math.pow(1-h/i,1.1);c.damage(d,"torso",n,(c.x-e.x)/h,(c.z-e.z)/h),c.stun=Math.max(c.stun,1.5)}let l=this.hostage;if(l.state!=="dead"&&l.state!=="extracted"){let c=Math.hypot(l.x-e.x,l.z-e.z);c<i&&(t==="breach"||this.map.los(e.x,e.y+.3,e.z,l.x,.8,l.z))&&(l.hp-=s*Math.pow(1-c/i,1.1),l.hp<=0&&this.killHostage(n))}for(let c=Math.floor(e.z-2);c<=Math.floor(e.z+2);c++)for(let h=Math.floor(e.x-2);h<=Math.floor(e.x+2);h++)Math.hypot(h+.5-e.x,c+.5-e.z)<1.8&&this.damageCell(h,c,300,t==="breach"?"breach":!1)}updateGadgets(e){for(let n=this.grenades.length-1;n>=0;n--){let i=this.grenades[n];i.fuse-=e,i.v.y-=9.8*e;let s=i.p.x,a=i.p.z,o=i.p.x+i.v.x*e,l=i.p.y+i.v.y*e,c=i.p.z+i.v.z*e,h=(f,m,x)=>{let g=this.map.get(Math.floor(f),Math.floor(x)),p=this.map.h[this.map.idx(Math.floor(f),Math.floor(x))]||(g===ne.BOUND?5:0);return m<p},u=!1;h(o,l,a)?(i.v.x*=-.35,u=!0):i.p.x=o,h(i.p.x,l,c)?(i.v.z*=-.35,u=!0):i.p.z=c,i.p.y=l,i.p.y<.05&&(i.p.y=.05,i.v.y<-1&&(u=!0),i.v.y*=-.3,i.v.x*=.6,i.v.z*=.6),this.map.roof[Math.floor(i.p.z)*_t+Math.floor(i.p.x)]&&i.p.y>$e-.1&&(i.p.y=$e-.1,i.v.y=-Math.abs(i.v.y)*.3,u=!0),u&&Math.hypot(i.v.x,i.v.y,i.v.z)>1.5&&this.sound.play("bounce",i.p,!1,.5),i.mesh.position.copy(i.p),i.mesh.rotation.x+=e*8,i.mesh.rotation.z+=e*5,i.fuse<=0&&(this.grenades.splice(n,1),this.dyn.remove(i.mesh),this.detonateGrenade(i))}for(let n of this.charges)n.t+=e,n.led.visible=Math.sin(n.t*12)>0;for(let n=this.traps.length-1;n>=0;n--){let i=this.traps[n];if(i.armT-=e,i.led.visible=Math.sin(this.time*4+n)>.6,!(i.armT>0||this.phase!=="action")){for(let s of this.agents)if(!(!s.alive||s.team===i.owner.team)&&Math.hypot(s.x-i.x,s.z-i.z)<.85){this.traps.splice(n,1),this.dyn.remove(i.mesh),this.sound.play("zap",this.v3(i.x,.3,i.z),!1,1),this.fx.sparkle(this.v3(i.x,.3,i.z),[.5,.7,1]),s.damage(35,"leg",i.owner,0,0),s.stun=3.5,s.reveal.def=6,this.setIntel("def",s),this.tell(s,"toast","Voc\xEA pisou numa mina de choque!"),this.tellTeam(i.owner.team,"toast",`Mina acionada: ${s.op.name} atordoado`);break}}}for(let n of this.cameras){if(n.scanT-=e,n.scanT>0)continue;n.scanT=.3;let i=-Math.sin(n.yaw),s=-Math.cos(n.yaw);for(let a of this.agents){if(!a.alive||a.team!=="atk")continue;let o=a.x-n.x,l=a.z-n.z,c=Math.hypot(o,l);c>16||(o*i+l*s)/c<.5||this.map.los(n.x,n.y,n.z,a.x,a.eyeY-.2,a.z)&&!this.smokeBlocks(n.x,n.y,n.z,a.x,a.eyeY,a.z)&&(a.reveal.def=Math.max(a.reveal.def,1),this.setIntel("def",a))}}for(let n=this.smokes.length-1;n>=0;n--){let i=this.smokes[n];i.t-=e,i.age+=e,i.t>2&&Math.random()<e*30&&this.fx.smokeCloud(i),i.t<=0&&this.smokes.splice(n,1)}let t=0;for(let n=this.fires.length-1;n>=0;n--){let i=this.fires[n];i.t-=e,this.fx.fireArea(i,i.r),t=Math.max(t,i.t>0?1:0),this.world.fireLight.position.set(i.x,.8,i.z);for(let s of this.agents)s.alive&&Math.hypot(s.x-i.x,s.z-i.z)<i.r&&(s.hp-=14*e,s.lastHitBy=i.owner,s.hp<=0&&(s.hp=0,this.kill(s,i.owner,!1)),s.isPlayer&&(this.damageT=Math.min(1,this.damageT+e*2)));i.t<=0&&this.fires.splice(n,1)}this.world.fireLight.intensity=t?25+Math.random()*15:0}detonateGrenade(e){let t=e.p;switch(e.type){case"frag":this.explode(t,"frag",e.owner,6,150);break;case"flash":{this.sound.play("flashbang",t,!1,1.2),this.fx.explosion(t,.15),this.world.flash(t,16777215,600,.25,18);for(let n of this.agents){if(!n.alive)continue;let i=Math.hypot(n.x-t.x,n.z-t.z);if(i>14||!this.map.los(t.x,t.y+.2,t.z,n.x,n.eyeY,n.z))continue;let s=n.dir(),a=(t.x-n.x)/(i||1),o=(t.z-n.z)/(i||1),l=.35+.65*tn(a*s.x+o*s.z+.2,0,1),c=5.5*(1-i/14)*l;n.blind=Math.max(n.blind,c),this.tell(n,"flashed",c)}break}case"smoke":this.smokes.push({x:t.x,z:t.z,r:3.4,t:15,age:0}),this.sound.play("smoke",t,!1,.8);break;case"fire":this.fires.push({x:t.x,z:t.z,r:2.6,t:10,owner:e.owner}),this.sound.play("fire",t,!1,1);break;case"emp":{this.sound.play("emp",t,!1,1),this.fx.ring(t,4227327,8);let n=0;for(let i of[...this.cameras])Math.hypot(i.x-t.x,i.z-t.z)<8&&(this.destroyCamera(i),n++);for(let i=this.traps.length-1;i>=0;i--){let s=this.traps[i];Math.hypot(s.x-t.x,s.z-t.z)<8&&(this.dyn.remove(s.mesh),this.traps.splice(i,1),this.fx.sparkle(this.v3(s.x,.2,s.z),[.4,.6,1]),n++)}this.jammedUntil=this.time+12,this.tellTeam(e.owner.team,"toast",`EMP: ${n} dispositivo(s) inimigo(s) destru\xEDdo(s)`);break}}}smokeBlocks(e,t,n,i,s,a){for(let o of this.smokes){if(o.age<.8||o.t<1)continue;let l=o.r*Math.min(1,o.age/2.5),c=i-e,h=s-t,u=a-n,d=c*c+h*h+u*u,f=((o.x-e)*c+(1.2-t)*h+(o.z-n)*u)/d;f=tn(f,0,1);let m=e+c*f-o.x,x=t+h*f-1.2,g=n+u*f-o.z;if(m*m+x*x*.5+g*g<l*l*.7)return!0}return!1}moveAgent(e,t){let n=e.x+e.vx*t,i=e.z+e.vz*t;[n,i]=this.map.collide(n,i,.3);for(let s of this.agents){if(s===e||!s.alive)continue;let a=n-s.x,o=i-s.z,l=Math.hypot(a,o);l<.55&&l>.001&&(n=s.x+a/l*.55,i=s.z+o/l*.55)}[n,i]=this.map.collide(n,i,.3),e.speedNow=Math.hypot(n-e.x,i-e.z)/Math.max(t,1e-4),e.x=n,e.z=i}updateModel(e,t){let n=e.parts;n.root.position.set(e.x,0,e.z),n.root.rotation.y=e.yaw,rc(n,e,t);let i=e.team!==this.player.team?e.reveal[this.player.team]>0||this.player.op.id==="nevoa"&&this.thermalSees(e):this.cmd.t>.5||!this.player.alive;n.xray.visible=i&&!e.isPlayer,n.xray.visible&&(n.xmat.opacity=.35+Math.sin(this.time*8)*.15),n.cone.visible=!this.cmd.on}thermalSees(e){let t=this.player;return!t.alive||Math.hypot(e.x-t.x,e.z-t.z)>25?!1:this.smokeBlocks(this.camera.position.x,this.camera.position.y,this.camera.position.z,e.x,e.eyeY-.3,e.z)&&this.map.los(this.camera.position.x,this.camera.position.y,this.camera.position.z,e.x,e.eyeY-.3,e.z)}updateCorpse(e,t){if(e.deathT<1){e.deathT+=t*2.2;let n=Math.min(1,e.deathT),i=e.parts;i.root.rotation.set(-(n*n)*(Math.PI/2)*e.fallDir,e.yaw,0,"YXZ"),i.root.position.y=n*.15,i.xray.visible=!1,i.cone.visible=!1}}updateBot(e,t){let n=Vy[this.settings.difficulty];e.thinkT-=t,e.thinkT<=0&&(e.thinkT=.12+Math.random()*.05,this.perceive(e,n),this.think(e)),e.vx*=.8,e.vz*=.8;let i=e.target,s=0;if(e.blind>0||e.stun>.5){e.yaw+=Math.sin(this.time*3+e.slot)*t*1.5,e.blind>0&&i&&Math.random()<t*2&&e.weapon.mag>0&&e.fireCD<=0&&this.fire(e,.15),this.moveAgent(e,t);return}if(i&&i.b.alive&&i.visible){let a=i.b,o=i.head,l=a.x,c=o?a.eyeY+.02:a.eyeY-.4,h=a.z,u=l-e.x,d=h-e.z,f=Math.hypot(u,d),m=Rn(u,d),x=Math.atan2(c-e.eyeY+.05,f),g=n.turn*t,p=ou(e.yaw,m);e.yaw+=tn(p,-g,g),e.pitch+=tn(x-e.pitch,-g,g),e.reactT-=t,e.aimErr=Math.max(n.errMin*(1+e.injury.arm+e.suppress),e.aimErr-t*.05);let v=Math.abs(p)+Math.abs(x-e.pitch);if(e.reactT<=0&&v<.08&&e.fireCD<=0&&e.reloadT<=0&&e.switchT<=0&&(e.weapon.mag<=0?e.weapon.reserve>0?this.reload(e):this.switchWeapon(e,1):this.lineSafe(e,a)&&(e.burstPause>0?e.burstPause-=t:(this.fire(e,e.aimErr),e.weapon.w.auto&&(e.burst++,e.burst>3+Math.random()*5&&(e.burst=0,e.burstPause=.2+Math.random()*.35))))),e.team==="atk"&&f>4){let _=Math.sin(this.time*1.3+e.slot*2)>0?1:-1;e.vx=Math.cos(e.yaw)*_*1.2,e.vz=-Math.sin(e.yaw)*_*1.2}e.crouch=e.team==="def"?e.slot%2===0:f>10&&e.slot%2===1,e.hp<45&&e.op.ability.key==="stim"&&e.charges>0&&this.useAbility(e),this.moveAgent(e,t);return}if(e.burst=0,e.crouch=!1,e.facePoint&&(!e.path||e.state==="hold")){let a=Rn(e.facePoint.x-e.x,e.facePoint.z-e.z);e.yaw+=tn(ou(e.yaw,a),-3*t,3*t),e.pitch*=.9}e.path&&(s=e.runSpeed?4.4:2.7,this.followPath(e,t,s*e.speedMul)&&(e.path=null,e.arrived=!0)),e.weapon.mag<e.weapon.w.mag*.5&&e.reloadT<=0&&!e.target&&this.reload(e),this.moveAgent(e,t),this.botAbilities(e,t)}lineSafe(e,t){let n=t.x-e.x,i=t.z-e.z,s=Math.hypot(n,i),a=(l,c,h)=>{let u=((l-e.x)*n+(c-e.z)*i)/(s*s);return u<0||u>1?!1:Math.hypot(e.x+n*u-l,e.z+i*u-c)<h};for(let l of this.agents)if(l!==e&&l.alive&&l.team===e.team&&a(l.x,l.z,.5))return!1;let o=this.hostage;return!((o.state==="kneel"||o.state==="follow")&&a(o.x,o.z,.6))}canSee(e,t){let n=t.x-e.x,i=t.z-e.z,s=Math.hypot(n,i);if(s>55)return!1;let a=-Math.sin(e.yaw),o=-Math.cos(e.yaw);if(s>2.5&&(n*a+i*o)/s<Math.cos(1.15)||t.crouch&&t.speedNow<.5&&s>18&&Math.random()<.5)return!1;let l=e.eyeY;for(let c of[t.eyeY,t.eyeY-.45])if(this.map.los(e.x,l,e.z,t.x,c,t.z)&&(e.op.id==="nevoa"||!this.smokeBlocks(e.x,l,e.z,t.x,c,t.z)))return!0;if(t.leanT&&Math.abs(t.leanT)>.3){let c=t.x+Math.cos(t.yaw)*t.leanT*.4,h=t.z-Math.sin(t.yaw)*t.leanT*.4;if(this.map.los(e.x,l,e.z,c,t.eyeY,h))return!0}return!1}perceive(e,t){let n=null,i=1e9;for(let s of this.agents){if(!s.alive||s.team===e.team)continue;let a=Math.hypot(s.x-e.x,s.z-e.z);a>=i||this.canSee(e,s)&&(n=s,i=a)}if(n)if(this.setIntel(e.team,n),!e.target||e.target.b!==n||!e.target.visible){let s=!e.target||e.target.b!==n;e.target={b:n,visible:!0,head:Math.random()<t.head,last:{x:n.x,z:n.z},t:this.time},s&&(e.reactT=t.react*(.7+Math.random()*.6)+i*.006+(n.crouch?.08:0),e.aimErr=t.err0*(1+Math.min(1,i/25)),Math.random()<.5&&this.radioTeam(e.team,e,`Contato! ${n.op.name} \u2014 ${this.map.roomAt(n.x,n.z)}`))}else e.target.last={x:n.x,z:n.z},e.target.t=this.time,e.target.visible=!0,Math.random()<.05&&(e.target.head=Math.random()<t.head);else e.target&&(e.target.visible=!1,(this.time-e.target.t>6||!e.target.b.alive)&&(e.target=null))}think(e){if(e.target&&e.target.visible)return;let t=this.hostage,n=null,i=null,s=!1,a=!1;if(e.order){let o=e.order;if(o.type==="move")n=o,Math.hypot(o.x-e.x,o.z-e.z)<.8&&(a=!0,i=o.face);else if(o.type==="hold")a=!0,i=o.face||null;else if(o.type==="follow"){let l=o.leader||this.player,c=l.alive?l:null;if(c){let h=(e.slot-2)*.9;n={x:c.x+Math.cos(c.yaw)*h+Math.sin(c.yaw)*1.4,z:c.z-Math.sin(c.yaw)*h+Math.cos(c.yaw)*1.4},s=Math.hypot(c.x-e.x,c.z-e.z)>5,Math.hypot(n.x-e.x,n.z-e.z)<1.2&&(a=!0,i={x:c.x-Math.sin(c.yaw)*10,z:c.z-Math.cos(c.yaw)*10})}}else if(o.type==="breach"){this.botBreachTask(e,o);return}else if(o.type==="throw"){if(Math.hypot(o.x-e.x,o.z-e.z)<12&&this.map.los(e.x,e.eyeY,e.z,o.x,.8,o.z)){e.yaw=Rn(o.x-e.x,o.z-e.z),o.kind==="gadget"?this.throwGadget(e,o):this.useAbility(e,o),e.order={type:"hold"};return}n=o}else if(o.type==="heal"){let l=o.target;if(!l.alive){e.order=null;return}if(Math.hypot(l.x-e.x,l.z-e.z)<2.5){this.useAbility(e,l),e.order={type:"follow"};return}n={x:l.x,z:l.z},s=!0}e.order.type!=="move"&&e.order.type!=="throw"&&e.order.type}if(this.phase==="prep"&&e.team==="atk"){e.path=null,e.facePoint={x:21.5,z:20};return}if(!n&&!a)if(e.team==="atk"){let o=this.nearestIntel(e,"atk",14,5);if(t.follower===e)n={x:3,z:31},s=!1;else if(t.state==="follow"&&t.follower){let l=t.follower;n={x:l.x+Math.sin(e.slot)*1.5,z:l.z+Math.cos(e.slot)*1.5},s=Math.hypot(l.x-e.x,l.z-e.z)>4}else if(o&&e.slot!==1)n=o,i=o;else if(e.op.id==="trovao"&&!e.flags.breached&&this.map.get(15,7)!==ne.RUBBLE&&this.phase==="action"){this.botBreachTask(e,{cx:15,cz:7,from:{x:13.6,z:7.5}});return}else e.stage===0?(n={x:e.entry.out[0],z:e.entry.out[1]},s=!0,Math.hypot(n.x-e.x,n.z-e.z)<1.2&&this.phaseT<168&&(e.stage=1,e.op.id==="nevoa"&&e.charges>0&&(e.yaw=Rn(e.entry.in[0]-e.x,e.entry.in[1]-e.z),this.useAbility(e,{x:e.entry.in[0],z:e.entry.in[1]})))):e.stage===1?(n={x:e.entry.in[0],z:e.entry.in[1]},Math.hypot(n.x-e.x,n.z-e.z)<1.2&&(e.stage=2)):(n={x:t.x+Math.cos(e.slot*1.3)*1.4,z:t.z+Math.sin(e.slot*1.3)*1.4},t.state==="kneel"&&Math.hypot(t.x-e.x,t.z-e.z)<1.8&&!this.nearestIntel(e,"atk",8,3)&&(e.rescueT=(e.rescueT||0)+.15,e.rescueT>1.4&&this.pickHostage(e)))}else{let o=t.state==="follow"&&t.follower,l=this.nearestIntel(e,"def",e.roamer?16:7,e.roamer?6:3);if(this.phase==="prep"&&e.tasks.length){this.botTask(e);return}o?(n={x:t.follower.x,z:t.follower.z},s=!0):l?(n=l,i=l):e.heard&&this.time-e.heard.t<4&&e.roamer?(n=e.heard,i=e.heard):(n={x:e.anchor[0],z:e.anchor[1]},Math.hypot(n.x-e.x,n.z-e.z)<.8&&(a=!0,i={x:e.anchor[0]+e.anchor[2]*5,z:e.anchor[1]+e.anchor[3]*5},e.heard&&this.time-e.heard.t<5&&(i=e.heard)))}if(e.heard&&this.time-e.heard.t<2.5&&!i&&(i=e.heard),e.runSpeed=s,e.facePoint=i,a){e.path=null,e.state="hold",!i&&e.order&&e.order.face&&(e.facePoint=e.order.face);return}e.state="move",n&&this.setGoal(e,n.x,n.z)}setGoal(e,t,n){if(e.repath-=.15,e.goal&&Math.hypot(e.goal.x-t,e.goal.z-n)<1&&e.path&&e.repath>0)return;e.goal={x:t,z:n},e.repath=1.5;let i=(s,a)=>{let o=0;for(let l of this.fires)Math.hypot(s+.5-l.x,a+.5-l.z)<l.r+.5&&(o+=30);return o};e.path=this.map.path(e.x,e.z,t,n,{breakable:!0,danger:this.fires.length?i:null}),e.pi=1,e.arrived=!1}followPath(e,t,n){let i=e.path;if(!i||e.pi>=i.length)return!0;let s=i[e.pi],a=Math.floor(s.x),o=Math.floor(s.z),l=this.map.get(a,o),c=s.x-e.x,h=s.z-e.z,u=Math.hypot(c,h);if((l===ne.BARRICADE||l===ne.WINDOW)&&u<1.5)return e.yaw=Rn(c,h),e.pitch=-.2,e.melee<=0&&this.meleeAttack(e),!1;if(u<.35)return e.pi++,e.pi>=i.length;if(!e.target||!e.target.visible){let d=Rn(c,h);(!e.facePoint||e.runSpeed)&&(e.yaw+=tn(ou(e.yaw,d),-5*t,5*t)),e.pitch*=.9}return e.vx=c/u*n,e.vz=h/u*n,e.sprinting=n>4,e.speedNow<.2?(e.stuckT+=t,e.stuckT>1.2&&(e.stuckT=0,e.path=null,e.goal=null,e.x+=(Math.random()-.5)*.2,e.z+=(Math.random()-.5)*.2)):e.stuckT=0,!1}nearestIntel(e,t,n,i){let s=null,a=n;for(let[,o]of this.intel[t]){if(this.time-o.t>i||!o.agent.alive)continue;let l=Math.hypot(o.x-e.x,o.z-e.z);l<a&&(a=l,s=o)}return s}botTask(e){let t=e.tasks[0];if(Math.hypot(t.x-e.x,t.z-e.z)>.6){e.state="move",this.setGoal(e,t.x,t.z),e.facePoint=null;return}if(e.path=null,e.taskT+=.15,t.kind==="reinforce")e.yaw=Rn(t.cx+.5-e.x,t.cz+.5-e.z),e.taskT>1.2&&(this.reinforceCell(t.cx,t.cz),e.charges--,e.tasks.shift(),e.taskT=0);else if(t.kind==="trap")e.taskT>.8&&(this.placeTrap(e,t.x,t.z),e.charges--,e.tasks.shift(),e.taskT=0);else if(t.kind==="camera"&&e.taskT>.8){let[n,i,s,a]=t.cam;this.placeCamera(e,n,i,s,a),e.charges--,e.tasks.shift(),e.taskT=0}}botBreachTask(e,t){let n=t.cx,i=t.cz,s=this.map.get(n,i);if(![ne.SOFT,ne.REINF,ne.BARRICADE,ne.WINDOW].includes(s)){e.flags.breached=!0,e.order&&e.order.type==="breach"&&(e.order=null);return}if(e.pendingCharge){let o=e.pendingCharge,l=n+.5+o.nx*3.5,c=i+.5+o.nz*3.5;if(Math.hypot(l-e.x,c-e.z)>1&&!e.flags.backT){this.setGoal(e,l,c),e.runSpeed=!0,e.flags.backT=0;return}e.flags.backT=(e.flags.backT||0)+.15,e.flags.backT>.6&&(this.useAbility(e),e.flags.breached=!0,e.flags.backT=0,e.order&&e.order.type==="breach"&&(e.order={type:"hold"}),e.stage=2,this.radioTeam(e.team,e,"Brecha aberta!"));return}if(e.charges<=0){e.flags.breached=!0;return}let a=t.from;if(!a){let o=1e9;for(let[l,c]of[[1,0],[-1,0],[0,1],[0,-1]]){let h=n+l,u=i+c;if(!this.map.isWalk(h,u))continue;let d=this.map.path(e.x,e.z,h+.5,u+.5,{breakable:!0}),f=d?d.length:1e9;f<o&&(o=f,a={x:h+.5+l*.1,z:u+.5+c*.1})}t.from=a}if(!a){e.flags.breached=!0;return}if(Math.hypot(a.x-e.x,a.z-e.z)>.5){this.setGoal(e,a.x,a.z),e.runSpeed=this.phase==="action";return}e.path=null,e.yaw=Rn(n+.5-e.x,i+.5-e.z),e.pitch=-.1,this.useAbility(e)?this.radioTeam(e.team,e,"Carga fixada. Afastem-se!"):e.flags.breached=!0}botAbilities(e,t){if(this.phase!=="action"||e.abilityCD>0)return;let n=e.op.ability.key;if(e.abTimer=(e.abTimer||0)+t,n==="pulse"&&e.charges>0&&e.abTimer>14&&this.map.roof[Math.floor(e.z)*_t+Math.floor(e.x)]!==void 0&&Math.hypot(e.x-Ut.hostage.x,e.z-Ut.hostage.z)<20&&(this.useAbility(e),e.abTimer=0),n==="heartbeat"&&e.charges>0&&e.abTimer>16&&(this.useAbility(e),e.abTimer=0),n==="stim"&&e.charges>0){for(let i of this.agents)if(i.alive&&i.team===e.team&&i.hp<55&&Math.hypot(i.x-e.x,i.z-e.z)<3){e.yaw=Rn(i.x-e.x,i.z-e.z),this.useAbility(e,i);break}}if(n==="emp"&&e.charges>0&&!e.flags.emp&&Math.hypot(e.x-21.5,e.z-14)<7&&(e.flags.emp=!0,e.yaw=Rn(21.5-e.x,11-e.z),this.useAbility(e,{x:21.5,z:13.5})),n==="fire"&&e.charges>0&&e.abTimer>6){let i=this.nearestIntel(e,"def",14,2);i&&Math.hypot(i.x-e.x,i.z-e.z)>4&&Math.hypot(i.x-this.hostage.x,i.z-this.hostage.z)>4&&this.map.los(e.x,e.eyeY,e.z,i.x,1,i.z)&&(e.yaw=Rn(i.x-e.x,i.z-e.z),this.useAbility(e,i),e.abTimer=0)}if(e.gadgets>0&&!e.flags.gThrown&&(e.team==="atk"&&e.op.gadget==="flash"&&e.stage>=2&&Math.hypot(e.x-Ut.hostage.x,e.z-Ut.hostage.z)<9&&this.map.los(e.x,e.eyeY,e.z,Ut.hostage.x,1,Ut.hostage.z-1.5)&&(e.flags.gThrown=!0,e.yaw=Rn(Ut.hostage.x-e.x,Ut.hostage.z-1.5-e.z),this.throwGadget(e,{x:Ut.hostage.x,z:Ut.hostage.z-1.5})),e.team==="def"&&e.op.gadget==="frag")){let i=this.nearestIntel(e,"def",13,1.5);i&&Math.hypot(i.x-e.x,i.z-e.z)>6&&Math.hypot(i.x-this.hostage.x,i.z-this.hostage.z)>7.5&&this.map.los(e.x,e.eyeY,e.z,i.x,1,i.z)&&(e.flags.gThrown=!0,e.yaw=Rn(i.x-e.x,i.z-e.z),this.throwGadget(e,i))}}setIntel(e,t){this.intel[e].set(t.id,{x:t.x,z:t.z,t:this.time,agent:t})}updateIntel(){for(let e of this.agents)e.alive&&(e.reveal.atk>0&&this.setIntel("atk",e),e.reveal.def>0&&this.setIntel("def",e))}noise(e,t,n,i,s){for(let a of this.agents){if(!a.alive||a.isPlayer||a.team===i)continue;let o=Math.hypot(a.x-e,a.z-t);o>n||!this.map.los(a.x,a.eyeY,a.z,e,1.2,t)&&o>n*.55||(a.heard={x:e+(Math.random()-.5)*2,z:t+(Math.random()-.5)*2,t:this.time},s==="shot"&&o<18&&this.intel[a.team].set("noise"+Math.floor(e)+"_"+Math.floor(t),{x:e,z:t,t:this.time-2.5,agent:{alive:!0},noise:!0}))}}soundCue(e,t,n,i){let s=this.player;Math.hypot(e-s.x,t-s.z)>(n==="shot"?40:9)||(this.soundRings.push({x:e,z:t,t:n==="shot"?1.4:.8,kind:n,occ:i}),this.soundRings.length>12&&this.soundRings.shift())}pickHostage(e){let t=this.hostage;if(t.state==="kneel"){t.state="follow",t.follower=e,e.carrying=t,this.sound.play("radio"),this.tellEach(n=>["banner","",n.team===e.team?`${e.op.name} est\xE1 escoltando o ref\xE9m \u2014 leve-o \xE0 extra\xE7\xE3o (ponto verde)`:"ALERTA: os invasores est\xE3o levando o ref\xE9m!",2.5]);for(let n of this.agents)n.team==="def"&&this.setIntel("def",e);e.wi===0&&this.switchWeapon(e,1)}}dropHostage(){let e=this.hostage;e.follower&&(e.follower.carrying=null),e.follower=null,e.state="kneel"}killHostage(e){let t=this.hostage;t.follower&&(t.follower.carrying=null),t.state="dead",t.follower=null,this.sound.play("grunt",this.v3(t.x,1,t.z)),this.roundOver||this.endRound(e&&e.team==="atk"?"def":"atk","O ref\xE9m foi morto")}updateHostage(e){let t=this.hostage,n=this.hostageModel;if(n.root.visible=t.state!=="extracted",t.state==="follow"){let i=t.follower;if(!i||!i.alive)this.dropHostage();else{let s=i.x+Math.sin(i.yaw)*.9,a=i.z+Math.cos(i.yaw)*.9,o=s-t.x,l=a-t.z,c=Math.hypot(o,l);if(c>.15){let h=Math.min(4.2,c*3.5),u=t.x+o/c*h*e,d=t.z+l/c*h*e;[u,d]=this.map.collide(u,d,.25),t.walk+=h*e*3,t.x=u,t.z=d,t.yaw=Rn(o,l)}c>6&&(t.x=s,t.z=a),this.map.inExtraction(t.x,t.z)&&!this.roundOver&&(t.state="extracted",i.carrying=null,this.endRound("atk","Ref\xE9m extra\xEDdo com vida"))}}this.hostageVisual()}hostageVisual(){let e=this.hostage,t=this.hostageModel;t.root.visible=e.state!=="extracted",t.root.position.set(e.x,0,e.z),t.root.rotation.y=e.yaw;let n=e.state==="follow";t.kneel.visible=!n&&e.state!=="dead",t.stand.visible=n,t.upper.position.y=n?1.25:.72,t.legL.rotation.x=Math.sin(e.walk)*.4,t.legR.rotation.x=-Math.sin(e.walk)*.4,e.state==="dead"?(t.root.rotation.x=-Math.PI/2*.9,t.root.position.y=.2):t.root.rotation.x=0;let i=this.camera.position;t.xray.visible=e.state!=="dead"&&e.state!=="extracted"&&(this.cmd.t>.5||this.player.team==="atk"&&!this.map.los(i.x,i.y,i.z,e.x,.9,e.z)),t.xray.material.opacity=.16+Math.sin(this.time*3)*.06}kill(e,t,n){e.alive&&(e.alive=!1,e.deaths++,e.deathT=0,e.fallDir=Math.random()<.5?1:-1,e.parts.root.visible=!0,e.carrying&&this.dropHostage(),e.pendingCharge&&(this.dyn.remove(e.pendingCharge.mesh),this.charges.splice(this.charges.indexOf(e.pendingCharge),1),e.pendingCharge=null),t&&t!==e&&(t.team!==e.team?(t.kills++,n&&(t.hs=(t.hs||0)+1)):t.kills--),this.sound.play("grunt",this.v3(e.x,1.2,e.z),!1,.6),this.net&&this.net.event(["K",this.agents.indexOf(e),t?this.agents.indexOf(t):-1,n?1:0]),this.killVisual(e,t,n),this.radioTeam(e.team,null,`${e.op.name} abatido!`),e.remote&&this.net.ui(e.remote,"onDeath",[]),this.roundOver||(this.agents.some(i=>i.alive&&i.team==="atk")?this.agents.some(i=>i.alive&&i.team==="def")||this.endRound("atk","Defensores neutralizados"):this.endRound("def","Invasores neutralizados")))}killVisual(e,t,n){e.alive=!1,e.deathT=e.deathT||0,e.parts.root.visible=!0,this.killfeed.unshift({by:t&&t!==e?t:null,v:e,head:n,t:6,w:t?t.weapon.key:null}),this.killfeed.length>5&&this.killfeed.pop(),this.renderKillfeed(),e.isPlayer&&this.onDeath(),this.updateTeamBar()}onDeath(){let e=this.player;this.toggleCommand(!1),this.vm.visible=!1,this.deadCam={t:0,x:e.x,z:e.z,y:e.eyeY,yaw:e.yaw};let t=this.agents.find(n=>n.alive&&n.team===e.team&&!n.human);this.banner("VOC\xCA FOI ABATIDO",t?"[ESPA\xC7O] Transfer\xEAncia de comando: assuma um operador vivo do esquadr\xE3o":"Aguarde o fim da rodada",3)}takeOver(){let e=this.player;if(this.net&&this.net.role==="client"){this.net.act("takeover");return}let t=this.agents.find(n=>n.alive&&n.team===e.team&&!n.human);t&&this.becomePlayer(t)}becomePlayer(e){let t=this.player;t.isPlayer=!1,t.human=!1,this.player=e,e.isPlayer=!0,e.human=!0,e.order=null,e.target=null,e.path=null,e.parts.root.visible=!1,this.vm.visible=!0,this.deadCam=null,this.adsT=0,this.recoilAcc=0,this.setViewWeapon(e),this.banner("",`Voc\xEA agora \xE9 ${e.op.name} \u2014 ${e.op.ability.name} [F]`,2.5),this.sound.play("radio"),this.updateTeamBar()}endRound(e,t){this.roundOver||(this.roundOver=!0,this.score[e]++,this.endT=6,this.toggleCommand(!1),this.net&&this.net.event(["E",e,t]),this.tellEach(n=>{let i=e===n.team;return["banner",i?"RODADA VENCIDA":"RODADA PERDIDA",t,5.5,i?"win":"lose"]}),this.tellEach(()=>["uiSound","uiBig"]),this.lastRoundEnd={winner:e,reason:t},this.countRescue(e,t),this.updateTeamBar())}afterRound(){if(this.score.atk>=3||this.score.def>=3){this.running=!1,this.net&&this.net.event(["M",this.score.atk,this.score.def]),this.onMatchEnd&&this.onMatchEnd(this.score[this.player.team]>=3);return}this.startRound()}toggleCommand(e){if(e!==this.cmd.on&&!(e&&(!this.player.alive||this.roundOver))){if(e&&this.cmd.energy<.1&&this.phase==="action"){this.toast("Foco t\xE1tico recarregando\u2026");return}if(this.cmd.on=e,this.cmd.pan.set(this.player.x,0,this.player.z),st("cmd-sub").textContent=(this.settings.touch?"Toque num operador e depois no mapa \xB7 arraste para mover a c\xE2mera":"Selecione operadores e clique no mapa")+(this.net?" \xB7 tempo real (partida online)":" \xB7 tempo a 12%"),this.map.ceilingGroup.visible=!e,document.body.classList.toggle("cmd",e),this.sound.play(e?"uiBig":"ui"),this.onCommandToggle&&this.onCommandToggle(e),e&&!this.cmd.sel.size)for(let t of this.squad())this.cmd.sel.add(t);this.renderSquad()}}squad(){return this.agents.filter(e=>e.team===this.player.team&&!e.human&&e.alive)}commandKey(e){let t=this.agents.filter(s=>s.team===this.player.team&&!s.human),n={Digit1:0,Digit2:1,Digit3:2,Digit4:3}[e];if(n!==void 0&&t[n]&&t[n].alive&&(this.keys.ShiftLeft?this.cmd.sel.has(t[n])?this.cmd.sel.delete(t[n]):this.cmd.sel.add(t[n]):(this.cmd.sel.clear(),this.cmd.sel.add(t[n]))),e==="Digit5"||e==="KeyX"){this.cmd.sel.clear();for(let s of this.squad())this.cmd.sel.add(s)}let i={KeyM:"move",KeyB:"breach",KeyG:"gadget",KeyF:"ability"};i[e]&&(this.cmd.mode=i[e]),e==="KeyH"&&this.issueOrder({type:"hold"}),e==="KeyY"&&this.issueOrder({type:"follow"}),e==="Escape"&&this.toggleCommand(!1),this.renderSquad()}commandClick(e,t,n){this.raycaster.setFromCamera({x:e,y:t},this.camera);let i=this.raycaster.ray;if(i.direction.y>=0)return;let s=-i.origin.y/i.direction.y,a=i.origin.x+i.direction.x*s,o=i.origin.z+i.direction.z*s;for(let c of this.squad())if(Math.hypot(c.x-a,c.z-o)<.9){this.cmd.sel.clear(),this.cmd.sel.add(c),this.renderSquad(),this.sound.play("ui");return}if(n){this.issueOrder({type:"hold",face:{x:a,z:o}});return}let l=this.cmd.mode;if(l==="breach"){let c=null,h=1.6;for(let d=Math.floor(o)-1;d<=Math.floor(o)+1;d++)for(let f=Math.floor(a)-1;f<=Math.floor(a)+1;f++){let m=this.map.get(f,d);if(![ne.SOFT,ne.REINF,ne.BARRICADE,ne.WINDOW].includes(m))continue;let x=Math.hypot(f+.5-a,d+.5-o);x<h&&(h=x,c={cx:f,cz:d})}if(!c){this.toast("Clique sobre uma parede destrut\xEDvel ou barricada");return}let u=[...this.cmd.sel].find(d=>d.op.ability.key==="breach"&&d.charges>0)||this.squad().find(d=>d.op.ability.key==="breach"&&d.charges>0);if(!u){this.toast("Ningu\xE9m do esquadr\xE3o tem carga de brecha");return}this.setOrder(u,{type:"breach",cx:c.cx,cz:c.cz,x:c.cx+.5,z:c.cz+.5}),this.radio(u,"Entendido, vou abrir essa parede."),this.markers.push({x:c.cx+.5,z:c.cz+.5,t:3,label:"BRECHA"});return}if(l==="gadget"||l==="ability"){let c=[...this.cmd.sel],h=c.find(u=>l==="gadget"?u.gadgets>0:lu[u.op.ability.key]&&u.charges>0)||(l==="ability"?c.find(u=>u.op.ability.key==="stim"&&u.charges>0):null);if(!h){this.toast(l==="gadget"?"Selecionados sem granadas":"Selecionados sem habilidade arremess\xE1vel");return}if(h.op.ability.key==="stim"&&l==="ability"){let u=null,d=2;for(let f of this.agents)f.alive&&f.team===h.team&&Math.hypot(f.x-a,f.z-o)<d&&(u=f,d=Math.hypot(f.x-a,f.z-o));if(!u){this.toast("Clique sobre o aliado a ser curado");return}this.setOrder(h,{type:"heal",target:u}),this.radio(h,`Indo curar ${u.op.name}.`);return}this.setOrder(h,{type:"throw",kind:l,x:a,z:o}),this.markers.push({x:a,z:o,t:3,label:l==="gadget"?h.op.gadget.toUpperCase():h.op.ability.name.toUpperCase()}),this.radio(h,"Copiado, arremessando.");return}this.issueOrder({type:"move",x:a,z:o})}setOrder(e,t){if(this.net&&this.net.role==="client"){this.net.act("order",{i:this.agents.indexOf(e),o:{...t,target:t.target?this.agents.indexOf(t.target):void 0}}),e.order=t;return}e.order=t,e.goal=null,e.path=null,e.flags.backT=0,t.type==="breach"&&(e.flags.breached=!1)}issueOrder(e){let t=[...this.cmd.sel].filter(n=>n.alive);if(!t.length){this.toast("Nenhum operador selecionado");return}t.forEach((n,i)=>{let s=t.length>1&&e.type==="move"?{x:Math.cos(i*2.1)*.8*(i?1:0),z:Math.sin(i*2.1)*.8*(i?1:0)}:{x:0,z:0};this.setOrder(n,{...e,x:(e.x||0)+s.x,z:(e.z||0)+s.z})}),e.type==="move"&&this.markers.push({x:e.x,z:e.z,t:2.5,label:"MOVER"}),this.radio(t[0],{move:"Movendo.",hold:"Segurando posi\xE7\xE3o.",follow:"Com voc\xEA."}[e.type]||"Copiado."),this.sound.play("radio")}updateCamera(e,t){let n=this.camera,i=this.player;if(this.camShake=Math.max(0,this.camShake-e*3),this.flashT=Math.max(0,this.flashT-e),this.damageT=Math.max(0,this.damageT-e*.8),this.cmd.t>.01){let l=this.keys,c=e*14;this.cmd.on&&(l.KeyW&&(this.cmd.pan.z-=c),l.KeyS&&(this.cmd.pan.z+=c),l.KeyA&&(this.cmd.pan.x-=c),l.KeyD&&(this.cmd.pan.x+=c));let h=new L(this.cmd.pan.x,this.cmd.zoom,this.cmd.pan.z+this.cmd.zoom*.45),u=this.fpPos();n.position.lerpVectors(u,h,this.ease(this.cmd.t));let d=new Ln().setFromEuler(new ni(i.pitch,i.yaw,0,"YXZ")),f=new ut().lookAt(h,new L(this.cmd.pan.x,0,this.cmd.pan.z),new L(0,1,0)),m=new Ln().setFromRotationMatrix(f);n.quaternion.slerpQuaternions(d,m,this.ease(this.cmd.t)),n.fov=li.lerp(this.settings.fov,50,this.cmd.t),n.updateProjectionMatrix(),this.vm.visible=this.cmd.t<.3&&i.alive}else if(i.alive){n.position.copy(this.fpPos()),n.rotation.set(i.pitch,i.yaw,-i.leanT*.2,"YXZ");let l=li.lerp(this.settings.fov,i.weapon.w.fov,this.adsT);n.fov=l,n.updateProjectionMatrix(),this.vm.visible=!0}else{let l=this.agents.find(c=>c.alive&&c.team===i.team);if(l){let c=new L(l.x+Math.sin(l.yaw)*2.2+Math.cos(l.yaw)*.6,2.1,l.z+Math.cos(l.yaw)*2.2-Math.sin(l.yaw)*.6),[h,u]=this.map.collide(c.x,c.z,.2);c.x=h,c.z=u,n.position.lerp(c,Math.min(1,e*5)),n.lookAt(l.x-Math.sin(l.yaw)*5,1.4,l.z-Math.cos(l.yaw)*5)}else this.deadCam&&n.position.set(this.deadCam.x,.5,this.deadCam.z);this.vm.visible=!1}this.camShake>0&&(n.rotation.x+=(Math.random()-.5)*this.camShake*.02,n.rotation.y+=(Math.random()-.5)*this.camShake*.02);let s=new L(0,0,-1).applyQuaternion(n.quaternion),a=new L(0,1,0).applyQuaternion(n.quaternion);this.sound.setListener(n.position,s,a);let o=this.map.roof[Math.floor(n.position.z)*_t+Math.floor(n.position.x)];o!==this.lastIndoor&&(this.lastIndoor=o,this.sound.setIndoor(!!o)),this.flashlight.intensity=this.flashOn&&i.alive&&!this.cmd.on?45:0,this.updateViewModel(e,t)}fpPos(){let e=this.player,t=Math.cos(e.yaw),n=-Math.sin(e.yaw),i=e.speedNow>.5?Math.sin(e.walkPhase*2)*.025*Math.min(1,e.speedNow/3)*(1-this.adsT*.8):0;return new L(e.x+t*e.leanT*.4,e.eyeY+i-Math.abs(e.leanT)*.06,e.z+n*e.leanT*.4)}ease(e){return e*e*(3-2*e)}updateViewModel(e,t){let n=this.player,i=this.vmState;if(!this.vmHolder||!n.alive)return;n.walkPhase+=t*(n.speedNow>.3?2+n.speedNow*1.3:0),i.kick=Math.max(0,i.kick-e*10),i.swayX*=Math.max(0,1-e*8),i.swayY*=Math.max(0,1-e*8),i.equip=Math.max(0,i.equip-e*3);let s=n.weapon.w,a=this.vmModel,o=this.adsT,l=a.sight.position.y,c=new L(s.type==="pistol"?.14:.17,s.type==="pistol"?-.16:-.2,s.type==="pistol"?-.34:-.33),h=new L(0,-l,s.type==="pistol"?-.32:-.2+(s.optic==="acog"?.02:0)),u=c.lerp(h,this.ease(o)),d=Math.min(1,n.speedNow/3),f=(1-o*.85)*d;u.x+=Math.sin(n.walkPhase)*.012*f-i.swayX*(1-o*.7),u.y+=-Math.abs(Math.cos(n.walkPhase))*.012*f+i.swayY*(1-o*.7)-i.equip*.3,u.z+=i.kick*(s.type==="shotgun"||s.type==="dmr"?.07:.035);let m=i.kick*.05+i.swayY*.5,x=i.swayX*.6,g=0;if(n.sprinting&&(u.x-=.06,u.y-=.05,x+=.75,m-=.25),n.reloadT>0){let M=1-n.reloadT/(n.reloadTotal||1),w=Math.sin(Math.min(1,M*1.15)*Math.PI);if(m-=.35*w,g+=.5*w,u.y-=.06*w,a.mag&&a.magHome&&!s.perShell){let E=M<.5?M/.5:1-(M-.5)/.5;a.mag.position.copy(a.magHome).add(new L(0,-.25*Math.min(1,E*1.5),.05*E)),a.mag.visible=!(M>.35&&M<.55)}}else a.mag&&a.magHome&&(a.mag.position.copy(a.magHome),a.mag.visible=!0);n.bandageT>0&&(u.y-=.25,m-=.5),n.carrying&&(g-=.2),g+=-n.leanT*.1,this.vmHolder.position.copy(u),this.vmHolder.rotation.set(m,x,g),this.vmHolder.visible=n.switchT<=.3,this.vmFlashT>0&&(this.vmFlashT-=e,this.vmFlashT<=0&&(this.vmFlashSprite.visible=!1,this.vmFlash.intensity=0));let p=this.map.roof[Math.floor(n.z)*_t+Math.floor(n.x)],v=p?1.5:1;this.vmHemi.intensity+=(v-this.vmHemi.intensity)*Math.min(1,e*3),this.vmKey.intensity=(p?2.2:1.4)+this.world.lightning*4,this.vmRim.intensity=p?1.2:2;let _=this.viewCam;_.fov=li.lerp(62,s.type==="pistol"?55:48,o),_.updateProjectionMatrix()}onPlayerHit(e,t,n){this.damageT=Math.min(1,this.damageT+e/45),this.camShake=Math.max(this.camShake,.6);let i=this.player,s=Math.atan2(t,n)-Math.atan2(-Math.sin(i.yaw),-Math.cos(i.yaw));this.hitDirs=this.hitDirs||[],this.hitDirs.push({a:s,t:1.2}),this.sound.play("hit",null,!1,.6)}hitMarker(e){let t=st("hitmarker");t.classList.remove("show","head"),t.offsetWidth,t.classList.add("show"),e&&t.classList.add("head"),this.sound.play(e?"headshot":"hitmarker",null,!1,.5)}v3(e,t,n){return new L(e,t,n)}toast(e){let t=st("toast");t.textContent=e,t.classList.remove("show"),t.offsetWidth,t.classList.add("show")}radio(e,t){let n=st("radio"),i=document.createElement("div");i.className="rline";let s=document.createElement("b");for(s.textContent=e?e.op.name:"R\xC1DIO",e&&(s.style.color="#"+e.op.color.toString(16).padStart(6,"0")),i.append(s,document.createTextNode(" "+t)),n.prepend(i);n.children.length>4;)n.lastChild.remove();setTimeout(()=>i.remove(),5e3),this.sound.play("radio",null,!1,.25)}banner(e,t,n=3,i=""){let s=st("banner");s.querySelector("h2").textContent=e,s.querySelector("p").textContent=t,s.className="show "+i,clearTimeout(this.bannerTO),this.bannerTO=setTimeout(()=>{s.className=""},n*1e3)}flashHud(e){let t=st(e);t&&(t.classList.remove("pulse"),t.offsetWidth,t.classList.add("pulse"))}renderKillfeed(){st("killfeed").replaceChildren(...this.killfeed.map(t=>{let n=document.createElement("div");n.className="kf "+(t.v.team===this.player.team?"ally":"enemy");let i=document.createElement("span");i.className=t.by?t.by.team==="atk"?"atk":"def":"",i.textContent=t.by?t.by.op.name:"";let s=t.by?Cn[t.w||t.by.weapon.key].name:"",a=document.createElement("i");a.textContent=t.by?t.head?` ${s} \u271B `:` ${s} `:"sangramento ";let o=document.createElement("span");return o.className=t.v.team,o.textContent=t.v.op.name,n.append(i,a,o),n}))}updateTeamBar(){for(let e of["atk","def"])st("team-"+e).replaceChildren(...this.agents.filter(n=>n.team===e).map(n=>{let i=document.createElement("div");return i.className="tm"+(n.alive?"":" dead")+(n===this.player?" me":""),i.textContent=n.op.name.slice(0,3),i.style.setProperty("--c","#"+n.op.color.toString(16).padStart(6,"0")),i}));st("score-atk").textContent=this.score.atk,st("score-def").textContent=this.score.def,st("round-no").textContent="RODADA "+this.round}renderSquad(){let e=st("squad"),t=this.agents.filter(i=>i.team===this.player.team&&!i.human),n=i=>i.alive?i.order?{move:"Movendo",hold:"Segurando",follow:"Seguindo voc\xEA",breach:"Abrindo brecha",throw:"Arremessando",heal:"Curando"}[i.order.type]:"Plano padr\xE3o":"ABATIDO";e.replaceChildren(...t.map((i,s)=>{let a=document.createElement("button");a.className="sqc"+(this.cmd.sel.has(i)?" sel":"")+(i.alive?"":" dead"),a.style.setProperty("--c","#"+i.op.color.toString(16).padStart(6,"0"));let o=document.createElement("b");o.textContent=`${s+1} \xB7 ${i.op.name}`;let l=document.createElement("small");l.textContent=n(i);let c=document.createElement("div");return c.className="sqhp",c.style.width=i.hp+"%",a.append(o,l,c),a.onclick=h=>{h.stopPropagation(),i.alive&&(h.shiftKey?this.cmd.sel.has(i)?this.cmd.sel.delete(i):this.cmd.sel.add(i):(this.cmd.sel.clear(),this.cmd.sel.add(i)),this.renderSquad())},a})),document.querySelectorAll("#cmdmodes button").forEach(i=>i.classList.toggle("on",i.dataset.mode===this.cmd.mode))}updateHUD(e){let t=this.player,n=Math.max(0,Math.ceil(this.phaseT));st("timer").textContent=`${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`,st("phase").textContent=this.roundOver?"FIM DA RODADA":this.phase==="prep"?"PREPARA\xC7\xC3O":"A\xC7\xC3O",st("timer").classList.toggle("low",this.phase==="action"&&n<30),st("op-name").textContent=t.op.name,st("op-role").textContent=`${t.op.role} \xB7 ${t.team==="atk"?"Ataque":"Defesa"}`,st("hp-num").textContent=Math.ceil(t.hp),st("hp-bar").style.width=t.hp+"%",st("hp-bar").classList.toggle("low",t.hp<35),st("bleed").classList.toggle("on",t.bleed>0&&t.alive),st("inj-leg").classList.toggle("on",t.injury.leg>0),st("inj-arm").classList.toggle("on",t.injury.arm>0),st("stamina").style.width=this.stamina*100+"%",st("ab-name").textContent=t.op.ability.name,st("ab-count").textContent=t.pendingCharge?"DETONAR":"\xD7"+t.charges,st("gd-name").textContent={flash:"Flashbang",frag:"Granada de fragmenta\xE7\xE3o",smoke:"Granada de fuma\xE7a"}[t.op.gadget],st("gd-count").textContent="\xD7"+t.gadgets,st("bd-count").textContent="\xD7"+t.bandages;let i=t.weapon;st("w-name").textContent=i.w.name,st("w-cal").textContent=i.w.cal+(i.w.auto?" \xB7 AUTO":" \xB7 SEMI"),st("ammo").textContent=i.mag,st("reserve").textContent=i.reserve,st("ammo").classList.toggle("low",i.mag<=i.w.mag*.25),st("reloading").classList.toggle("on",t.reloadT>0);let s=st("crosshair"),a=li.lerp(i.w.spread,i.w.ads,this.adsT)+Math.min(1,Math.hypot(t.vx,t.vz)/3)*.02+t.spreadBloom,o=Math.max(3,a/Math.tan(li.degToRad(this.camera.fov/2))*innerHeight/2);s.style.setProperty("--g",o.toFixed(1)+"px"),s.style.opacity=this.adsT>.6||!t.alive||this.cmd.t>.2||t.sprinting?0:1;let l=st("prompt");l.textContent=this.canInteract&&t.alive?this.canInteract:"";let c=st("progress");this.progress?(c.classList.add("on"),c.querySelector("i").style.width=tn(this.progress.t,0,1)*100+"%",c.querySelector("span").textContent=this.progress.label):c.classList.remove("on");let h=this.post.fin.uniforms;h.time.value=this.time,h.damage.value=Math.max(this.damageT*.8,t.alive?tn((40-t.hp)/40,0,1)*.5:.6),h.flash.value=tn(this.flashT/1.5,0,1),h.command.value=this.cmd.t,h.suppress.value=t.suppress,h.stun.value=tn(t.stun/2,0,1),h.thermal.value=t.op.id==="nevoa"&&t.alive&&this.smokes.some(m=>Math.hypot(m.x-t.x,m.z-t.z)<12)?1:0,t.alive&&t.hp<35&&(this.hbT=(this.hbT||0)-e,this.hbT<=0&&(this.hbT=.85,this.sound.play("heartbeat",null,!1,.5)));let u=(-t.yaw*180/Math.PI%360+360)%360;st("compass-strip").style.transform=`translateX(${-u*3}px)`,st("compass-deg").textContent=Math.round(u)+"\xB0",st("room").textContent=this.map.roomAt(t.x,t.z),this.hitDirs=(this.hitDirs||[]).filter(m=>(m.t-=e)>0);let d=st("hitdirs");for(;d.children.length<this.hitDirs.length;)d.append(document.createElement("i"));[...d.children].forEach((m,x)=>{let g=this.hitDirs[x];m.style.display=g?"block":"none",g&&(m.style.transform=`rotate(${g.a}rad)`,m.style.opacity=Math.min(1,g.t))}),this.soundRings=this.soundRings.filter(m=>(m.t-=e)>0);let f=st("sounds");for(;f.children.length<this.soundRings.length;)f.append(document.createElement("i"));if([...f.children].forEach((m,x)=>{let g=this.soundRings[x];if(m.style.display=g?"block":"none",!g)return;let p=Math.atan2(g.x-t.x,g.z-t.z)-Math.atan2(-Math.sin(t.yaw),-Math.cos(t.yaw));m.className=g.kind,m.style.transform=`rotate(${-p}rad)`,m.style.opacity=Math.min(1,g.t)*(g.occ?.6:1)}),st("cmd-energy").style.width=this.cmd.energy*100+"%",st("dead-hint").classList.toggle("on",!t.alive&&!this.roundOver&&this.agents.some(m=>m.alive&&m.team===t.team)),this.updateMarkers(e),this.kfT=(this.kfT||0)+e,this.kfT>1){this.kfT=0;let m=this.killfeed.length;this.killfeed=this.killfeed.filter(x=>(x.t-=1)>0),m!==this.killfeed.length&&this.renderKillfeed(),this.cmd.on&&this.renderSquad()}}updateMarkers(e){this.markers=(this.markers||[]).filter(s=>(s.t-=e)>0);let t=st("markers"),n=[],i=(s,a,o)=>{let l=this.v3(s,a,o).project(this.camera);return l.z<1?{x:(l.x+1)/2*innerWidth,y:(1-l.y)/2*innerHeight}:null};if(this.cmd.t>.4){let s=this.agents.filter(h=>h.team===this.player.team);for(let h of s){if(!h.alive)continue;let u=i(h.x,2.1,h.z);if(!u)continue;let d=s.filter(f=>!f.human).indexOf(h);if(n.push({...u,cls:"mk ally"+(this.cmd.sel.has(h)?" sel":"")+(h.isPlayer?" me":""),text:h.isPlayer?"VOC\xCA":h.human?`${h.pname||"Aliado"} \xB7 ${h.op.name}`:`${d+1} ${h.op.name}`,color:h.op.color}),h.order&&(h.order.type==="move"||h.order.type==="throw"||h.order.type==="breach")){let f=i(h.order.x,.1,h.order.z);f&&n.push({...f,cls:"mk order",text:"\u25C6"})}}let a=this.player.team;for(let[,h]of this.intel[a]){let u=this.time-h.t;if(u>12||h.agent&&h.agent.alive===!1)continue;let d=i(h.x,1.2,h.z);d&&n.push({...d,cls:"mk enemy"+(h.noise?" noise":""),text:h.noise?"\u25C9 tiro":`${h.agent.op?h.agent.op.name:"?"} ${u<1?"":Math.floor(u)+"s"}`,op:Math.max(.25,1-u/12)})}let o=this.hostage;if(o.state!=="dead"&&o.state!=="extracted"){let h=i(o.x,1.6,o.z);h&&n.push({...h,cls:"mk hostage",text:"REF\xC9M"})}let l=Ut.extraction,c=i((l.x0+l.x1+1)/2,.5,(l.z0+l.z1+1)/2);c&&n.push({...c,cls:"mk extract",text:"EXTRA\xC7\xC3O"});for(let h of this.cameras)if(this.player.team==="def"){let u=i(h.x,h.y,h.z);u&&n.push({...u,cls:"mk cam",text:"\u25CE c\xE2mera"})}for(let h of this.traps)if(this.player.team==="def"){let u=i(h.x,.2,h.z);u&&n.push({...u,cls:"mk cam",text:"\u2715 mina"})}}else if(this.player.alive&&this.player.team==="atk"&&this.phase==="action"){let s=this.hostage;if(s.state==="follow"&&s.follower===this.player){let a=Ut.extraction,o=i((a.x0+a.x1+1)/2,1.5,(a.z0+a.z1+1)/2);o&&n.push({...o,cls:"mk extract",text:`EXTRA\xC7\xC3O ${Math.round(Math.hypot(3-this.player.x,31-this.player.z))} m`})}}for(let s of this.markers){let a=i(s.x,.3,s.z);a&&n.push({...a,cls:"mk ping",text:s.label})}for(;t.children.length<n.length;)t.append(document.createElement("div"));[...t.children].forEach((s,a)=>{let o=n[a];if(!o){s.style.display="none";return}s.style.display="block",s.className=o.cls,s.textContent=o.text,s.style.transform=`translate(${o.x.toFixed(0)}px, ${o.y.toFixed(0)}px)`,s.style.opacity=o.op??1,o.color&&s.style.setProperty("--c","#"+o.color.toString(16).padStart(6,"0"))})}};function cu(r,e,t,n,i,s,a,o){let l=i-r,c=s-e,h=a-t,u=l*n.x+c*n.y+h*n.z;if(u<0)return null;let d=l*l+c*c+h*h-u*u;return d>o*o?null:u-Math.sqrt(o*o-d)}var Kn={get(r,e){try{let t=localStorage.getItem("lv_"+r);return t===null?e:JSON.parse(t)}catch{return e}},set(r,e){try{localStorage.setItem("lv_"+r,JSON.stringify(e))}catch{}},del(r){try{localStorage.removeItem("lv_"+r)}catch{}}},xc=Kn,hu=()=>({matches:0,wins:0,rounds:0,kills:0,deaths:0,headshots:0,rescues:0,xp:0,favorite:null,ops:{}}),Wy=r=>100+(r.won?250:0)+r.kills*50+r.headshots*25+r.rescues*150+r.roundsWon*40,yc=r=>{let e=["Recruta","Soldado","Cabo","Sargento","Subtenente","Tenente","Capit\xE3o","Major","Coronel","Lenda"],t=Math.floor(Math.sqrt(r/120));return{level:t+1,name:e[Math.min(e.length-1,Math.floor(t/3))],next:Math.pow(t+1,2)*120,cur:Math.pow(t,2)*120}},Xa=null;function jf(){if(Xa)return Xa;let r=typeof window<"u"&&window.claude&&typeof window.claude.use=="function"?window.claude:null;if(!r)return Xa=Promise.resolve(null);let e=t=>Promise.race([t.catch(()=>null),new Promise(n=>setTimeout(()=>n(null),15e3))]);return Xa=Promise.all([e(r.use("db")),e(r.use("user")),e(r.use("room"))]).then(([t,n,i])=>({db:t,user:n,room:i})),Xa}async function Ps(r,e,t="GET",n,i){let s=new AbortController,a=setTimeout(()=>s.abort(),8e3);try{let o=await fetch(r.replace(/\/$/,"")+e,{method:t,signal:s.signal,headers:{"Content-Type":"application/json",...i?{Authorization:"Bearer "+i}:{}},body:n?JSON.stringify(n):void 0}),l=await o.json().catch(()=>({}));if(!o.ok)throw Object.assign(new Error(l.error||"Erro "+o.status),{status:o.status});return l}finally{clearTimeout(a)}}var mc=class{constructor(){this.mode="guest",this.server=null,this.user=null,this.listeners=new Set,this.guest=Kn.get("guest",null)||{username:"Convidado",stats:hu(),recent:[]}}on(e){return this.listeners.add(e),()=>this.listeners.delete(e)}emit(){for(let e of this.listeners)e(this)}get name(){return this.user?this.user.username:this.guest.username}get profile(){return this.user||this.guest}get loggedIn(){return!!this.user}async detectServer(){let e=[],t=Kn.get("server","");t&&e.push(t),location.protocol.startsWith("http")&&!location.hostname.endsWith("claude.ai")&&!location.hostname.endsWith("claudeusercontent.com")&&e.push(location.origin);for(let n of e)try{let i=await Ps(n,"/api/health");if(i&&i.name==="linha-vermelha")return this.server=n,n}catch{}return this.server=null,null}async setServer(e){return e=String(e||"").trim().replace(/\/$/,""),e&&!/^https?:\/\//.test(e)&&(e="http://"+e),Kn.set("server",e),await this.detectServer(),this.server&&await this.restore(),this.emit(),this.server}async init(){if(await this.detectServer(),await this.restore(),!this.user){let e=await jf();if(e&&e.db&&e.user){this.caps=e;try{this.uid=await e.user.id();let t=await e.db.doc("players/"+this.uid).get();if(t.exists){let n=t.data();this.user={username:n.name,stats:{...hu(),...n.stats},recent:n.recent||[]},this.mode="claude"}else this.claudeAvailable=!0}catch{}}}this.emit()}async restore(){let e=Kn.get("token",null);if(!(!e||!this.server))try{let t=await Ps(this.server,"/api/me","GET",null,e);this.user=t.user,this.token=e,this.mode="server"}catch(t){t.status===401&&Kn.del("token")}}async register(e,t){if(this.server){let n=await Ps(this.server,"/api/register","POST",{username:e,password:t});this.token=n.token,Kn.set("token",n.token),this.user=n.user,this.mode="server"}else if(this.caps&&this.uid){if(e=String(e||"").trim().slice(0,20),e.length<3)throw new Error("O codinome precisa de 3 a 20 caracteres");let n={...hu(),...this.guest.stats};await this.caps.db.doc("players/"+this.uid).set({name:e,stats:n,xp:n.xp,recent:[],created:Date.now()}),this.user={username:e,stats:n,recent:[]},this.mode="claude"}else throw new Error("Servidor offline: configure o endere\xE7o do servidor para criar uma conta");this.emit()}async login(e,t){if(!this.server)throw new Error("Servidor offline: configure o endere\xE7o do servidor para entrar");let n=await Ps(this.server,"/api/login","POST",{username:e,password:t});this.token=n.token,Kn.set("token",n.token),this.user=n.user,this.mode="server",this.emit()}async logout(){if(this.mode==="server"&&this.token)try{await Ps(this.server,"/api/logout","POST",{},this.token)}catch{}Kn.del("token"),this.token=null,this.mode==="server"&&(this.user=null,this.mode="guest"),this.emit()}setGuestName(e){this.guest.username=String(e||"Convidado").slice(0,20)||"Convidado",Kn.set("guest",this.guest),this.emit()}async report(e){let t=Wy(e),n=i=>{let s=i.stats;s.matches++,s.wins+=e.won?1:0,s.rounds+=e.roundsWon,s.kills+=e.kills,s.deaths+=e.deaths,s.headshots+=e.headshots,s.rescues+=e.rescues,s.xp+=t,s.ops=s.ops||{},s.ops[e.operator]=(s.ops[e.operator]||0)+1,s.favorite=Object.entries(s.ops).sort((a,o)=>o[1]-a[1])[0][0],i.recent=[{played_at:Date.now(),mode:e.mode,side:e.side,operator:e.operator,won:e.won?1:0,score:e.score,kills:e.kills,deaths:e.deaths,headshots:e.headshots},...i.recent||[]].slice(0,10)};try{if(this.mode==="server"){let i=await Ps(this.server,"/api/match","POST",e,this.token);this.user=i.user}else this.mode==="claude"?(n(this.user),await this.caps.db.doc("players/"+this.uid).set({name:this.user.username,stats:this.user.stats,xp:this.user.stats.xp,recent:this.user.recent,updated:Date.now()})):(n(this.guest),Kn.set("guest",this.guest))}catch{n(this.guest),Kn.set("guest",this.guest)}return this.emit(),t}async leaderboard(){return this.server?(await Ps(this.server,"/api/leaderboard")).players:this.caps&&this.caps.db?(await this.caps.db.collection("players").limit(200).get()).docs.map(t=>t.data()).filter(t=>t&&t.stats).map(t=>({username:String(t.name||"?"),xp:t.stats.xp|0,matches:t.stats.matches|0,wins:t.stats.wins|0,kills:t.stats.kills|0,deaths:t.stats.deaths|0})).sort((t,n)=>n.xp-t.xp).slice(0,20):[]}},gc=class{constructor(){this.h={}}on(e,t){(this.h[e]=this.h[e]||[]).push(t)}off(e,t){t?this.h[e]&&(this.h[e]=this.h[e].filter(n=>n!==t)):delete this.h[e]}fire(e,...t){for(let n of this.h[e]||[])n(...t)}},uu=class extends gc{constructor(e){super(),this.base=e,this.kind="ws",this.rate=15}connect(e,t){return new Promise((n,i)=>{let s=this.base.replace(/^http/,"ws"),a;try{a=new WebSocket(s)}catch(l){i(l);return}this.ws=a;let o=setTimeout(()=>{i(new Error("Tempo de conex\xE3o esgotado"));try{a.close()}catch{}},8e3);a.onmessage=l=>{let c;try{c=JSON.parse(l.data)}catch{return}switch(c.t){case"welcome":this.id=c.id,a.send(JSON.stringify({t:"hello",name:e,token:t}));break;case"hello":clearTimeout(o),this.name=c.name,n(this);break;case"rooms":this.fire("rooms",c.list);break;case"joined":this.code=c.code,this.roomName=c.name,this.hostId=c.host,this.isHost=c.host===this.id,this.fire("joined",c);break;case"peer-join":this.fire("peerJoin",c.id);break;case"peer-left":this.fire("peerLeft",c.id);break;case"closed":this.code=null,this.fire("closed",c.reason);break;case"error":this.fire("error",c.error);break;case"msg":this.fire("msg",c.from,c.data);break}},a.onerror=()=>{clearTimeout(o),i(new Error("N\xE3o foi poss\xEDvel conectar ao servidor"))},a.onclose=()=>{this.code&&this.fire("closed","Conex\xE3o com o servidor perdida"),this.code=null,this.fire("disconnect")}})}raw(e){this.ws&&this.ws.readyState===1&&this.ws.send(JSON.stringify(e))}list(){this.raw({t:"list"})}rename(e,t){this.raw({t:"hello",name:e,token:t})}create(e){this.raw({t:"create",name:e})}join(e){this.raw({t:"join",code:e})}leave(){this.raw({t:"leave"}),this.code=null}info(e){this.raw({t:"info",...e})}kick(e){this.raw({t:"kick",id:e})}send(e,t="*"){this.raw({t:"msg",to:t,data:e})}setState(e){this.send(e,"*")}close(){try{this.ws.close()}catch{}}},Xy=3700,du=class extends gc{constructor(e){super(),this.room=e,this.kind="room",this.rate=12,this.seq=0,this.ring=[],this.state=null,this.seen=new Map,this.lastState=new Map,this.known=new Set}async connect(e){this.name=e,this.unsubLobby=this.room.onPeers(t=>{let n=t.peers.find(i=>i.isMe&&i.sameTab);n&&(this.id=n.peer),this.fire("rooms",this.rooms())}),await this.room.presence({lv:{name:String(e).slice(0,20)}});for(let t=0;t<40&&!this.id;t++)await new Promise(n=>setTimeout(n,100));if(!this.id){let t=this.room.peers().find(n=>n.isMe&&n.sameTab);t&&(this.id=t.peer)}return this}rooms(){return this.room.peers().filter(e=>e.presence&&e.presence.lv&&e.presence.lv.host).map(e=>{let t=e.presence.lv;return{code:String(t.host).slice(0,8),name:String(t.room||"Sala").slice(0,32),players:t.n|0,max:10,started:!!t.st,hostName:String(t.name||"").slice(0,20)}})}list(){this.fire("rooms",this.rooms())}async enter(e,t){this.g=await this.room.join("lv-"+e.toLowerCase()),this.code=e,this.isHost=t,this.seq=0,this.ring=[],this.state=null,this.seen.clear(),this.lastState.clear(),this.known.clear(),await this.g.presence({name:String(this.name).slice(0,20),h:t?1:0,q:[]}),this.unsubGroup=this.g.onPeers(n=>this.onGroup(n))}async create(e){let t=Array.from(crypto.getRandomValues(new Uint8Array(5)),n=>"ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[n%32]).join("");try{await this.enter(t,!0),this.roomName=e,this.hostId=this.id,this.lobbyInfo={room:String(e).slice(0,32),n:1,st:0},await this.room.presence({lv:{name:this.name,host:t,...this.lobbyInfo}}),this.fire("joined",{code:t,name:e,host:this.id,you:this.id})}catch(n){this.fire("error","N\xE3o foi poss\xEDvel criar a sala ("+(n.code||n.message)+")")}}async join(e){e=String(e||"").toUpperCase().trim();try{await this.enter(e,!1);let t=null;for(let n=0;n<60&&!t;n++)t=this.g.peers().find(i=>i.presence&&i.presence.h===1&&!i.isMe),t||await new Promise(i=>setTimeout(i,100));if(!t){await this.leave(),this.fire("error","Sala n\xE3o encontrada");return}this.hostId=t.peer,this.fire("joined",{code:e,name:e,host:t.peer,you:this.id})}catch(t){this.fire("error","N\xE3o foi poss\xEDvel entrar na sala ("+(t.code||t.message)+")")}}async leave(){let e=this.g;if(this.g=null,this.code=null,this.unsubGroup&&this.unsubGroup(),e)try{await e.leave()}catch{}try{await this.room.presence({lv:{name:this.name}})}catch{}}info(e){!this.isHost||!this.lobbyInfo||(e.players!==void 0&&(this.lobbyInfo.n=e.players),e.started!==void 0&&(this.lobbyInfo.st=e.started?1:0),this.room.presence({lv:{name:this.name,host:this.code,...this.lobbyInfo}}).catch(()=>{}))}kick(){}onGroup(e){for(let t of e.left)if(!t.isMe){if(this.known.delete(t.peer),t.peer===this.hostId&&!this.isHost){this.fire("closed","O anfitri\xE3o saiu da sala"),this.leave();return}this.isHost&&this.fire("peerLeft",t.peer)}for(let t of[...e.joined,...e.updated]){if(t.isMe||!t.presence||(this.isHost&&!this.known.has(t.peer)&&(this.known.add(t.peer),this.fire("peerJoin",t.peer)),!this.isHost&&t.peer!==this.hostId))continue;let n=t.presence;if(n.s&&n.s!==this.lastState.get(t.peer)&&(this.lastState.set(t.peer,n.s),this.fire("msg",t.peer,n.s)),Array.isArray(n.q)){let i=this.seen.get(t.peer)||0,s=i;for(let a of n.q)!Array.isArray(a)||!(a[0]>i)||(s=Math.max(s,a[0]),(a[1]==="*"||a[1]===this.id)&&this.fire("msg",t.peer,a[2]));this.seen.set(t.peer,s)}}}send(e,t="*",n=!0){this.ring.push([++this.seq,t,e,n?1:0]),this.schedule()}setState(e){this.state=e,this.schedule()}schedule(){this.flushT||(this.flushT=setTimeout(()=>{this.flushT=null,this.flush()},45))}flush(){if(!this.g)return;let t=JSON.stringify({name:this.name,h:this.isHost?1:0,s:this.state}).length+JSON.stringify(this.ring).length;for(;t>Xy&&this.ring.length;){let n=this.ring.findIndex(i=>!i[3]);n<0&&(n=0),t-=JSON.stringify(this.ring[n]).length+1,this.ring.splice(n,1)}this.ring.length>60&&this.ring.splice(0,this.ring.length-60),this.g.presence({name:this.name,h:this.isHost?1:0,s:this.state,q:this.ring.map(n=>[n[0],n[1],n[2]])}).catch(()=>{})}close(){this.leave(),this.unsubLobby&&this.unsubLobby()}};async function Qf(r){if(r.server){let t=new uu(r.server);return await t.connect(r.name,r.token||null),t}let e=await jf();if(e&&e.room){let t=new du(e.room);return await t.connect(r.name),t}throw new Error("Nenhum servidor multiplayer dispon\xEDvel")}var Ze=r=>Math.round(r*100)/100,rs=r=>Math.round(r*1e3)/1e3,vc=r=>r&&typeof r.x=="number"?[rs(r.x),rs(r.y||0),rs(r.z)]:null,_c=r=>Array.isArray(r)?new L(+r[0]||0,+r[1]||0,+r[2]||0):null,e0={decal:[0,1],impact:[0,1],blood:[0,1],muzzle:[0,1],tracer:[0,1],shell:[0,1],chunk:[0,1],explosion:[0],sparkle:[0],ring:[0]},t0=new Set(["step","stepWet","reload","bolt","shell","empty","hit","headshot","impactWall","impactWood","ricochet","glass","wood","explosion","flashbang","pin","bounce","smoke","beep","beepFast","pulse","heartbeat","emp","zap","fire","plant","reinforce","melee","grunt","bandage"]),qy=new Set(["reload","bolt","step","stepWet","melee","empty","bandage"]),n0=new Set(["toast","banner","radio","hitMarker","onPlayerHit","flashed","flashHud","uiSound","onDeath"]),i0=["kneel","follow","dead","extracted"],s0=["frag","flash","smoke","emp","fire"],Yy=new Set(["fire","melee","ability","gadget","bandage","pick","drop","takeover","order"]),Mc=class{constructor(e,t){this.g=e,Object.assign(this,t),this.depth=0,this.mute=0,this.events=[],this.priv=new Map,this.tickT=0,this.inT=0,this.seq=0,this.inputs=new Map,this.mats=new Map,this.matNames=new Map;for(let[n,i]of Object.entries(e.wmats))i&&i.isMaterial&&(this.mats.set(n,i),this.matNames.set(i,n));this.gmesh={g:new Map,c:new Map,tr:new Map,cm:new Map},this.wrap(),e.net=this,this.onMsg=(n,i)=>this.receive(n,i),this.link.on("msg",this.onMsg)}dispose(){this.link.off("msg",this.onMsg);for(let[e,t,n]of this.wrapped||[])e[t]=n;this.g.net=null}idx(e){return e?this.g.agents.indexOf(e):-1}wrap(){let e=this.g,t=this;this.wrapped=[];let n=(a,o,l)=>{let c=a[o];this.wrapped.push([a,o,c]),a[o]=function(...h){if(!t.mute){t.role==="host"&&t.depth===0&&l&&l(h),t.depth++;try{return c.apply(a,h)}finally{t.depth--}}}},i=()=>this.idx(e.recSrc);for(let[a,o]of Object.entries(e0))n(e.fx,a,l=>{let c=l.map((h,u)=>o.includes(u)?vc(h):h&&h.isMaterial?"m:"+(this.matNames.get(h)||""):typeof h=="number"?rs(h):Array.isArray(h)?h.map(rs):typeof h=="string"?h:null);this.event(["F",a,c,i()],!1)});let s=()=>e.player?[Ze(e.player.x),Ze(e.player.eyeY),Ze(e.player.z)]:null;n(e.sound,"shot",a=>this.event(["S",a[0],a[1]?vc(a[1]):s(),i()],!1)),n(e.sound,"play",a=>{t0.has(a[0])&&this.event(["P",a[0],a[1]?vc(a[1]):s(),Ze(a[3]??1),i()],!1)}),n(e.world,"flash",a=>this.event(["W",vc(a[0]),a[1],Ze(a[2]),Ze(a[3]),Ze(a[4]??9),i()],!1));for(let a of["breakCell","destroyWall","reinforceCell"])n(e,a,o=>this.event(["C",a,o[0]|0,o[1]|0]))}event(e,t=!0){this.role==="host"&&(this.events.push(e),t||(this.fxCount=(this.fxCount||0)+1))}ui(e,t,n){if(this.role!=="host"||!n0.has(t))return;let i=t==="radio"?[this.idx(n[0]),String(n[1])]:n.map(s=>typeof s=="number"?rs(s):s);this.priv.has(e)||this.priv.set(e,[]),this.priv.get(e).push(["U",t,i])}act(e,t={}){this.role==="client"&&this.link.send({k:"act",a:e,...t},"*",!0)}onRoundStart(){let e=this.g;this.event(["R",e.round,e.agents.map(t=>[Ze(t.x),Ze(t.z),Ze(t.yaw)])]),this.flush(!0)}hostTick(e){this.tickT-=e,!(this.tickT>0)&&(this.tickT=1/this.link.rate,this.flush(!1))}flush(){let e=this.g;if(this.events.length){let t=this.events;t.length>160&&(t=t.filter((n,i)=>n[0]!=="F"&&n[0]!=="P"||i>t.length-120)),this.sendChunks(t,"*"),this.events=[]}for(let[t,n]of this.priv)n.length&&(this.sendChunks(n,t),this.priv.set(t,[]));this.link.setState(this.snapshot())}sendChunks(e,t){let n=this.link.kind==="room"?2200:6e4,i=[],s=0,a=()=>{if(i.length){let o=i.some(l=>l[0]!=="F"&&l[0]!=="P"&&l[0]!=="S"&&l[0]!=="W");this.link.send({k:"ev",e:i},t,o)}i=[],s=0};for(let o of e){let l=JSON.stringify(o).length;s+l>n&&a(),i.push(o),s+=l}a()}snapshot(){let e=this.g,t=e.agents.map(i=>{let s=(i.alive?1:0)|(i.crouch?2:0)|(i.sprinting?4:0)|(i.reloadT>0?8:0)|(i.carrying?16:0)|(i.human?32:0)|(i.pendingCharge?64:0),a=i.weapons[0],o=i.weapons[1];return[Ze(i.x),Ze(i.z),Ze(i.yaw),Ze(i.pitch),s,Ze(i.leanT),i.wi,Math.round(i.hp),Ze(i.reveal.atk),Ze(i.reveal.def),Ze(i.speedNow),Ze(i.bleed),Ze(i.stun),Ze(i.blind),i.charges,i.gadgets,i.bandages,Ze(i.injury.leg),Ze(i.injury.arm),i.kills,i.deaths,i.hs||0,a.mag,a.reserve,o.mag,o.reserve,Ze(i.suppress),Ze(i.bandageT)]}),n=e.hostage;return{k:"s",n:++this.seq,ph:e.phase==="action"?1:0,t:Ze(e.phaseT),sc:[e.score.atk,e.score.def],r:e.round,ro:e.roundOver?1:0,jam:Ze(Math.max(0,(e.jammedUntil||0)-e.time)),a:t,h:[Ze(n.x),Ze(n.z),Ze(n.yaw),i0.indexOf(n.state),Ze(n.walk),this.idx(n.follower)],g:e.grenades.map(i=>[i.id,s0.indexOf(i.type),Ze(i.p.x),Ze(i.p.y),Ze(i.p.z)]),c:e.charges.map(i=>[i.id,Ze(i.mesh.position.x),Ze(i.mesh.position.y),Ze(i.mesh.position.z),Ze(i.mesh.rotation.y)]),tr:e.traps.map(i=>[i.id,Ze(i.x),Ze(i.z)]),cm:e.cameras.map(i=>[i.id,Ze(i.x),Ze(i.y),Ze(i.z),Ze(i.yaw)]),sm:e.smokes.map(i=>[Ze(i.x),Ze(i.z),Ze(i.r),Ze(i.t),Ze(i.age)]),fi:e.fires.map(i=>[Ze(i.x),Ze(i.z),Ze(i.r),Ze(i.t)])}}agentOf(e){return this.g.agents.find(t=>t.remote===e)}updateRemote(e,t){let n=this.inputs.get(e.remote);if(!n){e.speedNow=0;return}let i=this.g,s=+n.x,a=+n.z;Number.isFinite(s)&&Number.isFinite(a)&&Math.hypot(s-e.x,a-e.z)<6&&!i.map.isBlockingAt(s,a)&&(e.x=s,e.z=a),Number.isFinite(+n.yaw)&&(e.yaw=+n.yaw),Number.isFinite(+n.pitch)&&(e.pitch=Math.max(-1.5,Math.min(1.5,+n.pitch))),e.crouch=!!n.c,e.sprinting=!!n.s,e.lean=Math.max(-1,Math.min(1,+n.l||0)),e.speedNow=Math.max(0,Math.min(7,+n.sp||0)),e.vx=e.vz=0;let o=n.wi===1?1:0;o!==e.wi&&!(e.carrying&&o===0)&&(e.wi=o,e.parts.setWeapon(e.weapon.key)),Array.isArray(n.am)&&e.weapons.forEach((l,c)=>{l.mag=Math.max(0,Math.min(l.w.mag,n.am[c*2]|0)),l.reserve=Math.max(0,Math.min(l.w.mag*l.w.mags,n.am[c*2+1]|0))}),e.reloadT=n.rl?.5:0}receive(e,t){if(!(!t||typeof t!="object")){if(this.role==="host"){let n=this.agentOf(e);if(t.k==="in"){this.inputs.set(e,t);return}t.k==="act"&&n&&Yy.has(t.a)&&this.hostAct(n,e,t);return}if(e===this.link.hostId){if(t.k==="s")this.applySnapshot(t);else if(t.k==="ev"&&Array.isArray(t.e))for(let n of t.e)this.applyEvent(n)}}}hostAct(e,t,n){let i=this.g;if(n.a==="takeover"){if(e.alive)return;let s=i.agents.find(a=>a.alive&&a.team===e.team&&!a.human);if(!s)return;e.remote=null,s.remote=t,s.human=!0,s.pname=e.pname,s.order=null,s.target=null,s.path=null,this.inputs.delete(t),this.priv.has(t)||this.priv.set(t,[]),this.priv.get(t).push(["N",this.idx(s)]),i.updateTeamBar();return}if(!(!e.alive||i.roundOver&&n.a!=="order"))switch(n.a){case"fire":Array.isArray(n.o)&&Array.isArray(n.d)&&i.fireRemote(e,n.o,n.d);break;case"melee":i.meleeAttack(e);break;case"ability":i.useAbility(e);break;case"gadget":i.throwGadget(e);break;case"bandage":e.bandages>0&&e.bandageT<=0&&(e.bandages--,e.bandageT=3,i.sound.play("bandage",i.v3(e.x,1.2,e.z),!1,.6));break;case"pick":{let s=i.hostage;s.state==="kneel"&&e.team==="atk"&&i.phase==="action"&&Math.hypot(s.x-e.x,s.z-e.z)<2.3&&i.pickHostage(e);break}case"drop":i.hostage.follower===e&&i.dropHostage();break;case"order":{let s=i.agents[n.i|0];if(!s||!s.alive||s.team!==e.team||s.human||!n.o||typeof n.o!="object")return;let a={type:String(n.o.type),x:+n.o.x||0,z:+n.o.z||0};if(!["move","hold","follow","breach","throw","heal"].includes(a.type)||(n.o.face&&(a.face={x:+n.o.face.x||0,z:+n.o.face.z||0}),a.type==="breach"&&(a.cx=n.o.cx|0,a.cz=n.o.cz|0),a.type==="throw"&&(a.kind=n.o.kind==="gadget"?"gadget":"ability"),a.type==="heal"&&(a.target=i.agents[n.o.target|0],!a.target)))return;a.type==="follow"&&(a.leader=e),i.setOrder(s,a);break}}}applySnapshot(e){let t=this.g;if(!(!t.agents||e.n<=(this.lastN||0))){if(this.lastN=e.n,t.phase=e.ph?"action":"prep",Math.abs(t.phaseT-e.t)>.5&&(t.phaseT=e.t),t.score.atk=e.sc[0],t.score.def=e.sc[1],t.roundOver=!!e.ro,t.jammedUntil=t.time+(e.jam||0),(e.a||[]).forEach((n,i)=>{let s=t.agents[i];if(!s||!Array.isArray(n))return;let a=n[4];s===t.player||(s.net={x:n[0],z:n[1],yaw:n[2],pitch:n[3]},s.netFirst===void 0&&(s.x=n[0],s.z=n[1],s.yaw=n[2],s.netFirst=!1),s.crouch=!!(a&2),s.sprinting=!!(a&4),s.lean=n[5],s.speedNow=n[10],s.reloadT=a&8?.5:0,n[6]!==s.wi&&(s.wi=n[6],s.parts.setWeapon(s.weapon.key)),s.weapons[0].mag=n[22],s.weapons[0].reserve=n[23],s.weapons[1].mag=n[24],s.weapons[1].reserve=n[25],s.bandageT=n[27]),s.hp=n[7],s.reveal.atk=n[8],s.reveal.def=n[9],s.bleed=n[11],s.stun=n[12],s.blind=n[13],s.charges=n[14],s.gadgets=n[15],s.bandages=n[16],s.injury.leg=n[17],s.injury.arm=n[18],s.kills=n[19],s.deaths=n[20],s.hs=n[21],s.suppress=Math.max(s.suppress,n[26]),s.carrying=a&16?t.hostage:null,s.human=!!(a&32)||s===t.player,s.pendingCharge=a&64?{}:null;let l=!!(a&1);!l&&s.alive?(s.fallDir=1,s.deathT=0,t.killVisual(s,null,!1)):l&&!s.alive&&(s.alive=!0,s.parts.root.rotation.set(0,s.yaw,0),s.parts.root.position.y=0,s.parts.root.visible=s!==t.player)}),e.h){let n=t.hostage;n.net={x:e.h[0],z:e.h[1],yaw:e.h[2]},n.state=i0[e.h[3]]||"kneel",n.walk=e.h[4],n.follower=e.h[5]>=0?t.agents[e.h[5]]:null}this.syncGadgets(e),t.smokes=(e.sm||[]).map((n,i)=>{let s=t.smokes[i];return{x:n[0],z:n[1],r:n[2],t:n[3],age:s&&Math.abs(s.x-n[0])<.01?s.age:n[4]}}),t.fires=(e.fi||[]).map(n=>({x:n[0],z:n[1],r:n[2],t:n[3]})),this.started||(this.started=!0)}}syncGadgets(e){let t=this.g,n=(i,s,a,o)=>{let l=this.gmesh[i],c=new Set;for(let h of s||[]){c.add(h[0]);let u=l.get(h[0]);u?o(u,h,!1):(u=a(h),t.dyn.add(u),l.set(h[0],u),o(u,h,!0))}for(let[h,u]of l)c.has(h)||(t.dyn.remove(u),l.delete(h))};n("g",e.g,i=>t.meshGrenade(s0[i[1]]),(i,s,a)=>{i.userData.target=new L(s[2],s[3],s[4]),a&&i.position.copy(i.userData.target)}),n("c",e.c,()=>t.meshCharge(),(i,s)=>{i.position.set(s[1],s[2],s[3]),i.rotation.y=s[4]}),n("tr",e.tr,()=>t.meshTrap(),(i,s)=>i.position.set(s[1],0,s[2])),n("cm",e.cm,()=>t.meshCamera(),(i,s)=>{i.position.set(s[1],s[2],s[3]),i.rotation.y=s[4]}),t.cameras=(e.cm||[]).map(i=>({id:i[0],x:i[1],y:i[2],z:i[3],yaw:i[4]})),t.traps=(e.tr||[]).map(i=>({id:i[0],x:i[1],z:i[2]}))}clearGadgets(){for(let e of Object.values(this.gmesh)){for(let t of e.values())this.g.dyn.remove(t);e.clear()}}applyEvent(e){let t=this.g;if(!Array.isArray(e))return;let n=t.player?this.idx(t.player):-1,i=t.camera.position,s=a=>!t.map.los(i.x,i.y,i.z,a.x,a.y+.1,a.z);try{switch(e[0]){case"F":{let a=e[1],o=e0[a];if(!o||!Array.isArray(e[2])||e[3]===n&&(a==="muzzle"||a==="shell"))return;let l=e[2].map((c,h)=>o.includes(h)?_c(c):typeof c=="string"&&c.startsWith("m:")?this.mats.get(c.slice(2))||t.wmats.concrete:c);if(a==="explosion"){let c=l[0],h=i.distanceTo(c);t.camShake=Math.max(t.camShake,Math.max(0,Math.min(1.4,1.6-h/12))),h<8&&t.sound.deafen(1-h/8,2.5)}t.fx[a](...l);break}case"S":{if(e[3]===n)return;let a=_c(e[2]);if(a){t.sound.shot(String(e[1]),a,s(a),!1);let o=t.agents[e[3]];o&&o.team!==t.player.team&&t.soundCue(a.x,a.z,"shot",s(a))}break}case"P":{if(!t0.has(e[1])||e[4]===n&&qy.has(e[1]))return;let a=_c(e[2]);if(t.sound.play(e[1],a,a?s(a):!1,+e[3]||1),a&&(e[1]==="step"||e[1]==="stepWet")){let o=t.agents[e[4]];o&&o.team!==t.player.team&&t.player.alive&&t.soundCue(a.x,a.z,"step",s(a))}break}case"W":{if(e[6]===n)return;let a=_c(e[1]);a&&t.world.flash(a,e[2],e[3],e[4],e[5]);break}case"C":{if(!["breakCell","destroyWall","reinforceCell"].includes(e[1]))return;this.mute++;try{t[e[1]](e[2]|0,e[3]|0)}finally{this.mute--}break}case"K":{let a=t.agents[e[1]],o=t.agents[e[2]]||null;a&&a.alive&&(a.fallDir=Math.random()<.5?1:-1,a.deathT=0,t.killVisual(a,o,!!e[3]));break}case"R":this.clientRound(e[1]|0,e[2]);break;case"E":t.roundOver=!0,t.toggleCommand(!1),t.lastRoundEnd={winner:e[1],reason:e[2]},t.countRescue(e[1],String(e[2])),t.updateTeamBar();break;case"M":t.score.atk=e[1],t.score.def=e[2],t.running=!1,t.onMatchEnd&&t.onMatchEnd(t.score[t.player.team]>=3);break;case"N":this.takeControl(e[1]|0);break;case"U":{if(!n0.has(e[1])||!Array.isArray(e[2]))return;let a=e[1]==="radio"?[t.agents[e[2][0]]||null,String(e[2][1])]:e[2];t[e[1]](...a);break}}}catch(a){this.warned||(this.warned=!0,console.warn("evento de rede ignorado",e[0],a))}}takeControl(e){let t=this.g,n=t.agents[e];!n||!n.alive||(n.x=n.net?n.net.x:n.x,n.z=n.net?n.net.z:n.z,t.becomePlayer(n))}clientRound(e,t){let n=this.g;this.clearGadgets(),n.round=e-1,n.startRound(),Array.isArray(t)&&t.forEach((i,s)=>{let a=n.agents[s];a&&Array.isArray(i)&&(a.x=i[0],a.z=i[1],a.yaw=i[2],a.net=null,a.netFirst=void 0)}),n.cmd.pan.set(n.player.x,0,n.player.z)}clientUpdate(e){let t=this.g,n=Math.min(.05,e);t.time+=n,t.timeScale=1,t.cmd.on&&t.phase==="action"?(t.cmd.energy-=e/9,t.cmd.energy<=0&&(t.cmd.energy=0,t.toggleCommand(!1))):t.cmd.on||(t.cmd.energy=Math.min(1,t.cmd.energy+e/25)),t.cmd.t+=((t.cmd.on?1:0)-t.cmd.t)*Math.min(1,e*6),t.roundOver||(t.phaseT=Math.max(0,t.phaseT-n));let i=t.player;i.alive&&(t.updatePlayer(i,n),this.ownStatus(i,n));let s=Math.min(1,n*14);for(let l of t.agents){if(l!==i&&l.net&&l.alive){Math.hypot(l.net.x-l.x,l.net.z-l.z)>4&&(l.x=l.net.x,l.z=l.net.z),l.x+=(l.net.x-l.x)*s,l.z+=(l.net.z-l.z)*s;let c=(l.net.yaw-l.yaw)%(Math.PI*2);c>Math.PI&&(c-=Math.PI*2),c<-Math.PI&&(c+=Math.PI*2),l.yaw+=c*s,l.pitch+=(l.net.pitch-l.pitch)*s}if(!l.alive){t.updateCorpse(l,n);continue}l.crouchT+=((l.crouch?1:0)-l.crouchT)*Math.min(1,n*10),l.leanT+=(l.lean-l.leanT)*Math.min(1,n*10),l.reveal.atk=Math.max(0,l.reveal.atk-n),l.reveal.def=Math.max(0,l.reveal.def-n),l.suppress=Math.max(0,l.suppress-n*.8),t.updateModel(l,n)}let a=t.hostage;a.net&&(a.x+=(a.net.x-a.x)*s,a.z+=(a.net.z-a.z)*s,a.yaw=a.net.yaw,Math.hypot(a.net.x-a.x,a.net.z-a.z)>4&&(a.x=a.net.x,a.z=a.net.z)),t.hostageVisual();for(let l of this.gmesh.g.values())l.userData.target&&l.position.lerp(l.userData.target,s),l.rotation.x+=n*8,l.rotation.z+=n*5;for(let l of this.gmesh.c.values())l.userData.led&&(l.userData.led.visible=Math.sin(t.time*12)>0);for(let l of this.gmesh.tr.values())l.userData.led&&(l.userData.led.visible=Math.sin(t.time*4)>.6);for(let l of t.smokes)l.age+=n,l.t>2&&Math.random()<n*30&&t.fx.smokeCloud(l);let o=0;for(let l of t.fires)t.fx.fireArea(l,l.r),o=1,t.world.fireLight.position.set(l.x,.8,l.z),i.alive&&Math.hypot(i.x-l.x,i.z-l.z)<l.r&&(t.damageT=Math.min(1,t.damageT+n*2));t.world.fireLight.intensity=o?25+Math.random()*15:0,t.updateIntel(n),t.updateCamera(e,n),t.fx.update(n,t.camera),t.world.update(n,t.time,t.camera.position),t.updateHUD(e),this.inT-=e,this.inT<=0&&this.started&&(this.inT=1/(this.link.kind==="room"?15:20),this.link.setState({k:"in",x:Ze(i.x),z:Ze(i.z),yaw:rs(i.yaw),pitch:rs(i.pitch),c:i.crouch?1:0,s:i.sprinting?1:0,l:Ze(i.lean),sp:Ze(i.speedNow),wi:i.wi,rl:i.reloadT>0?1:0,am:[i.weapons[0].mag,i.weapons[0].reserve,i.weapons[1].mag,i.weapons[1].reserve]}))}ownStatus(e,t){let n=this.g;if(e.fireCD-=t,e.melee-=t,e.crouchT+=((e.crouch?1:0)-e.crouchT)*Math.min(1,t*10),e.leanT+=(e.lean-e.leanT)*Math.min(1,t*10),e.switchT>0&&(e.switchT-=t),e.reloadT>0){e.reloadT-=t;let i=e.weapon;if(i.w.perShell)e.reloadT<=0&&i.mag<i.w.mag&&i.reserve>0&&(i.mag++,i.reserve--,n.sound.play("reload",null,!1,.35),i.mag<i.w.mag&&i.reserve>0&&!n.mouse.left&&(e.reloadT=i.w.reload));else if(e.reloadT<=0){let s=Math.min(i.w.mag-i.mag,i.reserve);i.mag+=s,i.reserve-=s}}if(e.bandageT>0&&(e.bandageT-=t),e.speedNow>1.8&&!e.crouch){let i=Math.floor(e.walkPhase/Math.PI);i!==e.lastStep&&(e.lastStep=i,n.sound.play(n.map.roof[Math.floor(e.z)*46+Math.floor(e.x)]?"step":"stepWet",null,!1,.18))}}};function r0(r,e,t,n){for(let i of r.agents){let s=e.find(a=>a.op===i.op.id);i.homeRemote=n==="host"&&s&&s.id!==t?s.id:null,i.homeHuman=!!s,i.pname=s?s.name:null}}var ke=r=>document.getElementById(r),a0=r=>"#"+r.toString(16).padStart(6,"0"),o0=r=>(Jf.find(e=>e.id===r)||{name:r||"\u2014"}).name,Xt=(r,e,t)=>{let n=document.createElement(r);return e&&(n.className=e),t!==void 0&&(n.textContent=t),n};function l0(r){let{game:e,sound:t,show:n}=r,i=new mc,s={acc:i,net:null,link:null},a="login",o=(U,k,b="")=>{let F=ke(U);F.textContent=k,F.className="msg "+b},l=()=>{let U=i.profile,k=yc(U.stats.xp||0);ke("chip-name").textContent=i.loggedIn?U.username:`${i.name} (convidado)`,ke("chip-lvl").textContent=`NV ${k.level}`,ke("chip-dot").className="dot "+(i.loggedIn?"on":"")},c=()=>{l();let U=i.server;ke("srv-dot").className="dot "+(U||i.caps?"on":"off"),ke("srv-status").textContent=U?`Servidor online: ${U}`:i.caps?"P\xE1gina do Claude: perfil salvo na sua conta Claude":"Servidor offline \u2014 jogando como convidado (dados salvos s\xF3 neste aparelho)",document.activeElement!==ke("srv-url")&&(ke("srv-url").value=xc.get("server",""));let k=!U&&(i.caps||i.mode==="claude");ke("acc-tabs").style.display=k?"none":"",ke("acc-pass-f").style.display=k?"none":"",ke("acc-pass2-f").style.display=!k&&a==="register"?"":"none",ke("acc-user-l").textContent=k?"CODINOME":"USU\xC1RIO",ke("acc-submit").textContent=k?"CRIAR PERFIL":a==="login"?"ENTRAR":"CRIAR CONTA",ke("acc-pass").autocomplete=a==="login"?"current-password":"new-password",ke("acc-hint").textContent=k?"Sua identidade vem da sua conta Claude: escolha um codinome e suas estat\xEDsticas ficam salvas.":U?a==="login"?"Entre para salvar abates, vit\xF3rias e XP no banco de dados do servidor.":"Usu\xE1rio de 3 a 20 caracteres; senha com pelo menos 6. A senha \xE9 guardada com hash (scrypt) \u2014 nunca em texto puro.":"Para criar conta e jogar pela Internet, rode o servidor (npm start) e informe o endere\xE7o acima. Sem servidor, seu progresso fica salvo localmente.",document.querySelectorAll("#acc-tabs button").forEach(he=>he.classList.toggle("on",he.dataset.tab===a));let b=i.loggedIn;ke("acc-forms").style.display=b?"none":"",ke("acc-profile").style.display="flex";let F=i.profile,H=F.stats,O=yc(H.xp||0);ke("pf-name").textContent=F.username,ke("pf-rank").textContent=`${O.name.toUpperCase()} \xB7 N\xCDVEL ${O.level}`+(b?"":" \xB7 CONVIDADO"),ke("pf-xp").style.width=Math.min(100,(H.xp-O.cur)/Math.max(1,O.next-O.cur)*100)+"%",ke("pf-xpt").textContent=`${H.xp} XP \xB7 pr\xF3ximo n\xEDvel em ${O.next-H.xp} XP`,ke("acc-logout").style.display=b&&i.mode==="server"?"":"none";let Z=H.deaths?(H.kills/H.deaths).toFixed(2):H.kills.toFixed(2),se=H.matches?Math.round(H.wins/H.matches*100)+"%":"\u2014",pe=[[H.matches,"Partidas"],[H.wins,"Vit\xF3rias"],[se,"Taxa de vit\xF3ria"],[Z,"K/D"],[H.kills,"Abates"],[H.deaths,"Mortes"],[H.headshots,"Tiros na cabe\xE7a"],[H.rescues,"Resgates"],[o0(H.favorite),"Operador favorito"]];ke("pf-stats").replaceChildren(...pe.map(([he,Ce])=>{let Te=Xt("div");return Te.append(Xt("b","",String(he)),Xt("span","",Ce)),Te}));let le=F.recent||[];ke("pf-recent").replaceChildren(...le.length?le.map(he=>{let Ce=Xt("div","li "+(he.won?"win":"loss"));return Ce.append(Xt("b","",he.won?"VIT\xD3RIA":"DERROTA"),Xt("span","",`${o0(he.operator)} \xB7 ${he.side==="atk"?"Ataque":"Defesa"} \xB7 ${he.score} \xB7 ${he.kills}/${he.deaths}`),Xt("small","",`${he.mode==="online"?"online":"bots"} \xB7 ${new Date(he.played_at).toLocaleDateString()}`)),Ce}):[Xt("div","note","Nenhuma partida registrada ainda.")])},h=async()=>{try{let U=await i.leaderboard();ke("leaderboard").replaceChildren(...U.length?U.map((k,b)=>{let F=Xt("div","li");return F.append(Xt("b","",`${b+1}. ${k.username}`),Xt("span","note",`NV ${yc(k.xp).level} \xB7 ${k.wins}V \xB7 ${k.kills} abates`),Xt("small","",`${k.xp} XP`)),F}):[Xt("div","note","Ranking vazio \u2014 jogue uma partida logado para aparecer aqui.")])}catch{ke("leaderboard").replaceChildren(Xt("div","note",i.server||i.caps?"N\xE3o foi poss\xEDvel carregar o ranking.":"O ranking global precisa do servidor online."))}};i.on(c);let u=i.init().then(c).catch(()=>{});l();let d=()=>{t.init(),t.play("ui"),n("account"),r.setMode("account"),c(),h()};ke("btn-account").onclick=d,ke("acct-chip").onclick=d,ke("acc-close").onclick=()=>{t.play("ui"),r.toMenu()},document.querySelectorAll("#acc-tabs button").forEach(U=>U.onclick=()=>{a=U.dataset.tab,o("acc-msg",""),c()}),ke("srv-connect").onclick=async()=>{ke("srv-status").textContent="Conectando\u2026";let U=await i.setServer(ke("srv-url").value);c(),h(),o("acc-msg",U?"Servidor conectado.":"N\xE3o foi poss\xEDvel alcan\xE7ar o servidor nesse endere\xE7o.",U?"ok":"err")},ke("acc-form").onsubmit=async U=>{U.preventDefault();let k=ke("acc-user").value.trim(),b=ke("acc-pass").value,F=ke("acc-pass2").value,H=!i.server&&i.caps;if(!H&&a==="register"&&b!==F){o("acc-msg","As senhas n\xE3o conferem","err");return}ke("acc-submit").disabled=!0,o("acc-msg","Aguarde\u2026");try{H||a==="register"?await i.register(k,b):await i.login(k,b),ke("acc-pass").value=ke("acc-pass2").value="",o("acc-msg","Bem-vindo, "+i.name+"!","ok"),t.play("uiBig"),h()}catch(O){o("acc-msg",O.message||"Falha","err")}ke("acc-submit").disabled=!1},ke("acc-logout").onclick=async()=>{await i.logout(),o("acc-msg","Voc\xEA saiu da conta."),c()},s.report=async U=>{let k=await i.report(U);ke("end-xp").textContent=`+${k} XP`+(i.loggedIn?` \xB7 salvo em ${i.mode==="server"?"sua conta":"seu perfil"}`:" \xB7 progresso de convidado (entre numa conta para salvar online)")};let f=null,m=null,x={team:"atk",op:null},g=xc.get("difficulty","veterano"),p=(U,k="")=>o("mp-msg",U,k),v=(U,k)=>{ke("mp-dot").className="dot "+(U?"on":"off"),ke("mp-status").textContent=k},_=()=>f&&f.isHost,M=async()=>{if(f)return f;v(!1,"Conectando\u2026"),await u,i.server||await i.detectServer();try{return f=await Qf(i),s.link=f,v(!0,f.kind==="ws"?`Conectado ao servidor ${i.server}`:"Conectado \xE0s salas desta p\xE1gina (quem abrir o mesmo link pode entrar)"),f.on("rooms",w),f.on("joined",P),f.on("error",U=>{p(U,"err"),o("lb-msg",U,"err")}),f.on("closed",U=>C(U)),f.on("disconnect",()=>{v(!1,"Desconectado"),f=null,s.link=null}),f.on("peerJoin",()=>{}),f.on("peerLeft",U=>N(U)),f.on("msg",(U,k)=>R(U,k)),f.list(),f}catch(U){return f=null,v(!1,"Sem servidor multiplayer"),p(i.server?U.message:"Para jogar online, rode o servidor do jogo (npm start) e informe o endere\xE7o em CONTA, ou abra a vers\xE3o publicada no Claude.","err"),null}},w=U=>{ke("mp-rooms").replaceChildren(...U&&U.length?U.map(b=>{let F=Xt("button","li");return F.append(Xt("b","",b.name),Xt("span","note",`${b.hostName?"por "+b.hostName+" \xB7 ":""}${b.code}`),Xt("small","",b.started?"EM JOGO":`${b.players}/${b.max}`)),F.disabled=b.started,F.onclick=async()=>{let H=await M();H&&(p("Entrando\u2026"),H.join(b.code))},F}):[Xt("div","note",f?"Nenhuma sala aberta. Crie uma!":"Conecte-se para ver as salas.")])};ke("btn-mp").onclick=async()=>{t.init(),t.play("uiBig"),n("mp"),r.setMode("mp"),ke("mp-name").value=i.name,ke("mp-name").disabled=i.loggedIn,ke("mp-room").value=`Sala de ${i.name}`,ke("mp-help").textContent="Partidas 5\xD75: cada pessoa escolhe um operador; as vagas restantes viram bots. O criador da sala hospeda a simula\xE7\xE3o \u2014 quanto melhor a conex\xE3o dele, melhor para todos.",E();let U=await M();U&&U.list()},ke("mp-close").onclick=()=>{t.play("ui"),m&&Y(),r.toMenu()},ke("mp-refresh").onclick=async()=>{let U=await M();U&&U.list()},ke("mp-name").onchange=()=>{i.loggedIn||i.setGuestName(ke("mp-name").value.trim())},ke("mp-create").onclick=async()=>{i.loggedIn||i.setGuestName(ke("mp-name").value.trim());let U=await M();U&&(U.rename?U.rename(i.name,i.token||null):U.name=i.name,p("Criando sala\u2026"),U.create(ke("mp-room").value.trim()||`Sala de ${i.name}`))},ke("mp-join").onclick=async()=>{i.loggedIn||i.setGuestName(ke("mp-name").value.trim());let U=ke("mp-code").value.trim().toUpperCase();if(!U){p("Digite o c\xF3digo da sala","err");return}let k=await M();k&&(k.rename?k.rename(i.name,i.token||null):k.name=i.name,p("Entrando\u2026"),k.join(U))};let E=()=>{let U=!!m;ke("mp-lobby").style.display=U?"flex":"none",ke("mp-browse").style.display=U?"none":"flex",ke("mp-rooms-card").style.display=U?"none":"flex"},y=(U,k,b)=>{let F=U==="atk"?Pn:kn,H=new Set(k.filter(Z=>Z.id!==b).map(Z=>Z.op)),O=F.find(Z=>!H.has(Z.id));return O?O.id:null},S=()=>{_()&&(f.send({k:"lobby",players:m.players,diff:g,name:m.name,code:m.code}),f.info({players:m.players.length,started:!!m.started}),q())},P=U=>{p(""),m={code:U.code,name:U.name,host:U.host,players:[],started:!1},f.isHost?(x={team:"atk",op:"vulto"},m.players.push({id:f.id,name:i.name,team:"atk",op:"vulto",host:!0}),S()):(f.send({k:"hi",name:i.name}),o("lb-msg","Aguardando o anfitri\xE3o\u2026")),E(),q(),t.play("radio")},C=U=>{let k=s.net;ie(),m=null,E(),p(U||"A sala foi fechada","err"),k&&r.getMode()!=="mp"&&(r.abortMatch(U||"A sala foi fechada"),n("mp"),r.setMode("mp")),f&&f.list()},N=U=>{if(!(!_()||!m)){if(m.players=m.players.filter(k=>k.id!==U),s.net){let k=e.agents&&e.agents.find(b=>b.remote===U||b.homeRemote===U);for(let b of e.agents||[])(b.remote===U||b.homeRemote===U)&&(b.remote=null,b.homeRemote=null,b.homeHuman=!1,b.human=!1,b.pname=null);k&&e.radio(null,`${k.pname||"Um jogador"} saiu \u2014 um bot assumiu ${k.op.name}`),s.net.inputs.delete(U)}S()}},R=(U,k)=>{if(!(!k||typeof k!="object"||!m)){if(_()){if(k.k==="hi"){if(m.started){f.send({k:"busy"},U);return}if(m.players.length>=10){f.send({k:"full"},U);return}if(m.players.some(O=>O.id===U))return;let b=m.players.filter(O=>O.team==="atk").length,F=b<=m.players.length-b?"atk":"def",H=y(F,m.players)||y(F==="atk"?"def":"atk",m.players);m.players.push({id:U,name:String(k.name||"Convidado").slice(0,20),team:Pn.some(O=>O.id===H)?"atk":"def",op:H}),S(),e.toast&&t.play("radio")}else if(k.k==="pick"){let b=m.players.find(F=>F.id===U);if(!b||m.started)return;z(b,k.team,k.op),S()}return}if(U===f.hostId)if(k.k==="lobby"&&Array.isArray(k.players)){m.players=k.players.filter(F=>F&&typeof F.id=="string").slice(0,10).map(F=>({id:F.id,name:String(F.name||"?").slice(0,20),team:F.team==="def"?"def":"atk",op:String(F.op||""),host:!!F.host})),m.name=String(k.name||m.name).slice(0,32),m.code=String(k.code||m.code).slice(0,8),g=["recruta","veterano","elite"].includes(k.diff)?k.diff:"veterano";let b=m.players.find(F=>F.id===f.id);b&&(x={team:b.team,op:b.op}),o("lb-msg",""),q()}else k.k==="busy"||k.k==="full"?(C(k.k==="busy"?"Partida j\xE1 em andamento nessa sala":"Sala cheia"),f&&f.leave()):k.k==="start"&&Array.isArray(k.roster)&&B(k.roster,k.diff,!1)}},z=(U,k,b)=>{k=k==="def"?"def":"atk",(k==="atk"?Pn:kn).some(H=>H.id===b)||(b=y(k,m.players,U.id)),!(!b||m.players.some(H=>H.id!==U.id&&H.op===b))&&(m.players.filter(H=>H.id!==U.id&&H.team===k).length>=5||(U.team=k,U.op=b))},I=(U,k)=>{if(m)if(t.play("ui"),_()){let b=m.players.find(F=>F.id===f.id);z(b,U,k),x={team:b.team,op:b.op},S()}else x={team:U,op:k},f.send({k:"pick",team:U,op:k}),q()},q=()=>{if(!m)return;ke("lb-name").textContent=(m.name||"SALA").toUpperCase()+(_()?" \xB7 VOC\xCA \xC9 O ANFITRI\xC3O":""),ke("lb-code").textContent=m.code;for(let k of["atk","def"]){let b=k==="atk"?Pn:kn;ke("lb-"+k).replaceChildren(...b.map(F=>{let H=m.players.find(Z=>Z.op===F.id),O=Xt("div","pslot"+(H?"":" bot")+(H&&f&&H.id===f.id?" me":""));return O.style.setProperty("--c",a0(F.color)),O.append(Xt("b","",F.name),Xt("span","",H?H.name+(H.host?" \u2605":""):"BOT")),O}))}document.querySelectorAll("#lb-side button").forEach(k=>{k.classList.toggle("on",k.dataset.side===x.team),k.onclick=()=>I(k.dataset.side,y(k.dataset.side,m.players,f.id))}),document.querySelectorAll("#lb-diff button").forEach(k=>{k.classList.toggle("on",k.dataset.diff===g),k.disabled=!_(),k.onclick=()=>{g=k.dataset.diff,xc.set("difficulty",g),S()}});let U=x.team==="atk"?Pn:kn;ke("lb-ops").replaceChildren(...U.map(k=>{let b=Xt("button",k.id===x.op?"on":"",k.name);b.style.setProperty("--c",a0(k.color));let F=m.players.find(H=>H.op===k.id);return b.disabled=!!F&&F.id!==f.id,b.title=k.role,b.onclick=()=>I(x.team,k.id),b})),ke("lb-start").style.display=_()?"":"none",ke("lb-start").disabled=!_()||m.started,_()||o("lb-msg",m.started?"Partida em andamento\u2026":"Aguardando o anfitri\xE3o iniciar a partida\u2026")};ke("lb-leave").onclick=()=>Y();let Y=()=>{ie(),f&&f.leave(),m=null,E(),f&&f.list()};ke("lb-start").onclick=()=>{if(!_()||!m)return;let U=m.players.filter(k=>k.op).map(k=>({id:k.id,name:k.name,op:k.op}));m.started=!0,f.send({k:"start",roster:U,diff:g}),S(),B(U,g,!0)};let B=(U,k,b)=>{let F=U.find(O=>O.id===f.id);if(!F){o("lb-msg","Voc\xEA n\xE3o est\xE1 no elenco desta partida","err");return}ie(),m.started=!0;let H=Pn.some(O=>O.id===F.op)?"atk":"def";s.net=new Mc(e,{role:b?"host":"client",link:f,roster:U,me:f.id}),e.newMatch(H,F.op,["recruta","veterano","elite"].includes(k)?k:"veterano",O=>r0(O,U,f.id,b?"host":"client")),r.enterPlay("online")},ie=()=>{s.net&&(s.net.dispose(),s.net=null)};return s.backToLobby=()=>{ie(),m&&(m.started=!1,_()&&S()),n("mp"),r.setMode("mp"),E(),q()},s.leaveMatch=()=>{_(),Y()},s.inRoom=()=>!!m,s}var fu=r=>document.getElementById(r),Mr=typeof matchMedia<"u"&&(matchMedia("(pointer: coarse)").matches||"ontouchstart"in window)&&!matchMedia("(pointer: fine)").matches,c0=[["t-fire","FOGO","fire","fire"],["t-fire2","FOGO","fire2","fire"],["t-ads","MIRA","ads","ads"],["t-reload","R","reload","KeyR"],["t-crouch","AGACH.","crouch","toggle:KeyC"],["t-jump","CORRER","sprint","toggle:ShiftLeft"],["t-ability","HAB.","ability","KeyF"],["t-gadget","GRAN.","gadget","KeyG"],["t-swap","\u21C4","swap","swap"],["t-melee","FACA","melee","KeyV"],["t-interact","REF\xC9M","interact","hold:KeyX"],["t-bandage","\u271A","bandage","KeyH"],["t-leanl","\u25C0","leanl","hold:KeyQ"],["t-leanr","\u25B6","leanr","hold:KeyE"],["t-cmd","COMANDO","cmd","KeyT"],["t-light","\u2600","light","KeyL"],["t-score","PLACAR","score","score"],["t-pause","II","pause","pause"],["t-takeover","ASSUMIR OPERADOR","takeover","Space"]];function h0({game:r,canvas:e,sound:t,getMode:n,pause:i}){if(!Mr)return;document.body.classList.add("touch");let s=document.createElement("div");s.id="touch",s.innerHTML='<div id="t-stick"><i></i></div>';for(let[y,S,P]of c0){let C=document.createElement("button");C.id=y,C.className="tb "+P,C.textContent=S,C.type="button",C.setAttribute("aria-label",S),s.append(C)}document.body.append(s);let a=y=>{try{navigator.vibrate&&navigator.vibrate(y)}catch{}},o=fu("t-stick"),l=o.querySelector("i"),c=null,h=0,u=0,d=60,f=(y,S)=>{let P=Math.hypot(y,S),C=P>d?d/P:1;y*=C,S*=C,l.style.transform=`translate(${y}px, ${S}px)`;let N=y/d,R=S/d;r.keys.KeyW=R<-.3,r.keys.KeyS=R>.3,r.keys.KeyA=N<-.3,r.keys.KeyD=N>.3,x||(r.keys.ShiftLeft=R<-.92&&P>=d),r.touchMove={x:N,y:R}},m=new Map,x=!1,g=()=>2.2*(r.settings.touchSens||1),p=y=>{if(n()!=="play")return;let S=y.target;S.closest&&S.closest(".tb")||r.cmd.on||(y.clientX<innerWidth*.4&&c===null?(c=y.pointerId,h=y.clientX,u=y.clientY,o.style.left=h-70+"px",o.style.top=u-70+"px",o.classList.add("on"),f(0,0)):m.set(y.pointerId,{x:y.clientX,y:y.clientY}),y.preventDefault())},v=y=>{if(y.pointerId===c){f(y.clientX-h,y.clientY-u),y.preventDefault();return}let S=m.get(y.pointerId);S&&(r.mouse.dx+=(y.clientX-S.x)*g(),r.mouse.dy+=(y.clientY-S.y)*g(),S.x=y.clientX,S.y=y.clientY,y.preventDefault())},_=y=>{y.pointerId===c&&(c=null,f(0,0),o.classList.remove("on"),r.touchMove=null),m.delete(y.pointerId)};e.addEventListener("pointerdown",p,{passive:!1}),addEventListener("pointermove",v,{passive:!1}),addEventListener("pointerup",_),addEventListener("pointercancel",_);let M=new Set;for(let[y,,,S]of c0){let P=fu(y),C=null,N=0,R=0;P.addEventListener("pointerdown",I=>{if(I.preventDefault(),I.stopPropagation(),n()==="play")if(t.init(),P.classList.add("down"),P.setPointerCapture&&P.setPointerCapture(I.pointerId),S==="fire")r.mouse.left=!0,r.mouse.pressed=!0,C=I.pointerId,N=I.clientX,R=I.clientY,a(8);else if(S==="ads")r.mouse.right=!r.mouse.right,P.classList.toggle("on",r.mouse.right);else if(S==="swap")r.onWheel(30);else if(S==="score")document.getElementById("scoreboard").classList.toggle("show");else if(S==="pause")i();else if(S.startsWith("toggle:")){let q=S.slice(7),Y=!M.has(q);Y?M.add(q):M.delete(q),r.keys[q]=Y,P.classList.toggle("on",Y),q==="ShiftLeft"&&(x=Y)}else S.startsWith("hold:")?r.keys[S.slice(5)]=!0:(r.keys[S]=!0,r.onKey(S),setTimeout(()=>{r.keys[S]=!1},80),a(12))}),P.addEventListener("pointermove",I=>{C===I.pointerId&&(r.mouse.dx+=(I.clientX-N)*g(),r.mouse.dy+=(I.clientY-R)*g(),N=I.clientX,R=I.clientY)});let z=I=>{P.classList.remove("down"),S==="fire"?(r.mouse.left=!1,C=null):S.startsWith("hold:")&&(r.keys[S.slice(5)]=!1)};P.addEventListener("pointerup",z),P.addEventListener("pointercancel",z)}let w=null;e.addEventListener("pointerdown",y=>{n()==="play"&&r.cmd.on&&(w={x:y.clientX,y:y.clientY,moved:0,id:y.pointerId})}),addEventListener("pointermove",y=>{if(!w||w.id!==y.pointerId||!r.cmd.on)return;let S=y.clientX-w.x,P=y.clientY-w.y;w.moved+=Math.abs(S)+Math.abs(P),r.cmd.pan.x-=S*r.cmd.zoom/innerHeight*1.2,r.cmd.pan.z-=P*r.cmd.zoom/innerHeight*1.2,w.x=y.clientX,w.y=y.clientY}),addEventListener("pointerup",y=>{!w||w.id!==y.pointerId||(w.moved<12&&r.cmd.on&&r.commandClick(y.clientX/innerWidth*2-1,-(y.clientY/innerHeight)*2+1,!1),w=null)}),setInterval(()=>{let y=r.player;if(!y||n()!=="play")return;document.body.classList.toggle("t-dead",!y.alive),document.body.classList.toggle("t-near",!!r.canInteract),document.body.classList.toggle("t-hurt",y.alive&&(y.bleed>0||y.hp<60)&&y.bandages>0);let S=fu("t-ability");S.textContent=y.pendingCharge?"DETONAR":y.op.ability.name.split(" ")[0].toUpperCase().slice(0,9)},250);let E=()=>{let y=document.documentElement;!document.fullscreenElement&&y.requestFullscreen&&y.requestFullscreen({navigationUI:"hide"}).then(()=>{try{screen.orientation.lock("landscape").catch(()=>{})}catch{}}).catch(()=>{})};document.addEventListener("pointerdown",y=>{y.target.closest&&y.target.closest("#btn-play,#btn-deploy,#lb-start,#btn-mp")&&E()},!0),r.settings.touch=!0}var rt=r=>document.getElementById(r),bi={get(r,e){try{let t=localStorage.getItem("lv_"+r);return t===null?e:JSON.parse(t)}catch{return e}},set(r,e){try{localStorage.setItem("lv_"+r,JSON.stringify(e))}catch{}}};async function Zy(){let r=($,Q)=>{rt("load-text").textContent=$,rt("load-bar").style.width=Q+"%"},e=()=>new Promise($=>requestAnimationFrame(()=>setTimeout($,0)));r("Gerando materiais procedurais\u2026",10),await e();let t=new Jl({antialias:!1,powerPreference:"high-performance"});t.setSize(innerWidth,innerHeight),t.toneMapping=ws,t.toneMappingExposure=1.05,t.outputColorSpace=Dt,t.shadowMap.enabled=!0,t.shadowMap.type=ol,rt("game").appendChild(t.domElement);let n=Pf();r("Erguendo o armaz\xE9m\u2026",35),await e();let i=new gs;i.fog=new Gr(1053724,.022);let s=new an(78,innerWidth/innerHeight,.03,400);s.rotation.order="YXZ";let a=new gs,o=new an(62,innerWidth/innerHeight,.01,10),l=new gs,c=new me(new Ft(50,32,16),new wt({side:Zt,vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 vP; void main(){ float y = vP.y; vec3 c = mix(vec3(0.05,0.045,0.04), vec3(0.03,0.04,0.07), smoothstep(-0.2,0.6,y)); c += vec3(0.25,0.14,0.06)*pow(1.-abs(y),8.); gl_FragColor = vec4(c,1.); }"}));l.add(c);let h=($,Q,_e,G,ee,ge)=>{let Ue=new me(new vt(ee,ge),new pt({color:$,side:Nt}));Ue.position.set(Q,_e,G),Ue.lookAt(0,0,0),l.add(Ue)};h(16752704,20,15,10,6,3),h(16752704,-18,14,-12,6,3),h(16719920,25,4,-20,4,2),h(2117887,-25,4,20,4,2),h(14674175,0,30,0,12,12);let d=new mr(t).fromScene(l,.04).texture;i.environment=d,i.environmentIntensity=.55,a.environment=d,a.environmentIntensity=2.2;let f=zf(n),m=$f(n),x=new ic;x.build(i,n,m),r("Acendendo as luzes e chamando a chuva\u2026",60),await e();let g=new uc(i,x,n,m),p=new dc(i,n,m,g),v=new fc,_=bi.get("quality",Mr?"low":"high"),M={sens:bi.get("sens",1),fov:bi.get("fov",78),volume:bi.get("volume",.8)},w,E=()=>{let $=Math.min(devicePixelRatio,_==="low"?.75:_==="ultra"?2:1.25);t.setPixelRatio($),t.setSize(innerWidth,innerHeight),t.shadowMap.enabled=_!=="low",i.traverse(Q=>{Q.material&&(Array.isArray(Q.material)?Q.material:[Q.material]).forEach(G=>{G.needsUpdate=!0})}),w&&w.composer.dispose(),w=Kf(t,i,s,a,o,_),w.composer.setPixelRatio($),w.composer.setSize(innerWidth,innerHeight),w.fin.uniforms.resolution.value.set(innerWidth,innerHeight),y&&(y.post=w)},y=null;E(),y=new pc({renderer:t,scene:i,camera:s,viewScene:a,viewCam:o,T:n,mats:f,wmats:m,map:x,world:g,fx:p,sound:v,post:w}),Object.assign(y.settings,M),r("Pronto",100),await e(),rt("loading").classList.add("hide"),rt("menu").classList.add("show");let S=new Fe;i.add(S);let P=new si(16777215,0,14,Math.PI/7,.5,1.2);P.position.set(22,6,31),i.add(P,P.target);let C=[],N=$=>{S.clear(),C=[],($==="atk"?Pn:kn).forEach((_e,G)=>{let ee=sc(_e,$,f,Cn);ee.root.position.set(18.5+G*1.75,0,30.2),ee.root.rotation.y=Math.PI+(G-2)*-.12,ee.cone.visible=!1,S.add(ee.root),C.push(ee)})},R="menu",z=bi.get("side","atk"),I=0,q=bi.get("difficulty","veterano"),Y=$=>{for(let Q of["menu","select","pause","endscreen","account","mp"])rt(Q).classList.toggle("show",Q===$);document.body.classList.toggle("playing",$===null),document.body.classList.toggle("menu-on",$==="menu")},B="solo",ie=()=>{let $=z==="atk"?Pn:kn;rt("ops").replaceChildren(...$.map((ee,ge)=>{let Ue=document.createElement("button");Ue.className="opc"+(ge===I?" sel":""),Ue.style.setProperty("--c","#"+ee.color.toString(16).padStart(6,"0"));let V=document.createElement("b");V.textContent=ee.name;let ot=document.createElement("small");return ot.textContent=ee.role,Ue.append(V,ot),Ue.onclick=()=>{I=ge,v.play("ui"),ie()},Ue}));let Q=$[I],_e=Cn[Q.primary],G=Cn[Q.secondary];rt("od-name").textContent=Q.name,rt("od-name").style.color="#"+Q.color.toString(16).padStart(6,"0"),rt("od-real").textContent=`${Q.real} \xB7 ${Q.origin}`,rt("od-bio").textContent=Q.bio,rt("od-ab").textContent=Q.ability.name+` (\xD7${Q.ability.charges})`,rt("od-abd").textContent=Q.ability.desc,rt("od-w1").textContent=`${_e.name} \u2014 ${_e.cal}`,rt("od-w2").textContent=`${G.name} \u2014 ${G.cal}`,rt("od-g").textContent={flash:"Flashbang \xD72",frag:"Granada de fragmenta\xE7\xE3o \xD71",smoke:"Granada de fuma\xE7a \xD72"}[Q.gadget],rt("od-speed").style.width=(Q.speed-.85)/.25*100+"%",rt("od-armor").style.width=(1.05-Q.armor)/.25*100+"%",document.querySelectorAll("#sidepick button").forEach(ee=>ee.classList.toggle("on",ee.dataset.side===z)),document.querySelectorAll("#diffpick button").forEach(ee=>ee.classList.toggle("on",ee.dataset.diff===q))};document.querySelectorAll("#sidepick button").forEach($=>$.onclick=()=>{z=$.dataset.side,bi.set("side",z),I=0,N(z),ie(),v.play("ui")}),document.querySelectorAll("#diffpick button").forEach($=>$.onclick=()=>{q=$.dataset.diff,bi.set("difficulty",q),ie(),v.play("ui")}),rt("btn-play").onclick=()=>{v.init(),v.play("uiBig"),R="select",N(z),ie(),Y("select")},rt("btn-help").onclick=()=>{rt("help").classList.toggle("show")},rt("btn-help2").onclick=()=>{rt("help").classList.toggle("show")},rt("help").onclick=()=>rt("help").classList.remove("show"),rt("btn-back").onclick=()=>{R="menu",S.clear(),Y("menu")};let U=$=>{B=$,S.clear(),P.intensity=0,rt("end-xp").textContent="",rt("btn-again").textContent=$==="online"?"VOLTAR AO LOBBY":"NOVA PARTIDA",rt("btn-quit").textContent=$==="online"?"SAIR DA PARTIDA":"ABANDONAR PARTIDA",rt("btn-resume").textContent="CONTINUAR",R="play",Y(null),le(),Mr&&y.toast("Controles de toque ativos \u2014 gire o aparelho na horizontal")};rt("btn-deploy").onclick=()=>{v.init();let $=z==="atk"?Pn:kn;y.newMatch(z,$[I].id,q),U("solo")};let k=()=>{R="menu",S.clear(),Y("menu")},b=()=>{y.running=!1,document.body.classList.remove("cmd"),x.ceilingGroup.visible=!0,y.cmd.on=!1,F()};rt("btn-resume").onclick=()=>{R="play",Y(null),le()},rt("btn-quit").onclick=()=>{b(),B==="online"?(he.leaveMatch(),R="mp",Y("mp")):(R="menu",Y("menu"))},rt("btn-again").onclick=()=>{if(F(),B==="online"){he.backToLobby();return}R="select",N(z),ie(),Y("select")};let F=()=>{if(y.agents)for(let $ of y.agents)i.remove($.parts.root);y.agents=null,y.hostageModel.root.visible=!0};y.onMatchEnd=$=>{R="end",document.exitPointerLock&&document.exitPointerLock(),document.body.classList.remove("cmd"),x.ceilingGroup.visible=!0;let Q=y.playerHome;he.report({mode:B,side:Q.team,operator:Q.op.id,won:$,score:`${y.score.atk}-${y.score.def}`,kills:Math.max(0,Q.kills),deaths:Q.deaths,headshots:Q.hs||0,rescues:y.rescues||0,roundsWon:y.score[Q.team]}),rt("end-title").textContent=$?"MISS\xC3O CUMPRIDA":"MISS\xC3O FRACASSADA",rt("end-title").className=$?"win":"lose",rt("end-score").textContent=`Ataque ${y.score.atk} \xD7 ${y.score.def} Defesa`,H(rt("end-table")),Y("endscreen")};let H=$=>{let Q=[...y.agents].sort((_e,G)=>_e.team===G.team?G.kills-_e.kills:_e.team==="atk"?-1:1);$.replaceChildren(...Q.map(_e=>{let G=document.createElement("tr");G.className=_e.team+(_e===y.player||_e===y.playerHome?" me":"");let ee=_e.shots?Math.round(_e.hits/_e.shots*100)+"%":"\u2014";for(let ge of[_e.op.name,_e.team==="atk"?"Ataque":"Defesa",_e.kills,_e.deaths,_e.isPlayer||_e===y.playerHome?ee:"\u2014",_e.alive?"vivo":"abatido"]){let Ue=document.createElement("td");Ue.textContent=ge,G.append(Ue)}return G}))},O=($,Q,_e)=>{let G=rt($),ee=rt($+"-v");G.value=M[Q],ee.textContent=_e(M[Q]),G.oninput=()=>{M[Q]=+G.value,y.settings[Q]=+G.value,ee.textContent=_e(+G.value),bi.set(Q,+G.value),Q==="volume"&&v.master&&(v.master.gain.value=+G.value)}};O("set-sens","sens",$=>$.toFixed(2)),O("set-fov","fov",$=>$+"\xB0"),O("set-volume","volume",$=>Math.round($*100)+"%");let Z=rt("set-quality");Z.value=_,Z.onchange=()=>{_=Z.value,bi.set("quality",_),E()};let se=t.domElement,pe=!1;function le(){if(Mr)return;let $=()=>{try{let Q=se.requestPointerLock();Q&&Q.catch&&Q.catch(()=>{})}catch{}};try{let Q=se.requestPointerLock({unadjustedMovement:!0});Q&&Q.catch&&Q.catch($)}catch{$()}}let he=l0({game:y,sound:v,show:Y,toMenu:k,enterPlay:U,setMode:$=>{R=$},getMode:()=>R,abortMatch:$=>{b(),y.toast($)}});h0({game:y,canvas:se,sound:v,getMode:()=>R,pause:()=>{R==="play"&&(R="paused",Y("pause"))}}),Y("menu"),y.onCommandToggle=$=>{$?(pe=!0,document.exitPointerLock()):R==="play"&&(pe=!1,le())},document.addEventListener("pointerlockchange",()=>{let $=document.pointerLockElement===se;document.body.classList.toggle("locked",$),!$&&R==="play"&&!pe&&!y.cmd.on&&(R="paused",Y("pause"))}),se.addEventListener("mousedown",$=>{if(!(R!=="play"||Mr)){if(y.cmd.on){y.commandClick($.clientX/innerWidth*2-1,-($.clientY/innerHeight)*2+1,$.button===2);return}if(document.pointerLockElement!==se&&!Ce){le();return}$.button===0&&(y.mouse.left=!0,y.mouse.pressed=!0),$.button===2&&(y.mouse.right=!0)}}),addEventListener("mouseup",$=>{$.button===0&&(y.mouse.left=!1),$.button===2&&(y.mouse.right=!1)});let Ce=!1;document.addEventListener("pointerlockerror",()=>{Ce=!0,y.toast&&R==="play"&&y.toast("Mouse livre: o navegador bloqueou a captura do cursor")}),addEventListener("mousemove",$=>{(document.pointerLockElement===se||Ce&&!y.cmd.on)&&R==="play"&&(y.mouse.dx+=$.movementX,y.mouse.dy+=$.movementY)}),addEventListener("contextmenu",$=>$.preventDefault()),addEventListener("wheel",$=>{R==="play"&&y.onWheel(Math.sign($.deltaY)*30)},{passive:!0}),addEventListener("keydown",$=>{if(R!=="play"){$.code==="Escape"&&R==="paused"&&(R="play",Y(null),le());return}if(["Tab","Space","AltLeft","KeyF","KeyH","KeyG"].includes($.code)&&$.preventDefault(),$.code==="Tab"&&(H(rt("sb-table")),rt("scoreboard").classList.add("show")),$.code==="Escape"&&y.cmd.on){y.toggleCommand(!1);return}y.keys[$.code]=!0,$.repeat||y.onKey($.code)}),addEventListener("keyup",$=>{y.keys[$.code]=!1,$.code==="Tab"&&rt("scoreboard").classList.remove("show")}),addEventListener("blur",()=>{y.keys={},y.mouse.left=y.mouse.right=!1}),document.querySelectorAll("#cmdmodes button").forEach($=>$.onclick=Q=>{Q.stopPropagation();let _e=$.dataset.mode;if(_e==="hold")y.issueOrder({type:"hold"});else if(_e==="follow")y.issueOrder({type:"follow"});else if(_e==="all"){y.cmd.sel.clear();for(let G of y.squad())y.cmd.sel.add(G)}else y.cmd.mode=_e;y.renderSquad(),v.play("ui")}),rt("cmd-exit").onclick=$=>{$.stopPropagation(),y.toggleCommand(!1)},addEventListener("resize",()=>{s.aspect=o.aspect=innerWidth/innerHeight,s.updateProjectionMatrix(),o.updateProjectionMatrix(),t.setSize(innerWidth,innerHeight),w.composer.setSize(innerWidth,innerHeight),w.fin.uniforms.resolution.value.set(innerWidth,innerHeight)});let Te=performance.now(),ze=0,tt=0,oe=0,ye=new L;function ve($){requestAnimationFrame(ve);let Q=Math.min(.1,($-Te)/1e3);if(Te=$,ze+=Q,tt+=Q,oe++,tt>.5&&(rt("fps").textContent=Math.round(oe/tt)+" fps",tt=0,oe=0),R==="play"||R==="paused"&&y.net&&y.running)y.update(Q);else{if(R==="select"){let _e=18.5+I*1.75;ye.set(_e+.4,1.55,33),s.position.lerp(ye,Math.min(1,Q*3)),s.fov+=(38-s.fov)*Math.min(1,Q*3),s.updateProjectionMatrix(),s.lookAt(_e,1.25,30.2),P.position.set(_e,5.5,32.5),P.target.position.set(_e,.8,30.2),P.intensity=45,C.forEach((G,ee)=>{rc(G,{crouchT:0,speedNow:0,walkPhase:0,leanT:0,sprinting:!1,pitch:ee===I?.05:-.5,reloadT:0},Q),G.root.rotation.y+=((ee===I?Math.PI+Math.sin(ze*.6)*.35:Math.PI+(ee-I)*-.25)-G.root.rotation.y)*Math.min(1,Q*4),G.xray.visible=!1})}else if(R==="menu"||R==="end"){P.intensity=0;let _e=Math.sin(ze*.045);s.position.set(24+_e*9,1.45+Math.sin(ze*.21)*.08,31.6-Math.abs(_e)*1.2),s.fov=50,s.updateProjectionMatrix(),s.lookAt(22+_e*3.5,2.4,22)}R!=="paused"&&(p.update(Q,s),g.update(Q,ze,s.position)),y.vm.visible=!1,w.fin.uniforms.time.value=ze,w.fin.uniforms.command.value=0,w.fin.uniforms.damage.value=0,w.fin.uniforms.flash.value=0,w.fin.uniforms.suppress.value=0,w.fin.uniforms.stun.value=0}w.composer.render()}requestAnimationFrame(ve),window.__game=y}Zy().catch(r=>{console.error(r);let e=document.getElementById("load-text");e&&(e.textContent="Falha ao iniciar o WebGL: "+r.message)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
