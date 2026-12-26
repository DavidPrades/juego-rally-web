var Rd=0,hh=1,Cd=2;var Ss=1,Id=2,ur=3,ji=0,qe=1,Bn=2,bs=0,dr=1,ga=2,uh=3,dh=4,Pd=5;var Es=100,Ld=101,Dd=102,Nd=103,Ud=104,Fd=200,Od=201,Bd=202,zd=203,fh=204,ph=205,kd=206,Gd=207,Hd=208,Vd=209,Wd=210,Xd=211,qd=212,Yd=213,$d=214,Eo=0,wo=1,To=2,Qs=3,Ao=4,Ro=5,Co=6,Io=7,ol=0,Zd=1,Jd=2,di=0,mh=1,gh=2,xh=3,xa=4,_h=5,vh=6,yh=7;var Mh=300,Di=301,Qi=302,_a=303,va=304,tr=1e3,si=1001,Po=1002,Fe=1003,ll=1004;var Sh=1005;var fn=1006,Kd=1007;var ws=1008;var yn=1009,bh=1010,Eh=1011,fr=1012,cl=1013,Zn=1014,Tn=1015,Jn=1016,hl=1017,ul=1018,Ts=1020,wh=35902,Th=35899,Ah=1021,Rh=1022,Kn=1023,ai=1026,fi=1027,dl=1028,fl=1029,ts=1030,pl=1031;var ml=1033,ya=33776,Ma=33777,Sa=33778,ba=33779,gl=35840,xl=35841,_l=35842,vl=35843,yl=36196,Ml=37492,Sl=37496,bl=37488,El=37489,Ea=37490,wl=37491,Tl=37808,Al=37809,Rl=37810,Cl=37811,Il=37812,Pl=37813,Ll=37814,Dl=37815,Nl=37816,Ul=37817,Fl=37818,Ol=37819,Bl=37820,zl=37821,kl=36492,Gl=36494,Hl=36495,Vl=36283,Wl=36284,wa=36285,Xl=36286;var zr=2300,Lo=2301,So=2302,eh=2303,nh=2400,ih=2401,sh=2402;var jd=3200;var Ta=0,Qd=1,Ni="",Ge="srgb",kr="srgb-linear",Gr="linear",Me="srgb";var bo=7680;var tf=519,ef=512,nf=513,sf=514,Ch=515,rf=516,af=517,Ih=518,Ph=519,of=35044;var Lh="300 es",Nn=2e3,er=2001;function jp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Qp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Qp.Float16Array=Float16Array);function tm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lf(){let i=Hr("canvas");return i.style.display="block",i}var Xu={},nr=null;function Dh(...i){let t="THREE."+i.shift();nr?nr("log",t,...i):console.log(t,...i)}function cf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xt(...i){i=cf(i);let t="THREE."+i.shift();if(nr)nr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function $t(...i){i=cf(i);let t="THREE."+i.shift();if(nr)nr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ri(...i){let t=i.join(" ");t in Xu||(Xu[t]=!0,Xt(...i))}function hf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var uf={[Eo]:Eo,[To]:Co,[Ao]:Ao,[Qs]:Ro,[wo]:wo,[Co]:To,[Io]:Io,[Ro]:Qs},oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ac=Math.PI/180,Vr=180/Math.PI;function Aa(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function em(i,t){return(i%t+t)%t}function Rc(i,t,e){return(1-e)*i+e*t}function ql(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Nh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function nm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Nh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function im(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Nh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ot=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],m=r[a+1],g=r[a+2],y=r[a+3];if(d!==y||l!==u||c!==m||h!==g){let x=l*u+c*m+h*g+d*y;x<0&&(u=-u,m=-m,g=-g,y=-y,x=-x);let f=1-o;if(x<.9995){let v=Math.acos(x),w=Math.sin(v);f=Math.sin(f*v)/w,o=Math.sin(o*v)/w,l=l*f+u*o,c=c*f+m*o,h=h*f+g*o,d=d*f+y*o}else{l=l*f+u*o,c=c*f+m*o,h=h*f+g*o,d=d*f+y*o;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],m=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*m-c*u,t[e+1]=l*g+h*u+c*d-o*m,t[e+2]=c*g+h*m+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*m*g,this._y=c*m*d-u*h*g,this._z=c*h*g+u*m*d,this._w=c*h*d-u*m*g;break;case"YXZ":this._x=u*h*d+c*m*g,this._y=c*m*d-u*h*g,this._z=c*h*g-u*m*d,this._w=c*h*d+u*m*g;break;case"ZXY":this._x=u*h*d-c*m*g,this._y=c*m*d+u*h*g,this._z=c*h*g+u*m*d,this._w=c*h*d-u*m*g;break;case"ZYX":this._x=u*h*d-c*m*g,this._y=c*m*d+u*h*g,this._z=c*h*g-u*m*d,this._w=c*h*d+u*m*g;break;case"YZX":this._x=u*h*d+c*m*g,this._y=c*m*d+u*h*g,this._z=c*h*g-u*m*d,this._w=c*h*d-u*m*g;break;case"XZY":this._x=u*h*d-c*m*g,this._y=c*m*d-u*h*g,this._z=c*h*g+u*m*d,this._w=c*h*d+u*m*g;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Cc.copy(this).projectOnVector(t),this.sub(Cc)}reflect(t){return this.sub(Cc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cc=new O,qu=new vn,Jt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],m=n[5],g=n[8],y=s[0],x=s[3],f=s[6],v=s[1],w=s[4],M=s[7],b=s[2],_=s[5],p=s[8];return r[0]=a*y+o*v+l*b,r[3]=a*x+o*w+l*_,r[6]=a*f+o*M+l*p,r[1]=c*y+h*v+d*b,r[4]=c*x+h*w+d*_,r[7]=c*f+h*M+d*p,r[2]=u*y+m*v+g*b,r[5]=u*x+m*w+g*_,r[8]=u*f+m*M+g*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,m=c*r-a*l,g=e*d+n*u+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=d*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=m*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ri("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ic.makeScale(t,e)),this}rotate(t){return ri("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ic.makeRotation(-t)),this}translate(t,e){return ri("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ic.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ic=new Jt,Yu=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$u=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sm(){let i={enabled:!0,workingColorSpace:kr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Me&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Me&&(s.r=js(s.r),s.g=js(s.g),s.b=js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ni?Gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[kr]:{primaries:t,whitePoint:n,transfer:Gr,toXYZ:Yu,fromXYZ:$u,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:Yu,fromXYZ:$u,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),i}var ce=sm();function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Bs,Do=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Bs===void 0&&(Bs=Hr("canvas")),Bs.width=t.width,Bs.height=t.height;let s=Bs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Bs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Hr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ai(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ai(e[n]/255)*255):e[n]=Ai(e[n]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rm=0,ir=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Aa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Pc(s[a].image)):r.push(Pc(s[a]))}else r=Pc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Pc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Do.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var am=0,Lc=new O,pn=class i extends oi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=si,s=si,r=fn,a=ws,o=Kn,l=yn,c=i.DEFAULT_ANISOTROPY,h=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Aa(),this.name="",this.source=new ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lc).x}get height(){return this.source.getSize(Lc).y}get depth(){return this.source.getSize(Lc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case tr:t.x=t.x-Math.floor(t.x);break;case si:t.x=t.x<0?0:1;break;case Po:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case tr:t.y=t.y-Math.floor(t.y);break;case si:t.y=t.y<0?0:1;break;case Po:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Mh;pn.DEFAULT_ANISOTROPY=1;var Ie=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],m=l[5],g=l[9],y=l[2],x=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(g-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(g+x)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,M=(m+1)/2,b=(f+1)/2,_=(h+u)/4,p=(d+y)/4,S=(g+x)/4;return w>M&&w>b?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=_/n,r=p/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=_/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=p/r,s=S/r),this.set(n,s,r,e),this}let v=Math.sqrt((x-g)*(x-g)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(x-g)/v,this.y=(d-y)/v,this.z=(u-h)/v,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},No=class extends oi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ir(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends No{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Wr=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Uo=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ue=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,d,u,m,g,y,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,m,g,y,x)}set(t,e,n,s,r,a,o,l,c,h,d,u,m,g,y,x){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=m,f[7]=g,f[11]=y,f[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/zs.setFromMatrixColumn(t,0).length(),r=1/zs.setFromMatrixColumn(t,1).length(),a=1/zs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,m=a*d,g=o*h,y=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=m+g*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=g+m*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,m=l*d,g=c*h,y=c*d;e[0]=u+y*o,e[4]=g*o-m,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=m*o-g,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,m=l*d,g=c*h,y=c*d;e[0]=u-y*o,e[4]=-a*d,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,m=a*d,g=o*h,y=o*d;e[0]=l*h,e[4]=g*c-m,e[8]=u*c+y,e[1]=l*d,e[5]=y*c+u,e[9]=m*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,m=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=y-u*d,e[8]=g*d+m,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*d+g,e[10]=u-y*d}else if(t.order==="XZY"){let u=a*l,m=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+y,e[5]=a*h,e[9]=m*d-g,e[2]=g*d-m,e[6]=o*h,e[10]=y*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(om,t,lm)}lookAt(t,e,n){let s=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Vi.crossVectors(n,Sn),Vi.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Vi.crossVectors(n,Sn)),Vi.normalize(),Xa.crossVectors(Sn,Vi),s[0]=Vi.x,s[4]=Xa.x,s[8]=Sn.x,s[1]=Vi.y,s[5]=Xa.y,s[9]=Sn.y,s[2]=Vi.z,s[6]=Xa.z,s[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],m=n[13],g=n[2],y=n[6],x=n[10],f=n[14],v=n[3],w=n[7],M=n[11],b=n[15],_=s[0],p=s[4],S=s[8],L=s[12],T=s[1],U=s[5],D=s[9],I=s[13],B=s[2],V=s[6],j=s[10],$=s[14],lt=s[3],q=s[7],k=s[11],Et=s[15];return r[0]=a*_+o*T+l*B+c*lt,r[4]=a*p+o*U+l*V+c*q,r[8]=a*S+o*D+l*j+c*k,r[12]=a*L+o*I+l*$+c*Et,r[1]=h*_+d*T+u*B+m*lt,r[5]=h*p+d*U+u*V+m*q,r[9]=h*S+d*D+u*j+m*k,r[13]=h*L+d*I+u*$+m*Et,r[2]=g*_+y*T+x*B+f*lt,r[6]=g*p+y*U+x*V+f*q,r[10]=g*S+y*D+x*j+f*k,r[14]=g*L+y*I+x*$+f*Et,r[3]=v*_+w*T+M*B+b*lt,r[7]=v*p+w*U+M*V+b*q,r[11]=v*S+w*D+M*j+b*k,r[15]=v*L+w*I+M*$+b*Et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],m=t[14],g=t[3],y=t[7],x=t[11],f=t[15],v=l*m-c*u,w=o*m-c*d,M=o*u-l*d,b=a*m-c*h,_=a*u-l*h,p=a*d-o*h;return e*(y*v-x*w+f*M)-n*(g*v-x*b+f*_)+s*(g*w-y*b+f*p)-r*(g*M-y*_+x*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],m=t[11],g=t[12],y=t[13],x=t[14],f=t[15],v=e*o-n*a,w=e*l-s*a,M=e*c-r*a,b=n*l-s*o,_=n*c-r*o,p=s*c-r*l,S=h*y-d*g,L=h*x-u*g,T=h*f-m*g,U=d*x-u*y,D=d*f-m*y,I=u*f-m*x,B=v*I-w*D+M*U+b*T-_*L+p*S;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/B;return t[0]=(o*I-l*D+c*U)*V,t[1]=(s*D-n*I-r*U)*V,t[2]=(y*p-x*_+f*b)*V,t[3]=(u*_-d*p-m*b)*V,t[4]=(l*T-a*I-c*L)*V,t[5]=(e*I-s*T+r*L)*V,t[6]=(x*M-g*p-f*w)*V,t[7]=(h*p-u*M+m*w)*V,t[8]=(a*D-o*T+c*S)*V,t[9]=(n*T-e*D-r*S)*V,t[10]=(g*_-y*M+f*v)*V,t[11]=(d*M-h*_-m*v)*V,t[12]=(o*L-a*U-l*S)*V,t[13]=(e*U-n*L+s*S)*V,t[14]=(y*w-g*b-x*v)*V,t[15]=(h*b-d*w+u*v)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,m=r*h,g=r*d,y=a*h,x=a*d,f=o*d,v=l*c,w=l*h,M=l*d,b=n.x,_=n.y,p=n.z;return s[0]=(1-(y+f))*b,s[1]=(m+M)*b,s[2]=(g-w)*b,s[3]=0,s[4]=(m-M)*_,s[5]=(1-(u+f))*_,s[6]=(x+v)*_,s[7]=0,s[8]=(g+w)*p,s[9]=(x-v)*p,s[10]=(1-(u+y))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=zs.set(s[0],s[1],s[2]).length(),o=zs.set(s[4],s[5],s[6]).length(),l=zs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Vn.copy(this);let c=1/a,h=1/o,d=1/l;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=d,Vn.elements[9]*=d,Vn.elements[10]*=d,e.setFromRotationMatrix(Vn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Nn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),m=(n+s)/(n-s),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===Nn)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===er)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Nn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),m=-(n+s)/(n-s),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===Nn)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===er)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},zs=new O,Vn=new ue,om=new O(0,0,0),lm=new O(1,1,1),Vi=new O,Xa=new O,Sn=new O,Zu=new ue,Ju=new vn,Un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Zu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ju.setFromEuler(this),this.setFromQuaternion(Ju,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var Xr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cm=0,Ku=new O,ks=new vn,Si=new ue,qa=new O,Ir=new O,hm=new O,um=new vn,ju=new O(1,0,0),Qu=new O(0,1,0),td=new O(0,0,1),ed={type:"added"},dm={type:"removed"},Gs={type:"childadded",child:null},Dc={type:"childremoved",child:null},Nc=!0,Uc=!0,Ke=class i extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Aa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new Un,n=new vn,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new Jt}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=Nc,this.matrixWorldAutoUpdate=Uc,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.multiply(ks),this}rotateOnWorldAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.premultiply(ks),this}rotateX(t){return this.rotateOnAxis(ju,t)}rotateY(t){return this.rotateOnAxis(Qu,t)}rotateZ(t){return this.rotateOnAxis(td,t)}translateOnAxis(t,e){return Ku.copy(t).applyQuaternion(this.quaternion),this.position.add(Ku.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ju,t)}translateY(t){return this.translateOnAxis(Qu,t)}translateZ(t){return this.translateOnAxis(td,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qa.copy(t):qa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Ir,qa,this.up):Si.lookAt(qa,Ir,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),ks.setFromRotationMatrix(Si),this.quaternion.premultiply(ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ed),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(dm),Dc.child=t,this.dispatchEvent(Dc),Dc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ed),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,t,hm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,um,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uc=t}};Ke.DEFAULT_UP=new O(0,1,0);var Xe=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},fm={type:"move"},sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let x=e.getJointPose(y,n),f=this._getHandJoint(c,y);x!==null&&(f.matrix.fromArray(x.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=x.radius),f.visible=x!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),m=.02,g=.005;c.inputState.pinching&&u>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Xe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},ps={h:0,s:0,l:0};function Fc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=em(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Fc(a,r,t+1/3),this.g=Fc(a,r,t),this.b=Fc(a,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){let n=df[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=js(t.r),this.g=js(t.g),this.b=js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return ce.workingToColorSpace(ln.copy(this),t),Math.round(ae(ln.r*255,0,255))*65536+Math.round(ae(ln.g*255,0,255))*256+Math.round(ae(ln.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(ln.copy(this),e);let n=ln.r,s=ln.g,r=ln.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=Ge){ce.workingToColorSpace(ln.copy(this),t);let e=ln.r,n=ln.g,s=ln.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Wn),this.setHSL(Wn.h+t,Wn.s+e,Wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wn),t.getHSL(ps),Wn.s===0&&(Wn.h=ps.h),ps.s===0&&(ps.h=Wn.h);let n=Rc(Wn.h,ps.h,e),s=Rc(Wn.s,ps.s,e),r=Rc(Wn.l,ps.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new Yt;Yt.NAMES=df;var qr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Yt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Yr=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Xn=new O,bi=new O,Oc=new O,Ei=new O,Hs=new O,Vs=new O,nd=new O,Bc=new O,zc=new O,kc=new O,Gc=new Ie,Hc=new Ie,Vc=new Ie,$r=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Xn.subVectors(t,e),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Xn.subVectors(s,e),bi.subVectors(n,e),Oc.subVectors(t,e);let a=Xn.dot(Xn),o=Xn.dot(bi),l=Xn.dot(Oc),c=bi.dot(bi),h=bi.dot(Oc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,m=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(a,Ei.y),l.addScaledVector(o,Ei.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Gc.setScalar(0),Hc.setScalar(0),Vc.setScalar(0),Gc.fromBufferAttribute(t,e),Hc.fromBufferAttribute(t,n),Vc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Gc,r.x),a.addScaledVector(Hc,r.y),a.addScaledVector(Vc,r.z),a}static isFrontFacing(t,e,n,s){return Xn.subVectors(n,e),bi.subVectors(t,e),Xn.cross(bi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),Xn.cross(bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Hs.subVectors(s,n),Vs.subVectors(r,n),Bc.subVectors(t,n);let l=Hs.dot(Bc),c=Vs.dot(Bc);if(l<=0&&c<=0)return e.copy(n);zc.subVectors(t,s);let h=Hs.dot(zc),d=Vs.dot(zc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Hs,a);kc.subVectors(t,r);let m=Hs.dot(kc),g=Vs.dot(kc);if(g>=0&&m<=g)return e.copy(r);let y=m*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Vs,o);let x=h*g-m*d;if(x<=0&&d-h>=0&&m-g>=0)return nd.subVectors(r,s),o=(d-h)/(d-h+(m-g)),e.copy(s).addScaledVector(nd,o);let f=1/(x+y+u);return a=y*f,o=u*f,e.copy(n).addScaledVector(Hs,a).addScaledVector(Vs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},li=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,qn):qn.fromBufferAttribute(r,a),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ya.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ya.copy(n.boundingBox)),Ya.applyMatrix4(t.matrixWorld),this.union(Ya)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Pr),$a.subVectors(this.max,Pr),Ws.subVectors(t.a,Pr),Xs.subVectors(t.b,Pr),qs.subVectors(t.c,Pr),!Wc(pm,Ws,Xs,qs,$a)))return!1;Wi.subVectors(Xs,Ws),Xi.subVectors(qs,Xs),ms.subVectors(Ws,qs);let e=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-ms.z,ms.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,ms.z,0,-ms.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-ms.y,ms.x,0];return Wc(e,Ws,Xs,qs,$a)?(Za.crossVectors(Wi,Xi),e=[Za.x,Za.y,Za.z],Wc(e,Ws,Xs,qs,$a)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},wi=[new O,new O,new O,new O,new O,new O,new O,new O],qn=new O,Ya=new li,Ws=new O,Xs=new O,qs=new O,Wi=new O,Xi=new O,ms=new O,Pr=new O,$a=new O,Za=new O,gs=new O,pm=[1,0,0,0,1,0,0,0,1];function Wc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){gs.fromArray(i,r);let o=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),l=t.dot(gs),c=e.dot(gs),h=n.dot(gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var He=new O,Ja=new Ot,mm=0,tn=class extends oi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=of,this.updateRanges=[],this.gpuType=Tn,this.version=0,this._normalizationScale=t!==void 0?Nh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ja.fromBufferAttribute(this,e),Ja.applyMatrix3(t),this.setXY(e,Ja.x,Ja.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):nm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):im(t,this.array)}};var Zr=class extends tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Jr=class extends tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var jt=class extends tn{constructor(t,e,n){super(new Float32Array(t),e,n)}},gm=new li,Lr=new O,Xc=new O,ci=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):gm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lr.subVectors(t,this.center);let e=Lr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Lr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lr.copy(t.center).add(Xc)),this.expandByPoint(Lr.copy(t.center).sub(Xc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},xm=0,Dn=new ue,qc=new Ke,Ys=new O,bn=new li,Dr=new li,ni=new O,Ka=new O,ja=new O,Ue=class i extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Aa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(jp(t)?Jr:Zr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,n){return Dn.makeTranslation(t,e,n),this.applyMatrix4(Dn),this}scale(t,e,n){return Dn.makeScale(t,e,n),this.applyMatrix4(Dn),this}lookAt(t){return qc.lookAt(t),qc.updateMatrix(),this.applyMatrix4(qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new jt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ka.addVectors(this.boundingBox.min,bn.min),ja.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Ka),this.boundingBox.expandByPoint(ja)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Dr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ka.addVectors(bn.min,Dr.min),ja.addVectors(bn.max,Dr.max),bn.expandByPoint(Ka),bn.expandByPoint(ja)):(bn.expandByPoint(Dr.min),bn.expandByPoint(Dr.max))}bn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ni.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ni));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ni.fromBufferAttribute(o,c),l&&(Ys.fromBufferAttribute(t,c),ni.add(Ys)),s=Math.max(s,n.distanceToSquared(ni))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new O,l[L]=new O;let h=new O,d=new O,u=new O,m=new Ot,g=new Ot,y=new Ot,x=new O,f=new O;function v(L,T,U){c[L]=c[T]=c[U]=1,h.fromBufferAttribute(n,L),d.fromBufferAttribute(n,T),u.fromBufferAttribute(n,U),m.fromBufferAttribute(r,L),g.fromBufferAttribute(r,T),y.fromBufferAttribute(r,U),d.sub(h),u.sub(h),g.sub(m),y.sub(m);let D=1/(g.x*y.y-y.x*g.y);isFinite(D)&&(x.copy(d).multiplyScalar(y.y).addScaledVector(u,-g.y).multiplyScalar(D),f.copy(u).multiplyScalar(g.x).addScaledVector(d,-y.x).multiplyScalar(D),o[L].add(x),o[T].add(x),o[U].add(x),l[L].add(f),l[T].add(f),l[U].add(f))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,T=w.length;L<T;++L){let U=w[L],D=U.start,I=U.count;for(let B=D,V=Math.min(t.count,D+I);B<V;B+=3)v(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let M=new O,b=new O,_=new O,p=new O;function S(L){_.fromBufferAttribute(s,L),p.copy(_);let T=o[L];M.copy(T),M.sub(_.multiplyScalar(_.dot(T))).normalize(),M.lengthSq()===0&&(Math.abs(p.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(p,M).normalize()),b.crossVectors(p,T);let D=b.dot(l[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,D)}for(let L=0,T=n.count;L<T;++L)c[L]&&S(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,d=new O;if(t)for(let u=0,m=t.count;u<m;u+=3){let g=t.getX(u+0),y=t.getX(u+1),x=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,x),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,x),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ni.fromBufferAttribute(t,e),ni.normalize(),t.setXYZ(e,ni.x,ni.y,ni.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),m=0,g=0;for(let y=0,x=l.length;y<x;y++){o.isInterleavedBufferAttribute?m=l[y]*o.data.stride+o.offset:m=l[y]*h;for(let f=0;f<h;f++)u[g++]=c[m++]}return new tn(u,h,d)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],m=t(u,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let m=c[d];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,m=d.length;u<m;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Yc=new O,_m=new O,vm=new Jt,Yn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Yc.subVectors(n,e).cross(_m.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Yc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||vm.getNormalMatrix(t),s=this.coplanarPoint(Yc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ym=0,$n=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Aa(),this.name="",this.type="Material",this.blending=dr,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fh,this.blendDst=ph,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bo,this.stencilZFail=bo,this.stencilZPass=bo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Yn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ot().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ti=new O,$c=new O,Qa=new O,to=new O,rr=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ti.copy(this.origin).addScaledVector(this.direction,e),Ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){$c.copy(t).add(e).multiplyScalar(.5),Qa.copy(e).sub(t).normalize(),to.copy(this.origin).sub($c);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Qa),o=to.dot(this.direction),l=-to.dot(Qa),c=to.lengthSq(),h=Math.abs(1-a*a),d,u,m,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let y=1/h;d*=y,u*=y,m=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy($c).addScaledVector(Qa,u),m}intersectSphere(t,e){if(t.radius<0)return null;Ti.subVectors(t.center,this.origin);let n=Ti.dot(this.direction),s=Ti.dot(Ti)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ti)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,m=t.z-a.z,g=e.x-a.x,y=e.y-a.y,x=e.z-a.z,f=n.x-a.x,v=n.y-a.y,w=n.z-a.z,M=Math.abs(l),b=Math.abs(c),_=Math.abs(h),p,S,L,T,U,D,I,B,V,j,$,lt;if(M>=b&&M>=_?(L=l,D=d,V=g,lt=f,l>=0?(p=c,S=h,T=u,U=m,I=y,B=x,j=v,$=w):(p=h,S=c,T=m,U=u,I=x,B=y,j=w,$=v)):b>=_?(L=c,D=u,V=y,lt=v,c>=0?(p=h,S=l,T=m,U=d,I=x,B=g,j=w,$=f):(p=l,S=h,T=d,U=m,I=g,B=x,j=f,$=w)):(L=h,D=m,V=x,lt=w,h>=0?(p=l,S=c,T=d,U=u,I=g,B=y,j=f,$=v):(p=c,S=l,T=u,U=d,I=y,B=g,j=v,$=f)),L===0)return null;let q=p/L,k=S/L,Et=1/L,Rt=T-q*D,qt=U-k*D,nt=I-q*V,Mt=B-k*V,Dt=j-q*lt,Gt=$-k*lt,bt=Dt*Mt-Gt*nt,Wt=Rt*Gt-qt*Dt,Le=nt*qt-Mt*Rt;if(s){if(bt<0||Wt<0||Le<0)return null}else if((bt<0||Wt<0||Le<0)&&(bt>0||Wt>0||Le>0))return null;let Bt=bt+Wt+Le;if(Bt===0)return null;let Qt=Et*(bt*D+Wt*V+Le*lt);return(Bt>0?Qt<0:Qt>0)?null:this.at(Qt/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},en=class extends $n{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},id=new ue,xs=new rr,eo=new ci,sd=new O,no=new O,io=new O,so=new O,rd=new O,ad=new O,od=new O,ro=new Ot,ao=new Ot,oo=new Ot,Zc=new Ie,lo=new Ie,ld=new O,co=new O,Ae=class extends Ke{constructor(t=new Ue,e=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){lo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Zc.fromBufferAttribute(a[c],e),o?lo.addScaledVector(Zc,d):lo.addScaledVector(Zc.sub(n),d))}n.add(lo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(r),xs.copy(t.ray).recast(t.near),!(eo.containsPoint(xs.origin)===!1&&(xs.intersectSphere(eo,sd)===null||xs.origin.distanceToSquared(sd)>(t.far-t.near)**2))&&(id.copy(r).invert(),xs.copy(t.ray).applyMatrix4(id),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let x=u[g],f=a[x.materialIndex],v=Math.max(x.start,m.start),w=Math.min(o.count,Math.min(x.start+x.count,m.start+m.count));for(let M=v,b=w;M<b;M+=3){let _=o.getX(M),p=o.getX(M+1),S=o.getX(M+2);s=ho(this,f,t,n,c,h,d,_,p,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),y=Math.min(o.count,m.start+m.count);for(let x=g,f=y;x<f;x+=3){let v=o.getX(x),w=o.getX(x+1),M=o.getX(x+2);s=ho(this,a,t,n,c,h,d,v,w,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let x=u[g],f=a[x.materialIndex],v=Math.max(x.start,m.start),w=Math.min(l.count,Math.min(x.start+x.count,m.start+m.count));for(let M=v,b=w;M<b;M+=3){let _=M,p=M+1,S=M+2;s=ho(this,f,t,n,c,h,d,_,p,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),y=Math.min(l.count,m.start+m.count);for(let x=g,f=y;x<f;x+=3){let v=x,w=x+1,M=x+2;s=ho(this,a,t,n,c,h,d,v,w,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function Mm(i,t,e,n,s,r,a,o){let l;if(t.side===qe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ji,o),l===null)return null;co.copy(o),co.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(co);return c<e.near||c>e.far?null:{distance:c,point:co.clone(),object:i}}function ho(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,no),i.getVertexAttribute("position",l,io),i.getVertexAttribute("position",c,so);let h=Mm(i,t,e,n,no,io,so,ld);if(h){let d=new O;$r.getBarycoord(ld,no,io,so,d),s&&(i.getVertexAttribute("uv",o,ro),i.getVertexAttribute("uv",l,ao),i.getVertexAttribute("uv",c,oo),h.uv=new Ot().addScaledVector(ro,d.x).addScaledVector(ao,d.y).addScaledVector(oo,d.z)),r&&(i.getVertexAttribute("uv1",o,ro),i.getVertexAttribute("uv1",l,ao),i.getVertexAttribute("uv1",c,oo),h.uv1=new Ot().addScaledVector(ro,d.x).addScaledVector(ao,d.y).addScaledVector(oo,d.z)),a&&(i.getVertexAttribute("normal",o,rd),i.getVertexAttribute("normal",l,ad),i.getVertexAttribute("normal",c,od),h.normal=new O().addScaledVector(rd,d.x).addScaledVector(ad,d.y).addScaledVector(od,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new O,materialIndex:0};$r.getNormal(no,io,so,u.normal),h.face=u,h.barycoord=d}return h}var Kr=class extends pn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Fe,h=Fe,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jr=class extends tn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$s=new ue,cd=new ue,uo=[],hd=new li,Sm=new ue,Nr=new Ae,Ur=new ci,ar=class extends Ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new jr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Sm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$s),hd.copy(t.boundingBox).applyMatrix4($s),this.boundingBox.union(hd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ci),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$s),Ur.copy(t.boundingSphere).applyMatrix4($s),this.boundingSphere.union(Ur)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(n),t.ray.intersectsSphere(Ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$s),cd.multiplyMatrices(n,$s),Nr.matrixWorld=cd,Nr.raycast(t,uo);for(let a=0,o=uo.length;a<o;a++){let l=uo[a];l.instanceId=r,l.object=this,e.push(l)}uo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new jr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Kr(new Float32Array(s*this.count),s,this.count,dl,Tn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_s=new ci,bm=new Ot(.5,.5),fo=new O,Yi=class{constructor(t=new Yn,e=new Yn,n=new Yn,s=new Yn,r=new Yn,a=new Yn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],m=r[7],g=r[8],y=r[9],x=r[10],f=r[11],v=r[12],w=r[13],M=r[14],b=r[15];if(s[0].setComponents(c-a,m-h,f-g,b-v).normalize(),s[1].setComponents(c+a,m+h,f+g,b+v).normalize(),s[2].setComponents(c+o,m+d,f+y,b+w).normalize(),s[3].setComponents(c-o,m-d,f-y,b-w).normalize(),n)s[4].setComponents(l,u,x,M).normalize(),s[5].setComponents(c-l,m-u,f-x,b-M).normalize();else if(s[4].setComponents(c-l,m-u,f-x,b-M).normalize(),e===Nn)s[5].setComponents(c+l,m+u,f+x,b+M).normalize();else if(e===er)s[5].setComponents(l,u,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){_s.center.set(0,0,0);let e=bm.distanceTo(t.center);return _s.radius=.7071067811865476+e,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(fo.x=s.normal.x>0?t.max.x:t.min.x,fo.y=s.normal.y>0?t.max.y:t.min.y,fo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ud=new ue,Fo=class i{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ud.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Yi),n[s].setFromProjectionMatrix(ud,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Yi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var or=class extends $n{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Oo=new O,Bo=new O,dd=new ue,Fr=new rr,po=new ci,Jc=new O,fd=new O,zo=class extends Ke{constructor(t=new Ue,e=new or){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Oo.fromBufferAttribute(e,s-1),Bo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Oo.distanceTo(Bo);t.setAttribute("lineDistance",new jt(n,1))}else Xt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(s),po.radius+=r,t.ray.intersectsSphere(po)===!1)return;dd.copy(s).invert(),Fr.copy(t.ray).applyMatrix4(dd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let m=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=m,x=g-1;y<x;y+=c){let f=h.getX(y),v=h.getX(y+1),w=mo(this,t,Fr,l,f,v,y);w&&e.push(w)}if(this.isLineLoop){let y=h.getX(g-1),x=h.getX(m),f=mo(this,t,Fr,l,y,x,g-1);f&&e.push(f)}}else{let m=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let y=m,x=g-1;y<x;y+=c){let f=mo(this,t,Fr,l,y,y+1,y);f&&e.push(f)}if(this.isLineLoop){let y=mo(this,t,Fr,l,g-1,m,g-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function mo(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Oo.fromBufferAttribute(o,s),Bo.fromBufferAttribute(o,r),e.distanceSqToSegment(Oo,Bo,Jc,fd)>n)return;Jc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Jc);if(!(c<t.near||c>t.far))return{distance:c,point:fd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var pd=new O,md=new O,Qr=class extends zo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)pd.fromBufferAttribute(e,s),md.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+pd.distanceTo(md);t.setAttribute("lineDistance",new jt(n,1))}else Xt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var lr=class extends $n{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gd=new ue,rh=new rr,go=new ci,xo=new O,ta=class extends Ke{constructor(t=new Ue,e=new lr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(s),go.radius+=r,t.ray.intersectsSphere(go)===!1)return;gd.copy(s).invert(),rh.copy(t.ray).applyMatrix4(gd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let g=u,y=m;g<y;g++){let x=c.getX(g);xo.fromBufferAttribute(d,x),xd(xo,x,l,s,t,e,this)}}else{let u=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let g=u,y=m;g<y;g++)xo.fromBufferAttribute(d,g),xd(xo,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function xd(i,t,e,n,s,r,a){let o=rh.distanceSqToPoint(i);if(o<e){let l=new O;rh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ea=class extends pn{constructor(t=[],e=Di,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fn=class extends pn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ri=class extends pn{constructor(t,e,n=Zn,s,r,a,o=Fe,l=Fe,c,h=ai,d=1){if(h!==ai&&h!==fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ir(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},na=class extends Ri{constructor(t,e=Zn,n=Di,s,r,a=Fe,o=Fe,l,c=ai){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ia=class extends pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ze=class i extends Ue{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,m=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(d,2));function g(y,x,f,v,w,M,b,_,p,S,L){let T=M/p,U=b/S,D=M/2,I=b/2,B=_/2,V=p+1,j=S+1,$=0,lt=0,q=new O;for(let k=0;k<j;k++){let Et=k*U-I;for(let Rt=0;Rt<V;Rt++){let qt=Rt*T-D;q[y]=qt*v,q[x]=Et*w,q[f]=B,c.push(q.x,q.y,q.z),q[y]=0,q[x]=0,q[f]=_>0?1:-1,h.push(q.x,q.y,q.z),d.push(Rt/p),d.push(1-k/S),$+=1}}for(let k=0;k<S;k++)for(let Et=0;Et<p;Et++){let Rt=u+Et+V*k,qt=u+Et+V*(k+1),nt=u+(Et+1)+V*(k+1),Mt=u+(Et+1)+V*k;l.push(Rt,qt,Mt),l.push(qt,nt,Mt),lt+=6}o.addGroup(m,lt,L),m+=lt,u+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var sa=class i extends Ue{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new O,h=new Ot;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let m=n+d/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new jt(a,3)),this.setAttribute("normal",new jt(o,3)),this.setAttribute("uv",new jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},mn=class i extends Ue{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],m=[],g=0,y=[],x=n/2,f=0;v(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new jt(d,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(m,2));function v(){let M=new O,b=new O,_=0,p=(e-t)/n;for(let S=0;S<=r;S++){let L=[],T=S/r,U=T*(e-t)+t;for(let D=0;D<=s;D++){let I=D/s,B=I*l+o,V=Math.sin(B),j=Math.cos(B);b.x=U*V,b.y=-T*n+x,b.z=U*j,d.push(b.x,b.y,b.z),M.set(V,p,j).normalize(),u.push(M.x,M.y,M.z),m.push(I,1-T),L.push(g++)}y.push(L)}for(let S=0;S<s;S++)for(let L=0;L<r;L++){let T=y[L][S],U=y[L+1][S],D=y[L+1][S+1],I=y[L][S+1];(t>0||L!==0)&&(h.push(T,U,I),_+=3),(e>0||L!==r-1)&&(h.push(U,D,I),_+=3)}c.addGroup(f,_,0),f+=_}function w(M){let b=g,_=new Ot,p=new O,S=0,L=M===!0?t:e,T=M===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,x*T,0),u.push(0,T,0),m.push(.5,.5),g++;let U=g;for(let D=0;D<=s;D++){let B=D/s*l+o,V=Math.cos(B),j=Math.sin(B);p.x=L*j,p.y=x*T,p.z=L*V,d.push(p.x,p.y,p.z),u.push(0,T,0),_.x=V*.5+.5,_.y=j*.5*T+.5,m.push(_.x,_.y),g++}for(let D=0;D<s;D++){let I=b+D,B=U+D;M===!0?h.push(B,B+1,I):h.push(B+1,B,I),S+=3}c.addGroup(f,S,M===!0?1:2),f+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ci=class i extends mn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ra=class i extends Ue{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let w=new O,M=new O,b=new O;for(let _=0;_<e.length;_+=3)m(e[_+0],w),m(e[_+1],M),m(e[_+2],b),l(w,M,b,v)}function l(v,w,M,b){let _=b+1,p=[];for(let S=0;S<=_;S++){p[S]=[];let L=v.clone().lerp(M,S/_),T=w.clone().lerp(M,S/_),U=_-S;for(let D=0;D<=U;D++)D===0&&S===_?p[S][D]=L:p[S][D]=L.clone().lerp(T,D/U)}for(let S=0;S<_;S++)for(let L=0;L<2*(_-S)-1;L++){let T=Math.floor(L/2);L%2===0?(u(p[S][T+1]),u(p[S+1][T]),u(p[S][T])):(u(p[S][T+1]),u(p[S+1][T+1]),u(p[S+1][T]))}}function c(v){let w=new O;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(v),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function h(){let v=new O;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];let M=x(v)/2/Math.PI+.5,b=f(v)/Math.PI+.5;a.push(M,1-b)}g(),d()}function d(){for(let v=0;v<a.length;v+=6){let w=a[v+0],M=a[v+2],b=a[v+4],_=Math.max(w,M,b),p=Math.min(w,M,b);_>.9&&p<.1&&(w<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),b<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function m(v,w){let M=v*3;w.x=t[M+0],w.y=t[M+1],w.z=t[M+2]}function g(){let v=new O,w=new O,M=new O,b=new O,_=new Ot,p=new Ot,S=new Ot;for(let L=0,T=0;L<r.length;L+=9,T+=6){v.set(r[L+0],r[L+1],r[L+2]),w.set(r[L+3],r[L+4],r[L+5]),M.set(r[L+6],r[L+7],r[L+8]),_.set(a[T+0],a[T+1]),p.set(a[T+2],a[T+3]),S.set(a[T+4],a[T+5]),b.copy(v).add(w).add(M).divideScalar(3);let U=x(b);y(_,T+0,v,U),y(p,T+2,w,U),y(S,T+4,M,U)}}function y(v,w,M,b){b<0&&v.x===1&&(a[w]=v.x-1),M.x===0&&M.z===0&&(a[w]=b/2/Math.PI+.5)}function x(v){return Math.atan2(v.z,-v.x)}function f(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},aa=class i extends ra{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,m=(a-h)/u;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Ot:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,s=[],r=[],a=[],o=new O,l=new ue;for(let m=0;m<=t;m++){let g=m/t;s[m]=this.getTangentAt(g,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ae(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,g))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(ae(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},oa=class extends On{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Ot){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,m=c-this.aY;l=u*h-m*d+this.aX,c=u*d+m*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ko=class extends oa{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Uh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,m*=h,s(a,o,u,m)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var _d=new O,vd=new O,Kc=new Uh,jc=new Uh,Qc=new Uh,Ii=class extends On{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(vd.subVectors(s[0],s[1]).add(s[0]),c=vd);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(_d.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=_d),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),m),y=Math.pow(d.distanceToSquared(u),m),x=Math.pow(u.distanceToSquared(h),m);y<1e-4&&(y=1),g<1e-4&&(g=y),x<1e-4&&(x=y),Kc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,y,x),jc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,y,x),Qc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,y,x)}else this.curveType==="catmullrom"&&(Kc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),jc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Qc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Kc.calc(l),jc.calc(l),Qc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function yd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Em(i,t){let e=1-i;return e*e*t}function wm(i,t){return 2*(1-i)*i*t}function Tm(i,t){return i*i*t}function Or(i,t,e,n){return Em(i,t)+wm(i,e)+Tm(i,n)}function Am(i,t){let e=1-i;return e*e*e*t}function Rm(i,t){let e=1-i;return 3*e*e*i*t}function Cm(i,t){return 3*(1-i)*i*i*t}function Im(i,t){return i*i*i*t}function Br(i,t,e,n,s){return Am(i,t)+Rm(i,e)+Cm(i,n)+Im(i,s)}var Go=class extends On{constructor(t=new Ot,e=new Ot,n=new Ot,s=new Ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ot){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Br(t,s.x,r.x,a.x,o.x),Br(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ho=class extends On{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Br(t,s.x,r.x,a.x,o.x),Br(t,s.y,r.y,a.y,o.y),Br(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vo=class extends On{constructor(t=new Ot,e=new Ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wo=class extends On{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xo=class extends On{constructor(t=new Ot,e=new Ot,n=new Ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ot){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Or(t,s.x,r.x,a.x),Or(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},la=class extends On{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Or(t,s.x,r.x,a.x),Or(t,s.y,r.y,a.y),Or(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qo=class extends On{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ot){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(yd(o,l.x,c.x,h.x,d.x),yd(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ot().fromArray(s))}return this}},Pm=Object.freeze({__proto__:null,ArcCurve:ko,CatmullRomCurve3:Ii,CubicBezierCurve:Go,CubicBezierCurve3:Ho,EllipseCurve:oa,LineCurve:Vo,LineCurve3:Wo,QuadraticBezierCurve:Xo,QuadraticBezierCurve3:la,SplineCurve:qo});var Pi=class i extends ra{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var hi=class i extends Ue{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,m=[],g=[],y=[],x=[];for(let f=0;f<h;f++){let v=f*u-a;for(let w=0;w<c;w++){let M=w*d-r;g.push(M,-v,0),y.push(0,0,1),x.push(w/o),x.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<o;v++){let w=v+c*f,M=v+c*(f+1),b=v+1+c*(f+1),_=v+1+c*f;m.push(w,M,_),m.push(M,b,_)}this.setIndex(m),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(y,3)),this.setAttribute("uv",new jt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var vs=class i extends Ue{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new O,u=new O,m=[],g=[],y=[],x=[];for(let f=0;f<=n;f++){let v=[],w=f/n,M=a+w*o,b=t*Math.cos(M),_=Math.sqrt(t*t-b*b),p=0;f===0&&a===0?p=.5/e:f===n&&l===Math.PI&&(p=-.5/e);for(let S=0;S<=e;S++){let L=S/e,T=s+L*r;d.x=-_*Math.cos(T),d.y=b,d.z=_*Math.sin(T),g.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),x.push(L+p,1-w),v.push(c++)}h.push(v)}for(let f=0;f<n;f++)for(let v=0;v<e;v++){let w=h[f][v+1],M=h[f][v],b=h[f+1][v],_=h[f+1][v+1];(f!==0||a>0)&&m.push(w,M,_),(f!==n-1||l<Math.PI)&&m.push(M,b,_)}this.setIndex(m),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(y,3)),this.setAttribute("uv",new jt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ca=class i extends Ue{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new O,m=new O,g=new O;for(let y=0;y<=n;y++){let x=a+y/n*o;for(let f=0;f<=s;f++){let v=f/s*r;m.x=(t+e*Math.cos(x))*Math.cos(v),m.y=(t+e*Math.cos(x))*Math.sin(v),m.z=e*Math.sin(x),c.push(m.x,m.y,m.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),g.subVectors(m,u).normalize(),h.push(g.x,g.y,g.z),d.push(f/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let x=1;x<=s;x++){let f=(s+1)*y+x-1,v=(s+1)*(y-1)+x-1,w=(s+1)*(y-1)+x,M=(s+1)*y+x;l.push(f,v,M),l.push(v,w,M)}this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ys=class i extends Ue{constructor(t=new la(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new O,l=new O,c=new Ot,h=new O,d=[],u=[],m=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new jt(d,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(m,2));function y(){for(let w=0;w<e;w++)x(w);x(r===!1?e:0),v(),f()}function x(w){h=t.getPointAt(w/e,h);let M=a.normals[w],b=a.binormals[w];for(let _=0;_<=s;_++){let p=_/s*Math.PI*2,S=Math.sin(p),L=-Math.cos(p);l.x=L*M.x+S*b.x,l.y=L*M.y+S*b.y,l.z=L*M.z+S*b.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function f(){for(let w=1;w<=e;w++)for(let M=1;M<=s;M++){let b=(s+1)*(w-1)+(M-1),_=(s+1)*w+(M-1),p=(s+1)*w+M,S=(s+1)*(w-1)+M;g.push(b,_,S),g.push(_,p,S)}}function v(){for(let w=0;w<=e;w++)for(let M=0;M<=s;M++)c.x=w/e,c.y=M/s,m.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Pm[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function As(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Md(s))s.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Md(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function hn(i){let t={};for(let e=0;e<i.length;e++){let n=As(i[e]);for(let s in n)t[s]=n[s]}return t}function Md(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Lm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Fh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var ff={clone:As,merge:hn},Dm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ui=class extends $n{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dm,this.fragmentShader=Nm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=Lm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Yt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ue().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Yo=class extends ui{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ha=class extends $n{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Li=class extends $n{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=ol,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},$o=class extends $n{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zo=class extends $n{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Zs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function _o(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var $i=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Jo=class extends $i{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nh,endingEnd:nh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ih:r=t,o=2*e-n;break;case sh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ih:a=t,l=2*n-e;break;case sh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,m=this._weightNext,g=(n-e)/(s-e),y=g*g,x=y*g,f=-u*x+2*u*y-u*g,v=(1+u)*x+(-1.5-2*u)*y+(-.5+u)*g+1,w=(-1-m)*x+(1.5+m)*y+.5*g,M=m*x-m*y;for(let b=0;b!==o;++b)r[b]=f*a[h+b]+v*a[c+b]+w*a[l+b]+M*a[d+b];return r}},Ko=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},jo=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Qo=class extends $i{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-e)/(s-e),y=1-g;for(let x=0;x!==o;++x)r[x]=a[c+x]*y+a[l+x]*g;return r}let u=o*2,m=t-1;for(let g=0;g!==o;++g){let y=a[c+g],x=a[l+g],f=m*u+g*2,v=d[f],w=d[f+1],M=t*u+g*2,b=h[M],_=h[M+1],p=Fm(n,e,v,b,s);r[g]=pf(p,y,w,_,x)}return r}};function pf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Um(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Fm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=pf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Um(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zs(e,this.TimeBufferType),this.values=Zs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Zs(t.times,Array),values:Zs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),_o(t.settings)&&(n.settings={inTangents:Zs(t.settings.inTangents,Array),outTangents:Zs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Qo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case zr:e=this.InterpolantFactoryMethodDiscrete;break;case Lo:e=this.InterpolantFactoryMethodLinear;break;case So:e=this.InterpolantFactoryMethodSmooth;break;case eh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zr;case this.InterpolantFactoryMethodLinear:return Lo;case this.InterpolantFactoryMethodSmooth:return So;case this.InterpolantFactoryMethodBezier:return eh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;_o(this.settings)&&(Sd(this.settings.inTangents,t),Sd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;_o(this.settings)&&(bd(this.settings.inTangents,t),bd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){$t("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&tm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===So,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,m=d+n;for(let g=0;g!==n;++g){let y=e[d+g];if(y!==e[u+g]||y!==e[m+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let m=0;m!==n;++m)e[u+m]=e[d+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,_o(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Sd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function bd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=Lo;var Zi=class extends wn{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=zr;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};tl.prototype.ValueTypeName="color";var el=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};el.prototype.ValueTypeName="number";var nl=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)vn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ua=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new nl(this.times,this.values,this.getValueSize(),t)}};ua.prototype.ValueTypeName="quaternion";ua.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends wn{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=zr;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};il.prototype.ValueTypeName="vector";var sl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let m=c[d],g=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mf=new sl,rl=class{constructor(t){this.manager=t!==void 0?t:mf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};rl.DEFAULT_MATERIAL_NAME="__DEFAULT";var cr=class extends Ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ms=class extends cr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},th=new ue,Ed=new O,wd=new O,da=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yi,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ed.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ed),wd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){th.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(th,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===er||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(th)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},vo=new O,yo=new vn,ii=new O,fa=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(vo,yo,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,yo,ii.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(vo,yo,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,yo,ii.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},qi=new O,Td=new Ot,Ad=new Ot,cn=class extends fa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ac*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vr*2*Math.atan(Math.tan(Ac*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qi.x,qi.y).multiplyScalar(-t/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-t/qi.z)}getViewSize(t,e){return this.getViewBounds(t,Td,Ad),e.subVectors(Ad,Td)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ac*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ah=class extends da{constructor(){super(new cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Vr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},pa=class extends cr{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ah}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var ma=class extends fa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},oh=class extends da{constructor(){super(new ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ki=class extends cr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new oh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Js=-90,Ks=1,hr=class extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(Js,Ks,t,e);s.layers=this.layers,this.add(s);let r=new cn(Js,Ks,t,e);r.layers=this.layers,this.add(r);let a=new cn(Js,Ks,t,e);a.layers=this.layers,this.add(a);let o=new cn(Js,Ks,t,e);o.layers=this.layers,this.add(o);let l=new cn(Js,Ks,t,e);l.layers=this.layers,this.add(l);let c=new cn(Js,Ks,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===er)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},al=class extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Oh="\\[\\]\\.:\\/",Om=new RegExp("["+Oh+"]","g"),Bh="[^"+Oh+"]",Bm="[^"+Oh.replace("\\.","")+"]",zm=/((?:WC+[\/:])*)/.source.replace("WC",Bh),km=/(WCOD+)?/.source.replace("WCOD",Bm),Gm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bh),Hm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bh),Vm=new RegExp("^"+zm+km+Gm+Hm+"$"),Wm=["material","materials","bones","map"],Mo=["__proto__","constructor","prototype"],lh=class{constructor(t,e,n){let s=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ne=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Om,"")}static parseTrackName(t){let e=Vm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Wm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Mo.includes(n)||Mo.includes(e.objectIndex)||Mo.includes(s)||Mo.includes(r)){$t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){$t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=lh;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ey=new Float32Array(1);var ch=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function zh(i,t,e,n){let s=Xm(n);switch(e){case Ah:return i*t;case dl:return i*t/s.components*s.byteLength;case fl:return i*t/s.components*s.byteLength;case ts:return i*t*2/s.components*s.byteLength;case pl:return i*t*2/s.components*s.byteLength;case Rh:return i*t*3/s.components*s.byteLength;case Kn:return i*t*4/s.components*s.byteLength;case ml:return i*t*4/s.components*s.byteLength;case ya:case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sa:case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:case vl:return Math.max(i,16)*Math.max(t,8)/4;case gl:case _l:return Math.max(i,8)*Math.max(t,8)/2;case yl:case Ml:case bl:case El:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sl:case Ea:case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case kl:case Gl:case Hl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Vl:case Wl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wa:case Xl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xm(i){switch(i){case yn:case bh:return{byteLength:1,components:1};case fr:case Eh:case Jn:return{byteLength:2,components:1};case hl:case ul:return{byteLength:2,components:4};case Zn:case cl:case Tn:return{byteLength:4,components:1};case wh:case Th:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Of(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ym(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let m=0;for(let g=1;g<u.length;g++){let y=u[m],x=u[g];x.start<=y.start+y.count+1?y.count=Math.max(y.count,x.start+x.count-y.start):(++m,u[m]=x)}u.length=m+1;for(let g=0,y=u.length;g<y;g++){let x=u[g];i.bufferSubData(h,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var $m=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zm=`#ifdef USE_ALPHAHASH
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
#endif`,Jm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Km=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,t0=`#ifdef USE_AOMAP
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
#endif`,e0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,n0=`#ifdef USE_BATCHING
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
#endif`,i0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,s0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,r0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,a0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,o0=`#ifdef USE_IRIDESCENCE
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
#endif`,l0=`#ifdef USE_BUMPMAP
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
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,f0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,p0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,m0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,g0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,x0=`#define PI 3.141592653589793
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
} // validated`,_0=`vec3 transformedNormal = objectNormal;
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
#endif`,v0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,M0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,b0="gl_FragColor = linearToOutputTexel( gl_FragColor );",E0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,w0=`#ifdef USE_ENVMAP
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
#endif`,T0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,A0=`#ifdef USE_ENVMAP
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
#endif`,R0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,C0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,P0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,L0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,D0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,N0=`#ifdef USE_GRADIENTMAP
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
}`,U0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,F0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,O0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,z0=`#ifdef USE_ANISOTROPY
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
#endif`,k0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,G0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,H0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,V0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,W0=`PhysicalMaterial material;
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
#endif`,X0=`uniform sampler2D dfgLUT;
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
}`,q0=`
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
#endif`,Y0=`#if defined( RE_IndirectDiffuse )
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
#endif`,$0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Z0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,J0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ng=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ig=`#if defined( USE_POINTS_UV )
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
#endif`,sg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ag=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,og=`#if defined( USE_MORPHCOLORS )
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
#endif`,lg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cg=`#ifdef USE_MORPHTARGETS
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
#endif`,hg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ug=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gg=`#ifdef USE_NORMALMAP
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
#endif`,xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_g=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Eg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ag=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lg=`float getShadowMask() {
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
}`,Dg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ng=`#ifdef USE_SKINNING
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
#endif`,Ug=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fg=`#ifdef USE_SKINNING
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
#endif`,Og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gg=`#ifdef USE_TRANSMISSION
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
#endif`,Hg=`#ifdef USE_TRANSMISSION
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$g=`uniform sampler2D t2D;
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
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jg=`uniform float backgroundBlurriness;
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
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`#include <common>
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
}`,tx=`#if DEPTH_PACKING == 3200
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
}`,ex=`#define DISTANCE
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
}`,nx=`#define DISTANCE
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`uniform float scale;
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
}`,ax=`uniform vec3 diffuse;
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
}`,ox=`#include <common>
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
}`,lx=`uniform vec3 diffuse;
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
}`,cx=`#define LAMBERT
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
}`,hx=`#define LAMBERT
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
}`,ux=`#define MATCAP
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
}`,dx=`#define MATCAP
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
}`,fx=`#define NORMAL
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
}`,px=`#define NORMAL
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
}`,mx=`#define PHONG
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
}`,gx=`#define PHONG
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
}`,xx=`#define STANDARD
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
}`,_x=`#define STANDARD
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
}`,vx=`#define TOON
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
}`,yx=`#define TOON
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
}`,Mx=`uniform float size;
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
}`,Sx=`uniform vec3 diffuse;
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
}`,bx=`#include <common>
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
}`,Ex=`uniform vec3 color;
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
}`,wx=`uniform float rotation;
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
}`,Tx=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:$m,alphahash_pars_fragment:Zm,alphamap_fragment:Jm,alphamap_pars_fragment:Km,alphatest_fragment:jm,alphatest_pars_fragment:Qm,aomap_fragment:t0,aomap_pars_fragment:e0,batching_pars_vertex:n0,batching_vertex:i0,begin_vertex:s0,beginnormal_vertex:r0,bsdfs:a0,iridescence_fragment:o0,bumpmap_pars_fragment:l0,clipping_planes_fragment:c0,clipping_planes_pars_fragment:h0,clipping_planes_pars_vertex:u0,clipping_planes_vertex:d0,color_fragment:f0,color_pars_fragment:p0,color_pars_vertex:m0,color_vertex:g0,common:x0,defaultnormal_vertex:_0,displacementmap_pars_vertex:v0,displacementmap_vertex:y0,emissivemap_fragment:M0,emissivemap_pars_fragment:S0,colorspace_fragment:b0,colorspace_pars_fragment:E0,envmap_fragment:w0,envmap_common_pars_fragment:T0,envmap_pars_fragment:A0,envmap_pars_vertex:R0,envmap_physical_pars_fragment:z0,envmap_vertex:C0,fog_vertex:I0,fog_pars_vertex:P0,fog_fragment:L0,fog_pars_fragment:D0,gradientmap_pars_fragment:N0,lightmap_pars_fragment:U0,lights_lambert_fragment:F0,lights_lambert_pars_fragment:O0,lights_pars_begin:B0,lights_toon_fragment:k0,lights_toon_pars_fragment:G0,lights_phong_fragment:H0,lights_phong_pars_fragment:V0,lights_physical_fragment:W0,lights_physical_pars_fragment:X0,lights_fragment_begin:q0,lights_fragment_maps:Y0,lights_fragment_end:$0,lightprobes_pars_fragment:Z0,logdepthbuf_fragment:J0,logdepthbuf_pars_fragment:K0,logdepthbuf_pars_vertex:j0,logdepthbuf_vertex:Q0,map_fragment:tg,map_pars_fragment:eg,map_particle_fragment:ng,map_particle_pars_fragment:ig,metalnessmap_fragment:sg,metalnessmap_pars_fragment:rg,morphinstance_vertex:ag,morphcolor_vertex:og,morphnormal_vertex:lg,morphtarget_pars_vertex:cg,morphtarget_vertex:hg,normal_fragment_begin:ug,normal_fragment_maps:dg,normal_pars_fragment:fg,normal_pars_vertex:pg,normal_vertex:mg,normalmap_pars_fragment:gg,clearcoat_normal_fragment_begin:xg,clearcoat_normal_fragment_maps:_g,clearcoat_pars_fragment:vg,iridescence_pars_fragment:yg,opaque_fragment:Mg,packing:Sg,premultiplied_alpha_fragment:bg,project_vertex:Eg,dithering_fragment:wg,dithering_pars_fragment:Tg,roughnessmap_fragment:Ag,roughnessmap_pars_fragment:Rg,shadowmap_pars_fragment:Cg,shadowmap_pars_vertex:Ig,shadowmap_vertex:Pg,shadowmask_pars_fragment:Lg,skinbase_vertex:Dg,skinning_pars_vertex:Ng,skinning_vertex:Ug,skinnormal_vertex:Fg,specularmap_fragment:Og,specularmap_pars_fragment:Bg,tonemapping_fragment:zg,tonemapping_pars_fragment:kg,transmission_fragment:Gg,transmission_pars_fragment:Hg,uv_pars_fragment:Vg,uv_pars_vertex:Wg,uv_vertex:Xg,worldpos_vertex:qg,background_vert:Yg,background_frag:$g,backgroundCube_vert:Zg,backgroundCube_frag:Jg,cube_vert:Kg,cube_frag:jg,depth_vert:Qg,depth_frag:tx,distance_vert:ex,distance_frag:nx,equirect_vert:ix,equirect_frag:sx,linedashed_vert:rx,linedashed_frag:ax,meshbasic_vert:ox,meshbasic_frag:lx,meshlambert_vert:cx,meshlambert_frag:hx,meshmatcap_vert:ux,meshmatcap_frag:dx,meshnormal_vert:fx,meshnormal_frag:px,meshphong_vert:mx,meshphong_frag:gx,meshphysical_vert:xx,meshphysical_frag:_x,meshtoon_vert:vx,meshtoon_frag:yx,points_vert:Mx,points_frag:Sx,shadow_vert:bx,shadow_frag:Ex,sprite_vert:wx,sprite_frag:Tx},Ia=class extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ea(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ze(5,5,5),r=new ui({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:bs});r.uniforms.tEquirect.value=e;let a=new Ae(s,r),o=e.minFilter;return e.minFilter===ws&&(e.minFilter=fn),new hr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Zl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new hr(1,10,null),this._boxMesh=new Ae(new ze(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Di||t.mapping===Qi?(this._cubemapMaterial===null&&(this._cubemapMaterial=xf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Jl(i,t,e){return new Ia(i,{minFilter:ws,generateMipmaps:t,type:Jn,colorSpace:kr,depthBuffer:e})}function gr(i,t,e){return new ui({name:i,uniforms:t,vertexShader:ee.cube_vert,fragmentShader:e,side:qe,blending:bs,depthTest:!1,depthWrite:!1})}function gf(i){return gr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xf(i){return gr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ax=256,_f=256,Rx=512,Hh=class{constructor(t){this._cubeMapGenerator=new Zl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ql(6/r),16),Ax),o=Math.min(2*a,_f),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Jl(a,!1,!1),n.texture.minFilter=fn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Cx());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Di||t.mapping===Qi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ql(s),_f),Rx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Jl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Cx(){return gr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var It={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},mi={basic:{uniforms:hn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:hn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:hn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:hn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:hn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:hn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:hn([It.points,It.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:hn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:hn([It.common,It.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:hn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:hn([It.sprite,It.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:hn([It.common,It.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:hn([It.lights,It.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};mi.physical={uniforms:hn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var Yl={r:0,b:0,g:0},Ix=new ue,Bf=new Jt;Bf.set(-1,0,0,0,1,0,0,0,1);function Px(i,t,e,n,s,r){let a=new Yt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,m=new WeakMap,g=null;function y(b){let _=b.isScene===!0?b.background:null;if(_&&_.isTexture){let p=_.mapping;(p===Di||p===Qi||p===_a||p===va)&&b.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=x(b):_=t.get(_)}return _}function x(b){let _=b.background,p=m.get(b);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},m.set(b,p));let S=b.backgroundBlurriness;if(p.texture!==_||p.version!==_.pmremVersion||p.blurriness!==S){let L=_.image;if(!(L&&(_.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;g===null&&(g=new Hh(i)),p.renderTarget=g.fromTexture(_,S,p.renderTarget),p.texture!==_&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),_.addEventListener("dispose",p.onTextureDispose),p.texture=_),p.version=_.pmremVersion,p.blurriness=S}return p.renderTarget.texture}function f(b){let _=!1,p=y(b);p===null?w(a,o):p&&p.isColor&&(w(p,1),_=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(b,_){let p=y(_);p&&p.isCubeTexture?(c===void 0&&(c=new Ae(new ze(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:As(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,L,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ix.makeRotationFromEuler(_.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Bf),c.material.toneMapped=ce.getTransfer(p.colorSpace)!==Me,(h!==p||d!==p.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,d=p.version,u=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Ae(new hi(2,2),new ui({name:"BackgroundMaterial",uniforms:As(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ce.getTransfer(p.colorSpace)!==Me,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||d!==p.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,d=p.version,u=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function w(b,_){b.getRGB(Yl,Fh(i)),e.buffers.color.setClear(Yl.r,Yl.g,Yl.b,_,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),o=_,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,w(a,o)},render:f,addToRenderList:v,dispose:M}}function Lx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(U,D,I,B,V){let j=!1,$=d(U,B,I,D);r!==$&&(r=$,c(r.object)),j=m(U,B,I,V),j&&g(U,B,I,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,M(U,D,I,B),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function d(U,D,I,B){let V=B.wireframe===!0,j=n[D.id];j===void 0&&(j={},n[D.id]=j);let $=U.isInstancedMesh===!0?U.id:0,lt=j[$];lt===void 0&&(lt={},j[$]=lt);let q=lt[I.id];q===void 0&&(q={},lt[I.id]=q);let k=q[V];return k===void 0&&(k=u(l()),q[V]=k),k}function u(U){let D=[],I=[],B=[];for(let V=0;V<e;V++)D[V]=0,I[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:I,attributeDivisors:B,object:U,attributes:{},index:null}}function m(U,D,I,B){let V=r.attributes,j=D.attributes,$=0,lt=I.getAttributes();for(let q in lt)if(lt[q].location>=0){let Et=V[q],Rt=j[q];if(Rt===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(Rt=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(Rt=U.instanceColor)),Et===void 0||Et.attribute!==Rt||Rt&&Et.data!==Rt.data)return!0;$++}return r.attributesNum!==$||r.index!==B}function g(U,D,I,B){let V={},j=D.attributes,$=0,lt=I.getAttributes();for(let q in lt)if(lt[q].location>=0){let Et=j[q];Et===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(Et=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(Et=U.instanceColor));let Rt={};Rt.attribute=Et,Et&&Et.data&&(Rt.data=Et.data),V[q]=Rt,$++}r.attributes=V,r.attributesNum=$,r.index=B}function y(){let U=r.newAttributes;for(let D=0,I=U.length;D<I;D++)U[D]=0}function x(U){f(U,0)}function f(U,D){let I=r.newAttributes,B=r.enabledAttributes,V=r.attributeDivisors;I[U]=1,B[U]===0&&(i.enableVertexAttribArray(U),B[U]=1),V[U]!==D&&(i.vertexAttribDivisor(U,D),V[U]=D)}function v(){let U=r.newAttributes,D=r.enabledAttributes;for(let I=0,B=D.length;I<B;I++)D[I]!==U[I]&&(i.disableVertexAttribArray(I),D[I]=0)}function w(U,D,I,B,V,j,$){$===!0?i.vertexAttribIPointer(U,D,I,V,j):i.vertexAttribPointer(U,D,I,B,V,j)}function M(U,D,I,B){y();let V=B.attributes,j=I.getAttributes(),$=D.defaultAttributeValues;for(let lt in j){let q=j[lt];if(q.location>=0){let k=V[lt];if(k===void 0&&(lt==="instanceMatrix"&&U.instanceMatrix&&(k=U.instanceMatrix),lt==="instanceColor"&&U.instanceColor&&(k=U.instanceColor)),k!==void 0){let Et=k.normalized,Rt=k.itemSize,qt=t.get(k);if(qt===void 0)continue;let nt=qt.buffer,Mt=qt.type,Dt=qt.bytesPerElement,Gt=Mt===i.INT||Mt===i.UNSIGNED_INT||k.gpuType===cl;if(k.isInterleavedBufferAttribute){let bt=k.data,Wt=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,Le=k.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let Bt=0;Bt<q.locationSize;Bt++)f(q.location+Bt,bt.meshPerAttribute);U.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Bt=0;Bt<q.locationSize;Bt++)x(q.location+Bt);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let Bt=0;Bt<q.locationSize;Bt++)w(q.location+Bt,Rt/q.locationSize,Mt,Et,Wt*Dt,(Le+Rt/q.locationSize*Bt)*Dt,Gt)}else{if(k.isInstancedBufferAttribute){for(let bt=0;bt<q.locationSize;bt++)f(q.location+bt,k.meshPerAttribute);U.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let bt=0;bt<q.locationSize;bt++)x(q.location+bt);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let bt=0;bt<q.locationSize;bt++)w(q.location+bt,Rt/q.locationSize,Mt,Et,Rt*Dt,Rt/q.locationSize*bt*Dt,Gt)}}else if($!==void 0){let Et=$[lt];if(Et!==void 0)switch(Et.length){case 2:i.vertexAttrib2fv(q.location,Et);break;case 3:i.vertexAttrib3fv(q.location,Et);break;case 4:i.vertexAttrib4fv(q.location,Et);break;default:i.vertexAttrib1fv(q.location,Et)}}}}v()}function b(){L();for(let U in n){let D=n[U];for(let I in D){let B=D[I];for(let V in B){let j=B[V];for(let $ in j)h(j[$].object),delete j[$];delete B[V]}}delete n[U]}}function _(U){if(n[U.id]===void 0)return;let D=n[U.id];for(let I in D){let B=D[I];for(let V in B){let j=B[V];for(let $ in j)h(j[$].object),delete j[$];delete B[V]}}delete n[U.id]}function p(U){for(let D in n){let I=n[D];for(let B in I){let V=I[B];if(V[U.id]===void 0)continue;let j=V[U.id];for(let $ in j)h(j[$].object),delete j[$];delete V[U.id]}}}function S(U){for(let D in n){let I=n[D],B=U.isInstancedMesh===!0?U.id:0,V=I[B];if(V!==void 0){for(let j in V){let $=V[j];for(let lt in $)h($[lt].object),delete $[lt];delete V[j]}delete I[B],Object.keys(I).length===0&&delete n[D]}}}function L(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:_,releaseStatesOfObject:S,releaseStatesOfProgram:p,initAttributes:y,enableAttribute:x,disableUnusedAttributes:v}}function Dx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Nx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Kn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let S=p===Jn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==yn&&p!==Tn&&!S&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Xt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:x,maxAttributes:f,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:M,maxSamples:b,samples:_}}function Ux(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Yn,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||n!==0||s;return s=u,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,m){let g=d.clippingPlanes,y=d.clipIntersection,x=d.clipShadows,f=i.get(d);if(!s||g===null||g.length===0||r&&!x)r?h(null):c();else{let v=r?0:n,w=v*4,M=f.clippingState||null;l.value=M,M=h(g,u,w,m);for(let b=0;b!==w;++b)M[b]=e[b];f.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,m,g){let y=d!==null?d.length:0,x=null;if(y!==0){if(x=l.value,g!==!0||x===null){let f=m+y*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(x===null||x.length<f)&&(x=new Float32Array(f));for(let w=0,M=m;w!==y;++w,M+=4)a.copy(d[w]).applyMatrix4(v,o),a.normal.toArray(x,M),x[M+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,x}}var vf=256,Fx=3,Ox=20,zf=256,kf=16,Bx=3,zx=new O,kx=new Yt,mr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Zl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=zx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,g=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(kx));let x=new hr(n,s,h);return x.position.copy(o),x.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=g,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(vf,ql(t))}_fromTexture(t,e){t.mapping===Di||t.mapping===Qi?this._setSize(t.image.length===0?vf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Jl(t,!1,!1),n=Math.log2(t)-Fx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Jl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Gx(),this._integrationMaterial=Hx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/kf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Bx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(zf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Vx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Gx(){return gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zf}u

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
	`)}function Hx(){return gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kf}},`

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
	`)}function Vx(){return gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ox}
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
	`)}function Wx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===_a||m===va)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let y=new Ia(g.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,g=m===_a||m===va,y=m===Di||m===Qi;if(g||y){let x=e.get(u),f=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new mr(i)),x=g?n.fromEquirectangular(u,x):n.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),x.texture;if(x!==void 0)return x.texture;{let v=u.image;return g&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new mr(i)),x=g?n.fromEquirectangular(u):n.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),u.addEventListener("dispose",h),x.texture):null}}}return u}function o(u,m){return m===_a?u.mapping=Di:m===va&&(u.mapping=Qi),u}function l(u){let m=0,g=6;for(let y=0;y<g;y++)u[y]!==void 0&&m++;return m===g}function c(u){let m=u.target;m.removeEventListener("dispose",c);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Xx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ri("WebGLRenderer: "+n+" extension not supported."),s}}}function qx(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let x in g.attributes)t.remove(g.attributes[x]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(t.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(g){let y=g.attributes;for(let x in y)t.update(y[x],i.ARRAY_BUFFER)}function d(g){let y=g.index,x=g.attributes.position,f=0;if(x===void 0)return;let v=y!==null?y.count:x.count-1,w=x.count>=65535?Jr:Zr,M=new w(Math.ceil(v/3)*6,1),b=M.array;if(y!==null){let p=y.array;f=y.version;for(let S=0,L=0;S<v;S+=3){let T=p[S+0],U=p[S+1],D=p[S+2];b[L++]=T,b[L++]=U,b[L++]=U,b[L++]=D,b[L++]=D,b[L++]=T}}else{f=x.version;for(let p=0,S=0;p<v;p+=3){let L=p+0,T=p+1,U=p+2;b[S++]=L,b[S++]=T,b[S++]=T,b[S++]=U,b[S++]=U,b[S++]=L}}M.version=f;let _=r.get(g);_&&t.remove(_),r.set(g,M)}function u(g){let y=r.get(g);if(y){let x=g.index;x!==null&&y.version<x.version&&d(g)}else d(g);return r.get(g)}function m(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function Yx(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,d*a,m),e.update(u,n,m))}function h(d,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,m);let y=0;for(let x=0;x<m;x++)y+=u[x];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function $x(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:$t("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Zx(i,t,e){let n=new WeakMap,s=new Ie;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let L=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],w=0;m===!0&&(w=1),g===!0&&(w=2),y===!0&&(w=3);let M=o.attributes.position.count*w,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let _=new Float32Array(M*b*4*d),p=new Wr(_,M,b,d);p.type=Tn,p.needsUpdate=!0;let S=w*4;for(let T=0;T<d;T++){let U=x[T],D=f[T],I=v[T],B=M*b*4*T;for(let V=0;V<U.count;V++){let j=V*S;m===!0&&(s.fromBufferAttribute(U,V),_[B+j+0]=s.x,_[B+j+1]=s.y,_[B+j+2]=s.z,_[B+j+3]=0),g===!0&&(s.fromBufferAttribute(D,V),_[B+j+4]=s.x,_[B+j+5]=s.y,_[B+j+6]=s.z,_[B+j+7]=0),y===!0&&(s.fromBufferAttribute(I,V),_[B+j+8]=s.x,_[B+j+9]=s.y,_[B+j+10]=s.z,_[B+j+11]=I.itemSize===4?s.w:1)}}u={count:d,texture:p,size:new Ot(M,b)},n.set(o,u),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let y=0;y<c.length;y++)m+=c[y];let g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Jx(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Kx={[mh]:"LINEAR_TONE_MAPPING",[gh]:"REINHARD_TONE_MAPPING",[xh]:"CINEON_TONE_MAPPING",[xa]:"ACES_FILMIC_TONE_MAPPING",[vh]:"AGX_TONE_MAPPING",[yh]:"NEUTRAL_TONE_MAPPING",[_h]:"CUSTOM_TONE_MAPPING"};function jx(i,t,e,n,s,r){let a=new En(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ue;h.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new jt([0,2,0,0,2,0],2));let d=new Yo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ae(h,d),m=new ma(-1,1,1,-1,0,1),g=null,y=null,x=!1,f,v=null,w=[],M=!1,b=performance.now();this.setSize=function(_,p){a.setSize(_,p),o!==null&&o.setSize(_,p),l!==null&&l.setSize(_,p);for(let S=0;S<w.length;S++){let L=w[S];L.setSize&&L.setSize(_,p)}},this.setEffects=function(_){w=_,M=w.length>0&&w[0].isRenderPass===!0;let p=a.width,S=a.height;w.length>0&&o===null&&(o=new En(p,S,{type:Jn,depthBuffer:!1,stencilBuffer:!1}),l=new En(p,S,{type:Jn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&w.some(T=>T.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new Ri(p,S),r===!0&&(c.format=fi,c.type=Ts)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let T=0;T<w.length;T++){let U=w[T];U.setSize&&U.setSize(p,S),L&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(_,p){if(x||_.toneMapping===di&&w.length===0)return!1;if(v=p,p!==null){let S=p.width,L=p.height;(a.width!==S||a.height!==L)&&this.setSize(S,L)}return M===!1&&_.setRenderTarget(a),f=_.toneMapping,_.toneMapping=di,!0},this.hasRenderPass=function(){return M},this.end=function(_){_.toneMapping=f,x=!0;let p=performance.now(),S=(p-b)/1e3;b=p;let L=a,T=o;for(let U=0;U<w.length;U++){let D=w[U];D.enabled!==!1&&(D.render(_,T,L,S),D.needsSwap!==!1&&(L=T,T=T===o?l:o))}if(g!==_.outputColorSpace||y!==_.toneMapping){g=_.outputColorSpace,y=_.toneMapping,d.defines={},ce.getTransfer(g)===Me&&(d.defines.SRGB_TRANSFER="");let U=Kx[y];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=L.texture,_.setRenderTarget(v),_.render(u,m),v=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Gf=new pn,Hf=new Ri(1,1),Vf=new na(1),Wf=new Wr,Xf=new Uo,qf=new ea,yf=[],Mf=[],Sf=new Float32Array(16),bf=new Float32Array(9),Ef=new Float32Array(4);function xr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=yf[s];if(r===void 0&&(r=new Float32Array(s),yf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function $e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function jl(i,t){let e=Mf[t];e===void 0&&(e=new Int32Array(t),Mf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Qx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function t_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2fv(this.addr,t),$e(e,t)}}function e_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;i.uniform3fv(this.addr,t),$e(e,t)}}function n_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4fv(this.addr,t),$e(e,t)}}function i_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,n))return;Ef.set(n),i.uniformMatrix2fv(this.addr,!1,Ef),$e(e,n)}}function s_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,n))return;bf.set(n),i.uniformMatrix3fv(this.addr,!1,bf),$e(e,n)}}function r_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,n))return;Sf.set(n),i.uniformMatrix4fv(this.addr,!1,Sf),$e(e,n)}}function a_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function o_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2iv(this.addr,t),$e(e,t)}}function l_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3iv(this.addr,t),$e(e,t)}}function c_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4iv(this.addr,t),$e(e,t)}}function h_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function u_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2uiv(this.addr,t),$e(e,t)}}function d_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3uiv(this.addr,t),$e(e,t)}}function f_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4uiv(this.addr,t),$e(e,t)}}function Ql(i){return i.version===0&&(i.compareFunction=Ph,i.needsUpdate=!0),i}function p_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ql(Hf):r=Gf,e.setTexture2D(t||r,s)}function m_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Xf,s)}function g_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ql(Vf):r=qf,e.setTextureCube(t||r,s)}function x_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Wf,s)}function __(i){switch(i){case 5126:return Qx;case 35664:return t_;case 35665:return e_;case 35666:return n_;case 35674:return i_;case 35675:return s_;case 35676:return r_;case 5124:case 35670:return a_;case 35667:case 35671:return o_;case 35668:case 35672:return l_;case 35669:case 35673:return c_;case 5125:return h_;case 36294:return u_;case 36295:return d_;case 36296:return f_;case 35678:case 36198:case 36298:case 36306:case 35682:return p_;case 35679:case 36299:case 36307:return m_;case 35680:case 36300:case 36308:case 36293:return g_;case 36289:case 36303:case 36311:case 36292:return x_}}function v_(i,t){i.uniform1fv(this.addr,t)}function y_(i,t){let e=xr(t,this.size,2);i.uniform2fv(this.addr,e)}function M_(i,t){let e=xr(t,this.size,3);i.uniform3fv(this.addr,e)}function S_(i,t){let e=xr(t,this.size,4);i.uniform4fv(this.addr,e)}function b_(i,t){let e=xr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function E_(i,t){let e=xr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function w_(i,t){let e=xr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function T_(i,t){i.uniform1iv(this.addr,t)}function A_(i,t){i.uniform2iv(this.addr,t)}function R_(i,t){i.uniform3iv(this.addr,t)}function C_(i,t){i.uniform4iv(this.addr,t)}function I_(i,t){i.uniform1uiv(this.addr,t)}function P_(i,t){i.uniform2uiv(this.addr,t)}function L_(i,t){i.uniform3uiv(this.addr,t)}function D_(i,t){i.uniform4uiv(this.addr,t)}function N_(i,t,e){let n=this.cache,s=t.length,r=jl(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ql(Hf):a=Gf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function U_(i,t,e){let n=this.cache,s=t.length,r=jl(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Xf,r[a])}function F_(i,t,e){let n=this.cache,s=t.length,r=jl(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ql(Vf):a=qf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function O_(i,t,e){let n=this.cache,s=t.length,r=jl(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Wf,r[a])}function B_(i){switch(i){case 5126:return v_;case 35664:return y_;case 35665:return M_;case 35666:return S_;case 35674:return b_;case 35675:return E_;case 35676:return w_;case 5124:case 35670:return T_;case 35667:case 35671:return A_;case 35668:case 35672:return R_;case 35669:case 35673:return C_;case 5125:return I_;case 36294:return P_;case 36295:return L_;case 36296:return D_;case 35678:case 36198:case 36298:case 36306:case 35682:return N_;case 35679:case 36299:case 36307:return U_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return O_}}var Vh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=__(e.type)}},Wh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=B_(e.type)}},Xh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},kh=/(\w+)(\])?(\[|\.)?/g;function wf(i,t){i.seq.push(t),i.map[t.id]=t}function z_(i,t,e){let n=i.name,s=n.length;for(kh.lastIndex=0;;){let r=kh.exec(n),a=kh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){wf(e,c===void 0?new Vh(o,i,t):new Wh(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Xh(o),wf(e,d)),e=d}}}var pr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);z_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Tf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var k_=37297,G_=0;function H_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Af=new Jt;function V_(i){ce._getMatrix(Af,ce.workingColorSpace,i);let t=`mat3( ${Af.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case Gr:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Rf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+H_(i.getShaderSource(t),o)}else return r}function W_(i,t){let e=V_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var X_={[mh]:"Linear",[gh]:"Reinhard",[xh]:"Cineon",[xa]:"ACESFilmic",[vh]:"AgX",[yh]:"Neutral",[_h]:"Custom"};function q_(i,t){let e=X_[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $l=new O;function Y_(){ce.getLuminanceCoefficients($l);let i=$l.x.toFixed(4),t=$l.y.toFixed(4),e=$l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ca).join(`
`)}function Z_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function J_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ca(i){return i!==""}function Cf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function If(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var K_=/^[ \t]*#include +<([\w\d./]+)>/gm;function qh(i){return i.replace(K_,j_)}function j_(i,t){let e=ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return qh(e)}var Q_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pf(i){return i.replace(Q_,tv)}function tv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lf(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var ev={[Ss]:"SHADOWMAP_TYPE_PCF",[ur]:"SHADOWMAP_TYPE_VSM"};function nv(i){return ev[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var iv={[Qi]:"ENVMAP_MODE_REFRACTION"};function sv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":iv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var rv={[ol]:"ENVMAP_BLENDING_MULTIPLY",[Zd]:"ENVMAP_BLENDING_MIX",[Jd]:"ENVMAP_BLENDING_ADD"};function av(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":rv[i.combine]||"ENVMAP_BLENDING_NONE"}function ov(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=nv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=sv(e),d=av(e),u=$_(e),m=Z_(r),g=s.createProgram(),y,x,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ca).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ca).join(`
`),x.length>0&&(x+=`
`)):(y=[Lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ca).join(`
`),x=[Lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==di?"#define TONE_MAPPING":"",e.toneMapping!==di?ee.tonemapping_pars_fragment:"",e.toneMapping!==di?q_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,W_("linearToOutputTexel",e.outputColorSpace),Y_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ca).join(`
`)),a=qh(a),a=Cf(a,e),a=If(a,e),o=qh(o),o=Cf(o,e),o=If(o,e),a=Pf(a),o=Pf(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",e.glslVersion===Lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let v=f+y+a,w=f+x+o,M=Tf(s,s.VERTEX_SHADER,v),b=Tf(s,s.FRAGMENT_SHADER,w);s.attachShader(g,M),s.attachShader(g,b),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function _(T){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(g)||"",D=s.getShaderInfoLog(M)||"",I=s.getShaderInfoLog(b)||"",B=U.trim(),V=D.trim(),j=I.trim(),$=!0,lt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,b);else{let q=Rf(s,M,"vertex"),k=Rf(s,b,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+B+`
`+q+`
`+k)}else B!==""?Xt("WebGLProgram: Program Info Log:",B):(V===""||j==="")&&(lt=!1);lt&&(T.diagnostics={runnable:$,programLog:B,vertexShader:{log:V,prefix:y},fragmentShader:{log:j,prefix:x}})}s.deleteShader(M),s.deleteShader(b),p=new pr(s,g),S=J_(s,g)}let p;this.getUniforms=function(){return p===void 0&&_(this),p};let S;this.getAttributes=function(){return S===void 0&&_(this),S};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,k_)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=G_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=b,this}var lv=0,Yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $h(t),e.set(t,n)),n}},$h=class{constructor(t){this.id=lv++,this.code=t,this.usedTimes=0}};function cv(i){return i===ts||i===Ea||i===wa}function hv(i,t,e,n,s,r){let a=new Xr,o=new Yh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(p){return l.add(p),p===0?"uv":`uv${p}`}function g(p,S,L,T,U,D){let I=T.fog,B=U.geometry,V=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?T.environment:null,j=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,$=t.get(p.envMap||V,j),lt=u[p.type],q=n.precision;p.precision!==null&&(q=n.getMaxPrecision(p.precision),q!==p.precision&&Xt("WebGLProgram.getParameters:",p.precision,"not supported, using",q,"instead."));let k=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Et=k!==void 0?k.length:0,Rt=0;B.morphAttributes.position!==void 0&&(Rt=1),B.morphAttributes.normal!==void 0&&(Rt=2),B.morphAttributes.color!==void 0&&(Rt=3);let qt,nt,Mt,Dt;if(lt){let X=mi[lt];qt=X.vertexShader,nt=X.fragmentShader}else{qt=p.vertexShader,nt=p.fragmentShader;let X=o.getVertexShaderStage(p),ht=o.getFragmentShaderStage(p);o.update(p,X,ht),Mt=X.id,Dt=ht.id}let Gt=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),Wt=U.isInstancedMesh===!0,Le=U.isBatchedMesh===!0,Bt=!!p.map,Qt=!!p.matcap,be=!!$,te=be&&$.isPMREMTexture===!0,Re=!!p.aoMap,Ee=!!p.lightMap,Ze=!!p.bumpMap&&p.wireframe===!1,ye=!!p.normalMap,xn=!!p.displacementMap,ke=!!p.emissiveMap,F=!!p.metalnessMap,Z=!!p.roughnessMap,rt=p.anisotropy>0,C=p.clearcoat>0,pt=p.diffuseRoughness>0,Nt=p.dispersion>0,xt=p.retroreflectivity>0,ct=p.iridescence>0,Ht=p.sheen>0,_t=p.transmission>0,Ct=rt&&!!p.anisotropyMap,R=C&&!!p.clearcoatMap,E=C&&!!p.clearcoatNormalMap,W=C&&!!p.clearcoatRoughnessMap,dt=pt&&!!p.diffuseRoughnessMap,ot=ct&&!!p.iridescenceMap,vt=ct&&!!p.iridescenceThicknessMap,St=Ht&&!!p.sheenColorMap,st=Ht&&!!p.sheenRoughnessMap,it=!!p.specularMap,H=!!p.specularColorMap,at=!!p.specularIntensityMap,P=_t&&!!p.transmissionMap,Q=_t&&!!p.thicknessMap,ut=!!p.gradientMap,ft=!!p.alphaMap,mt=p.alphaTest>0,wt=!!p.alphaHash,kt=!!p.extensions,N=di;p.toneMapped&&(Gt===null||Gt.isXRRenderTarget===!0)&&(N=i.toneMapping);let K=te?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,et={shaderID:lt,shaderType:p.type,shaderName:p.name,vertexShader:qt,fragmentShader:nt,defines:p.defines,customVertexShaderID:Mt,customFragmentShaderID:Dt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:q,batching:Le,batchingColor:Le&&U._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&U.instanceColor!==null,instancingMorph:Wt&&U.morphTexture!==null,outputColorSpace:Gt===null?i.outputColorSpace:Gt.isXRRenderTarget===!0?Gt.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Bt,matcap:Qt,envMap:be,envMapMode:be&&$.mapping,envMapPMREM:te,envMapMaxLod:te?K.length-1:null,envMapSize:te?K[0].width:null,aoMap:Re,lightMap:Ee,bumpMap:Ze,normalMap:ye,displacementMap:xn,emissiveMap:ke,normalMapObjectSpace:ye&&p.normalMapType===Qd,normalMapTangentSpace:ye&&p.normalMapType===Ta,packedNormalMap:ye&&p.normalMapType===Ta&&cv(p.normalMap.format),metalnessMap:F,roughnessMap:Z,anisotropy:rt,anisotropyMap:Ct,clearcoat:C,clearcoatMap:R,clearcoatNormalMap:E,clearcoatRoughnessMap:W,diffuseRoughness:pt,diffuseRoughnessMap:dt,dispersion:Nt,retroreflection:xt,iridescence:ct,iridescenceMap:ot,iridescenceThicknessMap:vt,sheen:Ht,sheenColorMap:St,sheenRoughnessMap:st,specularMap:it,specularColorMap:H,specularIntensityMap:at,transmission:_t,transmissionMap:P,thicknessMap:Q,gradientMap:ut,opaque:p.transparent===!1&&p.blending===dr&&p.alphaToCoverage===!1,alphaMap:ft,alphaTest:mt,alphaHash:wt,combine:p.combine,mapUv:Bt&&m(p.map.channel),aoMapUv:Re&&m(p.aoMap.channel),lightMapUv:Ee&&m(p.lightMap.channel),bumpMapUv:Ze&&m(p.bumpMap.channel),normalMapUv:ye&&m(p.normalMap.channel),displacementMapUv:xn&&m(p.displacementMap.channel),emissiveMapUv:ke&&m(p.emissiveMap.channel),metalnessMapUv:F&&m(p.metalnessMap.channel),roughnessMapUv:Z&&m(p.roughnessMap.channel),anisotropyMapUv:Ct&&m(p.anisotropyMap.channel),clearcoatMapUv:R&&m(p.clearcoatMap.channel),clearcoatNormalMapUv:E&&m(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&m(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&m(p.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&m(p.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&m(p.iridescenceThicknessMap.channel),sheenColorMapUv:St&&m(p.sheenColorMap.channel),sheenRoughnessMapUv:st&&m(p.sheenRoughnessMap.channel),specularMapUv:it&&m(p.specularMap.channel),specularColorMapUv:H&&m(p.specularColorMap.channel),specularIntensityMapUv:at&&m(p.specularIntensityMap.channel),transmissionMapUv:P&&m(p.transmissionMap.channel),thicknessMapUv:Q&&m(p.thicknessMap.channel),alphaMapUv:ft&&m(p.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ye||rt),vertexNormals:!!B.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!B.attributes.uv&&(Bt||ft),fog:!!I,useFog:p.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||B.attributes.normal===void 0&&ye===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:bt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Rt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(X=>X.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:N,decodeVideoTexture:Bt&&p.map.isVideoTexture===!0&&ce.getTransfer(p.map.colorSpace)===Me,decodeVideoTextureEmissive:ke&&p.emissiveMap.isVideoTexture===!0&&ce.getTransfer(p.emissiveMap.colorSpace)===Me,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Bn,flipSided:p.side===qe,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:kt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&p.extensions.multiDraw===!0||Le)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return et.vertexUv1s=l.has(1),et.vertexUv2s=l.has(2),et.vertexUv3s=l.has(3),l.clear(),et}function y(p){let S=[];if(p.shaderID?S.push(p.shaderID):(S.push(p.customVertexShaderID),S.push(p.customFragmentShaderID)),p.defines!==void 0)for(let L in p.defines)S.push(L),S.push(p.defines[L]);return p.isRawShaderMaterial===!1&&(x(S,p),f(S,p)),S.push(p.customProgramCacheKey),S.join()}function x(p,S){p.push(S.precision),p.push(S.outputColorSpace),p.push(S.envMapMode),p.push(S.envMapPMREM),p.push(S.envMapMaxLod),p.push(S.envMapSize),p.push(S.mapUv),p.push(S.alphaMapUv),p.push(S.lightMapUv),p.push(S.aoMapUv),p.push(S.bumpMapUv),p.push(S.normalMapUv),p.push(S.displacementMapUv),p.push(S.emissiveMapUv),p.push(S.metalnessMapUv),p.push(S.roughnessMapUv),p.push(S.anisotropyMapUv),p.push(S.clearcoatMapUv),p.push(S.clearcoatNormalMapUv),p.push(S.clearcoatRoughnessMapUv),p.push(S.diffuseRoughnessMapUv),p.push(S.iridescenceMapUv),p.push(S.iridescenceThicknessMapUv),p.push(S.sheenColorMapUv),p.push(S.sheenRoughnessMapUv),p.push(S.specularMapUv),p.push(S.specularColorMapUv),p.push(S.specularIntensityMapUv),p.push(S.transmissionMapUv),p.push(S.thicknessMapUv),p.push(S.combine),p.push(S.fogExp2),p.push(S.sizeAttenuation),p.push(S.morphTargetsCount),p.push(S.numSunLights),p.push(S.numDirLights),p.push(S.numPointLights),p.push(S.numSpotLights),p.push(S.numSpotLightMaps),p.push(S.numHemiLights),p.push(S.numRectAreaLights),p.push(S.numSunLightShadows),p.push(S.numDirLightShadows),p.push(S.numPointLightShadows),p.push(S.numSpotLightShadows),p.push(S.numSpotLightShadowsWithMaps),p.push(S.numLightProbeGrids),p.push(S.shadowMapType),p.push(S.toneMapping),p.push(S.numClippingPlanes),p.push(S.numClipIntersection),p.push(S.depthPacking)}function f(p,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function v(p){let S=u[p.type],L;if(S){let T=mi[S];L=ff.clone(T.uniforms)}else L=p.uniforms;return L}function w(p,S){let L=h.get(S);return L!==void 0?++L.usedTimes:(L=new ov(i,S,p,s),c.push(L),h.set(S,L)),L}function M(p){if(--p.usedTimes===0){let S=c.indexOf(p);c[S]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function b(p){o.remove(p)}function _(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:v,acquireProgram:w,releaseProgram:M,releaseShaderCache:b,programs:c,dispose:_}}function uv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function dv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Df(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Nf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,g,y,x,f){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:m,material:g,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:x,group:f},i[t]=v):(v.id=u.id,v.object=u,v.geometry=m,v.material=g,v.materialVariant=a(u),v.groupOrder=y,v.renderOrder=u.renderOrder,v.z=x,v.group=f),t++,v}function l(u,m,g,y,x,f,v){v.reversedDepth===!0&&(x=-x);let w=o(u,m,g,y,x,f);g.transmission>0?n.push(w):g.transparent===!0?s.push(w):e.push(w)}function c(u,m,g,y,x,f){let v=o(u,m,g,y,x,f);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,m){e.length>1&&e.sort(u||dv),n.length>1&&n.sort(m||Df),s.length>1&&s.sort(m||Df)}function d(){for(let u=t,m=i.length;u<m;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function fv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Nf,i.set(n,[a])):s>=r.length?(a=new Nf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function pv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Yt};break;case"SpotLight":e={position:new O,direction:new O,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function mv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var gv=0;function xv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function _v(i){let t=new pv,e=mv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new ue,a=new ue;function o(c){let h=0,d=0,u=0,m=0,g=0,y=0,x=0,f=0,v=0,w=0,M=0,b=0,_=0,p=0,S=0,L=0;c.sort(xv);for(let U=0,D=c.length;U<D;U++){let I=c[U],B=I.color,V=I.intensity,j=I.distance,$=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ts?$=I.shadow.map.texture:$=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=B.r*V,d+=B.g*V,u+=B.b*V;else if(I.isSunLight){let lt=t.get(I);if(lt.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,k=e.get(I);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[g]=k,n.sunShadowMap[g]=$;let Et=q.getViewportCount();for(let Rt=0;Rt<Et;Rt++)n.sunShadowMatrix[y+Rt]=q.getMatrix(Rt),n.sunShadowCascade[y+Rt]=q._cascadeData[Rt];y+=Et,g++}n.sun[m]=lt,m++}else if(I.isDirectionalLight){let lt=t.get(I);if(lt.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,k=e.get(I);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,n.directionalShadow[x]=k,n.directionalShadowMap[x]=$,n.directionalShadowMatrix[x]=I.shadow.matrix,b++}n.directional[x]=lt,x++}else if(I.isSpotLight){let lt=t.get(I);lt.position.setFromMatrixPosition(I.matrixWorld),lt.color.copy(B).multiplyScalar(V),lt.distance=j,lt.coneCos=Math.cos(I.angle),lt.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),lt.decay=I.decay,n.spot[v]=lt;let q=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,q.updateMatrices(I),I.castShadow&&L++),n.spotLightMatrix[v]=q.matrix,I.castShadow){let k=e.get(I);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,n.spotShadow[v]=k,n.spotShadowMap[v]=$,p++}v++}else if(I.isRectAreaLight){let lt=t.get(I);lt.color.copy(B).multiplyScalar(V),lt.halfWidth.set(I.width*.5,0,0),lt.halfHeight.set(0,I.height*.5,0),n.rectArea[w]=lt,w++}else if(I.isPointLight){let lt=t.get(I);if(lt.color.copy(I.color).multiplyScalar(I.intensity),lt.distance=I.distance,lt.decay=I.decay,I.castShadow){let q=I.shadow,k=e.get(I);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,k.shadowCameraNear=q.camera.near,k.shadowCameraFar=q.camera.far,n.pointShadow[f]=k,n.pointShadowMap[f]=$,n.pointShadowMatrix[f]=I.shadow.matrix,_++}n.point[f]=lt,f++}else if(I.isHemisphereLight){let lt=t.get(I);lt.skyColor.copy(I.color).multiplyScalar(V),lt.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[M]=lt,M++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let T=n.hash;(T.sunLength!==m||T.directionalLength!==x||T.pointLength!==f||T.spotLength!==v||T.rectAreaLength!==w||T.hemiLength!==M||T.numSunShadows!==g||T.numDirectionalShadows!==b||T.numPointShadows!==_||T.numSpotShadows!==p||T.numSpotMaps!==S)&&(n.sun.length=m,n.directional.length=x,n.spot.length=v,n.rectArea.length=w,n.point.length=f,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+S-L,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=L,T.sunLength=m,T.directionalLength=x,T.pointLength=f,T.spotLength=v,T.rectAreaLength=w,T.hemiLength=M,T.numSunShadows=g,T.numDirectionalShadows=b,T.numPointShadows=_,T.numSpotShadows=p,T.numSpotMaps=S,n.version=gv++)}function l(c,h){let d=0,u=0,m=0,g=0,y=0,x=0,f=h.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let M=c[v];if(M.isSunLight){let b=n.sun[d];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(f),d++}else if(M.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(f),u++}else if(M.isSpotLight){let b=n.spot[g];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(f),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(f),g++}else if(M.isRectAreaLight){let b=n.rectArea[y];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(f),a.identity(),r.copy(M.matrixWorld),r.premultiply(f),a.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let b=n.point[m];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(f),m++}else if(M.isHemisphereLight){let b=n.hemi[x];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(f),x++}}}return{setup:o,setupView:l,state:n}}function Uf(i){let t=new _v(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function vv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Uf(i),t.set(s,[o])):r>=a.length?(o=new Uf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var yv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mv=`uniform sampler2D shadow_pass;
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
}`,Sv=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],bv=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Ff=new ue,Ra=new O,Gh=new O;function Ev(i,t,e){let n=new Yi,s=new Ot,r=new Ot,a=new Ie,o=new $o,l=new Zo,c={},h=e.maxTextureSize,d={[ji]:qe,[qe]:ji,[Bn]:Bn},u=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:yv,fragmentShader:Mv}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let g=new Ue;g.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ae(g,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ss;let f=this.type;this.render=function(_,p,S){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||_.length===0)return;this.type===Id&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ss);let L=i.getRenderTarget(),T=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),D=i.state;D.setBlending(bs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let I=f!==this.type;I&&p.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(V=>V.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,V=_.length;B<V;B++){let j=_[B],$=j.shadow;if($===void 0){Xt("WebGLShadowMap:",j,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let lt=$.getFrameExtents();s.multiply(lt),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/lt.x),s.x=r.x*lt.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/lt.y),s.y=r.y*lt.y,$.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=q,$.map===null||I===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===ur){if(j.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new En(s.x,s.y,{format:ts,type:Jn,minFilter:fn,magFilter:fn,generateMipmaps:!1}),$.map.texture.name=j.name+".shadowMap",$.map.depthTexture=new Ri(s.x,s.y,Tn),$.map.depthTexture.name=j.name+".shadowMapDepth",$.map.depthTexture.format=ai,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Fe,$.map.depthTexture.magFilter=Fe}else j.isPointLight?($.map=new Ia(s.x),$.map.depthTexture=new na(s.x,Zn)):($.map=new En(s.x,s.y),$.map.depthTexture=new Ri(s.x,s.y,Zn)),$.map.depthTexture.name=j.name+".shadowMap",$.map.depthTexture.format=ai,this.type===Ss?($.map.depthTexture.compareFunction=q?Ih:Ch,$.map.depthTexture.minFilter=fn,$.map.depthTexture.magFilter=fn):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Fe,$.map.depthTexture.magFilter=Fe);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let k=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();j.isPointLight!==!0&&$.updateMatrices(j,S);let Et=($.camera.layers.mask&4294967294)!==0?$.camera.layers:S.layers;for(let Rt=0;Rt<k;Rt++){let qt=$.getCamera(Rt);if(j.isPointLight){let nt=$.camera,Mt=$.matrix,Dt=j.distance||nt.far;Dt!==nt.far&&(nt.far=Dt,nt.updateProjectionMatrix()),Ra.setFromMatrixPosition(j.matrixWorld),nt.position.copy(Ra),Gh.copy(nt.position),Gh.add(Sv[Rt]),nt.up.copy(bv[Rt]),nt.lookAt(Gh),nt.updateMatrixWorld(),Mt.makeTranslation(-Ra.x,-Ra.y,-Ra.z),Ff.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Ff,nt.coordinateSystem,nt.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,Rt),i.clear();else{Rt===0&&(i.setRenderTarget($.map),i.clear());let nt=$.getViewport(Rt);a.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),D.viewport(a)}n=$.getFrustum(Rt),M(p,S,qt,j,Et,this.type)}$.isPointLightShadow!==!0&&this.type===ur&&v($,S),$.needsUpdate=!1}f=this.type,x.needsUpdate=!1,i.setRenderTarget(L,T,U)};function v(_,p){let S=t.update(y);u.defines.VSM_SAMPLES!==_.blurSamples&&(u.defines.VSM_SAMPLES=_.blurSamples,m.defines.VSM_SAMPLES=_.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),_.mapPass===null?_.mapPass=new En(s.x,s.y,{format:ts,type:Jn}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),u.uniforms.shadow_pass.value=_.map.depthTexture,u.uniforms.resolution.value.set(_.map.width,_.map.height),u.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(p,null,S,u,y,null),m.uniforms.shadow_pass.value=_.mapPass.texture,m.uniforms.resolution.value.set(_.map.width,_.map.height),m.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(p,null,S,m,y,null)}function w(_,p,S,L){let T=null,U=S.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(U!==void 0)T=U;else if(T=S.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let D=T.uuid,I=p.uuid,B=c[D];B===void 0&&(B={},c[D]=B);let V=B[I];V===void 0&&(V=T.clone(),B[I]=V,p.addEventListener("dispose",b)),T=V}if(T.visible=p.visible,T.wireframe=p.wireframe,L===ur?T.side=p.shadowSide!==null?p.shadowSide:p.side:T.side=p.shadowSide!==null?p.shadowSide:d[p.side],T.alphaMap=p.alphaMap,T.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,T.map=p.map,T.clipShadows=p.clipShadows,T.clippingPlanes=p.clippingPlanes,T.clipIntersection=p.clipIntersection,T.displacementMap=p.displacementMap,T.displacementScale=p.displacementScale,T.displacementBias=p.displacementBias,T.wireframeLinewidth=p.wireframeLinewidth,T.linewidth=p.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let D=i.properties.get(T);D.light=S}return T}function M(_,p,S,L,T,U){if(_.visible===!1)return;if(_.layers.test(T)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&U===ur)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,_.matrixWorld);let B=t.update(_),V=_.material;if(Array.isArray(V)){let j=B.groups;for(let $=0,lt=j.length;$<lt;$++){let q=j[$],k=V[q.materialIndex];if(k&&k.visible){let Et=w(_,k,L,U);_.onBeforeShadow(i,_,p,S,B,Et,q),i.renderBufferDirect(S,null,B,Et,_,q),_.onAfterShadow(i,_,p,S,B,Et,q)}}}else if(V.visible){let j=w(_,V,L,U);_.onBeforeShadow(i,_,p,S,B,j,null),i.renderBufferDirect(S,null,B,j,_,null),_.onAfterShadow(i,_,p,S,B,j,null)}}let I=_.children;for(let B=0,V=I.length;B<V;B++)M(I[B],p,S,L,T,U)}function b(_){_.target.removeEventListener("dispose",b);for(let S in c){let L=c[S],T=_.target.uuid;T in L&&(L[T].dispose(),delete L[T])}}}function wv(i,t){function e(){let P=!1,Q=new Ie,ut=null,ft=new Ie(0,0,0,0);return{setMask:function(mt){ut!==mt&&!P&&(i.colorMask(mt,mt,mt,mt),ut=mt)},setLocked:function(mt){P=mt},setClear:function(mt,wt,kt,N,K){K===!0&&(mt*=N,wt*=N,kt*=N),Q.set(mt,wt,kt,N),ft.equals(Q)===!1&&(i.clearColor(mt,wt,kt,N),ft.copy(Q))},reset:function(){P=!1,ut=null,ft.set(-1,0,0,0)}}}function n(){let P=!1,Q=!1,ut=null,ft=null,mt=null;return{setReversed:function(wt){if(Q!==wt){let kt=t.get("EXT_clip_control");wt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),Q=wt;let N=mt;mt=null,this.setClear(N)}},getReversed:function(){return Q},setTest:function(wt){wt?bt(i.DEPTH_TEST):Wt(i.DEPTH_TEST)},setMask:function(wt){ut!==wt&&!P&&(i.depthMask(wt),ut=wt)},setFunc:function(wt){if(Q&&(wt=uf[wt]),ft!==wt){switch(wt){case Eo:i.depthFunc(i.NEVER);break;case wo:i.depthFunc(i.ALWAYS);break;case To:i.depthFunc(i.LESS);break;case Qs:i.depthFunc(i.LEQUAL);break;case Ao:i.depthFunc(i.EQUAL);break;case Ro:i.depthFunc(i.GEQUAL);break;case Co:i.depthFunc(i.GREATER);break;case Io:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=wt}},setLocked:function(wt){P=wt},setClear:function(wt){mt!==wt&&(mt=wt,Q&&(wt=1-wt),i.clearDepth(wt))},reset:function(){P=!1,ut=null,ft=null,mt=null,Q=!1}}}function s(){let P=!1,Q=null,ut=null,ft=null,mt=null,wt=null,kt=null,N=null,K=null;return{setTest:function(et){P||(et?bt(i.STENCIL_TEST):Wt(i.STENCIL_TEST))},setMask:function(et){Q!==et&&!P&&(i.stencilMask(et),Q=et)},setFunc:function(et,X,ht){(ut!==et||ft!==X||mt!==ht)&&(i.stencilFunc(et,X,ht),ut=et,ft=X,mt=ht)},setOp:function(et,X,ht){(wt!==et||kt!==X||N!==ht)&&(i.stencilOp(et,X,ht),wt=et,kt=X,N=ht)},setLocked:function(et){P=et},setClear:function(et){K!==et&&(i.clearStencil(et),K=et)},reset:function(){P=!1,Q=null,ut=null,ft=null,mt=null,wt=null,kt=null,N=null,K=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},m=new WeakMap,g=[],y=null,x=!1,f=null,v=null,w=null,M=null,b=null,_=null,p=null,S=new Yt(0,0,0),L=0,T=!1,U=null,D=null,I=null,B=null,V=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,lt=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(q)[1]),$=lt>=1):q.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),$=lt>=2);let k=null,Et={},Rt=i.getParameter(i.SCISSOR_BOX),qt=i.getParameter(i.VIEWPORT),nt=new Ie().fromArray(Rt),Mt=new Ie().fromArray(qt);function Dt(P,Q,ut,ft){let mt=new Uint8Array(4),wt=i.createTexture();i.bindTexture(P,wt),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<ut;kt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(Q+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return wt}let Gt={};Gt[i.TEXTURE_2D]=Dt(i.TEXTURE_2D,i.TEXTURE_2D,1),Gt[i.TEXTURE_CUBE_MAP]=Dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[i.TEXTURE_2D_ARRAY]=Dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Gt[i.TEXTURE_3D]=Dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),bt(i.DEPTH_TEST),a.setFunc(Qs),ye(!1),xn(hh),bt(i.CULL_FACE),Ee(bs);function bt(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Wt(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Le(P,Q){return P===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Q&&u[i.READ_FRAMEBUFFER]===Q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Q),u[i.DRAW_FRAMEBUFFER]=Q,u[i.READ_FRAMEBUFFER]=Q,!0):u[P]===Q?!1:(i.bindFramebuffer(P,Q),u[P]=Q,!0)}function Bt(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),u[P]||null}function Qt(P,Q){let ut=g,ft=!1;if(P){ut=m.get(Q),ut===void 0&&(ut=[],m.set(Q,ut));let mt=P.textures;if(ut.length!==mt.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,kt=mt.length;wt<kt;wt++)ut[wt]=i.COLOR_ATTACHMENT0+wt;ut.length=mt.length,ft=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,ft=!0);ft&&i.drawBuffers(ut)}function be(P){return y!==P?(i.useProgram(P),y=P,!0):!1}let te={[Es]:i.FUNC_ADD,[Ld]:i.FUNC_SUBTRACT,[Dd]:i.FUNC_REVERSE_SUBTRACT};te[Nd]=i.MIN,te[Ud]=i.MAX;let Re={[Fd]:i.ZERO,[Od]:i.ONE,[Bd]:i.SRC_COLOR,[fh]:i.SRC_ALPHA,[Wd]:i.SRC_ALPHA_SATURATE,[Hd]:i.DST_COLOR,[kd]:i.DST_ALPHA,[zd]:i.ONE_MINUS_SRC_COLOR,[ph]:i.ONE_MINUS_SRC_ALPHA,[Vd]:i.ONE_MINUS_DST_COLOR,[Gd]:i.ONE_MINUS_DST_ALPHA,[Xd]:i.CONSTANT_COLOR,[qd]:i.ONE_MINUS_CONSTANT_COLOR,[Yd]:i.CONSTANT_ALPHA,[$d]:i.ONE_MINUS_CONSTANT_ALPHA};function Ee(P,Q,ut,ft,mt,wt,kt,N,K,et){if(P===bs){x===!0&&(Wt(i.BLEND),x=!1);return}if(x===!1&&(bt(i.BLEND),x=!0),P!==Pd){if(P!==f||et!==T){if((v!==Es||b!==Es)&&(i.blendEquation(i.FUNC_ADD),v=Es,b=Es),et)switch(P){case dr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ga:i.blendFunc(i.ONE,i.ONE);break;case uh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$t("WebGLState: Invalid blending: ",P);break}else switch(P){case dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ga:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case uh:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dh:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",P);break}w=null,M=null,_=null,p=null,S.set(0,0,0),L=0,f=P,T=et}return}mt=mt||Q,wt=wt||ut,kt=kt||ft,(Q!==v||mt!==b)&&(i.blendEquationSeparate(te[Q],te[mt]),v=Q,b=mt),(ut!==w||ft!==M||wt!==_||kt!==p)&&(i.blendFuncSeparate(Re[ut],Re[ft],Re[wt],Re[kt]),w=ut,M=ft,_=wt,p=kt),(N.equals(S)===!1||K!==L)&&(i.blendColor(N.r,N.g,N.b,K),S.copy(N),L=K),f=P,T=!1}function Ze(P,Q){P.side===Bn?Wt(i.CULL_FACE):bt(i.CULL_FACE);let ut=P.side===qe;Q&&(ut=!ut),ye(ut),P.blending===dr&&P.transparent===!1?Ee(bs):Ee(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let ft=P.stencilWrite;o.setTest(ft),ft&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),F(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?bt(i.SAMPLE_ALPHA_TO_COVERAGE):Wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ye(P){U!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),U=P)}function xn(P){P!==Rd?(bt(i.CULL_FACE),P!==D&&(P===hh?i.cullFace(i.BACK):P===Cd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Wt(i.CULL_FACE),D=P}function ke(P){P!==I&&($&&i.lineWidth(P),I=P)}function F(P,Q,ut){P?(bt(i.POLYGON_OFFSET_FILL),(B!==Q||V!==ut)&&(B=Q,V=ut,a.getReversed()&&(Q=-Q,ut=-ut),i.polygonOffset(Q,ut))):Wt(i.POLYGON_OFFSET_FILL)}function Z(P){P?bt(i.SCISSOR_TEST):Wt(i.SCISSOR_TEST)}function rt(P){P===void 0&&(P=i.TEXTURE0+j-1),k!==P&&(i.activeTexture(P),k=P)}function C(P,Q,ut){ut===void 0&&(k===null?ut=i.TEXTURE0+j-1:ut=k);let ft=Et[ut];ft===void 0&&(ft={type:void 0,texture:void 0},Et[ut]=ft),(ft.type!==P||ft.texture!==Q)&&(k!==ut&&(i.activeTexture(ut),k=ut),i.bindTexture(P,Q||Gt[P]),ft.type=P,ft.texture=Q)}function pt(){let P=Et[k];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Nt(){try{i.compressedTexImage2D(...arguments)}catch(P){$t("WebGLState:",P)}}function xt(){try{i.compressedTexImage3D(...arguments)}catch(P){$t("WebGLState:",P)}}function ct(){try{i.texSubImage2D(...arguments)}catch(P){$t("WebGLState:",P)}}function Ht(){try{i.texSubImage3D(...arguments)}catch(P){$t("WebGLState:",P)}}function _t(){try{i.compressedTexSubImage2D(...arguments)}catch(P){$t("WebGLState:",P)}}function Ct(){try{i.compressedTexSubImage3D(...arguments)}catch(P){$t("WebGLState:",P)}}function R(){try{i.texStorage2D(...arguments)}catch(P){$t("WebGLState:",P)}}function E(){try{i.texStorage3D(...arguments)}catch(P){$t("WebGLState:",P)}}function W(){try{i.texImage2D(...arguments)}catch(P){$t("WebGLState:",P)}}function dt(){try{i.texImage3D(...arguments)}catch(P){$t("WebGLState:",P)}}function ot(P){return d[P]!==void 0?d[P]:i.getParameter(P)}function vt(P,Q){d[P]!==Q&&(i.pixelStorei(P,Q),d[P]=Q)}function St(P){nt.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),nt.copy(P))}function st(P){Mt.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),Mt.copy(P))}function it(P,Q){let ut=c.get(Q);ut===void 0&&(ut=new WeakMap,c.set(Q,ut));let ft=ut.get(P);ft===void 0&&(ft=i.getUniformBlockIndex(Q,P.name),i.uniformBlockBinding(Q,ft,ft),ut.set(P,ft))}function H(P,Q,ut){let mt=c.get(Q).get(P);l[mt]!==ut&&(i.bindBufferBase(i.UNIFORM_BUFFER,mt,ut),l[mt]=ut)}function at(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},k=null,Et={},u={},l={},m=new WeakMap,g=[],y=null,x=!1,f=null,v=null,w=null,M=null,b=null,_=null,p=null,S=new Yt(0,0,0),L=0,T=!1,U=null,D=null,I=null,B=null,V=null,nt.set(0,0,i.canvas.width,i.canvas.height),Mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:bt,disable:Wt,bindFramebuffer:Le,getBoundFramebuffer:Bt,drawBuffers:Qt,useProgram:be,setBlending:Ee,setMaterial:Ze,setFlipSided:ye,setCullFace:xn,setLineWidth:ke,setPolygonOffset:F,setScissorTest:Z,activeTexture:rt,bindTexture:C,unbindTexture:pt,compressedTexImage2D:Nt,compressedTexImage3D:xt,texImage2D:W,texImage3D:dt,pixelStorei:vt,getParameter:ot,updateUBOMapping:it,uniformBlockBinding:H,texStorage2D:R,texStorage3D:E,texSubImage2D:ct,texSubImage3D:Ht,compressedTexSubImage2D:_t,compressedTexSubImage3D:Ct,scissor:St,viewport:st,reset:at}}function Tv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ot,h=new WeakMap,d=new Set,u,m=new WeakMap,g=new Set,y=new FinalizationRegistry(R=>g.delete(R)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(R,E){return x?new OffscreenCanvas(R,E):Hr("canvas")}function v(R,E,W){let dt=1,ot=Ct(R);if((ot.width>W||ot.height>W)&&(dt=W/Math.max(ot.width,ot.height)),dt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let vt=Math.floor(dt*ot.width),St=Math.floor(dt*ot.height);u===void 0&&(u=f(vt,St));let st=E?f(vt,St):u;return st.width=vt,st.height=St,st.getContext("2d").drawImage(R,0,0,vt,St),Xt("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+vt+"x"+St+")."),st}else return"data"in R&&Xt("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),R;return R}function w(R){return R.type===Tn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(R,E,W,dt,ot,vt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let St;dt&&(St=t.get("EXT_texture_norm16"),St||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=E;if(E===i.RED&&(W===i.FLOAT&&(st=i.R32F),W===i.HALF_FLOAT&&(st=i.R16F),W===i.UNSIGNED_BYTE&&(st=i.R8),W===i.UNSIGNED_SHORT&&St&&(st=St.R16_EXT),W===i.SHORT&&St&&(st=St.R16_SNORM_EXT)),E===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(st=i.R8UI),W===i.UNSIGNED_SHORT&&(st=i.R16UI),W===i.UNSIGNED_INT&&(st=i.R32UI),W===i.BYTE&&(st=i.R8I),W===i.SHORT&&(st=i.R16I),W===i.INT&&(st=i.R32I)),E===i.RG&&(W===i.FLOAT&&(st=i.RG32F),W===i.HALF_FLOAT&&(st=i.RG16F),W===i.UNSIGNED_BYTE&&(st=i.RG8),W===i.UNSIGNED_SHORT&&St&&(st=St.RG16_EXT),W===i.SHORT&&St&&(st=St.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(st=i.RG8UI),W===i.UNSIGNED_SHORT&&(st=i.RG16UI),W===i.UNSIGNED_INT&&(st=i.RG32UI),W===i.BYTE&&(st=i.RG8I),W===i.SHORT&&(st=i.RG16I),W===i.INT&&(st=i.RG32I)),E===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(st=i.RGB8UI),W===i.UNSIGNED_SHORT&&(st=i.RGB16UI),W===i.UNSIGNED_INT&&(st=i.RGB32UI),W===i.BYTE&&(st=i.RGB8I),W===i.SHORT&&(st=i.RGB16I),W===i.INT&&(st=i.RGB32I)),E===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),W===i.UNSIGNED_INT&&(st=i.RGBA32UI),W===i.BYTE&&(st=i.RGBA8I),W===i.SHORT&&(st=i.RGBA16I),W===i.INT&&(st=i.RGBA32I)),E===i.RGB&&(W===i.UNSIGNED_SHORT&&St&&(st=St.RGB16_EXT),W===i.SHORT&&St&&(st=St.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(st=i.R11F_G11F_B10F)),E===i.RGBA){let it=vt?Gr:ce.getTransfer(ot);W===i.FLOAT&&(st=i.RGBA32F),W===i.HALF_FLOAT&&(st=i.RGBA16F),W===i.UNSIGNED_BYTE&&(st=it===Me?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&St&&(st=St.RGBA16_EXT),W===i.SHORT&&St&&(st=St.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function p(R,E){let W;return R?E===null||E===Zn||E===Ts?W=i.DEPTH24_STENCIL8:E===Tn?W=i.DEPTH32F_STENCIL8:E===fr&&(W=i.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Zn||E===Ts?W=i.DEPTH_COMPONENT24:E===Tn?W=i.DEPTH_COMPONENT32F:E===fr&&(W=i.DEPTH_COMPONENT16),W}function S(R,E){return w(R)===!0||R.isFramebufferTexture&&R.minFilter!==Fe&&R.minFilter!==fn?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function L(R){let E=new WeakRef(R);n.get(R).__ref=E,g.add(E),y.register(R,E,E)}function T(R){let E=n.get(R).__ref;E!==void 0&&(g.delete(E),y.unregister(E))}function U(R){I(R.target)}function D(R){B(R.target)}function I(R){R.removeEventListener("dispose",U),T(R),j(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function B(R){R.removeEventListener("dispose",D),T(R),lt(R)}function V(){for(let R of g){let E=R.deref();E!==void 0&&(E.isRenderTarget===!0?B(E):I(E))}g.clear(),d.clear()}function j(R){let E=n.get(R);if(E.__webglInit===void 0)return;let W=R.source,dt=m.get(W);if(dt){let ot=dt[E.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&$(R),Object.keys(dt).length===0&&m.delete(W)}n.remove(R)}function $(R){let E=n.get(R);i.deleteTexture(E.__webglTexture);let W=R.source,dt=m.get(W);delete dt[E.__cacheKey],a.memory.textures--}function lt(R){let E=n.get(R);E.__depthDisposeCallback&&E.__depthDisposeCallback();let W=R.depthTexture;if(W&&W.renderTarget===R&&I(W),R.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(E.__webglFramebuffer[ot]))for(let vt=0;vt<E.__webglFramebuffer[ot].length;vt++)i.deleteFramebuffer(E.__webglFramebuffer[ot][vt]);else i.deleteFramebuffer(E.__webglFramebuffer[ot]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ot])}else{if(Array.isArray(E.__webglFramebuffer))for(let ot=0;ot<E.__webglFramebuffer.length;ot++)i.deleteFramebuffer(E.__webglFramebuffer[ot]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ot=0;ot<E.__webglColorRenderbuffer.length;ot++)E.__webglColorRenderbuffer[ot]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ot]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let dt=R.textures;for(let ot=0,vt=dt.length;ot<vt;ot++){let St=n.get(dt[ot]);St.__webglTexture&&(i.deleteTexture(St.__webglTexture),a.memory.textures--),n.remove(dt[ot])}n.remove(R)}let q=0;function k(){q=0}function Et(){return q}function Rt(R){q=R}function qt(){let R=q;return R>=s.maxTextures&&Xt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,R}function nt(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.mipmapsAutoUpdate),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function Mt(R,E){let W=n.get(R);if(R.isVideoTexture&&Ht(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let dt=R.image;if(dt===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(W,R,E);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+E)}function Dt(R,E){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){Ee(W,R,E);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+E)}function Gt(R,E){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){Ee(W,R,E);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+E)}function bt(R,E){let W=n.get(R);if(R.version>0&&W.__version!==R.version){Ze(W,R,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+E)}let Wt={[tr]:i.REPEAT,[si]:i.CLAMP_TO_EDGE,[Po]:i.MIRRORED_REPEAT},Le={[Fe]:i.NEAREST,[ll]:i.NEAREST_MIPMAP_NEAREST,[Sh]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[Kd]:i.LINEAR_MIPMAP_NEAREST,[ws]:i.LINEAR_MIPMAP_LINEAR},Bt={[ef]:i.NEVER,[Ph]:i.ALWAYS,[nf]:i.LESS,[Ch]:i.LEQUAL,[sf]:i.EQUAL,[Ih]:i.GEQUAL,[rf]:i.GREATER,[af]:i.NOTEQUAL};function Qt(R,E){let W=E.magFilter,dt=E.minFilter;if(E.type===Tn&&E.format!==ai&&E.format!==fi&&t.has("OES_texture_float_linear")===!1&&((W!==Fe||dt!==Fe&&dt!==ll)&&ri("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Fe,dt=dt!==Fe&&dt!==fn&&E.mipmaps.length>0?ll:Fe),i.texParameteri(R,i.TEXTURE_WRAP_S,Wt[E.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Wt[E.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Wt[E.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Le[W]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Le[dt]),E.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Bt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Fe||E.minFilter!==Sh&&E.minFilter!==ws||E.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let ot=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function be(R,E){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",U),L(E));let dt=E.source,ot=m.get(dt);ot===void 0&&(ot={},m.set(dt,ot));let vt=nt(E);if(vt!==R.__cacheKey){ot[vt]===void 0&&(ot[vt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ot[vt].usedTimes++;let St=ot[R.__cacheKey];St!==void 0&&(ot[R.__cacheKey].usedTimes--,St.usedTimes===0&&$(E)),R.__cacheKey=vt,R.__webglTexture=ot[vt].texture}return W}function te(R,E,W){return Math.floor(Math.floor(R/W)/E)}function Re(R,E,W,dt){let vt=R.updateRanges;if(vt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,W,dt,E.data);else{vt.sort((at,P)=>at.start-P.start);let St=0;for(let at=1;at<vt.length;at++){let P=vt[St],Q=vt[at],ut=P.start+P.count,ft=te(Q.start,E.width,4),mt=te(P.start,E.width,4);Q.start<=ut+1&&ft===mt&&te(Q.start+Q.count-1,E.width,4)===ft?P.count=Math.max(P.count,Q.start+Q.count-P.start):(++St,vt[St]=Q)}vt.length=St+1;let st=e.getParameter(i.UNPACK_ROW_LENGTH),it=e.getParameter(i.UNPACK_SKIP_PIXELS),H=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let at=0,P=vt.length;at<P;at++){let Q=vt[at],ut=Math.floor(Q.start/4),ft=Math.ceil(Q.count/4),mt=ut%E.width,wt=Math.floor(ut/E.width),kt=ft,N=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,wt),e.texSubImage2D(i.TEXTURE_2D,0,mt,wt,kt,N,W,dt,E.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,st),e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,H)}}function Ee(R,E,W){let dt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(dt=i.TEXTURE_3D);let ot=be(R,E),vt=E.source;e.bindTexture(dt,R.__webglTexture,i.TEXTURE0+W);let St=n.get(vt);if(vt.version!==St.__version||ot===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let N=ce.getPrimaries(ce.workingColorSpace),K=E.colorSpace===Ni?null:ce.getPrimaries(E.colorSpace),et=E.colorSpace===Ni||N===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let it=v(E.image,!1,s.maxTextureSize);it=_t(E,it);let H=r.convert(E.format,E.colorSpace),at=r.convert(E.type),P=_(E.internalFormat,H,at,E.normalized,E.colorSpace,E.isVideoTexture);Qt(dt,E);let Q,ut=E.mipmaps,ft=E.isVideoTexture!==!0,mt=St.__version===void 0||ot===!0,wt=vt.dataReady,kt=S(E,it);if(E.isDepthTexture)P=p(E.format===fi,E.type),mt&&(ft?e.texStorage2D(i.TEXTURE_2D,1,P,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,P,it.width,it.height,0,H,at,null));else if(E.isDataTexture)if(ut.length>0){ft&&mt&&e.texStorage2D(i.TEXTURE_2D,kt,P,ut[0].width,ut[0].height);for(let N=0,K=ut.length;N<K;N++)Q=ut[N],ft?wt&&e.texSubImage2D(i.TEXTURE_2D,N,0,0,Q.width,Q.height,H,at,Q.data):e.texImage2D(i.TEXTURE_2D,N,P,Q.width,Q.height,0,H,at,Q.data);E.generateMipmaps=!1}else ft?(mt&&e.texStorage2D(i.TEXTURE_2D,kt,P,it.width,it.height),wt&&Re(E,it,H,at)):e.texImage2D(i.TEXTURE_2D,0,P,it.width,it.height,0,H,at,it.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ft&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,P,ut[0].width,ut[0].height,it.depth);for(let N=0,K=ut.length;N<K;N++)if(Q=ut[N],E.format!==Kn)if(H!==null)if(ft){if(wt)if(E.layerUpdates.size>0){let et=zh(Q.width,Q.height,E.format,E.type);for(let X of E.layerUpdates){let ht=Q.data.subarray(X*et/Q.data.BYTES_PER_ELEMENT,(X+1)*et/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,N,0,0,X,Q.width,Q.height,1,H,ht)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,N,0,0,0,Q.width,Q.height,it.depth,H,Q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,N,P,Q.width,Q.height,it.depth,0,Q.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?wt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,N,0,0,0,Q.width,Q.height,it.depth,H,at,Q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,N,P,Q.width,Q.height,it.depth,0,H,at,Q.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ft&&mt&&e.texStorage2D(i.TEXTURE_2D,kt,P,ut[0].width,ut[0].height);for(let N=0,K=ut.length;N<K;N++)Q=ut[N],E.format!==Kn?H!==null?ft?wt&&e.compressedTexSubImage2D(i.TEXTURE_2D,N,0,0,Q.width,Q.height,H,Q.data):e.compressedTexImage2D(i.TEXTURE_2D,N,P,Q.width,Q.height,0,Q.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?wt&&e.texSubImage2D(i.TEXTURE_2D,N,0,0,Q.width,Q.height,H,at,Q.data):e.texImage2D(i.TEXTURE_2D,N,P,Q.width,Q.height,0,H,at,Q.data)}else if(E.isDataArrayTexture)if(ft){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,P,it.width,it.height,it.depth),wt)if(E.layerUpdates.size>0){let N=zh(it.width,it.height,E.format,E.type);for(let K of E.layerUpdates){let et=it.data.subarray(K*N/it.data.BYTES_PER_ELEMENT,(K+1)*N/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,it.width,it.height,1,H,at,et)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,H,at,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,it.width,it.height,it.depth,0,H,at,it.data);else if(E.isData3DTexture)ft?(mt&&e.texStorage3D(i.TEXTURE_3D,kt,P,it.width,it.height,it.depth),wt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,H,at,it.data)):e.texImage3D(i.TEXTURE_3D,0,P,it.width,it.height,it.depth,0,H,at,it.data);else if(E.isFramebufferTexture){if(mt)if(ft)e.texStorage2D(i.TEXTURE_2D,kt,P,it.width,it.height);else{let N=it.width,K=it.height;for(let et=0;et<kt;et++)e.texImage2D(i.TEXTURE_2D,et,P,N,K,0,H,at,null),N>>=1,K>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let N=i.canvas;if(N.getAttribute("content")!=="drawable"&&N.setAttribute("content","drawable"),it.hasAttribute("drawable")||it.setAttribute("drawable",""),it.parentNode!==N){N.appendChild(it),d.add(E),N.onpaint=ht=>{let gt=ht.changedElements;for(let Pt of d)gt.includes(Pt.image)&&(Pt.needsUpdate=!0)},N.requestPaint();return}let K;try{K=N.getElementImageDefaultSize(it)}catch(ht){if(ht.name!=="InvalidStateError")throw ht;N.requestPaint();return}let et=Math.ceil(K.width),X=Math.ceil(K.height);if(et===0||X===0)return;(mt||R.__width!==et||R.__height!==X)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,et,X,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=et,R.__height=X),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,it,{width:et,height:X}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ut.length>0){if(ft&&mt){let N=Ct(ut[0]);e.texStorage2D(i.TEXTURE_2D,kt,P,N.width,N.height)}for(let N=0,K=ut.length;N<K;N++)Q=ut[N],ft?wt&&e.texSubImage2D(i.TEXTURE_2D,N,0,0,H,at,Q):e.texImage2D(i.TEXTURE_2D,N,P,H,at,Q);E.generateMipmaps=!1}else if(ft){if(mt){let N=Ct(it);e.texStorage2D(i.TEXTURE_2D,kt,P,N.width,N.height)}wt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,H,at,it)}else e.texImage2D(i.TEXTURE_2D,0,P,H,at,it);w(E)&&E.mipmapsAutoUpdate===!0&&M(dt),St.__version=vt.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Ze(R,E,W){if(E.image.length!==6)return;let dt=be(R,E),ot=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+W);let vt=n.get(ot);if(ot.version!==vt.__version||dt===!0){e.activeTexture(i.TEXTURE0+W);let St=ce.getPrimaries(ce.workingColorSpace),st=E.colorSpace===Ni?null:ce.getPrimaries(E.colorSpace),it=E.colorSpace===Ni||St===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let H=E.isCompressedTexture||E.image[0].isCompressedTexture,at=E.image[0]&&E.image[0].isDataTexture,P=[];for(let X=0;X<6;X++)!H&&!at?P[X]=v(E.image[X],!0,s.maxCubemapSize):P[X]=at?E.image[X].image:E.image[X],P[X]=_t(E,P[X]);let Q=P[0],ut=r.convert(E.format,E.colorSpace),ft=r.convert(E.type),mt=_(E.internalFormat,ut,ft,E.normalized,E.colorSpace),wt=E.isVideoTexture!==!0,kt=vt.__version===void 0||dt===!0,N=ot.dataReady,K=S(E,Q);Qt(i.TEXTURE_CUBE_MAP,E);let et;if(E.isDepthTexture){if(mt=p(E.format===fi,E.type),kt)if(wt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,mt,Q.width,Q.height);else for(let X=0;X<6;X++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,mt,Q.width,Q.height,0,ut,ft,null)}else if(H){wt&&kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,K,mt,Q.width,Q.height);for(let X=0;X<6;X++){et=P[X].mipmaps;for(let ht=0;ht<et.length;ht++){let gt=et[ht];E.format!==Kn?ut!==null?wt?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ht,0,0,gt.width,gt.height,ut,gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ht,mt,gt.width,gt.height,0,gt.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ht,0,0,gt.width,gt.height,ut,ft,gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ht,mt,gt.width,gt.height,0,ut,ft,gt.data)}}}else{if(et=E.mipmaps,wt&&kt){et.length>0&&K++;let X=Ct(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,K,mt,X.width,X.height)}for(let X=0;X<6;X++)if(at){wt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,P[X].width,P[X].height,ut,ft,P[X].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,mt,P[X].width,P[X].height,0,ut,ft,P[X].data);for(let ht=0;ht<et.length;ht++){let Pt=et[ht].image[X].image;wt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ht+1,0,0,Pt.width,Pt.height,ut,ft,Pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ht+1,mt,Pt.width,Pt.height,0,ut,ft,Pt.data)}}else{wt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,ut,ft,P[X]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,mt,ut,ft,P[X]);for(let ht=0;ht<et.length;ht++){let gt=et[ht];wt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ht+1,0,0,ut,ft,gt.image[X]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ht+1,mt,ut,ft,gt.image[X])}}}w(E)&&E.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),vt.__version=ot.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function ye(R,E,W,dt,ot,vt){let St=r.convert(W.format,W.colorSpace),st=r.convert(W.type),it=_(W.internalFormat,St,st,W.normalized,W.colorSpace),H=n.get(E),at=n.get(W);if(at.__renderTarget=E,!H.__hasExternalTextures){let P=Math.max(1,E.width>>vt),Q=Math.max(1,E.height>>vt);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,vt,it,P,Q,E.depth,0,St,st,null):e.texImage2D(ot,vt,it,P,Q,0,St,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),ct(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,ot,at.__webglTexture,0,xt(E)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,ot,at.__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function xn(R,E,W){if(i.bindRenderbuffer(i.RENDERBUFFER,R),E.depthBuffer){let dt=E.depthTexture,ot=dt&&dt.isDepthTexture?dt.type:null,vt=p(E.stencilBuffer,ot),St=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ct(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt(E),vt,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt(E),vt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,vt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,R)}else{let dt=E.textures;for(let ot=0;ot<dt.length;ot++){let vt=dt[ot],St=r.convert(vt.format,vt.colorSpace),st=r.convert(vt.type),it=_(vt.internalFormat,St,st,vt.normalized,vt.colorSpace);ct(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt(E),it,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt(E),it,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,it,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ke(R,E,W){let dt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ot=n.get(E.depthTexture);ot.__renderTarget=E;let vt=dt?E.depthTexture.image[0]:E.depthTexture.image;(!ot.__webglTexture||vt.width!==E.width||vt.height!==E.height)&&(vt.width=E.width,vt.height=E.height,E.depthTexture.needsUpdate=!0),dt?bt(E.depthTexture,0):Mt(E.depthTexture,0);let St=ot.__webglTexture,st=xt(E),it=dt?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,H=E.depthTexture.format===fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===ai)ct(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,it,St,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,H,it,St,0);else if(E.depthTexture.format===fi)ct(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,it,St,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,H,it,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function F(R){let E=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let dt=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),dt){let ot=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,dt.removeEventListener("dispose",ot)};dt.addEventListener("dispose",ot),E.__depthDisposeCallback=ot}E.__boundDepthTexture=dt}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let dt=0;dt<6;dt++)ke(E.__webglFramebuffer[dt],R,dt);else R.texture.mipmaps.length>0?ke(E.__webglFramebuffer[0],R,0):ke(E.__webglFramebuffer,R,0);else if(W){E.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[dt]),E.__webglDepthbuffer[dt]===void 0)E.__webglDepthbuffer[dt]=i.createRenderbuffer(),xn(E.__webglDepthbuffer[dt],R,!1);else{let ot=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=E.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,vt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),xn(E.__webglDepthbuffer,R,!1);else{let ot=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,vt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Z(R,E,W){let dt=n.get(R);E!==void 0&&ye(dt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&F(R)}function rt(R){let E=R.texture,W=n.get(R),dt=n.get(E);R.addEventListener("dispose",D),L(R);let ot=R.textures,vt=R.isWebGLCubeRenderTarget===!0,St=ot.length>1;if(St||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=E.version,a.memory.textures++),vt){W.__webglFramebuffer=[];for(let st=0;st<6;st++)if(E.mipmaps.length>0){W.__webglFramebuffer[st]=[];for(let it=0;it<E.mipmaps.length;it++)W.__webglFramebuffer[st][it]=i.createFramebuffer()}else W.__webglFramebuffer[st]=i.createFramebuffer()}else{if(E.mipmaps.length>0){W.__webglFramebuffer=[];for(let st=0;st<E.mipmaps.length;st++)W.__webglFramebuffer[st]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(St)for(let st=0,it=ot.length;st<it;st++){let H=n.get(ot[st]);H.__webglTexture===void 0&&(H.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&ct(R)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let st=0;st<ot.length;st++){let it=ot[st];W.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[st]);let H=r.convert(it.format,it.colorSpace),at=r.convert(it.type),P=_(it.internalFormat,H,at,it.normalized,it.colorSpace,R.isXRRenderTarget===!0),Q=xt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,P,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,W.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),xn(W.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),Qt(i.TEXTURE_CUBE_MAP,E);for(let st=0;st<6;st++)if(E.mipmaps.length>0)for(let it=0;it<E.mipmaps.length;it++)ye(W.__webglFramebuffer[st][it],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,it);else ye(W.__webglFramebuffer[st],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);w(E)?M(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(St){for(let st=0,it=ot.length;st<it;st++){let H=ot[st],at=n.get(H),P=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(P=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,at.__webglTexture),Qt(P,H),ye(W.__webglFramebuffer,R,H,i.COLOR_ATTACHMENT0+st,P,0),w(H)&&M(P)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(st=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,dt.__webglTexture),Qt(st,E),E.mipmaps.length>0)for(let it=0;it<E.mipmaps.length;it++)ye(W.__webglFramebuffer[it],R,E,i.COLOR_ATTACHMENT0,st,it);else ye(W.__webglFramebuffer,R,E,i.COLOR_ATTACHMENT0,st,0);w(E)?M(st):E.mipmaps.length>0&&i.texParameteri(st,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&F(R)}function C(R){let E=R.textures;for(let W=0,dt=E.length;W<dt;W++){let ot=E[W];if(w(ot)&&ot.mipmapsAutoUpdate===!0){let vt=b(R),St=n.get(ot).__webglTexture;e.bindTexture(vt,St),M(vt),e.unbindTexture()}}}let pt=[];function Nt(R){if(R.samples>0){if(ct(R)===!1){let E=R.textures,W=R.width,dt=R.height,ot=i.COLOR_BUFFER_BIT,vt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(R),st=E.length>1;if(st)for(let H=0;H<E.length;H++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let H=0;H<E.length;H++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[H]);let at=n.get(E[H]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,at,0)}i.blitFramebuffer(0,0,W,dt,0,0,W,dt,ot,i.NEAREST),l===!0&&(pt.length=0,pt.push(i.COLOR_ATTACHMENT0+H),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&pt.push(vt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let H=0;H<E.length;H++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,St.__webglColorRenderbuffer[H]);let at=n.get(E[H]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.TEXTURE_2D,at,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let E=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function xt(R){return Math.min(s.maxSamples,R.samples)}function ct(R){let E=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ht(R){let E=a.render.frame;h.get(R)!==E&&(h.set(R,E),R.update())}function _t(R,E){let W=R.colorSpace,dt=R.format,ot=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==kr&&W!==Ni&&(ce.getTransfer(W)===Me?(dt!==Kn||ot!==yn)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",W)),E}function Ct(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=qt,this.resetTextureUnits=k,this.getTextureUnits=Et,this.setTextureUnits=Rt,this.setTexture2D=Mt,this.setTexture2DArray=Dt,this.setTexture3D=Gt,this.setTextureCube=bt,this.rebindTextures=Z,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=F,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=ct,this.dispose=V}function Av(i,t){function e(n,s=Ni){let r,a=ce.getTransfer(s);if(n===yn)return i.UNSIGNED_BYTE;if(n===hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ul)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Th)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bh)return i.BYTE;if(n===Eh)return i.SHORT;if(n===fr)return i.UNSIGNED_SHORT;if(n===cl)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===Jn)return i.HALF_FLOAT;if(n===Ah)return i.ALPHA;if(n===Rh)return i.RGB;if(n===Kn)return i.RGBA;if(n===ai)return i.DEPTH_COMPONENT;if(n===fi)return i.DEPTH_STENCIL;if(n===dl)return i.RED;if(n===fl)return i.RED_INTEGER;if(n===ts)return i.RG;if(n===pl)return i.RG_INTEGER;if(n===ml)return i.RGBA_INTEGER;if(n===ya||n===Ma||n===Sa||n===ba)if(a===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gl||n===xl||n===_l||n===vl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yl||n===Ml||n===Sl||n===bl||n===El||n===Ea||n===wl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yl||n===Ml)return a===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===bl)return r.COMPRESSED_R11_EAC;if(n===El)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ea)return r.COMPRESSED_RG11_EAC;if(n===wl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Tl||n===Al||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Tl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Al)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Il)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ll)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ul)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ol)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kl||n===Gl||n===Hl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===kl)return a===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vl||n===Wl||n===wa||n===Xl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Rv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cv=`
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

}`,Zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ia(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ui({vertexShader:Rv,fragmentShader:Cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jh=class extends oi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,m=null,g=null,y=typeof XRWebGLBinding<"u",x=new Zh,f={},v=e.getContextAttributes(),w=null,M=null,b=[],_=[],p=new Ot,S=null,L=null,T=new cn;T.viewport=new Ie;let U=new cn;U.viewport=new Ie;let D=[T,U],I=new al,B=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let Mt=b[nt];return Mt===void 0&&(Mt=new sr,b[nt]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function(nt){let Mt=b[nt];return Mt===void 0&&(Mt=new sr,b[nt]=Mt),Mt.getGripSpace()},this.getHand=function(nt){let Mt=b[nt];return Mt===void 0&&(Mt=new sr,b[nt]=Mt),Mt.getHandSpace()};function j(nt){let Mt=_.indexOf(nt.inputSource);if(Mt===-1)return;let Dt=b[Mt];Dt!==void 0&&(Dt.update(nt.inputSource,nt.frame,c||a),Dt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function $(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",lt);for(let nt=0;nt<b.length;nt++){let Mt=_[nt];Mt!==null&&(_[nt]=null,b[nt].disconnect(Mt))}B=null,V=null,x.reset();for(let nt in f)delete f[nt];if(t.setRenderTarget(w),m=null,u=null,d=null,s=null,M=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(p.width,p.height,!1),L!==null){let nt=L.camera;nt.fov=L.fov,nt.zoom=L.zoom,nt.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){o=nt,n.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",$),s.addEventListener("inputsourceschange",lt),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(p),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Dt=null,Gt=null,bt=null;v.depth&&(bt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Dt=v.stencil?fi:ai,Gt=v.stencil?Ts:Zn);let Wt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Wt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new En(u.textureWidth,u.textureHeight,{format:Kn,type:yn,depthTexture:new Ri(u.textureWidth,u.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,Dt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Dt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Dt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new En(m.framebufferWidth,m.framebufferHeight,{format:Kn,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),qt.setContext(s),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function lt(nt){for(let Mt=0;Mt<nt.removed.length;Mt++){let Dt=nt.removed[Mt],Gt=_.indexOf(Dt);Gt>=0&&(_[Gt]=null,b[Gt].disconnect(Dt))}for(let Mt=0;Mt<nt.added.length;Mt++){let Dt=nt.added[Mt],Gt=_.indexOf(Dt);if(Gt===-1){for(let Wt=0;Wt<b.length;Wt++)if(Wt>=_.length){_.push(Dt),Gt=Wt;break}else if(_[Wt]===null){_[Wt]=Dt,Gt=Wt;break}if(Gt===-1)break}let bt=b[Gt];bt&&bt.connect(Dt)}}function q(nt,Mt){Mt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(Mt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let Mt=nt.near,Dt=nt.far;x.texture!==null&&(x.depthNear>0&&(Mt=x.depthNear),x.depthFar>0&&(Dt=x.depthFar)),I.near=U.near=T.near=Mt,I.far=U.far=T.far=Dt,(B!==I.near||V!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),B=I.near,V=I.far),I.layers.mask=nt.layers.mask|6,T.layers.mask=I.layers.mask&-5,U.layers.mask=I.layers.mask&-3;let Gt=nt.parent,bt=I.cameras;q(I,Gt);for(let Wt=0;Wt<bt.length;Wt++)q(bt[Wt],Gt);I.projectionMatrix.copy(T.projectionMatrix),I.projectionMatrixInverse.copy(T.projectionMatrixInverse),L===null&&nt.isPerspectiveCamera&&(L={camera:nt,fov:nt.fov,zoom:nt.zoom}),k(nt,I,Gt)};function k(nt,Mt,Dt){Dt===null?nt.matrix.copy(Mt.matrixWorld):(nt.matrix.copy(Dt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(Mt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(Mt.projectionMatrix),nt.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=Vr*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(nt){l=nt,u!==null&&(u.fixedFoveation=nt),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=nt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(I)},this.getCameraTexture=function(nt){return f[nt]};let Et=null;function Rt(nt,Mt){if(h=Mt.getViewerPose(c||a),g=Mt,h!==null){let Dt=h.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let Gt=!1;Dt.length!==I.cameras.length&&(I.cameras.length=0,Gt=!0);for(let Bt=0;Bt<Dt.length;Bt++){let Qt=Dt[Bt],be=null;if(m!==null)be=m.getViewport(Qt);else{let Re=d.getViewSubImage(u,Qt);be=Re.viewport,Bt===0&&(t.setRenderTargetTextures(M,Re.colorTexture,Re.depthStencilTexture),t.setRenderTarget(M))}let te=D[Bt];te===void 0&&(te=new cn,te.layers.enable(Bt),te.viewport=new Ie,D[Bt]=te),te.matrix.fromArray(Qt.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(Qt.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(be.x,be.y,be.width,be.height),Bt===0&&(I.matrix.copy(te.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Gt===!0&&I.cameras.push(te)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let Bt=d.getDepthInformation(Dt[0]);Bt&&Bt.isValid&&Bt.texture&&x.init(Bt,s.renderState)}if(bt&&bt.includes("camera-access")&&y){t.state.unbindTexture(),d=n.getBinding();for(let Bt=0;Bt<Dt.length;Bt++){let Qt=Dt[Bt].camera;if(Qt){let be=f[Qt];be||(be=new ia,f[Qt]=be);let te=d.getCameraImage(Qt);be.sourceTexture=te}}}}for(let Dt=0;Dt<b.length;Dt++){let Gt=_[Dt],bt=b[Dt];Gt!==null&&bt!==void 0&&bt.update(Gt,Mt,c||a)}Et&&Et(nt,Mt),Mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Mt}),g=null}let qt=new Of;qt.setAnimationLoop(Rt),this.setAnimationLoop=function(nt){Et=nt},this.dispose=function(){}}},Iv=new ue,Yf=new Jt;Yf.set(-1,0,0,0,1,0,0,0,1);function Pv(i,t){function e(x,f){x.matrixAutoUpdate===!0&&x.updateMatrix(),f.value.copy(x.matrix)}function n(x,f){f.color.getRGB(x.fogColor.value,Fh(i)),f.isFog?(x.fogNear.value=f.near,x.fogFar.value=f.far):f.isFogExp2&&(x.fogDensity.value=f.density)}function s(x,f,v,w,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(x,f):f.isMeshLambertMaterial?(r(x,f),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(x,f),d(x,f)):f.isMeshPhongMaterial?(r(x,f),h(x,f),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(x,f),u(x,f),f.isMeshPhysicalMaterial&&m(x,f,M)):f.isMeshMatcapMaterial?(r(x,f),g(x,f)):f.isMeshDepthMaterial?r(x,f):f.isMeshDistanceMaterial?(r(x,f),y(x,f)):f.isMeshNormalMaterial?r(x,f):f.isLineBasicMaterial?(a(x,f),f.isLineDashedMaterial&&o(x,f)):f.isPointsMaterial?l(x,f,v,w):f.isSpriteMaterial?c(x,f):f.isShadowMaterial?(x.color.value.copy(f.color),x.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(x,f){x.opacity.value=f.opacity,f.color&&x.diffuse.value.copy(f.color),f.emissive&&x.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(x.map.value=f.map,e(f.map,x.mapTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,e(f.alphaMap,x.alphaMapTransform)),f.bumpMap&&(x.bumpMap.value=f.bumpMap,e(f.bumpMap,x.bumpMapTransform),x.bumpScale.value=f.bumpScale,f.side===qe&&(x.bumpScale.value*=-1)),f.normalMap&&(x.normalMap.value=f.normalMap,e(f.normalMap,x.normalMapTransform),x.normalScale.value.copy(f.normalScale),f.side===qe&&x.normalScale.value.negate()),f.displacementMap&&(x.displacementMap.value=f.displacementMap,e(f.displacementMap,x.displacementMapTransform),x.displacementScale.value=f.displacementScale,x.displacementBias.value=f.displacementBias),f.emissiveMap&&(x.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,x.emissiveMapTransform)),f.specularMap&&(x.specularMap.value=f.specularMap,e(f.specularMap,x.specularMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest);let v=t.get(f),w=v.envMap,M=v.envMapRotation;w&&(x.envMap.value=w,x.envMapRotation.value.setFromMatrix4(Iv.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Yf),x.reflectivity.value=f.reflectivity,x.ior.value=f.ior,x.refractionRatio.value=f.refractionRatio),f.lightMap&&(x.lightMap.value=f.lightMap,x.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,x.lightMapTransform)),f.aoMap&&(x.aoMap.value=f.aoMap,x.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,x.aoMapTransform))}function a(x,f){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,f.map&&(x.map.value=f.map,e(f.map,x.mapTransform))}function o(x,f){x.dashSize.value=f.dashSize,x.totalSize.value=f.dashSize+f.gapSize,x.scale.value=f.scale}function l(x,f,v,w){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.size.value=f.size*v,x.scale.value=w*.5,f.map&&(x.map.value=f.map,e(f.map,x.uvTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,e(f.alphaMap,x.alphaMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest)}function c(x,f){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.rotation.value=f.rotation,f.map&&(x.map.value=f.map,e(f.map,x.mapTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,e(f.alphaMap,x.alphaMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest)}function h(x,f){x.specular.value.copy(f.specular),x.shininess.value=Math.max(f.shininess,1e-4)}function d(x,f){f.gradientMap&&(x.gradientMap.value=f.gradientMap)}function u(x,f){x.metalness.value=f.metalness,f.metalnessMap&&(x.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,x.metalnessMapTransform)),x.roughness.value=f.roughness,f.roughnessMap&&(x.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,x.roughnessMapTransform)),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)}function m(x,f,v){x.ior.value=f.ior,f.diffuseRoughness>0&&(x.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),f.sheen>0&&(x.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),x.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(x.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,x.sheenColorMapTransform)),f.sheenRoughnessMap&&(x.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,x.sheenRoughnessMapTransform))),f.clearcoat>0&&(x.clearcoat.value=f.clearcoat,x.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(x.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,x.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(x.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===qe&&x.clearcoatNormalScale.value.negate())),f.dispersion>0&&(x.dispersion.value=f.dispersion),f.retroreflectivity>0&&(x.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(x.iridescence.value=f.iridescence,x.iridescenceIOR.value=f.iridescenceIOR,x.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(x.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,x.iridescenceMapTransform)),f.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),f.transmission>0&&(x.transmission.value=f.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(x.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,x.transmissionMapTransform)),x.thickness.value=f.thickness,f.thicknessMap&&(x.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=f.attenuationDistance,x.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(x.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(x.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=f.specularIntensity,x.specularColor.value.copy(f.specularColor),f.specularColorMap&&(x.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,x.specularColorMapTransform)),f.specularIntensityMap&&(x.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,f){f.matcap&&(x.matcap.value=f.matcap)}function y(x,f){let v=t.get(f).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Lv(i,t,e,n){let s={},r={};function a(v,w){let M=w.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,w){let M=s[v.id];M===void 0&&(g(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",x));let b=w.program;n.updateUBOMapping(v,b);let _=t.render.frame;r[v.id]!==_&&(c(v),r[v.id]=_)}function l(v){let w=i.createBuffer(),M=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(v){let w=s[v.id],M=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let _=0,p=M.length;_<p;_++){let S=M[_];if(Array.isArray(S))for(let L=0,T=S.length;L<T;L++)h(S[L],_,L,b);else h(S,_,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,w,M,b){if(u(v,w,M,b)===!0){let _=v.__offset,p=v.value;if(Array.isArray(p)){let S=0;for(let L=0;L<p.length;L++){let T=p[L],U=y(T,!0);d(T,v.__data,S),S+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,v.__data)}}function d(v,w,M){typeof v=="number"||typeof v=="boolean"?w[M]=v:v.isMatrix3?(w[M]=v.elements[0],w[M+1]=v.elements[1],w[M+2]=v.elements[2],w[M+3]=0,w[M+4]=v.elements[3],w[M+5]=v.elements[4],w[M+6]=v.elements[5],w[M+7]=0,w[M+8]=v.elements[6],w[M+9]=v.elements[7],w[M+10]=v.elements[8],w[M+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-M),M):v.toArray(w,M)}function u(v,w,M,b){let _=v.value,p=w+"_"+M;if(Array.isArray(_)){b[p]===void 0&&(b[p]=[]);let S=b[p],L=!1;for(let T=0;T<_.length;T++)m(_[T],S,T)===!0&&(L=!0);return L}return m(_,b,p)}function m(v,w,M){if(w[M]===void 0)return typeof v=="number"||typeof v=="boolean"?w[M]=v:ArrayBuffer.isView(v)?w[M]=v.slice():w[M]=v.clone(),!0;{let b=w[M];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return w[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function g(v){let w=v.uniforms,M=0,b=16;for(let p=0,S=w.length;p<S;p++){let L=Array.isArray(w[p])?w[p]:[w[p]];for(let T=0,U=L.length;T<U;T++){let D=L[T],I=Array.isArray(D.value)?D.value:[D.value],B=Array.isArray(w[p])||Array.isArray(D.value),V=M;for(let $=0,lt=I.length;$<lt;$++){let q=I[$],k=y(q,B),Et=M%b,Rt=Et%k.boundary,qt=Et+Rt;M+=Rt,qt!==0&&b-qt<k.storage&&(M+=b-qt),$===0&&(V=M),M+=k.storage}let j=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new j((M-V)/Float32Array.BYTES_PER_ELEMENT),D.__offset=V}}let _=M%b;return _>0&&(M+=b-_),v.__size=M,v.__cache={},this}function y(v,w){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function x(v){let w=v.target;w.removeEventListener("dispose",x),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function f(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:f}}var Dv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pi=null;function Nv(){return pi===null&&(pi=new Kr(Dv,16,16,ts,Jn),pi.name="DFG_LUT",pi.minFilter=fn,pi.magFilter=fn,pi.wrapS=si,pi.wrapT=si,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}var Kl=class{constructor(t={}){let{canvas:e=lf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:m=yn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=m,x=new Set([ml,pl,fl]),f=new Set([yn,Zn,fr,Ts,hl,ul]),v=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,_=null,p=[],S=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,U=!1,D=null,I=null,B=null,V=null;this._outputColorSpace=Ge;let j=0,$=0,lt=null,q=-1,k=null,Et=new Ie,Rt=new Ie,qt=null,nt=new Yt(0),Mt=0,Dt=e.width,Gt=e.height,bt=1,Wt=null,Le=null,Bt=new Ie(0,0,Dt,Gt),Qt=new Ie(0,0,Dt,Gt),be=!1,te=new Yi,Re=new Fo,Ee=!1,Ze=!1,ye=new ue,xn=new O,ke=new Ie,F={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Z=!1;function rt(){return lt===null?bt:1}let C=n;function pt(A,z){return e.getContext(A,z)}let Nt,xt,ct,Ht,_t,Ct,R,E,W,dt,ot,vt,St,st,it,H,at,P,Q,ut,ft,mt,wt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",et,!1),e.addEventListener("webglcontextcreationerror",X,!1),C===null){let z="webgl2";if(C=pt(z,A),C===null)throw pt(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(A){throw e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",et,!1),e.removeEventListener("webglcontextcreationerror",X,!1),$t("WebGLRenderer: "+A.message),A}function kt(){Nt=new Xx(C),Nt.init(),ft=new Av(C,Nt),xt=new Nx(C,Nt,t,ft),ct=new wv(C,Nt),xt.reversedDepthBuffer&&u&&ct.buffers.depth.setReversed(!0),I=C.createFramebuffer(),B=C.createFramebuffer(),V=C.createFramebuffer(),Ht=new $x(C),_t=new uv,Ct=new Tv(C,Nt,ct,_t,xt,ft,Ht),R=new Wx(T),E=new Ym(C),mt=new Lx(C,E),W=new qx(C,E,Ht,mt),dt=new Jx(C,W,E,mt,Ht),P=new Zx(C,xt,Ct),it=new Ux(_t),ot=new hv(T,R,Nt,xt,mt,it),vt=new Pv(T,_t),St=new fv,st=new vv(Nt),at=new Px(T,R,ct,dt,g,l),H=new Ev(T,dt,xt),wt=new Lv(C,Ht,xt,ct),Q=new Dx(C,Nt,Ht),ut=new Yx(C,Nt,Ht),Ht.programs=ot.programs,T.capabilities=xt,T.extensions=Nt,T.properties=_t,T.renderLists=St,T.shadowMap=H,T.state=ct,T.info=Ht}y!==yn&&(L=new jx(y,e.width,e.height,o,s,r));let N=new Jh(T,C);this.xr=N,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let A=Nt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Nt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(A){A===void 0||A===bt||(bt=A,this.setSize(Dt,Gt,!1))},this.getSize=function(A){return A.set(Dt,Gt)},this.setSize=function(A,z,tt=!0){if(N.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}Dt=A,Gt=z,e.width=Math.floor(A*bt),e.height=Math.floor(z*bt),tt===!0&&(e.style.width=A+"px",e.style.height=z+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(Dt*bt,Gt*bt).floor()},this.setDrawingBufferSize=function(A,z,tt){Dt=A,Gt=z,bt=tt,e.width=Math.floor(A*tt),e.height=Math.floor(z*tt),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,A,z)},this.setEffects=function(A){if(y===yn){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let z=0;z<A.length;z++)if(A[z].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Et)},this.getViewport=function(A){return A.copy(Bt)},this.setViewport=function(A,z,tt,Y){A.isVector4?Bt.set(A.x,A.y,A.z,A.w):Bt.set(A,z,tt,Y),ct.viewport(Et.copy(Bt).multiplyScalar(rt()).round())},this.getScissor=function(A){return A.copy(Qt)},this.setScissor=function(A,z,tt,Y){A.isVector4?Qt.set(A.x,A.y,A.z,A.w):Qt.set(A,z,tt,Y),ct.scissor(Rt.copy(Qt).multiplyScalar(rt()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(A){ct.setScissorTest(be=A)},this.setOpaqueSort=function(A){Wt=A},this.setTransparentSort=function(A){Le=A},this.getClearColor=function(A){return A.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor(...arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,tt=!0){let Y=0;if(A){let J=!1;if(lt!==null){let Tt=lt.texture.format;J=x.has(Tt)}if(J){let Tt=lt.texture.type,Ut=f.has(Tt),At=at.getClearColor(),Lt=at.getClearAlpha(),Vt=At.r,Zt=At.g,le=At.b;Ut?(v[0]=Vt,v[1]=Zt,v[2]=le,v[3]=Lt,C.clearBufferuiv(C.COLOR,0,v)):(w[0]=Vt,w[1]=Zt,w[2]=le,w[3]=Lt,C.clearBufferiv(C.COLOR,0,w))}else Y|=C.COLOR_BUFFER_BIT}z&&(Y|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(Y|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&C.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",et,!1),e.removeEventListener("webglcontextcreationerror",X,!1),L!==null&&L.dispose(),at.dispose(),St.dispose(),st.dispose(),Ct.dispose(),_t.dispose(),R.dispose(),dt.dispose(),W.dispose(),mt.dispose(),wt.dispose(),ot.dispose(),N.dispose(),N.removeEventListener("sessionstart",_n),N.removeEventListener("sessionend",ki),Gi.stop()};function K(A){A.preventDefault(),Dh("WebGLRenderer: Context Lost."),U=!0}function et(){Dh("WebGLRenderer: Context Restored."),U=!1;let A=Ht.autoReset,z=H.enabled,tt=H.autoUpdate,Y=H.needsUpdate,J=H.type;kt(),Ht.autoReset=A,H.enabled=z,H.autoUpdate=tt,H.needsUpdate=Y,H.type=J}function X(A){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ht(A){let z=A.target;z.removeEventListener("dispose",ht),gt(z)}function gt(A){Pt(A),_t.remove(A)}function Pt(A){let z=_t.get(A).programs;z!==void 0&&(z.forEach(function(tt){ot.releaseProgram(tt)}),(A.isShaderMaterial||A.isNodeMaterial)&&ot.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,tt,Y,J,Tt){z===null&&(z=F);let Ut=J.isMesh&&J.matrixWorld.determinantAffine()<0,At=Zp(A,z,tt,Y,J);ct.setMaterial(Y,Ut);let Lt=tt.index,Vt=1;if(Y.wireframe===!0){if(Lt=W.getWireframeAttribute(tt),Lt===void 0)return;Vt=2}let Zt=tt.drawRange,le=tt.attributes.position,zt=Zt.start*Vt,re=(Zt.start+Zt.count)*Vt;Tt!==null&&(zt=Math.max(zt,Tt.start*Vt),re=Math.min(re,(Tt.start+Tt.count)*Vt)),Lt!==null?(zt=Math.max(zt,0),re=Math.min(re,Lt.count)):le!=null&&(zt=Math.max(zt,0),re=Math.min(re,le.count));let Be=re-zt;if(Be<0||Be===1/0)return;mt.setup(J,Y,At,tt,Lt);let Ce,Te=Q;if(Lt!==null&&(Ce=E.get(Lt),Te=ut,Te.setIndex(Ce)),J.isMesh)Y.wireframe===!0?(ct.setLineWidth(Y.wireframeLinewidth*rt()),Te.setMode(C.LINES)):Te.setMode(C.TRIANGLES);else if(J.isLine){let rn=Y.linewidth;rn===void 0&&(rn=1),ct.setLineWidth(rn*rt()),J.isLineSegments?Te.setMode(C.LINES):J.isLineLoop?Te.setMode(C.LINE_LOOP):Te.setMode(C.LINE_STRIP)}else J.isPoints?Te.setMode(C.POINTS):J.isSprite&&Te.setMode(C.TRIANGLES);if(J.isBatchedMesh)if(Nt.get("WEBGL_multi_draw"))Te.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let rn=J._multiDrawStarts,Ft=J._multiDrawCounts,dn=J._multiDrawCount,_e=Lt?E.get(Lt).bytesPerElement:1,ds=_t.get(Y).currentProgram.getUniforms();for(let an=0;an<dn;an++)ds.setValue(C,"_gl_DrawID",an),Te.render(rn[an]/_e,Ft[an])}else if(J.isInstancedMesh)Te.renderInstances(zt,Be,J.count);else if(tt.isInstancedBufferGeometry){let rn=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Ft=Math.min(tt.instanceCount,rn);Te.renderInstances(zt,Be,Ft)}else Te.render(zt,Be)};function oe(A,z,tt,Y){D!==null&&A.isNodeMaterial&&D.setObject(Y,A),Ee===!0&&it.setState(A,tt,!1),A.transparent===!0&&A.side===Bn&&A.forceSinglePass===!1?(A.side=qe,A.needsUpdate=!0,Cr(A,z,Y),A.side=ji,A.needsUpdate=!0,Cr(A,z,Y),A.side=Bn):Cr(A,z,Y)}this.compile=function(A,z,tt=null){tt===null&&(tt=A),D!==null&&D.renderStart(A,z,tt),_=st.get(tt),_.init(z),S.push(_),tt.traverseVisible(function(J){J.isLight&&J.layers.test(z.layers)&&(_.pushLight(J),J.castShadow&&_.pushShadow(J))}),A!==tt&&A.traverseVisible(function(J){J.isLight&&J.layers.test(z.layers)&&(_.pushLight(J),J.castShadow&&_.pushShadow(J))}),_.setupLights(),D!==null&&D.updateLights(_.state.lightsArray),Ze=this.localClippingEnabled,Ee=it.init(this.clippingPlanes,Ze),Ee===!0&&it.setGlobalState(this.clippingPlanes,z),D!==null&&H.render(_.state.shadowsArray,tt,z);let Y=new Set;return A.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Tt=J.material;if(Tt)if(Array.isArray(Tt))for(let Ut=0;Ut<Tt.length;Ut++){let At=Tt[Ut];oe(At,tt,z,J),Y.add(At)}else oe(Tt,tt,z,J),Y.add(Tt)}),_=S.pop(),D!==null&&D.renderEnd(),Y},this.compileAsync=function(A,z,tt=null){let Y=this.compile(A,z,tt);return new Promise(J=>{function Tt(){if(Y.forEach(function(Ut){let Lt=_t.get(Ut).currentProgram;(Lt===void 0||Lt.isReady())&&Y.delete(Ut)}),Y.size===0){J(A);return}setTimeout(Tt,10)}Nt.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let xe=null;function ge(A){xe&&xe(A)}function _n(){Gi.stop()}function ki(){Gi.start()}let Gi=new Of;Gi.setAnimationLoop(ge),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(A){xe=A,N.setAnimationLoop(A),A===null?Gi.stop():Gi.start()},N.addEventListener("sessionstart",_n),N.addEventListener("sessionend",ki),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;D!==null&&D.renderStart(A,z);let tt=N.enabled===!0&&N.isPresenting===!0,Y=L!==null&&(lt===null||tt)&&L.begin(T,lt);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),N.enabled===!0&&N.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(N.cameraAutoUpdate===!0&&N.updateCamera(z),z=N.getCamera()),A.isScene===!0&&A.onBeforeRender(T,A,z,lt),_=st.get(A,S.length),_.init(z),_.state.textureUnits=Ct.getTextureUnits(),S.push(_),ye.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Re.setFromArrayCamera(z):te.setFromProjectionMatrix(ye,Nn,z.reversedDepth),Ze=this.localClippingEnabled,Ee=it.init(this.clippingPlanes,Ze),b=St.get(A,p.length),b.init(),p.push(b),this.info.render.frame++,N.enabled===!0&&N.isPresenting===!0){let Ut=T.xr.getDepthSensingMesh();Ut!==null&&Ln(Ut,z,-1/0,T.sortObjects)}Ln(A,z,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(_.state.lightsArray),T.sortObjects===!0&&b.sort(Wt,Le),Z=N.enabled===!1||N.isPresenting===!1||N.hasDepthSensing()===!1,Z&&at.addToRenderList(b,A),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&it.beginShadows();let J=_.state.shadowsArray;if(H.render(J,A,z),Ee===!0&&it.endShadows(),(Y&&L.hasRenderPass())===!1){let Ut=b.opaque,At=b.transmissive;if(_.setupLights(),z.isArrayCamera){let Lt=z.cameras;if(At.length>0)for(let Vt=0,Zt=Lt.length;Vt<Zt;Vt++){let le=Lt[Vt];Bu(Ut,At,A,le)}Z&&at.render(A);for(let Vt=0,Zt=Lt.length;Vt<Zt;Vt++){let le=Lt[Vt];Ou(b,A,le,le.viewport)}}else At.length>0&&Bu(Ut,At,A,z),Z&&at.render(A),Ou(b,A,z)}lt!==null&&$===0&&(Ct.updateMultisampleRenderTarget(lt),Ct.updateRenderTargetMipmap(lt)),Y&&L.end(T),A.isScene===!0&&A.onAfterRender(T,A,z),mt.resetDefaultState(),q=-1,k=null,S.pop(),S.length>0?(_=S[S.length-1],Ct.setTextureUnits(_.state.textureUnits),Ee===!0&&it.setGlobalState(T.clippingPlanes,_.state.camera)):_=null,p.pop(),p.length>0?b=p[p.length-1]:b=null,D!==null&&D.renderEnd()};function Ln(A,z,tt,Y){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)tt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)_.pushLight(A),A.castShadow&&_.pushShadow(A);else if(A.isSprite){let Ut=z.isArrayCamera?Re:te;if(!A.frustumCulled||A.intersectsFrustum(Ut)){Y&&ke.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ye);let At=dt.update(A),Lt=A.material;Lt.visible&&b.push(A,At,Lt,tt,ke.z,null,z)}}else if(A.isMesh||A.isLine||A.isPoints){let Ut=z.isArrayCamera?Re:te;if(!A.frustumCulled||A.intersectsFrustum(Ut)){let At=dt.update(A),Lt=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ke.copy(A.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),ke.copy(At.boundingSphere.center)),ke.applyMatrix4(A.matrixWorld).applyMatrix4(ye)),Array.isArray(Lt)){let Vt=At.groups;for(let Zt=0,le=Vt.length;Zt<le;Zt++){let zt=Vt[Zt],re=Lt[zt.materialIndex];re&&re.visible&&b.push(A,At,re,tt,ke.z,zt,z)}}else Lt.visible&&b.push(A,At,Lt,tt,ke.z,null,z)}}}let Tt=A.children;for(let Ut=0,At=Tt.length;Ut<At;Ut++)Ln(Tt[Ut],z,tt,Y)}function Ou(A,z,tt,Y){let{opaque:J,transmissive:Tt,transparent:Ut}=A;_.setupLightsView(tt),Ee===!0&&it.setGlobalState(T.clippingPlanes,tt),Y&&ct.viewport(Et.copy(Y)),J.length>0&&Va(J,z,tt),Tt.length>0&&Va(Tt,z,tt),Ut.length>0&&Va(Ut,z,tt),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Bu(A,z,tt,Y){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[Y.id]===void 0){let zt=Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[Y.id]=new En(1,1,{generateMipmaps:!0,type:zt?Jn:yn,minFilter:ws,samples:Math.max(4,xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let Tt=_.state.transmissionRenderTarget[Y.id],Ut=Y.viewport||Et;Tt.setSize(Ut.z*T.transmissionResolutionScale,Ut.w*T.transmissionResolutionScale);let At=T.getRenderTarget(),Lt=T.getActiveCubeFace(),Vt=T.getActiveMipmapLevel();T.setRenderTarget(Tt),T.getClearColor(nt),Mt=T.getClearAlpha(),Mt<1&&T.setClearColor(16777215,.5),T.clear(),Z&&at.render(tt);let Zt=T.toneMapping;T.toneMapping=di;let le=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),_.setupLightsView(Y),Ee===!0&&it.setGlobalState(T.clippingPlanes,Y),Va(A,tt,Y),Ct.updateMultisampleRenderTarget(Tt),Ct.updateRenderTargetMipmap(Tt),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let re=0,Be=z.length;re<Be;re++){let Ce=z[re],{object:Te,geometry:rn,material:Ft,group:dn}=Ce;if(Ft.side===Bn&&Te.layers.test(Y.layers)){let _e=Ft.side;Ft.side=qe,Ft.needsUpdate=!0,zu(Te,tt,Y,rn,Ft,dn),Ft.side=_e,Ft.needsUpdate=!0,zt=!0}}zt===!0&&(Ct.updateMultisampleRenderTarget(Tt),Ct.updateRenderTargetMipmap(Tt))}T.setRenderTarget(At,Lt,Vt),T.setClearColor(nt,Mt),le!==void 0&&(Y.viewport=le),T.toneMapping=Zt}function Va(A,z,tt){let Y=z.isScene===!0?z.overrideMaterial:null;for(let J=0,Tt=A.length;J<Tt;J++){let Ut=A[J],{object:At,geometry:Lt,group:Vt}=Ut,Zt=Ut.material;Zt.allowOverride===!0&&Y!==null&&(Zt=Y),At.layers.test(tt.layers)&&zu(At,z,tt,Lt,Zt,Vt)}}function zu(A,z,tt,Y,J,Tt){D!==null&&J.isNodeMaterial&&D.setObject(A,J),A.onBeforeRender(T,z,tt,Y,J,Tt),A.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),J.onBeforeRender(T,z,tt,Y,A,Tt),J.transparent===!0&&J.side===Bn&&J.forceSinglePass===!1?(J.side=qe,J.needsUpdate=!0,T.renderBufferDirect(tt,z,Y,J,A,Tt),J.side=ji,J.needsUpdate=!0,T.renderBufferDirect(tt,z,Y,J,A,Tt),J.side=Bn):T.renderBufferDirect(tt,z,Y,J,A,Tt),A.onAfterRender(T,z,tt,Y,J,Tt)}function ku(A){let z=0;for(let tt of A)tt.texture!==null&&z++;return z}function Cr(A,z,tt){z.isScene!==!0&&(z=F);let Y=_t.get(A),J=_.state.lights,Tt=_.state.shadowsArray,Ut=J.state.version,At=ot.getParameters(A,J.state,Tt,z,tt,_.state.lightProbeGridArray),Lt=ot.getProgramCacheKey(At),Vt=Y.programs;Y.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?z.environment:null,Y.fog=z.fog;let Zt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Y.envMap=R.get(A.envMap||Y.environment,Zt),Y.envMapRotation=Y.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,Vt===void 0&&(A.addEventListener("dispose",ht),Vt=new Map,Y.programs=Vt,Y.programVariants=new Map);let le=Vt.get(Lt);if(le!==void 0){if(Y.currentProgram===le&&Y.lightsStateVersion===Ut)return Hu(A,At),le}else At.uniforms=ot.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,tt,At),A.onBeforeCompile(At,T),le=ot.acquireProgram(At,Lt),Vt.set(Lt,le),Y.uniforms=At.uniforms;let zt=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(zt.clippingPlanes=it.uniform),Hu(A,At),Y.needsLights=Kp(A),Y.lightsStateVersion=Ut,Y.needsLights&&(zt.ambientLightColor.value=J.state.ambient,zt.sunLights.value=J.state.sun,zt.sunLightShadows.value=J.state.sunShadow,zt.directionalLights.value=J.state.directional,zt.directionalLightShadows.value=J.state.directionalShadow,zt.spotLights.value=J.state.spot,zt.spotLightShadows.value=J.state.spotShadow,zt.rectAreaLights.value=J.state.rectArea,zt.ltc_1.value=J.state.rectAreaLTC1,zt.ltc_2.value=J.state.rectAreaLTC2,zt.pointLights.value=J.state.point,zt.pointLightShadows.value=J.state.pointShadow,zt.hemisphereLights.value=J.state.hemi,zt.sunShadowMatrix.value=J.state.sunShadowMatrix,zt.sunShadowCascade.value=J.state.sunShadowCascade,zt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,zt.spotLightMatrix.value=J.state.spotLightMatrix,zt.spotLightMap.value=J.state.spotLightMap,zt.pointShadowMatrix.value=J.state.pointShadowMatrix),Y.numLightProbeGrids=ku(_.state.lightProbeGridArray),Y.currentProgram=le,Y.uniformsList=null,le}function $p(A,z,tt,Y,J){let Tt=_t.get(A),Ut=Tt.currentProgram.id+","+Y+","+J,At=Tt.programVariants.get(Ut);return At===void 0?(At=Cr(A,z,tt),Tt.programVariants.set(Ut,At)):(Tt.currentProgram=At,Tt.uniformsList=null,Tt.outputColorSpace=Y,Tt.toneMapping=J),At}function Gu(A){if(A.uniformsList===null){let z=A.currentProgram.getUniforms();A.uniformsList=pr.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function Hu(A,z){let tt=_t.get(A);tt.outputColorSpace=z.outputColorSpace,tt.batching=z.batching,tt.batchingColor=z.batchingColor,tt.instancing=z.instancing,tt.instancingColor=z.instancingColor,tt.instancingMorph=z.instancingMorph,tt.skinning=z.skinning,tt.morphTargets=z.morphTargets,tt.morphNormals=z.morphNormals,tt.morphColors=z.morphColors,tt.morphTargetsCount=z.morphTargetsCount,tt.numClippingPlanes=z.numClippingPlanes,tt.numIntersection=z.numClipIntersection,tt.vertexAlphas=z.vertexAlphas,tt.vertexTangents=z.vertexTangents,tt.toneMapping=z.toneMapping}function Zp(A,z,tt,Y,J){z.isScene!==!0&&(z=F),Ct.resetTextureUnits();let Tt=z.fog,Ut=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?z.environment:null,At=lt===null?T.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:ce.workingColorSpace,Lt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Vt=R.get(Y.envMap||Ut,Lt),Zt=Y.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,le=!!tt.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),zt=!!tt.morphAttributes.position,re=!!tt.morphAttributes.normal,Be=!!tt.morphAttributes.color,Ce=di;Y.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Ce=T.toneMapping);let Te=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,rn=Te!==void 0?Te.length:0,Ft=_t.get(Y),dn=_.state.lights;if(Ee===!0&&(Ze===!0||A!==k)){let De=A===k&&Y.id===q;it.setState(Y,A,De)}let _e=!1,ds=!1;Y.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==dn.state.version||J.isBatchedMesh&&Ft.batching===!1||!J.isBatchedMesh&&Ft.batching===!0||J.isBatchedMesh&&Ft.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Ft.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Ft.instancing===!1||!J.isInstancedMesh&&Ft.instancing===!0||J.isSkinnedMesh&&Ft.skinning===!1||!J.isSkinnedMesh&&Ft.skinning===!0||J.isInstancedMesh&&Ft.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ft.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ft.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ft.instancingMorph===!1&&J.morphTexture!==null||Ft.envMap!==Vt||Y.fog===!0&&Ft.fog!==Tt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==it.numPlanes||Ft.numIntersection!==it.numIntersection)||Ft.vertexAlphas!==Zt||Ft.vertexTangents!==le||Ft.morphTargets!==zt||Ft.morphNormals!==re||Ft.morphColors!==Be||Ft.morphTargetsCount!==rn||Ft.numLightProbeGrids!==ku(_.state.lightProbeGridArray)?_e=!0:(Ft.outputColorSpace!==At||Ft.toneMapping!==Ce)&&(ds=!0):(_e=!0,Ft.__version=Y.version);let an=Ft.currentProgram;(_e===!0||ds===!0)&&(an=ds===!0?$p(Y,z,J,At,Ce):Cr(Y,z,J),D&&Y.isNodeMaterial&&D.onUpdateProgram(Y,an,Ft));let Wa=!1,Hi=!1,fs=!1,fe=an.getUniforms(),Je=Ft.uniforms;if(ct.useProgram(an.program)&&(Wa=!0,Hi=!0,fs=!0),Y.id!==q&&(q=Y.id,Hi=!0),Wa||k!==A){ct.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),fe.setValue(C,"projectionMatrix",A.projectionMatrix),fe.setValue(C,"viewMatrix",A.matrixWorldInverse);let We=fe.map.cameraPosition;We!==void 0&&We.setValue(C,xn.setFromMatrixPosition(A.matrixWorld)),xt.logarithmicDepthBuffer&&fe.setValue(C,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&fe.setValue(C,"isOrthographic",A.isOrthographicCamera===!0),k!==A&&(k=A,Hi=!0,fs=!0)}if(Ft.needsLights&&(dn.state.sunShadowMap.length>0&&fe.setValue(C,"sunShadowMap",dn.state.sunShadowMap,Ct),dn.state.directionalShadowMap.length>0&&fe.setValue(C,"directionalShadowMap",dn.state.directionalShadowMap,Ct),dn.state.spotShadowMap.length>0&&fe.setValue(C,"spotShadowMap",dn.state.spotShadowMap,Ct),dn.state.pointShadowMap.length>0&&fe.setValue(C,"pointShadowMap",dn.state.pointShadowMap,Ct)),J.isSkinnedMesh){fe.setOptional(C,J,"bindMatrix"),fe.setOptional(C,J,"bindMatrixInverse");let De=J.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),fe.setValue(C,"boneTexture",De.boneTexture,Ct))}J.isBatchedMesh&&(fe.setOptional(C,J,"batchingTexture"),fe.setValue(C,"batchingTexture",J._matricesTexture,Ct),fe.setOptional(C,J,"batchingIdTexture"),fe.setValue(C,"batchingIdTexture",J._indirectTexture,Ct),fe.setOptional(C,J,"batchingColorTexture"),J._colorsTexture!==null&&fe.setValue(C,"batchingColorTexture",J._colorsTexture,Ct));let Hn=tt.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&P.update(J,tt,an),(Hi||Ft.receiveShadow!==J.receiveShadow)&&(Ft.receiveShadow=J.receiveShadow,fe.setValue(C,"receiveShadow",J.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&z.environment!==null&&(Je.envMapIntensity.value=z.environmentIntensity),Je.dfgLUT!==void 0&&(Je.dfgLUT.value=Nv()),Hi){if(fe.setValue(C,"toneMappingExposure",T.toneMappingExposure),Ft.needsLights&&Jp(Je,fs),Tt&&Y.fog===!0&&vt.refreshFogUniforms(Je,Tt),vt.refreshMaterialUniforms(Je,Y,bt,Gt,_.state.transmissionRenderTarget[A.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){let De=M,We=0;for(let ei of _.state.lightProbeGridArray)ei.texture!==null&&(De.textures[We]=ei.texture,De.min[We]=ei.boundingBox.min,De.max[We]=ei.boundingBox.max,De.resolution[We]=ei.resolution,De.intensity[We]=ei.intensity,We++);for(let ei in De)De[ei].length=We;Je.probesSH.value=De.textures,Je.probesMin.value=De.min,Je.probesMax.value=De.max,Je.probesResolution.value=De.resolution,Je.probesIntensity.value=De.intensity}pr.upload(C,Gu(Ft),Je,Ct)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(pr.upload(C,Gu(Ft),Je,Ct),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&fe.setValue(C,"center",J.center),fe.setValue(C,"modelViewMatrix",J.modelViewMatrix),fe.setValue(C,"normalMatrix",J.normalMatrix),fe.setValue(C,"modelMatrix",J.matrixWorld),Y.uniformsGroups!==void 0){let De=Y.uniformsGroups;for(let We=0,ei=De.length;We<ei;We++){let Wu=De[We];wt.update(Wu,an),wt.bind(Wu,an)}}return an}function Jp(A,z){A.ambientLightColor.needsUpdate=z,A.sunLights.needsUpdate=z,A.sunLightShadows.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function Kp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return lt},this.setRenderTargetTextures=function(A,z,tt){let Y=_t.get(A);Y.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),_t.get(A.texture).__webglTexture=z,_t.get(A.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:tt,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){let tt=_t.get(A);tt.__webglFramebuffer=z,tt.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(A,z=0,tt=0){lt=A,j=z,$=tt;let Y=null,J=!1,Tt=!1;if(A){let At=_t.get(A);if(At.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(C.FRAMEBUFFER,At.__webglFramebuffer),Et.copy(A.viewport),Rt.copy(A.scissor),qt=A.scissorTest,ct.viewport(Et),ct.scissor(Rt),ct.setScissorTest(qt),q=-1;return}else if(At.__webglFramebuffer===void 0)Ct.setupRenderTarget(A);else if(At.__hasExternalTextures)Ct.rebindTextures(A,_t.get(A.texture).__webglTexture,_t.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Zt=A.depthTexture;if(At.__boundDepthTexture!==Zt){if(Zt!==null&&_t.has(Zt)&&(A.width!==Zt.image.width||A.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ct.setupDepthRenderbuffer(A)}}let Lt=A.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(Tt=!0);let Vt=_t.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Vt[z])?Y=Vt[z][tt]:Y=Vt[z],J=!0):A.samples>0&&Ct.useMultisampledRTT(A)===!1?Y=_t.get(A).__webglMultisampledFramebuffer:Array.isArray(Vt)?Y=Vt[tt]:Y=Vt,Et.copy(A.viewport),Rt.copy(A.scissor),qt=A.scissorTest}else Et.copy(Bt).multiplyScalar(bt).round(),Rt.copy(Qt).multiplyScalar(bt).round(),qt=be;if(tt!==0&&(Y=I),ct.bindFramebuffer(C.FRAMEBUFFER,Y)&&ct.drawBuffers(A,Y),ct.viewport(Et),ct.scissor(Rt),ct.setScissorTest(qt),J){let At=_t.get(A.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+z,At.__webglTexture,tt)}else if(Tt){let At=z;for(let Lt=0;Lt<A.textures.length;Lt++){let Vt=_t.get(A.textures[Lt]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Lt,Vt.__webglTexture,tt,At)}}else if(A!==null&&tt!==0){let At=_t.get(A.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,At.__webglTexture,tt)}q=-1};function Vu(A){let z=_t.get(A);return(z.__readFormat!==A.format||z.__readType!==A.type)&&(z.__readFormat=A.format,z.__readType=A.type,z.__formatReadable=xt.textureFormatReadable(A.format),z.__typeReadable=xt.textureTypeReadable(A.type)),z}this.readRenderTargetPixels=function(A,z,tt,Y,J,Tt,Ut,At=0){if(!(A&&A.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=_t.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ut!==void 0&&(Lt=Lt[Ut]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt){let Vt=ct.getBoundFramebuffer(C.READ_FRAMEBUFFER);ct.bindFramebuffer(C.READ_FRAMEBUFFER,Lt);try{let Zt=A.textures[At],le=Zt.format,zt=Zt.type;A.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+At);let re=Vu(Zt);if(re.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(re.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-Y&&tt>=0&&tt<=A.height-J&&C.readPixels(z,tt,Y,J,ft.convert(le),ft.convert(zt),Tt)}finally{ct.bindFramebuffer(C.READ_FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(A,z,tt,Y,J,Tt,Ut,At=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=_t.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ut!==void 0&&(Lt=Lt[Ut]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt)if(z>=0&&z<=A.width-Y&&tt>=0&&tt<=A.height-J){let Vt=ct.getBoundFramebuffer(C.READ_FRAMEBUFFER);ct.bindFramebuffer(C.READ_FRAMEBUFFER,Lt);let Zt=A.textures[At],le=Zt.format,zt=Zt.type;A.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+At);let re=Vu(Zt);if(re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Be=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Be),C.bufferData(C.PIXEL_PACK_BUFFER,Tt.byteLength,C.STREAM_READ),C.readPixels(z,tt,Y,J,ft.convert(le),ft.convert(zt),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(C.READ_FRAMEBUFFER,Vt);let Ce=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await hf(C,Ce,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Be),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Tt),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(Be),C.deleteSync(Ce),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,tt=0){let Y=Math.pow(2,-tt),J=Math.floor(A.image.width*Y),Tt=Math.floor(A.image.height*Y),Ut=z!==null?z.x:0,At=z!==null?z.y:0;Ct.setTexture2D(A,0),ct.activeTexture(C.TEXTURE0),C.copyTexSubImage2D(C.TEXTURE_2D,tt,0,0,Ut,At,J,Tt),ct.unbindTexture()},this.copyTextureToTexture=function(A,z,tt=null,Y=null,J=0,Tt=0){let Ut,At,Lt,Vt,Zt,le,zt,re,Be,Ce=A.isCompressedTexture?A.mipmaps[Tt]:A.image;if(tt!==null)Ut=tt.max.x-tt.min.x,At=tt.max.y-tt.min.y,Lt=tt.isBox3?tt.max.z-tt.min.z:1,Vt=tt.min.x,Zt=tt.min.y,le=tt.isBox3?tt.min.z:0;else{let fe=Math.pow(2,-J);Ut=Math.floor(A.width*fe),At=Math.floor(A.height*fe),A.isDataArrayTexture?Lt=Ce.depth:A.isData3DTexture?Lt=Math.floor(Ce.depth*fe):Lt=1,Vt=0,Zt=0,le=0}Y!==null?(zt=Y.x,re=Y.y,Be=Y.z):(zt=0,re=0,Be=0);let Te=ft.convert(z.format),rn=ft.convert(z.type),Ft;z.isData3DTexture?(Ct.setTexture3D(z,0),Ft=C.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Ct.setTexture2DArray(z,0),Ft=C.TEXTURE_2D_ARRAY):(Ct.setTexture2D(z,0),Ft=C.TEXTURE_2D),ct.activeTexture(C.TEXTURE0),ct.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,z.flipY),ct.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),ct.pixelStorei(C.UNPACK_ALIGNMENT,z.unpackAlignment);let dn=ct.getParameter(C.UNPACK_ROW_LENGTH),_e=ct.getParameter(C.UNPACK_IMAGE_HEIGHT),ds=ct.getParameter(C.UNPACK_SKIP_PIXELS),an=ct.getParameter(C.UNPACK_SKIP_ROWS),Wa=ct.getParameter(C.UNPACK_SKIP_IMAGES);ct.pixelStorei(C.UNPACK_ROW_LENGTH,Ce.width),ct.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ce.height),ct.pixelStorei(C.UNPACK_SKIP_PIXELS,Vt),ct.pixelStorei(C.UNPACK_SKIP_ROWS,Zt),ct.pixelStorei(C.UNPACK_SKIP_IMAGES,le);let Hi=A.isDataArrayTexture||A.isData3DTexture,fs=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){let fe=_t.get(A),Je=_t.get(z),Hn=_t.get(fe.__renderTarget),De=_t.get(Je.__renderTarget);ct.bindFramebuffer(C.READ_FRAMEBUFFER,Hn.__webglFramebuffer),ct.bindFramebuffer(C.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let We=0;We<Lt;We++)Hi&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,_t.get(A).__webglTexture,J,le+We),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,_t.get(z).__webglTexture,Tt,Be+We)),C.blitFramebuffer(Vt,Zt,Vt+Ut,Zt+At,zt,re,zt+Ut,re+At,C.DEPTH_BUFFER_BIT,C.NEAREST);ct.bindFramebuffer(C.READ_FRAMEBUFFER,null),ct.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(J!==0||A.isRenderTargetTexture||_t.has(A)){let fe=_t.get(A),Je=_t.get(z);ct.bindFramebuffer(C.READ_FRAMEBUFFER,B),ct.bindFramebuffer(C.DRAW_FRAMEBUFFER,V);for(let Hn=0;Hn<Lt;Hn++)Hi?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,fe.__webglTexture,J,le+Hn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,fe.__webglTexture,J),fs?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Je.__webglTexture,Tt,Be+Hn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Je.__webglTexture,Tt),J!==0?C.blitFramebuffer(Vt,Zt,Vt+Ut,Zt+At,zt,re,zt+Ut,re+At,C.COLOR_BUFFER_BIT,C.NEAREST):fs?C.copyTexSubImage3D(Ft,Tt,zt,re,Be+Hn,Vt,Zt,Ut,At):C.copyTexSubImage2D(Ft,Tt,zt,re,Vt,Zt,Ut,At);ct.bindFramebuffer(C.READ_FRAMEBUFFER,null),ct.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else fs?A.isDataTexture||A.isData3DTexture?C.texSubImage3D(Ft,Tt,zt,re,Be,Ut,At,Lt,Te,rn,Ce.data):z.isCompressedArrayTexture?C.compressedTexSubImage3D(Ft,Tt,zt,re,Be,Ce.width,Ce.height,Lt,Te,Ce.data):C.texSubImage3D(Ft,Tt,zt,re,Be,Ut,At,Lt,Te,rn,Ce):A.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,Tt,zt,re,Ut,At,Te,rn,Ce.data):A.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,Tt,zt,re,Ce.width,Ce.height,Te,Ce.data):C.texSubImage2D(C.TEXTURE_2D,Tt,zt,re,Ut,At,Te,rn,Ce);ct.pixelStorei(C.UNPACK_ROW_LENGTH,dn),ct.pixelStorei(C.UNPACK_IMAGE_HEIGHT,_e),ct.pixelStorei(C.UNPACK_SKIP_PIXELS,ds),ct.pixelStorei(C.UNPACK_SKIP_ROWS,an),ct.pixelStorei(C.UNPACK_SKIP_IMAGES,Wa),Tt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&C.generateMipmap(Ft),ct.unbindTexture()},this.initRenderTarget=function(A){_t.get(A).__webglFramebuffer===void 0&&Ct.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ct.setTextureCube(A,0):A.isData3DTexture?Ct.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ct.setTexture2DArray(A,0):Ct.setTexture2D(A,0),ct.unbindTexture()},this.resetState=function(){j=0,$=0,lt=null,ct.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var vr=i=>(i=Math.min(1,Math.max(0,i)),i*i*(3-2*i)),Uv={mud:{kind:"mud",vmax:17,drag:15,grip:.32,turn:.75,hint:"Barro: pasa por el lado seco"}},Kh={id:"cantera-1",slug:"cantera",v:4,name:"La Cantera",theme:"cantera",sub:"Saltos grandes y curvas amplias. El gas va solo: derrapa, vuela y clava la ca\xEDda.",segs:[{l:200,j:[{at:62,h:1.7,up:8,top:14,down:16},{at:126,h:2.5,up:10,top:19,down:22}]},{a:-90,r:30},{l:140,j:[{at:36,h:2.8,up:10,top:28,down:27,gap:.75}]},{a:-90,r:30},{l:205,j:[{at:18,n:6,p:8,h:.7},{at:98,h:2.6,up:10,top:29,down:30}]},{a:180,r:40},{l:220,j:[{at:78,h:4.3,up:13,top:33,down:36,gap:.7}]},{a:75,r:38},{l:90,j:[{at:16,h:1.5,up:8,top:16,down:22}]},{a:-110,r:32},{l:160,j:[{at:40,h:2.9,up:10,top:30,down:30,gap:.6}]},{a:-75,r:34},{l:280,j:[{at:14,n:4,p:9,h:.7},{at:92,h:4.8,up:13,top:40,down:42}]}]},Zf={id:"bosque",slug:"bosque",v:1,name:"El Bosque",theme:"bosque",relief:{amp:.8,freq:1.1},sub:"Curvas enlazadas, saltos cortos y barro. Aqu\xED gana quien traza bien.",segs:[{l:120,j:[{at:55,h:1.2,up:7,top:9,down:14}]},{a:40,r:30},{a:-80,r:30},{a:40,r:30},{l:50,m:[{at:12,len:26,side:-1}]},{a:-180,r:30},{l:130,m:[{at:28,len:30,side:1}],j:[{at:80,h:1.4,up:7,top:11,down:16}]},{a:-35,r:28},{a:70,r:28},{a:-35,r:28},{l:40},{a:180,r:30},{l:70,m:[{at:20,len:28,side:-1}]},{a:45,r:30},{a:-90,r:30},{a:45,r:30},{l:70,j:[{at:28,h:1.3,up:7,top:10,down:15}]},{a:-180,r:30},{l:60,j:[{at:14,n:4,p:7,h:.45}]},{a:-40,r:28},{a:80,r:28},{a:-40,r:28},{l:70,m:[{at:14,len:30,side:1}]},{a:180,r:30},{l:190,m:[{at:24,len:24,side:-1},{at:62,len:24,side:1}],j:[{at:112,h:1.6,up:8,top:12,down:18}]}]},Jf={id:"noche",slug:"noche",v:1,name:"La Nocturna",theme:"noche",relief:{amp:.7,freq:1},sub:"Circuito iluminado con focos. F\xEDate de las balizas y del faro.",segs:[{l:180,j:[{at:70,h:2,up:9,top:15,down:20}]},{a:90,r:34},{l:130,j:[{at:40,h:2.8,up:10,top:26,down:30}]},{a:90,r:34},{l:100,j:[{at:30,n:5,p:8,h:.65}]},{a:-90,r:36},{l:110,j:[{at:40,h:2.4,up:9,top:20,down:26}]},{a:-90,r:36},{l:210,j:[{at:80,h:4.2,up:13,top:32,down:36,gap:.6}]},{a:180,r:34},{l:150,j:[{at:55,h:3,up:11,top:26,down:30}]},{a:-60,r:40},{a:60,r:40},{l:170,j:[{at:50,h:3.4,up:11,top:30,down:34}]}]},Kf={id:"costa",slug:"costa",v:1,name:"La Costa",theme:"costa",relief:{amp:.5,freq:1},sub:"Por el borde del mar: curvas largas, saltos y vistas.",segs:[{l:170,j:[{at:70,h:2,up:9,top:15,down:20}]},{a:35,r:60},{a:-35,r:60},{l:150,j:[{at:50,h:3,up:11,top:25,down:30}]},{a:-45,r:55},{a:45,r:55},{l:130,j:[{at:30,n:5,p:8,h:.65}]},{a:50,r:45},{a:-100,r:45},{a:50,r:45},{l:180,j:[{at:60,h:4.2,up:13,top:30,down:38,gap:.6}]},{a:-40,r:50},{a:40,r:50},{l:120,j:[{at:40,h:2.2,up:9,top:17,down:22}]},{a:40,r:50},{a:-40,r:50},{l:200,j:[{at:70,h:4.5,up:13,top:34,down:40}]}]},gi=[Kh,Zf,Jf,Kf],jf=6048e5,Qf=3816e5,jh=i=>Math.floor((i-Qf)/jf),tp=i=>(i+1)*jf+Qf,Fv=i=>i.map(t=>({...t,...t.a&&{a:-t.a},...t.m&&{m:t.m.map(e=>({...e,side:-e.side}))}})),$f=[[Kf,"Valle Hondo","bosque","La Costa del rev\xE9s y entre abetos.",.8],[Kh,"Cantera a Oscuras","noche","La Cantera del rev\xE9s y de noche: los saltos grandes, a la luz del faro.",1.1],[Jf,"Tierra Roja","cantera","La Nocturna del rev\xE9s y a pleno sol.",1.1],[Zf,"Bosque de Medianoche","noche","El Bosque del rev\xE9s y de noche. Ojo al barro.",.6]];function yr(i=jh(Date.now())){let[t,e,n,s,r]=$f[i%$f.length];return{id:`semana-${i}`,slug:"semana",v:1,week:i,name:e,theme:n,sub:s,relief:{amp:r,freq:1},segs:Fv(t.segs)}}var ep=i=>i==="semana"?yr():gi.find(t=>t.slug===i)||Kh;function Ov(i,t){return 4.2*Math.sin(i*.017+1.2)*Math.cos(t*.015+.4)+1.9*Math.sin(i*.041+t*.033)+.8*Math.sin(t*.083-i*.061)}function Bv(i,t){let e=t-i.at;if(e<=0||e>=i.len)return 0;if(i.n)return i.h*(1-Math.cos(2*Math.PI*e/i.p))/2;if(e<i.up)return i.h*Math.pow(e/i.up,1.5);let n=e-i.up;return n<i.top?i.h*(1-(i.gap||0)*Math.min(vr(n/4),vr((i.top-n)/7))):i.h*(1+Math.cos(Math.PI*(n-i.top)/i.down))/2}function Pa(i){let{amp:t=1,freq:e=1}=i.relief||{},n=(T,U)=>t*Ov(T*e,U*e),s=[],r=[],a=[];for(let T of i.segs){let U=s.length*1,D=T.l??Math.abs(T.a)*Math.PI/180*T.r,I=Math.round(D/1),B=T.a?T.a*Math.PI/180/(I*1):0;for(let V=0;V<I;V++)s.push(B);for(let V of T.j||[])r.push({...V,at:U+V.at,len:V.n?V.n*V.p:V.up+V.top+V.down});for(let V of T.m||[])a.push({...V,at:U+V.at})}let o=(T,U,D=1)=>{for(let I=0;I<D;I++)T=T.map((B,V)=>{let j=0,$=0;for(let lt=Math.max(0,V-U);lt<=Math.min(T.length-1,V+U);lt++)j+=T[lt],$++;return j/$});return T},l=o(s,7),c=l.length,h=[0],d=[0],u=[0];for(let T=1;T<c;T++){u[T]=u[T-1]+l[T-1]*1;let U=(u[T]+u[T-1])/2;h[T]=h[T-1]+Math.sin(U)*1,d[T]=d[T-1]+Math.cos(U)*1}let m=o(h.map((T,U)=>n(T,d[U])),12,2),g=(c-1)*1,y=(T,U)=>{let D=Math.min(Math.max(U/1,0),c-1.0001),I=D|0;return T[I]+(T[I+1]-T[I])*(D-I)};function x(T,U,D,I={}){let B=0,V=c-1;D!=null&&(B=Math.max(0,(D|0)-12),V=Math.min(c-1,(D|0)+12));let j=B,$=1/0;for(let q=B;q<=V;q++){let k=(T-h[q])**2+(U-d[q])**2;k<$&&($=k,j=q)}let lt=1/0;for(let q=Math.max(0,j-1);q<Math.min(c-1,j+1);q++){let k=h[q+1]-h[q],Et=d[q+1]-d[q],Rt=k*k+Et*Et,qt=Math.min(1,Math.max(0,((T-h[q])*k+(U-d[q])*Et)/Rt)),nt=T-h[q]-k*qt,Mt=U-d[q]-Et*qt,Dt=nt*nt+Mt*Mt;Dt<lt&&(lt=Dt,I.s=(q+qt)*1,I.d=Math.sqrt(Dt)*(nt*Et-Mt*k>=0?1:-1))}return I}function f(T){let U=y(m,T);for(let D of r)T>D.at&&T<D.at+D.len&&(U+=Bv(D,T));return U}function v(T,U,D,I){let B=Math.abs(I),V=n(T,U);if(B>=16)return V;let j=y(l,D),$=-Math.sign(j)*I,lt=$>0?Math.min(1,Math.abs(j)*30)*2*vr(($-2)/5):0,q=vr((B-6-1)/9);return(f(D)+lt)*(1-q)+V*q}let w={},M=(T,U,D)=>(x(T,U,D,w),v(T,U,w.s,w.d)),b=(T,U=0)=>{let D=y(u,T);return{x:y(h,T)+Math.cos(D)*U,z:y(d,T)-Math.sin(D)*U,yaw:D}},_=(T,U)=>{for(let D of a)if(T>D.at&&T<D.at+D.len&&U*D.side>-1)return Uv.mud;return null},p=T=>{let U=0;for(let D of a)U-=D.side*3.5*vr((T-D.at+30)/20)*vr((D.at+D.len+10-T)/10);return Math.max(-3.5,Math.min(3.5,U))},S=T=>r.some(U=>T>U.at-(U.n?8:30)&&T<U.at+U.len+2),L=T=>{for(;T>14&&S(T);)T--;return Math.max(14,T)};return{def:i,X:h,Z:d,T:u,K:l,L:g,n:c,feats:r,mud:a,start:14,finish:g-38,nearest:x,heightAt:v,ground:M,natural:n,pos:b,soil:_,line:p,safe:L,curv:T=>y(l,T)}}var ns=1/120,Rs=20,zn=i=>Math.atan2(Math.sin(i),Math.cos(i)),es=(i,t,e)=>Math.min(e,Math.max(t,i)),zv=6-.5,kv=[.5,1.2,2],Gv=[0,2.5,4.5,7],Mr=class{constructor(t,e=1){this.track=t,this.power=e,this.events=[],this.q={},this.reset()}reset(){this.turbo=.5,this.clean=0,this.flow=0,this.flips=0,this.crashes=0,this.place(this.track.start,0)}place(t,e){let n=this.track.pos(t);Object.assign(this,{x:n.x,z:n.z,yaw:n.yaw,s:t,d:0,y:this.track.ground(n.x,n.z,t),vx:Math.sin(n.yaw)*e,vz:Math.cos(n.yaw)*e,vy:0,pitch:0,pitchVel:0,steer:0,lean:0,whip:0,whipMin:0,whipMax:0,rot:0,soil:null,grounded:!0,airT:0,down:0,boosting:!1,braking:!1,slip:0,off:!1,drift:0,dir:0,tier:0,brakeT:0,upLock:!1,downLock:!1}),this.pitch=this.slope()}get speed(){return Math.hypot(this.vx,this.vz)}slope(t=this.yaw){let e=Math.sin(t)*.7,n=Math.cos(t)*.7,s=this.track;return Math.atan2(s.ground(this.x+e,this.z+n,this.s)-s.ground(this.x-e,this.z-n,this.s),1.4)}predict(){let{x:t,y:e,z:n,vy:s,s:r}=this,a=0,o=.03,l={};for(;a<5&&(s-=Rs*o,t+=this.vx*o,n+=this.vz*o,e+=s*o,a+=o,this.track.nearest(t,n,r,l),r=l.s,!(e<=this.track.heightAt(t,n,r,l.d))););let c=this.speed||1,h=this.vx/c*.7,d=this.vz/c*.7;return{t:a,s:r,pitch:Math.atan2(this.track.ground(t+h,n+d,r)-this.track.ground(t-h,n-d,r),1.4)}}crash(){this.crashes++,this.down=.95,this.flow=0,this.boosting=!1,this.events.push({type:"crash",vx:this.vx,vy:this.vy,vz:this.vz})}step(t){let e=ns,n=this.track;if(this.down>0){this.down-=e,this.down<=0&&(this.place(n.safe(this.s),17),this.events.push({type:"respawn"}));return}this.steer+=(t.steer-this.steer)*(1-Math.exp(-17*e)),t.up||(this.upLock=!1),t.down||(this.downLock=!1),this.grounded?this.ride(t,e):this.fly(t,e),!(this.down>0)&&(n.nearest(this.x,this.z,this.s,this.q),this.s=this.q.s,this.d=this.q.d)}fence(t){let e=this.track,n=this.q;e.nearest(this.x,this.z,this.s,n);let s=Math.abs(n.d)-zv;if(s<0){this.off=!1;return}let r=Math.sign(n.d),a=e.pos(n.s),o=Math.cos(a.yaw)*r,l=-Math.sin(a.yaw)*r;this.x-=o*s,this.z-=l*s;let c=this.speed,h=this.vx*o+this.vz*l;if(h>0){this.vx-=o*h*1.2,this.vz-=l*h*1.2;let u=c*(h>4?1-Math.min(.3,h*.015):Math.exp(-.35*t))/(this.speed||1);this.vx*=u,this.vz*=u,h>4&&this.events.push({type:"wall",v:h}),h>9&&(this.flow=0,this.drift=this.tier=0)}let d=zn(this.yaw-a.yaw);d*r>0&&(this.yaw-=d*(1-Math.exp(-9*t))),this.off=!0}endDrift(t=!0){let e=this.tier,n=this.drift;return this.drift=this.dir=this.tier=0,!t||!e?0:(this.turbo=Math.min(1,this.turbo+.05*(e-1)),this.events.push({type:"drift",t:n,tier:e}),Gv[e])}ride(t,e){let n=this.track,s=Math.sin(this.yaw),r=Math.cos(this.yaw),a=this.vx*s+this.vz*r,o=this.vx*r-this.vz*s;this.braking=t.down&&!this.downLock&&a>1,this.boosting=t.up&&this.turbo>0&&!this.braking,this.brakeT=this.braking?this.brakeT+e:0,!this.dir&&this.braking&&a>11&&Math.abs(t.steer)>.3&&(this.dir=Math.sign(t.steer)),this.dir&&(!this.braking||a<8)&&(a+=this.endDrift());let l=this.dir!==0;l&&(this.drift+=e,this.turbo=Math.min(1,this.turbo+(this.off?0:.42)*e),this.drift>=kv[this.tier]&&this.events.push({type:"tier",tier:++this.tier})),this.boosting&&(this.turbo=Math.max(0,this.turbo-.42*e));let c=this.soil=n.soil(this.s,this.d),h=Math.min(this.off?22:(this.boosting?38:29)*(1+this.flow*.025),c?c.vmax:99)*this.power,d=this.boosting?30:18;a+=(this.braking?l?-4:a>6?this.brakeT<.18?-9:-26:0:Math.max(this.off?-12:c?-c.drag:-5,d*(1-a/h)))*e;let u=this.slope();a-=Rs*.3*Math.sin(u)*e;let m=n.curv(this.s),g=-Math.sign(m)*this.d>2&&Math.abs(m)>.012,y=(2.7-1.15*es(a/34,0,1))*(this.braking&&!l?1.45:1)*(g?1.2:1)*(c?c.turn:1)*es(a/5,0,1),x=l?this.dir*(.57+.42*this.steer*this.dir):this.steer;this.yaw-=x*y*e,!t.steer&&!l&&(this.yaw+=es(zn(n.pos(this.s).yaw-this.yaw),-.6,.6)*1.4*e);let f=(l?3.2:this.braking?4:7.5)*(g?1.35:1)*(c?c.grip:1),v=Math.abs(o);o*=Math.exp(-f*e),a+=(v-Math.abs(o))*.35,this.slip=o,s=Math.sin(this.yaw),r=Math.cos(this.yaw),this.vx=s*a+r*o,this.vz=r*a-s*o,this.x+=this.vx*e,this.z+=this.vz*e,this.fence(e);let w=n.ground(this.x,this.z,this.s),M=(w-this.y)/e,b=this.vy-Rs*e;this.lean+=(this.steer*es(a/14,0,1)*.62-this.lean)*(1-Math.exp(-9*e));let _=()=>this.y+this.vy*.1-Rs*.005-n.ground(this.x+this.vx*.1,this.z+this.vz*.1,this.s);if(b-M>.55&&_()>.1){let p=this.endDrift()/(this.speed||1);this.vx*=1+p,this.vz*=1+p,this.grounded=!1,this.vy=b,this.y+=b*e,this.airT=0,this.rot=0,this.whipMin=this.whipMax=0,this.soil=null,this.pitchVel=.2,this.upLock=t.up,this.downLock=t.down,this.boosting=this.braking=!1,this.events.push({type:"jump"})}else this.y=w,this.vy=es(M,-25,25),this.pitch+=zn(u-this.pitch)*(1-Math.exp(-16*e)),this.whip*=Math.exp(-10*e)}fly(t,e){let n=this.track;this.airT+=e,this.slip=0;let s=(t.down&&!this.downLock?1:0)-(t.up&&!this.upLock?1:0);s?this.pitchVel=es(this.pitchVel+s*28*e,-7.4,7.4):this.pitchVel*=Math.exp(-8*e),this.pitch+=this.pitchVel*e,this.rot+=this.pitchVel*e,this.whip+=(this.steer-this.whip)*(1-Math.exp(-6*e)),this.whipMax=Math.max(this.whipMax,this.whip),this.whipMin=Math.min(this.whipMin,this.whip),this.lean*=Math.exp(-4*e);let r=-this.steer*.35*e,a=Math.cos(r),o=Math.sin(r);this.yaw+=r,[this.vx,this.vz]=[this.vx*a+this.vz*o,this.vz*a-this.vx*o],this.vy-=Rs*e,this.x+=this.vx*e,this.z+=this.vz*e,this.y+=this.vy*e,this.fence(e);let l=n.ground(this.x,this.z,this.s);if(this.y>l)return;this.y=l,this.grounded=!0;let c=this.slope(),h=Math.tan(this.slope(Math.atan2(this.vx,this.vz)))*this.speed,d=Math.max(0,h-this.vy)*Math.cos(c),u=Math.abs(zn(this.pitch-c));if(this.airT>.4){let m=Math.floor((Math.abs(this.rot)+1.1)/(2*Math.PI)),g=Math.abs(this.whip)>.8;if(u>.95||d>28){this.crash();return}let y=u<.2&&d<17&&!g?"perfect":u<.38&&!g?"good":"rough",x=Math.max(this.whipMax,-this.whipMin)>.7&&!g,f=this.whipMax>.7&&this.whipMin<-.7&&!g,v=1-es((d-11)*.025,0,.4);y==="rough"?v*=.8:y==="perfect"&&(v=Math.max(v,1)*1.08,this.clean++),this.flow=y==="rough"?0:Math.min(6,this.flow+(y==="perfect"?1:0)+(m||x?1:0)),this.vx*=v,this.vz*=v,this.turbo=Math.min(1,this.turbo+(y==="perfect"?.3:y==="good"?.1:0)+(y==="rough"?0:m*.5+(x?.15:0))),this.flips+=m,this.events.push({type:"land",q:y,imp:d,diff:u,flips:m,back:this.rot>0,whip:x,whip2:f,airT:this.airT,s:this.s})}this.pitch=zn(this.pitch),this.vy=es(h,-25,25)}};var tc={haze:15976864,mid:10474447,top:2854840,fog:[110,480],hemi:[13626098,11035194,1.5],sun:[16768944,3],dirt:11097647,dirtD:8468767,dirtL:13468752,lip:14721130,grass:9280076,grass2:11773273,rock:11823434,rock2:14129778,stone:12615516,hills:1,tree:"pino",trunk:8014386,leaf:5012037,leaf2:6591311,bush:[7308355,10133586],trees:.2,rocks:.07,bushes:.25,dust:12614220,clod:8141087},ec={cantera:tc,bosque:{...tc,haze:12571588,mid:10471119,top:4030376,fog:[60,330],hemi:[14019824,5003826,1.5],sun:[16773320,2.5],dirt:9067833,dirtD:6964265,dirtL:11238478,lip:13674100,grass:5208633,grass2:6852419,rock:6124374,rock2:8227948,stone:9145728,mud:3153946,wet:7105124,hills:.7,tree:"abeto",trunk:6110506,leaf:3105856,leaf2:4094536,bush:[4155954,6261308],trees:.5,rocks:.05,bushes:.35,dust:10122064,clod:4861725},costa:{...tc,haze:13625582,mid:9425130,top:2324425,fog:[170,700],hemi:[14742783,11569754,1.5],sun:[16773324,3],dirt:12154698,dirtD:9787442,dirtL:14459762,lip:15910290,grass:8365394,grass2:11057254,rock:9411178,rock2:12167288,stone:12166284,hills:.6,sea:1345204,sea2:4178127,beach:15784096,tree:"palmera",trunk:9069632,leaf:4164170,leaf2:5743959,bush:[6262597,9416277],trees:.07,rocks:.05,bushes:.22},noche:{...tc,night:!0,haze:1317683,mid:1515588,top:461340,fog:[80,360],hemi:[8360920,2761792,1.05],sun:[10335487,1.1],dirt:9263681,dirtD:6701104,dirtL:11565402,lip:16767392,grass:4152134,grass2:5599310,rock:4014688,rock2:5659258,stone:6974080,mud:2759706,wet:7304848,hills:.9,leaf:3035968,leaf2:3892809,bush:[3494716,4745288],dust:10254954,clod:5452840}};var Hv=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},nn=i=>new Yt(i);function Qh(i){let t=i.toNonIndexed(),e=t.attributes.color;for(let n=0;n<e.count;n+=3){let s=l=>(e.getComponent(n,l)+e.getComponent(n+1,l)+e.getComponent(n+2,l))/3,r=s(0),a=s(1),o=s(2);for(let l=0;l<3;l++)e.setXYZ(n+l,r,a,o)}return t.computeVertexNormals(),t}function Vv(i,t){let e=i.attributes.position.array,n=new Map;for(let s=0;s<e.length;s+=9){let r=Math.floor(e[s]/t)+","+Math.floor(e[s+2]/t);n.has(r)||n.set(r,[]),n.get(r).push(s)}return[...n.values()].map(s=>{let r=new Ue;for(let[a,o]of Object.entries(i.attributes)){if(o.itemSize!==3)continue;let l=new Float32Array(s.length*9);s.forEach((c,h)=>l.set(o.array.subarray(c,c+9),h*9)),r.setAttribute(a,new tn(l,3))}return r})}function Wv(i){let t=[],e=[],n=[];for(let[r,a]of i){let o=r.index?r.toNonIndexed():r,l=nn(a);for(let c of o.attributes.position.array)t.push(c);for(let c of o.attributes.normal.array)e.push(c);for(let c=0;c<o.attributes.position.count;c++)n.push(l.r,l.g,l.b)}let s=new Ue;for(let[r,a]of[["position",t],["normal",e],["color",n]])s.setAttribute(r,new jt(a,3));return s}function np(i,t){let e=new Xe;i.add(e);let n=Hv(7),s=(N,K)=>new Li({color:N,flatShading:!0,...K}),r=ec[t.def.theme],a=t.natural,o=new qr(r.haze,...r.fog),l=[],c=new vs(900,24,16),h=[],d=nn(r.top),u=nn(r.mid),m=nn(r.haze);for(let N=0;N<c.attributes.position.count;N++){let K=c.attributes.position.getY(N)/900,et=K<.16?m.clone().lerp(u,Math.max(0,K)/.16):u.clone().lerp(d,Math.min(1,(K-.16)/.5));h.push(et.r,et.g,et.b)}c.setAttribute("color",new jt(h,3));let g=new Ae(c,new en({vertexColors:!0,side:qe,fog:!1,depthWrite:!1}));g.renderOrder=-1,e.add(g),e.add(new Ms(...r.hemi));let y=new Ki(...r.sun);y.castShadow=!0,y.shadow.mapSize.setScalar(matchMedia("(pointer: coarse)").matches?1024:2048),Object.assign(y.shadow.camera,{left:-32,right:32,top:32,bottom:-32,near:1,far:160}),y.shadow.bias=-8e-4,y.shadow.normalBias=.06,e.add(y,y.target);let x=[];if(r.night)for(let N=12,K=0;N<t.L;N+=34,K++){let et=(K%2?1:-1)*9,X=t.pos(N,et);x.push({x:X.x,z:X.z,y:t.heightAt(X.x,X.z,N,et),r:X.yaw,side:Math.sign(et)})}let f=(N,K,et)=>{if(!r.night)return N;let X=0;for(let ht of x){let gt=(K-ht.x)**2+(et-ht.z)**2;gt<900&&(X+=(1-Math.sqrt(gt)/30)**2)}return X=Math.min(1.1,X),N.r*=.8+2.6*X,N.g*=.8+2.1*X,N.b*=.85+1.3*X,N},v=[-16,-13,-10,-8,-7,-6,-4.5,-3,-1.6,-.6,.6,1.6,3,4.5,6,7,8,10,13,16],w=v.length,M=nn(r.dirt),b=nn(r.dirtD),_=nn(r.dirtL),p=nn(r.lip),S=nn(r.grass),L=nn(r.grass2),T=nn(r.mud||0),U=nn(r.wet||0),D=new Li({vertexColors:!0,flatShading:!0}),I=N=>t.feats.some(K=>!K.n&&N>K.at+K.up-1.6&&N<K.at+K.up+.6),B=new Yt;for(let N=0;N<t.n-1;N+=120){let K=Math.min(t.n-1,N+120),et=[],X=[],ht=[];for(let oe=N;oe<=K;oe++)for(let xe=0;xe<w;xe++){let ge=v[xe],_n=t.pos(oe,ge),ki=Math.abs(ge);if(et.push(_n.x,t.heightAt(_n.x,_n.z,oe,ge)-(ki>15?.25:0),_n.z),ki<=7){B.copy(M).lerp(n()<.5?b:_,n()*.55);let Ln=Math.sin(oe*.05)*1.5;Math.abs(ge-Ln)<1.3&&B.lerp(b,.5),ki>5&&B.lerp(_,.45),I(oe)&&B.lerp(p,.8)}else B.copy(ki<8.5?_:S).lerp(L,n()*.6);if((ki<=7&&t.soil(oe,ge)?.kind)==="mud"&&B.copy(T).lerp(U,n()<.16?.8:n()*.12),f(B,_n.x,_n.z),X.push(B.r,B.g,B.b),oe<K&&xe<w-1){let Ln=(oe-N)*w+xe;ht.push(Ln,Ln+w,Ln+1,Ln+1,Ln+w,Ln+w+1)}}let gt=new Ue;gt.setAttribute("position",new jt(et,3)),gt.setAttribute("color",new jt(X,3)),gt.setIndex(ht);let Pt=new Ae(Qh(gt),D);Pt.receiveShadow=!0,e.add(Pt)}let V=t.X,j=t.Z,$=Math.min(...V),lt=Math.max(...V),q=Math.min(...j),k=Math.max(...j),Et=($+lt)/2,Rt=(q+k)/2,qt=(N,K)=>Math.hypot(Math.max($-N,N-lt,0),Math.max(q-K,K-k,0)),nt=(N,K)=>{let et=Math.max(0,qt(N,K)-45);return a(N,K)+Math.min(1,et/260)*r.hills*(55+38*Math.sin(N*.019+2)*Math.cos(K*.023)+14*Math.sin(N*.06-K*.05))},Mt=-6,Dt=N=>{let K=0;for(;K<t.n-1&&j[K]<N;)K++;return V[K]+19},Gt=r.sea?Array.from({length:Math.ceil((k-q+800)/4)+1},(N,K)=>Dt(q-400+K*4)):null,bt=N=>Gt[Math.max(0,Math.min(Gt.length-1,Math.round((N-q+400)/4)))],Wt=(N,K)=>r.sea?Math.max(0,Math.min(1,(N-bt(K))/26)):0,Le=(N,K)=>{let et=Wt(N,K),X=et*et*(3-2*et);return X?nt(N,K)*(1-X)-11*X:nt(N,K)},Bt=5,Qt=Math.ceil((lt-$+620)/Bt),be=Math.ceil((k-q+620)/Bt),te=(N,K)=>{let et=1e9;for(let X=0;X<t.n;X+=3){let ht=(N-V[X])**2+(K-j[X])**2;ht<et&&(et=ht)}return Math.sqrt(et)},Re=new hi(Qt*Bt,be*Bt,Qt,be);Re.rotateX(-Math.PI/2),Re.translate(Et,0,Rt);let Ee=Re.attributes.position,Ze=[],ye=nn(r.rock),xn=nn(r.rock2);for(let N=0;N<Ee.count;N++){let K=Ee.getX(N),et=Ee.getZ(N),X=qt(K,et),ht=X<20?te(K,et):99;Ee.setY(N,Le(K,et)-(ht<8.5?7:ht<17?.3:0)),B.copy(S).lerp(L,n()*.7),X>60&&B.lerp(n()<.5?ye:xn,Math.min(1,(X-60)/90)*(.6+n()*.4)),r.sea&&K>bt(et)-5&&B.set(r.beach).lerp(L,n()*.15),X<20&&f(B,K,et),Ze.push(B.r,B.g,B.b)}Re.setAttribute("color",new jt(Ze,3));for(let N of Vv(Qh(Re),300)){let K=new Ae(N,D);K.receiveShadow=!0,e.add(K)}let ke=[],F=[],Z=[],rt=new ue,C=new vn,pt=new Un(0,0,0,"YXZ"),Nt=(N,K,et,X)=>{let ht=new Map;for(let gt of et){let Pt=Math.floor(gt.x/210)+","+Math.floor(gt.z/210);ht.has(Pt)||ht.set(Pt,[]),ht.get(Pt).push(gt)}for(let gt of ht.values()){let Pt=xt(N,K,gt,X);Pt.frustumCulled=!0,l.push(Pt)}},xt=(N,K,et,X=!0)=>{let ht=new ar(N,K,et.length);return et.forEach((gt,Pt)=>{C.setFromEuler(pt.set(gt.rx||0,gt.r||0,0)),rt.compose(new O(gt.x,gt.y,gt.z),C,new O(gt.sx??gt.k??1,gt.sy??gt.k??1,gt.k??1)),ht.setMatrixAt(Pt,rt),gt.c&&ht.setColorAt(Pt,nn(gt.c))}),ht.castShadow=X,ht.frustumCulled=!1,e.add(ht),ht};for(let N=0;N<5200;N++){let K=$-130+n()*(lt-$+260),et=q-130+n()*(k-q+260),X=te(K,et),ht=n(),gt=Math.sin(K*.045)*Math.cos(et*.05)>-.15,Pt={x:K,z:et,y:nt(K,et),r:n()*6};r.sea&&K>bt(et)-3||(ht<r.trees&&X>21&&(gt||r.tree==="abeto")?ke.push({...Pt,k:.8+n()*.8}):ht<r.trees+r.rocks&&X>18?F.push({...Pt,k:.5+n()*n()*3}):ht>1-r.bushes&&X>12&&X<60&&Z.push({...Pt,y:Pt.y-.1,k:.4+n()*.8,c:r.bush[n()<.5?0:1]}))}let ct;r.tree==="palmera"?ct=[[new mn(.18,.32,6,6).translate(0,3,0),r.trunk],...Array.from({length:6},(N,K)=>[new Ci(.5,3.2,4).scale(1,1,.25).rotateZ(-1.85).translate(1.45,5.9,0).rotateY(K*Math.PI/3),K%2?r.leaf:r.leaf2])]:r.tree==="abeto"?ct=[[new mn(.18,.34,3,5).translate(0,1.4,0),r.trunk],[new Ci(2.3,4.2,7).translate(0,4.3,0),r.leaf],[new Ci(1.6,3.4,7).translate(0,6.4,0),r.leaf2]]:ct=[[new mn(.16,.32,5,5).translate(0,2.4,0),r.trunk],[new Pi(2.7,1).scale(1,.5,1).translate(0,5.5,0),r.leaf],[new Pi(1.7,0).scale(1,.55,1).translate(.7,6.7,.3),r.leaf2]],Nt(Wv(ct),s(16777215,{vertexColors:!0}),ke,!0),Nt(new aa(1,0).scale(1,.7,1.2),s(r.stone),F,!0),Nt(new Pi(.9,0).scale(1,.8,1),s(16777215),Z,!1);let Ht=null,_t=null;if(r.sea){let N=new hi(1800,1800,90,90).rotateX(-Math.PI/2),K=[],et=nn(r.sea),X=nn(r.sea2);for(let ge=0;ge<N.attributes.position.count;ge++)B.copy(et).lerp(X,n()**3),K.push(B.r,B.g,B.b);N.setAttribute("color",new jt(K,3)),Ht=new Ae(Qh(N),D),Ht.position.y=Mt,e.add(Ht);let ht=[],gt=[];for(let ge=q-150;ge<k+250;ge+=5){let _n=bt(ge);for(;Le(_n,ge)>Mt&&_n<bt(ge)+30;)_n+=.5;ht.push({x:_n+.6+n(),z:ge,y:Mt+.06,r:Math.atan2(bt(ge+4)-bt(ge-4),8),k:1})}_t=xt(new ze(1.4,.08,5.4),new en({color:16055295}),ht,!1);for(let ge=q+60;ge<k+200;ge+=130)gt.push({x:bt(ge)+60+n()*110,z:ge+n()*60,y:Mt,r:n()*6,k:1+n()*.6});xt(new ze(1.6,.9,5).translate(0,.4,0),s(13187659),gt,!1),xt(new Ci(1.8,7,3).scale(.12,1,1).translate(0,4.6,0),s(16775920),gt,!1);let Pt=k+40,oe=bt(Pt)+12,xe=[{x:oe,z:Pt,y:Mt-1}];xt(new mn(5,7,4,7).translate(0,2,0),s(10194298),xe,!1),xt(new mn(1.6,2.6,16,10).translate(0,12,0),s(16052712),xe,!1),xt(new mn(2,2.1,3,10).translate(0,13,0),s(14829850),xe,!1),xt(new Ci(2.3,2.6,10).translate(0,21.3,0),s(14829850),xe,!1)}let Ct=[];for(let N of[-6-.1,6+.1])for(let K=0,et=2;et<t.L-2;et+=2,K++){let X=t.pos(et-1,N),ht=t.pos(et+1,N),gt=t.pos(et,N),Pt=t.heightAt(X.x,X.z,et-1,N),oe=t.heightAt(ht.x,ht.z,et+1,N),xe=Math.hypot(ht.x-X.x,ht.z-X.z);Ct.push({x:gt.x,y:(Pt+oe)/2,z:gt.z,r:Math.atan2(ht.x-X.x,ht.z-X.z),rx:-Math.atan2(oe-Pt,xe),k:1,sy:1,c:K%6<3?16052712:1226922,len:xe})}let R=xt(new ze(.3,.55,1).translate(0,.28,0),r.night?new en({color:12303291}):s(16777215),Ct,!1);Ct.forEach((N,K)=>{C.setFromEuler(pt.set(N.rx,N.r,0)),R.setMatrixAt(K,rt.compose(new O(N.x,N.y,N.z),C,new O(1,1,Math.hypot(N.len,2*Math.tan(N.rx))+.08)))});let E=[],W=[16734751,1226922,16173381,16052712,4153256,13187659],dt=(N,K,et)=>{for(let X=0;X<et;X++){let ht=N+n()*K,gt=(n()<.5?-1:1)*(6+3.4+n()*3),Pt=t.pos(ht,gt);E.push({x:Pt.x,z:Pt.z,y:t.heightAt(Pt.x,Pt.z,ht,gt),r:Pt.yaw+(gt>0?-1:1)*Math.PI/2,k:.9+n()*.2,c:W[n()*6|0]})}};for(let N of t.feats)N.n||dt(N.at+N.up,N.top+N.down,N.h>4?34:13);dt(4,26,24),dt(t.finish-12,30,34);let ot=E.map(({c:N,...K})=>K);xt(new ze(.3,.8,.24).translate(0,.4,0),s(3027776),ot,!1);let vt=xt(new ze(.46,.62,.28).translate(0,1.1,0),s(16777215),E);xt(new Pi(.16,0).translate(0,1.58,0),s(13208162),ot,!1);let St=[-1,1].map(N=>xt(new ze(.1,.62,.1).rotateZ(-N*.3).translate(N*.32,1.62,0),s(13208162),ot,!1)),st=(N,K,et,X=1024,ht=160)=>{let gt=document.createElement("canvas");gt.width=X,gt.height=ht;let Pt=gt.getContext("2d");Pt.fillStyle=K,Pt.fillRect(0,0,X,ht),Pt.fillStyle=et,Pt.font=`italic 900 ${ht*.74}px Impact, "Arial Black", sans-serif`,Pt.textAlign="center",Pt.textBaseline="middle",Pt.fillText(N,X/2,ht*.54);let oe=new Fn(gt);return oe.colorSpace=Ge,oe.anisotropy=4,new en({map:oe})},it=(N,K,et,X,ht)=>{let gt=new Ae(new ze(N,K,et),X);return gt.castShadow=!0,gt.add(new Ae(new hi(N,K).rotateY(Math.PI).translate(0,0,-et/2-.01),ht)),gt},H=s(5518890),at=new Map,P=(...N)=>(at.has(N[0])||at.set(N[0],st(...N)),at.get(N[0])),Q=[],ut=(N,K,et,X)=>{let ht=new Xe,gt=t.pos(N),Pt=s(et);ht.position.set(gt.x,t.ground(gt.x,gt.z,N),gt.z),ht.rotation.y=gt.yaw;for(let xe of[-8.2,8.2]){let ge=new Ae(new ze(1.3,9,1.3),Pt);ge.position.set(xe,3.2,0),ge.castShadow=!0,Q.push(ge),ht.add(ge)}let oe=it(17.7,1.9,1.3,Pt,st(K,X,"#fff6e6"));oe.position.y=7.4,Q.push(oe),ht.add(oe),e.add(ht)};ut(t.start+5,"SALIDA",14829850,"#e2491a"),ut(t.finish,"META",826512,"#0c9c90"),t.feats.forEach((N,K)=>{if(N.n)return;let et=N.at-26,X=(K%2?1:-1)*11,ht=t.pos(et,X),gt=it(4.6,1.3,.15,H,P(N.h>4?"\xA1A FONDO!":"SALTO",N.h>4?"#e2491a":"#f6c945",N.h>4?"#fff6e6":"#2a1a12",560,158));gt.position.set(ht.x,t.heightAt(ht.x,ht.z,et,X)+1.7,ht.z),gt.rotation.y=ht.yaw,e.add(gt);for(let Pt of[-1.8,1.8]){let oe=new Ae(new ze(.14,2,.14),H);oe.position.set(Pt,-1.2,0),gt.add(oe)}});for(let N of t.mud){let K=N.at-14,et=N.side*(6+1.6),X=t.pos(K,et),ht=it(3,1.1,.12,H,P("BARRO","#30201a","#ffcf45",420,154));ht.position.set(X.x,t.heightAt(X.x,X.z,K,et)+1.5,X.z),ht.rotation.y=X.yaw,e.add(ht);let gt=new Ae(new ze(.14,1.6,.14),H);gt.position.y=-1,ht.add(gt)}let ft={"\xAB":[],"\xBB":[]};for(let N=20;N<t.L-20;N+=8){let K=t.curv(N);if(Math.abs(K)<.021)continue;let et=-Math.sign(K)*10,X=t.pos(N,et);ft[K>0?"\xAB":"\xBB"].push({x:X.x,z:X.z,y:t.heightAt(X.x,X.z,N,et)+1.5,r:X.yaw-Math.sign(K)*.45})}for(let[N,K]of Object.entries(ft)){let et=document.createElement("canvas");et.width=220,et.height=160;let X=et.getContext("2d");X.fillStyle="#24150e",X.fillRect(0,0,220,160),X.strokeStyle="#ffcf45",X.lineWidth=30,N==="\xAB"&&(X.translate(220,0),X.scale(-1,1));for(let Pt of[45,115])X.beginPath(),X.moveTo(Pt,22),X.lineTo(Pt+55,80),X.lineTo(Pt,138),X.stroke();let ht=new Fn(et);ht.colorSpace=Ge;let gt=new en({map:ht,side:Bn});xt(new hi(2.2,1.6).rotateY(Math.PI),gt,K,!1)}let mt=null;if(r.night){xt(new ze(.22,7,.22).translate(0,3.5,0),s(4870248),x,!1),xt(new ze(1.3,.5,.5).translate(0,7.2,0),new en({color:16774095,toneMapped:!1}),x,!1);let N=document.createElement("canvas");N.width=N.height=64;let K=N.getContext("2d"),et=K.createRadialGradient(32,32,0,32,32,32);et.addColorStop(0,"#fff6d0ff"),et.addColorStop(.25,"#ffe9a066"),et.addColorStop(1,"#ffe9a000"),K.fillStyle=et,K.fillRect(0,0,64,64);let X=(Pt,oe)=>{let xe=new ta(new Ue().setAttribute("position",new jt(Pt,3)),new lr({transparent:!0,depthWrite:!1,...oe}));return xe.frustumCulled=!1,xe};e.add(X(x.flatMap(Pt=>[Pt.x,Pt.y+7.2,Pt.z]),{map:new Fn(N),size:7,blending:ga}));let ht=[];for(let Pt=0;Pt<350;Pt++){let oe=n()*7,xe=.12+n()*.85,ge=Math.sqrt(1-xe*xe)*880;ht.push(Math.cos(oe)*ge,xe*880,Math.sin(oe)*ge)}g.add(X(ht,{color:14674175,size:1.6,sizeAttenuation:!1,fog:!1}));let gt=[];for(let Pt of t.feats)if(!Pt.n)for(let oe of[-6+.3,6-.3]){let xe=t.pos(Pt.at+Pt.up,oe);gt.push({x:xe.x,z:xe.z,y:t.heightAt(xe.x,xe.z,Pt.at+Pt.up,oe)})}xt(new ze(.24,1.1,.24).translate(0,.55,0),new en({color:16764741,toneMapped:!1}),gt,!1),mt=new pa(16773848,45,48,.55,.7,1),e.add(mt,mt.target)}let wt=new O(-.62,.62,.48).normalize(),kt=new O;return{theme:r,root:e,fog:o,detail(N){for(let K of l)K.count=Math.round(K.instanceMatrix.count*N)},dispose(){i.remove(e),e.traverse(N=>{N.geometry?.dispose();for(let K of[N.material??[]].flat())K.map?.dispose(),K.dispose();(N.isInstancedMesh||N.isLight)&&N.dispose()})},update(N,K,et,X){if(mt){let ht=Math.sin(et),gt=Math.cos(et);mt.position.set(N.x+ht*.7,N.y+1.5,N.z+gt*.7),mt.target.position.set(N.x+ht*14,N.y-.5,N.z+gt*14)}g.position.set(N.x,0,N.z);for(let ht of l){let gt=ht.boundingSphere||(ht.computeBoundingSphere(),ht.boundingSphere);ht.visible=Math.hypot(gt.center.x-N.x,gt.center.z-N.z)-gt.radius<o.far}Ht&&(Ht.position.set(N.x,Mt+Math.sin(K*1.3)*.12,N.z),_t.position.x=Math.sin(K*1.6)*.5),X&&kt.set(Math.sin(et+.25),.85,Math.cos(et+.25)).normalize();for(let ht of Q)ht.castShadow=!X;y.target.position.copy(N),y.position.copy(N).addScaledVector(X?kt:wt,80);for(let ht of St)ht.position.y=Math.max(0,Math.sin(K*9))*.12;vt.position.y=Math.max(0,Math.sin(K*9))*.05}}}function tu(i,t=!1){let n=new ar(new Pi(1,0),t?new en({toneMapped:!1}):new Li({color:16777215,flatShading:!0,transparent:!0,opacity:.5,depthWrite:!1}),260);n.frustumCulled=!1,i.add(n);let s=Array.from({length:260},()=>({t:1,life:1,x:0,y:-99,z:0,vx:0,vy:0,vz:0,k:0,clod:!1})),r=new ue,a=new Yt;for(let l=0;l<260;l++)n.setColorAt(l,a.set(13141591));let o=0;return{emit(l,c,h,d,u,m,g,y,x,f){let v=o,w=s[o];o=(o+1)%260,Object.assign(w,{t:0,life:y,x:l,y:c,z:h,vx:d,vy:u,vz:m,k:g,clod:x}),n.setColorAt(v,a.set(f||(x?8141087:12614220))),n.instanceColor.needsUpdate=!0},update(l){for(let c=0;c<260;c++){let h=s[c];h.t+=l;let d=h.t/h.life;if(d<1){if(h.clod)h.vy-=13*l;else{let m=Math.exp(-2.5*l);h.vx*=m,h.vy*=m,h.vz*=m}h.x+=h.vx*l,h.y+=h.vy*l,h.z+=h.vz*l}let u=d>=1?0:h.k*(h.clod?1:Math.sin(Math.PI*Math.sqrt(d)));r.makeScale(u,u,u),r.setPosition(h.x,h.y,h.z),n.setMatrixAt(c,r)}n.instanceMatrix.needsUpdate=!0}}}var La=.02,eu=60,nu=112,ip=140,Xv=-.6,qv=-.06,Yv=-1.4,$v=Array.from({length:18},(i,t)=>{let e=1-(t+.5)/9,n=Math.sqrt(1-e*e),s=t*2.39996;return[Math.cos(s)*n,e,Math.sin(s)*n]}),sp=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function nc(i,t,e){let n=new Uint8Array(eu*nu*ip),s=[new O,new O,new O],r=new O,a=new Jt,o=(c,h,d)=>{let u=(c-Xv)/La|0,m=(h-qv)/La|0,g=(d-Yv)/La|0;return u<0||m<0||g<0||u>=eu||m>=nu||g>=ip?-1:(g*nu+m)*eu+u},l=(c,h)=>{for(let d of c)d.updateMatrixWorld(!0),d.traverse(u=>{u.isMesh&&h(u)})};l(t,c=>{let h=c.geometry.attributes.position,d=c.geometry.index.array;for(let u=0;u<d.length;u+=3){for(let g=0;g<3;g++)s[g].fromBufferAttribute(h,d[u+g]).applyMatrix4(c.matrixWorld);let m=Math.min(24,Math.ceil(Math.max(s[0].distanceTo(s[1]),s[1].distanceTo(s[2]),s[2].distanceTo(s[0]))/La)||1);for(let g=0;g<=m;g++)for(let y=0;y<=m-g;y++){let x=g/m,f=y/m,v=1-x-f,w=o(s[0].x*v+s[1].x*x+s[2].x*f,s[0].y*v+s[1].y*x+s[2].y*f,s[0].z*v+s[1].z*x+s[2].z*f);w>=0&&(n[w]=1)}}}),l(i,c=>{let h=c.geometry.attributes.position,d=c.geometry.attributes.normal,u=new Float32Array(h.count*2),m=s[0];a.getNormalMatrix(c.matrixWorld);for(let g=0;g<h.count;g++){m.fromBufferAttribute(h,g).applyMatrix4(c.matrixWorld),r.fromBufferAttribute(d,g).applyMatrix3(a).normalize();let y=0,x=0;for(let[f,v,w]of $v){let M=f*r.x+v*r.y+w*r.z;if(!(M<.2)){x+=M;for(let b=1;b<9;b++){let _=b*La*1.1,p=o(m.x+r.x*.03+f*_,m.y+r.y*.03+v*_,m.z+r.z*.03+w*_);if(p>=0&&n[p]){y+=M*(1-(b-1)/9);break}}}}u[g*2]=1-.68*Math.min(1,y/x*1.1),u[g*2+1]=e(m,r)}c.geometry.setAttribute("wear",new tn(u,2))})}var rp=(i,t)=>Math.min(1,(1-sp(.2,1.08,i.y))*.95+Math.max(0,-t.y)*.2),ap=(i,t)=>Math.min(1,(1-sp(.45,1.15,i.y))*.9+Math.max(0,-t.z)*.16+.06),Zv=`
varying vec3 vObj; varying vec2 vWear; uniform float uMud, uLight; uniform vec3 uDirt;
float h3(vec3 p){ p = fract(p * .3183099 + vec3(.71, .113, .419)); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
  return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y), mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
#ifdef CLOTH
uniform mat3 normalMatrix;
float fold(vec3 p){ float w = n3(p * vec3(7., 5., 7.)) * 2.2; return 1. - abs(2. * n3(vec3(p.x * 7. + w, p.y * 11. + w, p.z * 7.)) - 1.) + .35 * n3(p * 34.); }
#endif
float gMud;
`;function op(i,t,e){return e&&(i.defines.CLOTH=""),i.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 wear; varying vec3 vObj; varying vec2 vWear;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vObj = position; vWear = wear;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+Zv).replace("#include <color_fragment>",`#include <color_fragment>
        float spots = n3(vObj * 17.) * .3 + n3(vObj * 71.) * .35 + n3(vObj * 190.) * .35;
        gMud = max(smoothstep(.62, .8, vWear.y * uMud * .75 + spots * .55), vWear.y * uMud * .3);
        diffuseColor.rgb = mix(diffuseColor.rgb * (.9 + .2 * spots), uDirt * (.65 + .6 * spots), gMud) * vWear.x;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(clamp(roughnessFactor + (spots - .5) * .22, .05, 1.), .96, gMud);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor *= 1. - gMud;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        #ifdef CLOTH
        { float e = .012, h = fold(vObj); vec3 g = vec3(fold(vObj + vec3(e,0,0)), fold(vObj + vec3(0,e,0)), fold(vObj + vec3(0,0,e))) - h; normal = normalize(normal - normalMatrix * g * 1.1); }
        #endif`).replace("#include <lights_fragment_maps>",`vec3 sceneLight = irradiance;
#include <lights_fragment_maps>
irradiance = mix(sceneLight, irradiance, .35) * uLight; radiance *= vWear.x * vWear.x;`)},i}var ic=(i,t=.5)=>new Ii(i,!1,t===.5?"centripetal":"catmullrom",t),Cs=(i,t,e)=>{let n=new Ue;return n.setAttribute("position",new jt(i,3)),n.setAttribute("uv",new jt(t,2)),n.setIndex(e),n},iu=i=>{for(let t=0;t<i.length;t+=3)[i[t],i[t+1]]=[i[t+1],i[t]]};function Se(i,{n:t=2,seg:e=12,steps:n=0}={}){let s=n||i.length-1,r=M=>{let b=M/s*(i.length-1),_=Math.min(i.length-2,Math.floor(b));return[_,b-_]},a=ic(i.map(M=>new O(M[0],M[1],M[2]))),o=[],l=[],c=new O,h=new O,d=new O,u=new O,m=(M,b,_)=>{let p=b*b*(3-2*b);return i[M][_]+(i[M+1][_]-i[M][_])*p},g=[];for(let M=0;M<=s;M++){let[b,_]=r(M),p=m(b,_,3),S=m(b,_,4);a.getPoint(M/s,u),a.getTangent(M/s,c),Math.abs(c.x)>.9?h.set(0,1,0):h.set(1,0,0),h.addScaledVector(c,-h.dot(c)).normalize(),d.crossVectors(c,h),g.push(u.clone());for(let L=0;L<e;L++){let T=L/e*Math.PI*2,U=Math.cos(T),D=Math.sin(T),I=Math.sign(U)*Math.abs(U)**(2/t)*p,B=Math.sign(D)*Math.abs(D)**(2/t)*S;o.push(u.x+h.x*I+d.x*B,u.y+h.y*I+d.y*B,u.z+h.z*I+d.z*B)}}for(let M=0;M<s;M++)for(let b=0;b<e;b++){let _=M*e+b,p=M*e+(b+1)%e;l.push(_,p,_+e,p,p+e,_+e)}for(let M of[0,s]){let b=o.length/3;for(let _=0;_<e;_++)o.push(...o.slice((M*e+_)*3,(M*e+_)*3+3));o.push(g[M].x,g[M].y,g[M].z);for(let _=0;_<e;_++){let p=b+_,S=b+(_+1)%e;M?l.push(p,S,b+e):l.push(S,p,b+e)}}let y=0,x=new O,f=new O,v=new O;for(let M=0;M<l.length;M+=3)x.fromArray(o,l[M]*3).sub(g[0]),f.fromArray(o,l[M+1]*3).sub(g[0]),v.fromArray(o,l[M+2]*3).sub(g[0]),y+=x.dot(f.cross(v));y<0&&iu(l);let w=Cs(o,new Array(o.length/3*2).fill(0),l);return w.computeVertexNormals(),w}function je(i,t,{nu:e=12,nv:n=8,t:s=.005,rect:r=[0,1,1,0]}={}){let a=i.map(v=>ic(v)),o=[],l=[],c=[],h=n+1;for(let v=0;v<=e;v++){let w=ic(a.map(M=>M.getPoint(v/e)));for(let M=0;M<=n;M++)o.push(w.getPoint(M/n)),l.push(r[0]+(r[2]-r[0])*v/e,r[1]+(r[3]-r[1])*M/n)}for(let v=0;v<e;v++)for(let w=0;w<n;w++){let M=v*h+w;c.push(M,M+1,M+h,M+1,M+h+1,M+h)}let d=Cs(o.flatMap(v=>v.toArray()),l,c);d.computeVertexNormals();let u=0,m=d.attributes.normal,g=new O;for(let v=0;v<m.count;v++)u+=g.fromBufferAttribute(m,v).dot(t);u<0&&(iu(c),d.setIndex(c),d.computeVertexNormals());let y=[...d.attributes.position.array],x=[...d.attributes.normal.array],f=[];o.forEach((v,w)=>{let M=w/h|0,b=w%h,_=M===0||M===e||b===0||b===n?0:s;g.fromBufferAttribute(d.attributes.normal,w),y.push(v.x-g.x*_,v.y-g.y*_,v.z-g.z*_),x.push(-g.x,-g.y,-g.z)});for(let v=0;v<c.length;v+=3)f.push(c[v+1]+o.length,c[v]+o.length,c[v+2]+o.length);return d=Cs(y,[...l,...l],[...c,...f]),d.setAttribute("normal",new jt(x,3)),d}function xi(i,t,e,n=.008,s=48){let r=new Ii(i.map(y=>new O(y[0],y[1],0)),!0,"centripetal"),a=r.getPoints(s).slice(0,s),o=[],l=[],c=0;a.forEach((y,x)=>{let f=a[(x+1)%s];c+=y.x*f.y-f.x*y.y}),c<0&&a.reverse();let h=a.map((y,x)=>{let f=a[(x+s-1)%s],v=a[(x+1)%s],w=Math.hypot(v.x-f.x,v.y-f.y)||1;return[(v.y-f.y)/w,-(v.x-f.x)/w]}),d=[[t,n],[t+n*.3,n*.3],[t+n,0],[e-n,0],[e-n*.3,n*.3],[e,n]];for(let[y,x]of d)a.forEach((f,v)=>o.push(y,f.y-h[v][1]*x,f.x-h[v][0]*x));for(let y=0;y<d.length-1;y++)for(let x=0;x<s;x++){let f=y*s+x,v=y*s+(x+1)%s;l.push(f,f+s,v,v,f+s,v+s)}let u=0,m=0;for(let y of a)u+=y.x/s,m+=y.y/s;for(let y of[0,d.length-1]){let x=o.length/3;o.push(...o.slice(y*s*3,(y+1)*s*3),d[y][0],m,u);for(let f=0;f<s;f++)y?l.push(x+f,x+s,x+(f+1)%s):l.push(x+s,x+f,x+(f+1)%s)}let g=Cs(o,new Array(o.length/3*2).fill(0),l);return g.computeVertexNormals(),g}var Qn=(i,t,e,n,s,r=.008)=>xi(Array.from({length:12},(a,o)=>[i+Math.cos(o/6*Math.PI)*e,t+Math.sin(o/6*Math.PI)*e]),n,s,r,36);function Sr(i,t,e,n,{skip:s=()=>!1,t:r=0,uvIn:a}={}){let o=[],l=[],c=[],h=e+1;for(let b=0;b<=t;b++)for(let _=0;_<=e;_++){let p=i(b,_);o.push(p.p.x,p.p.y,p.p.z),l.push(...p.uv||[0,0])}for(let b=0;b<t;b++)for(let _=0;_<e;_++)if(!s(b,_)){let p=b*h+_;c.push(p,p+1,p+h,p+1,p+h+1,p+h)}let d=Cs(o,l,c);d.computeVertexNormals();let u=d.attributes.normal,m=0;for(let b=0;b<u.count;b++){let _=n(o[b*3],o[b*3+1],o[b*3+2]);m+=u.getX(b)*_[0]+u.getY(b)*_[1]+u.getZ(b)*_[2]}m<0&&(iu(c),d.setIndex(c),d.computeVertexNormals());let g=d.attributes.normal,y=new Map;for(let b=0;b<g.count;b++){let _=o.slice(b*3,b*3+3).map(p=>Math.round(p*1e4)).join();(y.get(_)||y.set(_,[]).get(_)).push(b)}for(let b of y.values())if(b.length>1){let _=new O;for(let p of b)_.add(new O().fromBufferAttribute(g,p));_.normalize();for(let p of b)g.setXYZ(p,_.x,_.y,_.z)}if(!r)return d;let x=o.length/3,f=[...o],v=[...g.array],w=[...l],M=[...c];for(let b=0;b<x;b++)f.push(o[b*3]-g.getX(b)*r,o[b*3+1]-g.getY(b)*r,o[b*3+2]-g.getZ(b)*r),v.push(-g.getX(b),-g.getY(b),-g.getZ(b)),w.push(...a||l.slice(b*2,b*2+2));for(let b=0;b<c.length;b+=3)M.push(c[b+1]+x,c[b]+x,c[b+2]+x);return d=Cs(f,w,M),d.setAttribute("normal",new jt(v,3)),d}var Qe=(i,t,e=16,n=8,s)=>new ys(ic(i,s),e,t,n),Mn=(i,t,e)=>new ze(i,t,e),Da=(i,t,e,n=16,s=12)=>new vs(1,n,s).scale(i,t,e),_i=(i,t,e=1,n=24,s=8)=>new ca(i,t,s,n).rotateY(Math.PI/2).scale(e,1,1);function we(i,t,e,n=e,s=10){let r=t.clone().sub(i),a=new mn(n,e,r.length(),s);return a.applyQuaternion(new vn().setFromUnitVectors(new O(0,1,0),r.normalize())),a.translate((i.x+t.x)/2,(i.y+t.y)/2,(i.z+t.z)/2)}function lp(i,t,e){let n=new Map,s=new Yt;return{add(r,a,o=16777215){let l=t[a];n.has(l)||n.set(l,[]),n.get(l).push([r,o])},done(){for(let[r,a]of n){let o=[],l=[],c=[],h=[],d=[];for(let[g,y]of a){let x=o.length/3,f=g.attributes,v=typeof y=="function"&&y;v||s.set(y);for(let w of f.position.array)o.push(w);for(let w of f.normal.array)l.push(w);for(let w of f.uv.array)c.push(w);for(let w of g.index.array)d.push(w+x);for(let w=0;w<f.position.count;w++){if(v){let M=v(f.position.getX(w),f.position.getY(w),f.position.getZ(w),f.uv.getX(w));Array.isArray(M)?s.setRGB(...M):s.setRGB(M,M,M)}h.push(s.r,s.g,s.b)}}let u=Cs(o,c,d);u.setAttribute("normal",new jt(l,3)),u.setAttribute("color",new jt(h,3));let m=new Ae(u,r);m.castShadow=m.receiveShadow=e,i.add(m)}}}}var G=(i,t,e)=>new O(i,t,e),Is=G(0,1,0),su=G(),br=i=>"#"+i.toString(16).padStart(6,"0"),kn=[-1,1],cp=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},ru=G(0,.37,-.72),hp=G(0,.38,.77),up=G(0,1.06,.42),dp=-.44,fp=new ue().makeRotationX(dp).setPosition(up),sc=fp.clone().invert(),au=G(.35,.235,-.02);function Jv(){let i=document.createElement("canvas");i.width=1024,i.height=512;let t=i.getContext("2d"),e=new Fn(i);e.colorSpace=Ge,e.anisotropy=4;let n=(a,...o)=>{t.fillStyle=a,t.beginPath();for(let l=0;l<o.length;l+=2)t.lineTo(o[l],o[l+1]);t.fill()},s=(a,o,l,c,h,d=999)=>{let u=g=>{t.font=`italic 900 ${g}px "Arial Black", Arial, sans-serif`};t.fillStyle=h,u(c);let m=t.measureText(a).width;m>d&&u(c*d/m),t.textAlign="center",t.textBaseline="middle",t.fillText(a,o,l)};return{tex:e,draw:a=>{let o=br(a.body),l="#15171c",c="#dedbd2",h=br(a.accent),d=String(a.num??7);for(let u of kn){t.save(),t.translate(0,u>0?0:256),t.save(),u<0&&(t.translate(832,0),t.scale(-1,1)),t.fillStyle=o,t.fillRect(0,0,512,256),n(l,0,256,0,176,170,118,512,60,512,130,300,178,190,256),n(c,0,158,170,98,512,34,512,52,176,114,0,172),n(h,60,256,210,176,512,118,512,128,226,190,110,256),t.globalAlpha=.5;for(let g=0;g<9;g++)n(l,300+g*22,92-g*4,309+g*22,90-g*4,285+g*22,122-g*4,276+g*22,124-g*4);t.globalAlpha=1,t.strokeStyle=c,t.lineWidth=3,t.beginPath(),t.moveTo(24,256),t.lineTo(196,158),t.lineTo(512,100),t.stroke(),t.fillStyle=c,t.fillRect(512,0,320,256),n(o,512,256,512,222,832,150,832,256),n(l,512,212,832,140,832,152,512,224),t.restore();let m=g=>u>0?g:832-g;s("MX",m(105),44,58,c),s(d,m(630),128,128,l,210),s("450",m(765),206,34,c),s("RACING",m(395),100,26,c),t.restore()}t.fillStyle=c,t.fillRect(832,0,192,256),n(o,832,226,1024,226,1024,256,832,256),s(d,926,118,190,l,160),t.fillStyle=br(a.jersey),t.fillRect(832,256,192,256),s(d,926,390,200,br(a.suit2),160),e.needsUpdate=!0}}}function Kv(){let i=document.createElement("canvas");i.width=1024,i.height=640;let t=i.getContext("2d"),e=new Fn(i);return e.colorSpace=Ge,e.anisotropy=4,{tex:e,draw:(s,r)=>{let a=br(s),o="#121418",l="#dedbd2",c=br(r),h=(d,...u)=>{t.fillStyle=d,t.beginPath();for(let m=0;m<u.length;m+=2)t.lineTo(u[m],u[m+1]);t.fill()};t.fillStyle=a,t.fillRect(0,0,1024,640);for(let d of kn)t.save(),t.translate(512,0),t.scale(d,1),h(o,150,118,330,60,512,40,512,118,360,132,240,172),h(l,240,182,360,142,512,128,512,142,365,158,262,192),h(o,0,452,70,440,150,392,250,372,380,300,512,270,512,512,0,512),h(l,150,380,250,360,380,288,512,258,512,268,382,299,250,371,150,391),h(c,200,420,300,388,420,330,512,312,512,330,424,348,306,408,210,440),h(o,0,20,26,60,12,176,0,176),h(l,30,64,40,66,24,176,16,176),h(o,0,512,110,512,60,640,0,640),h(l,118,512,134,512,84,640,68,640),h(o,440,512,512,512,512,640,470,640),t.restore();e.needsUpdate=!0}}}function ou(i={},t=!1,e=null,n=9064496,s=1){let r={body:15750152,accent:1029028,helmet:15750152,suit2:14605266,jersey:15750152,...i},a=t?null:Jv();a?.draw(r);let o=t?null:Kv();o?.draw(r.helmet,r.accent);let l=t&&new en({color:12449535,transparent:!0,opacity:.2}),c={uMud:{value:.5},uLight:{value:s},uDirt:{value:new Yt(n).multiplyScalar(.7)}},h=(F,Z)=>t?l:op(new ha({envMap:e,vertexColors:!0,...F}),c,Z),d={metal:h({metalness:.9,roughness:.36,envMapIntensity:1.25}),cast:h({metalness:.5,roughness:.5,envMapIntensity:1}),matte:h({roughness:.72,envMapIntensity:.6}),print:h({map:a?.tex,roughness:.9,envMapIntensity:.3},!0),body:h({color:r.body,roughness:.26,envMapIntensity:.85}),decal:h({map:a?.tex,roughness:.24,envMapIntensity:.85}),helmet:h({map:o?.tex,roughness:.16,envMapIntensity:1.2}),suit:h({color:r.suit2,roughness:.9,envMapIntensity:.3},!0),jersey:h({color:r.jersey,roughness:.9,envMapIntensity:.3},!0),lens:h({color:1785685,metalness:.95,roughness:.1,envMapIntensity:1.8})},u=10133673,m=8225677,g=4935252,y=1513757,x=1776412,f=13211194,v=15328988,w=F=>{let Z=lp(F,d,!t),rt=Z.add;return t&&(Z.add=(C,...pt)=>{C.computeBoundingSphere(),C.boundingSphere.radius>.085&&rt(C,...pt)}),Z},M=new Xe,b=new Xe,_=(F,Z,rt,C,pt,Nt)=>{let xt=new Xe,ct=w(xt);xt.position.copy(Nt),pt.add(xt),ct.add(_i(F-.015-Z,Z,1,28,10),"matte",x);let Ht=30;for(let _t=0;_t<Ht;_t++){let Ct=_t/Ht*Math.PI*2,R=_t%2,E=(W,dt,ot,vt,St,st)=>{let it=Mn(ot,vt,St);it.rotateZ(st),it.translate(W,dt,0),it.rotateX(Ct),ct.add(it,"matte",2302756)};if(R)E(0,F-.012,Z*.75,.026,.034,0);else for(let W of kn)E(W*Z*.48,F-.015,Z*.5,.026,.034,-W*.25);for(let W of kn)E(W*Z*.95,F-.036,Z*.42,.03,.036,-W*.85)}ct.add(_i(rt,.017,Z>.05?2.2:1.8,36,8),"metal",2764083),ct.add(we(G(-.05,0,0),G(.05,0,0),.03),"metal",r.accent);for(let _t of kn)ct.add(we(G(_t*.036,0,0),G(_t*.044,0,0),.052,.052,16),"metal",r.accent);for(let _t=0;_t<32;_t++){let Ct=_t/32*Math.PI*2,R=_t%2?1:-1,E=Ct+(_t%4<2?.5:-.5);ct.add(we(G(R*.04,Math.cos(E)*.05,Math.sin(E)*.05),G(R*.008,Math.cos(Ct)*rt,Math.sin(Ct)*rt),.0028,.0028,4),"metal",u)}ct.add(_i(C[1],.02,.12,28,6).translate(C[0],0,0),"metal",m);for(let _t=0;_t<5;_t++){let Ct=_t/5*Math.PI*2;ct.add(we(G(C[0],Math.cos(Ct)*.035,Math.sin(Ct)*.035),G(C[0],Math.cos(Ct+.4)*C[1],Math.sin(Ct+.4)*C[1]),.006,.006,5),"metal",g)}return{g:xt,k:ct}},p=_(.37,.06,.25,[-.074,.1],M,ru),S=p.g;p.k.add(_i(.092,.018,.16,30,6).translate(.074,0,0),"metal",f),p.k.done();let L=new Xe;L.position.copy(up),L.rotation.x=dp,M.add(L);let T=new Xe;L.add(T);let U=_(.38,.046,.288,[.062,.115],T,hp.clone().applyMatrix4(sc));U.k.done();let D=w(T),I=U.g.position;for(let F of[-.098,.098]){D.add(we(G(F,.06,I.z),G(F,-.4,I.z),.027,.029,14),"metal",f),D.add(we(G(F,-.4,I.z),G(F,I.y,I.z),.021,.021,12),"metal",u),D.add(Mn(.045,.09,.06).translate(F,I.y+.01,I.z),"metal",g);let Z=Math.sign(F);D.add(je([[G(F-Z*.03,-.44,I.z+.02),G(F-Z*.034,-.6,I.z+.025),G(F-Z*.03,I.y+.02,I.z+.02)],[G(F,-.42,I.z+.046),G(F,-.6,I.z+.05),G(F,I.y,I.z+.046)],[G(F+Z*.032,-.44,I.z),G(F+Z*.036,-.6,I.z),G(F+Z*.032,I.y+.02,I.z)]],G(0,0,1),{nu:6,nv:6}),"body")}D.add(we(G(-.1,I.y,I.z),G(.1,I.y,I.z),.012),"metal",m),D.add(Mn(.035,.09,.07).translate(.075,I.y+.1,I.z-.075),"metal",g),D.add(Qe([G(.1,I.y+.14,I.z-.06),G(.135,-.4,I.z-.02),G(.12,-.05,.05),G(.24,.2,.03)],.005,14,5),"matte",y);for(let F of[.02,-.165])D.add(Se([[-.128,F,.02,.02,.034],[-.09,F,.022,.022,.042],[0,F,.005,.02,.04],[.09,F,.022,.022,.042],[.128,F,.02,.02,.034]],{n:4,seg:12}),"metal",g);D.add(Qe([G(-.4,.24,-.03),G(-.22,.225,0),G(-.11,.115,.012),G(.11,.115,.012),G(.22,.225,0),G(.4,.24,-.03)],.0125,30,8,.2),"metal",3356220),D.add(we(G(-.19,.2,.006),G(.19,.2,.006),.008),"metal",3356220),D.add(Se([[-.1,.2,.008,.024,.024],[.1,.2,.008,.024,.024]],{n:4,seg:12}),"body");for(let F of kn)D.add(Mn(.03,.07,.035).translate(F*.05,.08,.012),"metal",g),D.add(we(G(F*.29,.232,-.013),G(F*.405,.24,-.03),.018,.017,10),"matte",y),D.add(we(G(F*.283,.232,-.012),G(F*.29,.232,-.012),.027,.027,12),"matte",y),D.add(Qe([G(F*.255,.228,.015),G(F*.3,.222,.055),G(F*.39,.225,.045)],.006,8,5),"metal",u),D.add(Mn(.04,.035,.04).translate(F*.25,.23,.012),"metal",g);D.add(je([[-.07,.222,.058,.022],[-.108,.185,.066,.05],[-.12,.09,.07,.07],[-.1,-.01,.07,.062],[-.062,-.095,.07,.036]].map(([F,Z,rt,C])=>[-1,-.82,-.45,0,.45,.82,1].map(pt=>G(-F*pt,Z+(1-pt*pt)*.008,rt+C*(1-Math.abs(pt)**2.6)))),G(0,0,1),{rect:[834/1024,.99,1022/1024,.51],nu:20,nv:16}),"decal");let B=(F,Z)=>{let rt=je(F,Is,{nu:22,nv:10,t:.006});return Z?rt.applyMatrix4(Z):rt},V=(F,Z)=>{let rt=Math.min(F.length-2,Z|0),C=Z-rt,pt=F[rt],Nt=F[rt+1],xt=rt?(Nt-F[rt-1])/2:Nt-pt,ct=rt<F.length-2?(F[rt+2]-pt)/2:Nt-pt;return pt+C*(xt+C*(3*(Nt-pt)-2*xt-ct+C*(2*(pt-Nt)+xt+ct)))},j=[[.35,.45,.58,.74,.9,1.03,1.12,1.165],[.755,.846,.898,.925,.924,.899,.864,.838],[.06,.078,.096,.11,.11,.096,.068,.03],[.028,.044,.052,.056,.052,.042,.026,.01],[.004,.008,.012,.014,.013,.01,.005,0]],$=(F,Z,rt=0,C=j)=>{let[pt,Nt,xt,ct,Ht]=C.map(Ct=>V(Ct,F*7)),_t=Math.abs(Z);return G(Z*xt,Nt+rt-ct*(.34*_t*_t+.66*Math.max(0,(_t-.5)/.5)**1.8)+Ht*(1-Math.min(1,Math.max(0,(_t-.14)/.16))),pt)},lt=[-1,-.9,-.78,-.62,-.45,-.3,-.22,-.14,0,.14,.22,.3,.45,.62,.78,.9,1],q=(F,Z,rt,C,pt=24,Nt=j)=>rt.map(xt=>Array.from({length:pt},(ct,Ht)=>{let _t=Ht/(pt-1);return $(F+(Z-F)*_t,typeof xt=="function"?xt(_t):xt,C,Nt)}));D.add(je(q(0,1,lt,0,30),Is,{nu:30,nv:24,t:.007}).applyMatrix4(sc),"body");for(let F of kn){let Z=C=>F*(.36+.1*C),rt=C=>.4*Math.sin(Math.PI*Math.min(1,.12+C*.88))**.7;D.add(je(q(.32,.86,[Z,C=>Z(C)+F*rt(C)*.5,C=>Z(C)+F*rt(C)],.0035),Is,{nu:20,nv:8,t:.002,rect:[850/1024,.97,852/1024,.969]}).applyMatrix4(sc),"decal");for(let C of[.2,.29]){let pt=$(C,F*.5);D.add(we(pt,pt.clone().add(G(0,.006,0)),.008).applyMatrix4(sc),"metal",m)}}D.done();let k=w(M);for(let F of kn){k.add(Se([[F*.035,1,.385,.016,.04],[F*.098,.9,.2,.016,.034],[F*.112,.76,.02,.016,.034],[F*.108,.645,-.1,.015,.036]],{n:4,seg:10,steps:16}),"cast",u),k.add(xi([[-.065,.69],[-.13,.69],[-.185,.56],[-.195,.44],[-.165,.33],[-.115,.3],[-.105,.4],[-.1,.52]],Math.min(F*.092,F*.12),Math.max(F*.092,F*.12),.007),"cast",u),k.add(Qn(-.145,.455,.026,Math.min(F*.115,F*.13),Math.max(F*.115,F*.13),.004),"metal",m),k.add(Qn(-.145,.455,.012,Math.min(F*.12,F*.136),Math.max(F*.12,F*.136),.003),"metal",y),k.add(Qe([G(0,.72,.345),G(F*.05,.42,.305),G(F*.075,.285,.22),G(F*.08,.25,.02),G(F*.09,.33,-.14)],.015,24,7),"metal",u),k.add(Qe([G(F*.07,.87,-.08),G(F*.075,.905,-.4),G(F*.06,.94,-.68)],.012,8,6),"metal",u),k.add(Qe([G(F*.1,.62,-.14),G(F*.085,.8,-.4),G(F*.07,.925,-.62)],.011,8,6),"metal",u),k.add(Se([[F*.085,.465,-.1,.02,.045],[F*.11,.45,-.25,.018,.046],[F*.118,.405,-.52,.015,.034],[F*.116,.37,-.79,.014,.028]],{n:4,seg:10,steps:14}),"metal",u),k.add(we(G(F*.11,.37,-.72),G(F*.138,.37,-.72),.018,.018,6),"metal",m),k.add(Se([[F*.11,.425,-.09,.012,.012],[F*.15,.43,-.09,.012,.03],[F*.245,.435,-.09,.012,.03]],{n:5,seg:8}),"metal",m),k.add(Mn(.055,.27,.11).rotateX(-.12).translate(F*.145,.8,.315),"matte",2500910);for(let Z=0;Z<6;Z++)k.add(Mn(.05,.008,.012).rotateX(.5).translate(F*.145,.7+Z*.04,.378-Z*.004),"metal",m)}k.add(we(G(0,1.06,.42),G(0,.9,.495),.034,.034,12),"metal",u),k.add(we(G(0,.96,.4),G(0,.7,.347),.021),"metal",u);let Et=9203525,Rt=(F,Z,rt,C=.0065)=>k.add(we(G(F,Z,rt),G(F+Math.sign(F)*.006,Z,rt),C,C,6),"metal",12106946),qt=(F,Z,rt,C,pt,Nt=0)=>{for(let xt=0;xt<pt;xt++)Rt(F,Z+Math.sin(Nt+xt/pt*6.283)*C,rt+Math.cos(Nt+xt/pt*6.283)*C)};k.add(xi([[.235,.4],[.225,.49],[.175,.54],[.04,.55],[-.06,.535],[-.14,.505],[-.16,.43],[-.12,.345],[0,.3],[.12,.285],[.205,.325]],-.066,.066,.012),"cast",g),k.add(xi([[.238,.4],[.228,.494],[.177,.545],[.04,.556],[-.062,.54],[-.144,.508],[-.165,.43],[-.122,.34],[0,.294],[.12,.279],[.209,.322]],-.004,.004,.001),"cast",u),k.add(Qn(.125,.405,.092,.06,.092,.01),"cast",g),k.add(Qn(.125,.405,.068,.085,.106,.012),"cast",u),k.add(Qn(.125,.405,.024,.1,.111,.004),"cast",Et),qt(.09,.405,.125,.081,7,.3),k.add(xi([[.02,.53],[-.06,.53],[-.125,.5],[-.135,.44],[-.1,.4],[-.03,.41],[.015,.46]],.06,.094,.009),"matte",y),Rt(.093,.505,-.02),Rt(.093,.43,-.09),Rt(.093,.49,-.11),k.add(we(G(.06,.36,-.045),G(.118,.36,-.045),.008),"metal",m),k.add(Qe([G(.114,.36,-.045),G(.124,.362,.02),G(.13,.385,.085)],.0065,8,6),"metal",u),k.add(we(G(.122,.387,.087),G(.158,.387,.087),.009),"matte",y),k.add(xi([[.225,.4],[.2,.47],[.12,.5],[.02,.53],[-.08,.51],[-.13,.44],[-.11,.36],[-.03,.315],[.1,.3],[.19,.325]],-.092,-.058,.01),"cast",g),k.add(Qn(-.025,.425,.088,-.112,-.085,.011),"cast",u),k.add(Qn(-.025,.425,.058,-.12,-.108,.006),"cast",Et),qt(-.112,.425,-.025,.074,6,.5),qt(-.12,.425,-.025,.04,3),k.add(Qn(.09,.36,.034,-.105,-.088,.007),"cast",u),qt(-.104,.36,.09,.024,2,.8),k.add(Qn(.172,.4,.042,-.118,-.085,.012),"cast",u),k.add(Qn(.172,.4,.018,-.128,-.112,.006),"cast",m),qt(-.108,.4,.172,.036,3,1),Rt(-.092,.485,.06),Rt(-.092,.335,.02);let nt=(F,Z,rt,C,pt,Nt,xt=5,ct=0)=>k.add(Se([[0,F,.1+(F-.54)*.12+ct,rt-.004,C-.004],[0,F+.005,.1+(F-.535)*.12+ct,rt,C],[0,Z-.005,.1+(Z-.545)*.12+ct,rt,C],[0,Z,.1+(Z-.54)*.12+ct,rt-.004,C-.004]],{n:xt,seg:28}),pt,Nt);nt(.535,.556,.078,.088,"cast",m),nt(.55,.655,.067,.076,"cast",u,3.4),nt(.648,.662,.075,.086,"metal",m),nt(.66,.75,.071,.083,"cast",11843774,4.5),nt(.744,.756,.077,.09,"metal",m),nt(.754,.81,.07,.082,"cast",Et,4),nt(.806,.824,.05,.055,"cast",Et,4);for(let F of[.572,.592,.612,.632])nt(F,F+.007,.07,.079,"cast",u,3.4);k.add(xi([[.13,.55],[.165,.56],[.17,.7],[.16,.8],[.08,.8],[.07,.66],[.085,.55]],.058,.083,.007),"cast",10791086);for(let[F,Z]of[[.58,.15],[.78,.15],[.78,.095],[.67,.16]])Rt(.082,F,Z,.0055);for(let F of[.08,.175])for(let Z of[-.076,.076])Rt(Z,.75,F,.006);k.add(we(G(-.06,.7,.125),G(-.1,.73,.12),.012,.009,10),"matte",y),k.add(Qe([G(-.1,.73,.12),G(-.12,.79,.11),G(-.08,.85,.08),G(-.04,.88,.04)],.0045,12,5),"matte",y),k.add(we(G(0,.715,.06),G(0,.745,-.055),.036,.033,16),"matte",y),k.add(_i(.036,.004,1,18,6).rotateY(Math.PI/2).rotateX(.25).translate(0,.722,.02),"metal",m),k.add(Qe([G(-.145,.69,.325),G(-.142,.6,.3),G(-.128,.5,.265),G(-.115,.425,.205)],.0125,18,9),"matte",y),k.add(Qe([G(.145,.69,.325),G(.12,.655,.3),G(.05,.66,.3),G(-.06,.655,.3),G(-.14,.67,.31)],.0105,18,8),"matte",y),k.add(Qe([G(.05,.73,.15),G(.095,.75,.22),G(.13,.82,.28)],.012,12,8),"matte",y),k.add(_i(.0135,.0025,1.6,12,5).rotateZ(Math.PI/2).translate(-.143,.672,.322),"metal",u),k.add(Se([[0,.355,.29,.04,.008],[0,.29,.225,.066,.008],[0,.262,.1,.072,.008],[0,.262,-.06,.072,.008]],{n:5,seg:12}),"matte",y),k.add(Qe([G(-.12,.36,-.1),G(-.145,.35,.02),G(-.145,.37,.09)],.008,6,6),"metal",u),k.add(Se([[0,.83,-.02,.055,.05],[0,.81,-.09,.07,.085],[0,.8,-.3,.085,.11],[0,.85,-.5,.075,.07]],{n:4,seg:14,steps:10}),"matte",y),k.add(we(G(0,.52,-.24),G(0,.84,-.13),.014),"metal",u);for(let F=0;F<8;F++)k.add(_i(.038,.007,1,14,5).rotateZ(Math.PI/2).rotateX(.33).translate(0,.57+F*.028,-.223+F*.0096),"matte",r.accent);for(let F of[1,-1])k.add(we(G(.074,.37+F*.096,-.72),G(.074,.455+F*.035,-.12),.007,.007,5),"metal",f);k.add(Mn(.02,.05,.16).translate(.092,.3,-.6),"matte",y),k.add(Mn(.03,.06,.09).translate(-.088,.45,-.66),"metal",g);let Mt=[.27,.245,.21],Dt=[[.2,.15,.3],[.1,.13,.34],[.42,.24,.1],[.44,.33,.2],Mt],Gt=(F,Z,rt,C)=>{let pt=Math.min(.999,C*1.5)*4,Nt=pt|0;return Dt[Nt].map((xt,ct)=>xt+(Dt[Nt+1][ct]-xt)*(pt-Nt))};k.add(xi([[.196,.748],[.21,.75],[.218,.71],[.208,.672],[.194,.674]],-.036,.036,.004,24),"metal",m);for(let F of[-.028,.028])k.add(we(G(F,.71,.205),G(F,.708,.228),.006,.006,6),"metal",12106946);k.add(Qe([G(0,.71,.2),G(-.012,.7,.248),G(-.055,.678,.284),G(-.105,.655,.262),G(-.13,.642,.19),G(-.137,.636,.13)],.0195,36,14),"metal",Gt),k.add(Se([[-.137,.636,.14,.0195,.0195],[-.14,.635,.1,.029,.033],[-.144,.638,.02,.031,.036],[-.149,.65,-.045,.024,.025],[-.15,.66,-.08,.0205,.0205]],{seg:18,steps:20}),"metal",()=>Mt),k.add(Qe([G(-.15,.655,-.065),G(-.153,.685,-.16),G(-.156,.728,-.28),G(-.158,.765,-.385)],.0205,18,14),"metal",()=>Mt);let bt=(F,Z,rt,C,pt,Nt="metal",xt=m)=>k.add(_i(C,.0035,1.7,20,6).rotateY(Math.PI/2).rotateX(pt).translate(F,Z,rt),Nt,xt);bt(-.137,.636,.135,.0205,0),bt(-.15,.657,-.072,.0215,.28),bt(-.157,.752,-.348,.0225,.33),k.add(je([[G(-.168,.69,-.07),G(-.17,.715,-.16),G(-.172,.76,-.28)],[G(-.184,.665,-.065),G(-.187,.69,-.16),G(-.19,.737,-.285)],[G(-.168,.632,-.07),G(-.171,.655,-.17),G(-.174,.705,-.29)]],G(-1,0,0),{nu:12,nv:8,t:.004}),"matte",y),Rt(-.186,.685,-.12,.005),Rt(-.188,.722,-.24,.005);let Wt={n:3,seg:26};k.add(Se([[-.158,.765,-.385,.021,.021],[-.161,.779,-.425,.036,.042],[-.163,.79,-.455,.0425,.051]],{...Wt,steps:8}),"metal",()=>Mt),k.add(Se([[-.163,.789,-.452,.0425,.051],[-.166,.87,-.745,.0445,.054]],{...Wt,steps:6}),"metal",10262413),k.add(Se([[-.163,.789,-.45,.0445,.053],[-.163,.7935,-.467,.0445,.053]],Wt),"metal",m),k.add(Se([[-.166,.8655,-.73,.0465,.056],[-.166,.87,-.747,.0465,.056]],Wt),"metal",m),k.add(Se([[-.166,.87,-.745,.0445,.054],[-.166,.879,-.78,.041,.049],[-.165,.888,-.815,.028,.032]],{...Wt,steps:8}),"matte",2369066),k.add(we(G(-.165,.884,-.8),G(-.165,.894,-.836),.021,.021,18),"metal",()=>Mt),k.add(we(G(-.165,.8935,-.834),G(-.165,.895,-.8375),.0165,.0165,18),"matte",328965);for(let F=0;F<5;F++)for(let[Z,rt]of[[.791,-.459],[.868,-.739]])Rt(-.207-(rt<-.6?.002:0),Z+(F-2)*.016,rt,.003);k.add(xi([[-.6,.87],[-.64,.885],[-.63,.93],[-.6,.925]],-.15,-.085,.004,20),"cast",u),k.add(je([[G(-.209,.851,-.56),G(-.2095,.868,-.66)],[G(-.2115,.829,-.565),G(-.2125,.846,-.665)],[G(-.21,.807,-.57),G(-.211,.824,-.67)]],G(-1,0,0),{nu:6,nv:4,t:.002}),"matte",y),k.add(Se([[0,.985,.375,.045,.04],[0,1.005,.32,.085,.062],[0,1.012,.24,.102,.07],[0,1,.11,.1,.066],[0,.96,-.06,.085,.055]],{n:2.5,seg:26,steps:20}),"body"),k.add(we(G(0,1.075,.275),G(0,1.1,.28),.031,.028,18),"metal",y),k.add(_i(.031,.004,1,18,6).rotateZ(Math.PI/2).translate(0,1.082,.276),"metal",r.accent),k.add(Qe([G(0,1.1,.28),G(0,1.14,.3),G(0,1.13,.36),G(0,1.08,.4)],.005,12,6),"matte",y),k.add(Se([[0,1.083,.2,.03,.01],[0,1.066,.15,.058,.026],[0,1.03,.05,.076,.042],[0,.985,-.1,.09,.052],[0,.96,-.28,.104,.055],[0,.962,-.48,.106,.05],[0,.985,-.66,.088,.036],[0,1,-.77,.055,.016]],{n:2.5,seg:26,steps:34}),"matte",2105895);for(let F=0;F<9;F++){let Z=-.1-F*.055,rt=Math.min(1,(Z+.1)/-.18),C=.985-.025*rt+(Z<-.48?(-.48-Z)*.13:0);k.add(Qe([-1,-.8,-.4,0,.4,.8,1].map(pt=>G(pt*(.09+.013*rt),C+(.053+.001*rt)*Math.sqrt(1-pt*pt*.92)+5e-4,Z-.012*pt*pt)),.0028,14,5),"matte",3093048)}for(let F of kn){let Z=F>0?Ht=>Ht/1024:Ht=>(832-Ht)/1024,rt=F>0?.995:.495,C=F>0?.505:.005,pt=Ht=>Ht.map(([_t,Ct,R])=>G(F*_t,Ct,R)),Nt=G(F,0,0),xt=[[[.105,1.045,.405],[.112,1.072,.3],[.104,1.066,.16],[.092,1.034,.02],[.088,.996,-.12],[.088,.97,-.26]],[[.175,1.012,.47],[.178,1.03,.33],[.158,1.024,.17],[.128,1.002,.02],[.108,.974,-.12],[.101,.954,-.26]],[[.226,.952,.52],[.222,.956,.37],[.19,.956,.2],[.148,.95,.04],[.119,.942,-.11],[.107,.932,-.26]],[[.206,.888,.5],[.198,.88,.37],[.168,.89,.22],[.134,.902,.06],[.113,.912,-.1],[.105,.912,-.25]],[[.23,.815,.462],[.226,.79,.36],[.2,.805,.24],[.16,.845,.1],[.124,.879,-.07],[.108,.895,-.24]],[[.182,.75,.42],[.18,.702,.335],[.16,.728,.235],[.135,.795,.11],[.11,.853,-.05],[.1,.879,-.23]]];k.add(je(xt.map(pt),Nt,{nu:34,nv:30,t:.007,rect:[Z(3),rt,Z(509),C]}),"decal"),k.add(Qe(pt(xt.map(Ht=>Ht[0])),.0055,24,7),"matte",y),k.add(je([pt([[.2,.95,.49],[.165,.945,.4],[.145,.94,.36]]),pt([[.186,.87,.47],[.162,.86,.39],[.145,.85,.36]]),pt([[.192,.79,.43],[.165,.775,.37],[.148,.77,.345]])],G(0,0,1),{nu:8,nv:10,t:.004}),"matte",y);for(let[Ht,_t,Ct]of[[.196,.925,.28],[.114,.922,-.17]])k.add(we(G(F*(Ht-.012),_t,Ct),G(F*(Ht+.003),_t,Ct),.009,.008,12),"metal",m);let ct=Ht=>Ht.map(([_t,Ct,R])=>[F<0&&R<-.3?Math.min(_t,.113):_t,Ct,R]);k.add(je([[[.1,.955,-.2],[.107,.958,-.36],[.106,.962,-.54],[.094,.97,-.72],[.074,.98,-.88]],[[.127,.924,-.2],[.142,.926,-.36],[.141,.934,-.54],[.124,.948,-.71],[.096,.964,-.87]],[[.133,.862,-.215],[.153,.857,-.37],[.15,.872,-.54],[.129,.902,-.7],[.1,.936,-.84]],[[.122,.792,-.24],[.137,.777,-.38],[.135,.802,-.53],[.117,.852,-.68],[.092,.906,-.81]],[[.094,.737,-.28],[.102,.703,-.39],[.1,.742,-.52],[.09,.812,-.66],[.076,.886,-.78]]].map(Ht=>pt(ct(Ht))),Nt,{nu:26,nv:20,t:.007,rect:[Z(515),rt,Z(829),C]}),"decal")}let Le=[[-.46,-.56,-.67,-.79,-.9,-1,-1.08,-1.125],[.94,.96,.983,1.006,1.026,1.04,1.046,1.045],[.108,.12,.126,.122,.11,.09,.062,.028],[.062,.074,.074,.064,.05,.036,.022,.008],[.004,.008,.012,.014,.013,.01,.005,0]];k.add(je(q(0,1,lt,0,30,Le),Is,{nu:30,nv:26,t:.007}),"body"),k.add(Se([[0,.955,-.94,.035,.012],[0,.965,-1,.035,.014],[0,.972,-1.05,.024,.008]],{n:4,seg:14}),"matte",y),k.done();let Bt=(F,Z,rt)=>{F.position.copy(Z).add(rt).multiplyScalar(.5),su.copy(rt).sub(Z),F.scale.y=su.length(),F.quaternion.setFromUnitVectors(Is,su.normalize())},Qt=F=>{let Z=new Xe,rt=w(Z);return b.add(Z),F(rt),rt.done(),Z},be=Qt(F=>{F.add(Se([[0,-.56,0,.13,.09],[0,-.3,0,.135,.098],[0,0,.005,.155,.11],[0,.28,.008,.182,.122],[0,.46,0,.175,.105],[0,.56,0,.11,.075],[0,.64,0,.06,.055]],{n:2.4,seg:36,steps:30}),"jersey",(Z,rt,C)=>Math.abs(Z)>.125-rt*.06&&rt<.4||rt<-.3?.06:1),F.add(je([.4,.1,-.2].map((Z,rt)=>[G(.115,Z,-[.088,.094,.083][rt]),G(0,Z,-[.12,.121,.108][rt]),G(-.115,Z,-[.088,.094,.083][rt])]),G(0,0,-1),{nu:8,nv:6,rect:[834/1024,.495,1022/1024,.005],t:.004}),"print"),F.add(Se([[0,.64,0,.064,.058],[0,.56,0,.09,.07],[0,.53,0,.12,.082]],{seg:18}),"suit")}),te=Qt(F=>{F.add(Da(.15,.118,.118),"suit"),F.add(Se([[0,.075,.02,.138,.1],[0,.105,.035,.136,.1]],{n:2.4,seg:18}),"matte",y)}),Re=Qt(F=>{F.add(we(G(0,-.21,-.03),G(0,-.06,0),.055,.055,12),"matte",y);let Z=(H,at,P=0)=>{let Q=Math.cos(H),ut=Math.max(0,Q),ft=Math.sin(H),mt=at*Math.PI/2,wt=Math.min(0,at),kt=ut**1.7*cp(-.12,-.52,at)*.082,N=.006*Math.exp(-(((at-.34+.12*Math.abs(H)/Math.PI)/.07)**2))*cp(1,1.5,Math.abs(H)),K=(at>0?Math.cos(mt):1-.16*wt*wt*(1-ut*.5))+(N+P)/.14;return G(ft*.126*K*(1-kt*1.1),at>0?.147*Math.sin(mt)+P*Math.sin(mt):at*(.128-.026*Math.max(0,-Q)**2-.012*ut),Q*(Q>0?.147:.16)*K+kt*(1-.1*wt*wt))},rt=1.12,C=H=>.3-.05*Math.min(1,Math.abs(H)/rt)**2,pt=H=>-.36+.14*Math.min(1,Math.abs(H)/rt)**2,Nt=18,xt=30,ct=14,Ht=6,_t=12,Ct=H=>H<=Nt?-rt+2*rt*H/Nt:rt+(2*Math.PI-2*rt)*(H-Nt)/xt,R=H=>H>Math.PI?H-2*Math.PI:H,E=(H,at)=>{let P=R(H),Q=C(P),ut=pt(P);return at<=ct?.9999+(Q-.9999)*at/ct:at<=ct+Ht?Q+(ut-Q)*(at-ct)/Ht:ut+(-1-ut)*(at-ct-Ht)/_t};F.add(Sr((H,at)=>{let P=Ct(H),Q=E(P,at);return{p:Z(P,Q),uv:[(P+Math.PI)/(2*Math.PI),1-(1-Q)*.4]}},Nt+xt,ct+Ht+_t,(H,at,P)=>[H,at,P],{skip:(H,at)=>H<Nt&&at>=ct&&at<ct+Ht,t:.012,uvIn:[.5,.21]}),"helmet");let W=[];for(let H=0;H<=12;H++){let at=-rt+2*rt*H/12;W.push(Z(at,C(at)))}for(let H=1;H<4;H++)W.push(Z(rt,C(rt)+(pt(rt)-C(rt))*H/4));for(let H=12;H>=0;H--){let at=-rt+2*rt*H/12;W.push(Z(at,pt(at)))}for(let H=3;H>0;H--)W.push(Z(-rt,C(rt)+(pt(rt)-C(rt))*H/4));let dt=(H,at,P)=>new ys(new Ii(H,!0,"centripetal"),P,at,7,!0);F.add(dt(W,.0048,80),"matte",y),F.add(dt(Array.from({length:24},(H,at)=>Z(at/24*2*Math.PI,-1)),.006,60),"matte",y),F.add(Da(.108,.118,.112,20,14),"matte",789775);let ot=(H,at,P=0)=>G(Math.sin(H)*(.108+P),at*(1-.1*Math.abs(H))+.004,.012+Math.cos(H)*(.119+P)),vt=(H,at)=>(at-.5)*.082-(1-at)*.012*Math.exp(-((H/.16)**2))*-1.6;F.add(Sr((H,at)=>({p:ot(-1+2*H/24,vt(-1+2*H/24,at/6),.004*Math.sin(Math.PI*at/6))}),24,6,(H,at,P)=>[H,0,P]),"lens");let St=[];for(let H=0;H<=14;H++)St.push(ot(-1.02+2.04*H/14,vt(-1.02+2.04*H/14,1.04),.002));for(let H=14;H>=0;H--)St.push(ot(-1.02+2.04*H/14,vt(-1.02+2.04*H/14,-.04),.002));F.add(dt(St,.0085,80),"matte",v),F.add(Sr((H,at)=>({p:Z(rt-.06+(2*Math.PI-2*rt+.12)*H/36,.17-.25*at/4,.004)}),36,4,(H,at,P)=>[H,0,P]),"matte",y),F.add(Sr((H,at)=>({p:Z(rt-.06+(2*Math.PI-2*rt+.12)*H/36,.1-.11*at/2,.0055)}),36,2,(H,at,P)=>[H,0,P]),"matte",v);let st=(H,at,P,Q)=>Sr((ut,ft)=>{let mt=ut/10,wt=ft/4,kt=Math.sin(Math.PI*Math.min(1,Math.max(0,.12+mt*.76)))**.5;return{p:Z(H+(at-H)*mt,(P+Q)/2+(Q-P)*(wt-.5)*kt,.0025)}},10,4,(ut,ft,mt)=>[ut,0,mt]);F.add(st(-.27,.27,-.56,-.82),"matte",y);for(let H of[-.03,-.01,.01,.03]){let at=Z(H*4,-.69,.004);F.add(Mn(.004,.03,.006).translate(at.x,at.y,at.z),"metal",m)}for(let H of kn)F.add(st(H*.5,H*.86,-.5,-.64),"matte",y),F.add(st(H*.52,H*.8,-.7,-.8),"matte",y);let it=[-1,-.86,-.6,-.3,0,.3,.6,.86,1].map(H=>{let at=H*H,P=Math.abs(H)>.9?.012:0,Q=Z(H*1.28,.62-.27*at,.006),ut=Math.abs(H)===.3?.003:0;return[Q,G(H*.108,.146-.034*at-P+ut,.16-.03*at),G(H*.1,.152-.034*at-P+ut,.225-.025*at),G(H*.082,.138-.026*at-P*.6,.288-.035*at)]});F.add(je(it[0].map((H,at)=>it.map(P=>P[at])),Is,{nu:24,nv:14,t:.005,rect:[.25,.195,.75,.005]}),"helmet");for(let H of kn){let at=Z(H*1.32,.33,.008),P=Z(H*1.32,.33,.015);F.add(we(at,P,.011,.009,12),"metal",m)}}),Ee=kn.map(F=>({k:F,thigh:Qt(Z=>{Z.add(Se([[0,-.56,0,.06,.06],[0,-.45,0,.092,.098],[0,-.1,.004,.086,.094],[0,.3,0,.068,.074],[0,.5,0,.062,.07],[0,.57,0,.03,.04]],{seg:24,steps:28}),"suit",(rt,C,pt)=>rt*F<-.03||pt<-.05&&C>-.25||C>.1&&pt>.02?.055:1),Z.add(je([.058,.072,.058].map((rt,C)=>[.47,.3,.12].map(pt=>G((C-1)*.05,pt,rt+(.47-pt)*.03))),G(0,0,1),{nu:8,nv:6}),"matte",y),Z.add(je([[G(F*.07,.3,.035),G(F*.086,-.05,.045),G(F*.091,-.38,.04)],[G(F*.073,.3,0),G(F*.092,-.05,0),G(F*.097,-.38,0)],[G(F*.07,.3,-.03),G(F*.086,-.05,-.04),G(F*.092,-.38,-.03)]],G(F,0,0),{nu:8,nv:6}),"jersey")}),shin:Qt(Z=>{Z.add(Se([[0,-.55,0,.044,.052],[0,-.35,0,.046,.054],[0,-.05,-.012,.06,.068],[0,.2,-.01,.066,.072],[0,.22,-.01,.058,.064]],{n:2.6,seg:14,steps:12}),"matte",y),Z.add(Se([[0,.16,-.004,.058,.062],[0,.3,0,.064,.068],[0,.46,.006,.066,.072],[0,.55,0,.045,.05]],{seg:14,steps:8}),"suit"),Z.add(je([[G(-.05,.5,.058),G(-.052,.3,.055)],[G(0,.52,.078),G(0,.28,.076)],[G(.05,.5,.058),G(.052,.3,.055)]],G(0,0,1),{nu:6,nv:6}),"matte",y),Z.add(je([[G(-.045,.16,.04),G(-.035,-.1,.035),G(-.025,-.4,.035)],[G(0,.19,.066),G(0,-.1,.061),G(0,-.42,.058)],[G(.045,.16,.04),G(.035,-.1,.035),G(.025,-.4,.035)]],G(0,0,1),{nu:8,nv:6}),"matte",v);for(let rt of[-.3,-.12,.06])Z.add(Mn(.02,.035,.07).translate(F*(.052+(rt+.3)*.03),rt,-.004),"metal",m)}),foot:Qt(Z=>{Z.add(Se([[0,.012,-.095,.03,.035],[0,.012,-.075,.04,.052],[0,.018,0,.044,.06],[0,-.004,.08,.046,.042],[0,-.014,.15,.044,.032],[0,-.02,.185,.028,.02]],{n:2.8,seg:14,steps:14}),"matte",y),Z.add(Se([[0,-.046,-.1,.034,.01],[0,-.046,0,.044,.011],[0,-.044,.12,.05,.01],[0,-.038,.19,.03,.008]],{n:4,seg:10,steps:10}),"matte",v),Z.add(Mn(.075,.022,.045).translate(0,.045,.06),"metal",m)}),arm:Qt(Z=>{Z.add(Se([[0,-.58,0,.035,.035],[0,-.47,0,.068,.068],[0,-.15,0,.062,.062],[0,.3,0,.052,.054],[0,.5,0,.05,.052],[0,.57,0,.025,.025]],{seg:20,steps:20}),"jersey",(rt,C,pt)=>rt*F<-.02?.06:1),Z.add(Se([[0,.02,0,.0605,.0615],[0,.2,0,.0575,.0585]],{seg:12}),"suit")}),fore:Qt(Z=>{Z.add(Se([[0,-.57,0,.025,.025],[0,-.46,0,.052,.054],[0,-.1,0,.05,.05],[0,.3,0,.036,.036]],{seg:18,steps:18}),"jersey",(rt,C,pt)=>C>-.12?.06:1),Z.add(Se([[0,.24,0,.04,.04],[0,.5,0,.034,.034]],{seg:12}),"matte",y)}),hand:Qt(Z=>{Z.add(Da(.045,.034,.042),"matte",y);for(let rt=0;rt<4;rt++)Z.add(Da(.011,.026,.02,8,6).translate((rt-1.5)*.021,-.012,.034),"matte",y);Z.add(Mn(.06,.008,.04).translate(0,.031,-.004),"matte",v)})})),Ze=(F,Z,rt,C)=>{let pt=F.distanceTo(Z),Nt=Math.sqrt(Math.max(0,rt*rt-pt*pt/4));return F.clone().add(Z).multiplyScalar(.5).addScaledVector(C,Nt)},ye=(F,Z,rt,C)=>{T.rotation.y=-rt*.35;let pt=G(C*.12,1.36-Z*.2,-.34-F*.2),Nt=G(C*.16,pt.y+.38-Math.abs(F)*.04,pt.z+.42-F*.08);te.position.copy(pt),Bt(be,pt,Nt),te.rotation.x=.35,Re.position.set(Nt.x,Nt.y+.2,Nt.z+.1),Re.rotation.set(.1-F*.15,-rt*.35,C*.15);for(let xt of Ee){let ct=G(pt.x+xt.k*.095,pt.y-.03,pt.z),Ht=G(xt.k*.19,.535,-.1),_t=Ze(ct,Ht,.47,G(xt.k*.3,.2,.93).normalize());Bt(xt.thigh,ct,_t),Bt(xt.shin,Ht,_t),xt.foot.position.set(xt.k*.19,.502,-.085),xt.foot.rotation.y=xt.k*.12;let Ct=G(xt.k*au.x,au.y,au.z).applyAxisAngle(Is,T.rotation.y).applyMatrix4(fp),R=G(Nt.x+xt.k*.185,Nt.y-.025,Nt.z),E=Ze(R,Ct,.32,G(xt.k*.9,.35,-.2).normalize());Bt(xt.arm,R,E),Bt(xt.fore,E,Ct),xt.hand.position.copy(Ct).y+=.008,xt.hand.rotation.set(-.2,T.rotation.y,0)}};if(ye(0,0,0,0),!t){ye(0,.3,0,0);for(let Z of[U.g,S])nc([Z],[Z],rt=>.55+.4*Math.min(1,Math.hypot(rt.y-ru.y,rt.z-(Z===S?ru.z:hp.z))/.34)**3);let F=[U.g,S].map(Z=>[Z,Z.parent]);for(let[Z,rt]of F)rt.remove(Z);nc([M],[M,b],rp),nc([b],[M,b],ap);for(let[Z,rt]of F)rt.add(Z)}if(!t)for(let F of[...b.children,U.g,S]){let Z=pt=>(pt.geometry.computeBoundingSphere(),pt.geometry.boundingSphere.radius),rt=F.children.filter(pt=>pt.isMesh),C=Math.max(...rt.map(Z));for(let pt of rt)pt.castShadow=Z(pt)===C}return{bike:M,rider:b,pose:ye,dress:F=>{t||(d.body.color.set(F.body.color),o.draw(F.helmet.color,F.accent.color),d.suit.color.set(F.suit.color),d.jersey.color.set(F.suit.extra),a.draw({...r,num:F.num,accent:F.accent.color,body:F.body.color,jersey:F.suit.extra,suit2:F.suit.color}))},relight:(F,Z,rt)=>{for(let C of Object.values(d))C.envMap=F;c.uDirt.value.set(Z).multiplyScalar(.7),c.uLight.value=rt},mud(F){c.uMud.value=F},spin(F){U.g.rotation.x+=F,S.rotation.x+=F}}}function pp(i){let t,e,n,s,r,a,o,l,c,h,d=1,u=.2,m=()=>{if(n){n.resume();return}let v=window.AudioContext||window.webkitAudioContext;if(!v)return;n=new v,s=n.createGain(),s.gain.value=i.sfx?.5:0,s.connect(n.destination),r=n.createGain(),r.gain.value=.5,r.connect(n.destination),c=n.createBiquadFilter(),c.type="lowpass",c.Q.value=3,l=n.createGain(),l.gain.value=0,c.connect(l).connect(s),a=n.createOscillator(),a.type="sawtooth",o=n.createOscillator(),o.type="square";let w=n.createGain();w.gain.value=.45,a.connect(c),o.connect(w).connect(c),a.start(),o.start(),h=n.createBuffer(1,n.sampleRate,n.sampleRate);let M=h.getChannelData(0);for(let _=0;_<M.length;_++)M[_]=Math.random()*2-1;let b=n.createBufferSource();b.buffer=h,b.loop=!0,e=n.createBiquadFilter(),e.type="bandpass",t=n.createGain(),t.gain.value=0,b.connect(e).connect(t).connect(s),b.start()},g=(v,w,M)=>{if(!n)return;let b=n.createBufferSource(),_=n.createBiquadFilter(),p=n.createGain(),S=n.currentTime;b.buffer=h,_.type="lowpass",_.frequency.value=v,p.gain.setValueAtTime(M,S),p.gain.exponentialRampToValueAtTime(.001,S+w),b.connect(_).connect(p).connect(s),b.start(S,Math.random()*.4,w)},y=(v,w=.12,M=.25,b=0)=>{if(!n)return;let _=n.createOscillator(),p=n.createGain(),S=n.currentTime+b;_.type="triangle",_.frequency.value=v,p.gain.setValueAtTime(M,S),p.gain.exponentialRampToValueAtTime(.001,S+w),_.connect(p).connect(s),_.start(S),_.stop(S+w)},x=(v,w,M)=>{let b=n.createBufferSource(),_=n.createBiquadFilter(),p=n.createGain(),S=n.currentTime;b.buffer=h,_.type="bandpass",_.frequency.value=v,_.Q.value=1.2,p.gain.setValueAtTime(M,S),p.gain.exponentialRampToValueAtTime(.001,S+w),b.connect(_).connect(p).connect(r),b.start(S,Math.random()*.4,w+.02)},f=(v,w,M,b,_,p=0,S=5e3)=>{let L=n.createOscillator(),T=n.createBiquadFilter(),U=n.createGain(),D=n.currentTime+p;L.type=v,L.frequency.setValueAtTime(w,D),L.frequency.exponentialRampToValueAtTime(M,D+b*.7),T.type="lowpass",T.frequency.value=S,U.gain.setValueAtTime(.001,D),U.gain.exponentialRampToValueAtTime(_,D+.006),U.gain.exponentialRampToValueAtTime(.001,D+b),L.connect(T).connect(U).connect(r),L.start(D),L.stop(D+b+.02)};return{start:m,beep:y,apply(){n&&(s.gain.value=i.sfx?.5:0)},ui(v){if(i.ui&&!(v==="over"&&!n)&&(m(),!!n)){if(v==="over")x(3200,.018,.05);else if(v==="tap")x(2100,.03,.3),f("square",190,120,.045,.16);else if(v==="back")x(1300,.03,.28),f("square",150,80,.06,.16);else if(v==="pick")x(4200,.09,.16),f("triangle",520,780,.07,.16,.015);else if(v==="on")f("triangle",420,420,.05,.2),f("triangle",640,640,.08,.2,.055);else if(v==="off")f("triangle",520,520,.05,.2),f("triangle",330,330,.08,.2,.055);else if(v==="lock")f("square",110,95,.07,.2),f("square",110,90,.1,.2,.1);else if(v==="done")f("triangle",523,523,.09,.2),f("triangle",659,659,.09,.2,.07),f("triangle",988,988,.2,.2,.14);else if(v==="go"){x(900,.05,.4);for(let[w,M,b]of[[0,210,.22],[.17,290,.3]])f("sawtooth",70,M,.15,b,w,1300),f("square",35,M/2,.15,b*.6,w,900)}}},engine(v,w,M){if(!n)return;let b=n.currentTime;if(t.gain.setTargetAtTime(w&&!v.down?Math.min(.35,(v.speed/38)**2*.3):0,b,.1),e.frequency.setTargetAtTime(300+v.speed*30,b,.1),!w||v.down>0){l.gain.setTargetAtTime(w?.03:0,b,.08);return}let _=v.speed;d=_<10?1:_<18?2:_<26?3:4;let p=[0,0,7,14,21][d],S=[0,11,19,27,40][d],L=v.grounded?.35+.6*(_-p)/(S-p):1.02;u+=(L-u)*(1-Math.exp(-9*M));let T=48+u*105+(v.boosting?22:0);a.frequency.setTargetAtTime(T,b,.02),o.frequency.setTargetAtTime(T/2,b,.02),c.frequency.setTargetAtTime(500+u*1500+(v.boosting?1400:0),b,.04),l.gain.setTargetAtTime(v.braking?.06:.13,b,.05)},land(v,w){g(v==="rough"?420:260,.22,Math.min(.9,.25+w*.04)),v==="perfect"&&(y(660,.12,.2),y(990,.2,.2,.07))},crash(){g(900,.6,.9),g(200,.8,.9)}}}function rc(i,{air:t=!0,turbo:e=!1,flip:n=!1}={}){let s=i.track,r=Math.min(s.L,i.s+7+i.speed*.35),a=s.pos(r,s.line(r)),o=zn(Math.atan2(a.x-i.x,a.z-i.z)-i.yaw),l={steer:i.grounded?Math.max(-1,Math.min(1,-o*5)):0,up:!1,down:!1};if(i.grounded){let c=Math.abs(s.curv(i.s+6));l.down=c>.022&&i.speed>26.5&&Math.abs(l.steer)>.35,l.up=e&&!l.down&&i.turbo>.05&&Math.abs(s.curv(i.s+25))<.005&&!i.off}else if(t&&!i.down){let c=i.predict(),h=zn(c.pitch-i.pitch-i.pitchVel*.16);n&&c.t+i.airT>1.5&&i.rot<4.6&&(h=1),l.up=h<-.05,l.down=h>.05}return l}var mp="mx-avisos",jv={drift:1,land:2,turbo:1,flip:1};function gp(i,t,e=!0){let n={on:!0,n:{}};try{n={...n,...JSON.parse(localStorage.getItem(mp))}}catch{}let s=()=>{if(e)try{localStorage.setItem(mp,JSON.stringify(n))}catch{}},r=d=>(n.n[d]||0)>=jv[d],a=(d,u=1)=>{r(d)||(n.n[d]=(n.n[d]||0)+u,r(d)&&s())},o="",l=0,c=(d,u=[],m="")=>{if(d!==o){o=d,d&&i.replaceChildren(...u.map(g=>{if(g[0]!=="[")return g;let y=document.createElement("kbd");return y.textContent=g.slice(1,-1),y})),i.classList.toggle("on",!!d);for(let g of t.children)g.classList.toggle("tip",g.dataset.k===m)}};function h(d,u){let m=document.body.classList.contains("touch"),g=m?"[DERRAPE]":"[\u2193]",y=m?"[TURBO]":"[\u2191]";if(d.down>0)return null;if(d.off&&d.grounded)return["off",["Rozas la valla: as\xED vas m\xE1s lento"]];if(d.soil&&d.grounded)return[d.soil.kind,[d.soil.hint]];if(!d.grounded){let x=u?d.airT+u.t:0;if(x>.85&&!r("land")){let f=Math.atan2(Math.sin(u.pitch-d.pitch),Math.cos(u.pitch-d.pitch));return Math.abs(f)<.18?["ok",["\xA1As\xED! Aguanta hasta caer"]]:f<0?["fwd",[y," para bajar el morro"],"up"]:["back",[g," para subir el morro"],"down"]}return x>1.5&&r("land")&&r("drift")&&!r("flip")?["flip",["Mant\xE9n ",g," para hacer un mortal"],"down"]:null}if(!r("drift")&&d.speed>14)for(let x=d.s;x<d.s+26;x+=6){let f=d.track.curv(x);if(Math.abs(f)<.02)continue;let v=f<0;return["drift"+v,["Curva: ",m?v?"[\u203A]":"[\u2039]":v?"[\u2192]":"[\u2190]"," y mant\xE9n ",g," para derrapar"],"down"]}return!r("turbo")&&d.turbo>.35&&d.speed>15?["turbo",["Mant\xE9n ",y," para usar el turbo"],"up"]:null}return{get on(){return n.on},toggle(){n={on:!n.on,n:{}},s(),c("")},clear(){l=0,c("")},event(d){d.type==="drift"&&d.t>.5&&a("drift"),d.type==="land"&&(d.q==="perfect"&&a("land"),d.flips&&a("flip"))},update(d,u,m){if(!n.on)return;d.boosting&&a("turbo",m);let g=h(d,u);l-=m,g?(l=.35,c(...g)):l<=0&&c("")}}}var Na=15,lu=i=>[i.x,i.y,i.z,i.yaw+i.whip*.9,i.pitch,i.lean+i.whip*.6,i.s].map(t=>Math.round(t*100)/100),Qv=[["Bronce",.86,{air:!1},14715466],["Plata",.88,{},15134450],["Oro",.96,{turbo:!0},16764741]];function xp(i){return Qv.map(([t,e,n,s])=>{let r=new Mr(i,e),a=[],o=0;for(;r.s<i.finish&&o<200;)r.step(rc(r,n)),r.events.length=0,o+=ns,a.length<=o*Na&&a.push(lu(r));return{name:t,color:s,time:o,ghost:a,crashes:r.crashes}})}var ty={perfect:1.5,good:1,rough:.5};function ey(i){return i.flips>1?i.whip?["Doble mortal con whip",1200]:["Doble mortal",900]:i.flips?i.whip?["Mortal con whip",600]:[i.back?"Mortal atr\xE1s":"Mortal adelante",350]:i.whip2?["Latigazo doble",250]:i.whip?["Whip",100]:null}function _p(){let i={};return{total:0,reset(){i={},this.total=0},land(t){let e=ey(t);if(!e)return null;let[n,s]=e,r=i[n]||0;i[n]=r+1;let a=Math.round(s*ty[t.q]*.5**r/10)*10;return this.total+=a,{name:n,pts:a,repeated:r>0}}}}var ny=["","bronce","plata","oro"],ac=i=>i.map(([t,e,n,s,r])=>({id:t,name:e,color:n,need:s,extra:r})),Ua={body:ac([["naranja","Naranja",15750152],["rojo","Rojo",12850716],["amarillo","Amarillo",15906565],["blanco","Blanco",14605266],["turquesa","Turquesa",957587],["azul","Azul",1525448,[1,1]],["negro","Negro",2040360,[1,2]],["verde","Verde",4168732,[2,1]],["rosa","Rosa",14688124,[2,2]],["oro","Dorado",14258703,[3,2]]]),accent:ac([["turquesa","Turquesa",1029028],["amarillo","Amarillo",16761370],["rojo","Rojo",14163494],["blanco","Blanco",15855332],["azul","Azul",2778096],["naranja","Naranja",16734751,[1,1]],["lima","Lima",11853850,[1,2]],["rosa","Rosa",16727450,[1,3]],["morado","Morado",8009174,[2,2]],["oro","Dorado",14721050,[3,1]]]),helmet:ac([["naranja","Naranja",15750152],["rojo","Rojo",12850716],["amarillo","Amarillo",15906565],["azul","Azul",1525448],["gris","Gris",7173248],["blanco","Blanco",14605266,[1,1]],["negro","Negro",2040360,[1,2]],["rosa","Rosa",14688124,[1,3]],["verde","Verde",4168732,[2,1]],["oro","Dorado",14258703,[3,1]]]),suit:ac([["claro","Claro",14605266,null,15750152],["marino","Marino",1846360,null,15906565],["gris","Gris",7173248,null,12850716],["tierra","Tierra",7029032,null,15189134],["turquesa","Turquesa",951164,null,14605266],["bosque","Bosque",2510892,[1,1],11847730],["noche","Negro",2501171,[1,2],1226922],["rosa","Rosa",12852588,[2,1],2501171],["rojo","Rojo",11542323,[2,2],14605266],["campeon","Campe\xF3n",14605266,[3,4],14258703]])},oc=[{id:"moto",label:"Moto",parts:[["body","Pl\xE1sticos"],["accent","Gr\xE1ficos"]]},{id:"piloto",label:"Piloto",parts:[["helmet","Casco"],["suit","Traje"]]},{id:"dorsal",label:"Dorsal",parts:[]}],lc=(i,t)=>!i.need||Object.values(t).filter(e=>e>=i.need[0]).length>=i.need[1];function cu([i,t],e){let n=ny[i];return`${n[0].toUpperCase()+n.slice(1)} en ${t===1?"una pista":t>=e?`las ${e} pistas`:`${t} pistas`}`}var Fa=i=>(i=Math.floor(Number(i)),i>=1&&i<=99?i:7);function Ps(i,t=null){let e={num:Fa(i?.num)};for(let[n,s]of Object.entries(Ua))e[n]=s.find(r=>r.id===i?.[n]&&(!t||lc(r,t)))||s[0];return e}var vp=i=>({num:i.num,...Object.fromEntries(Object.keys(Ua).map(t=>[t,i[t].id]))}),yp=()=>Object.entries(Ua).flatMap(([i,t])=>t.filter(e=>e.need).map(e=>({key:`${i}-${e.id}`,opt:e})));var vi=(i,t=null)=>{try{return JSON.parse(localStorage.getItem(i))??t}catch{return t}},Ui=(i,t)=>{try{localStorage.setItem(i,JSON.stringify(t))}catch{}},An=i=>`${i.id}-v${i.v}`,cc=i=>"mx-"+An(i),iy=()=>{try{return new Intl.Locale(navigator.language).region||"ES"}catch{return"ES"}},Ls=i=>String(i??"").normalize("NFC").replace(/[^\p{L}\p{N} ._-]/gu,"").replace(/\s+/g," ").trim().slice(0,16),sy={sfx:localStorage.getItem("mx-sonido")!=="no",ui:!0,buzz:!0,ghost:!0,quality:"auto"},yt={nick:"",pais:iy(),changed:0,...vi("mx-piloto",{}),look:vi("mx-garaje",{}),medals:vi("mx-medallas",{}),seen:vi("mx-vistos",[]),set:{...sy,...vi("mx-ajustes",{})},onchange(){},saveProfile(i=Date.now()){this.changed=i,Ui("mx-piloto",{nick:this.nick,pais:this.pais,changed:i}),Ui("mx-garaje",this.look),Ui("mx-medallas",this.medals),this.onchange()},saveSettings(){Ui("mx-ajustes",this.set)},get fixed(){return Object.fromEntries(gi.map(i=>[i.id,this.medals[i.id]||0]))},best:i=>vi(cc(i)),setBest:(i,t)=>Ui(cc(i),t),style:i=>vi(cc(i)+"-estilo",0),setStyle:(i,t)=>Ui(cc(i)+"-estilo",t),wipe(){for(let i of Object.keys(localStorage))/^mx-(.+-v\d+(-estilo)?|piloto|garaje|medallas|vistos|cara)$/.test(i)&&localStorage.removeItem(i);Object.assign(this,{nick:"",changed:0,look:{},medals:{},seen:[]})}};for(let i of Object.keys(localStorage)){let t=i.match(/^mx-semana-(\d+)-/)?.[1];t&&t<jh(Date.now())-1&&localStorage.removeItem(i)}var Mp="AD AE AF AG AI AL AM AO AR AT AU AW AZ BA BB BD BE BF BG BH BI BJ BM BN BO BR BS BT BW BY BZ CA CD CF CG CH CI CL CM CN CO CR CU CV CW CY CZ DE DJ DK DM DO DZ EC EE EG ER ES ET FI FJ FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GT GU GW GY HK HN HR HT HU ID IE IL IM IN IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MG MH MK ML MM MN MO MQ MR MS MT MU MV MW MX MY MZ NA NC NE NG NI NL NO NP NR NZ OM PA PE PF PG PH PK PL PM PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SI SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TG TH TJ TL TM TN TO TR TT TV TW TZ UA UG US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW".split(" ");function Sp(){let i=t=>t;try{let t=new Intl.DisplayNames("es",{type:"region"});i=e=>t.of(e)||e}catch{}return Mp.map(t=>[t,i(t)]).sort((t,e)=>t[1].localeCompare(e[1],"es"))}Mp.includes(yt.pais)||(yt.pais="ES");var hc=500;function bp(i){let t=new Xe;t.position.y=hc,t.visible=!1,i.add(t);let e=(h,d,u)=>{let m=document.createElement("canvas");m.width=h,m.height=d,u(m.getContext("2d"));let g=new Fn(m);return g.colorSpace=Ge,g.anisotropy=4,g},n=e(1024,1024,h=>{let d=h.createRadialGradient(512,512,40,512,512,512);d.addColorStop(0,"#8a5a3e"),d.addColorStop(.4,"#4c2c1c"),d.addColorStop(.8,"#22130c"),d.addColorStop(1,"#1d100a"),h.fillStyle=d,h.fillRect(0,0,1024,1024),h.fillStyle="#1d100a55";for(let u=0;u<1024;u+=26)for(let m of[-1,1])h.save(),h.translate(512,u),h.scale(m,1),h.beginPath(),h.moveTo(3,0),h.lineTo(24,-9),h.lineTo(24,3),h.lineTo(3,12),h.fill(),h.restore();h.strokeStyle="#ff5a1f",h.lineWidth=7,h.beginPath(),h.arc(512,512,226,0,7),h.stroke(),h.strokeStyle="#fff3df55",h.lineWidth=2,h.beginPath(),h.arc(512,512,240,0,7),h.stroke()}),s=new Ae(new sa(6,64).rotateX(-Math.PI/2),new Li({map:n,fog:!1}));s.receiveShadow=!0,t.add(s);let r=e(1024,256,h=>{let d=h.createLinearGradient(0,0,0,256);d.addColorStop(0,"#1d100a"),d.addColorStop(.55,"#6b2a10"),d.addColorStop(.86,"#3a1a0d"),d.addColorStop(1,"#1d100a"),h.fillStyle=d,h.fillRect(0,0,1024,256),h.fillStyle="#ff5a1f1c";for(let u=0;u<4;u++)for(let m=-2;m<14;m++){let g=u*256+m*13,y=256-m*24;for(let x of[0,46])h.beginPath(),h.moveTo(g+x,y),h.lineTo(g+x+34,y-8),h.lineTo(g+x+40,y+6),h.lineTo(g+x+6,y+14),h.fill()}}),a=new Ae(new mn(9,6,9,48,1,!0).translate(0,4.4,0),new en({map:r,side:qe,fog:!1,toneMapped:!1}));r.wrapS=tr,r.repeat.x=3,t.add(a);let o=new Ki(16773338,3.2),l=new Ki(16742972,2.4),c=new Ms(14674431,8013094,1.5);return o.position.set(3,6,4),l.position.set(-4,3,-4),o.castShadow=!0,o.shadow.mapSize.setScalar(1024),o.shadow.bias=-8e-4,o.shadow.normalBias=.02,Object.assign(o.shadow.camera,{left:-2.5,right:2.5,top:2.5,bottom:-2.5,near:1,far:16}),t.add(o,o.target,l,l.target,c),t}var ry={apiKey:"",authDomain:"",projectId:"",appId:""},Ep=globalThis.location,hu=Ep?.hostname==="localhost"&&new URLSearchParams(Ep.search).has("emulador"),uu=hu?{apiKey:"demo",authDomain:"localhost",projectId:"demo-juego",appId:"demo"}:ry;var ay="https://www.gstatic.com/firebasejs/13.5.1/firebase-",is,de,Fi,gn,wp=null,fu=0,uc=!1,Oa=new Map,du=i=>de.collection(gn,"marcas",i,"tiempos"),Ap=i=>{for(let t of Oa.keys())t.startsWith(i+"|")&&Oa.delete(t)},Ba=i=>Math.round(i*1e3),pe={on:!!uu.apiKey,user:null,busy:!1,onuser(){},boot(){return wp||=(async()=>{let[i,t,e]=await Promise.all(["app","auth","firestore-lite"].map(s=>import(`${ay}${s}.js`)));is=t,de=e;let n=i.initializeApp(uu);Fi=is.getAuth(n),Fi.languageCode="es",gn=de.getFirestore(n),hu&&(is.connectAuthEmulator(Fi,"http://127.0.0.1:9099",{disableWarnings:!0}),de.connectFirestoreEmulator(gn,"127.0.0.1",8080)),await Fi.authStateReady(),await Tp(Fi.currentUser)})().catch(i=>{throw wp=null,i})},async signIn(){await this.boot();let i=new is.GoogleAuthProvider;i.setCustomParameters({prompt:"select_account"}),await Tp((await is.signInWithPopup(Fi,i)).user)},async signOut(){await mu(),await is.signOut(Fi),localStorage.removeItem("mx-nube"),this.user=null,this.onuser()},async erase(){let i=this.user.uid,t=await de.getDoc(de.doc(gn,"jugadores",i)),e=de.writeBatch(gn);for(let n of Object.keys(t.data()?.tiempos||{}))e.delete(de.doc(gn,"marcas",n,"tiempos",i)),e.delete(de.doc(gn,"marcas",n,"fantasmas",i));e.delete(de.doc(gn,"jugadores",i)),await e.commit();try{await is.deleteUser(Fi.currentUser)}catch{await is.signOut(Fi)}localStorage.removeItem("mx-nube"),localStorage.removeItem("mx-cuenta"),Oa.clear(),this.user=null,yt.wipe(),this.onuser()},async best(i,t=""){let e=`${i}|${t}`,n=Oa.get(e);if(n&&Date.now()-n.at<6e4)return n.rows;await this.boot();let s=t?[de.where("orden",">=",t),de.where("orden","<",t+":"),de.orderBy("orden")]:[de.orderBy("ms")],r=(await de.getDocs(de.query(du(i),...s,de.limit(50)))).docs.map(a=>({...a.data(),uid:a.id,me:a.id===this.user?.uid}));return Oa.set(e,{at:Date.now(),rows:r}),r},async place(i,t){await this.boot();let[e,n]=await Promise.all([de.getCount(de.query(du(i),de.where("ms","<",Ba(t)))),de.getCount(de.query(du(i)))]);return{pos:e.data().count+1,total:n.data().count}},async ghost(i,t){return await this.boot(),Rp(i,t)},async send(i,t){if(!this.user)return;let e=An(i),n=this.user.uid,s=de.writeBatch(gn);s.set(de.doc(gn,"marcas",e,"tiempos",n),Cp(t)),s.set(de.doc(gn,"marcas",e,"fantasmas",n),{pasos:JSON.stringify(t.ghost)}),await s.commit(),Ap(e)}};async function Rp(i,t){let e=JSON.parse((await de.getDoc(de.doc(gn,"marcas",i,"fantasmas",t))).data()?.pasos||"null");return Array.isArray(e)&&e.length>9&&e.every(n=>Array.isArray(n)&&n.length===7&&n.every(Number.isFinite))?e:null}var Cp=i=>{let t=Ba(i.time),e=yt.pais;return{nick:Ls(yt.nick)||"Piloto",pais:e,ms:t,orden:e+(1e6+t),aspecto:vp(Ps(yt.look,yt.fixed)),fecha:de.serverTimestamp()}},pu=()=>[...gi,yr()],oy=()=>{let i={},t={};for(let e of pu()){let n=yt.best(e),s=yt.style(e);n&&(i[An(e)]=Ba(n.time)),s&&(t[An(e)]=s)}return{nick:Ls(yt.nick),pais:yt.pais,aspecto:yt.look,medallas:yt.medals,tiempos:i,estilos:t,cambio:yt.changed}};async function mu(){if(clearTimeout(fu),!pe.user||uc)return;let i=pe.user.uid;await de.setDoc(de.doc(gn,"jugadores",i),oy(),{merge:!0});let t=JSON.stringify([yt.nick,yt.pais,yt.look]);if(localStorage.getItem("mx-cara")!==t){for(let e of pu()){let n=yt.best(e);n&&(await de.setDoc(de.doc(gn,"marcas",An(e),"tiempos",i),Cp(n)),Ap(An(e)))}localStorage.setItem("mx-cara",t)}}async function Tp(i){if(!i){pe.user=null;return}if(pe.user?.uid===i.uid)return;let t=localStorage.getItem("mx-cuenta");t&&t!==i.uid&&yt.wipe(),localStorage.setItem("mx-cuenta",i.uid),localStorage.setItem("mx-nube","1"),pe.user={uid:i.uid,email:i.email},uc=!0;try{let e=(await de.getDoc(de.doc(gn,"jugadores",i.uid))).data();if(e){for(let[s,r]of Object.entries(e.medallas||{}))yt.medals[s]=Math.max(yt.medals[s]||0,r);let n=(e.cambio||0)>yt.changed;n&&(yt.nick=Ls(e.nick),yt.pais=e.pais||yt.pais,yt.look=e.aspecto||{}),yt.saveProfile(n?e.cambio:yt.changed)}for(let n of pu()){let s=An(n),r=yt.best(n),a=e?.tiempos?.[s];if(a&&(!r||a<Ba(r.time))){let o=await Rp(s,i.uid);o&&yt.setBest(n,{time:a/1e3,ghost:o})}else r&&(!a||Ba(r.time)<a)&&await pe.send(n,r);(e?.estilos?.[s]||0)>yt.style(n)&&yt.setStyle(n,e.estilos[s])}}finally{uc=!1}await mu(),pe.onuser()}yt.onchange=()=>{!pe.user||uc||(clearTimeout(fu),fu=setTimeout(()=>mu().catch(()=>{}),1500))};var Ip=()=>{pe.on&&localStorage.getItem("mx-nube")&&pe.boot().catch(()=>{})};var Kt=i=>document.getElementById(i),Oi=i=>`${i/60|0}:${(i%60).toFixed(2).padStart(5,"0")}`,Lp=["","Bronce","Plata","Oro"],_u=i=>"#"+i.toString(16).padStart(6,"0");function ie(i,t={},...e){let n=document.createElement(i);for(let[s,r]of Object.entries(t))r==null||r===!1||(s==="on"?n.addEventListener("click",r):s in n&&s!=="style"?n[s]=r:n.setAttribute(s,r===!0?"":r));return n.append(...e.filter(s=>s!=null&&s!==!1)),n}var vu=i=>{let t=document.createElement("template");return t.innerHTML=i,t.content.firstChild};function ly(i){let t=ec[i],e=r=>_u(t[r]),n="g-"+i,s=(r,a,o)=>t.tree==="palmera"?`<path d="M${r} ${a}l${2*o}-${16*o}" stroke="${e("trunk")}" stroke-width="${2*o}"/><path fill="${e("leaf")}" d="M${r+2*o} ${a-16*o}l${-9*o} ${3*o}l${7*o}-${6*o}l${2*o} ${1*o}l${8*o}-${2*o}l${3*o} ${6*o}z"/>`:t.tree==="abeto"?`<path fill="${e("leaf")}" d="M${r} ${a}l${6*o}-${13*o}l${6*o} ${13*o}z"/><path fill="${e("leaf2")}" d="M${r+1.5*o} ${a-7*o}l${4.5*o}-${11*o}l${4.5*o} ${11*o}z"/>`:`<path d="M${r+6*o} ${a}v-${10*o}" stroke="${e("trunk")}" stroke-width="${1.6*o}"/><path fill="${e("leaf")}" d="M${r-2*o} ${a-8*o}l${3*o}-${5*o}h${10*o}l${3*o} ${5*o}z"/><path fill="${e("leaf2")}" d="M${r+3*o} ${a-13*o}l${2*o}-${3*o}h${5*o}l${2*o} ${3*o}z"/>`;return vu(`<svg class="scene" viewBox="0 0 120 60" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${n}" x2="0" y2="1"><stop stop-color="${e("top")}"/><stop offset=".45" stop-color="${e("mid")}"/><stop offset=".62" stop-color="${e("haze")}"/></linearGradient></defs>
    <rect width="120" height="60" fill="url(#${n})"/><circle cx="26" cy="13" r="${t.night?5:7}" fill="${t.night?"#e8ecff":"#fff3cf"}"/>
    <path fill="${e("rock2")}" d="M0 36L18 24L34 33L52 20L74 35L92 25L120 37V60H0z"/><path fill="${e("rock")}" d="M52 20L74 35L48 36zM18 24L34 33L10 36z"/>
    ${t.sea?`<path fill="${e("sea")}" d="M0 32H62L40 41L0 45z"/>`:""}<path fill="${e("grass")}" d="M0 ${t.sea?43:37}L46 34L120 36V60H0z"/><path fill="${e("grass2")}" d="M70 35L120 36V46z"/>
    ${s(8,42,1)}${s(94,43,1.15)}${s(78,38,.7)}
    <path fill="${e("dirt")}" d="M30 60L50 47L58 38L66 38L72 47L96 60z"/><path fill="${e("dirtL")}" d="M50 47L56 40L68 40L72 47z"/><path fill="${e("dirtD")}" d="M50 60L58 47h4L60 60z"/></svg>`)}var gu=new Map;function cy(i){if(!gu.has(i.id)){let t=Pa(i),e=[];for(let c=0;c<t.n;c+=9)e.push([-t.X[c],-t.Z[c]]);let n=c=>Math.max(...e.map(h=>h[c]))-Math.min(...e.map(h=>h[c]));n(1)>n(0)&&(e=e.map(([c,h])=>[-h,c]));let s=Math.min(64/n(0),40/n(1)),r=Math.min(...e.map(c=>c[0])),a=Math.min(...e.map(c=>c[1])),o=6+(64-n(0)*s)/2,l=6+(40-n(1)*s)/2;e=e.map(([c,h])=>[(o+(c-r)*s).toFixed(1),(l+(h-a)*s).toFixed(1)]),gu.set(i.id,`<svg class="plan" viewBox="0 0 76 52" aria-hidden="true"><polyline points="${e.map(c=>c.join()).join(" ")}"/><circle cx="${e[0][0]}" cy="${e[0][1]}" r="3.4"/><rect x="${e.at(-1)[0]-3}" y="${e.at(-1)[1]-3}" width="6" height="6"/></svg>`)}return vu(gu.get(i.id))}var xu=new Map,yu=i=>(xu.has(i.id)||xu.set(i.id,xp(Pa(i))),xu.get(i.id)),hy={Oro:{num:1,body:"oro",accent:"blanco",helmet:"oro",suit:"campeon"},Plata:{num:2,body:"blanco",accent:"azul",helmet:"gris",suit:"gris"},Bronce:{num:3,body:"naranja",accent:"amarillo",helmet:"naranja",suit:"tierra"}},Pp=i=>i?ie("i",{className:"medal m"+i,title:Lp[i]}):null,uy=i=>ie("span",{className:"cc"},/^[A-Z]{2}$/.test(i)?i:"\xB7\xB7");function Dp(i){let{audio:t}=i,e="",n="moto",s="mundo",r=null,a=null,o=0,l=_=>{if(_!==e){e=_;for(let p of Kt("menu").querySelectorAll("section"))p.hidden=p.id!==_;Kt("menu").hidden=!_,Kt("hud").hidden=!!_&&_!=="paused",i.studio(_==="garage"||_==="ranking"),_!=="garage"&&_!=="ranking"&&i.dress(),_==="home"&&d(),_==="garage"&&u(),_==="ranking"&&(r=i.pista,y()),_==="pilot"&&w()}},c=()=>yp().filter(_=>lc(_.opt,yt.fixed)&&!yt.seen.includes(_.key));function h(_,p){let S=yt.best(_),L=_.id===i.pista.id,T=S?Oi(S.time):"Sin tiempo";return ie("button",{className:p?"track big":"track","aria-pressed":String(L),"data-s":"pick",on:()=>i.select(_)},ly(_.theme),ie("span",{className:"name"},ie("b",{},_.name),ie("small",{},Pp(yt.medals[_.id]),T)),cy(_))}function d(){let _=yr();Kt("who").querySelector("b").textContent=yt.nick||"Tu nick",Kt("who").querySelector("small").textContent=pe.user?"Conectado":yt.pais;for(let I of document.querySelectorAll(".plate"))I.textContent=Fa(yt.look.num);let p=tp(_.week)-Date.now(),S=Math.floor(p/864e5),L=Math.floor(p/36e5)%24;Kt("until").textContent=S?`Quedan ${S} ${S===1?"d\xEDa":"d\xEDas"} y ${L} h`:`Quedan ${L} h y ${Math.floor(p/6e4)%60} min`,Kt("week").replaceChildren(h(_,!0)),Kt("tracks").replaceChildren(...gi.map(I=>h(I)));let T=yt.best(i.pista),U=i.next();Kt("best").replaceChildren(ie("small",{},"Tu tiempo"),ie("b",{},T?Oi(T.time):"\u2013:\u2013\u2013.\u2013\u2013")),Kt("rival").replaceChildren(ie("small",{},U.own?"Rival: tu r\xE9cord":`Rival: ${U.name.toLowerCase()}`),ie("b",{},Oi(U.time)));let D=c().length;Kt("fresh").hidden=!D,Kt("fresh").textContent=D}function u(){Kt("gtabs").replaceChildren(...oc.map(T=>ie("button",{"aria-pressed":String(T.id===n),on:()=>{n=T.id,u()}},T.label)));let _=Ps(yt.look,yt.fixed),p=new Set(c().map(T=>T.key)),S=T=>{Kt("what").textContent=T};i.dress(),S("");let L=()=>{yt.saveProfile(),u()};if(n==="dorsal"){let T=D=>{yt.look.num=Fa(D),L()},U=D=>(_.num-1+D+99)%99+1;Kt("parts").replaceChildren(ie("div",{id:"num"},ie("button",{className:"icon","aria-label":"Menos",on:()=>T(U(-1))},"\u2212"),ie("span",{className:"plate"},String(_.num)),ie("button",{className:"icon","aria-label":"M\xE1s",on:()=>T(U(1))},"+")),ie("div",{id:"nums"},...[1,7,13,21,27,46,69,77,88,99].map(D=>ie("button",{"aria-pressed":String(D===_.num),"data-s":"pick",on:()=>T(D)},String(D)))))}else{Kt("parts").replaceChildren(...oc.find(D=>D.id===n).parts.map(([D,I])=>ie("fieldset",{},ie("legend",{},I,ie("small",{},_[D].name)),...Ua[D].map(B=>{let V=lc(B,yt.fixed),j=ie("button",{className:V?"":"locked","aria-label":V?B.name:`${B.name}, bloqueado: ${cu(B.need,gi.length)}`,"aria-pressed":String(B===_[D]),"data-s":V?"pick":"lock",on:()=>{if(V){yt.look[D]=B.id,L();return}i.dress({..._,[D]:B}),S(`${B.name}: se consigue con ${cu(B.need,gi.length).toLowerCase()}`)}});return j.style.setProperty("--c",_u(B.color)),B.extra!=null&&j.style.setProperty("--e",_u(B.extra)),p.has(`${D}-${B.id}`)&&j.append(ie("em",{},"Nuevo")),j}))));let T=oc.find(D=>D.id===n).parts.map(D=>D[0]),U=[...p].filter(D=>T.some(I=>D.startsWith(I+"-")));U.length&&(yt.seen.push(...U),localStorage.setItem("mx-vistos",JSON.stringify(yt.seen)))}}let m=_=>{let p=yt.best(_),S=yu(_).map(L=>({nick:L.name,time:L.time,ghost:L.ghost,color:L.color,look:hy[L.name],level:Lp.indexOf(L.name)}));return p&&S.push({nick:yt.nick||"T\xFA",time:p.time,ghost:p.ghost,look:yt.look,me:!0,pais:yt.pais}),S.sort((L,T)=>L.time-T.time)};function g(_,p){a=_;for(let S of Kt("rows").children)S.firstChild.setAttribute("aria-pressed",String(S===p));i.dress(Ps(_.look)),Kt("chase").hidden=!1,Kt("chase").textContent=_.me?"Contra mi r\xE9cord":`Contra ${_.nick}`}async function y(){let _=r,p=++o,S=[yr(),...gi];pe.on||(s="rivales"),Kt("rtabs").replaceChildren(...S.map(I=>ie("button",{"aria-pressed":String(I.id===_.id),on:()=>{r=I,y()}},I.week?"Semana":I.name.replace(/^(La|El) /,"")))),Kt("rscope").hidden=!pe.on,Kt("rscope").replaceChildren(...[["mundo","Mundo"],["pais","Mi pa\xEDs"],["rivales","Rivales"]].map(([I,B])=>ie("button",{"aria-pressed":String(I===s),on:()=>{s=I,y()}},B))),Kt("rows").replaceChildren(),Kt("chase").hidden=!0,a=null,Kt("rnote").textContent="";let L,T=null;if(s==="rivales")L=m(_),Kt("rnote").textContent=pe.on?"":"Compites contra los rivales del juego. El ranking mundial llegar\xE1 pronto.";else{Kt("rnote").textContent="Cargando\u2026";try{let I=An(_),B=yt.best(_),V=s==="pais"?yt.pais:"";L=(await pe.best(I,V)).map(j=>({...j,nick:Ls(j.nick)||"Piloto",time:j.ms/1e3,look:j.aspecto})),B&&!V&&!L.some(j=>j.me)&&(T={...await pe.place(I,B.time),time:B.time})}catch{p===o&&(Kt("rnote").textContent="No hay conexi\xF3n con el ranking. Puedes seguir jugando.");return}if(p!==o)return;Kt("rnote").textContent=L.length?T?pe.user?"":`Con ${Oi(T.time)} ir\xEDas el ${T.pos}. Entra con Google en Piloto para aparecer.`:"":"Nadie ha corrido aqu\xED todav\xEDa. \xA1S\xE9 el primero!"}let U=L[0]?.time,D=L.map((I,B)=>{let V=ie("li",{className:I.me?"me":""}),j=ie("button",{"data-s":"pick","aria-pressed":"false",on:()=>g(I,V)},ie("span",{className:"pos"},String(B+1)),I.level?Pp(I.level):uy(I.pais),ie("b",{},I.nick),ie("span",{className:"t"},B?`+${(I.time-U).toFixed(2)}`:Oi(I.time)));return V.append(j),V});Kt("rows").replaceChildren(...D),Kt("rows").scrollTop=0,L.length&&g(L[0],D[0])}async function x(){let _=a,p=r;if(!_)return;let S=_.ghost;if(!S){Kt("rnote").textContent="Buscando su carrera\u2026";try{S=await pe.ghost(An(p),_.uid)}catch{}if(e!=="ranking")return}if(!S){Kt("rnote").textContent="No se ha podido cargar su carrera.",t.ui("lock");return}await i.select(p),i.play({name:_.nick,color:_.color??16764741,time:_.time,ghost:S,own:!!_.me,guest:!0})}let f=[["sfx","Motor y efectos"],["ui","Sonido de los botones"],["buzz","Vibraci\xF3n"],["hints","Avisos en carrera"],["ghost","Fantasma del rival"],["quality","Gr\xE1ficos"]],v={auto:"Autom\xE1ticos",alta:"Altos",baja:"Ligeros"};function w(){Kt("nick").value=yt.nick,Kt("pais").children.length||Kt("pais").append(...Sp().map(([_,p])=>ie("option",{value:_},p))),Kt("pais").value=yt.pais;for(let _ of document.querySelectorAll(".plate"))_.textContent=Fa(yt.look.num);Kt("set").replaceChildren(...f.map(([_,p])=>{if(_==="quality")return ie("button",{"data-s":"pick",on:()=>{let L=Object.keys(v);yt.set.quality=L[(L.indexOf(yt.set.quality)+1)%3],yt.saveSettings(),i.quality(),w()}},p,ie("b",{},v[yt.set.quality]));let S=_==="hints"?i.hints.on:yt.set[_];return ie("button",{role:"switch","aria-checked":String(S),"data-s":"none",on:()=>{_==="hints"?i.hints.toggle():(yt.set[_]=!S,yt.saveSettings()),t.apply(),t.ui(S?"off":"on"),w()}},p,ie("i"))})),M()}function M(_=""){let p=Kt("account"),S=L=>ie("p",{},L);if(!pe.on){p.replaceChildren(S("Tus tiempos se guardan en este dispositivo."));return}if(pe.user)p.replaceChildren(S(`Conectado con ${pe.user.email}. Tus tiempos y tu moto te siguen a cualquier dispositivo. En el ranking solo se ven tu nick, tu pa\xEDs y tu moto.`),ie("div",{className:"links"},ie("button",{"data-s":"back",on:()=>pe.signOut().catch(()=>M("No se ha podido salir. Prueba otra vez."))},"Cerrar sesi\xF3n"),ie("button",{on:L=>{let T=L.currentTarget;if(!T.dataset.sure){T.dataset.sure=1,T.textContent="\xBFSeguro? Se borra todo";return}pe.erase().catch(()=>M("No se han podido borrar. Prueba otra vez."))}},"Borrar mis datos")),..._?[S(_)]:[]);else{pe.boot().catch(()=>{});let L=ie("button",{className:"google",on:async()=>{L.disabled=!0;try{await pe.signIn(),t.ui("done")}catch(T){M(/closed|cancelled/.test(T.code)?"":T.code==="auth/popup-blocked"?"El navegador ha bloqueado la ventana de Google. Pulsa otra vez.":"No se ha podido entrar. Revisa la conexi\xF3n y prueba otra vez.")}}},vu('<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.500c3.540 0 6.710 1.220 9.210 3.600l6.850-6.850C35.900 2.380 30.470 0 24 0 14.620 0 6.510 5.380 2.560 13.220l7.980 6.190C12.430 13.720 17.740 9.500 24 9.500z"/><path fill="#4285F4" d="M46.980 24.550c0-1.570-.15-3.090-.38-4.550H24v9.020h12.940c-.58 2.960-2.260 5.480-4.780 7.180l7.730 6c4.510-4.180 7.090-10.360 7.090-17.650z"/><path fill="#FBBC05" d="M10.530 28.590c-.48-1.450-.76-2.990-.76-4.590s.27-3.140.76-4.590l-7.980-6.190C.92 16.460 0 20.120 0 24c0 3.880.92 7.540 2.560 10.780l7.970-6.190z"/><path fill="#34A853" d="M24 48c6.480 0 11.930-2.130 15.890-5.810l-7.730-6c-2.150 1.450-4.920 2.300-8.160 2.300-6.260 0-11.570-4.220-13.470-9.910l-7.980 6.190C6.510 42.620 14.620 48 24 48z"/></svg>'),"Entrar con Google");p.replaceChildren(L,S(_||"Para salir en el ranking mundial y conservar tus tiempos si cambias de m\xF3vil."))}}Kt("nick").addEventListener("change",()=>{yt.nick=Ls(Kt("nick").value),Kt("nick").value=yt.nick,yt.saveProfile(),t.ui("done")}),Kt("nick").addEventListener("keydown",_=>{_.key==="Enter"&&Kt("nick").blur()}),Kt("pais").addEventListener("change",()=>{yt.pais=Kt("pais").value,yt.saveProfile(),t.ui("pick")}),pe.onuser=()=>{i.refresh(),e==="home"&&d(),e==="pilot"&&w()},Kt("menu").addEventListener("click",_=>{let p=_.target.closest("button");p&&p.dataset.s!=="none"&&t.ui(p.dataset.s||"tap")},!0);let b=null;return Kt("menu").addEventListener("pointerover",_=>{let p=_.target.closest("button");p!==b&&(b=p,p&&_.pointerType==="mouse"&&t.ui("over"))}),{go:l,home:d,chase:x,get screen(){return e}}}var me=i=>document.getElementById(i),zi=new URLSearchParams(location.search),hs=zi.has("auto"),sn=pp(yt.set),Ar=gp(me("hint"),me("touch"),!hs),os=matchMedia("(prefers-reduced-motion: reduce)").matches,Op=matchMedia("(pointer: coarse)").matches,ti=new Kl({canvas:me("cv"),antialias:!0,powerPreference:"high-performance"});ti.shadowMap.enabled=!0;ti.shadowMap.type=Ss;ti.toneMapping=xa;ti.toneMappingExposure=1.05;var In=new Yr,Pe=new cn(62,1,.1,1200),Tu=tu(In),Np=tu(In,!0),Bi=bp(In),Mi,Gn,bc,se,Cn,dc=null,ve=null,Pn=null,Ds=0,Rn=ou({},!0),Bp=new Set;for(let i of[Rn.bike,Rn.rider])i.rotation.order="YXZ",i.visible=!1,i.traverse(t=>{t.material&&(t.material.opacity=.32,Bp.add(t.material))}),In.add(i);function zp(i){Cn?.dispose(),dc?.dispose(),Mi=i,Gn=Pa(i),bc=yu(i),se=new Mr(Gn),Cn=np(In,Gn),In.fog=Cn.fog,Pn=yt.best(i),Ds=yt.style(i),Pn&&kp(Pn.time);let t=ve?[ve.bike,ve.rider]:[],e=Bi.visible;Bi.visible=!1;for(let r of t)r.visible=!1;let n=new mr(ti);dc=n.fromScene(In,.03,.1,1200,{size:128,position:new O(se.x,se.y+1.5,se.z)}).texture,n.dispose(),Bi.visible=e,Cn.root.visible=!e;for(let r of t)r.visible=!0;let s=Cn.theme.night?2.2:1;if(ve)ve.relight(dc,Cn.theme.dirt,s);else{ve=ou({},!1,dc,Cn.theme.dirt,s);for(let r of[ve.bike,ve.rider])r.rotation.order="YXZ",In.add(r)}Au(),Du()}var ls=1,Ns=!1;function Du(){let i=yt.set.quality;i!=="auto"&&(Ns=i==="baja"),ls=Math.min(devicePixelRatio,Ns?1:Op?1.75:2),Cn.detail(Ns?.45:1),ti.shadowMap.enabled===Ns&&(ti.shadowMap.enabled=!Ns,In.traverse(t=>{for(let e of[t.material??[]].flat())e.needsUpdate=!0})),xc()}function xc(){ti.setPixelRatio(ls),ti.setSize(innerWidth,innerHeight,!1),Pe.aspect=innerWidth/innerHeight,Pe.updateProjectionMatrix()}addEventListener("resize",xc);var ka=_p(),dy=i=>bc.filter(t=>i<=t.time).length;function kp(i){let t=dy(i);t>(yt.medals[Mi.id]||0)&&(yt.medals[Mi.id]=t,yt.saveProfile(yt.changed))}function Au(i=Ps(yt.look,yt.fixed)){ve.dress(i)}var _c=[],Nu=null,Ec=()=>bc.find(i=>!Pn||Pn.time>i.time)||{name:"Tu r\xE9cord",color:12449535,time:Pn.time,ghost:Pn.ghost,own:!0},yi=null,Ha={},Ru={},Fs=new Map,Cu={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"up",KeyW:"up",ShiftLeft:"up",Space:"up",ArrowDown:"down",KeyS:"down"};addEventListener("keydown",i=>{let t=Cu[i.code];ne!=="menu"&&t&&(Ha[i.code]=!0,i.preventDefault()),!i.repeat&&(i.code==="KeyR"&&ne!=="menu"?Tr():i.code==="Escape"&&["garage","ranking","pilot"].includes(Ve.screen)?(sn.ui("back"),yc()):(i.code==="Escape"||i.code==="KeyP")&&ne!=="menu"?ne==="paused"?Lu():Rr():i.code==="Enter"&&!/BUTTON|INPUT|SELECT/.test(document.activeElement?.tagName)&&(Ve.screen==="cover"?(sn.ui("go"),yc()):ne==="paused"?Lu():(Ve.screen==="home"||Ve.screen==="end")&&(sn.ui("go"),Tr())))});addEventListener("keyup",i=>{Ha[i.code]=!1});var fy=()=>{for(let i in Ha)Ha[i]=!1;Fs.clear(),wc()};addEventListener("blur",()=>{fy(),Rr()});document.addEventListener("visibilitychange",()=>{document.hidden&&Rr()});Op&&document.body.classList.add("touch");addEventListener("pointerdown",i=>{i.pointerType==="touch"&&document.body.classList.add("touch")});function wc(){for(let i of me("touch").children){let t=i.dataset.k;Ru[t]=[...Fs.values()].includes(t),i.classList.toggle("on",Ru[t])}}var py=i=>document.elementFromPoint(i.clientX,i.clientY)?.closest("#touch button")?.dataset.k;me("touch").addEventListener("pointerdown",i=>{i.preventDefault();let t=i.target.closest("button");t&&(t.hasPointerCapture(i.pointerId)&&t.releasePointerCapture(i.pointerId),Fs.set(i.pointerId,t.dataset.k),wc())});addEventListener("pointermove",i=>{if(Fs.has(i.pointerId)){let t=py(i);t&&t!==Fs.get(i.pointerId)&&(Fs.set(i.pointerId,t),wc())}});for(let i of["pointerup","pointercancel"])addEventListener(i,t=>{Fs.delete(t.pointerId)&&wc()});addEventListener("contextmenu",i=>i.preventDefault());var my=()=>{if(hs)return rc(se,{turbo:!0,flip:zi.get("auto")==="flip"});let i=t=>Ru[t]||Object.keys(Cu).some(e=>Cu[e]===t&&Ha[e]);return{steer:(i("right")?1:0)-(i("left")?1:0),up:i("up"),down:i("down")}},ne="menu",un=0,Gp=0,Ga=0,Iu=0,wr=null,us=0,Pu=0,Us=(i,t="",e="")=>{let n=me("msg");if(n.className="",n.textContent=i,t){let s=document.createElement("small");s.textContent=t,n.append(s)}n.offsetWidth,n.className="on "+e},vc=i=>i.toLocaleString("es-ES");function Uu(){ne="menu",se.reset(),se.events.length=0,un=0,wr=null,Ar.clear(),me("msg").className="",me("split").className="",Tc()}function yc(){ne!=="menu"&&Uu(),Nu=null,Ve.go("home")}async function Hp(i){i.id!==Mi.id&&(document.body.classList.add("loading"),await new Promise(t=>{let e=setTimeout(t,120);requestAnimationFrame(()=>requestAnimationFrame(()=>{clearTimeout(e),t()}))}),zp(i),Uu(),zi.set("pista",i.slug),history.replaceState(null,"","?"+zi),document.body.classList.remove("loading"),Ve.screen==="home"&&Ve.home())}var Ve=Dp({audio:sn,hints:Ar,select:Hp,dress:Au,next:()=>Ec(),quality:Du,get pista(){return Mi},play(i){Nu=i,Tr()},refresh(){Pn=yt.best(Mi),Ds=yt.style(Mi),Au()},studio(i){Bi.visible=i,Cn.root.visible=!i,In.fog=i?null:Cn.fog,i&&(he.a=0,he.h=.13)}});function Tr(){sn.start(),se.reset(),se.events.length=0,un=0,Ga=0,Iu=0,_c=[],wr=null,ka.reset(),Gp=.9,ne="ready",me("split").className="",Ar.clear(),Ve.go(""),Tc(),yi=Nu||Ec();for(let i of Bp)i.color.set(yi.color);Us("PREPARADOS",yi.own?"Contra tu r\xE9cord":yi.guest?`Contra ${yi.name}`:`Contra el ${yi.name.toLowerCase()}`.replace("el plata","la plata")),sn.beep(330),sn.beep(330,.12,.25,.45),document.activeElement?.blur()}function Rr(){(ne==="run"||ne==="ready")&&(Rr.from=ne,ne="paused",Ve.go("paused"))}function Lu(){ne==="paused"&&(ne=Rr.from,sn.start(),Ve.go(""),document.activeElement?.blur())}function Vp(){ne="end",Ar.clear();let i=Pn?.time,t=!i||un<i,e=[...bc].reverse().find(a=>un<=a.time);t&&!hs&&(Pn={time:un,ghost:_c},yt.setBest(Mi,Pn)),hs||kp(un);let n=ka.total>Ds;n&&!hs&&(Ds=ka.total,yt.setStyle(Mi,Ds)),me("style").textContent=`Estilo: ${vc(ka.total)} puntos`+(n?" \xB7 \xA1r\xE9cord de estilo!":Ds?` \xB7 r\xE9cord ${vc(Ds)}`:"");let s=Ec();me("final").textContent=Oi(un),me("medal").textContent=e?`Medalla de ${e.name.toLowerCase()}`:"Sin medalla",me("diff").textContent=i?t?`Nuevo r\xE9cord, ${(i-un).toFixed(2)} s menos`:`A ${(un-i).toFixed(2)} s de tu r\xE9cord`:"Primer tiempo registrado",me("diff").className=t?"fast":"slow";let r=(a,o,l)=>`${a} ${a===1?o:l}`;me("stats").textContent=[r(se.clean,"salto clavado","saltos clavados"),r(se.flips,"mortal","mortales"),r(se.crashes,"ca\xEDda","ca\xEDdas")].join(" \xB7 "),me("goal").textContent=s.own?"Tienes el oro. Ahora, contra tu r\xE9cord.":`Siguiente rival: ${s.name.toLowerCase()}, ${Oi(s.time)}`,Ve.go("end"),sn.beep(520,.15),sn.beep(780,.3,.25,.14),hs||gy(t)}async function gy(i){let t=me("place"),e=Mi,n=Pn;if(t.textContent="",!!pe.on){if(!pe.user){t.textContent="Entra con Google en Piloto para salir en el ranking mundial";return}try{i&&(await pe.send(e,n),yt.onchange());let{pos:s,total:r}=await pe.place(An(e),n.time);ne==="end"&&Pn===n&&(t.textContent=`Puesto ${vc(s)} de ${vc(r)} en el mundo`)}catch{ne==="end"&&(t.textContent="Sin conexi\xF3n con el ranking: tu tiempo queda guardado aqu\xED")}}}var xy={play:Tr,home:yc,enter:yc,resume:Lu,chase:()=>Ve.chase(),garage:()=>Ve.go("garage"),pilot:()=>Ve.go("pilot"),ranking:()=>{ne!=="menu"&&Uu(),Ve.go("ranking")}};me("menu").addEventListener("click",i=>xy[i.target.closest("[data-a]")?.dataset.a]?.());me("pause").addEventListener("click",Rr);var Mu=i=>{!hs&&yt.set.buzz&&navigator.vibrate?.(i)};function _y(){for(let i of se.events.splice(0))if(Ar.event(i),i.type==="land"){sn.land(i.q,i.imp),us=Math.min(.5,i.imp*.022);for(let n=0;n<8+i.imp;n++)mc(1.4,3.5);let t=ka.land(i),e=t?`${t.name} +${t.pts}${t.repeated?" (repetido)":""}`:"";i.q==="perfect"?(Us("\xA1CLAVADO!",e||(i.airT>1.4?`${i.airT.toFixed(1)} s en el aire`:""),"fast"),Mu(25)):i.q==="rough"?Us("Uf\u2026",e||"Alinea la moto con el suelo","slow"):e&&Us(e)}else if(i.type==="drift")Us(["\xA1DERRAPE!","\xA1DERRAPAZO!","\xA1BRUTAL!"][i.tier-1],"+ turbo","fast"),sn.beep(440+i.tier*180,.14,.2),us=.12*i.tier,Mu(15*i.tier);else if(i.type==="tier")sn.beep(380+i.tier*160,.06,.12);else if(i.type==="wall"){sn.land("good",i.v),us=Math.min(.4,i.v*.03);for(let t=0;t<6;t++)mc(2,3)}else if(i.type==="crash"){sn.crash(),us=.7,Mu([60,40,90]),Us("\xA1AL SUELO!","","slow");let t=new O(se.x,se.y+.3,se.z);wr={bp:t.clone(),rp:t.clone(),bv:new O(i.vx*.55,4,i.vz*.55),rv:new O(i.vx*.8,7,i.vz*.8),bw:7,rw:10};for(let e=0;e<40;e++)mc(3,6)}else i.type==="respawn"&&(wr=null,Tc())}function vy(){let i=yi.ghost,t=i.findIndex(s=>s[6]>=se.s),e=me("split");if(t<1||un<1){e.className="";return}let n=un-(t-1+(se.s-i[t-1][6])/(i[t][6]-i[t-1][6]||1))/Na;e.textContent=`${yi.name} ${n<0?"\u2212":"+"}${Math.abs(n).toFixed(2)}`,e.className="on "+(n<0?"fast":"slow")}function mc(i,t){let e=()=>Math.random()-.5,n=Math.random()<.45,s=Cn.theme,a=se.soil?.kind==="mud"?s.mud:n?s.clod:s.dust;Tu.emit(se.x+e()*1.2-Math.sin(se.yaw)*.7,se.y+.15,se.z+e()*1.2-Math.cos(se.yaw)*.7,se.vx*.25+e()*i*3,Math.random()*t,se.vz*.25+e()*i*3,n?.05+Math.random()*.09:.12+Math.random()*.26,n?.9:.35+Math.random()*.4,n,a)}var fc=0,Su=0,Up=0,pc=0,Fp=0,Wp=i=>{requestAnimationFrame(Wp);let t=Math.min(.05,(i-fc)/1e3||0);ne==="run"&&i-fc<200&&(Su+=i-fc,++Up===90&&(Su/90>21&&yt.set.quality==="auto"&&(ls>1?(ls=Math.max(1,ls*.8),xc()):Ns?ls>.7&&(ls=Math.max(.7,ls*.85),xc()):(Ns=!0,Du())),Su=Up=0)),fc=i,Xp(t)};function Xp(i){if(ne!=="paused"){if(Pu+=i,ne==="ready"&&(Gp-=i)<=0&&(ne="run",Us("\xA1YA!"),sn.beep(660,.3)),ne==="run"||ne==="end"){for(Ga+=i;Ga>=ns;)Ga-=ns,ne==="run"?(se.step(my()),un+=ns,_c.length<=un*Na&&_c.push(lu(se)),(Iu-=ns)<=0&&(Iu=.2,vy()),se.s>=Gn.finish&&Vp()):se.s<Gn.L-8&&se.step({steer:0,up:!1,down:se.speed>5});_y()}by(i)}sn.engine(se,ne==="run"||ne==="ready",i),ti.render(In,Pe)}var Oe=new O,Er=new O,ss=new O,bu=0,cs=0,as=0,Eu=0,wu=.3,za=62,rs=null,qp=70,Yp=new Float32Array(qp*6),yy=Array.from({length:qp},()=>({a:Math.random()*7,r:2.2+Math.random()*4,z:-Math.random()*34})),Fu=new Ue;Fu.setAttribute("position",new tn(Yp,3));var gc=new or({color:16774111,transparent:!0,opacity:0,fog:!1,depthWrite:!1}),Mc=new Qr(Fu,gc);Mc.frustumCulled=!1;Pe.add(Mc);In.add(Pe);function My(i,t){gc.opacity+=(Math.min(.5,Math.max(0,(t-25)/26))-gc.opacity)*(1-Math.exp(-6*i)),Mc.visible=gc.opacity>.01,Mc.visible&&(yy.forEach((e,n)=>{e.z+=t*1.6*i,e.z>-1&&(e.z=-34,e.a=Math.random()*7);let s=Math.cos(e.a)*e.r,r=Math.sin(e.a)*e.r;Yp.set([s,r,e.z,s,r,e.z-t*.07],n*6)}),Fu.attributes.position.needsUpdate=!0)}var he={a:0,h:.13,va:0,sway:1,id:null,x:0,y:0,t:0},Os=me("spin");vi("mx-gira")&&Os.classList.add("known");Os.addEventListener("pointerdown",i=>{ne!=="menu"||he.id!==null||i.button||(he.id=i.pointerId,he.x=i.clientX,he.y=i.clientY,he.t=i.timeStamp,he.va=0,Os.setPointerCapture(i.pointerId))});Os.addEventListener("pointermove",i=>{if(i.pointerId!==he.id)return;let t=-(i.clientX-he.x)*.009,e=Math.max(1,i.timeStamp-he.t)/1e3;he.a+=t,he.h=Math.min(1,Math.max(-.1,he.h+(i.clientY-he.y)*.006)),he.va+=(Math.max(-6,Math.min(6,t/e))-he.va)*.4,he.x=i.clientX,he.y=i.clientY,he.t=i.timeStamp,Os.classList.contains("known")||(Os.classList.add("known"),Ui("mx-gira",1))});for(let i of["pointerup","pointercancel","lostpointercapture"])Os.addEventListener(i,t=>{t.pointerId===he.id&&(he.id=null,(os||t.timeStamp-he.t>80)&&(he.va=0))});function Sy(i){he.id===null&&(he.a+=he.va*i,he.va*=Math.exp(-3*i)),he.sway+=((he.id===null&&!os?1:0)-he.sway)*(1-Math.exp(-(he.id===null?1:8)*i))}function Tc(){cs=se.yaw,as=0,Pe.position.set(se.x-Math.sin(cs)*7,se.y+3.2,se.z-Math.cos(cs)*7)}function by(i){let t=se,e=ne==="run"||ne==="end",n=e&&!t.down?Ga:0,s=f=>1-Math.exp(-f*i);Oe.set(t.x+t.vx*n,t.y+t.vy*n,t.z+t.vz*n);let r=!t.grounded&&!t.down;if(wr){let f=wr;for(let[v,w,M]of[[f.bp,f.bv,.3],[f.rp,f.rv,.2]]){w.y-=Rs*i,v.addScaledVector(w,i);let b=Gn.ground(v.x,v.z,null)+M;v.y<b&&(v.y=b,w.y=Math.abs(w.y)*.35,w.x*=.75,w.z*=.75,f.rw*=.8,f.bw*=.75)}ve.bike.position.copy(f.bp),ve.bike.rotation.x+=f.bw*i,ve.bike.rotation.z+=f.bw*.6*i,ve.rider.position.copy(f.rp),ve.rider.rotation.x+=f.rw*i,ve.rider.rotation.y+=f.rw*.3*i,Oe.copy(f.rp)}else if(Bi.visible)Oe.set(0,hc,0),Bi.rotation.y=t.yaw,ve.bike.position.copy(Oe),ve.bike.rotation.set(0,t.yaw,0),ve.rider.position.copy(Oe),ve.rider.rotation.copy(ve.bike.rotation),ve.pose(0,.3,0,0);else{let f=t.boosting?.13:0;ve.bike.position.copy(Oe),ve.bike.rotation.set(-(t.pitch+t.pitchVel*(r?n:0)+f),t.yaw+t.whip*.9-t.slip*(t.dir?.075:.035),t.lean+t.whip*.6),ve.rider.position.copy(ve.bike.position),ve.rider.rotation.copy(ve.bike.rotation);let v=r?Math.max(-1,Math.min(1,t.pitchVel*.28)):t.braking?.8:t.boosting?-.7:0;Eu+=(v-Eu)*s(10),wu+=((r?.1:Math.min(1,.3+us*2+Math.abs(t.lean)*.5))-wu)*s(11),ve.pose(Eu,wu,t.steer,t.lean),ve.spin(t.speed*i/.375)}if(ve.mud(ne==="menu"?Bi.visible?.12:.42:.4+.75*Math.min(1,t.s/Gn.finish)),pc+=i,e&&t.grounded&&!t.down&&t.speed>5){let f=t.braking||Math.abs(t.slip)>2.5||t.boosting?.012:.035;for(;pc>f;)pc-=f,mc(.5,2.2),t.boosting&&Tu.emit(t.x-Math.sin(t.yaw),t.y+.8,t.z-Math.cos(t.yaw),t.vx*.6,.5,t.vz*.6,.16,.22,!1,16747050)}else pc=0;if(e&&t.tier&&(Fp+=i)>.012){Fp=0;let f=()=>Math.random()-.5,v=Math.sin(t.yaw),w=Math.cos(t.yaw);for(let M of[-1,1])Np.emit(t.x-v*.8+w*M*.35,t.y+.25,t.z-w*.8-v*M*.35,t.vx*.85+w*M*4+f()*3,2+Math.random()*3,t.vz*.85-v*M*4+f()*3,.13+t.tier*.03,.3,!0,[3133695,16752640,16723858][t.tier-1])}Tu.update(i),Np.update(i);let a=yi?.ghost,o=un*Na,l=o|0,c=ne==="run"&&yt.set.ghost&&l<a.length-1,h=!1;if(c){let f=a[l],v=a[l+1],w=o-l,M=_=>f[_]+(v[_]-f[_])*w,b=_=>f[_]+zn(v[_]-f[_])*w;Rn.bike.position.set(M(0),M(1),M(2)),Rn.bike.rotation.set(-b(4),b(3),b(5)),Rn.rider.position.copy(Rn.bike.position),Rn.rider.rotation.copy(Rn.bike.rotation),h=Rn.bike.position.distanceTo(Oe)>1.5&&Rn.bike.position.distanceTo(Pe.position)>3.8}Rn.bike.visible=Rn.rider.visible=h,us*=Math.exp(-7*i);let d=innerWidth<innerHeight,u=t.speed,m=Ve.screen==="cover";if(ne==="menu"){Sy(i);let f=t.yaw+.85+he.a+Math.sin(Pu*.25)*.25*he.sway,v=4.64*Math.cos(he.h);Pe.position.set(Oe.x+Math.sin(f)*v,Oe.y+.9+4.64*Math.sin(he.h),Oe.z+Math.cos(f)*v),Pe.position.y=Math.max(Pe.position.y,Bi.visible?hc+.3:Gn.ground(Pe.position.x,Pe.position.z,null)+.35),Er.set(Oe.x,Oe.y+(d?.1:.9),Oe.z),d||(Er.x+=Math.cos(f)*-1.5,Er.z+=Math.sin(f)*1.5),za=d?80:50,m&&!zi.has("portada")&&(Er.set(Oe.x,Oe.y+1.5,Oe.z),za=d?80:58)}else{!t.down&&u>2&&(cs+=zn(Math.atan2(t.vx,t.vz)-cs)*s(r?3:6)),rs=r?t.predict():null,ne==="run"&&Ar.update(t,rs,i);let f=r&&rs&&t.airT+rs.t>1;as+=((f&&!os?.5:0)-as)*s(f?3.2:4);let v=cs+as,w=(d?6.2:4.6)+u*.03+(t.boosting?.7:0)+as*2;ss.set(Oe.x-Math.sin(v)*w,Oe.y+2.15+as*.6,Oe.z-Math.cos(v)*w);let M=Gn.ground(ss.x,ss.z,null)+1.1;ss.y<M&&(ss.y=M),Pe.position.x+=(ss.x-Pe.position.x)*s(16),Pe.position.z+=(ss.z-Pe.position.z)*s(16),Pe.position.y+=(ss.y-Pe.position.y)*s(9),Er.set(Oe.x+Math.sin(cs)*3.5*(1-as),Oe.y+1.3,Oe.z+Math.cos(cs)*3.5*(1-as)),za+=((d?72:57)+u*(os?.2:.55)+(t.boosting&&!os?11:0)-za)*s(5)}let g=ne==="menu"&&d&&!m?me(Ve.screen):null;g?Pe.setViewOffset(innerWidth,innerHeight,Ve.screen==="home"?-innerWidth*.11:0,Math.max(0,innerHeight*.37-(Math.max(200,g.offsetTop)+64)/2),innerWidth,innerHeight):Pe.clearViewOffset(),Pe.fov=za,Pe.updateProjectionMatrix(),Pe.lookAt(Er),bu+=((t.grounded&&!t.down&&ne==="run"&&!os?-t.lean*.16:0)-bu)*s(6),Pe.rotateZ(bu),My(i,ne==="run"&&!t.down&&!os?u:0),os||(Pe.position.y+=(Math.random()-.5)*us*.5,Pe.rotateZ((Math.random()-.5)*us*.05)),Bi.visible||Cn.update(Oe,Pu,t.yaw,ne==="menu"),me("time").textContent=Oi(un),me("spd").firstChild.textContent=Math.round(u*3.6),me("flow").textContent=t.flow?`RITMO \xD7${t.flow}`:"",me("turbo").classList.toggle("charge",t.drift>.1),me("turbo").firstElementChild.style.transform=`scaleX(${t.turbo})`,me("turbo").classList.toggle("full",t.turbo>.97),me("prog").firstElementChild.style.transform=`scaleX(${Math.min(1,Math.max(0,(t.s-Gn.start)/(Gn.finish-Gn.start)))})`;let y=me("gauge"),x=r&&rs&&t.airT>.1&&t.airT+rs.t>.6;if(y.classList.toggle("on",!!x),x){let f=-180/Math.PI;me("gT").setAttribute("transform",`rotate(${rs.pitch*f})`),me("gB").setAttribute("transform",`rotate(${t.pitch*f})`),y.classList.toggle("ok",Math.abs(zn(t.pitch-rs.pitch))<.2)}}zp(ep(zi.get("pista")));yi=Ec();Tc();Ve.go(zi.has("pista")&&vi("mx-visto")?"home":"cover");Ui("mx-visto",1);document.fonts?.ready.then(()=>document.body.classList.remove("loading"));var Sc=new URL(import.meta.url).searchParams.get("v");me("ver").textContent=Sc?`Versi\xF3n ${Sc}`:"Versi\xF3n local";Sc&&fetch("index.html",{cache:"reload"}).then(i=>i.text()).then(i=>{let t=i.match(/main\.js\?v=(\w+)/)?.[1];t&&t!==Sc&&ne==="menu"&&sessionStorage.getItem("mx-version")!==t&&(sessionStorage.setItem("mx-version",t),location.reload())}).catch(()=>{});zi.has("debug")&&(window.mx={scene:In,rig:ve,ghostRig:Rn,get world(){return Cn},get bike(){return se},menu:Ve,cloud:pe,player:yt,select:Hp,tick:Xp,play:Tr,finish:Vp,renderer:ti,get state(){return ne},get time(){return un}});zi.has("portada")&&document.body.classList.add("shot");hs&&Tr();Ip();requestAnimationFrame(Wp);
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
