var Id=0,ch=1,Pd=2;var Ms=1,Ld=2,cr=3,ji=0,Ye=1,kn=2,Ss=0,hr=1,ma=2,hh=3,uh=4,Dd=5;var bs=100,Nd=101,Ud=102,Fd=103,Od=104,Bd=200,zd=201,kd=202,Gd=203,dh=204,fh=205,Hd=206,Vd=207,Wd=208,Xd=209,qd=210,Yd=211,$d=212,Zd=213,Jd=214,Eo=0,wo=1,To=2,Ks=3,Ao=4,Ro=5,Co=6,Io=7,ol=0,Kd=1,jd=2,pi=0,ph=1,mh=2,gh=3,ga=4,xh=5,_h=6,vh=7;var yh=300,Fi=301,Qi=302,xa=303,_a=304,js=1e3,ai=1001,Po=1002,Oe=1003,ll=1004;var Mh=1005;var mn=1006,Qd=1007;var Es=1008;var bn=1009,Sh=1010,bh=1011,ur=1012,cl=1013,jn=1014,Pn=1015,Qn=1016,hl=1017,ul=1018,ws=1020,Eh=35902,wh=35899,Th=1021,Ah=1022,ti=1023,li=1026,mi=1027,dl=1028,fl=1029,ts=1030,pl=1031;var ml=1033,va=33776,ya=33777,Ma=33778,Sa=33779,gl=35840,xl=35841,_l=35842,vl=35843,yl=36196,Ml=37492,Sl=37496,bl=37488,El=37489,ba=37490,wl=37491,Tl=37808,Al=37809,Rl=37810,Cl=37811,Il=37812,Pl=37813,Ll=37814,Dl=37815,Nl=37816,Ul=37817,Fl=37818,Ol=37819,Bl=37820,zl=37821,kl=36492,Gl=36494,Hl=36495,Vl=36283,Wl=36284,Ea=36285,Xl=36286;var Br=2300,Lo=2301,So=2302,th=2303,eh=2400,nh=2401,ih=2402;var tf=3200;var wa=0,ef=1,Oi="",He="srgb",zr="srgb-linear",kr="linear",Me="srgb";var bo=7680;var nf=519,sf=512,rf=513,af=514,Rh=515,of=516,lf=517,Ch=518,Ih=519,cf=35044;var Ph="300 es",Fn=2e3,Qs=2001;function Qp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var tm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(tm.Float16Array=Float16Array);function em(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hf(){let i=Gr("canvas");return i.style.display="block",i}var Yu={},tr=null;function Lh(...i){let t="THREE."+i.shift();tr?tr("log",t,...i):console.log(t,...i)}function uf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qt(...i){i=uf(i);let t="THREE."+i.shift();if(tr)tr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Zt(...i){i=uf(i);let t="THREE."+i.shift();if(tr)tr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function oi(...i){let t=i.join(" ");t in Yu||(Yu[t]=!0,qt(...i))}function df(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ff={[Eo]:Eo,[To]:Co,[Ao]:Ao,[Ks]:Ro,[wo]:wo,[Co]:To,[Io]:Io,[Ro]:Ks},ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Tc=Math.PI/180,Hr=180/Math.PI;function Ta(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function oe(i,t,e){return Math.max(t,Math.min(e,i))}function nm(i,t){return(i%t+t)%t}function Ac(i,t,e){return(1-e)*i+e*t}function ql(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Dh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function im(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Dh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function sm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Dh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Bt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],m=r[a+1],g=r[a+2],y=r[a+3];if(d!==y||l!==u||c!==m||h!==g){let x=l*u+c*m+h*g+d*y;x<0&&(u=-u,m=-m,g=-g,y=-y,x=-x);let p=1-o;if(x<.9995){let v=Math.acos(x),w=Math.sin(v);p=Math.sin(p*v)/w,o=Math.sin(o*v)/w,l=l*p+u*o,c=c*p+m*o,h=h*p+g*o,d=d*p+y*o}else{l=l*p+u*o,c=c*p+m*o,h=h*p+g*o,d=d*p+y*o;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],m=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*m-c*u,t[e+1]=l*g+h*u+c*d-o*m,t[e+2]=c*g+h*m+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*m*g,this._y=c*m*d-u*h*g,this._z=c*h*g+u*m*d,this._w=c*h*d-u*m*g;break;case"YXZ":this._x=u*h*d+c*m*g,this._y=c*m*d-u*h*g,this._z=c*h*g-u*m*d,this._w=c*h*d+u*m*g;break;case"ZXY":this._x=u*h*d-c*m*g,this._y=c*m*d+u*h*g,this._z=c*h*g+u*m*d,this._w=c*h*d-u*m*g;break;case"ZYX":this._x=u*h*d-c*m*g,this._y=c*m*d+u*h*g,this._z=c*h*g-u*m*d,this._w=c*h*d+u*m*g;break;case"YZX":this._x=u*h*d+c*m*g,this._y=c*m*d+u*h*g,this._z=c*h*g-u*m*d,this._w=c*h*d-u*m*g;break;case"XZY":this._x=u*h*d-c*m*g,this._y=c*m*d-u*h*g,this._z=c*h*g+u*m*d,this._w=c*h*d+u*m*g;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($u.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($u.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Rc.copy(this).projectOnVector(t),this.sub(Rc)}reflect(t){return this.sub(Rc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rc=new F,$u=new Sn,Kt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],m=n[5],g=n[8],y=s[0],x=s[3],p=s[6],v=s[1],w=s[4],M=s[7],b=s[2],_=s[5],f=s[8];return r[0]=a*y+o*v+l*b,r[3]=a*x+o*w+l*_,r[6]=a*p+o*M+l*f,r[1]=c*y+h*v+d*b,r[4]=c*x+h*w+d*_,r[7]=c*p+h*M+d*f,r[2]=u*y+m*v+g*b,r[5]=u*x+m*w+g*_,r[8]=u*p+m*M+g*f,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,m=c*r-a*l,g=e*d+n*u+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=d*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=m*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cc.makeScale(t,e)),this}rotate(t){return oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cc.makeRotation(-t)),this}translate(t,e){return oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Cc=new Kt,Zu=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ju=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rm(){let i={enabled:!0,workingColorSpace:zr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Me&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Me&&(s.r=Js(s.r),s.g=Js(s.g),s.b=Js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Oi?kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zr]:{primaries:t,whitePoint:n,transfer:kr,toXYZ:Zu,fromXYZ:Ju,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:Zu,fromXYZ:Ju,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),i}var he=rm();function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fs,Do=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Fs===void 0&&(Fs=Gr("canvas")),Fs.width=t.width,Fs.height=t.height;let s=Fs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Fs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Gr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ii(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ii(e[n]/255)*255):e[n]=Ii(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},am=0,er=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Ta(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ic(s[a].image)):r.push(Ic(s[a]))}else r=Ic(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ic(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Do.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var om=0,Pc=new F,gn=class i extends ci{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ai,s=ai,r=mn,a=Es,o=ti,l=bn,c=i.DEFAULT_ANISOTROPY,h=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Ta(),this.name="",this.source=new er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pc).x}get height(){return this.source.getSize(Pc).y}get depth(){return this.source.getSize(Pc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case js:t.x=t.x-Math.floor(t.x);break;case ai:t.x=t.x<0?0:1;break;case Po:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case js:t.y=t.y-Math.floor(t.y);break;case ai:t.y=t.y<0?0:1;break;case Po:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=yh;gn.DEFAULT_ANISOTROPY=1;var Le=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=oe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],m=l[5],g=l[9],y=l[2],x=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(g-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(g+x)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,M=(m+1)/2,b=(p+1)/2,_=(h+u)/4,f=(d+y)/4,S=(g+x)/4;return w>M&&w>b?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=_/n,r=f/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=_/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=f/r,s=S/r),this.set(n,s,r,e),this}let v=Math.sqrt((x-g)*(x-g)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(x-g)/v,this.y=(d-y)/v,this.z=(u-h)/v,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},No=class extends ci{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new gn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new er(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends No{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Vr=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Uo=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var de=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,d,u,m,g,y,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,m,g,y,x)}set(t,e,n,s,r,a,o,l,c,h,d,u,m,g,y,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=m,p[7]=g,p[11]=y,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Os.setFromMatrixColumn(t,0).length(),r=1/Os.setFromMatrixColumn(t,1).length(),a=1/Os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,m=a*d,g=o*h,y=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=m+g*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=g+m*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,m=l*d,g=c*h,y=c*d;e[0]=u+y*o,e[4]=g*o-m,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=m*o-g,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,m=l*d,g=c*h,y=c*d;e[0]=u-y*o,e[4]=-a*d,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,m=a*d,g=o*h,y=o*d;e[0]=l*h,e[4]=g*c-m,e[8]=u*c+y,e[1]=l*d,e[5]=y*c+u,e[9]=m*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,m=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=y-u*d,e[8]=g*d+m,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*d+g,e[10]=u-y*d}else if(t.order==="XZY"){let u=a*l,m=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+y,e[5]=a*h,e[9]=m*d-g,e[2]=g*d-m,e[6]=o*h,e[10]=y*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lm,t,cm)}lookAt(t,e,n){let s=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),Vi.crossVectors(n,An),Vi.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Vi.crossVectors(n,An)),Vi.normalize(),Xa.crossVectors(An,Vi),s[0]=Vi.x,s[4]=Xa.x,s[8]=An.x,s[1]=Vi.y,s[5]=Xa.y,s[9]=An.y,s[2]=Vi.z,s[6]=Xa.z,s[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],m=n[13],g=n[2],y=n[6],x=n[10],p=n[14],v=n[3],w=n[7],M=n[11],b=n[15],_=s[0],f=s[4],S=s[8],L=s[12],T=s[1],N=s[5],D=s[9],I=s[13],O=s[2],V=s[6],Q=s[10],$=s[14],lt=s[3],q=s[7],z=s[11],wt=s[15];return r[0]=a*_+o*T+l*O+c*lt,r[4]=a*f+o*N+l*V+c*q,r[8]=a*S+o*D+l*Q+c*z,r[12]=a*L+o*I+l*$+c*wt,r[1]=h*_+d*T+u*O+m*lt,r[5]=h*f+d*N+u*V+m*q,r[9]=h*S+d*D+u*Q+m*z,r[13]=h*L+d*I+u*$+m*wt,r[2]=g*_+y*T+x*O+p*lt,r[6]=g*f+y*N+x*V+p*q,r[10]=g*S+y*D+x*Q+p*z,r[14]=g*L+y*I+x*$+p*wt,r[3]=v*_+w*T+M*O+b*lt,r[7]=v*f+w*N+M*V+b*q,r[11]=v*S+w*D+M*Q+b*z,r[15]=v*L+w*I+M*$+b*wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],m=t[14],g=t[3],y=t[7],x=t[11],p=t[15],v=l*m-c*u,w=o*m-c*d,M=o*u-l*d,b=a*m-c*h,_=a*u-l*h,f=a*d-o*h;return e*(y*v-x*w+p*M)-n*(g*v-x*b+p*_)+s*(g*w-y*b+p*f)-r*(g*M-y*_+x*f)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],m=t[11],g=t[12],y=t[13],x=t[14],p=t[15],v=e*o-n*a,w=e*l-s*a,M=e*c-r*a,b=n*l-s*o,_=n*c-r*o,f=s*c-r*l,S=h*y-d*g,L=h*x-u*g,T=h*p-m*g,N=d*x-u*y,D=d*p-m*y,I=u*p-m*x,O=v*I-w*D+M*N+b*T-_*L+f*S;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/O;return t[0]=(o*I-l*D+c*N)*V,t[1]=(s*D-n*I-r*N)*V,t[2]=(y*f-x*_+p*b)*V,t[3]=(u*_-d*f-m*b)*V,t[4]=(l*T-a*I-c*L)*V,t[5]=(e*I-s*T+r*L)*V,t[6]=(x*M-g*f-p*w)*V,t[7]=(h*f-u*M+m*w)*V,t[8]=(a*D-o*T+c*S)*V,t[9]=(n*T-e*D-r*S)*V,t[10]=(g*_-y*M+p*v)*V,t[11]=(d*M-h*_-m*v)*V,t[12]=(o*L-a*N-l*S)*V,t[13]=(e*N-n*L+s*S)*V,t[14]=(y*w-g*b-x*v)*V,t[15]=(h*b-d*w+u*v)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,m=r*h,g=r*d,y=a*h,x=a*d,p=o*d,v=l*c,w=l*h,M=l*d,b=n.x,_=n.y,f=n.z;return s[0]=(1-(y+p))*b,s[1]=(m+M)*b,s[2]=(g-w)*b,s[3]=0,s[4]=(m-M)*_,s[5]=(1-(u+p))*_,s[6]=(x+v)*_,s[7]=0,s[8]=(g+w)*f,s[9]=(x-v)*f,s[10]=(1-(u+y))*f,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Os.set(s[0],s[1],s[2]).length(),o=Os.set(s[4],s[5],s[6]).length(),l=Os.set(s[8],s[9],s[10]).length();r<0&&(a=-a),qn.copy(this);let c=1/a,h=1/o,d=1/l;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=h,qn.elements[5]*=h,qn.elements[6]*=h,qn.elements[8]*=d,qn.elements[9]*=d,qn.elements[10]*=d,e.setFromRotationMatrix(qn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Fn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),m=(n+s)/(n-s),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===Fn)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Qs)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Fn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),m=-(n+s)/(n-s),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===Fn)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===Qs)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Os=new F,qn=new de,lm=new F(0,0,0),cm=new F(1,1,1),Vi=new F,Xa=new F,An=new F,Ku=new de,ju=new Sn,On=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ku.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ku,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ju.setFromEuler(this),this.setFromQuaternion(ju,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var Wr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hm=0,Qu=new F,Bs=new Sn,wi=new de,qa=new F,Cr=new F,um=new F,dm=new Sn,td=new F(1,0,0),ed=new F(0,1,0),nd=new F(0,0,1),id={type:"added"},fm={type:"removed"},zs={type:"childadded",child:null},Lc={type:"childremoved",child:null},Dc=!0,Nc=!0,je=class i extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=Ta(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new On,n=new Sn,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new Kt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=Dc,this.matrixWorldAutoUpdate=Nc,this.matrixWorldNeedsUpdate=!1,this.layers=new Wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.premultiply(Bs),this}rotateX(t){return this.rotateOnAxis(td,t)}rotateY(t){return this.rotateOnAxis(ed,t)}rotateZ(t){return this.rotateOnAxis(nd,t)}translateOnAxis(t,e){return Qu.copy(t).applyQuaternion(this.quaternion),this.position.add(Qu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(td,t)}translateY(t){return this.translateOnAxis(ed,t)}translateZ(t){return this.translateOnAxis(nd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qa.copy(t):qa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Cr,qa,this.up):wi.lookAt(qa,Cr,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(wi),this.quaternion.premultiply(Bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(id),zs.child=t,this.dispatchEvent(zs),zs.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fm),Lc.child=t,this.dispatchEvent(Lc),Lc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(id),zs.child=t,this.dispatchEvent(zs),zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,t,um),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,dm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Nc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Nc=t}};je.DEFAULT_UP=new F(0,1,0);var qe=class extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}},pm={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let x=e.getJointPose(y,n),p=this._getHandJoint(c,y);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),m=.02,g=.005;c.inputState.pinching&&u>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},fs={h:0,s:0,l:0};function Uc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var $t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=nm(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Uc(a,r,t+1/3),this.g=Uc(a,r,t),this.b=Uc(a,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=He){function n(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let n=pf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}copyLinearToSRGB(t){return this.r=Js(t.r),this.g=Js(t.g),this.b=Js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return he.workingToColorSpace(hn.copy(this),t),Math.round(oe(hn.r*255,0,255))*65536+Math.round(oe(hn.g*255,0,255))*256+Math.round(oe(hn.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(hn.copy(this),e);let n=hn.r,s=hn.g,r=hn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=He){he.workingToColorSpace(hn.copy(this),t);let e=hn.r,n=hn.g,s=hn.b;return t!==He?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Yn),this.setHSL(Yn.h+t,Yn.s+e,Yn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yn),t.getHSL(fs),Yn.s===0&&(Yn.h=fs.h),fs.s===0&&(fs.h=Yn.h);let n=Ac(Yn.h,fs.h,e),s=Ac(Yn.s,fs.s,e),r=Ac(Yn.l,fs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new $t;$t.NAMES=pf;var Xr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new $t(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},qr=class extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$n=new F,Ti=new F,Fc=new F,Ai=new F,ks=new F,Gs=new F,sd=new F,Oc=new F,Bc=new F,zc=new F,kc=new Le,Gc=new Le,Hc=new Le,Yr=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$n.subVectors(t,e),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$n.subVectors(s,e),Ti.subVectors(n,e),Fc.subVectors(t,e);let a=$n.dot($n),o=$n.dot(Ti),l=$n.dot(Fc),c=Ti.dot(Ti),h=Ti.dot(Fc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,m=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(a,Ai.y),l.addScaledVector(o,Ai.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return kc.setScalar(0),Gc.setScalar(0),Hc.setScalar(0),kc.fromBufferAttribute(t,e),Gc.fromBufferAttribute(t,n),Hc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(kc,r.x),a.addScaledVector(Gc,r.y),a.addScaledVector(Hc,r.z),a}static isFrontFacing(t,e,n,s){return $n.subVectors(n,e),Ti.subVectors(t,e),$n.cross(Ti).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),$n.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ks.subVectors(s,n),Gs.subVectors(r,n),Oc.subVectors(t,n);let l=ks.dot(Oc),c=Gs.dot(Oc);if(l<=0&&c<=0)return e.copy(n);Bc.subVectors(t,s);let h=ks.dot(Bc),d=Gs.dot(Bc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(ks,a);zc.subVectors(t,r);let m=ks.dot(zc),g=Gs.dot(zc);if(g>=0&&m<=g)return e.copy(r);let y=m*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Gs,o);let x=h*g-m*d;if(x<=0&&d-h>=0&&m-g>=0)return sd.subVectors(r,s),o=(d-h)/(d-h+(m-g)),e.copy(s).addScaledVector(sd,o);let p=1/(x+y+u);return a=y*p,o=u*p,e.copy(n).addScaledVector(ks,a).addScaledVector(Gs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hi=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Zn):Zn.fromBufferAttribute(r,a),Zn.applyMatrix4(t.matrixWorld),this.expandByPoint(Zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ya.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ya.copy(n.boundingBox)),Ya.applyMatrix4(t.matrixWorld),this.union(Ya)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Zn),Zn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ir),$a.subVectors(this.max,Ir),Hs.subVectors(t.a,Ir),Vs.subVectors(t.b,Ir),Ws.subVectors(t.c,Ir),!Vc(mm,Hs,Vs,Ws,$a)))return!1;Wi.subVectors(Vs,Hs),Xi.subVectors(Ws,Vs),ps.subVectors(Hs,Ws);let e=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-ps.z,ps.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,ps.z,0,-ps.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-ps.y,ps.x,0];return Vc(e,Hs,Vs,Ws,$a)?(Za.crossVectors(Wi,Xi),e=[Za.x,Za.y,Za.z],Vc(e,Hs,Vs,Ws,$a)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ri=[new F,new F,new F,new F,new F,new F,new F,new F],Zn=new F,Ya=new hi,Hs=new F,Vs=new F,Ws=new F,Wi=new F,Xi=new F,ps=new F,Ir=new F,$a=new F,Za=new F,ms=new F,mm=[1,0,0,0,1,0,0,0,1];function Vc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ms.fromArray(i,r);let o=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),l=t.dot(ms),c=e.dot(ms),h=n.dot(ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ve=new F,Ja=new Bt,gm=0,en=class extends ci{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=cf,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=t!==void 0?Dh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ja.fromBufferAttribute(this,e),Ja.applyMatrix3(t),this.setXY(e,Ja.x,Ja.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):im(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):sm(t,this.array)}};var $r=class extends en{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Zr=class extends en{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends en{constructor(t,e,n){super(new Float32Array(t),e,n)}},xm=new hi,Pr=new F,Wc=new F,ui=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):xm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Pr.subVectors(t,this.center);let e=Pr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Pr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Pr.copy(t.center).add(Wc)),this.expandByPoint(Pr.copy(t.center).sub(Wc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},_m=0,Un=new de,Xc=new je,Xs=new F,Rn=new hi,Lr=new hi,si=new F,Ka=new F,ja=new F,Fe=class i extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Ta(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qp(t)?Zr:$r)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Un.makeRotationFromQuaternion(t),this.applyMatrix4(Un),this}rotateX(t){return Un.makeRotationX(t),this.applyMatrix4(Un),this}rotateY(t){return Un.makeRotationY(t),this.applyMatrix4(Un),this}rotateZ(t){return Un.makeRotationZ(t),this.applyMatrix4(Un),this}translate(t,e,n){return Un.makeTranslation(t,e,n),this.applyMatrix4(Un),this}scale(t,e,n){return Un.makeScale(t,e,n),this.applyMatrix4(Un),this}lookAt(t){return Xc.lookAt(t),Xc.updateMatrix(),this.applyMatrix4(Xc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ka.addVectors(this.boundingBox.min,Rn.min),ja.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Ka),this.boundingBox.expandByPoint(ja)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Lr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ka.addVectors(Rn.min,Lr.min),ja.addVectors(Rn.max,Lr.max),Rn.expandByPoint(Ka),Rn.expandByPoint(ja)):(Rn.expandByPoint(Lr.min),Rn.expandByPoint(Lr.max))}Rn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)si.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(si));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)si.fromBufferAttribute(o,c),l&&(Xs.fromBufferAttribute(t,c),si.add(Xs)),s=Math.max(s,n.distanceToSquared(si))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new en(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new F,l[L]=new F;let h=new F,d=new F,u=new F,m=new Bt,g=new Bt,y=new Bt,x=new F,p=new F;function v(L,T,N){c[L]=c[T]=c[N]=1,h.fromBufferAttribute(n,L),d.fromBufferAttribute(n,T),u.fromBufferAttribute(n,N),m.fromBufferAttribute(r,L),g.fromBufferAttribute(r,T),y.fromBufferAttribute(r,N),d.sub(h),u.sub(h),g.sub(m),y.sub(m);let D=1/(g.x*y.y-y.x*g.y);isFinite(D)&&(x.copy(d).multiplyScalar(y.y).addScaledVector(u,-g.y).multiplyScalar(D),p.copy(u).multiplyScalar(g.x).addScaledVector(d,-y.x).multiplyScalar(D),o[L].add(x),o[T].add(x),o[N].add(x),l[L].add(p),l[T].add(p),l[N].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,T=w.length;L<T;++L){let N=w[L],D=N.start,I=N.count;for(let O=D,V=Math.min(t.count,D+I);O<V;O+=3)v(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let M=new F,b=new F,_=new F,f=new F;function S(L){_.fromBufferAttribute(s,L),f.copy(_);let T=o[L];M.copy(T),M.sub(_.multiplyScalar(_.dot(T))).normalize(),M.lengthSq()===0&&(Math.abs(f.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(f,M).normalize()),b.crossVectors(f,T);let D=b.dot(l[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,D)}for(let L=0,T=n.count;L<T;++L)c[L]&&S(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new en(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,d=new F;if(t)for(let u=0,m=t.count;u<m;u+=3){let g=t.getX(u+0),y=t.getX(u+1),x=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,x),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,x),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)si.fromBufferAttribute(t,e),si.normalize(),t.setXYZ(e,si.x,si.y,si.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),m=0,g=0;for(let y=0,x=l.length;y<x;y++){o.isInterleavedBufferAttribute?m=l[y]*o.data.stride+o.offset:m=l[y]*h;for(let p=0;p<h;p++)u[g++]=c[m++]}return new en(u,h,d)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],m=t(u,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let m=c[d];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,m=d.length;u<m;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var qc=new F,vm=new F,ym=new Kt,Jn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=qc.subVectors(n,e).cross(vm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(qc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ym.getNormalMatrix(t),s=this.coplanarPoint(qc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Mm=0,Kn=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Ta(),this.name="",this.type="Material",this.blending=hr,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dh,this.blendDst=fh,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bo,this.stencilZFail=bo,this.stencilZPass=bo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new $t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Jn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ci=new F,Yc=new F,Qa=new F,to=new F,ir=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ci.copy(this.origin).addScaledVector(this.direction,e),Ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Yc.copy(t).add(e).multiplyScalar(.5),Qa.copy(e).sub(t).normalize(),to.copy(this.origin).sub(Yc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Qa),o=to.dot(this.direction),l=-to.dot(Qa),c=to.lengthSq(),h=Math.abs(1-a*a),d,u,m,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let y=1/h;d*=y,u*=y,m=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Yc).addScaledVector(Qa,u),m}intersectSphere(t,e){if(t.radius<0)return null;Ci.subVectors(t.center,this.origin);let n=Ci.dot(this.direction),s=Ci.dot(Ci)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ci)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,m=t.z-a.z,g=e.x-a.x,y=e.y-a.y,x=e.z-a.z,p=n.x-a.x,v=n.y-a.y,w=n.z-a.z,M=Math.abs(l),b=Math.abs(c),_=Math.abs(h),f,S,L,T,N,D,I,O,V,Q,$,lt;if(M>=b&&M>=_?(L=l,D=d,V=g,lt=p,l>=0?(f=c,S=h,T=u,N=m,I=y,O=x,Q=v,$=w):(f=h,S=c,T=m,N=u,I=x,O=y,Q=w,$=v)):b>=_?(L=c,D=u,V=y,lt=v,c>=0?(f=h,S=l,T=m,N=d,I=x,O=g,Q=w,$=p):(f=l,S=h,T=d,N=m,I=g,O=x,Q=p,$=w)):(L=h,D=m,V=x,lt=w,h>=0?(f=l,S=c,T=d,N=u,I=g,O=y,Q=p,$=v):(f=c,S=l,T=u,N=d,I=y,O=g,Q=v,$=p)),L===0)return null;let q=f/L,z=S/L,wt=1/L,Ct=T-q*D,Yt=N-z*D,et=I-q*V,Mt=O-z*V,Dt=Q-q*lt,Ht=$-z*lt,bt=Dt*Mt-Ht*et,Xt=Ct*Ht-Yt*Dt,De=et*Yt-Mt*Ct;if(s){if(bt<0||Xt<0||De<0)return null}else if((bt<0||Xt<0||De<0)&&(bt>0||Xt>0||De>0))return null;let zt=bt+Xt+De;if(zt===0)return null;let te=wt*(bt*D+Xt*V+De*lt);return(zt>0?te<0:te>0)?null:this.at(te/zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nn=class extends Kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},rd=new de,gs=new ir,eo=new ui,ad=new F,no=new F,io=new F,so=new F,od=new F,ld=new F,cd=new F,ro=new Bt,ao=new Bt,oo=new Bt,$c=new Le,lo=new Le,hd=new F,co=new F,Re=class extends je{constructor(t=new Fe,e=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){lo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&($c.fromBufferAttribute(a[c],e),o?lo.addScaledVector($c,d):lo.addScaledVector($c.sub(n),d))}n.add(lo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(r),gs.copy(t.ray).recast(t.near),!(eo.containsPoint(gs.origin)===!1&&(gs.intersectSphere(eo,ad)===null||gs.origin.distanceToSquared(ad)>(t.far-t.near)**2))&&(rd.copy(r).invert(),gs.copy(t.ray).applyMatrix4(rd),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let x=u[g],p=a[x.materialIndex],v=Math.max(x.start,m.start),w=Math.min(o.count,Math.min(x.start+x.count,m.start+m.count));for(let M=v,b=w;M<b;M+=3){let _=o.getX(M),f=o.getX(M+1),S=o.getX(M+2);s=ho(this,p,t,n,c,h,d,_,f,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),y=Math.min(o.count,m.start+m.count);for(let x=g,p=y;x<p;x+=3){let v=o.getX(x),w=o.getX(x+1),M=o.getX(x+2);s=ho(this,a,t,n,c,h,d,v,w,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let x=u[g],p=a[x.materialIndex],v=Math.max(x.start,m.start),w=Math.min(l.count,Math.min(x.start+x.count,m.start+m.count));for(let M=v,b=w;M<b;M+=3){let _=M,f=M+1,S=M+2;s=ho(this,p,t,n,c,h,d,_,f,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),y=Math.min(l.count,m.start+m.count);for(let x=g,p=y;x<p;x+=3){let v=x,w=x+1,M=x+2;s=ho(this,a,t,n,c,h,d,v,w,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function Sm(i,t,e,n,s,r,a,o){let l;if(t.side===Ye?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ji,o),l===null)return null;co.copy(o),co.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(co);return c<e.near||c>e.far?null:{distance:c,point:co.clone(),object:i}}function ho(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,no),i.getVertexAttribute("position",l,io),i.getVertexAttribute("position",c,so);let h=Sm(i,t,e,n,no,io,so,hd);if(h){let d=new F;Yr.getBarycoord(hd,no,io,so,d),s&&(i.getVertexAttribute("uv",o,ro),i.getVertexAttribute("uv",l,ao),i.getVertexAttribute("uv",c,oo),h.uv=new Bt().addScaledVector(ro,d.x).addScaledVector(ao,d.y).addScaledVector(oo,d.z)),r&&(i.getVertexAttribute("uv1",o,ro),i.getVertexAttribute("uv1",l,ao),i.getVertexAttribute("uv1",c,oo),h.uv1=new Bt().addScaledVector(ro,d.x).addScaledVector(ao,d.y).addScaledVector(oo,d.z)),a&&(i.getVertexAttribute("normal",o,od),i.getVertexAttribute("normal",l,ld),i.getVertexAttribute("normal",c,cd),h.normal=new F().addScaledVector(od,d.x).addScaledVector(ld,d.y).addScaledVector(cd,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};Yr.getNormal(no,io,so,u.normal),h.face=u,h.barycoord=d}return h}var Jr=class extends gn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Oe,h=Oe,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kr=class extends en{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qs=new de,ud=new de,uo=[],dd=new hi,bm=new de,Dr=new Re,Nr=new ui,sr=class extends Re{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Kr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,bm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),dd.copy(t.boundingBox).applyMatrix4(qs),this.boundingBox.union(dd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),Nr.copy(t.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(Nr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nr.copy(this.boundingSphere),Nr.applyMatrix4(n),t.ray.intersectsSphere(Nr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qs),ud.multiplyMatrices(n,qs),Dr.matrixWorld=ud,Dr.raycast(t,uo);for(let a=0,o=uo.length;a<o;a++){let l=uo[a];l.instanceId=r,l.object=this,e.push(l)}uo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Kr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Jr(new Float32Array(s*this.count),s,this.count,dl,Pn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},xs=new ui,Em=new Bt(.5,.5),fo=new F,Yi=class{constructor(t=new Jn,e=new Jn,n=new Jn,s=new Jn,r=new Jn,a=new Jn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],m=r[7],g=r[8],y=r[9],x=r[10],p=r[11],v=r[12],w=r[13],M=r[14],b=r[15];if(s[0].setComponents(c-a,m-h,p-g,b-v).normalize(),s[1].setComponents(c+a,m+h,p+g,b+v).normalize(),s[2].setComponents(c+o,m+d,p+y,b+w).normalize(),s[3].setComponents(c-o,m-d,p-y,b-w).normalize(),n)s[4].setComponents(l,u,x,M).normalize(),s[5].setComponents(c-l,m-u,p-x,b-M).normalize();else if(s[4].setComponents(c-l,m-u,p-x,b-M).normalize(),e===Fn)s[5].setComponents(c+l,m+u,p+x,b+M).normalize();else if(e===Qs)s[5].setComponents(l,u,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(t){xs.center.set(0,0,0);let e=Em.distanceTo(t.center);return xs.radius=.7071067811865476+e,xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(fo.x=s.normal.x>0?t.max.x:t.min.x,fo.y=s.normal.y>0?t.max.y:t.min.y,fo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fd=new de,Fo=class i{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];fd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Yi),n[s].setFromProjectionMatrix(fd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Yi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var rr=class extends Kn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Oo=new F,Bo=new F,pd=new de,Ur=new ir,po=new ui,Zc=new F,md=new F,zo=class extends je{constructor(t=new Fe,e=new rr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Oo.fromBufferAttribute(e,s-1),Bo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Oo.distanceTo(Bo);t.setAttribute("lineDistance",new Qt(n,1))}else qt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(s),po.radius+=r,t.ray.intersectsSphere(po)===!1)return;pd.copy(s).invert(),Ur.copy(t.ray).applyMatrix4(pd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let m=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=m,x=g-1;y<x;y+=c){let p=h.getX(y),v=h.getX(y+1),w=mo(this,t,Ur,l,p,v,y);w&&e.push(w)}if(this.isLineLoop){let y=h.getX(g-1),x=h.getX(m),p=mo(this,t,Ur,l,y,x,g-1);p&&e.push(p)}}else{let m=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let y=m,x=g-1;y<x;y+=c){let p=mo(this,t,Ur,l,y,y+1,y);p&&e.push(p)}if(this.isLineLoop){let y=mo(this,t,Ur,l,g-1,m,g-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function mo(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Oo.fromBufferAttribute(o,s),Bo.fromBufferAttribute(o,r),e.distanceSqToSegment(Oo,Bo,Zc,md)>n)return;Zc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Zc);if(!(c<t.near||c>t.far))return{distance:c,point:md.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var gd=new F,xd=new F,jr=class extends zo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)gd.fromBufferAttribute(e,s),xd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+gd.distanceTo(xd);t.setAttribute("lineDistance",new Qt(n,1))}else qt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ar=class extends Kn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_d=new de,sh=new ir,go=new ui,xo=new F,Qr=class extends je{constructor(t=new Fe,e=new ar){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(s),go.radius+=r,t.ray.intersectsSphere(go)===!1)return;_d.copy(s).invert(),sh.copy(t.ray).applyMatrix4(_d);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let g=u,y=m;g<y;g++){let x=c.getX(g);xo.fromBufferAttribute(d,x),vd(xo,x,l,s,t,e,this)}}else{let u=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let g=u,y=m;g<y;g++)xo.fromBufferAttribute(d,g),vd(xo,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function vd(i,t,e,n,s,r,a){let o=sh.distanceSqToPoint(i);if(o<e){let l=new F;sh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ta=class extends gn{constructor(t=[],e=Fi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bn=class extends gn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pi=class extends gn{constructor(t,e,n=jn,s,r,a,o=Oe,l=Oe,c,h=li,d=1){if(h!==li&&h!==mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new er(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ea=class extends Pi{constructor(t,e=jn,n=Fi,s,r,a=Oe,o=Oe,l,c=li){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},na=class extends gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ke=class i extends Fe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,m=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(d,2));function g(y,x,p,v,w,M,b,_,f,S,L){let T=M/f,N=b/S,D=M/2,I=b/2,O=_/2,V=f+1,Q=S+1,$=0,lt=0,q=new F;for(let z=0;z<Q;z++){let wt=z*N-I;for(let Ct=0;Ct<V;Ct++){let Yt=Ct*T-D;q[y]=Yt*v,q[x]=wt*w,q[p]=O,c.push(q.x,q.y,q.z),q[y]=0,q[x]=0,q[p]=_>0?1:-1,h.push(q.x,q.y,q.z),d.push(Ct/f),d.push(1-z/S),$+=1}}for(let z=0;z<S;z++)for(let wt=0;wt<f;wt++){let Ct=u+wt+V*z,Yt=u+wt+V*(z+1),et=u+(wt+1)+V*(z+1),Mt=u+(wt+1)+V*z;l.push(Ct,Yt,Mt),l.push(Yt,et,Mt),lt+=6}o.addGroup(m,lt,L),m+=lt,u+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ia=class i extends Fe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new F,h=new Bt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let m=n+d/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(o,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xn=class i extends Fe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],m=[],g=0,y=[],x=n/2,p=0;v(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Qt(d,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(m,2));function v(){let M=new F,b=new F,_=0,f=(e-t)/n;for(let S=0;S<=r;S++){let L=[],T=S/r,N=T*(e-t)+t;for(let D=0;D<=s;D++){let I=D/s,O=I*l+o,V=Math.sin(O),Q=Math.cos(O);b.x=N*V,b.y=-T*n+x,b.z=N*Q,d.push(b.x,b.y,b.z),M.set(V,f,Q).normalize(),u.push(M.x,M.y,M.z),m.push(I,1-T),L.push(g++)}y.push(L)}for(let S=0;S<s;S++)for(let L=0;L<r;L++){let T=y[L][S],N=y[L+1][S],D=y[L+1][S+1],I=y[L][S+1];(t>0||L!==0)&&(h.push(T,N,I),_+=3),(e>0||L!==r-1)&&(h.push(N,D,I),_+=3)}c.addGroup(p,_,0),p+=_}function w(M){let b=g,_=new Bt,f=new F,S=0,L=M===!0?t:e,T=M===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,x*T,0),u.push(0,T,0),m.push(.5,.5),g++;let N=g;for(let D=0;D<=s;D++){let O=D/s*l+o,V=Math.cos(O),Q=Math.sin(O);f.x=L*Q,f.y=x*T,f.z=L*V,d.push(f.x,f.y,f.z),u.push(0,T,0),_.x=V*.5+.5,_.y=Q*.5*T+.5,m.push(_.x,_.y),g++}for(let D=0;D<s;D++){let I=b+D,O=N+D;M===!0?h.push(O,O+1,I):h.push(O+1,O,I),S+=3}c.addGroup(p,S,M===!0?1:2),p+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Li=class i extends xn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},sa=class i extends Fe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let w=new F,M=new F,b=new F;for(let _=0;_<e.length;_+=3)m(e[_+0],w),m(e[_+1],M),m(e[_+2],b),l(w,M,b,v)}function l(v,w,M,b){let _=b+1,f=[];for(let S=0;S<=_;S++){f[S]=[];let L=v.clone().lerp(M,S/_),T=w.clone().lerp(M,S/_),N=_-S;for(let D=0;D<=N;D++)D===0&&S===_?f[S][D]=L:f[S][D]=L.clone().lerp(T,D/N)}for(let S=0;S<_;S++)for(let L=0;L<2*(_-S)-1;L++){let T=Math.floor(L/2);L%2===0?(u(f[S][T+1]),u(f[S+1][T]),u(f[S][T])):(u(f[S][T+1]),u(f[S+1][T+1]),u(f[S+1][T]))}}function c(v){let w=new F;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(v),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function h(){let v=new F;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];let M=x(v)/2/Math.PI+.5,b=p(v)/Math.PI+.5;a.push(M,1-b)}g(),d()}function d(){for(let v=0;v<a.length;v+=6){let w=a[v+0],M=a[v+2],b=a[v+4],_=Math.max(w,M,b),f=Math.min(w,M,b);_>.9&&f<.1&&(w<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),b<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function m(v,w){let M=v*3;w.x=t[M+0],w.y=t[M+1],w.z=t[M+2]}function g(){let v=new F,w=new F,M=new F,b=new F,_=new Bt,f=new Bt,S=new Bt;for(let L=0,T=0;L<r.length;L+=9,T+=6){v.set(r[L+0],r[L+1],r[L+2]),w.set(r[L+3],r[L+4],r[L+5]),M.set(r[L+6],r[L+7],r[L+8]),_.set(a[T+0],a[T+1]),f.set(a[T+2],a[T+3]),S.set(a[T+4],a[T+5]),b.copy(v).add(w).add(M).divideScalar(3);let N=x(b);y(_,T+0,v,N),y(f,T+2,w,N),y(S,T+4,M,N)}}function y(v,w,M,b){b<0&&v.x===1&&(a[w]=v.x-1),M.x===0&&M.z===0&&(a[w]=b/2/Math.PI+.5)}function x(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},ra=class i extends sa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,m=(a-h)/u;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Bt:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new de;for(let m=0;m<=t;m++){let g=m/t;s[m]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(oe(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,g))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(oe(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},aa=class extends zn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Bt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,m=c-this.aY;l=u*h-m*d+this.aX,c=u*d+m*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ko=class extends aa{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Nh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,m*=h,s(a,o,u,m)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var yd=new F,Md=new F,Jc=new Nh,Kc=new Nh,jc=new Nh,Di=class extends zn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Md.subVectors(s[0],s[1]).add(s[0]),c=Md);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(yd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=yd),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),m),y=Math.pow(d.distanceToSquared(u),m),x=Math.pow(u.distanceToSquared(h),m);y<1e-4&&(y=1),g<1e-4&&(g=y),x<1e-4&&(x=y),Jc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,y,x),Kc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,y,x),jc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,y,x)}else this.curveType==="catmullrom"&&(Jc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Kc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),jc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Jc.calc(l),Kc.calc(l),jc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Sd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function wm(i,t){let e=1-i;return e*e*t}function Tm(i,t){return 2*(1-i)*i*t}function Am(i,t){return i*i*t}function Fr(i,t,e,n){return wm(i,t)+Tm(i,e)+Am(i,n)}function Rm(i,t){let e=1-i;return e*e*e*t}function Cm(i,t){let e=1-i;return 3*e*e*i*t}function Im(i,t){return 3*(1-i)*i*i*t}function Pm(i,t){return i*i*i*t}function Or(i,t,e,n,s){return Rm(i,t)+Cm(i,e)+Im(i,n)+Pm(i,s)}var Go=class extends zn{constructor(t=new Bt,e=new Bt,n=new Bt,s=new Bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Bt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Or(t,s.x,r.x,a.x,o.x),Or(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ho=class extends zn{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Or(t,s.x,r.x,a.x,o.x),Or(t,s.y,r.y,a.y,o.y),Or(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vo=class extends zn{constructor(t=new Bt,e=new Bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wo=class extends zn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xo=class extends zn{constructor(t=new Bt,e=new Bt,n=new Bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Bt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Fr(t,s.x,r.x,a.x),Fr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oa=class extends zn{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Fr(t,s.x,r.x,a.x),Fr(t,s.y,r.y,a.y),Fr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qo=class extends zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Bt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Sd(o,l.x,c.x,h.x,d.x),Sd(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Bt().fromArray(s))}return this}},Lm=Object.freeze({__proto__:null,ArcCurve:ko,CatmullRomCurve3:Di,CubicBezierCurve:Go,CubicBezierCurve3:Ho,EllipseCurve:aa,LineCurve:Vo,LineCurve3:Wo,QuadraticBezierCurve:Xo,QuadraticBezierCurve3:oa,SplineCurve:qo});var Ni=class i extends sa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var di=class i extends Fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,m=[],g=[],y=[],x=[];for(let p=0;p<h;p++){let v=p*u-a;for(let w=0;w<c;w++){let M=w*d-r;g.push(M,-v,0),y.push(0,0,1),x.push(w/o),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let w=v+c*p,M=v+c*(p+1),b=v+1+c*(p+1),_=v+1+c*p;m.push(w,M,_),m.push(M,b,_)}this.setIndex(m),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(y,3)),this.setAttribute("uv",new Qt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var _s=class i extends Fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new F,u=new F,m=[],g=[],y=[],x=[];for(let p=0;p<=n;p++){let v=[],w=p/n,M=a+w*o,b=t*Math.cos(M),_=Math.sqrt(t*t-b*b),f=0;p===0&&a===0?f=.5/e:p===n&&l===Math.PI&&(f=-.5/e);for(let S=0;S<=e;S++){let L=S/e,T=s+L*r;d.x=-_*Math.cos(T),d.y=b,d.z=_*Math.sin(T),g.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),x.push(L+f,1-w),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let w=h[p][v+1],M=h[p][v],b=h[p+1][v],_=h[p+1][v+1];(p!==0||a>0)&&m.push(w,M,_),(p!==n-1||l<Math.PI)&&m.push(M,b,_)}this.setIndex(m),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(y,3)),this.setAttribute("uv",new Qt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var la=class i extends Fe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new F,m=new F,g=new F;for(let y=0;y<=n;y++){let x=a+y/n*o;for(let p=0;p<=s;p++){let v=p/s*r;m.x=(t+e*Math.cos(x))*Math.cos(v),m.y=(t+e*Math.cos(x))*Math.sin(v),m.z=e*Math.sin(x),c.push(m.x,m.y,m.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),g.subVectors(m,u).normalize(),h.push(g.x,g.y,g.z),d.push(p/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let x=1;x<=s;x++){let p=(s+1)*y+x-1,v=(s+1)*(y-1)+x-1,w=(s+1)*(y-1)+x,M=(s+1)*y+x;l.push(p,v,M),l.push(v,w,M)}this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var vs=class i extends Fe{constructor(t=new oa(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new Bt,h=new F,d=[],u=[],m=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new Qt(d,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(m,2));function y(){for(let w=0;w<e;w++)x(w);x(r===!1?e:0),v(),p()}function x(w){h=t.getPointAt(w/e,h);let M=a.normals[w],b=a.binormals[w];for(let _=0;_<=s;_++){let f=_/s*Math.PI*2,S=Math.sin(f),L=-Math.cos(f);l.x=L*M.x+S*b.x,l.y=L*M.y+S*b.y,l.z=L*M.z+S*b.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function p(){for(let w=1;w<=e;w++)for(let M=1;M<=s;M++){let b=(s+1)*(w-1)+(M-1),_=(s+1)*w+(M-1),f=(s+1)*w+M,S=(s+1)*(w-1)+M;g.push(b,_,S),g.push(_,f,S)}}function v(){for(let w=0;w<=e;w++)for(let M=0;M<=s;M++)c.x=w/e,c.y=M/s,m.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Lm[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ts(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(bd(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(bd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function dn(i){let t={};for(let e=0;e<i.length;e++){let n=Ts(i[e]);for(let s in n)t[s]=n[s]}return t}function bd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Dm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Uh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var mf={clone:Ts,merge:dn},Nm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fi=class extends Kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nm,this.fragmentShader=Um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ts(t.uniforms),this.uniformsGroups=Dm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new $t().setHex(s.value);break;case"v2":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Le().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new de().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Yo=class extends fi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ca=class extends Kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ui=class extends Kn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=ol,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},$o=class extends Kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zo=class extends Kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ys(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function _o(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var $i=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Jo=class extends $i{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eh,endingEnd:eh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case nh:r=t,o=2*e-n;break;case ih:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nh:a=t,l=2*n-e;break;case ih:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,m=this._weightNext,g=(n-e)/(s-e),y=g*g,x=y*g,p=-u*x+2*u*y-u*g,v=(1+u)*x+(-1.5-2*u)*y+(-.5+u)*g+1,w=(-1-m)*x+(1.5+m)*y+.5*g,M=m*x-m*y;for(let b=0;b!==o;++b)r[b]=p*a[h+b]+v*a[c+b]+w*a[l+b]+M*a[d+b];return r}},Ko=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},jo=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Qo=class extends $i{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-e)/(s-e),y=1-g;for(let x=0;x!==o;++x)r[x]=a[c+x]*y+a[l+x]*g;return r}let u=o*2,m=t-1;for(let g=0;g!==o;++g){let y=a[c+g],x=a[l+g],p=m*u+g*2,v=d[p],w=d[p+1],M=t*u+g*2,b=h[M],_=h[M+1],f=Om(n,e,v,b,s);r[g]=gf(f,y,w,_,x)}return r}};function gf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Fm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Om(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=gf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Fm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var In=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ys(e,this.TimeBufferType),this.values=Ys(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ys(t.times,Array),values:Ys(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),_o(t.settings)&&(n.settings={inTangents:Ys(t.settings.inTangents,Array),outTangents:Ys(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Qo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Br:e=this.InterpolantFactoryMethodDiscrete;break;case Lo:e=this.InterpolantFactoryMethodLinear;break;case So:e=this.InterpolantFactoryMethodSmooth;break;case th:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Br;case this.InterpolantFactoryMethodLinear:return Lo;case this.InterpolantFactoryMethodSmooth:return So;case this.InterpolantFactoryMethodBezier:return th}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;_o(this.settings)&&(Ed(this.settings.inTangents,t),Ed(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;_o(this.settings)&&(wd(this.settings.inTangents,t),wd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&em(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===So,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,m=d+n;for(let g=0;g!==n;++g){let y=e[d+g];if(y!==e[u+g]||y!==e[m+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let m=0;m!==n;++m)e[u+m]=e[d+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,_o(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ed(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function wd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Lo;var Zi=class extends In{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Br;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};tl.prototype.ValueTypeName="color";var el=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};el.prototype.ValueTypeName="number";var nl=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Sn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ha=class extends In{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new nl(this.times,this.values,this.getValueSize(),t)}};ha.prototype.ValueTypeName="quaternion";ha.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends In{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Br;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};il.prototype.ValueTypeName="vector";var sl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let m=c[d],g=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xf=new sl,rl=class{constructor(t){this.manager=t!==void 0?t:xf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};rl.DEFAULT_MATERIAL_NAME="__DEFAULT";var or=class extends je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ys=class extends or{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Qc=new de,Td=new F,Ad=new F,ua=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yi,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Td.setFromMatrixPosition(t.matrixWorld),e.position.copy(Td),Ad.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ad),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Qc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Qc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Qs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Qc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},vo=new F,yo=new Sn,ri=new F,da=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(vo,yo,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,yo,ri.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(vo,yo,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,yo,ri.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},qi=new F,Rd=new Bt,Cd=new Bt,un=class extends da{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Hr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Tc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Hr*2*Math.atan(Math.tan(Tc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qi.x,qi.y).multiplyScalar(-t/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-t/qi.z)}getViewSize(t,e){return this.getViewBounds(t,Rd,Cd),e.subVectors(Cd,Rd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Tc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},rh=class extends ua{constructor(){super(new un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Hr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},fa=class extends or{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new rh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var pa=class extends da{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ah=class extends ua{constructor(){super(new pa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ki=class extends or{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new ah}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var $s=-90,Zs=1,lr=class extends je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un($s,Zs,t,e);s.layers=this.layers,this.add(s);let r=new un($s,Zs,t,e);r.layers=this.layers,this.add(r);let a=new un($s,Zs,t,e);a.layers=this.layers,this.add(a);let o=new un($s,Zs,t,e);o.layers=this.layers,this.add(o);let l=new un($s,Zs,t,e);l.layers=this.layers,this.add(l);let c=new un($s,Zs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},al=class extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Fh="\\[\\]\\.:\\/",Bm=new RegExp("["+Fh+"]","g"),Oh="[^"+Fh+"]",zm="[^"+Fh.replace("\\.","")+"]",km=/((?:WC+[\/:])*)/.source.replace("WC",Oh),Gm=/(WCOD+)?/.source.replace("WCOD",zm),Hm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oh),Vm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oh),Wm=new RegExp("^"+km+Gm+Hm+Vm+"$"),Xm=["material","materials","bones","map"],Mo=["__proto__","constructor","prototype"],oh=class{constructor(t,e,n){let s=n||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Bm,"")}static parseTrackName(t){let e=Wm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Xm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Mo.includes(n)||Mo.includes(e.objectIndex)||Mo.includes(s)||Mo.includes(r)){Zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=oh;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ry=new Float32Array(1);var lh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Bh(i,t,e,n){let s=qm(n);switch(e){case Th:return i*t;case dl:return i*t/s.components*s.byteLength;case fl:return i*t/s.components*s.byteLength;case ts:return i*t*2/s.components*s.byteLength;case pl:return i*t*2/s.components*s.byteLength;case Ah:return i*t*3/s.components*s.byteLength;case ti:return i*t*4/s.components*s.byteLength;case ml:return i*t*4/s.components*s.byteLength;case va:case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ma:case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:case vl:return Math.max(i,16)*Math.max(t,8)/4;case gl:case _l:return Math.max(i,8)*Math.max(t,8)/2;case yl:case Ml:case bl:case El:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sl:case ba:case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case kl:case Gl:case Hl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Vl:case Wl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ea:case Xl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qm(i){switch(i){case bn:case Sh:return{byteLength:1,components:1};case ur:case bh:case Qn:return{byteLength:2,components:1};case hl:case ul:return{byteLength:2,components:4};case jn:case cl:case Pn:return{byteLength:4,components:1};case Eh:case wh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function zf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function $m(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let m=0;for(let g=1;g<u.length;g++){let y=u[m],x=u[g];x.start<=y.start+y.count+1?y.count=Math.max(y.count,x.start+x.count-y.start):(++m,u[m]=x)}u.length=m+1;for(let g=0,y=u.length;g<y;g++){let x=u[g];i.bufferSubData(h,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Zm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jm=`#ifdef USE_ALPHAHASH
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
#endif`,Km=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,t0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,e0=`#ifdef USE_AOMAP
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
#endif`,n0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,i0=`#ifdef USE_BATCHING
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
#endif`,s0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,r0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,o0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,l0=`#ifdef USE_IRIDESCENCE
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
#endif`,c0=`#ifdef USE_BUMPMAP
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
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,p0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,m0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,g0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,x0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_0=`#define PI 3.141592653589793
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
} // validated`,v0=`vec3 transformedNormal = objectNormal;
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
#endif`,y0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,M0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,b0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,E0="gl_FragColor = linearToOutputTexel( gl_FragColor );",w0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,T0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,R0=`#ifdef USE_ENVMAP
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
#endif`,C0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,I0=`#ifdef USE_ENVMAP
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
#endif`,P0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,L0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,D0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,N0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,U0=`#ifdef USE_GRADIENTMAP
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
}`,F0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,O0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,B0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,z0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,k0=`#ifdef USE_ANISOTROPY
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
#endif`,G0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,V0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,W0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,X0=`PhysicalMaterial material;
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
#endif`,q0=`uniform sampler2D dfgLUT;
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
}`,Y0=`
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
#endif`,$0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Z0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,J0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,K0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,j0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ng=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sg=`#if defined( USE_POINTS_UV )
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
#endif`,rg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ag=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lg=`#if defined( USE_MORPHCOLORS )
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
#endif`,cg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hg=`#ifdef USE_MORPHTARGETS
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
#endif`,ug=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xg=`#ifdef USE_NORMALMAP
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
#endif`,_g=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Eg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ag=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dg=`float getShadowMask() {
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
}`,Ng=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ug=`#ifdef USE_SKINNING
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
#endif`,Fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Og=`#ifdef USE_SKINNING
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
#endif`,Bg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hg=`#ifdef USE_TRANSMISSION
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
#endif`,Vg=`#ifdef USE_TRANSMISSION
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$g=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zg=`uniform sampler2D t2D;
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kg=`uniform float backgroundBlurriness;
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
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tx=`#include <common>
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
}`,ex=`#if DEPTH_PACKING == 3200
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
}`,nx=`#define DISTANCE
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
}`,ix=`#define DISTANCE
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
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ax=`uniform float scale;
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
}`,ox=`uniform vec3 diffuse;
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
}`,lx=`#include <common>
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
}`,cx=`uniform vec3 diffuse;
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
}`,hx=`#define LAMBERT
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
}`,ux=`#define LAMBERT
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
}`,dx=`#define MATCAP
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
}`,fx=`#define MATCAP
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
}`,px=`#define NORMAL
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
}`,mx=`#define NORMAL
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
}`,gx=`#define PHONG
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
}`,xx=`#define PHONG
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
}`,_x=`#define STANDARD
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
}`,vx=`#define STANDARD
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
}`,yx=`#define TOON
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
}`,Mx=`#define TOON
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
}`,Sx=`uniform float size;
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
}`,bx=`uniform vec3 diffuse;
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
}`,Ex=`#include <common>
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
}`,wx=`uniform vec3 color;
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
}`,Tx=`uniform float rotation;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:Zm,alphahash_pars_fragment:Jm,alphamap_fragment:Km,alphamap_pars_fragment:jm,alphatest_fragment:Qm,alphatest_pars_fragment:t0,aomap_fragment:e0,aomap_pars_fragment:n0,batching_pars_vertex:i0,batching_vertex:s0,begin_vertex:r0,beginnormal_vertex:a0,bsdfs:o0,iridescence_fragment:l0,bumpmap_pars_fragment:c0,clipping_planes_fragment:h0,clipping_planes_pars_fragment:u0,clipping_planes_pars_vertex:d0,clipping_planes_vertex:f0,color_fragment:p0,color_pars_fragment:m0,color_pars_vertex:g0,color_vertex:x0,common:_0,defaultnormal_vertex:v0,displacementmap_pars_vertex:y0,displacementmap_vertex:M0,emissivemap_fragment:S0,emissivemap_pars_fragment:b0,colorspace_fragment:E0,colorspace_pars_fragment:w0,envmap_fragment:T0,envmap_common_pars_fragment:A0,envmap_pars_fragment:R0,envmap_pars_vertex:C0,envmap_physical_pars_fragment:k0,envmap_vertex:I0,fog_vertex:P0,fog_pars_vertex:L0,fog_fragment:D0,fog_pars_fragment:N0,gradientmap_pars_fragment:U0,lightmap_pars_fragment:F0,lights_lambert_fragment:O0,lights_lambert_pars_fragment:B0,lights_pars_begin:z0,lights_toon_fragment:G0,lights_toon_pars_fragment:H0,lights_phong_fragment:V0,lights_phong_pars_fragment:W0,lights_physical_fragment:X0,lights_physical_pars_fragment:q0,lights_fragment_begin:Y0,lights_fragment_maps:$0,lights_fragment_end:Z0,lightprobes_pars_fragment:J0,logdepthbuf_fragment:K0,logdepthbuf_pars_fragment:j0,logdepthbuf_pars_vertex:Q0,logdepthbuf_vertex:tg,map_fragment:eg,map_pars_fragment:ng,map_particle_fragment:ig,map_particle_pars_fragment:sg,metalnessmap_fragment:rg,metalnessmap_pars_fragment:ag,morphinstance_vertex:og,morphcolor_vertex:lg,morphnormal_vertex:cg,morphtarget_pars_vertex:hg,morphtarget_vertex:ug,normal_fragment_begin:dg,normal_fragment_maps:fg,normal_pars_fragment:pg,normal_pars_vertex:mg,normal_vertex:gg,normalmap_pars_fragment:xg,clearcoat_normal_fragment_begin:_g,clearcoat_normal_fragment_maps:vg,clearcoat_pars_fragment:yg,iridescence_pars_fragment:Mg,opaque_fragment:Sg,packing:bg,premultiplied_alpha_fragment:Eg,project_vertex:wg,dithering_fragment:Tg,dithering_pars_fragment:Ag,roughnessmap_fragment:Rg,roughnessmap_pars_fragment:Cg,shadowmap_pars_fragment:Ig,shadowmap_pars_vertex:Pg,shadowmap_vertex:Lg,shadowmask_pars_fragment:Dg,skinbase_vertex:Ng,skinning_pars_vertex:Ug,skinning_vertex:Fg,skinnormal_vertex:Og,specularmap_fragment:Bg,specularmap_pars_fragment:zg,tonemapping_fragment:kg,tonemapping_pars_fragment:Gg,transmission_fragment:Hg,transmission_pars_fragment:Vg,uv_pars_fragment:Wg,uv_pars_vertex:Xg,uv_vertex:qg,worldpos_vertex:Yg,background_vert:$g,background_frag:Zg,backgroundCube_vert:Jg,backgroundCube_frag:Kg,cube_vert:jg,cube_frag:Qg,depth_vert:tx,depth_frag:ex,distance_vert:nx,distance_frag:ix,equirect_vert:sx,equirect_frag:rx,linedashed_vert:ax,linedashed_frag:ox,meshbasic_vert:lx,meshbasic_frag:cx,meshlambert_vert:hx,meshlambert_frag:ux,meshmatcap_vert:dx,meshmatcap_frag:fx,meshnormal_vert:px,meshnormal_frag:mx,meshphong_vert:gx,meshphong_frag:xx,meshphysical_vert:_x,meshphysical_frag:vx,meshtoon_vert:yx,meshtoon_frag:Mx,points_vert:Sx,points_frag:bx,shadow_vert:Ex,shadow_frag:wx,sprite_vert:Tx,sprite_frag:Ax},Ca=class extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ta(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ke(5,5,5),r=new fi({name:"CubemapFromEquirect",uniforms:Ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:Ss});r.uniforms.tEquirect.value=e;let a=new Re(s,r),o=e.minFilter;return e.minFilter===Es&&(e.minFilter=mn),new lr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Zl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new lr(1,10,null),this._boxMesh=new Re(new ke(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Fi||t.mapping===Qi?(this._cubemapMaterial===null&&(this._cubemapMaterial=vf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_f(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_f(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Jl(i,t,e){return new Ca(i,{minFilter:Es,generateMipmaps:t,type:Qn,colorSpace:zr,depthBuffer:e})}function pr(i,t,e){return new fi({name:i,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:Ye,blending:Ss,depthTest:!1,depthWrite:!1})}function _f(i){return pr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vf(i){return pr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Rx=256,yf=256,Cx=512,Gh=class{constructor(t){this._cubeMapGenerator=new Zl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ql(6/r),16),Rx),o=Math.min(2*a,yf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Jl(a,!1,!1),n.texture.minFilter=mn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ix());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Fi||t.mapping===Qi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ql(s),yf),Cx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Jl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Ix(){return pr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Pt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},xi={basic:{uniforms:dn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:dn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:dn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:dn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:dn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new $t(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:dn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:dn([Pt.points,Pt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:dn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:dn([Pt.common,Pt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:dn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:dn([Pt.sprite,Pt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:dn([Pt.common,Pt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:dn([Pt.lights,Pt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};xi.physical={uniforms:dn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var Yl={r:0,b:0,g:0},Px=new de,kf=new Kt;kf.set(-1,0,0,0,1,0,0,0,1);function Lx(i,t,e,n,s,r){let a=new $t(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,m=new WeakMap,g=null;function y(b){let _=b.isScene===!0?b.background:null;if(_&&_.isTexture){let f=_.mapping;(f===Fi||f===Qi||f===xa||f===_a)&&b.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=x(b):_=t.get(_)}return _}function x(b){let _=b.background,f=m.get(b);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},m.set(b,f));let S=b.backgroundBlurriness;if(f.texture!==_||f.version!==_.pmremVersion||f.blurriness!==S){let L=_.image;if(!(L&&(_.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;g===null&&(g=new Gh(i)),f.renderTarget=g.fromTexture(_,S,f.renderTarget),f.texture!==_&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),_.addEventListener("dispose",f.onTextureDispose),f.texture=_),f.version=_.pmremVersion,f.blurriness=S}return f.renderTarget.texture}function p(b){let _=!1,f=y(b);f===null?w(a,o):f&&f.isColor&&(w(f,1),_=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(b,_){let f=y(_);f&&f.isCubeTexture?(c===void 0&&(c=new Re(new ke(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:Ts(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,L,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Px.makeRotationFromEuler(_.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(kf),c.material.toneMapped=he.getTransfer(f.colorSpace)!==Me,(h!==f||d!==f.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=f,d=f.version,u=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new Re(new di(2,2),new fi({name:"BackgroundMaterial",uniforms:Ts(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=he.getTransfer(f.colorSpace)!==Me,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(h!==f||d!==f.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=f,d=f.version,u=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function w(b,_){b.getRGB(Yl,Uh(i)),e.buffers.color.setClear(Yl.r,Yl.g,Yl.b,_,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),o=_,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,w(a,o)},render:p,addToRenderList:v,dispose:M}}function Dx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(N,D,I,O,V){let Q=!1,$=d(N,O,I,D);r!==$&&(r=$,c(r.object)),Q=m(N,O,I,V),Q&&g(N,O,I,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,M(N,D,I,O),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function d(N,D,I,O){let V=O.wireframe===!0,Q=n[D.id];Q===void 0&&(Q={},n[D.id]=Q);let $=N.isInstancedMesh===!0?N.id:0,lt=Q[$];lt===void 0&&(lt={},Q[$]=lt);let q=lt[I.id];q===void 0&&(q={},lt[I.id]=q);let z=q[V];return z===void 0&&(z=u(l()),q[V]=z),z}function u(N){let D=[],I=[],O=[];for(let V=0;V<e;V++)D[V]=0,I[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:I,attributeDivisors:O,object:N,attributes:{},index:null}}function m(N,D,I,O){let V=r.attributes,Q=D.attributes,$=0,lt=I.getAttributes();for(let q in lt)if(lt[q].location>=0){let wt=V[q],Ct=Q[q];if(Ct===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(Ct=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(Ct=N.instanceColor)),wt===void 0||wt.attribute!==Ct||Ct&&wt.data!==Ct.data)return!0;$++}return r.attributesNum!==$||r.index!==O}function g(N,D,I,O){let V={},Q=D.attributes,$=0,lt=I.getAttributes();for(let q in lt)if(lt[q].location>=0){let wt=Q[q];wt===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(wt=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(wt=N.instanceColor));let Ct={};Ct.attribute=wt,wt&&wt.data&&(Ct.data=wt.data),V[q]=Ct,$++}r.attributes=V,r.attributesNum=$,r.index=O}function y(){let N=r.newAttributes;for(let D=0,I=N.length;D<I;D++)N[D]=0}function x(N){p(N,0)}function p(N,D){let I=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;I[N]=1,O[N]===0&&(i.enableVertexAttribArray(N),O[N]=1),V[N]!==D&&(i.vertexAttribDivisor(N,D),V[N]=D)}function v(){let N=r.newAttributes,D=r.enabledAttributes;for(let I=0,O=D.length;I<O;I++)D[I]!==N[I]&&(i.disableVertexAttribArray(I),D[I]=0)}function w(N,D,I,O,V,Q,$){$===!0?i.vertexAttribIPointer(N,D,I,V,Q):i.vertexAttribPointer(N,D,I,O,V,Q)}function M(N,D,I,O){y();let V=O.attributes,Q=I.getAttributes(),$=D.defaultAttributeValues;for(let lt in Q){let q=Q[lt];if(q.location>=0){let z=V[lt];if(z===void 0&&(lt==="instanceMatrix"&&N.instanceMatrix&&(z=N.instanceMatrix),lt==="instanceColor"&&N.instanceColor&&(z=N.instanceColor)),z!==void 0){let wt=z.normalized,Ct=z.itemSize,Yt=t.get(z);if(Yt===void 0)continue;let et=Yt.buffer,Mt=Yt.type,Dt=Yt.bytesPerElement,Ht=Mt===i.INT||Mt===i.UNSIGNED_INT||z.gpuType===cl;if(z.isInterleavedBufferAttribute){let bt=z.data,Xt=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,De=z.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let zt=0;zt<q.locationSize;zt++)p(q.location+zt,bt.meshPerAttribute);N.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let zt=0;zt<q.locationSize;zt++)x(q.location+zt);i.bindBuffer(i.ARRAY_BUFFER,et);for(let zt=0;zt<q.locationSize;zt++)w(q.location+zt,Ct/q.locationSize,Mt,wt,Xt*Dt,(De+Ct/q.locationSize*zt)*Dt,Ht)}else{if(z.isInstancedBufferAttribute){for(let bt=0;bt<q.locationSize;bt++)p(q.location+bt,z.meshPerAttribute);N.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let bt=0;bt<q.locationSize;bt++)x(q.location+bt);i.bindBuffer(i.ARRAY_BUFFER,et);for(let bt=0;bt<q.locationSize;bt++)w(q.location+bt,Ct/q.locationSize,Mt,wt,Ct*Dt,Ct/q.locationSize*bt*Dt,Ht)}}else if($!==void 0){let wt=$[lt];if(wt!==void 0)switch(wt.length){case 2:i.vertexAttrib2fv(q.location,wt);break;case 3:i.vertexAttrib3fv(q.location,wt);break;case 4:i.vertexAttrib4fv(q.location,wt);break;default:i.vertexAttrib1fv(q.location,wt)}}}}v()}function b(){L();for(let N in n){let D=n[N];for(let I in D){let O=D[I];for(let V in O){let Q=O[V];for(let $ in Q)h(Q[$].object),delete Q[$];delete O[V]}}delete n[N]}}function _(N){if(n[N.id]===void 0)return;let D=n[N.id];for(let I in D){let O=D[I];for(let V in O){let Q=O[V];for(let $ in Q)h(Q[$].object),delete Q[$];delete O[V]}}delete n[N.id]}function f(N){for(let D in n){let I=n[D];for(let O in I){let V=I[O];if(V[N.id]===void 0)continue;let Q=V[N.id];for(let $ in Q)h(Q[$].object),delete Q[$];delete V[N.id]}}}function S(N){for(let D in n){let I=n[D],O=N.isInstancedMesh===!0?N.id:0,V=I[O];if(V!==void 0){for(let Q in V){let $=V[Q];for(let lt in $)h($[lt].object),delete $[lt];delete V[Q]}delete I[O],Object.keys(I).length===0&&delete n[D]}}}function L(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:_,releaseStatesOfObject:S,releaseStatesOfProgram:f,initAttributes:y,enableAttribute:x,disableUnusedAttributes:v}}function Nx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ux(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==ti&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let S=f===Qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==bn&&f!==Pn&&!S&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:M,maxSamples:b,samples:_}}function Fx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Jn,o=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||n!==0||s;return s=u,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,m){let g=d.clippingPlanes,y=d.clipIntersection,x=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!x)r?h(null):c();else{let v=r?0:n,w=v*4,M=p.clippingState||null;l.value=M,M=h(g,u,w,m);for(let b=0;b!==w;++b)M[b]=e[b];p.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,m,g){let y=d!==null?d.length:0,x=null;if(y!==0){if(x=l.value,g!==!0||x===null){let p=m+y*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(x===null||x.length<p)&&(x=new Float32Array(p));for(let w=0,M=m;w!==y;++w,M+=4)a.copy(d[w]).applyMatrix4(v,o),a.normal.toArray(x,M),x[M+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,x}}var Mf=256,Ox=3,Bx=20,Gf=256,Hf=16,zx=3,kx=new F,Gx=new $t,fr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Zl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=kx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,g=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Gx));let x=new lr(n,s,h);return x.position.copy(o),x.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=g,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Mf,ql(t))}_fromTexture(t,e){t.mapping===Fi||t.mapping===Qi?this._setSize(t.image.length===0?Mf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Jl(t,!1,!1),n=Math.log2(t)-Ox;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Jl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Hx(),this._integrationMaterial=Vx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Hf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-zx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Gf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Wx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Hx(){return pr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gf}u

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
	`)}function Vx(){return pr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hf}},`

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
	`)}function Wx(){return pr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Bx}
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
	`)}function Xx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===xa||m===_a)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let y=new Ca(g.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,g=m===xa||m===_a,y=m===Fi||m===Qi;if(g||y){let x=e.get(u),p=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new fr(i)),x=g?n.fromEquirectangular(u,x):n.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),x.texture;if(x!==void 0)return x.texture;{let v=u.image;return g&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new fr(i)),x=g?n.fromEquirectangular(u):n.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),u.addEventListener("dispose",h),x.texture):null}}}return u}function o(u,m){return m===xa?u.mapping=Fi:m===_a&&(u.mapping=Qi),u}function l(u){let m=0,g=6;for(let y=0;y<g;y++)u[y]!==void 0&&m++;return m===g}function c(u){let m=u.target;m.removeEventListener("dispose",c);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function qx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&oi("WebGLRenderer: "+n+" extension not supported."),s}}}function Yx(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let x in g.attributes)t.remove(g.attributes[x]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(t.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(g){let y=g.attributes;for(let x in y)t.update(y[x],i.ARRAY_BUFFER)}function d(g){let y=g.index,x=g.attributes.position,p=0;if(x===void 0)return;let v=y!==null?y.count:x.count-1,w=x.count>=65535?Zr:$r,M=new w(Math.ceil(v/3)*6,1),b=M.array;if(y!==null){let f=y.array;p=y.version;for(let S=0,L=0;S<v;S+=3){let T=f[S+0],N=f[S+1],D=f[S+2];b[L++]=T,b[L++]=N,b[L++]=N,b[L++]=D,b[L++]=D,b[L++]=T}}else{p=x.version;for(let f=0,S=0;f<v;f+=3){let L=f+0,T=f+1,N=f+2;b[S++]=L,b[S++]=T,b[S++]=T,b[S++]=N,b[S++]=N,b[S++]=L}}M.version=p;let _=r.get(g);_&&t.remove(_),r.set(g,M)}function u(g){let y=r.get(g);if(y){let x=g.index;x!==null&&y.version<x.version&&d(g)}else d(g);return r.get(g)}function m(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function $x(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,d*a,m),e.update(u,n,m))}function h(d,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,m);let y=0;for(let x=0;x<m;x++)y+=u[x];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Zx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Jx(i,t,e){let n=new WeakMap,s=new Le;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let L=function(){f.dispose(),n.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],w=0;m===!0&&(w=1),g===!0&&(w=2),y===!0&&(w=3);let M=o.attributes.position.count*w,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let _=new Float32Array(M*b*4*d),f=new Vr(_,M,b,d);f.type=Pn,f.needsUpdate=!0;let S=w*4;for(let T=0;T<d;T++){let N=x[T],D=p[T],I=v[T],O=M*b*4*T;for(let V=0;V<N.count;V++){let Q=V*S;m===!0&&(s.fromBufferAttribute(N,V),_[O+Q+0]=s.x,_[O+Q+1]=s.y,_[O+Q+2]=s.z,_[O+Q+3]=0),g===!0&&(s.fromBufferAttribute(D,V),_[O+Q+4]=s.x,_[O+Q+5]=s.y,_[O+Q+6]=s.z,_[O+Q+7]=0),y===!0&&(s.fromBufferAttribute(I,V),_[O+Q+8]=s.x,_[O+Q+9]=s.y,_[O+Q+10]=s.z,_[O+Q+11]=I.itemSize===4?s.w:1)}}u={count:d,texture:f,size:new Bt(M,b)},n.set(o,u),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let y=0;y<c.length;y++)m+=c[y];let g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Kx(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var jx={[ph]:"LINEAR_TONE_MAPPING",[mh]:"REINHARD_TONE_MAPPING",[gh]:"CINEON_TONE_MAPPING",[ga]:"ACES_FILMIC_TONE_MAPPING",[_h]:"AGX_TONE_MAPPING",[vh]:"NEUTRAL_TONE_MAPPING",[xh]:"CUSTOM_TONE_MAPPING"};function Qx(i,t,e,n,s,r){let a=new Cn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Fe;h.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Qt([0,2,0,0,2,0],2));let d=new Yo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Re(h,d),m=new pa(-1,1,1,-1,0,1),g=null,y=null,x=!1,p,v=null,w=[],M=!1,b=performance.now();this.setSize=function(_,f){a.setSize(_,f),o!==null&&o.setSize(_,f),l!==null&&l.setSize(_,f);for(let S=0;S<w.length;S++){let L=w[S];L.setSize&&L.setSize(_,f)}},this.setEffects=function(_){w=_,M=w.length>0&&w[0].isRenderPass===!0;let f=a.width,S=a.height;w.length>0&&o===null&&(o=new Cn(f,S,{type:Qn,depthBuffer:!1,stencilBuffer:!1}),l=new Cn(f,S,{type:Qn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&w.some(T=>T.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new Pi(f,S),r===!0&&(c.format=mi,c.type=ws)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let T=0;T<w.length;T++){let N=w[T];N.setSize&&N.setSize(f,S),L&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(_,f){if(x||_.toneMapping===pi&&w.length===0)return!1;if(v=f,f!==null){let S=f.width,L=f.height;(a.width!==S||a.height!==L)&&this.setSize(S,L)}return M===!1&&_.setRenderTarget(a),p=_.toneMapping,_.toneMapping=pi,!0},this.hasRenderPass=function(){return M},this.end=function(_){_.toneMapping=p,x=!0;let f=performance.now(),S=(f-b)/1e3;b=f;let L=a,T=o;for(let N=0;N<w.length;N++){let D=w[N];D.enabled!==!1&&(D.render(_,T,L,S),D.needsSwap!==!1&&(L=T,T=T===o?l:o))}if(g!==_.outputColorSpace||y!==_.toneMapping){g=_.outputColorSpace,y=_.toneMapping,d.defines={},he.getTransfer(g)===Me&&(d.defines.SRGB_TRANSFER="");let N=jx[y];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=L.texture,_.setRenderTarget(v),_.render(u,m),v=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Vf=new gn,Wf=new Pi(1,1),Xf=new ea(1),qf=new Vr,Yf=new Uo,$f=new ta,Sf=[],bf=[],Ef=new Float32Array(16),wf=new Float32Array(9),Tf=new Float32Array(4);function mr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Sf[s];if(r===void 0&&(r=new Float32Array(s),Sf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function $e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function jl(i,t){let e=bf[t];e===void 0&&(e=new Int32Array(t),bf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function t_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function e_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2fv(this.addr,t),Ze(e,t)}}function n_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;i.uniform3fv(this.addr,t),Ze(e,t)}}function i_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4fv(this.addr,t),Ze(e,t)}}function s_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if($e(e,n))return;Tf.set(n),i.uniformMatrix2fv(this.addr,!1,Tf),Ze(e,n)}}function r_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if($e(e,n))return;wf.set(n),i.uniformMatrix3fv(this.addr,!1,wf),Ze(e,n)}}function a_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if($e(e,n))return;Ef.set(n),i.uniformMatrix4fv(this.addr,!1,Ef),Ze(e,n)}}function o_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function l_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2iv(this.addr,t),Ze(e,t)}}function c_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3iv(this.addr,t),Ze(e,t)}}function h_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4iv(this.addr,t),Ze(e,t)}}function u_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function d_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2uiv(this.addr,t),Ze(e,t)}}function f_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3uiv(this.addr,t),Ze(e,t)}}function p_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4uiv(this.addr,t),Ze(e,t)}}function Ql(i){return i.version===0&&(i.compareFunction=Ih,i.needsUpdate=!0),i}function m_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ql(Wf):r=Vf,e.setTexture2D(t||r,s)}function g_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Yf,s)}function x_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ql(Xf):r=$f,e.setTextureCube(t||r,s)}function __(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||qf,s)}function v_(i){switch(i){case 5126:return t_;case 35664:return e_;case 35665:return n_;case 35666:return i_;case 35674:return s_;case 35675:return r_;case 35676:return a_;case 5124:case 35670:return o_;case 35667:case 35671:return l_;case 35668:case 35672:return c_;case 35669:case 35673:return h_;case 5125:return u_;case 36294:return d_;case 36295:return f_;case 36296:return p_;case 35678:case 36198:case 36298:case 36306:case 35682:return m_;case 35679:case 36299:case 36307:return g_;case 35680:case 36300:case 36308:case 36293:return x_;case 36289:case 36303:case 36311:case 36292:return __}}function y_(i,t){i.uniform1fv(this.addr,t)}function M_(i,t){let e=mr(t,this.size,2);i.uniform2fv(this.addr,e)}function S_(i,t){let e=mr(t,this.size,3);i.uniform3fv(this.addr,e)}function b_(i,t){let e=mr(t,this.size,4);i.uniform4fv(this.addr,e)}function E_(i,t){let e=mr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function w_(i,t){let e=mr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function T_(i,t){let e=mr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function A_(i,t){i.uniform1iv(this.addr,t)}function R_(i,t){i.uniform2iv(this.addr,t)}function C_(i,t){i.uniform3iv(this.addr,t)}function I_(i,t){i.uniform4iv(this.addr,t)}function P_(i,t){i.uniform1uiv(this.addr,t)}function L_(i,t){i.uniform2uiv(this.addr,t)}function D_(i,t){i.uniform3uiv(this.addr,t)}function N_(i,t){i.uniform4uiv(this.addr,t)}function U_(i,t,e){let n=this.cache,s=t.length,r=jl(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ql(Wf):a=Vf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function F_(i,t,e){let n=this.cache,s=t.length,r=jl(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Yf,r[a])}function O_(i,t,e){let n=this.cache,s=t.length,r=jl(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ql(Xf):a=$f;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function B_(i,t,e){let n=this.cache,s=t.length,r=jl(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||qf,r[a])}function z_(i){switch(i){case 5126:return y_;case 35664:return M_;case 35665:return S_;case 35666:return b_;case 35674:return E_;case 35675:return w_;case 35676:return T_;case 5124:case 35670:return A_;case 35667:case 35671:return R_;case 35668:case 35672:return C_;case 35669:case 35673:return I_;case 5125:return P_;case 36294:return L_;case 36295:return D_;case 36296:return N_;case 35678:case 36198:case 36298:case 36306:case 35682:return U_;case 35679:case 36299:case 36307:return F_;case 35680:case 36300:case 36308:case 36293:return O_;case 36289:case 36303:case 36311:case 36292:return B_}}var Hh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=v_(e.type)}},Vh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=z_(e.type)}},Wh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},zh=/(\w+)(\])?(\[|\.)?/g;function Af(i,t){i.seq.push(t),i.map[t.id]=t}function k_(i,t,e){let n=i.name,s=n.length;for(zh.lastIndex=0;;){let r=zh.exec(n),a=zh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Af(e,c===void 0?new Hh(o,i,t):new Vh(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Wh(o),Af(e,d)),e=d}}}var dr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);k_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Rf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var G_=37297,H_=0;function V_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Cf=new Kt;function W_(i){he._getMatrix(Cf,he.workingColorSpace,i);let t=`mat3( ${Cf.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case kr:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function If(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+V_(i.getShaderSource(t),o)}else return r}function X_(i,t){let e=W_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var q_={[ph]:"Linear",[mh]:"Reinhard",[gh]:"Cineon",[ga]:"ACESFilmic",[_h]:"AgX",[vh]:"Neutral",[xh]:"Custom"};function Y_(i,t){let e=q_[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $l=new F;function $_(){he.getLuminanceCoefficients($l);let i=$l.x.toFixed(4),t=$l.y.toFixed(4),e=$l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function J_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function K_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ra(i){return i!==""}function Pf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Lf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var j_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xh(i){return i.replace(j_,Q_)}function Q_(i,t){let e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Xh(e)}var tv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Df(i){return i.replace(tv,ev)}function ev(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var nv={[Ms]:"SHADOWMAP_TYPE_PCF",[cr]:"SHADOWMAP_TYPE_VSM"};function iv(i){return nv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var sv={[Qi]:"ENVMAP_MODE_REFRACTION"};function rv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":sv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var av={[ol]:"ENVMAP_BLENDING_MULTIPLY",[Kd]:"ENVMAP_BLENDING_MIX",[jd]:"ENVMAP_BLENDING_ADD"};function ov(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":av[i.combine]||"ENVMAP_BLENDING_NONE"}function lv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=iv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=rv(e),d=ov(e),u=Z_(e),m=J_(r),g=s.createProgram(),y,x,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ra).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ra).join(`
`),x.length>0&&(x+=`
`)):(y=[Nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),x=[Nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?ne.tonemapping_pars_fragment:"",e.toneMapping!==pi?Y_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,X_("linearToOutputTexel",e.outputColorSpace),$_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ra).join(`
`)),a=Xh(a),a=Pf(a,e),a=Lf(a,e),o=Xh(o),o=Pf(o,e),o=Lf(o,e),a=Df(a),o=Df(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",e.glslVersion===Ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let v=p+y+a,w=p+x+o,M=Rf(s,s.VERTEX_SHADER,v),b=Rf(s,s.FRAGMENT_SHADER,w);s.attachShader(g,M),s.attachShader(g,b),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function _(T){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(g)||"",D=s.getShaderInfoLog(M)||"",I=s.getShaderInfoLog(b)||"",O=N.trim(),V=D.trim(),Q=I.trim(),$=!0,lt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,b);else{let q=If(s,M,"vertex"),z=If(s,b,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+O+`
`+q+`
`+z)}else O!==""?qt("WebGLProgram: Program Info Log:",O):(V===""||Q==="")&&(lt=!1);lt&&(T.diagnostics={runnable:$,programLog:O,vertexShader:{log:V,prefix:y},fragmentShader:{log:Q,prefix:x}})}s.deleteShader(M),s.deleteShader(b),f=new dr(s,g),S=K_(s,g)}let f;this.getUniforms=function(){return f===void 0&&_(this),f};let S;this.getAttributes=function(){return S===void 0&&_(this),S};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,G_)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=H_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=b,this}var cv=0,qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Yh(t),e.set(t,n)),n}},Yh=class{constructor(t){this.id=cv++,this.code=t,this.usedTimes=0}};function hv(i){return i===ts||i===ba||i===Ea}function uv(i,t,e,n,s,r){let a=new Wr,o=new qh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(f){return l.add(f),f===0?"uv":`uv${f}`}function g(f,S,L,T,N,D){let I=T.fog,O=N.geometry,V=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?T.environment:null,Q=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,$=t.get(f.envMap||V,Q),lt=u[f.type],q=n.precision;f.precision!==null&&(q=n.getMaxPrecision(f.precision),q!==f.precision&&qt("WebGLProgram.getParameters:",f.precision,"not supported, using",q,"instead."));let z=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,wt=z!==void 0?z.length:0,Ct=0;O.morphAttributes.position!==void 0&&(Ct=1),O.morphAttributes.normal!==void 0&&(Ct=2),O.morphAttributes.color!==void 0&&(Ct=3);let Yt,et,Mt,Dt;if(lt){let Z=xi[lt];Yt=Z.vertexShader,et=Z.fragmentShader}else{Yt=f.vertexShader,et=f.fragmentShader;let Z=o.getVertexShaderStage(f),rt=o.getFragmentShaderStage(f);o.update(f,Z,rt),Mt=Z.id,Dt=rt.id}let Ht=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),Xt=N.isInstancedMesh===!0,De=N.isBatchedMesh===!0,zt=!!f.map,te=!!f.matcap,be=!!$,ee=be&&$.isPMREMTexture===!0,Ie=!!f.aoMap,Ee=!!f.lightMap,Je=!!f.bumpMap&&f.wireframe===!1,ye=!!f.normalMap,yn=!!f.displacementMap,Ge=!!f.emissiveMap,U=!!f.metalnessMap,J=!!f.roughnessMap,st=f.anisotropy>0,C=f.clearcoat>0,mt=f.diffuseRoughness>0,Nt=f.dispersion>0,xt=f.retroreflectivity>0,ct=f.iridescence>0,Vt=f.sheen>0,_t=f.transmission>0,It=st&&!!f.anisotropyMap,R=C&&!!f.clearcoatMap,E=C&&!!f.clearcoatNormalMap,W=C&&!!f.clearcoatRoughnessMap,ut=mt&&!!f.diffuseRoughnessMap,ot=ct&&!!f.iridescenceMap,vt=ct&&!!f.iridescenceThicknessMap,St=Vt&&!!f.sheenColorMap,it=Vt&&!!f.sheenRoughnessMap,nt=!!f.specularMap,H=!!f.specularColorMap,at=!!f.specularIntensityMap,P=_t&&!!f.transmissionMap,j=_t&&!!f.thicknessMap,ht=!!f.gradientMap,pt=!!f.alphaMap,gt=f.alphaTest>0,Tt=!!f.alphaHash,Gt=!!f.extensions,dt=pi;f.toneMapped&&(Ht===null||Ht.isXRRenderTarget===!0)&&(dt=i.toneMapping);let k=ee?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,X={shaderID:lt,shaderType:f.type,shaderName:f.name,vertexShader:Yt,fragmentShader:et,defines:f.defines,customVertexShaderID:Mt,customFragmentShaderID:Dt,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:q,batching:De,batchingColor:De&&N._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&N.instanceColor!==null,instancingMorph:Xt&&N.morphTexture!==null,outputColorSpace:Ht===null?i.outputColorSpace:Ht.isXRRenderTarget===!0?Ht.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:zt,matcap:te,envMap:be,envMapMode:be&&$.mapping,envMapPMREM:ee,envMapMaxLod:ee?k.length-1:null,envMapSize:ee?k[0].width:null,aoMap:Ie,lightMap:Ee,bumpMap:Je,normalMap:ye,displacementMap:yn,emissiveMap:Ge,normalMapObjectSpace:ye&&f.normalMapType===ef,normalMapTangentSpace:ye&&f.normalMapType===wa,packedNormalMap:ye&&f.normalMapType===wa&&hv(f.normalMap.format),metalnessMap:U,roughnessMap:J,anisotropy:st,anisotropyMap:It,clearcoat:C,clearcoatMap:R,clearcoatNormalMap:E,clearcoatRoughnessMap:W,diffuseRoughness:mt,diffuseRoughnessMap:ut,dispersion:Nt,retroreflection:xt,iridescence:ct,iridescenceMap:ot,iridescenceThicknessMap:vt,sheen:Vt,sheenColorMap:St,sheenRoughnessMap:it,specularMap:nt,specularColorMap:H,specularIntensityMap:at,transmission:_t,transmissionMap:P,thicknessMap:j,gradientMap:ht,opaque:f.transparent===!1&&f.blending===hr&&f.alphaToCoverage===!1,alphaMap:pt,alphaTest:gt,alphaHash:Tt,combine:f.combine,mapUv:zt&&m(f.map.channel),aoMapUv:Ie&&m(f.aoMap.channel),lightMapUv:Ee&&m(f.lightMap.channel),bumpMapUv:Je&&m(f.bumpMap.channel),normalMapUv:ye&&m(f.normalMap.channel),displacementMapUv:yn&&m(f.displacementMap.channel),emissiveMapUv:Ge&&m(f.emissiveMap.channel),metalnessMapUv:U&&m(f.metalnessMap.channel),roughnessMapUv:J&&m(f.roughnessMap.channel),anisotropyMapUv:It&&m(f.anisotropyMap.channel),clearcoatMapUv:R&&m(f.clearcoatMap.channel),clearcoatNormalMapUv:E&&m(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&m(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&m(f.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&m(f.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&m(f.iridescenceThicknessMap.channel),sheenColorMapUv:St&&m(f.sheenColorMap.channel),sheenRoughnessMapUv:it&&m(f.sheenRoughnessMap.channel),specularMapUv:nt&&m(f.specularMap.channel),specularColorMapUv:H&&m(f.specularColorMap.channel),specularIntensityMapUv:at&&m(f.specularIntensityMap.channel),transmissionMapUv:P&&m(f.transmissionMap.channel),thicknessMapUv:j&&m(f.thicknessMap.channel),alphaMapUv:pt&&m(f.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ye||st),vertexNormals:!!O.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!O.attributes.uv&&(zt||pt),fog:!!I,useFog:f.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||O.attributes.normal===void 0&&ye===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:bt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Ct,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Z=>Z.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:zt&&f.map.isVideoTexture===!0&&he.getTransfer(f.map.colorSpace)===Me,decodeVideoTextureEmissive:Ge&&f.emissiveMap.isVideoTexture===!0&&he.getTransfer(f.emissiveMap.colorSpace)===Me,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===kn,flipSided:f.side===Ye,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Gt&&f.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&f.extensions.multiDraw===!0||De)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return X.vertexUv1s=l.has(1),X.vertexUv2s=l.has(2),X.vertexUv3s=l.has(3),l.clear(),X}function y(f){let S=[];if(f.shaderID?S.push(f.shaderID):(S.push(f.customVertexShaderID),S.push(f.customFragmentShaderID)),f.defines!==void 0)for(let L in f.defines)S.push(L),S.push(f.defines[L]);return f.isRawShaderMaterial===!1&&(x(S,f),p(S,f)),S.push(f.customProgramCacheKey),S.join()}function x(f,S){f.push(S.precision),f.push(S.outputColorSpace),f.push(S.envMapMode),f.push(S.envMapPMREM),f.push(S.envMapMaxLod),f.push(S.envMapSize),f.push(S.mapUv),f.push(S.alphaMapUv),f.push(S.lightMapUv),f.push(S.aoMapUv),f.push(S.bumpMapUv),f.push(S.normalMapUv),f.push(S.displacementMapUv),f.push(S.emissiveMapUv),f.push(S.metalnessMapUv),f.push(S.roughnessMapUv),f.push(S.anisotropyMapUv),f.push(S.clearcoatMapUv),f.push(S.clearcoatNormalMapUv),f.push(S.clearcoatRoughnessMapUv),f.push(S.diffuseRoughnessMapUv),f.push(S.iridescenceMapUv),f.push(S.iridescenceThicknessMapUv),f.push(S.sheenColorMapUv),f.push(S.sheenRoughnessMapUv),f.push(S.specularMapUv),f.push(S.specularColorMapUv),f.push(S.specularIntensityMapUv),f.push(S.transmissionMapUv),f.push(S.thicknessMapUv),f.push(S.combine),f.push(S.fogExp2),f.push(S.sizeAttenuation),f.push(S.morphTargetsCount),f.push(S.numSunLights),f.push(S.numDirLights),f.push(S.numPointLights),f.push(S.numSpotLights),f.push(S.numSpotLightMaps),f.push(S.numHemiLights),f.push(S.numRectAreaLights),f.push(S.numSunLightShadows),f.push(S.numDirLightShadows),f.push(S.numPointLightShadows),f.push(S.numSpotLightShadows),f.push(S.numSpotLightShadowsWithMaps),f.push(S.numLightProbeGrids),f.push(S.shadowMapType),f.push(S.toneMapping),f.push(S.numClippingPlanes),f.push(S.numClipIntersection),f.push(S.depthPacking)}function p(f,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function v(f){let S=u[f.type],L;if(S){let T=xi[S];L=mf.clone(T.uniforms)}else L=f.uniforms;return L}function w(f,S){let L=h.get(S);return L!==void 0?++L.usedTimes:(L=new lv(i,S,f,s),c.push(L),h.set(S,L)),L}function M(f){if(--f.usedTimes===0){let S=c.indexOf(f);c[S]=c[c.length-1],c.pop(),h.delete(f.cacheKey),f.destroy()}}function b(f){o.remove(f)}function _(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:v,acquireProgram:w,releaseProgram:M,releaseShaderCache:b,programs:c,dispose:_}}function dv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function fv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Uf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ff(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,g,y,x,p){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:m,material:g,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:x,group:p},i[t]=v):(v.id=u.id,v.object=u,v.geometry=m,v.material=g,v.materialVariant=a(u),v.groupOrder=y,v.renderOrder=u.renderOrder,v.z=x,v.group=p),t++,v}function l(u,m,g,y,x,p,v){v.reversedDepth===!0&&(x=-x);let w=o(u,m,g,y,x,p);g.transmission>0?n.push(w):g.transparent===!0?s.push(w):e.push(w)}function c(u,m,g,y,x,p){let v=o(u,m,g,y,x,p);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,m){e.length>1&&e.sort(u||fv),n.length>1&&n.sort(m||Uf),s.length>1&&s.sort(m||Uf)}function d(){for(let u=t,m=i.length;u<m;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function pv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Ff,i.set(n,[a])):s>=r.length?(a=new Ff,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function mv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new $t};break;case"SpotLight":e={position:new F,direction:new F,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function gv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var xv=0;function _v(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function vv(i){let t=new mv,e=gv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new de,a=new de;function o(c){let h=0,d=0,u=0,m=0,g=0,y=0,x=0,p=0,v=0,w=0,M=0,b=0,_=0,f=0,S=0,L=0;c.sort(_v);for(let N=0,D=c.length;N<D;N++){let I=c[N],O=I.color,V=I.intensity,Q=I.distance,$=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ts?$=I.shadow.map.texture:$=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=O.r*V,d+=O.g*V,u+=O.b*V;else if(I.isSunLight){let lt=t.get(I);if(lt.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,z=e.get(I);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[g]=z,n.sunShadowMap[g]=$;let wt=q.getViewportCount();for(let Ct=0;Ct<wt;Ct++)n.sunShadowMatrix[y+Ct]=q.getMatrix(Ct),n.sunShadowCascade[y+Ct]=q._cascadeData[Ct];y+=wt,g++}n.sun[m]=lt,m++}else if(I.isDirectionalLight){let lt=t.get(I);if(lt.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,z=e.get(I);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,n.directionalShadow[x]=z,n.directionalShadowMap[x]=$,n.directionalShadowMatrix[x]=I.shadow.matrix,b++}n.directional[x]=lt,x++}else if(I.isSpotLight){let lt=t.get(I);lt.position.setFromMatrixPosition(I.matrixWorld),lt.color.copy(O).multiplyScalar(V),lt.distance=Q,lt.coneCos=Math.cos(I.angle),lt.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),lt.decay=I.decay,n.spot[v]=lt;let q=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,q.updateMatrices(I),I.castShadow&&L++),n.spotLightMatrix[v]=q.matrix,I.castShadow){let z=e.get(I);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,n.spotShadow[v]=z,n.spotShadowMap[v]=$,f++}v++}else if(I.isRectAreaLight){let lt=t.get(I);lt.color.copy(O).multiplyScalar(V),lt.halfWidth.set(I.width*.5,0,0),lt.halfHeight.set(0,I.height*.5,0),n.rectArea[w]=lt,w++}else if(I.isPointLight){let lt=t.get(I);if(lt.color.copy(I.color).multiplyScalar(I.intensity),lt.distance=I.distance,lt.decay=I.decay,I.castShadow){let q=I.shadow,z=e.get(I);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,z.shadowCameraNear=q.camera.near,z.shadowCameraFar=q.camera.far,n.pointShadow[p]=z,n.pointShadowMap[p]=$,n.pointShadowMatrix[p]=I.shadow.matrix,_++}n.point[p]=lt,p++}else if(I.isHemisphereLight){let lt=t.get(I);lt.skyColor.copy(I.color).multiplyScalar(V),lt.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[M]=lt,M++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let T=n.hash;(T.sunLength!==m||T.directionalLength!==x||T.pointLength!==p||T.spotLength!==v||T.rectAreaLength!==w||T.hemiLength!==M||T.numSunShadows!==g||T.numDirectionalShadows!==b||T.numPointShadows!==_||T.numSpotShadows!==f||T.numSpotMaps!==S)&&(n.sun.length=m,n.directional.length=x,n.spot.length=v,n.rectArea.length=w,n.point.length=p,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+S-L,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=L,T.sunLength=m,T.directionalLength=x,T.pointLength=p,T.spotLength=v,T.rectAreaLength=w,T.hemiLength=M,T.numSunShadows=g,T.numDirectionalShadows=b,T.numPointShadows=_,T.numSpotShadows=f,T.numSpotMaps=S,n.version=xv++)}function l(c,h){let d=0,u=0,m=0,g=0,y=0,x=0,p=h.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let M=c[v];if(M.isSunLight){let b=n.sun[d];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(p),d++}else if(M.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),u++}else if(M.isSpotLight){let b=n.spot[g];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let b=n.rectArea[y];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let b=n.point[m];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),m++}else if(M.isHemisphereLight){let b=n.hemi[x];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(p),x++}}}return{setup:o,setupView:l,state:n}}function Of(i){let t=new vv(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function yv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Of(i),t.set(s,[o])):r>=a.length?(o=new Of(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Mv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sv=`uniform sampler2D shadow_pass;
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
}`,bv=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Ev=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Bf=new de,Aa=new F,kh=new F;function wv(i,t,e){let n=new Yi,s=new Bt,r=new Bt,a=new Le,o=new $o,l=new Zo,c={},h=e.maxTextureSize,d={[ji]:Ye,[Ye]:ji,[kn]:kn},u=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:Mv,fragmentShader:Sv}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let g=new Fe;g.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Re(g,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ms;let p=this.type;this.render=function(_,f,S){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||_.length===0)return;this.type===Ld&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ms);let L=i.getRenderTarget(),T=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Ss),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let I=p!==this.type;I&&f.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(V=>V.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,V=_.length;O<V;O++){let Q=_[O],$=Q.shadow;if($===void 0){qt("WebGLShadowMap:",Q,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let lt=$.getFrameExtents();s.multiply(lt),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/lt.x),s.x=r.x*lt.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/lt.y),s.y=r.y*lt.y,$.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=q,$.map===null||I===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===cr){if(Q.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new Cn(s.x,s.y,{format:ts,type:Qn,minFilter:mn,magFilter:mn,generateMipmaps:!1}),$.map.texture.name=Q.name+".shadowMap",$.map.depthTexture=new Pi(s.x,s.y,Pn),$.map.depthTexture.name=Q.name+".shadowMapDepth",$.map.depthTexture.format=li,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Oe,$.map.depthTexture.magFilter=Oe}else Q.isPointLight?($.map=new Ca(s.x),$.map.depthTexture=new ea(s.x,jn)):($.map=new Cn(s.x,s.y),$.map.depthTexture=new Pi(s.x,s.y,jn)),$.map.depthTexture.name=Q.name+".shadowMap",$.map.depthTexture.format=li,this.type===Ms?($.map.depthTexture.compareFunction=q?Ch:Rh,$.map.depthTexture.minFilter=mn,$.map.depthTexture.magFilter=mn):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Oe,$.map.depthTexture.magFilter=Oe);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let z=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();Q.isPointLight!==!0&&$.updateMatrices(Q,S);let wt=($.camera.layers.mask&4294967294)!==0?$.camera.layers:S.layers;for(let Ct=0;Ct<z;Ct++){let Yt=$.getCamera(Ct);if(Q.isPointLight){let et=$.camera,Mt=$.matrix,Dt=Q.distance||et.far;Dt!==et.far&&(et.far=Dt,et.updateProjectionMatrix()),Aa.setFromMatrixPosition(Q.matrixWorld),et.position.copy(Aa),kh.copy(et.position),kh.add(bv[Ct]),et.up.copy(Ev[Ct]),et.lookAt(kh),et.updateMatrixWorld(),Mt.makeTranslation(-Aa.x,-Aa.y,-Aa.z),Bf.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Bf,et.coordinateSystem,et.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,Ct),i.clear();else{Ct===0&&(i.setRenderTarget($.map),i.clear());let et=$.getViewport(Ct);a.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),D.viewport(a)}n=$.getFrustum(Ct),M(f,S,Yt,Q,wt,this.type)}$.isPointLightShadow!==!0&&this.type===cr&&v($,S),$.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(L,T,N)};function v(_,f){let S=t.update(y);u.defines.VSM_SAMPLES!==_.blurSamples&&(u.defines.VSM_SAMPLES=_.blurSamples,m.defines.VSM_SAMPLES=_.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),_.mapPass===null?_.mapPass=new Cn(s.x,s.y,{format:ts,type:Qn}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),u.uniforms.shadow_pass.value=_.map.depthTexture,u.uniforms.resolution.value.set(_.map.width,_.map.height),u.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(f,null,S,u,y,null),m.uniforms.shadow_pass.value=_.mapPass.texture,m.uniforms.resolution.value.set(_.map.width,_.map.height),m.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(f,null,S,m,y,null)}function w(_,f,S,L){let T=null,N=S.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(N!==void 0)T=N;else if(T=S.isPointLight===!0?l:o,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let D=T.uuid,I=f.uuid,O=c[D];O===void 0&&(O={},c[D]=O);let V=O[I];V===void 0&&(V=T.clone(),O[I]=V,f.addEventListener("dispose",b)),T=V}if(T.visible=f.visible,T.wireframe=f.wireframe,L===cr?T.side=f.shadowSide!==null?f.shadowSide:f.side:T.side=f.shadowSide!==null?f.shadowSide:d[f.side],T.alphaMap=f.alphaMap,T.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,T.map=f.map,T.clipShadows=f.clipShadows,T.clippingPlanes=f.clippingPlanes,T.clipIntersection=f.clipIntersection,T.displacementMap=f.displacementMap,T.displacementScale=f.displacementScale,T.displacementBias=f.displacementBias,T.wireframeLinewidth=f.wireframeLinewidth,T.linewidth=f.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let D=i.properties.get(T);D.light=S}return T}function M(_,f,S,L,T,N){if(_.visible===!1)return;if(_.layers.test(T)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&N===cr)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,_.matrixWorld);let O=t.update(_),V=_.material;if(Array.isArray(V)){let Q=O.groups;for(let $=0,lt=Q.length;$<lt;$++){let q=Q[$],z=V[q.materialIndex];if(z&&z.visible){let wt=w(_,z,L,N);_.onBeforeShadow(i,_,f,S,O,wt,q),i.renderBufferDirect(S,null,O,wt,_,q),_.onAfterShadow(i,_,f,S,O,wt,q)}}}else if(V.visible){let Q=w(_,V,L,N);_.onBeforeShadow(i,_,f,S,O,Q,null),i.renderBufferDirect(S,null,O,Q,_,null),_.onAfterShadow(i,_,f,S,O,Q,null)}}let I=_.children;for(let O=0,V=I.length;O<V;O++)M(I[O],f,S,L,T,N)}function b(_){_.target.removeEventListener("dispose",b);for(let S in c){let L=c[S],T=_.target.uuid;T in L&&(L[T].dispose(),delete L[T])}}}function Tv(i,t){function e(){let P=!1,j=new Le,ht=null,pt=new Le(0,0,0,0);return{setMask:function(gt){ht!==gt&&!P&&(i.colorMask(gt,gt,gt,gt),ht=gt)},setLocked:function(gt){P=gt},setClear:function(gt,Tt,Gt,dt,k){k===!0&&(gt*=dt,Tt*=dt,Gt*=dt),j.set(gt,Tt,Gt,dt),pt.equals(j)===!1&&(i.clearColor(gt,Tt,Gt,dt),pt.copy(j))},reset:function(){P=!1,ht=null,pt.set(-1,0,0,0)}}}function n(){let P=!1,j=!1,ht=null,pt=null,gt=null;return{setReversed:function(Tt){if(j!==Tt){let Gt=t.get("EXT_clip_control");Tt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),j=Tt;let dt=gt;gt=null,this.setClear(dt)}},getReversed:function(){return j},setTest:function(Tt){Tt?bt(i.DEPTH_TEST):Xt(i.DEPTH_TEST)},setMask:function(Tt){ht!==Tt&&!P&&(i.depthMask(Tt),ht=Tt)},setFunc:function(Tt){if(j&&(Tt=ff[Tt]),pt!==Tt){switch(Tt){case Eo:i.depthFunc(i.NEVER);break;case wo:i.depthFunc(i.ALWAYS);break;case To:i.depthFunc(i.LESS);break;case Ks:i.depthFunc(i.LEQUAL);break;case Ao:i.depthFunc(i.EQUAL);break;case Ro:i.depthFunc(i.GEQUAL);break;case Co:i.depthFunc(i.GREATER);break;case Io:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pt=Tt}},setLocked:function(Tt){P=Tt},setClear:function(Tt){gt!==Tt&&(gt=Tt,j&&(Tt=1-Tt),i.clearDepth(Tt))},reset:function(){P=!1,ht=null,pt=null,gt=null,j=!1}}}function s(){let P=!1,j=null,ht=null,pt=null,gt=null,Tt=null,Gt=null,dt=null,k=null;return{setTest:function(X){P||(X?bt(i.STENCIL_TEST):Xt(i.STENCIL_TEST))},setMask:function(X){j!==X&&!P&&(i.stencilMask(X),j=X)},setFunc:function(X,Z,rt){(ht!==X||pt!==Z||gt!==rt)&&(i.stencilFunc(X,Z,rt),ht=X,pt=Z,gt=rt)},setOp:function(X,Z,rt){(Tt!==X||Gt!==Z||dt!==rt)&&(i.stencilOp(X,Z,rt),Tt=X,Gt=Z,dt=rt)},setLocked:function(X){P=X},setClear:function(X){k!==X&&(i.clearStencil(X),k=X)},reset:function(){P=!1,j=null,ht=null,pt=null,gt=null,Tt=null,Gt=null,dt=null,k=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},m=new WeakMap,g=[],y=null,x=!1,p=null,v=null,w=null,M=null,b=null,_=null,f=null,S=new $t(0,0,0),L=0,T=!1,N=null,D=null,I=null,O=null,V=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,lt=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(q)[1]),$=lt>=1):q.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),$=lt>=2);let z=null,wt={},Ct=i.getParameter(i.SCISSOR_BOX),Yt=i.getParameter(i.VIEWPORT),et=new Le().fromArray(Ct),Mt=new Le().fromArray(Yt);function Dt(P,j,ht,pt){let gt=new Uint8Array(4),Tt=i.createTexture();i.bindTexture(P,Tt),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<ht;Gt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,pt,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(j+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return Tt}let Ht={};Ht[i.TEXTURE_2D]=Dt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ht[i.TEXTURE_CUBE_MAP]=Dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ht[i.TEXTURE_2D_ARRAY]=Dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ht[i.TEXTURE_3D]=Dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),bt(i.DEPTH_TEST),a.setFunc(Ks),ye(!1),yn(ch),bt(i.CULL_FACE),Ee(Ss);function bt(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Xt(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function De(P,j){return P===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===j&&u[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),u[i.DRAW_FRAMEBUFFER]=j,u[i.READ_FRAMEBUFFER]=j,!0):u[P]===j?!1:(i.bindFramebuffer(P,j),u[P]=j,!0)}function zt(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),u[P]||null}function te(P,j){let ht=g,pt=!1;if(P){ht=m.get(j),ht===void 0&&(ht=[],m.set(j,ht));let gt=P.textures;if(ht.length!==gt.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let Tt=0,Gt=gt.length;Tt<Gt;Tt++)ht[Tt]=i.COLOR_ATTACHMENT0+Tt;ht.length=gt.length,pt=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,pt=!0);pt&&i.drawBuffers(ht)}function be(P){return y!==P?(i.useProgram(P),y=P,!0):!1}let ee={[bs]:i.FUNC_ADD,[Nd]:i.FUNC_SUBTRACT,[Ud]:i.FUNC_REVERSE_SUBTRACT};ee[Fd]=i.MIN,ee[Od]=i.MAX;let Ie={[Bd]:i.ZERO,[zd]:i.ONE,[kd]:i.SRC_COLOR,[dh]:i.SRC_ALPHA,[qd]:i.SRC_ALPHA_SATURATE,[Wd]:i.DST_COLOR,[Hd]:i.DST_ALPHA,[Gd]:i.ONE_MINUS_SRC_COLOR,[fh]:i.ONE_MINUS_SRC_ALPHA,[Xd]:i.ONE_MINUS_DST_COLOR,[Vd]:i.ONE_MINUS_DST_ALPHA,[Yd]:i.CONSTANT_COLOR,[$d]:i.ONE_MINUS_CONSTANT_COLOR,[Zd]:i.CONSTANT_ALPHA,[Jd]:i.ONE_MINUS_CONSTANT_ALPHA};function Ee(P,j,ht,pt,gt,Tt,Gt,dt,k,X){if(P===Ss){x===!0&&(Xt(i.BLEND),x=!1);return}if(x===!1&&(bt(i.BLEND),x=!0),P!==Dd){if(P!==p||X!==T){if((v!==bs||b!==bs)&&(i.blendEquation(i.FUNC_ADD),v=bs,b=bs),X)switch(P){case hr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ma:i.blendFunc(i.ONE,i.ONE);break;case hh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Zt("WebGLState: Invalid blending: ",P);break}else switch(P){case hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ma:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hh:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uh:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",P);break}w=null,M=null,_=null,f=null,S.set(0,0,0),L=0,p=P,T=X}return}gt=gt||j,Tt=Tt||ht,Gt=Gt||pt,(j!==v||gt!==b)&&(i.blendEquationSeparate(ee[j],ee[gt]),v=j,b=gt),(ht!==w||pt!==M||Tt!==_||Gt!==f)&&(i.blendFuncSeparate(Ie[ht],Ie[pt],Ie[Tt],Ie[Gt]),w=ht,M=pt,_=Tt,f=Gt),(dt.equals(S)===!1||k!==L)&&(i.blendColor(dt.r,dt.g,dt.b,k),S.copy(dt),L=k),p=P,T=!1}function Je(P,j){P.side===kn?Xt(i.CULL_FACE):bt(i.CULL_FACE);let ht=P.side===Ye;j&&(ht=!ht),ye(ht),P.blending===hr&&P.transparent===!1?Ee(Ss):Ee(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let pt=P.stencilWrite;o.setTest(pt),pt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),U(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?bt(i.SAMPLE_ALPHA_TO_COVERAGE):Xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ye(P){N!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),N=P)}function yn(P){P!==Id?(bt(i.CULL_FACE),P!==D&&(P===ch?i.cullFace(i.BACK):P===Pd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xt(i.CULL_FACE),D=P}function Ge(P){P!==I&&($&&i.lineWidth(P),I=P)}function U(P,j,ht){P?(bt(i.POLYGON_OFFSET_FILL),(O!==j||V!==ht)&&(O=j,V=ht,a.getReversed()&&(j=-j,ht=-ht),i.polygonOffset(j,ht))):Xt(i.POLYGON_OFFSET_FILL)}function J(P){P?bt(i.SCISSOR_TEST):Xt(i.SCISSOR_TEST)}function st(P){P===void 0&&(P=i.TEXTURE0+Q-1),z!==P&&(i.activeTexture(P),z=P)}function C(P,j,ht){ht===void 0&&(z===null?ht=i.TEXTURE0+Q-1:ht=z);let pt=wt[ht];pt===void 0&&(pt={type:void 0,texture:void 0},wt[ht]=pt),(pt.type!==P||pt.texture!==j)&&(z!==ht&&(i.activeTexture(ht),z=ht),i.bindTexture(P,j||Ht[P]),pt.type=P,pt.texture=j)}function mt(){let P=wt[z];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Nt(){try{i.compressedTexImage2D(...arguments)}catch(P){Zt("WebGLState:",P)}}function xt(){try{i.compressedTexImage3D(...arguments)}catch(P){Zt("WebGLState:",P)}}function ct(){try{i.texSubImage2D(...arguments)}catch(P){Zt("WebGLState:",P)}}function Vt(){try{i.texSubImage3D(...arguments)}catch(P){Zt("WebGLState:",P)}}function _t(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Zt("WebGLState:",P)}}function It(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Zt("WebGLState:",P)}}function R(){try{i.texStorage2D(...arguments)}catch(P){Zt("WebGLState:",P)}}function E(){try{i.texStorage3D(...arguments)}catch(P){Zt("WebGLState:",P)}}function W(){try{i.texImage2D(...arguments)}catch(P){Zt("WebGLState:",P)}}function ut(){try{i.texImage3D(...arguments)}catch(P){Zt("WebGLState:",P)}}function ot(P){return d[P]!==void 0?d[P]:i.getParameter(P)}function vt(P,j){d[P]!==j&&(i.pixelStorei(P,j),d[P]=j)}function St(P){et.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),et.copy(P))}function it(P){Mt.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),Mt.copy(P))}function nt(P,j){let ht=c.get(j);ht===void 0&&(ht=new WeakMap,c.set(j,ht));let pt=ht.get(P);pt===void 0&&(pt=i.getUniformBlockIndex(j,P.name),i.uniformBlockBinding(j,pt,pt),ht.set(P,pt))}function H(P,j,ht){let gt=c.get(j).get(P);l[gt]!==ht&&(i.bindBufferBase(i.UNIFORM_BUFFER,gt,ht),l[gt]=ht)}function at(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},z=null,wt={},u={},l={},m=new WeakMap,g=[],y=null,x=!1,p=null,v=null,w=null,M=null,b=null,_=null,f=null,S=new $t(0,0,0),L=0,T=!1,N=null,D=null,I=null,O=null,V=null,et.set(0,0,i.canvas.width,i.canvas.height),Mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:bt,disable:Xt,bindFramebuffer:De,getBoundFramebuffer:zt,drawBuffers:te,useProgram:be,setBlending:Ee,setMaterial:Je,setFlipSided:ye,setCullFace:yn,setLineWidth:Ge,setPolygonOffset:U,setScissorTest:J,activeTexture:st,bindTexture:C,unbindTexture:mt,compressedTexImage2D:Nt,compressedTexImage3D:xt,texImage2D:W,texImage3D:ut,pixelStorei:vt,getParameter:ot,updateUBOMapping:nt,uniformBlockBinding:H,texStorage2D:R,texStorage3D:E,texSubImage2D:ct,texSubImage3D:Vt,compressedTexSubImage2D:_t,compressedTexSubImage3D:It,scissor:St,viewport:it,reset:at}}function Av(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,h=new WeakMap,d=new Set,u,m=new WeakMap,g=new Set,y=new FinalizationRegistry(R=>g.delete(R)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,E){return x?new OffscreenCanvas(R,E):Gr("canvas")}function v(R,E,W){let ut=1,ot=It(R);if((ot.width>W||ot.height>W)&&(ut=W/Math.max(ot.width,ot.height)),ut<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let vt=Math.floor(ut*ot.width),St=Math.floor(ut*ot.height);u===void 0&&(u=p(vt,St));let it=E?p(vt,St):u;return it.width=vt,it.height=St,it.getContext("2d").drawImage(R,0,0,vt,St),qt("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+vt+"x"+St+")."),it}else return"data"in R&&qt("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),R;return R}function w(R){return R.type===Pn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(R,E,W,ut,ot,vt=!1){if(R!==null){if(i[R]!==void 0)return i[R];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let St;ut&&(St=t.get("EXT_texture_norm16"),St||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=E;if(E===i.RED&&(W===i.FLOAT&&(it=i.R32F),W===i.HALF_FLOAT&&(it=i.R16F),W===i.UNSIGNED_BYTE&&(it=i.R8),W===i.UNSIGNED_SHORT&&St&&(it=St.R16_EXT),W===i.SHORT&&St&&(it=St.R16_SNORM_EXT)),E===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(it=i.R8UI),W===i.UNSIGNED_SHORT&&(it=i.R16UI),W===i.UNSIGNED_INT&&(it=i.R32UI),W===i.BYTE&&(it=i.R8I),W===i.SHORT&&(it=i.R16I),W===i.INT&&(it=i.R32I)),E===i.RG&&(W===i.FLOAT&&(it=i.RG32F),W===i.HALF_FLOAT&&(it=i.RG16F),W===i.UNSIGNED_BYTE&&(it=i.RG8),W===i.UNSIGNED_SHORT&&St&&(it=St.RG16_EXT),W===i.SHORT&&St&&(it=St.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(it=i.RG8UI),W===i.UNSIGNED_SHORT&&(it=i.RG16UI),W===i.UNSIGNED_INT&&(it=i.RG32UI),W===i.BYTE&&(it=i.RG8I),W===i.SHORT&&(it=i.RG16I),W===i.INT&&(it=i.RG32I)),E===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(it=i.RGB8UI),W===i.UNSIGNED_SHORT&&(it=i.RGB16UI),W===i.UNSIGNED_INT&&(it=i.RGB32UI),W===i.BYTE&&(it=i.RGB8I),W===i.SHORT&&(it=i.RGB16I),W===i.INT&&(it=i.RGB32I)),E===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),W===i.UNSIGNED_INT&&(it=i.RGBA32UI),W===i.BYTE&&(it=i.RGBA8I),W===i.SHORT&&(it=i.RGBA16I),W===i.INT&&(it=i.RGBA32I)),E===i.RGB&&(W===i.UNSIGNED_SHORT&&St&&(it=St.RGB16_EXT),W===i.SHORT&&St&&(it=St.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),E===i.RGBA){let nt=vt?kr:he.getTransfer(ot);W===i.FLOAT&&(it=i.RGBA32F),W===i.HALF_FLOAT&&(it=i.RGBA16F),W===i.UNSIGNED_BYTE&&(it=nt===Me?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&St&&(it=St.RGBA16_EXT),W===i.SHORT&&St&&(it=St.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function f(R,E){let W;return R?E===null||E===jn||E===ws?W=i.DEPTH24_STENCIL8:E===Pn?W=i.DEPTH32F_STENCIL8:E===ur&&(W=i.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===jn||E===ws?W=i.DEPTH_COMPONENT24:E===Pn?W=i.DEPTH_COMPONENT32F:E===ur&&(W=i.DEPTH_COMPONENT16),W}function S(R,E){return w(R)===!0||R.isFramebufferTexture&&R.minFilter!==Oe&&R.minFilter!==mn?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function L(R){let E=new WeakRef(R);n.get(R).__ref=E,g.add(E),y.register(R,E,E)}function T(R){let E=n.get(R).__ref;E!==void 0&&(g.delete(E),y.unregister(E))}function N(R){I(R.target)}function D(R){O(R.target)}function I(R){R.removeEventListener("dispose",N),T(R),Q(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function O(R){R.removeEventListener("dispose",D),T(R),lt(R)}function V(){for(let R of g){let E=R.deref();E!==void 0&&(E.isRenderTarget===!0?O(E):I(E))}g.clear(),d.clear()}function Q(R){let E=n.get(R);if(E.__webglInit===void 0)return;let W=R.source,ut=m.get(W);if(ut){let ot=ut[E.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&$(R),Object.keys(ut).length===0&&m.delete(W)}n.remove(R)}function $(R){let E=n.get(R);i.deleteTexture(E.__webglTexture);let W=R.source,ut=m.get(W);delete ut[E.__cacheKey],a.memory.textures--}function lt(R){let E=n.get(R);E.__depthDisposeCallback&&E.__depthDisposeCallback();let W=R.depthTexture;if(W&&W.renderTarget===R&&I(W),R.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(E.__webglFramebuffer[ot]))for(let vt=0;vt<E.__webglFramebuffer[ot].length;vt++)i.deleteFramebuffer(E.__webglFramebuffer[ot][vt]);else i.deleteFramebuffer(E.__webglFramebuffer[ot]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ot])}else{if(Array.isArray(E.__webglFramebuffer))for(let ot=0;ot<E.__webglFramebuffer.length;ot++)i.deleteFramebuffer(E.__webglFramebuffer[ot]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ot=0;ot<E.__webglColorRenderbuffer.length;ot++)E.__webglColorRenderbuffer[ot]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ot]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ut=R.textures;for(let ot=0,vt=ut.length;ot<vt;ot++){let St=n.get(ut[ot]);St.__webglTexture&&(i.deleteTexture(St.__webglTexture),a.memory.textures--),n.remove(ut[ot])}n.remove(R)}let q=0;function z(){q=0}function wt(){return q}function Ct(R){q=R}function Yt(){let R=q;return R>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,R}function et(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.mipmapsAutoUpdate),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function Mt(R,E){let W=n.get(R);if(R.isVideoTexture&&Vt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let ut=R.image;if(ut===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(W,R,E);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+E)}function Dt(R,E){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){Ee(W,R,E);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+E)}function Ht(R,E){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){Ee(W,R,E);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+E)}function bt(R,E){let W=n.get(R);if(R.version>0&&W.__version!==R.version){Je(W,R,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+E)}let Xt={[js]:i.REPEAT,[ai]:i.CLAMP_TO_EDGE,[Po]:i.MIRRORED_REPEAT},De={[Oe]:i.NEAREST,[ll]:i.NEAREST_MIPMAP_NEAREST,[Mh]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[Qd]:i.LINEAR_MIPMAP_NEAREST,[Es]:i.LINEAR_MIPMAP_LINEAR},zt={[sf]:i.NEVER,[Ih]:i.ALWAYS,[rf]:i.LESS,[Rh]:i.LEQUAL,[af]:i.EQUAL,[Ch]:i.GEQUAL,[of]:i.GREATER,[lf]:i.NOTEQUAL};function te(R,E){let W=E.magFilter,ut=E.minFilter;if(E.type===Pn&&E.format!==li&&E.format!==mi&&t.has("OES_texture_float_linear")===!1&&((W!==Oe||ut!==Oe&&ut!==ll)&&oi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Oe,ut=ut!==Oe&&ut!==mn&&E.mipmaps.length>0?ll:Oe),i.texParameteri(R,i.TEXTURE_WRAP_S,Xt[E.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Xt[E.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Xt[E.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,De[W]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,De[ut]),E.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,zt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Oe||E.minFilter!==Mh&&E.minFilter!==Es||E.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let ot=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function be(R,E){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",N),L(E));let ut=E.source,ot=m.get(ut);ot===void 0&&(ot={},m.set(ut,ot));let vt=et(E);if(vt!==R.__cacheKey){ot[vt]===void 0&&(ot[vt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ot[vt].usedTimes++;let St=ot[R.__cacheKey];St!==void 0&&(ot[R.__cacheKey].usedTimes--,St.usedTimes===0&&$(E)),R.__cacheKey=vt,R.__webglTexture=ot[vt].texture}return W}function ee(R,E,W){return Math.floor(Math.floor(R/W)/E)}function Ie(R,E,W,ut){let vt=R.updateRanges;if(vt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,W,ut,E.data);else{vt.sort((at,P)=>at.start-P.start);let St=0;for(let at=1;at<vt.length;at++){let P=vt[St],j=vt[at],ht=P.start+P.count,pt=ee(j.start,E.width,4),gt=ee(P.start,E.width,4);j.start<=ht+1&&pt===gt&&ee(j.start+j.count-1,E.width,4)===pt?P.count=Math.max(P.count,j.start+j.count-P.start):(++St,vt[St]=j)}vt.length=St+1;let it=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),H=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let at=0,P=vt.length;at<P;at++){let j=vt[at],ht=Math.floor(j.start/4),pt=Math.ceil(j.count/4),gt=ht%E.width,Tt=Math.floor(ht/E.width),Gt=pt,dt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(i.TEXTURE_2D,0,gt,Tt,Gt,dt,W,ut,E.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,H)}}function Ee(R,E,W){let ut=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ut=i.TEXTURE_3D);let ot=be(R,E),vt=E.source;e.bindTexture(ut,R.__webglTexture,i.TEXTURE0+W);let St=n.get(vt);if(vt.version!==St.__version||ot===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let dt=he.getPrimaries(he.workingColorSpace),k=E.colorSpace===Oi?null:he.getPrimaries(E.colorSpace),X=E.colorSpace===Oi||dt===k?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,X)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let nt=v(E.image,!1,s.maxTextureSize);nt=_t(E,nt);let H=r.convert(E.format,E.colorSpace),at=r.convert(E.type),P=_(E.internalFormat,H,at,E.normalized,E.colorSpace,E.isVideoTexture);te(ut,E);let j,ht=E.mipmaps,pt=E.isVideoTexture!==!0,gt=St.__version===void 0||ot===!0,Tt=vt.dataReady,Gt=S(E,nt);if(E.isDepthTexture)P=f(E.format===mi,E.type),gt&&(pt?e.texStorage2D(i.TEXTURE_2D,1,P,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,P,nt.width,nt.height,0,H,at,null));else if(E.isDataTexture)if(ht.length>0){pt&&gt&&e.texStorage2D(i.TEXTURE_2D,Gt,P,ht[0].width,ht[0].height);for(let dt=0,k=ht.length;dt<k;dt++)j=ht[dt],pt?Tt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,j.width,j.height,H,at,j.data):e.texImage2D(i.TEXTURE_2D,dt,P,j.width,j.height,0,H,at,j.data);E.generateMipmaps=!1}else pt?(gt&&e.texStorage2D(i.TEXTURE_2D,Gt,P,nt.width,nt.height),Tt&&Ie(E,nt,H,at)):e.texImage2D(i.TEXTURE_2D,0,P,nt.width,nt.height,0,H,at,nt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){pt&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,P,ht[0].width,ht[0].height,nt.depth);for(let dt=0,k=ht.length;dt<k;dt++)if(j=ht[dt],E.format!==ti)if(H!==null)if(pt){if(Tt)if(E.layerUpdates.size>0){let X=Bh(j.width,j.height,E.format,E.type);for(let Z of E.layerUpdates){let rt=j.data.subarray(Z*X/j.data.BYTES_PER_ELEMENT,(Z+1)*X/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,Z,j.width,j.height,1,H,rt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,j.width,j.height,nt.depth,H,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,P,j.width,j.height,nt.depth,0,j.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?Tt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,j.width,j.height,nt.depth,H,at,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,P,j.width,j.height,nt.depth,0,H,at,j.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{pt&&gt&&e.texStorage2D(i.TEXTURE_2D,Gt,P,ht[0].width,ht[0].height);for(let dt=0,k=ht.length;dt<k;dt++)j=ht[dt],E.format!==ti?H!==null?pt?Tt&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,j.width,j.height,H,j.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,P,j.width,j.height,0,j.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?Tt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,j.width,j.height,H,at,j.data):e.texImage2D(i.TEXTURE_2D,dt,P,j.width,j.height,0,H,at,j.data)}else if(E.isDataArrayTexture)if(pt){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,P,nt.width,nt.height,nt.depth),Tt)if(E.layerUpdates.size>0){let dt=Bh(nt.width,nt.height,E.format,E.type);for(let k of E.layerUpdates){let X=nt.data.subarray(k*dt/nt.data.BYTES_PER_ELEMENT,(k+1)*dt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,k,nt.width,nt.height,1,H,at,X)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,H,at,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,nt.width,nt.height,nt.depth,0,H,at,nt.data);else if(E.isData3DTexture)pt?(gt&&e.texStorage3D(i.TEXTURE_3D,Gt,P,nt.width,nt.height,nt.depth),Tt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,H,at,nt.data)):e.texImage3D(i.TEXTURE_3D,0,P,nt.width,nt.height,nt.depth,0,H,at,nt.data);else if(E.isFramebufferTexture){if(gt)if(pt)e.texStorage2D(i.TEXTURE_2D,Gt,P,nt.width,nt.height);else{let dt=nt.width,k=nt.height;for(let X=0;X<Gt;X++)e.texImage2D(i.TEXTURE_2D,X,P,dt,k,0,H,at,null),dt>>=1,k>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let dt=i.canvas;if(dt.getAttribute("content")!=="drawable"&&dt.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==dt){dt.appendChild(nt),d.add(E),dt.onpaint=rt=>{let ft=rt.changedElements;for(let Et of d)ft.includes(Et.image)&&(Et.needsUpdate=!0)},dt.requestPaint();return}let k;try{k=dt.getElementImageDefaultSize(nt)}catch(rt){if(rt.name!=="InvalidStateError")throw rt;dt.requestPaint();return}let X=Math.ceil(k.width),Z=Math.ceil(k.height);if(X===0||Z===0)return;(gt||R.__width!==X||R.__height!==Z)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,X,Z,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=X,R.__height=Z),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,nt,{width:X,height:Z}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ht.length>0){if(pt&&gt){let dt=It(ht[0]);e.texStorage2D(i.TEXTURE_2D,Gt,P,dt.width,dt.height)}for(let dt=0,k=ht.length;dt<k;dt++)j=ht[dt],pt?Tt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,H,at,j):e.texImage2D(i.TEXTURE_2D,dt,P,H,at,j);E.generateMipmaps=!1}else if(pt){if(gt){let dt=It(nt);e.texStorage2D(i.TEXTURE_2D,Gt,P,dt.width,dt.height)}Tt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,H,at,nt)}else e.texImage2D(i.TEXTURE_2D,0,P,H,at,nt);w(E)&&E.mipmapsAutoUpdate===!0&&M(ut),St.__version=vt.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Je(R,E,W){if(E.image.length!==6)return;let ut=be(R,E),ot=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+W);let vt=n.get(ot);if(ot.version!==vt.__version||ut===!0){e.activeTexture(i.TEXTURE0+W);let St=he.getPrimaries(he.workingColorSpace),it=E.colorSpace===Oi?null:he.getPrimaries(E.colorSpace),nt=E.colorSpace===Oi||St===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let H=E.isCompressedTexture||E.image[0].isCompressedTexture,at=E.image[0]&&E.image[0].isDataTexture,P=[];for(let Z=0;Z<6;Z++)!H&&!at?P[Z]=v(E.image[Z],!0,s.maxCubemapSize):P[Z]=at?E.image[Z].image:E.image[Z],P[Z]=_t(E,P[Z]);let j=P[0],ht=r.convert(E.format,E.colorSpace),pt=r.convert(E.type),gt=_(E.internalFormat,ht,pt,E.normalized,E.colorSpace),Tt=E.isVideoTexture!==!0,Gt=vt.__version===void 0||ut===!0,dt=ot.dataReady,k=S(E,j);te(i.TEXTURE_CUBE_MAP,E);let X;if(E.isDepthTexture){if(gt=f(E.format===mi,E.type),Gt)if(Tt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,j.width,j.height);else for(let Z=0;Z<6;Z++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,gt,j.width,j.height,0,ht,pt,null)}else if(H){Tt&&Gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,k,gt,j.width,j.height);for(let Z=0;Z<6;Z++){X=P[Z].mipmaps;for(let rt=0;rt<X.length;rt++){let ft=X[rt];E.format!==ti?ht!==null?Tt?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,rt,0,0,ft.width,ft.height,ht,ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,rt,gt,ft.width,ft.height,0,ft.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,rt,0,0,ft.width,ft.height,ht,pt,ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,rt,gt,ft.width,ft.height,0,ht,pt,ft.data)}}}else{if(X=E.mipmaps,Tt&&Gt){X.length>0&&k++;let Z=It(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,k,gt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(at){Tt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,P[Z].width,P[Z].height,ht,pt,P[Z].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,gt,P[Z].width,P[Z].height,0,ht,pt,P[Z].data);for(let rt=0;rt<X.length;rt++){let Et=X[rt].image[Z].image;Tt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,rt+1,0,0,Et.width,Et.height,ht,pt,Et.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,rt+1,gt,Et.width,Et.height,0,ht,pt,Et.data)}}else{Tt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ht,pt,P[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,gt,ht,pt,P[Z]);for(let rt=0;rt<X.length;rt++){let ft=X[rt];Tt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,rt+1,0,0,ht,pt,ft.image[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,rt+1,gt,ht,pt,ft.image[Z])}}}w(E)&&E.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),vt.__version=ot.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function ye(R,E,W,ut,ot,vt){let St=r.convert(W.format,W.colorSpace),it=r.convert(W.type),nt=_(W.internalFormat,St,it,W.normalized,W.colorSpace),H=n.get(E),at=n.get(W);if(at.__renderTarget=E,!H.__hasExternalTextures){let P=Math.max(1,E.width>>vt),j=Math.max(1,E.height>>vt);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,vt,nt,P,j,E.depth,0,St,it,null):e.texImage2D(ot,vt,nt,P,j,0,St,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),ct(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,ot,at.__webglTexture,0,xt(E)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,ot,at.__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function yn(R,E,W){if(i.bindRenderbuffer(i.RENDERBUFFER,R),E.depthBuffer){let ut=E.depthTexture,ot=ut&&ut.isDepthTexture?ut.type:null,vt=f(E.stencilBuffer,ot),St=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ct(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt(E),vt,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt(E),vt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,vt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,R)}else{let ut=E.textures;for(let ot=0;ot<ut.length;ot++){let vt=ut[ot],St=r.convert(vt.format,vt.colorSpace),it=r.convert(vt.type),nt=_(vt.internalFormat,St,it,vt.normalized,vt.colorSpace);ct(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt(E),nt,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt(E),nt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,nt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ge(R,E,W){let ut=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ot=n.get(E.depthTexture);ot.__renderTarget=E;let vt=ut?E.depthTexture.image[0]:E.depthTexture.image;(!ot.__webglTexture||vt.width!==E.width||vt.height!==E.height)&&(vt.width=E.width,vt.height=E.height,E.depthTexture.needsUpdate=!0),ut?bt(E.depthTexture,0):Mt(E.depthTexture,0);let St=ot.__webglTexture,it=xt(E),nt=ut?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,H=E.depthTexture.format===mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===li)ct(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,nt,St,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,H,nt,St,0);else if(E.depthTexture.format===mi)ct(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,nt,St,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,H,nt,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function U(R){let E=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let ut=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ut){let ot=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ut.removeEventListener("dispose",ot)};ut.addEventListener("dispose",ot),E.__depthDisposeCallback=ot}E.__boundDepthTexture=ut}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let ut=0;ut<6;ut++)Ge(E.__webglFramebuffer[ut],R,ut);else R.texture.mipmaps.length>0?Ge(E.__webglFramebuffer[0],R,0):Ge(E.__webglFramebuffer,R,0);else if(W){E.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ut]),E.__webglDepthbuffer[ut]===void 0)E.__webglDepthbuffer[ut]=i.createRenderbuffer(),yn(E.__webglDepthbuffer[ut],R,!1);else{let ot=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=E.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,vt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),yn(E.__webglDepthbuffer,R,!1);else{let ot=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,vt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function J(R,E,W){let ut=n.get(R);E!==void 0&&ye(ut.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&U(R)}function st(R){let E=R.texture,W=n.get(R),ut=n.get(E);R.addEventListener("dispose",D),L(R);let ot=R.textures,vt=R.isWebGLCubeRenderTarget===!0,St=ot.length>1;if(St||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=E.version,a.memory.textures++),vt){W.__webglFramebuffer=[];for(let it=0;it<6;it++)if(E.mipmaps.length>0){W.__webglFramebuffer[it]=[];for(let nt=0;nt<E.mipmaps.length;nt++)W.__webglFramebuffer[it][nt]=i.createFramebuffer()}else W.__webglFramebuffer[it]=i.createFramebuffer()}else{if(E.mipmaps.length>0){W.__webglFramebuffer=[];for(let it=0;it<E.mipmaps.length;it++)W.__webglFramebuffer[it]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(St)for(let it=0,nt=ot.length;it<nt;it++){let H=n.get(ot[it]);H.__webglTexture===void 0&&(H.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&ct(R)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let it=0;it<ot.length;it++){let nt=ot[it];W.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[it]);let H=r.convert(nt.format,nt.colorSpace),at=r.convert(nt.type),P=_(nt.internalFormat,H,at,nt.normalized,nt.colorSpace,R.isXRRenderTarget===!0),j=xt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,P,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,W.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),yn(W.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),te(i.TEXTURE_CUBE_MAP,E);for(let it=0;it<6;it++)if(E.mipmaps.length>0)for(let nt=0;nt<E.mipmaps.length;nt++)ye(W.__webglFramebuffer[it][nt],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,nt);else ye(W.__webglFramebuffer[it],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);w(E)?M(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(St){for(let it=0,nt=ot.length;it<nt;it++){let H=ot[it],at=n.get(H),P=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(P=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,at.__webglTexture),te(P,H),ye(W.__webglFramebuffer,R,H,i.COLOR_ATTACHMENT0+it,P,0),w(H)&&M(P)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(it=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,ut.__webglTexture),te(it,E),E.mipmaps.length>0)for(let nt=0;nt<E.mipmaps.length;nt++)ye(W.__webglFramebuffer[nt],R,E,i.COLOR_ATTACHMENT0,it,nt);else ye(W.__webglFramebuffer,R,E,i.COLOR_ATTACHMENT0,it,0);w(E)?M(it):E.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&U(R)}function C(R){let E=R.textures;for(let W=0,ut=E.length;W<ut;W++){let ot=E[W];if(w(ot)&&ot.mipmapsAutoUpdate===!0){let vt=b(R),St=n.get(ot).__webglTexture;e.bindTexture(vt,St),M(vt),e.unbindTexture()}}}let mt=[];function Nt(R){if(R.samples>0){if(ct(R)===!1){let E=R.textures,W=R.width,ut=R.height,ot=i.COLOR_BUFFER_BIT,vt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(R),it=E.length>1;if(it)for(let H=0;H<E.length;H++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let H=0;H<E.length;H++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[H]);let at=n.get(E[H]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,at,0)}i.blitFramebuffer(0,0,W,ut,0,0,W,ut,ot,i.NEAREST),l===!0&&(mt.length=0,mt.push(i.COLOR_ATTACHMENT0+H),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&mt.push(vt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,mt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let H=0;H<E.length;H++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,St.__webglColorRenderbuffer[H]);let at=n.get(E[H]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.TEXTURE_2D,at,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let E=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function xt(R){return Math.min(s.maxSamples,R.samples)}function ct(R){let E=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Vt(R){let E=a.render.frame;h.get(R)!==E&&(h.set(R,E),R.update())}function _t(R,E){let W=R.colorSpace,ut=R.format,ot=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==zr&&W!==Oi&&(he.getTransfer(W)===Me?(ut!==ti||ot!==bn)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",W)),E}function It(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Yt,this.resetTextureUnits=z,this.getTextureUnits=wt,this.setTextureUnits=Ct,this.setTexture2D=Mt,this.setTexture2DArray=Dt,this.setTexture3D=Ht,this.setTextureCube=bt,this.rebindTextures=J,this.setupRenderTarget=st,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=U,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=ct,this.dispose=V}function Rv(i,t){function e(n,s=Oi){let r,a=he.getTransfer(s);if(n===bn)return i.UNSIGNED_BYTE;if(n===hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ul)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Eh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Sh)return i.BYTE;if(n===bh)return i.SHORT;if(n===ur)return i.UNSIGNED_SHORT;if(n===cl)return i.INT;if(n===jn)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===Qn)return i.HALF_FLOAT;if(n===Th)return i.ALPHA;if(n===Ah)return i.RGB;if(n===ti)return i.RGBA;if(n===li)return i.DEPTH_COMPONENT;if(n===mi)return i.DEPTH_STENCIL;if(n===dl)return i.RED;if(n===fl)return i.RED_INTEGER;if(n===ts)return i.RG;if(n===pl)return i.RG_INTEGER;if(n===ml)return i.RGBA_INTEGER;if(n===va||n===ya||n===Ma||n===Sa)if(a===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gl||n===xl||n===_l||n===vl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yl||n===Ml||n===Sl||n===bl||n===El||n===ba||n===wl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yl||n===Ml)return a===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===bl)return r.COMPRESSED_R11_EAC;if(n===El)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ba)return r.COMPRESSED_RG11_EAC;if(n===wl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Tl||n===Al||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Tl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Al)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Il)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ll)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ul)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ol)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kl||n===Gl||n===Hl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===kl)return a===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vl||n===Wl||n===Ea||n===Xl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ws?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Cv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Iv=`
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

}`,$h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new na(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new fi({vertexShader:Cv,fragmentShader:Iv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Re(new di(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zh=class extends ci{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,m=null,g=null,y=typeof XRWebGLBinding<"u",x=new $h,p={},v=e.getContextAttributes(),w=null,M=null,b=[],_=[],f=new Bt,S=null,L=null,T=new un;T.viewport=new Le;let N=new un;N.viewport=new Le;let D=[T,N],I=new al,O=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let Mt=b[et];return Mt===void 0&&(Mt=new nr,b[et]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function(et){let Mt=b[et];return Mt===void 0&&(Mt=new nr,b[et]=Mt),Mt.getGripSpace()},this.getHand=function(et){let Mt=b[et];return Mt===void 0&&(Mt=new nr,b[et]=Mt),Mt.getHandSpace()};function Q(et){let Mt=_.indexOf(et.inputSource);if(Mt===-1)return;let Dt=b[Mt];Dt!==void 0&&(Dt.update(et.inputSource,et.frame,c||a),Dt.dispatchEvent({type:et.type,data:et.inputSource}))}function $(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",lt);for(let et=0;et<b.length;et++){let Mt=_[et];Mt!==null&&(_[et]=null,b[et].disconnect(Mt))}O=null,V=null,x.reset();for(let et in p)delete p[et];if(t.setRenderTarget(w),m=null,u=null,d=null,s=null,M=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(f.width,f.height,!1),L!==null){let et=L.camera;et.fov=L.fov,et.zoom=L.zoom,et.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",$),s.addEventListener("inputsourceschange",lt),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(f),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Dt=null,Ht=null,bt=null;v.depth&&(bt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Dt=v.stencil?mi:li,Ht=v.stencil?ws:jn);let Xt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Xt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Cn(u.textureWidth,u.textureHeight,{format:ti,type:bn,depthTexture:new Pi(u.textureWidth,u.textureHeight,Ht,void 0,void 0,void 0,void 0,void 0,void 0,Dt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Dt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Dt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new Cn(m.framebufferWidth,m.framebufferHeight,{format:ti,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Yt.setContext(s),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function lt(et){for(let Mt=0;Mt<et.removed.length;Mt++){let Dt=et.removed[Mt],Ht=_.indexOf(Dt);Ht>=0&&(_[Ht]=null,b[Ht].disconnect(Dt))}for(let Mt=0;Mt<et.added.length;Mt++){let Dt=et.added[Mt],Ht=_.indexOf(Dt);if(Ht===-1){for(let Xt=0;Xt<b.length;Xt++)if(Xt>=_.length){_.push(Dt),Ht=Xt;break}else if(_[Xt]===null){_[Xt]=Dt,Ht=Xt;break}if(Ht===-1)break}let bt=b[Ht];bt&&bt.connect(Dt)}}function q(et,Mt){Mt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(Mt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let Mt=et.near,Dt=et.far;x.texture!==null&&(x.depthNear>0&&(Mt=x.depthNear),x.depthFar>0&&(Dt=x.depthFar)),I.near=N.near=T.near=Mt,I.far=N.far=T.far=Dt,(O!==I.near||V!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),O=I.near,V=I.far),I.layers.mask=et.layers.mask|6,T.layers.mask=I.layers.mask&-5,N.layers.mask=I.layers.mask&-3;let Ht=et.parent,bt=I.cameras;q(I,Ht);for(let Xt=0;Xt<bt.length;Xt++)q(bt[Xt],Ht);I.projectionMatrix.copy(T.projectionMatrix),I.projectionMatrixInverse.copy(T.projectionMatrixInverse),L===null&&et.isPerspectiveCamera&&(L={camera:et,fov:et.fov,zoom:et.zoom}),z(et,I,Ht)};function z(et,Mt,Dt){Dt===null?et.matrix.copy(Mt.matrixWorld):(et.matrix.copy(Dt.matrixWorld),et.matrix.invert(),et.matrix.multiply(Mt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(Mt.projectionMatrix),et.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Hr*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(et){l=et,u!==null&&(u.fixedFoveation=et),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=et)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(I)},this.getCameraTexture=function(et){return p[et]};let wt=null;function Ct(et,Mt){if(h=Mt.getViewerPose(c||a),g=Mt,h!==null){let Dt=h.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let Ht=!1;Dt.length!==I.cameras.length&&(I.cameras.length=0,Ht=!0);for(let zt=0;zt<Dt.length;zt++){let te=Dt[zt],be=null;if(m!==null)be=m.getViewport(te);else{let Ie=d.getViewSubImage(u,te);be=Ie.viewport,zt===0&&(t.setRenderTargetTextures(M,Ie.colorTexture,Ie.depthStencilTexture),t.setRenderTarget(M))}let ee=D[zt];ee===void 0&&(ee=new un,ee.layers.enable(zt),ee.viewport=new Le,D[zt]=ee),ee.matrix.fromArray(te.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(te.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(be.x,be.y,be.width,be.height),zt===0&&(I.matrix.copy(ee.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ht===!0&&I.cameras.push(ee)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let zt=d.getDepthInformation(Dt[0]);zt&&zt.isValid&&zt.texture&&x.init(zt,s.renderState)}if(bt&&bt.includes("camera-access")&&y){t.state.unbindTexture(),d=n.getBinding();for(let zt=0;zt<Dt.length;zt++){let te=Dt[zt].camera;if(te){let be=p[te];be||(be=new na,p[te]=be);let ee=d.getCameraImage(te);be.sourceTexture=ee}}}}for(let Dt=0;Dt<b.length;Dt++){let Ht=_[Dt],bt=b[Dt];Ht!==null&&bt!==void 0&&bt.update(Ht,Mt,c||a)}wt&&wt(et,Mt),Mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Mt}),g=null}let Yt=new zf;Yt.setAnimationLoop(Ct),this.setAnimationLoop=function(et){wt=et},this.dispose=function(){}}},Pv=new de,Zf=new Kt;Zf.set(-1,0,0,0,1,0,0,0,1);function Lv(i,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,Uh(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,v,w,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(x,p):p.isMeshLambertMaterial?(r(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(x,p),d(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(x,p),u(x,p),p.isMeshPhysicalMaterial&&m(x,p,M)):p.isMeshMatcapMaterial?(r(x,p),g(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),y(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(a(x,p),p.isLineDashedMaterial&&o(x,p)):p.isPointsMaterial?l(x,p,v,w):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===Ye&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===Ye&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let v=t.get(p),w=v.envMap,M=v.envMapRotation;w&&(x.envMap.value=w,x.envMapRotation.value.setFromMatrix4(Pv.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Zf),x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function a(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function o(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,v,w){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*v,x.scale.value=w*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function d(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function u(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function m(x,p,v){x.ior.value=p.ior,p.diffuseRoughness>0&&(x.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ye&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.retroreflectivity>0&&(x.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,p){p.matcap&&(x.matcap.value=p.matcap)}function y(x,p){let v=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Dv(i,t,e,n){let s={},r={};function a(v,w){let M=w.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,w){let M=s[v.id];M===void 0&&(g(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",x));let b=w.program;n.updateUBOMapping(v,b);let _=t.render.frame;r[v.id]!==_&&(c(v),r[v.id]=_)}function l(v){let w=i.createBuffer(),M=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(v){let w=s[v.id],M=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let _=0,f=M.length;_<f;_++){let S=M[_];if(Array.isArray(S))for(let L=0,T=S.length;L<T;L++)h(S[L],_,L,b);else h(S,_,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,w,M,b){if(u(v,w,M,b)===!0){let _=v.__offset,f=v.value;if(Array.isArray(f)){let S=0;for(let L=0;L<f.length;L++){let T=f[L],N=y(T,!0);d(T,v.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(f,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,v.__data)}}function d(v,w,M){typeof v=="number"||typeof v=="boolean"?w[M]=v:v.isMatrix3?(w[M]=v.elements[0],w[M+1]=v.elements[1],w[M+2]=v.elements[2],w[M+3]=0,w[M+4]=v.elements[3],w[M+5]=v.elements[4],w[M+6]=v.elements[5],w[M+7]=0,w[M+8]=v.elements[6],w[M+9]=v.elements[7],w[M+10]=v.elements[8],w[M+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-M),M):v.toArray(w,M)}function u(v,w,M,b){let _=v.value,f=w+"_"+M;if(Array.isArray(_)){b[f]===void 0&&(b[f]=[]);let S=b[f],L=!1;for(let T=0;T<_.length;T++)m(_[T],S,T)===!0&&(L=!0);return L}return m(_,b,f)}function m(v,w,M){if(w[M]===void 0)return typeof v=="number"||typeof v=="boolean"?w[M]=v:ArrayBuffer.isView(v)?w[M]=v.slice():w[M]=v.clone(),!0;{let b=w[M];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return w[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function g(v){let w=v.uniforms,M=0,b=16;for(let f=0,S=w.length;f<S;f++){let L=Array.isArray(w[f])?w[f]:[w[f]];for(let T=0,N=L.length;T<N;T++){let D=L[T],I=Array.isArray(D.value)?D.value:[D.value],O=Array.isArray(w[f])||Array.isArray(D.value),V=M;for(let $=0,lt=I.length;$<lt;$++){let q=I[$],z=y(q,O),wt=M%b,Ct=wt%z.boundary,Yt=wt+Ct;M+=Ct,Yt!==0&&b-Yt<z.storage&&(M+=b-Yt),$===0&&(V=M),M+=z.storage}let Q=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new Q((M-V)/Float32Array.BYTES_PER_ELEMENT),D.__offset=V}}let _=M%b;return _>0&&(M+=b-_),v.__size=M,v.__cache={},this}function y(v,w){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function x(v){let w=v.target;w.removeEventListener("dispose",x),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var Nv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gi=null;function Uv(){return gi===null&&(gi=new Jr(Nv,16,16,ts,Qn),gi.name="DFG_LUT",gi.minFilter=mn,gi.magFilter=mn,gi.wrapS=ai,gi.wrapT=ai,gi.generateMipmaps=!1,gi.needsUpdate=!0),gi}var Kl=class{constructor(t={}){let{canvas:e=hf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:m=bn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=m,x=new Set([ml,pl,fl]),p=new Set([bn,jn,ur,ws,hl,ul]),v=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,_=null,f=[],S=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,N=!1,D=null,I=null,O=null,V=null;this._outputColorSpace=He;let Q=0,$=0,lt=null,q=-1,z=null,wt=new Le,Ct=new Le,Yt=null,et=new $t(0),Mt=0,Dt=e.width,Ht=e.height,bt=1,Xt=null,De=null,zt=new Le(0,0,Dt,Ht),te=new Le(0,0,Dt,Ht),be=!1,ee=new Yi,Ie=new Fo,Ee=!1,Je=!1,ye=new de,yn=new F,Ge=new Le,U={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},J=!1;function st(){return lt===null?bt:1}let C=n;function mt(A,B){return e.getContext(A,B)}let Nt,xt,ct,Vt,_t,It,R,E,W,ut,ot,vt,St,it,nt,H,at,P,j,ht,pt,gt,Tt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",k,!1),e.addEventListener("webglcontextrestored",X,!1),e.addEventListener("webglcontextcreationerror",Z,!1),C===null){let B="webgl2";if(C=mt(B,A),C===null)throw mt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(A){throw e.removeEventListener("webglcontextlost",k,!1),e.removeEventListener("webglcontextrestored",X,!1),e.removeEventListener("webglcontextcreationerror",Z,!1),Zt("WebGLRenderer: "+A.message),A}function Gt(){Nt=new qx(C),Nt.init(),pt=new Rv(C,Nt),xt=new Ux(C,Nt,t,pt),ct=new Tv(C,Nt),xt.reversedDepthBuffer&&u&&ct.buffers.depth.setReversed(!0),I=C.createFramebuffer(),O=C.createFramebuffer(),V=C.createFramebuffer(),Vt=new Zx(C),_t=new dv,It=new Av(C,Nt,ct,_t,xt,pt,Vt),R=new Xx(T),E=new $m(C),gt=new Dx(C,E),W=new Yx(C,E,Vt,gt),ut=new Kx(C,W,E,gt,Vt),P=new Jx(C,xt,It),nt=new Fx(_t),ot=new uv(T,R,Nt,xt,gt,nt),vt=new Lv(T,_t),St=new pv,it=new yv(Nt),at=new Lx(T,R,ct,ut,g,l),H=new wv(T,ut,xt),Tt=new Dv(C,Vt,xt,ct),j=new Nx(C,Nt,Vt),ht=new $x(C,Nt,Vt),Vt.programs=ot.programs,T.capabilities=xt,T.extensions=Nt,T.properties=_t,T.renderLists=St,T.shadowMap=H,T.state=ct,T.info=Vt}y!==bn&&(L=new Qx(y,e.width,e.height,o,s,r));let dt=new Zh(T,C);this.xr=dt,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let A=Nt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Nt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(A){A===void 0||A===bt||(bt=A,this.setSize(Dt,Ht,!1))},this.getSize=function(A){return A.set(Dt,Ht)},this.setSize=function(A,B,tt=!0){if(dt.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}Dt=A,Ht=B,e.width=Math.floor(A*bt),e.height=Math.floor(B*bt),tt===!0&&(e.style.width=A+"px",e.style.height=B+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(Dt*bt,Ht*bt).floor()},this.setDrawingBufferSize=function(A,B,tt){Dt=A,Ht=B,bt=tt,e.width=Math.floor(A*tt),e.height=Math.floor(B*tt),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,A,B)},this.setEffects=function(A){if(y===bn){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let B=0;B<A.length;B++)if(A[B].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(wt)},this.getViewport=function(A){return A.copy(zt)},this.setViewport=function(A,B,tt,Y){A.isVector4?zt.set(A.x,A.y,A.z,A.w):zt.set(A,B,tt,Y),ct.viewport(wt.copy(zt).multiplyScalar(st()).round())},this.getScissor=function(A){return A.copy(te)},this.setScissor=function(A,B,tt,Y){A.isVector4?te.set(A.x,A.y,A.z,A.w):te.set(A,B,tt,Y),ct.scissor(Ct.copy(te).multiplyScalar(st()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(A){ct.setScissorTest(be=A)},this.setOpaqueSort=function(A){Xt=A},this.setTransparentSort=function(A){De=A},this.getClearColor=function(A){return A.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor(...arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,tt=!0){let Y=0;if(A){let K=!1;if(lt!==null){let At=lt.texture.format;K=x.has(At)}if(K){let At=lt.texture.type,Ft=p.has(At),Rt=at.getClearColor(),Lt=at.getClearAlpha(),Wt=Rt.r,Jt=Rt.g,ce=Rt.b;Ft?(v[0]=Wt,v[1]=Jt,v[2]=ce,v[3]=Lt,C.clearBufferuiv(C.COLOR,0,v)):(w[0]=Wt,w[1]=Jt,w[2]=ce,w[3]=Lt,C.clearBufferiv(C.COLOR,0,w))}else Y|=C.COLOR_BUFFER_BIT}B&&(Y|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(Y|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&C.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){e.removeEventListener("webglcontextlost",k,!1),e.removeEventListener("webglcontextrestored",X,!1),e.removeEventListener("webglcontextcreationerror",Z,!1),L!==null&&L.dispose(),at.dispose(),St.dispose(),it.dispose(),It.dispose(),_t.dispose(),R.dispose(),ut.dispose(),W.dispose(),gt.dispose(),Tt.dispose(),ot.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",pe),dt.removeEventListener("sessionend",Mn),Tn.stop()};function k(A){A.preventDefault(),Lh("WebGLRenderer: Context Lost."),N=!0}function X(){Lh("WebGLRenderer: Context Restored."),N=!1;let A=Vt.autoReset,B=H.enabled,tt=H.autoUpdate,Y=H.needsUpdate,K=H.type;Gt(),Vt.autoReset=A,H.enabled=B,H.autoUpdate=tt,H.needsUpdate=Y,H.type=K}function Z(A){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function rt(A){let B=A.target;B.removeEventListener("dispose",rt),ft(B)}function ft(A){Et(A),_t.remove(A)}function Et(A){let B=_t.get(A).programs;B!==void 0&&(B.forEach(function(tt){ot.releaseProgram(tt)}),(A.isShaderMaterial||A.isNodeMaterial)&&ot.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,tt,Y,K,At){B===null&&(B=U);let Ft=K.isMesh&&K.matrixWorld.determinantAffine()<0,Rt=Jp(A,B,tt,Y,K);ct.setMaterial(Y,Ft);let Lt=tt.index,Wt=1;if(Y.wireframe===!0){if(Lt=W.getWireframeAttribute(tt),Lt===void 0)return;Wt=2}let Jt=tt.drawRange,ce=tt.attributes.position,kt=Jt.start*Wt,ae=(Jt.start+Jt.count)*Wt;At!==null&&(kt=Math.max(kt,At.start*Wt),ae=Math.min(ae,(At.start+At.count)*Wt)),Lt!==null?(kt=Math.max(kt,0),ae=Math.min(ae,Lt.count)):ce!=null&&(kt=Math.max(kt,0),ae=Math.min(ae,ce.count));let ze=ae-kt;if(ze<0||ze===1/0)return;gt.setup(K,Y,Rt,tt,Lt);let Pe,Ae=j;if(Lt!==null&&(Pe=E.get(Lt),Ae=ht,Ae.setIndex(Pe)),K.isMesh)Y.wireframe===!0?(ct.setLineWidth(Y.wireframeLinewidth*st()),Ae.setMode(C.LINES)):Ae.setMode(C.TRIANGLES);else if(K.isLine){let on=Y.linewidth;on===void 0&&(on=1),ct.setLineWidth(on*st()),K.isLineSegments?Ae.setMode(C.LINES):K.isLineLoop?Ae.setMode(C.LINE_LOOP):Ae.setMode(C.LINE_STRIP)}else K.isPoints?Ae.setMode(C.POINTS):K.isSprite&&Ae.setMode(C.TRIANGLES);if(K.isBatchedMesh)if(Nt.get("WEBGL_multi_draw"))Ae.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let on=K._multiDrawStarts,Ot=K._multiDrawCounts,pn=K._multiDrawCount,_e=Lt?E.get(Lt).bytesPerElement:1,us=_t.get(Y).currentProgram.getUniforms();for(let ln=0;ln<pn;ln++)us.setValue(C,"_gl_DrawID",ln),Ae.render(on[ln]/_e,Ot[ln])}else if(K.isInstancedMesh)Ae.renderInstances(kt,ze,K.count);else if(tt.isInstancedBufferGeometry){let on=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Ot=Math.min(tt.instanceCount,on);Ae.renderInstances(kt,ze,Ot)}else Ae.render(kt,ze)};function Ut(A,B,tt,Y){D!==null&&A.isNodeMaterial&&D.setObject(Y,A),Ee===!0&&nt.setState(A,tt,!1),A.transparent===!0&&A.side===kn&&A.forceSinglePass===!1?(A.side=Ye,A.needsUpdate=!0,Rr(A,B,Y),A.side=ji,A.needsUpdate=!0,Rr(A,B,Y),A.side=kn):Rr(A,B,Y)}this.compile=function(A,B,tt=null){tt===null&&(tt=A),D!==null&&D.renderStart(A,B,tt),_=it.get(tt),_.init(B),S.push(_),tt.traverseVisible(function(K){K.isLight&&K.layers.test(B.layers)&&(_.pushLight(K),K.castShadow&&_.pushShadow(K))}),A!==tt&&A.traverseVisible(function(K){K.isLight&&K.layers.test(B.layers)&&(_.pushLight(K),K.castShadow&&_.pushShadow(K))}),_.setupLights(),D!==null&&D.updateLights(_.state.lightsArray),Je=this.localClippingEnabled,Ee=nt.init(this.clippingPlanes,Je),Ee===!0&&nt.setGlobalState(this.clippingPlanes,B),D!==null&&H.render(_.state.shadowsArray,tt,B);let Y=new Set;return A.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let At=K.material;if(At)if(Array.isArray(At))for(let Ft=0;Ft<At.length;Ft++){let Rt=At[Ft];Ut(Rt,tt,B,K),Y.add(Rt)}else Ut(At,tt,B,K),Y.add(At)}),_=S.pop(),D!==null&&D.renderEnd(),Y},this.compileAsync=function(A,B,tt=null){let Y=this.compile(A,B,tt);return new Promise(K=>{function At(){if(Y.forEach(function(Ft){let Lt=_t.get(Ft).currentProgram;(Lt===void 0||Lt.isReady())&&Y.delete(Ft)}),Y.size===0){K(A);return}setTimeout(At,10)}Nt.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let le=null;function we(A){le&&le(A)}function pe(){Tn.stop()}function Mn(){Tn.start()}let Tn=new zf;Tn.setAnimationLoop(we),typeof self<"u"&&Tn.setContext(self),this.setAnimationLoop=function(A){le=A,dt.setAnimationLoop(A),A===null?Tn.stop():Tn.start()},dt.addEventListener("sessionstart",pe),dt.addEventListener("sessionend",Mn),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;D!==null&&D.renderStart(A,B);let tt=dt.enabled===!0&&dt.isPresenting===!0,Y=L!==null&&(lt===null||tt)&&L.begin(T,lt);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(B),B=dt.getCamera()),A.isScene===!0&&A.onBeforeRender(T,A,B,lt),_=it.get(A,S.length),_.init(B),_.state.textureUnits=It.getTextureUnits(),S.push(_),ye.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Ie.setFromArrayCamera(B):ee.setFromProjectionMatrix(ye,Fn,B.reversedDepth),Je=this.localClippingEnabled,Ee=nt.init(this.clippingPlanes,Je),b=St.get(A,f.length),b.init(),f.push(b),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let Ft=T.xr.getDepthSensingMesh();Ft!==null&&Ha(Ft,B,-1/0,T.sortObjects)}Ha(A,B,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(_.state.lightsArray),T.sortObjects===!0&&b.sort(Xt,De),J=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,J&&at.addToRenderList(b,A),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&nt.beginShadows();let K=_.state.shadowsArray;if(H.render(K,A,B),Ee===!0&&nt.endShadows(),(Y&&L.hasRenderPass())===!1){let Ft=b.opaque,Rt=b.transmissive;if(_.setupLights(),B.isArrayCamera){let Lt=B.cameras;if(Rt.length>0)for(let Wt=0,Jt=Lt.length;Wt<Jt;Wt++){let ce=Lt[Wt];ku(Ft,Rt,A,ce)}J&&at.render(A);for(let Wt=0,Jt=Lt.length;Wt<Jt;Wt++){let ce=Lt[Wt];Wn(b,A,ce,ce.viewport)}}else Rt.length>0&&ku(Ft,Rt,A,B),J&&at.render(A),Wn(b,A,B)}lt!==null&&$===0&&(It.updateMultisampleRenderTarget(lt),It.updateRenderTargetMipmap(lt)),Y&&L.end(T),A.isScene===!0&&A.onAfterRender(T,A,B),gt.resetDefaultState(),q=-1,z=null,S.pop(),S.length>0?(_=S[S.length-1],It.setTextureUnits(_.state.textureUnits),Ee===!0&&nt.setGlobalState(T.clippingPlanes,_.state.camera)):_=null,f.pop(),f.length>0?b=f[f.length-1]:b=null,D!==null&&D.renderEnd()};function Ha(A,B,tt,Y){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)tt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)_.pushLight(A),A.castShadow&&_.pushShadow(A);else if(A.isSprite){let Ft=B.isArrayCamera?Ie:ee;if(!A.frustumCulled||A.intersectsFrustum(Ft)){Y&&Ge.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ye);let Rt=ut.update(A),Lt=A.material;Lt.visible&&b.push(A,Rt,Lt,tt,Ge.z,null,B)}}else if(A.isMesh||A.isLine||A.isPoints){let Ft=B.isArrayCamera?Ie:ee;if(!A.frustumCulled||A.intersectsFrustum(Ft)){let Rt=ut.update(A),Lt=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ge.copy(A.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),Ge.copy(Rt.boundingSphere.center)),Ge.applyMatrix4(A.matrixWorld).applyMatrix4(ye)),Array.isArray(Lt)){let Wt=Rt.groups;for(let Jt=0,ce=Wt.length;Jt<ce;Jt++){let kt=Wt[Jt],ae=Lt[kt.materialIndex];ae&&ae.visible&&b.push(A,Rt,ae,tt,Ge.z,kt,B)}}else Lt.visible&&b.push(A,Rt,Lt,tt,Ge.z,null,B)}}}let At=A.children;for(let Ft=0,Rt=At.length;Ft<Rt;Ft++)Ha(At[Ft],B,tt,Y)}function Wn(A,B,tt,Y){let{opaque:K,transmissive:At,transparent:Ft}=A;_.setupLightsView(tt),Ee===!0&&nt.setGlobalState(T.clippingPlanes,tt),Y&&ct.viewport(wt.copy(Y)),K.length>0&&Va(K,B,tt),At.length>0&&Va(At,B,tt),Ft.length>0&&Va(Ft,B,tt),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function ku(A,B,tt,Y){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[Y.id]===void 0){let kt=Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[Y.id]=new Cn(1,1,{generateMipmaps:!0,type:kt?Qn:bn,minFilter:Es,samples:Math.max(4,xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let At=_.state.transmissionRenderTarget[Y.id],Ft=Y.viewport||wt;At.setSize(Ft.z*T.transmissionResolutionScale,Ft.w*T.transmissionResolutionScale);let Rt=T.getRenderTarget(),Lt=T.getActiveCubeFace(),Wt=T.getActiveMipmapLevel();T.setRenderTarget(At),T.getClearColor(et),Mt=T.getClearAlpha(),Mt<1&&T.setClearColor(16777215,.5),T.clear(),J&&at.render(tt);let Jt=T.toneMapping;T.toneMapping=pi;let ce=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),_.setupLightsView(Y),Ee===!0&&nt.setGlobalState(T.clippingPlanes,Y),Va(A,tt,Y),It.updateMultisampleRenderTarget(At),It.updateRenderTargetMipmap(At),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let ae=0,ze=B.length;ae<ze;ae++){let Pe=B[ae],{object:Ae,geometry:on,material:Ot,group:pn}=Pe;if(Ot.side===kn&&Ae.layers.test(Y.layers)){let _e=Ot.side;Ot.side=Ye,Ot.needsUpdate=!0,Gu(Ae,tt,Y,on,Ot,pn),Ot.side=_e,Ot.needsUpdate=!0,kt=!0}}kt===!0&&(It.updateMultisampleRenderTarget(At),It.updateRenderTargetMipmap(At))}T.setRenderTarget(Rt,Lt,Wt),T.setClearColor(et,Mt),ce!==void 0&&(Y.viewport=ce),T.toneMapping=Jt}function Va(A,B,tt){let Y=B.isScene===!0?B.overrideMaterial:null;for(let K=0,At=A.length;K<At;K++){let Ft=A[K],{object:Rt,geometry:Lt,group:Wt}=Ft,Jt=Ft.material;Jt.allowOverride===!0&&Y!==null&&(Jt=Y),Rt.layers.test(tt.layers)&&Gu(Rt,B,tt,Lt,Jt,Wt)}}function Gu(A,B,tt,Y,K,At){D!==null&&K.isNodeMaterial&&D.setObject(A,K),A.onBeforeRender(T,B,tt,Y,K,At),A.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),K.onBeforeRender(T,B,tt,Y,A,At),K.transparent===!0&&K.side===kn&&K.forceSinglePass===!1?(K.side=Ye,K.needsUpdate=!0,T.renderBufferDirect(tt,B,Y,K,A,At),K.side=ji,K.needsUpdate=!0,T.renderBufferDirect(tt,B,Y,K,A,At),K.side=kn):T.renderBufferDirect(tt,B,Y,K,A,At),A.onAfterRender(T,B,tt,Y,K,At)}function Hu(A){let B=0;for(let tt of A)tt.texture!==null&&B++;return B}function Rr(A,B,tt){B.isScene!==!0&&(B=U);let Y=_t.get(A),K=_.state.lights,At=_.state.shadowsArray,Ft=K.state.version,Rt=ot.getParameters(A,K.state,At,B,tt,_.state.lightProbeGridArray),Lt=ot.getProgramCacheKey(Rt),Wt=Y.programs;Y.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,Y.fog=B.fog;let Jt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Y.envMap=R.get(A.envMap||Y.environment,Jt),Y.envMapRotation=Y.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Wt===void 0&&(A.addEventListener("dispose",rt),Wt=new Map,Y.programs=Wt,Y.programVariants=new Map);let ce=Wt.get(Lt);if(ce!==void 0){if(Y.currentProgram===ce&&Y.lightsStateVersion===Ft)return Wu(A,Rt),ce}else Rt.uniforms=ot.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,tt,Rt),A.onBeforeCompile(Rt,T),ce=ot.acquireProgram(Rt,Lt),Wt.set(Lt,ce),Y.uniforms=Rt.uniforms;let kt=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(kt.clippingPlanes=nt.uniform),Wu(A,Rt),Y.needsLights=jp(A),Y.lightsStateVersion=Ft,Y.needsLights&&(kt.ambientLightColor.value=K.state.ambient,kt.sunLights.value=K.state.sun,kt.sunLightShadows.value=K.state.sunShadow,kt.directionalLights.value=K.state.directional,kt.directionalLightShadows.value=K.state.directionalShadow,kt.spotLights.value=K.state.spot,kt.spotLightShadows.value=K.state.spotShadow,kt.rectAreaLights.value=K.state.rectArea,kt.ltc_1.value=K.state.rectAreaLTC1,kt.ltc_2.value=K.state.rectAreaLTC2,kt.pointLights.value=K.state.point,kt.pointLightShadows.value=K.state.pointShadow,kt.hemisphereLights.value=K.state.hemi,kt.sunShadowMatrix.value=K.state.sunShadowMatrix,kt.sunShadowCascade.value=K.state.sunShadowCascade,kt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,kt.spotLightMatrix.value=K.state.spotLightMatrix,kt.spotLightMap.value=K.state.spotLightMap,kt.pointShadowMatrix.value=K.state.pointShadowMatrix),Y.numLightProbeGrids=Hu(_.state.lightProbeGridArray),Y.currentProgram=ce,Y.uniformsList=null,ce}function Zp(A,B,tt,Y,K){let At=_t.get(A),Ft=At.currentProgram.id+","+Y+","+K,Rt=At.programVariants.get(Ft);return Rt===void 0?(Rt=Rr(A,B,tt),At.programVariants.set(Ft,Rt)):(At.currentProgram=Rt,At.uniformsList=null,At.outputColorSpace=Y,At.toneMapping=K),Rt}function Vu(A){if(A.uniformsList===null){let B=A.currentProgram.getUniforms();A.uniformsList=dr.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function Wu(A,B){let tt=_t.get(A);tt.outputColorSpace=B.outputColorSpace,tt.batching=B.batching,tt.batchingColor=B.batchingColor,tt.instancing=B.instancing,tt.instancingColor=B.instancingColor,tt.instancingMorph=B.instancingMorph,tt.skinning=B.skinning,tt.morphTargets=B.morphTargets,tt.morphNormals=B.morphNormals,tt.morphColors=B.morphColors,tt.morphTargetsCount=B.morphTargetsCount,tt.numClippingPlanes=B.numClippingPlanes,tt.numIntersection=B.numClipIntersection,tt.vertexAlphas=B.vertexAlphas,tt.vertexTangents=B.vertexTangents,tt.toneMapping=B.toneMapping}function Jp(A,B,tt,Y,K){B.isScene!==!0&&(B=U),It.resetTextureUnits();let At=B.fog,Ft=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?B.environment:null,Rt=lt===null?T.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:he.workingColorSpace,Lt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Wt=R.get(Y.envMap||Ft,Lt),Jt=Y.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,ce=!!tt.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),kt=!!tt.morphAttributes.position,ae=!!tt.morphAttributes.normal,ze=!!tt.morphAttributes.color,Pe=pi;Y.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Pe=T.toneMapping);let Ae=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,on=Ae!==void 0?Ae.length:0,Ot=_t.get(Y),pn=_.state.lights;if(Ee===!0&&(Je===!0||A!==z)){let Ne=A===z&&Y.id===q;nt.setState(Y,A,Ne)}let _e=!1,us=!1;Y.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==pn.state.version||K.isBatchedMesh&&Ot.batching===!1||!K.isBatchedMesh&&Ot.batching===!0||K.isBatchedMesh&&Ot.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ot.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ot.instancing===!1||!K.isInstancedMesh&&Ot.instancing===!0||K.isSkinnedMesh&&Ot.skinning===!1||!K.isSkinnedMesh&&Ot.skinning===!0||K.isInstancedMesh&&Ot.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ot.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ot.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ot.instancingMorph===!1&&K.morphTexture!==null||Ot.envMap!==Wt||Y.fog===!0&&Ot.fog!==At||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==nt.numPlanes||Ot.numIntersection!==nt.numIntersection)||Ot.vertexAlphas!==Jt||Ot.vertexTangents!==ce||Ot.morphTargets!==kt||Ot.morphNormals!==ae||Ot.morphColors!==ze||Ot.morphTargetsCount!==on||Ot.numLightProbeGrids!==Hu(_.state.lightProbeGridArray)?_e=!0:(Ot.outputColorSpace!==Rt||Ot.toneMapping!==Pe)&&(us=!0):(_e=!0,Ot.__version=Y.version);let ln=Ot.currentProgram;(_e===!0||us===!0)&&(ln=us===!0?Zp(Y,B,K,Rt,Pe):Rr(Y,B,K),D&&Y.isNodeMaterial&&D.onUpdateProgram(Y,ln,Ot));let Wa=!1,Hi=!1,ds=!1,me=ln.getUniforms(),Ke=Ot.uniforms;if(ct.useProgram(ln.program)&&(Wa=!0,Hi=!0,ds=!0),Y.id!==q&&(q=Y.id,Hi=!0),Wa||z!==A){ct.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),me.setValue(C,"projectionMatrix",A.projectionMatrix),me.setValue(C,"viewMatrix",A.matrixWorldInverse);let Xe=me.map.cameraPosition;Xe!==void 0&&Xe.setValue(C,yn.setFromMatrixPosition(A.matrixWorld)),xt.logarithmicDepthBuffer&&me.setValue(C,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&me.setValue(C,"isOrthographic",A.isOrthographicCamera===!0),z!==A&&(z=A,Hi=!0,ds=!0)}if(Ot.needsLights&&(pn.state.sunShadowMap.length>0&&me.setValue(C,"sunShadowMap",pn.state.sunShadowMap,It),pn.state.directionalShadowMap.length>0&&me.setValue(C,"directionalShadowMap",pn.state.directionalShadowMap,It),pn.state.spotShadowMap.length>0&&me.setValue(C,"spotShadowMap",pn.state.spotShadowMap,It),pn.state.pointShadowMap.length>0&&me.setValue(C,"pointShadowMap",pn.state.pointShadowMap,It)),K.isSkinnedMesh){me.setOptional(C,K,"bindMatrix"),me.setOptional(C,K,"bindMatrixInverse");let Ne=K.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),me.setValue(C,"boneTexture",Ne.boneTexture,It))}K.isBatchedMesh&&(me.setOptional(C,K,"batchingTexture"),me.setValue(C,"batchingTexture",K._matricesTexture,It),me.setOptional(C,K,"batchingIdTexture"),me.setValue(C,"batchingIdTexture",K._indirectTexture,It),me.setOptional(C,K,"batchingColorTexture"),K._colorsTexture!==null&&me.setValue(C,"batchingColorTexture",K._colorsTexture,It));let Xn=tt.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&P.update(K,tt,ln),(Hi||Ot.receiveShadow!==K.receiveShadow)&&(Ot.receiveShadow=K.receiveShadow,me.setValue(C,"receiveShadow",K.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&B.environment!==null&&(Ke.envMapIntensity.value=B.environmentIntensity),Ke.dfgLUT!==void 0&&(Ke.dfgLUT.value=Uv()),Hi){if(me.setValue(C,"toneMappingExposure",T.toneMappingExposure),Ot.needsLights&&Kp(Ke,ds),At&&Y.fog===!0&&vt.refreshFogUniforms(Ke,At),vt.refreshMaterialUniforms(Ke,Y,bt,Ht,_.state.transmissionRenderTarget[A.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let Ne=M,Xe=0;for(let ii of _.state.lightProbeGridArray)ii.texture!==null&&(Ne.textures[Xe]=ii.texture,Ne.min[Xe]=ii.boundingBox.min,Ne.max[Xe]=ii.boundingBox.max,Ne.resolution[Xe]=ii.resolution,Ne.intensity[Xe]=ii.intensity,Xe++);for(let ii in Ne)Ne[ii].length=Xe;Ke.probesSH.value=Ne.textures,Ke.probesMin.value=Ne.min,Ke.probesMax.value=Ne.max,Ke.probesResolution.value=Ne.resolution,Ke.probesIntensity.value=Ne.intensity}dr.upload(C,Vu(Ot),Ke,It)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(dr.upload(C,Vu(Ot),Ke,It),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&me.setValue(C,"center",K.center),me.setValue(C,"modelViewMatrix",K.modelViewMatrix),me.setValue(C,"normalMatrix",K.normalMatrix),me.setValue(C,"modelMatrix",K.matrixWorld),Y.uniformsGroups!==void 0){let Ne=Y.uniformsGroups;for(let Xe=0,ii=Ne.length;Xe<ii;Xe++){let qu=Ne[Xe];Tt.update(qu,ln),Tt.bind(qu,ln)}}return ln}function Kp(A,B){A.ambientLightColor.needsUpdate=B,A.sunLights.needsUpdate=B,A.sunLightShadows.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function jp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return lt},this.setRenderTargetTextures=function(A,B,tt){let Y=_t.get(A);Y.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),_t.get(A.texture).__webglTexture=B,_t.get(A.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:tt,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){let tt=_t.get(A);tt.__webglFramebuffer=B,tt.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,tt=0){lt=A,Q=B,$=tt;let Y=null,K=!1,At=!1;if(A){let Rt=_t.get(A);if(Rt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(C.FRAMEBUFFER,Rt.__webglFramebuffer),wt.copy(A.viewport),Ct.copy(A.scissor),Yt=A.scissorTest,ct.viewport(wt),ct.scissor(Ct),ct.setScissorTest(Yt),q=-1;return}else if(Rt.__webglFramebuffer===void 0)It.setupRenderTarget(A);else if(Rt.__hasExternalTextures)It.rebindTextures(A,_t.get(A.texture).__webglTexture,_t.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Jt=A.depthTexture;if(Rt.__boundDepthTexture!==Jt){if(Jt!==null&&_t.has(Jt)&&(A.width!==Jt.image.width||A.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");It.setupDepthRenderbuffer(A)}}let Lt=A.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(At=!0);let Wt=_t.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Wt[B])?Y=Wt[B][tt]:Y=Wt[B],K=!0):A.samples>0&&It.useMultisampledRTT(A)===!1?Y=_t.get(A).__webglMultisampledFramebuffer:Array.isArray(Wt)?Y=Wt[tt]:Y=Wt,wt.copy(A.viewport),Ct.copy(A.scissor),Yt=A.scissorTest}else wt.copy(zt).multiplyScalar(bt).round(),Ct.copy(te).multiplyScalar(bt).round(),Yt=be;if(tt!==0&&(Y=I),ct.bindFramebuffer(C.FRAMEBUFFER,Y)&&ct.drawBuffers(A,Y),ct.viewport(wt),ct.scissor(Ct),ct.setScissorTest(Yt),K){let Rt=_t.get(A.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+B,Rt.__webglTexture,tt)}else if(At){let Rt=B;for(let Lt=0;Lt<A.textures.length;Lt++){let Wt=_t.get(A.textures[Lt]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Lt,Wt.__webglTexture,tt,Rt)}}else if(A!==null&&tt!==0){let Rt=_t.get(A.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Rt.__webglTexture,tt)}q=-1};function Xu(A){let B=_t.get(A);return(B.__readFormat!==A.format||B.__readType!==A.type)&&(B.__readFormat=A.format,B.__readType=A.type,B.__formatReadable=xt.textureFormatReadable(A.format),B.__typeReadable=xt.textureTypeReadable(A.type)),B}this.readRenderTargetPixels=function(A,B,tt,Y,K,At,Ft,Rt=0){if(!(A&&A.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=_t.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ft!==void 0&&(Lt=Lt[Ft]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt){let Wt=ct.getBoundFramebuffer(C.READ_FRAMEBUFFER);ct.bindFramebuffer(C.READ_FRAMEBUFFER,Lt);try{let Jt=A.textures[Rt],ce=Jt.format,kt=Jt.type;A.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Rt);let ae=Xu(Jt);if(ae.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ae.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-Y&&tt>=0&&tt<=A.height-K&&C.readPixels(B,tt,Y,K,pt.convert(ce),pt.convert(kt),At)}finally{ct.bindFramebuffer(C.READ_FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(A,B,tt,Y,K,At,Ft,Rt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=_t.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ft!==void 0&&(Lt=Lt[Ft]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt)if(B>=0&&B<=A.width-Y&&tt>=0&&tt<=A.height-K){let Wt=ct.getBoundFramebuffer(C.READ_FRAMEBUFFER);ct.bindFramebuffer(C.READ_FRAMEBUFFER,Lt);let Jt=A.textures[Rt],ce=Jt.format,kt=Jt.type;A.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Rt);let ae=Xu(Jt);if(ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,ze),C.bufferData(C.PIXEL_PACK_BUFFER,At.byteLength,C.STREAM_READ),C.readPixels(B,tt,Y,K,pt.convert(ce),pt.convert(kt),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(C.READ_FRAMEBUFFER,Wt);let Pe=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await df(C,Pe,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,ze),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,At),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(ze),C.deleteSync(Pe),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,tt=0){let Y=Math.pow(2,-tt),K=Math.floor(A.image.width*Y),At=Math.floor(A.image.height*Y),Ft=B!==null?B.x:0,Rt=B!==null?B.y:0;It.setTexture2D(A,0),ct.activeTexture(C.TEXTURE0),C.copyTexSubImage2D(C.TEXTURE_2D,tt,0,0,Ft,Rt,K,At),ct.unbindTexture()},this.copyTextureToTexture=function(A,B,tt=null,Y=null,K=0,At=0){let Ft,Rt,Lt,Wt,Jt,ce,kt,ae,ze,Pe=A.isCompressedTexture?A.mipmaps[At]:A.image;if(tt!==null)Ft=tt.max.x-tt.min.x,Rt=tt.max.y-tt.min.y,Lt=tt.isBox3?tt.max.z-tt.min.z:1,Wt=tt.min.x,Jt=tt.min.y,ce=tt.isBox3?tt.min.z:0;else{let me=Math.pow(2,-K);Ft=Math.floor(A.width*me),Rt=Math.floor(A.height*me),A.isDataArrayTexture?Lt=Pe.depth:A.isData3DTexture?Lt=Math.floor(Pe.depth*me):Lt=1,Wt=0,Jt=0,ce=0}Y!==null?(kt=Y.x,ae=Y.y,ze=Y.z):(kt=0,ae=0,ze=0);let Ae=pt.convert(B.format),on=pt.convert(B.type),Ot;B.isData3DTexture?(It.setTexture3D(B,0),Ot=C.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(It.setTexture2DArray(B,0),Ot=C.TEXTURE_2D_ARRAY):(It.setTexture2D(B,0),Ot=C.TEXTURE_2D),ct.activeTexture(C.TEXTURE0),ct.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,B.flipY),ct.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ct.pixelStorei(C.UNPACK_ALIGNMENT,B.unpackAlignment);let pn=ct.getParameter(C.UNPACK_ROW_LENGTH),_e=ct.getParameter(C.UNPACK_IMAGE_HEIGHT),us=ct.getParameter(C.UNPACK_SKIP_PIXELS),ln=ct.getParameter(C.UNPACK_SKIP_ROWS),Wa=ct.getParameter(C.UNPACK_SKIP_IMAGES);ct.pixelStorei(C.UNPACK_ROW_LENGTH,Pe.width),ct.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Pe.height),ct.pixelStorei(C.UNPACK_SKIP_PIXELS,Wt),ct.pixelStorei(C.UNPACK_SKIP_ROWS,Jt),ct.pixelStorei(C.UNPACK_SKIP_IMAGES,ce);let Hi=A.isDataArrayTexture||A.isData3DTexture,ds=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){let me=_t.get(A),Ke=_t.get(B),Xn=_t.get(me.__renderTarget),Ne=_t.get(Ke.__renderTarget);ct.bindFramebuffer(C.READ_FRAMEBUFFER,Xn.__webglFramebuffer),ct.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Xe=0;Xe<Lt;Xe++)Hi&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,_t.get(A).__webglTexture,K,ce+Xe),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,_t.get(B).__webglTexture,At,ze+Xe)),C.blitFramebuffer(Wt,Jt,Wt+Ft,Jt+Rt,kt,ae,kt+Ft,ae+Rt,C.DEPTH_BUFFER_BIT,C.NEAREST);ct.bindFramebuffer(C.READ_FRAMEBUFFER,null),ct.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(K!==0||A.isRenderTargetTexture||_t.has(A)){let me=_t.get(A),Ke=_t.get(B);ct.bindFramebuffer(C.READ_FRAMEBUFFER,O),ct.bindFramebuffer(C.DRAW_FRAMEBUFFER,V);for(let Xn=0;Xn<Lt;Xn++)Hi?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,me.__webglTexture,K,ce+Xn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,me.__webglTexture,K),ds?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ke.__webglTexture,At,ze+Xn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ke.__webglTexture,At),K!==0?C.blitFramebuffer(Wt,Jt,Wt+Ft,Jt+Rt,kt,ae,kt+Ft,ae+Rt,C.COLOR_BUFFER_BIT,C.NEAREST):ds?C.copyTexSubImage3D(Ot,At,kt,ae,ze+Xn,Wt,Jt,Ft,Rt):C.copyTexSubImage2D(Ot,At,kt,ae,Wt,Jt,Ft,Rt);ct.bindFramebuffer(C.READ_FRAMEBUFFER,null),ct.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else ds?A.isDataTexture||A.isData3DTexture?C.texSubImage3D(Ot,At,kt,ae,ze,Ft,Rt,Lt,Ae,on,Pe.data):B.isCompressedArrayTexture?C.compressedTexSubImage3D(Ot,At,kt,ae,ze,Pe.width,Pe.height,Lt,Ae,Pe.data):C.texSubImage3D(Ot,At,kt,ae,ze,Ft,Rt,Lt,Ae,on,Pe):A.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,At,kt,ae,Ft,Rt,Ae,on,Pe.data):A.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,At,kt,ae,Pe.width,Pe.height,Ae,Pe.data):C.texSubImage2D(C.TEXTURE_2D,At,kt,ae,Ft,Rt,Ae,on,Pe);ct.pixelStorei(C.UNPACK_ROW_LENGTH,pn),ct.pixelStorei(C.UNPACK_IMAGE_HEIGHT,_e),ct.pixelStorei(C.UNPACK_SKIP_PIXELS,us),ct.pixelStorei(C.UNPACK_SKIP_ROWS,ln),ct.pixelStorei(C.UNPACK_SKIP_IMAGES,Wa),At===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&C.generateMipmap(Ot),ct.unbindTexture()},this.initRenderTarget=function(A){_t.get(A).__webglFramebuffer===void 0&&It.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?It.setTextureCube(A,0):A.isData3DTexture?It.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?It.setTexture2DArray(A,0):It.setTexture2D(A,0),ct.unbindTexture()},this.resetState=function(){Q=0,$=0,lt=null,ct.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var xr=i=>(i=Math.min(1,Math.max(0,i)),i*i*(3-2*i)),Fv={mud:{kind:"mud",vmax:17,drag:15,grip:.32,turn:.75,hint:"Barro: pasa por el lado seco"}},Jh={id:"cantera-1",slug:"cantera",v:4,name:"La Cantera",theme:"cantera",sub:"Saltos grandes y curvas amplias. El gas va solo: derrapa, vuela y clava la ca\xEDda.",segs:[{l:200,j:[{at:62,h:1.7,up:8,top:14,down:16},{at:126,h:2.5,up:10,top:19,down:22}]},{a:-90,r:30},{l:140,j:[{at:36,h:2.8,up:10,top:28,down:27,gap:.75}]},{a:-90,r:30},{l:205,j:[{at:18,n:6,p:8,h:.7},{at:98,h:2.6,up:10,top:29,down:30}]},{a:180,r:40},{l:220,j:[{at:78,h:4.3,up:13,top:33,down:36,gap:.7}]},{a:75,r:38},{l:90,j:[{at:16,h:1.5,up:8,top:16,down:22}]},{a:-110,r:32},{l:160,j:[{at:40,h:2.9,up:10,top:30,down:30,gap:.6}]},{a:-75,r:34},{l:280,j:[{at:14,n:4,p:9,h:.7},{at:92,h:4.8,up:13,top:40,down:42}]}]},Kf={id:"bosque",slug:"bosque",v:1,name:"El Bosque",theme:"bosque",relief:{amp:.8,freq:1.1},sub:"Curvas enlazadas, saltos cortos y barro. Aqu\xED gana quien traza bien.",segs:[{l:120,j:[{at:55,h:1.2,up:7,top:9,down:14}]},{a:40,r:30},{a:-80,r:30},{a:40,r:30},{l:50,m:[{at:12,len:26,side:-1}]},{a:-180,r:30},{l:130,m:[{at:28,len:30,side:1}],j:[{at:80,h:1.4,up:7,top:11,down:16}]},{a:-35,r:28},{a:70,r:28},{a:-35,r:28},{l:40},{a:180,r:30},{l:70,m:[{at:20,len:28,side:-1}]},{a:45,r:30},{a:-90,r:30},{a:45,r:30},{l:70,j:[{at:28,h:1.3,up:7,top:10,down:15}]},{a:-180,r:30},{l:60,j:[{at:14,n:4,p:7,h:.45}]},{a:-40,r:28},{a:80,r:28},{a:-40,r:28},{l:70,m:[{at:14,len:30,side:1}]},{a:180,r:30},{l:190,m:[{at:24,len:24,side:-1},{at:62,len:24,side:1}],j:[{at:112,h:1.6,up:8,top:12,down:18}]}]},jf={id:"noche",slug:"noche",v:1,name:"La Nocturna",theme:"noche",relief:{amp:.7,freq:1},sub:"Circuito iluminado con focos. F\xEDate de las balizas y del faro.",segs:[{l:180,j:[{at:70,h:2,up:9,top:15,down:20}]},{a:90,r:34},{l:130,j:[{at:40,h:2.8,up:10,top:26,down:30}]},{a:90,r:34},{l:100,j:[{at:30,n:5,p:8,h:.65}]},{a:-90,r:36},{l:110,j:[{at:40,h:2.4,up:9,top:20,down:26}]},{a:-90,r:36},{l:210,j:[{at:80,h:4.2,up:13,top:32,down:36,gap:.6}]},{a:180,r:34},{l:150,j:[{at:55,h:3,up:11,top:26,down:30}]},{a:-60,r:40},{a:60,r:40},{l:170,j:[{at:50,h:3.4,up:11,top:30,down:34}]}]},Qf={id:"costa",slug:"costa",v:1,name:"La Costa",theme:"costa",relief:{amp:.5,freq:1},sub:"Por el borde del mar: curvas largas, saltos y vistas.",segs:[{l:170,j:[{at:70,h:2,up:9,top:15,down:20}]},{a:35,r:60},{a:-35,r:60},{l:150,j:[{at:50,h:3,up:11,top:25,down:30}]},{a:-45,r:55},{a:45,r:55},{l:130,j:[{at:30,n:5,p:8,h:.65}]},{a:50,r:45},{a:-100,r:45},{a:50,r:45},{l:180,j:[{at:60,h:4.2,up:13,top:30,down:38,gap:.6}]},{a:-40,r:50},{a:40,r:50},{l:120,j:[{at:40,h:2.2,up:9,top:17,down:22}]},{a:40,r:50},{a:-40,r:50},{l:200,j:[{at:70,h:4.5,up:13,top:34,down:40}]}]},_i=[Jh,Kf,jf,Qf],tp=6048e5,ep=3816e5,Kh=i=>Math.floor((i-ep)/tp),np=i=>(i+1)*tp+ep,Ov=i=>i.map(t=>({...t,...t.a&&{a:-t.a},...t.m&&{m:t.m.map(e=>({...e,side:-e.side}))}})),Jf=[[Qf,"Valle Hondo","bosque","La Costa del rev\xE9s y entre abetos.",.8],[Jh,"Cantera a Oscuras","noche","La Cantera del rev\xE9s y de noche: los saltos grandes, a la luz del faro.",1.1],[jf,"Tierra Roja","cantera","La Nocturna del rev\xE9s y a pleno sol.",1.1],[Kf,"Bosque de Medianoche","noche","El Bosque del rev\xE9s y de noche. Ojo al barro.",.6]];function _r(i=Kh(Date.now())){let[t,e,n,s,r]=Jf[i%Jf.length];return{id:`semana-${i}`,slug:"semana",v:1,week:i,name:e,theme:n,sub:s,relief:{amp:r,freq:1},segs:Ov(t.segs)}}var ip=i=>i==="semana"?_r():_i.find(t=>t.slug===i)||Jh;function Bv(i,t){return 4.2*Math.sin(i*.017+1.2)*Math.cos(t*.015+.4)+1.9*Math.sin(i*.041+t*.033)+.8*Math.sin(t*.083-i*.061)}function zv(i,t){let e=t-i.at;if(e<=0||e>=i.len)return 0;if(i.n)return i.h*(1-Math.cos(2*Math.PI*e/i.p))/2;if(e<i.up)return i.h*Math.pow(e/i.up,1.5);let n=e-i.up;return n<i.top?i.h*(1-(i.gap||0)*Math.min(xr(n/4),xr((i.top-n)/7))):i.h*(1+Math.cos(Math.PI*(n-i.top)/i.down))/2}function Ia(i){let{amp:t=1,freq:e=1}=i.relief||{},n=(T,N)=>t*Bv(T*e,N*e),s=[],r=[],a=[];for(let T of i.segs){let N=s.length*1,D=T.l??Math.abs(T.a)*Math.PI/180*T.r,I=Math.round(D/1),O=T.a?T.a*Math.PI/180/(I*1):0;for(let V=0;V<I;V++)s.push(O);for(let V of T.j||[])r.push({...V,at:N+V.at,len:V.n?V.n*V.p:V.up+V.top+V.down});for(let V of T.m||[])a.push({...V,at:N+V.at})}let o=(T,N,D=1)=>{for(let I=0;I<D;I++)T=T.map((O,V)=>{let Q=0,$=0;for(let lt=Math.max(0,V-N);lt<=Math.min(T.length-1,V+N);lt++)Q+=T[lt],$++;return Q/$});return T},l=o(s,7),c=l.length,h=[0],d=[0],u=[0];for(let T=1;T<c;T++){u[T]=u[T-1]+l[T-1]*1;let N=(u[T]+u[T-1])/2;h[T]=h[T-1]+Math.sin(N)*1,d[T]=d[T-1]+Math.cos(N)*1}let m=o(h.map((T,N)=>n(T,d[N])),12,2),g=(c-1)*1,y=(T,N)=>{let D=Math.min(Math.max(N/1,0),c-1.0001),I=D|0;return T[I]+(T[I+1]-T[I])*(D-I)};function x(T,N,D,I={}){let O=0,V=c-1;D!=null&&(O=Math.max(0,(D|0)-12),V=Math.min(c-1,(D|0)+12));let Q=O,$=1/0;for(let q=O;q<=V;q++){let z=(T-h[q])**2+(N-d[q])**2;z<$&&($=z,Q=q)}let lt=1/0;for(let q=Math.max(0,Q-1);q<Math.min(c-1,Q+1);q++){let z=h[q+1]-h[q],wt=d[q+1]-d[q],Ct=z*z+wt*wt,Yt=Math.min(1,Math.max(0,((T-h[q])*z+(N-d[q])*wt)/Ct)),et=T-h[q]-z*Yt,Mt=N-d[q]-wt*Yt,Dt=et*et+Mt*Mt;Dt<lt&&(lt=Dt,I.s=(q+Yt)*1,I.d=Math.sqrt(Dt)*(et*wt-Mt*z>=0?1:-1))}return I}function p(T){let N=y(m,T);for(let D of r)T>D.at&&T<D.at+D.len&&(N+=zv(D,T));return N}function v(T,N,D,I){let O=Math.abs(I),V=n(T,N);if(O>=16)return V;let Q=y(l,D),$=-Math.sign(Q)*I,lt=$>0?Math.min(1,Math.abs(Q)*30)*2*xr(($-2)/5):0,q=xr((O-6-1)/9);return(p(D)+lt)*(1-q)+V*q}let w={},M=(T,N,D)=>(x(T,N,D,w),v(T,N,w.s,w.d)),b=(T,N=0)=>{let D=y(u,T);return{x:y(h,T)+Math.cos(D)*N,z:y(d,T)-Math.sin(D)*N,yaw:D}},_=(T,N)=>{for(let D of a)if(T>D.at&&T<D.at+D.len&&N*D.side>-1)return Fv.mud;return null},f=T=>{let N=0;for(let D of a)N-=D.side*3.5*xr((T-D.at+30)/20)*xr((D.at+D.len+10-T)/10);return Math.max(-3.5,Math.min(3.5,N))},S=T=>r.some(N=>T>N.at-(N.n?8:30)&&T<N.at+N.len+2),L=T=>{for(;T>14&&S(T);)T--;return Math.max(14,T)};return{def:i,X:h,Z:d,T:u,K:l,L:g,n:c,feats:r,mud:a,start:14,finish:g-38,nearest:x,heightAt:v,ground:M,natural:n,pos:b,soil:_,line:f,safe:L,curv:T=>y(l,T)}}var ns=1/120,As=20,Gn=i=>Math.atan2(Math.sin(i),Math.cos(i)),es=(i,t,e)=>Math.min(e,Math.max(t,i)),kv=6-.5,Gv=[.5,1.2,2],Hv=[0,2.5,4.5,7],vr=class{constructor(t,e=1){this.track=t,this.power=e,this.events=[],this.q={},this.reset()}reset(){this.turbo=.5,this.clean=0,this.flow=0,this.flips=0,this.crashes=0,this.place(this.track.start,0)}place(t,e){let n=this.track.pos(t);Object.assign(this,{x:n.x,z:n.z,yaw:n.yaw,s:t,d:0,y:this.track.ground(n.x,n.z,t),vx:Math.sin(n.yaw)*e,vz:Math.cos(n.yaw)*e,vy:0,pitch:0,pitchVel:0,steer:0,lean:0,whip:0,whipMin:0,whipMax:0,rot:0,soil:null,grounded:!0,airT:0,down:0,boosting:!1,braking:!1,slip:0,off:!1,drift:0,dir:0,tier:0,brakeT:0,upLock:!1,downLock:!1}),this.pitch=this.slope()}get speed(){return Math.hypot(this.vx,this.vz)}slope(t=this.yaw){let e=Math.sin(t)*.7,n=Math.cos(t)*.7,s=this.track;return Math.atan2(s.ground(this.x+e,this.z+n,this.s)-s.ground(this.x-e,this.z-n,this.s),1.4)}predict(){let{x:t,y:e,z:n,vy:s,s:r}=this,a=0,o=.03,l={};for(;a<5&&(s-=As*o,t+=this.vx*o,n+=this.vz*o,e+=s*o,a+=o,this.track.nearest(t,n,r,l),r=l.s,!(e<=this.track.heightAt(t,n,r,l.d))););let c=this.speed||1,h=this.vx/c*.7,d=this.vz/c*.7;return{t:a,s:r,pitch:Math.atan2(this.track.ground(t+h,n+d,r)-this.track.ground(t-h,n-d,r),1.4)}}crash(){this.crashes++,this.down=.95,this.flow=0,this.boosting=!1,this.events.push({type:"crash",vx:this.vx,vy:this.vy,vz:this.vz})}step(t){let e=ns,n=this.track;if(this.down>0){this.down-=e,this.down<=0&&(this.place(n.safe(this.s),17),this.events.push({type:"respawn"}));return}this.steer+=(t.steer-this.steer)*(1-Math.exp(-17*e)),t.up||(this.upLock=!1),t.down||(this.downLock=!1),this.grounded?this.ride(t,e):this.fly(t,e),!(this.down>0)&&(n.nearest(this.x,this.z,this.s,this.q),this.s=this.q.s,this.d=this.q.d)}fence(t){let e=this.track,n=this.q;e.nearest(this.x,this.z,this.s,n);let s=Math.abs(n.d)-kv;if(s<0){this.off=!1;return}let r=Math.sign(n.d),a=e.pos(n.s),o=Math.cos(a.yaw)*r,l=-Math.sin(a.yaw)*r;this.x-=o*s,this.z-=l*s;let c=this.speed,h=this.vx*o+this.vz*l;if(h>0){this.vx-=o*h*1.2,this.vz-=l*h*1.2;let u=c*(h>4?1-Math.min(.3,h*.015):Math.exp(-.35*t))/(this.speed||1);this.vx*=u,this.vz*=u,h>4&&this.events.push({type:"wall",v:h}),h>9&&(this.flow=0,this.drift=this.tier=0)}let d=Gn(this.yaw-a.yaw);d*r>0&&(this.yaw-=d*(1-Math.exp(-9*t))),this.off=!0}endDrift(t=!0){let e=this.tier,n=this.drift;return this.drift=this.dir=this.tier=0,!t||!e?0:(this.turbo=Math.min(1,this.turbo+.05*(e-1)),this.events.push({type:"drift",t:n,tier:e}),Hv[e])}ride(t,e){let n=this.track,s=Math.sin(this.yaw),r=Math.cos(this.yaw),a=this.vx*s+this.vz*r,o=this.vx*r-this.vz*s;this.braking=t.down&&!this.downLock&&a>1,this.boosting=t.up&&this.turbo>0&&!this.braking,this.brakeT=this.braking?this.brakeT+e:0,!this.dir&&this.braking&&a>11&&Math.abs(t.steer)>.3&&(this.dir=Math.sign(t.steer)),this.dir&&(!this.braking||a<8)&&(a+=this.endDrift());let l=this.dir!==0;l&&(this.drift+=e,this.turbo=Math.min(1,this.turbo+(this.off?0:.42)*e),this.drift>=Gv[this.tier]&&this.events.push({type:"tier",tier:++this.tier})),this.boosting&&(this.turbo=Math.max(0,this.turbo-.42*e));let c=this.soil=n.soil(this.s,this.d),h=Math.min(this.off?22:(this.boosting?38:29)*(1+this.flow*.025),c?c.vmax:99)*this.power,d=this.boosting?30:18;a+=(this.braking?l?-4:a>6?this.brakeT<.18?-9:-26:0:Math.max(this.off?-12:c?-c.drag:-5,d*(1-a/h)))*e;let u=this.slope();a-=As*.3*Math.sin(u)*e;let m=n.curv(this.s),g=-Math.sign(m)*this.d>2&&Math.abs(m)>.012,y=(2.7-1.15*es(a/34,0,1))*(this.braking&&!l?1.45:1)*(g?1.2:1)*(c?c.turn:1)*es(a/5,0,1),x=l?this.dir*(.57+.42*this.steer*this.dir):this.steer;this.yaw-=x*y*e,!t.steer&&!l&&(this.yaw+=es(Gn(n.pos(this.s).yaw-this.yaw),-.6,.6)*1.4*e);let p=(l?3.2:this.braking?4:7.5)*(g?1.35:1)*(c?c.grip:1),v=Math.abs(o);o*=Math.exp(-p*e),a+=(v-Math.abs(o))*.35,this.slip=o,s=Math.sin(this.yaw),r=Math.cos(this.yaw),this.vx=s*a+r*o,this.vz=r*a-s*o,this.x+=this.vx*e,this.z+=this.vz*e,this.fence(e);let w=n.ground(this.x,this.z,this.s),M=(w-this.y)/e,b=this.vy-As*e;this.lean+=(this.steer*es(a/14,0,1)*.62-this.lean)*(1-Math.exp(-9*e));let _=()=>this.y+this.vy*.1-As*.005-n.ground(this.x+this.vx*.1,this.z+this.vz*.1,this.s);if(b-M>.55&&_()>.1){let f=this.endDrift()/(this.speed||1);this.vx*=1+f,this.vz*=1+f,this.grounded=!1,this.vy=b,this.y+=b*e,this.airT=0,this.rot=0,this.whipMin=this.whipMax=0,this.soil=null,this.pitchVel=.2,this.upLock=t.up,this.downLock=t.down,this.boosting=this.braking=!1,this.events.push({type:"jump"})}else this.y=w,this.vy=es(M,-25,25),this.pitch+=Gn(u-this.pitch)*(1-Math.exp(-16*e)),this.whip*=Math.exp(-10*e)}fly(t,e){let n=this.track;this.airT+=e,this.slip=0;let s=(t.down&&!this.downLock?1:0)-(t.up&&!this.upLock?1:0);s?this.pitchVel=es(this.pitchVel+s*28*e,-7.4,7.4):this.pitchVel*=Math.exp(-8*e),this.pitch+=this.pitchVel*e,this.rot+=this.pitchVel*e,this.whip+=(this.steer-this.whip)*(1-Math.exp(-6*e)),this.whipMax=Math.max(this.whipMax,this.whip),this.whipMin=Math.min(this.whipMin,this.whip),this.lean*=Math.exp(-4*e);let r=-this.steer*.35*e,a=Math.cos(r),o=Math.sin(r);this.yaw+=r,[this.vx,this.vz]=[this.vx*a+this.vz*o,this.vz*a-this.vx*o],this.vy-=As*e,this.x+=this.vx*e,this.z+=this.vz*e,this.y+=this.vy*e,this.fence(e);let l=n.ground(this.x,this.z,this.s);if(this.y>l)return;this.y=l,this.grounded=!0;let c=this.slope(),h=Math.tan(this.slope(Math.atan2(this.vx,this.vz)))*this.speed,d=Math.max(0,h-this.vy)*Math.cos(c),u=Math.abs(Gn(this.pitch-c));if(this.airT>.4){let m=Math.floor((Math.abs(this.rot)+1.1)/(2*Math.PI)),g=Math.abs(this.whip)>.8;if(u>.95||d>28){this.crash();return}let y=u<.2&&d<17&&!g?"perfect":u<.38&&!g?"good":"rough",x=Math.max(this.whipMax,-this.whipMin)>.7&&!g,p=this.whipMax>.7&&this.whipMin<-.7&&!g,v=1-es((d-11)*.025,0,.4);y==="rough"?v*=.8:y==="perfect"&&(v=Math.max(v,1)*1.08,this.clean++),this.flow=y==="rough"?0:Math.min(6,this.flow+(y==="perfect"?1:0)+(m||x?1:0)),this.vx*=v,this.vz*=v,this.turbo=Math.min(1,this.turbo+(y==="perfect"?.3:y==="good"?.1:0)+(y==="rough"?0:m*.5+(x?.15:0))),this.flips+=m,this.events.push({type:"land",q:y,imp:d,diff:u,flips:m,back:this.rot>0,whip:x,whip2:p,airT:this.airT,s:this.s})}this.pitch=Gn(this.pitch),this.vy=es(h,-25,25)}};var tc={haze:15976864,mid:10474447,top:2854840,fog:[110,480],hemi:[13626098,11035194,1.5],sun:[16768944,3],dirt:11097647,dirtD:8468767,dirtL:13468752,lip:14721130,grass:9280076,grass2:11773273,rock:11823434,rock2:14129778,stone:12615516,hills:1,tree:"pino",trunk:8014386,leaf:5012037,leaf2:6591311,bush:[7308355,10133586],trees:.2,rocks:.07,bushes:.25,dust:12614220,clod:8141087},ec={cantera:tc,bosque:{...tc,haze:12571588,mid:10471119,top:4030376,fog:[60,330],hemi:[14019824,5003826,1.5],sun:[16773320,2.5],dirt:9067833,dirtD:6964265,dirtL:11238478,lip:13674100,grass:5208633,grass2:6852419,rock:6124374,rock2:8227948,stone:9145728,mud:3153946,wet:7105124,hills:.7,tree:"abeto",trunk:6110506,leaf:3105856,leaf2:4094536,bush:[4155954,6261308],trees:.5,rocks:.05,bushes:.35,dust:10122064,clod:4861725},costa:{...tc,haze:13625582,mid:9425130,top:2324425,fog:[170,700],hemi:[14742783,11569754,1.5],sun:[16773324,3],dirt:12154698,dirtD:9787442,dirtL:14459762,lip:15910290,grass:8365394,grass2:11057254,rock:9411178,rock2:12167288,stone:12166284,hills:.6,sea:1345204,sea2:4178127,beach:15784096,tree:"palmera",trunk:9069632,leaf:4164170,leaf2:5743959,bush:[6262597,9416277],trees:.07,rocks:.05,bushes:.22},noche:{...tc,night:!0,haze:1317683,mid:1515588,top:461340,fog:[80,360],hemi:[8360920,2761792,1.05],sun:[10335487,1.1],dirt:9263681,dirtD:6701104,dirtL:11565402,lip:16767392,grass:4152134,grass2:5599310,rock:4014688,rock2:5659258,stone:6974080,mud:2759706,wet:7304848,hills:.9,leaf:3035968,leaf2:3892809,bush:[3494716,4745288],dust:10254954,clod:5452840}};var Vv=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},sn=i=>new $t(i);function jh(i){let t=i.toNonIndexed(),e=t.attributes.color;for(let n=0;n<e.count;n+=3){let s=l=>(e.getComponent(n,l)+e.getComponent(n+1,l)+e.getComponent(n+2,l))/3,r=s(0),a=s(1),o=s(2);for(let l=0;l<3;l++)e.setXYZ(n+l,r,a,o)}return t.computeVertexNormals(),t}function Wv(i,t){let e=i.attributes.position.array,n=new Map;for(let s=0;s<e.length;s+=9){let r=Math.floor(e[s]/t)+","+Math.floor(e[s+2]/t);n.has(r)||n.set(r,[]),n.get(r).push(s)}return[...n.values()].map(s=>{let r=new Fe;for(let[a,o]of Object.entries(i.attributes)){if(o.itemSize!==3)continue;let l=new Float32Array(s.length*9);s.forEach((c,h)=>l.set(o.array.subarray(c,c+9),h*9)),r.setAttribute(a,new en(l,3))}return r})}function Xv(i){let t=[],e=[],n=[];for(let[r,a]of i){let o=r.index?r.toNonIndexed():r,l=sn(a);for(let c of o.attributes.position.array)t.push(c);for(let c of o.attributes.normal.array)e.push(c);for(let c=0;c<o.attributes.position.count;c++)n.push(l.r,l.g,l.b)}let s=new Fe;for(let[r,a]of[["position",t],["normal",e],["color",n]])s.setAttribute(r,new Qt(a,3));return s}function sp(i,t){let e=new qe;i.add(e);let n=Vv(7),s=(k,X)=>new Ui({color:k,flatShading:!0,...X}),r=ec[t.def.theme],a=t.natural,o=new Xr(r.haze,...r.fog),l=[],c=new _s(900,24,16),h=[],d=sn(r.top),u=sn(r.mid),m=sn(r.haze);for(let k=0;k<c.attributes.position.count;k++){let X=c.attributes.position.getY(k)/900,Z=X<.16?m.clone().lerp(u,Math.max(0,X)/.16):u.clone().lerp(d,Math.min(1,(X-.16)/.5));h.push(Z.r,Z.g,Z.b)}c.setAttribute("color",new Qt(h,3));let g=new Re(c,new nn({vertexColors:!0,side:Ye,fog:!1,depthWrite:!1}));g.renderOrder=-1,e.add(g),e.add(new ys(...r.hemi));let y=new Ki(...r.sun);y.castShadow=!0,y.shadow.mapSize.setScalar(matchMedia("(pointer: coarse)").matches?1024:2048),Object.assign(y.shadow.camera,{left:-32,right:32,top:32,bottom:-32,near:1,far:160}),y.shadow.bias=-8e-4,y.shadow.normalBias=.06,e.add(y,y.target);let x=[];if(r.night)for(let k=12,X=0;k<t.L;k+=34,X++){let Z=(X%2?1:-1)*9,rt=t.pos(k,Z);x.push({x:rt.x,z:rt.z,y:t.heightAt(rt.x,rt.z,k,Z),r:rt.yaw,side:Math.sign(Z)})}let p=(k,X,Z)=>{if(!r.night)return k;let rt=0;for(let ft of x){let Et=(X-ft.x)**2+(Z-ft.z)**2;Et<900&&(rt+=(1-Math.sqrt(Et)/30)**2)}return rt=Math.min(1.1,rt),k.r*=.8+2.6*rt,k.g*=.8+2.1*rt,k.b*=.85+1.3*rt,k},v=[-16,-13,-10,-8,-7,-6,-4.5,-3,-1.6,-.6,.6,1.6,3,4.5,6,7,8,10,13,16],w=v.length,M=sn(r.dirt),b=sn(r.dirtD),_=sn(r.dirtL),f=sn(r.lip),S=sn(r.grass),L=sn(r.grass2),T=sn(r.mud||0),N=sn(r.wet||0),D=new Ui({vertexColors:!0,flatShading:!0}),I=k=>t.feats.some(X=>!X.n&&k>X.at+X.up-1.6&&k<X.at+X.up+.6),O=new $t;for(let k=0;k<t.n-1;k+=120){let X=Math.min(t.n-1,k+120),Z=[],rt=[],ft=[];for(let le=k;le<=X;le++)for(let we=0;we<w;we++){let pe=v[we],Mn=t.pos(le,pe),Tn=Math.abs(pe);if(Z.push(Mn.x,t.heightAt(Mn.x,Mn.z,le,pe)-(Tn>15?.25:0),Mn.z),Tn<=7){O.copy(M).lerp(n()<.5?b:_,n()*.55);let Wn=Math.sin(le*.05)*1.5;Math.abs(pe-Wn)<1.3&&O.lerp(b,.5),Tn>5&&O.lerp(_,.45),I(le)&&O.lerp(f,.8)}else O.copy(Tn<8.5?_:S).lerp(L,n()*.6);if((Tn<=7&&t.soil(le,pe)?.kind)==="mud"&&O.copy(T).lerp(N,n()<.16?.8:n()*.12),p(O,Mn.x,Mn.z),rt.push(O.r,O.g,O.b),le<X&&we<w-1){let Wn=(le-k)*w+we;ft.push(Wn,Wn+w,Wn+1,Wn+1,Wn+w,Wn+w+1)}}let Et=new Fe;Et.setAttribute("position",new Qt(Z,3)),Et.setAttribute("color",new Qt(rt,3)),Et.setIndex(ft);let Ut=new Re(jh(Et),D);Ut.receiveShadow=!0,e.add(Ut)}let V=t.X,Q=t.Z,$=Math.min(...V),lt=Math.max(...V),q=Math.min(...Q),z=Math.max(...Q),wt=($+lt)/2,Ct=(q+z)/2,Yt=(k,X)=>Math.hypot(Math.max($-k,k-lt,0),Math.max(q-X,X-z,0)),et=(k,X)=>{let Z=Math.max(0,Yt(k,X)-45);return a(k,X)+Math.min(1,Z/260)*r.hills*(55+38*Math.sin(k*.019+2)*Math.cos(X*.023)+14*Math.sin(k*.06-X*.05))},Mt=-6,Dt=k=>{let X=0;for(;X<t.n-1&&Q[X]<k;)X++;return V[X]+19},Ht=r.sea?Array.from({length:Math.ceil((z-q+800)/4)+1},(k,X)=>Dt(q-400+X*4)):null,bt=k=>Ht[Math.max(0,Math.min(Ht.length-1,Math.round((k-q+400)/4)))],Xt=(k,X)=>r.sea?Math.max(0,Math.min(1,(k-bt(X))/26)):0,De=(k,X)=>{let Z=Xt(k,X),rt=Z*Z*(3-2*Z);return rt?et(k,X)*(1-rt)-11*rt:et(k,X)},zt=5,te=Math.ceil((lt-$+620)/zt),be=Math.ceil((z-q+620)/zt),ee=(k,X)=>{let Z=1e9;for(let rt=0;rt<t.n;rt+=3){let ft=(k-V[rt])**2+(X-Q[rt])**2;ft<Z&&(Z=ft)}return Math.sqrt(Z)},Ie=new di(te*zt,be*zt,te,be);Ie.rotateX(-Math.PI/2),Ie.translate(wt,0,Ct);let Ee=Ie.attributes.position,Je=[],ye=sn(r.rock),yn=sn(r.rock2);for(let k=0;k<Ee.count;k++){let X=Ee.getX(k),Z=Ee.getZ(k),rt=Yt(X,Z),ft=rt<20?ee(X,Z):99;Ee.setY(k,De(X,Z)-(ft<8.5?7:ft<17?.3:0)),O.copy(S).lerp(L,n()*.7),rt>60&&O.lerp(n()<.5?ye:yn,Math.min(1,(rt-60)/90)*(.6+n()*.4)),r.sea&&X>bt(Z)-5&&O.set(r.beach).lerp(L,n()*.15),rt<20&&p(O,X,Z),Je.push(O.r,O.g,O.b)}Ie.setAttribute("color",new Qt(Je,3));for(let k of Wv(jh(Ie),300)){let X=new Re(k,D);X.receiveShadow=!0,e.add(X)}let Ge=[],U=[],J=[],st=new de,C=new Sn,mt=new On(0,0,0,"YXZ"),Nt=(k,X,Z,rt)=>{let ft=new Map;for(let Et of Z){let Ut=Math.floor(Et.x/210)+","+Math.floor(Et.z/210);ft.has(Ut)||ft.set(Ut,[]),ft.get(Ut).push(Et)}for(let Et of ft.values()){let Ut=xt(k,X,Et,rt);Ut.frustumCulled=!0,l.push(Ut)}},xt=(k,X,Z,rt=!0)=>{let ft=new sr(k,X,Z.length);return Z.forEach((Et,Ut)=>{C.setFromEuler(mt.set(Et.rx||0,Et.r||0,0)),st.compose(new F(Et.x,Et.y,Et.z),C,new F(Et.sx??Et.k??1,Et.sy??Et.k??1,Et.k??1)),ft.setMatrixAt(Ut,st),Et.c&&ft.setColorAt(Ut,sn(Et.c))}),ft.castShadow=rt,ft.frustumCulled=!1,e.add(ft),ft};for(let k=0;k<5200;k++){let X=$-130+n()*(lt-$+260),Z=q-130+n()*(z-q+260),rt=ee(X,Z),ft=n(),Et=Math.sin(X*.045)*Math.cos(Z*.05)>-.15,Ut={x:X,z:Z,y:et(X,Z),r:n()*6};r.sea&&X>bt(Z)-3||(ft<r.trees&&rt>21&&(Et||r.tree==="abeto")?Ge.push({...Ut,k:.8+n()*.8}):ft<r.trees+r.rocks&&rt>18?U.push({...Ut,k:.5+n()*n()*3}):ft>1-r.bushes&&rt>12&&rt<60&&J.push({...Ut,y:Ut.y-.1,k:.4+n()*.8,c:r.bush[n()<.5?0:1]}))}let ct;r.tree==="palmera"?ct=[[new xn(.18,.32,6,6).translate(0,3,0),r.trunk],...Array.from({length:6},(k,X)=>[new Li(.5,3.2,4).scale(1,1,.25).rotateZ(-1.85).translate(1.45,5.9,0).rotateY(X*Math.PI/3),X%2?r.leaf:r.leaf2])]:r.tree==="abeto"?ct=[[new xn(.18,.34,3,5).translate(0,1.4,0),r.trunk],[new Li(2.3,4.2,7).translate(0,4.3,0),r.leaf],[new Li(1.6,3.4,7).translate(0,6.4,0),r.leaf2]]:ct=[[new xn(.16,.32,5,5).translate(0,2.4,0),r.trunk],[new Ni(2.7,1).scale(1,.5,1).translate(0,5.5,0),r.leaf],[new Ni(1.7,0).scale(1,.55,1).translate(.7,6.7,.3),r.leaf2]],Nt(Xv(ct),s(16777215,{vertexColors:!0}),Ge,!0),Nt(new ra(1,0).scale(1,.7,1.2),s(r.stone),U,!0),Nt(new Ni(.9,0).scale(1,.8,1),s(16777215),J,!1);let Vt=null,_t=null;if(r.sea){let k=new di(1800,1800,90,90).rotateX(-Math.PI/2),X=[],Z=sn(r.sea),rt=sn(r.sea2);for(let pe=0;pe<k.attributes.position.count;pe++)O.copy(Z).lerp(rt,n()**3),X.push(O.r,O.g,O.b);k.setAttribute("color",new Qt(X,3)),Vt=new Re(jh(k),D),Vt.position.y=Mt,e.add(Vt);let ft=[],Et=[];for(let pe=q-150;pe<z+250;pe+=5){let Mn=bt(pe);for(;De(Mn,pe)>Mt&&Mn<bt(pe)+30;)Mn+=.5;ft.push({x:Mn+.6+n(),z:pe,y:Mt+.06,r:Math.atan2(bt(pe+4)-bt(pe-4),8),k:1})}_t=xt(new ke(1.4,.08,5.4),new nn({color:16055295}),ft,!1);for(let pe=q+60;pe<z+200;pe+=130)Et.push({x:bt(pe)+60+n()*110,z:pe+n()*60,y:Mt,r:n()*6,k:1+n()*.6});xt(new ke(1.6,.9,5).translate(0,.4,0),s(13187659),Et,!1),xt(new Li(1.8,7,3).scale(.12,1,1).translate(0,4.6,0),s(16775920),Et,!1);let Ut=z+40,le=bt(Ut)+12,we=[{x:le,z:Ut,y:Mt-1}];xt(new xn(5,7,4,7).translate(0,2,0),s(10194298),we,!1),xt(new xn(1.6,2.6,16,10).translate(0,12,0),s(16052712),we,!1),xt(new xn(2,2.1,3,10).translate(0,13,0),s(14829850),we,!1),xt(new Li(2.3,2.6,10).translate(0,21.3,0),s(14829850),we,!1)}let It=[];for(let k of[-6-.1,6+.1])for(let X=0,Z=2;Z<t.L-2;Z+=2,X++){let rt=t.pos(Z-1,k),ft=t.pos(Z+1,k),Et=t.pos(Z,k),Ut=t.heightAt(rt.x,rt.z,Z-1,k),le=t.heightAt(ft.x,ft.z,Z+1,k),we=Math.hypot(ft.x-rt.x,ft.z-rt.z);It.push({x:Et.x,y:(Ut+le)/2,z:Et.z,r:Math.atan2(ft.x-rt.x,ft.z-rt.z),rx:-Math.atan2(le-Ut,we),k:1,sy:1,c:X%6<3?16052712:1226922,len:we})}let R=xt(new ke(.3,.55,1).translate(0,.28,0),r.night?new nn({color:12303291}):s(16777215),It,!1);It.forEach((k,X)=>{C.setFromEuler(mt.set(k.rx,k.r,0)),R.setMatrixAt(X,st.compose(new F(k.x,k.y,k.z),C,new F(1,1,Math.hypot(k.len,2*Math.tan(k.rx))+.08)))});let E=[],W=[16734751,1226922,16173381,16052712,4153256,13187659],ut=(k,X,Z)=>{for(let rt=0;rt<Z;rt++){let ft=k+n()*X,Et=(n()<.5?-1:1)*(6+3.4+n()*3),Ut=t.pos(ft,Et);E.push({x:Ut.x,z:Ut.z,y:t.heightAt(Ut.x,Ut.z,ft,Et),r:Ut.yaw+(Et>0?-1:1)*Math.PI/2,k:.9+n()*.2,c:W[n()*6|0]})}};for(let k of t.feats)k.n||ut(k.at+k.up,k.top+k.down,k.h>4?34:13);ut(4,26,24),ut(t.finish-12,30,34);let ot=E.map(({c:k,...X})=>X);xt(new ke(.3,.8,.24).translate(0,.4,0),s(3027776),ot,!1);let vt=xt(new ke(.46,.62,.28).translate(0,1.1,0),s(16777215),E);xt(new Ni(.16,0).translate(0,1.58,0),s(13208162),ot,!1);let St=[-1,1].map(k=>xt(new ke(.1,.62,.1).rotateZ(-k*.3).translate(k*.32,1.62,0),s(13208162),ot,!1)),it=(k,X,Z,rt=1024,ft=160)=>{let Et=document.createElement("canvas");Et.width=rt,Et.height=ft;let Ut=Et.getContext("2d");Ut.fillStyle=X,Ut.fillRect(0,0,rt,ft),Ut.fillStyle=Z,Ut.font=`italic 900 ${ft*.74}px Impact, "Arial Black", sans-serif`,Ut.textAlign="center",Ut.textBaseline="middle",Ut.fillText(k,rt/2,ft*.54);let le=new Bn(Et);return le.colorSpace=He,le.anisotropy=4,new nn({map:le})},nt=(k,X,Z,rt,ft)=>{let Et=new Re(new ke(k,X,Z),rt);return Et.castShadow=!0,Et.add(new Re(new di(k,X).rotateY(Math.PI).translate(0,0,-Z/2-.01),ft)),Et},H=s(5518890),at=new Map,P=(...k)=>(at.has(k[0])||at.set(k[0],it(...k)),at.get(k[0])),j=[],ht=(k,X,Z,rt)=>{let ft=new qe,Et=t.pos(k),Ut=s(Z);ft.position.set(Et.x,t.ground(Et.x,Et.z,k),Et.z),ft.rotation.y=Et.yaw;for(let we of[-8.2,8.2]){let pe=new Re(new ke(1.3,9,1.3),Ut);pe.position.set(we,3.2,0),pe.castShadow=!0,j.push(pe),ft.add(pe)}let le=nt(17.7,1.9,1.3,Ut,it(X,rt,"#fff6e6"));le.position.y=7.4,j.push(le),ft.add(le),e.add(ft)};ht(t.start+5,"SALIDA",14829850,"#e2491a"),ht(t.finish,"META",826512,"#0c9c90"),t.feats.forEach((k,X)=>{if(k.n)return;let Z=k.at-26,rt=(X%2?1:-1)*11,ft=t.pos(Z,rt),Et=nt(4.6,1.3,.15,H,P(k.h>4?"\xA1A FONDO!":"SALTO",k.h>4?"#e2491a":"#f6c945",k.h>4?"#fff6e6":"#2a1a12",560,158));Et.position.set(ft.x,t.heightAt(ft.x,ft.z,Z,rt)+1.7,ft.z),Et.rotation.y=ft.yaw,e.add(Et);for(let Ut of[-1.8,1.8]){let le=new Re(new ke(.14,2,.14),H);le.position.set(Ut,-1.2,0),Et.add(le)}});for(let k of t.mud){let X=k.at-14,Z=k.side*(6+1.6),rt=t.pos(X,Z),ft=nt(3,1.1,.12,H,P("BARRO","#30201a","#ffcf45",420,154));ft.position.set(rt.x,t.heightAt(rt.x,rt.z,X,Z)+1.5,rt.z),ft.rotation.y=rt.yaw,e.add(ft);let Et=new Re(new ke(.14,1.6,.14),H);Et.position.y=-1,ft.add(Et)}let pt={"\xAB":[],"\xBB":[]};for(let k=20;k<t.L-20;k+=8){let X=t.curv(k);if(Math.abs(X)<.021)continue;let Z=-Math.sign(X)*10,rt=t.pos(k,Z);pt[X>0?"\xAB":"\xBB"].push({x:rt.x,z:rt.z,y:t.heightAt(rt.x,rt.z,k,Z)+1.5,r:rt.yaw-Math.sign(X)*.45})}for(let[k,X]of Object.entries(pt)){let Z=document.createElement("canvas");Z.width=220,Z.height=160;let rt=Z.getContext("2d");rt.fillStyle="#24150e",rt.fillRect(0,0,220,160),rt.strokeStyle="#ffcf45",rt.lineWidth=30,k==="\xAB"&&(rt.translate(220,0),rt.scale(-1,1));for(let Ut of[45,115])rt.beginPath(),rt.moveTo(Ut,22),rt.lineTo(Ut+55,80),rt.lineTo(Ut,138),rt.stroke();let ft=new Bn(Z);ft.colorSpace=He;let Et=new nn({map:ft,side:kn});xt(new di(2.2,1.6).rotateY(Math.PI),Et,X,!1)}let gt=null;if(r.night){xt(new ke(.22,7,.22).translate(0,3.5,0),s(4870248),x,!1),xt(new ke(1.3,.5,.5).translate(0,7.2,0),new nn({color:16774095,toneMapped:!1}),x,!1);let k=document.createElement("canvas");k.width=k.height=64;let X=k.getContext("2d"),Z=X.createRadialGradient(32,32,0,32,32,32);Z.addColorStop(0,"#fff6d0ff"),Z.addColorStop(.25,"#ffe9a066"),Z.addColorStop(1,"#ffe9a000"),X.fillStyle=Z,X.fillRect(0,0,64,64);let rt=(Ut,le)=>{let we=new Qr(new Fe().setAttribute("position",new Qt(Ut,3)),new ar({transparent:!0,depthWrite:!1,...le}));return we.frustumCulled=!1,we};e.add(rt(x.flatMap(Ut=>[Ut.x,Ut.y+7.2,Ut.z]),{map:new Bn(k),size:7,blending:ma}));let ft=[];for(let Ut=0;Ut<350;Ut++){let le=n()*7,we=.12+n()*.85,pe=Math.sqrt(1-we*we)*880;ft.push(Math.cos(le)*pe,we*880,Math.sin(le)*pe)}g.add(rt(ft,{color:14674175,size:1.6,sizeAttenuation:!1,fog:!1}));let Et=[];for(let Ut of t.feats)if(!Ut.n)for(let le of[-6+.3,6-.3]){let we=t.pos(Ut.at+Ut.up,le);Et.push({x:we.x,z:we.z,y:t.heightAt(we.x,we.z,Ut.at+Ut.up,le)})}xt(new ke(.24,1.1,.24).translate(0,.55,0),new nn({color:16764741,toneMapped:!1}),Et,!1),gt=new fa(16773848,45,48,.55,.7,1),e.add(gt,gt.target)}let Tt=new F(-.62,.62,.48).normalize(),Gt=new F,dt=[];return e.traverse(k=>{k.isMesh&&k.castShadow&&!j.includes(k)&&dt.push(k)}),{theme:r,root:e,fog:o,softShadows(k){let X=k&&!matchMedia("(pointer: coarse)").matches?2048:k?1024:512;y.shadow.mapSize.x!==X&&(y.shadow.mapSize.setScalar(X),y.shadow.map?.dispose(),y.shadow.map=null);for(let Z of dt)Z.castShadow=k},detail(k){for(let X of l)X.count=Math.round(X.instanceMatrix.count*k)},dispose(){i.remove(e),e.traverse(k=>{k.geometry?.dispose();for(let X of[k.material??[]].flat())X.map?.dispose(),X.dispose();(k.isInstancedMesh||k.isLight)&&k.dispose()})},update(k,X,Z,rt){if(gt){let ft=Math.sin(Z),Et=Math.cos(Z);gt.position.set(k.x+ft*.7,k.y+1.5,k.z+Et*.7),gt.target.position.set(k.x+ft*14,k.y-.5,k.z+Et*14)}g.position.set(k.x,0,k.z);for(let ft of l){let Et=ft.boundingSphere||(ft.computeBoundingSphere(),ft.boundingSphere);ft.visible=Math.hypot(Et.center.x-k.x,Et.center.z-k.z)-Et.radius<o.far}Vt&&(Vt.position.set(k.x,Mt+Math.sin(X*1.3)*.12,k.z),_t.position.x=Math.sin(X*1.6)*.5),rt&&Gt.set(Math.sin(Z+.25),.85,Math.cos(Z+.25)).normalize();for(let ft of j)ft.castShadow=!rt;y.target.position.copy(k),y.position.copy(k).addScaledVector(rt?Gt:Tt,80);for(let ft of St)ft.position.y=Math.max(0,Math.sin(X*9))*.12;vt.position.y=Math.max(0,Math.sin(X*9))*.05}}}function Qh(i,t=!1){let n=new sr(new Ni(1,0),t?new nn({toneMapped:!1}):new Ui({color:16777215,flatShading:!0,transparent:!0,opacity:.5,depthWrite:!1}),260);n.frustumCulled=!1,i.add(n);let s=Array.from({length:260},()=>({t:1,life:1,x:0,y:-99,z:0,vx:0,vy:0,vz:0,k:0,clod:!1})),r=new de,a=new $t;for(let l=0;l<260;l++)n.setColorAt(l,a.set(13141591));let o=0;return{emit(l,c,h,d,u,m,g,y,x,p){let v=o,w=s[o];o=(o+1)%260,Object.assign(w,{t:0,life:y,x:l,y:c,z:h,vx:d,vy:u,vz:m,k:g,clod:x}),n.setColorAt(v,a.set(p||(x?8141087:12614220))),n.instanceColor.needsUpdate=!0},update(l){for(let c=0;c<260;c++){let h=s[c];h.t+=l;let d=h.t/h.life;if(d<1){if(h.clod)h.vy-=13*l;else{let m=Math.exp(-2.5*l);h.vx*=m,h.vy*=m,h.vz*=m}h.x+=h.vx*l,h.y+=h.vy*l,h.z+=h.vz*l}let u=d>=1?0:h.k*(h.clod?1:Math.sin(Math.PI*Math.sqrt(d)));r.makeScale(u,u,u),r.setPosition(h.x,h.y,h.z),n.setMatrixAt(c,r)}n.instanceMatrix.needsUpdate=!0}}}var Pa=.02,tu=60,eu=112,rp=140,qv=-.6,Yv=-.06,$v=-1.4,Zv=Array.from({length:18},(i,t)=>{let e=1-(t+.5)/9,n=Math.sqrt(1-e*e),s=t*2.39996;return[Math.cos(s)*n,e,Math.sin(s)*n]}),ap=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function nc(i,t,e){let n=new Uint8Array(tu*eu*rp),s=[new F,new F,new F],r=new F,a=new Kt,o=(c,h,d)=>{let u=(c-qv)/Pa|0,m=(h-Yv)/Pa|0,g=(d-$v)/Pa|0;return u<0||m<0||g<0||u>=tu||m>=eu||g>=rp?-1:(g*eu+m)*tu+u},l=(c,h)=>{for(let d of c)d.updateMatrixWorld(!0),d.traverse(u=>{u.isMesh&&h(u)})};l(t,c=>{let h=c.geometry.attributes.position,d=c.geometry.index.array;for(let u=0;u<d.length;u+=3){for(let g=0;g<3;g++)s[g].fromBufferAttribute(h,d[u+g]).applyMatrix4(c.matrixWorld);let m=Math.min(24,Math.ceil(Math.max(s[0].distanceTo(s[1]),s[1].distanceTo(s[2]),s[2].distanceTo(s[0]))/Pa)||1);for(let g=0;g<=m;g++)for(let y=0;y<=m-g;y++){let x=g/m,p=y/m,v=1-x-p,w=o(s[0].x*v+s[1].x*x+s[2].x*p,s[0].y*v+s[1].y*x+s[2].y*p,s[0].z*v+s[1].z*x+s[2].z*p);w>=0&&(n[w]=1)}}}),l(i,c=>{let h=c.geometry.attributes.position,d=c.geometry.attributes.normal,u=new Float32Array(h.count*2),m=s[0];a.getNormalMatrix(c.matrixWorld);for(let g=0;g<h.count;g++){m.fromBufferAttribute(h,g).applyMatrix4(c.matrixWorld),r.fromBufferAttribute(d,g).applyMatrix3(a).normalize();let y=0,x=0;for(let[p,v,w]of Zv){let M=p*r.x+v*r.y+w*r.z;if(!(M<.2)){x+=M;for(let b=1;b<9;b++){let _=b*Pa*1.1,f=o(m.x+r.x*.03+p*_,m.y+r.y*.03+v*_,m.z+r.z*.03+w*_);if(f>=0&&n[f]){y+=M*(1-(b-1)/9);break}}}}u[g*2]=1-.68*Math.min(1,y/x*1.1),u[g*2+1]=e(m,r)}c.geometry.setAttribute("wear",new en(u,2))})}var op=(i,t)=>Math.min(1,(1-ap(.2,1.08,i.y))*.95+Math.max(0,-t.y)*.2),lp=(i,t)=>Math.min(1,(1-ap(.45,1.15,i.y))*.9+Math.max(0,-t.z)*.16+.06),Jv=`
varying vec3 vObj; varying vec2 vWear; uniform float uMud, uLight; uniform vec3 uDirt;
float h3(vec3 p){ p = fract(p * .3183099 + vec3(.71, .113, .419)); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
  return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y), mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
#ifdef CLOTH
uniform mat3 normalMatrix;
float fold(vec3 p){ float w = n3(p * vec3(7., 5., 7.)) * 2.2; return 1. - abs(2. * n3(vec3(p.x * 7. + w, p.y * 11. + w, p.z * 7.)) - 1.) + .35 * n3(p * 34.); }
#endif
float gMud;
`;function cp(i,t,e){return e&&(i.defines.CLOTH=""),i.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 wear; varying vec3 vObj; varying vec2 vWear;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vObj = position; vWear = wear;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+Jv).replace("#include <color_fragment>",`#include <color_fragment>
        float spots = n3(vObj * 17.) * .3 + n3(vObj * 71.) * .35 + n3(vObj * 190.) * .35;
        gMud = max(smoothstep(.62, .8, vWear.y * uMud * .75 + spots * .55), vWear.y * uMud * .3);
        diffuseColor.rgb = mix(diffuseColor.rgb * (.9 + .2 * spots), uDirt * (.65 + .6 * spots), gMud) * vWear.x;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(clamp(roughnessFactor + (spots - .5) * .22, .05, 1.), .96, gMud);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor *= 1. - gMud;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        #ifdef CLOTH
        { float e = .012, h = fold(vObj); vec3 g = vec3(fold(vObj + vec3(e,0,0)), fold(vObj + vec3(0,e,0)), fold(vObj + vec3(0,0,e))) - h; normal = normalize(normal - normalMatrix * g * 1.1); }
        #endif`).replace("#include <lights_fragment_maps>",`vec3 sceneLight = irradiance;
#include <lights_fragment_maps>
irradiance = mix(sceneLight, irradiance, .35) * uLight; radiance *= vWear.x * vWear.x;`)},i}var ic=(i,t=.5)=>new Di(i,!1,t===.5?"centripetal":"catmullrom",t),Rs=(i,t,e)=>{let n=new Fe;return n.setAttribute("position",new Qt(i,3)),n.setAttribute("uv",new Qt(t,2)),n.setIndex(e),n},nu=i=>{for(let t=0;t<i.length;t+=3)[i[t],i[t+1]]=[i[t+1],i[t]]};function Se(i,{n:t=2,seg:e=12,steps:n=0}={}){let s=n||i.length-1,r=M=>{let b=M/s*(i.length-1),_=Math.min(i.length-2,Math.floor(b));return[_,b-_]},a=ic(i.map(M=>new F(M[0],M[1],M[2]))),o=[],l=[],c=new F,h=new F,d=new F,u=new F,m=(M,b,_)=>{let f=b*b*(3-2*b);return i[M][_]+(i[M+1][_]-i[M][_])*f},g=[];for(let M=0;M<=s;M++){let[b,_]=r(M),f=m(b,_,3),S=m(b,_,4);a.getPoint(M/s,u),a.getTangent(M/s,c),Math.abs(c.x)>.9?h.set(0,1,0):h.set(1,0,0),h.addScaledVector(c,-h.dot(c)).normalize(),d.crossVectors(c,h),g.push(u.clone());for(let L=0;L<e;L++){let T=L/e*Math.PI*2,N=Math.cos(T),D=Math.sin(T),I=Math.sign(N)*Math.abs(N)**(2/t)*f,O=Math.sign(D)*Math.abs(D)**(2/t)*S;o.push(u.x+h.x*I+d.x*O,u.y+h.y*I+d.y*O,u.z+h.z*I+d.z*O)}}for(let M=0;M<s;M++)for(let b=0;b<e;b++){let _=M*e+b,f=M*e+(b+1)%e;l.push(_,f,_+e,f,f+e,_+e)}for(let M of[0,s]){let b=o.length/3;for(let _=0;_<e;_++)o.push(...o.slice((M*e+_)*3,(M*e+_)*3+3));o.push(g[M].x,g[M].y,g[M].z);for(let _=0;_<e;_++){let f=b+_,S=b+(_+1)%e;M?l.push(f,S,b+e):l.push(S,f,b+e)}}let y=0,x=new F,p=new F,v=new F;for(let M=0;M<l.length;M+=3)x.fromArray(o,l[M]*3).sub(g[0]),p.fromArray(o,l[M+1]*3).sub(g[0]),v.fromArray(o,l[M+2]*3).sub(g[0]),y+=x.dot(p.cross(v));y<0&&nu(l);let w=Rs(o,new Array(o.length/3*2).fill(0),l);return w.computeVertexNormals(),w}function Qe(i,t,{nu:e=12,nv:n=8,t:s=.005,rect:r=[0,1,1,0]}={}){let a=i.map(v=>ic(v)),o=[],l=[],c=[],h=n+1;for(let v=0;v<=e;v++){let w=ic(a.map(M=>M.getPoint(v/e)));for(let M=0;M<=n;M++)o.push(w.getPoint(M/n)),l.push(r[0]+(r[2]-r[0])*v/e,r[1]+(r[3]-r[1])*M/n)}for(let v=0;v<e;v++)for(let w=0;w<n;w++){let M=v*h+w;c.push(M,M+1,M+h,M+1,M+h+1,M+h)}let d=Rs(o.flatMap(v=>v.toArray()),l,c);d.computeVertexNormals();let u=0,m=d.attributes.normal,g=new F;for(let v=0;v<m.count;v++)u+=g.fromBufferAttribute(m,v).dot(t);u<0&&(nu(c),d.setIndex(c),d.computeVertexNormals());let y=[...d.attributes.position.array],x=[...d.attributes.normal.array],p=[];o.forEach((v,w)=>{let M=w/h|0,b=w%h,_=M===0||M===e||b===0||b===n?0:s;g.fromBufferAttribute(d.attributes.normal,w),y.push(v.x-g.x*_,v.y-g.y*_,v.z-g.z*_),x.push(-g.x,-g.y,-g.z)});for(let v=0;v<c.length;v+=3)p.push(c[v+1]+o.length,c[v]+o.length,c[v+2]+o.length);return d=Rs(y,[...l,...l],[...c,...p]),d.setAttribute("normal",new Qt(x,3)),d}function vi(i,t,e,n=.008,s=48){let r=new Di(i.map(y=>new F(y[0],y[1],0)),!0,"centripetal"),a=r.getPoints(s).slice(0,s),o=[],l=[],c=0;a.forEach((y,x)=>{let p=a[(x+1)%s];c+=y.x*p.y-p.x*y.y}),c<0&&a.reverse();let h=a.map((y,x)=>{let p=a[(x+s-1)%s],v=a[(x+1)%s],w=Math.hypot(v.x-p.x,v.y-p.y)||1;return[(v.y-p.y)/w,-(v.x-p.x)/w]}),d=[[t,n],[t+n*.3,n*.3],[t+n,0],[e-n,0],[e-n*.3,n*.3],[e,n]];for(let[y,x]of d)a.forEach((p,v)=>o.push(y,p.y-h[v][1]*x,p.x-h[v][0]*x));for(let y=0;y<d.length-1;y++)for(let x=0;x<s;x++){let p=y*s+x,v=y*s+(x+1)%s;l.push(p,p+s,v,v,p+s,v+s)}let u=0,m=0;for(let y of a)u+=y.x/s,m+=y.y/s;for(let y of[0,d.length-1]){let x=o.length/3;o.push(...o.slice(y*s*3,(y+1)*s*3),d[y][0],m,u);for(let p=0;p<s;p++)y?l.push(x+p,x+s,x+(p+1)%s):l.push(x+s,x+p,x+(p+1)%s)}let g=Rs(o,new Array(o.length/3*2).fill(0),l);return g.computeVertexNormals(),g}var ni=(i,t,e,n,s,r=.008)=>vi(Array.from({length:12},(a,o)=>[i+Math.cos(o/6*Math.PI)*e,t+Math.sin(o/6*Math.PI)*e]),n,s,r,36);function yr(i,t,e,n,{skip:s=()=>!1,t:r=0,uvIn:a}={}){let o=[],l=[],c=[],h=e+1;for(let b=0;b<=t;b++)for(let _=0;_<=e;_++){let f=i(b,_);o.push(f.p.x,f.p.y,f.p.z),l.push(...f.uv||[0,0])}for(let b=0;b<t;b++)for(let _=0;_<e;_++)if(!s(b,_)){let f=b*h+_;c.push(f,f+1,f+h,f+1,f+h+1,f+h)}let d=Rs(o,l,c);d.computeVertexNormals();let u=d.attributes.normal,m=0;for(let b=0;b<u.count;b++){let _=n(o[b*3],o[b*3+1],o[b*3+2]);m+=u.getX(b)*_[0]+u.getY(b)*_[1]+u.getZ(b)*_[2]}m<0&&(nu(c),d.setIndex(c),d.computeVertexNormals());let g=d.attributes.normal,y=new Map;for(let b=0;b<g.count;b++){let _=o.slice(b*3,b*3+3).map(f=>Math.round(f*1e4)).join();(y.get(_)||y.set(_,[]).get(_)).push(b)}for(let b of y.values())if(b.length>1){let _=new F;for(let f of b)_.add(new F().fromBufferAttribute(g,f));_.normalize();for(let f of b)g.setXYZ(f,_.x,_.y,_.z)}if(!r)return d;let x=o.length/3,p=[...o],v=[...g.array],w=[...l],M=[...c];for(let b=0;b<x;b++)p.push(o[b*3]-g.getX(b)*r,o[b*3+1]-g.getY(b)*r,o[b*3+2]-g.getZ(b)*r),v.push(-g.getX(b),-g.getY(b),-g.getZ(b)),w.push(...a||l.slice(b*2,b*2+2));for(let b=0;b<c.length;b+=3)M.push(c[b+1]+x,c[b]+x,c[b+2]+x);return d=Rs(p,w,M),d.setAttribute("normal",new Qt(v,3)),d}var tn=(i,t,e=16,n=8,s)=>new vs(ic(i,s),e,t,n),En=(i,t,e)=>new ke(i,t,e),La=(i,t,e,n=16,s=12)=>new _s(1,n,s).scale(i,t,e),yi=(i,t,e=1,n=24,s=8)=>new la(i,t,s,n).rotateY(Math.PI/2).scale(e,1,1);function Te(i,t,e,n=e,s=10){let r=t.clone().sub(i),a=new xn(n,e,r.length(),s);return a.applyQuaternion(new Sn().setFromUnitVectors(new F(0,1,0),r.normalize())),a.translate((i.x+t.x)/2,(i.y+t.y)/2,(i.z+t.z)/2)}function hp(i,t,e){let n=new Map,s=new $t;return{add(r,a,o=16777215){let l=t[a];n.has(l)||n.set(l,[]),n.get(l).push([r,o])},done(){for(let[r,a]of n){let o=[],l=[],c=[],h=[],d=[];for(let[g,y]of a){let x=o.length/3,p=g.attributes,v=typeof y=="function"&&y;v||s.set(y);for(let w of p.position.array)o.push(w);for(let w of p.normal.array)l.push(w);for(let w of p.uv.array)c.push(w);for(let w of g.index.array)d.push(w+x);for(let w=0;w<p.position.count;w++){if(v){let M=v(p.position.getX(w),p.position.getY(w),p.position.getZ(w),p.uv.getX(w));Array.isArray(M)?s.setRGB(...M):s.setRGB(M,M,M)}h.push(s.r,s.g,s.b)}}let u=Rs(o,c,d);u.setAttribute("normal",new Qt(l,3)),u.setAttribute("color",new Qt(h,3));let m=new Re(u,r);m.castShadow=m.receiveShadow=e,i.add(m)}}}}var G=(i,t,e)=>new F(i,t,e),Cs=G(0,1,0),iu=G(),Mr=i=>"#"+i.toString(16).padStart(6,"0"),Hn=[-1,1],up=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},su=G(0,.37,-.72),dp=G(0,.38,.77),fp=G(0,1.06,.42),pp=-.44,mp=new de().makeRotationX(pp).setPosition(fp),sc=mp.clone().invert(),ru=G(.35,.235,-.02);function Kv(){let i=document.createElement("canvas");i.width=1024,i.height=512;let t=i.getContext("2d"),e=new Bn(i);e.colorSpace=He,e.anisotropy=4;let n=(a,...o)=>{t.fillStyle=a,t.beginPath();for(let l=0;l<o.length;l+=2)t.lineTo(o[l],o[l+1]);t.fill()},s=(a,o,l,c,h,d=999)=>{let u=g=>{t.font=`italic 900 ${g}px "Arial Black", Arial, sans-serif`};t.fillStyle=h,u(c);let m=t.measureText(a).width;m>d&&u(c*d/m),t.textAlign="center",t.textBaseline="middle",t.fillText(a,o,l)};return{tex:e,draw:a=>{let o=Mr(a.body),l="#15171c",c="#dedbd2",h=Mr(a.accent),d=String(a.num??7);for(let u of Hn){t.save(),t.translate(0,u>0?0:256),t.save(),u<0&&(t.translate(832,0),t.scale(-1,1)),t.fillStyle=o,t.fillRect(0,0,512,256),n(l,0,256,0,176,170,118,512,60,512,130,300,178,190,256),n(c,0,158,170,98,512,34,512,52,176,114,0,172),n(h,60,256,210,176,512,118,512,128,226,190,110,256),t.globalAlpha=.5;for(let g=0;g<9;g++)n(l,300+g*22,92-g*4,309+g*22,90-g*4,285+g*22,122-g*4,276+g*22,124-g*4);t.globalAlpha=1,t.strokeStyle=c,t.lineWidth=3,t.beginPath(),t.moveTo(24,256),t.lineTo(196,158),t.lineTo(512,100),t.stroke(),t.fillStyle=c,t.fillRect(512,0,320,256),n(o,512,256,512,222,832,150,832,256),n(l,512,212,832,140,832,152,512,224),t.restore();let m=g=>u>0?g:832-g;s("MX",m(105),44,58,c),s(d,m(630),128,128,l,210),s("450",m(765),206,34,c),s("RACING",m(395),100,26,c),t.restore()}t.fillStyle=c,t.fillRect(832,0,192,256),n(o,832,226,1024,226,1024,256,832,256),s(d,926,118,190,l,160),t.fillStyle=Mr(a.jersey),t.fillRect(832,256,192,256),s(d,926,390,200,Mr(a.suit2),160),e.needsUpdate=!0}}}function jv(){let i=document.createElement("canvas");i.width=1024,i.height=640;let t=i.getContext("2d"),e=new Bn(i);return e.colorSpace=He,e.anisotropy=4,{tex:e,draw:(s,r)=>{let a=Mr(s),o="#121418",l="#dedbd2",c=Mr(r),h=(d,...u)=>{t.fillStyle=d,t.beginPath();for(let m=0;m<u.length;m+=2)t.lineTo(u[m],u[m+1]);t.fill()};t.fillStyle=a,t.fillRect(0,0,1024,640);for(let d of Hn)t.save(),t.translate(512,0),t.scale(d,1),h(o,150,118,330,60,512,40,512,118,360,132,240,172),h(l,240,182,360,142,512,128,512,142,365,158,262,192),h(o,0,452,70,440,150,392,250,372,380,300,512,270,512,512,0,512),h(l,150,380,250,360,380,288,512,258,512,268,382,299,250,371,150,391),h(c,200,420,300,388,420,330,512,312,512,330,424,348,306,408,210,440),h(o,0,20,26,60,12,176,0,176),h(l,30,64,40,66,24,176,16,176),h(o,0,512,110,512,60,640,0,640),h(l,118,512,134,512,84,640,68,640),h(o,440,512,512,512,512,640,470,640),t.restore();e.needsUpdate=!0}}}function au(i={},t=!1,e=null,n=9064496,s=1){let r={body:15750152,accent:1029028,helmet:15750152,suit2:14605266,jersey:15750152,...i},a=t?null:Kv();a?.draw(r);let o=t?null:jv();o?.draw(r.helmet,r.accent);let l=t&&new nn({color:12449535,transparent:!0,opacity:.2}),c={uMud:{value:.5},uLight:{value:s},uDirt:{value:new $t(n).multiplyScalar(.7)}},h=(U,J)=>t?l:cp(new ca({envMap:e,vertexColors:!0,...U}),c,J),d={metal:h({metalness:.9,roughness:.36,envMapIntensity:1.25}),cast:h({metalness:.5,roughness:.5,envMapIntensity:1}),matte:h({roughness:.72,envMapIntensity:.6}),print:h({map:a?.tex,roughness:.9,envMapIntensity:.3},!0),body:h({color:r.body,roughness:.26,envMapIntensity:.85}),decal:h({map:a?.tex,roughness:.24,envMapIntensity:.85}),helmet:h({map:o?.tex,roughness:.16,envMapIntensity:1.2}),suit:h({color:r.suit2,roughness:.9,envMapIntensity:.3},!0),jersey:h({color:r.jersey,roughness:.9,envMapIntensity:.3},!0),lens:h({color:1785685,metalness:.95,roughness:.1,envMapIntensity:1.8})},u=10133673,m=8225677,g=4935252,y=1513757,x=1776412,p=13211194,v=15328988,w=U=>{let J=hp(U,d,!t),st=J.add;return t&&(J.add=(C,...mt)=>{C.computeBoundingSphere(),C.boundingSphere.radius>.085&&st(C,...mt)}),J},M=new qe,b=new qe,_=(U,J,st,C,mt,Nt)=>{let xt=new qe,ct=w(xt);xt.position.copy(Nt),mt.add(xt),ct.add(yi(U-.015-J,J,1,28,10),"matte",x);let Vt=30;for(let _t=0;_t<Vt;_t++){let It=_t/Vt*Math.PI*2,R=_t%2,E=(W,ut,ot,vt,St,it)=>{let nt=En(ot,vt,St);nt.rotateZ(it),nt.translate(W,ut,0),nt.rotateX(It),ct.add(nt,"matte",2302756)};if(R)E(0,U-.012,J*.75,.026,.034,0);else for(let W of Hn)E(W*J*.48,U-.015,J*.5,.026,.034,-W*.25);for(let W of Hn)E(W*J*.95,U-.036,J*.42,.03,.036,-W*.85)}ct.add(yi(st,.017,J>.05?2.2:1.8,36,8),"metal",2764083),ct.add(Te(G(-.05,0,0),G(.05,0,0),.03),"metal",r.accent);for(let _t of Hn)ct.add(Te(G(_t*.036,0,0),G(_t*.044,0,0),.052,.052,16),"metal",r.accent);for(let _t=0;_t<32;_t++){let It=_t/32*Math.PI*2,R=_t%2?1:-1,E=It+(_t%4<2?.5:-.5);ct.add(Te(G(R*.04,Math.cos(E)*.05,Math.sin(E)*.05),G(R*.008,Math.cos(It)*st,Math.sin(It)*st),.0028,.0028,4),"metal",u)}ct.add(yi(C[1],.02,.12,28,6).translate(C[0],0,0),"metal",m);for(let _t=0;_t<5;_t++){let It=_t/5*Math.PI*2;ct.add(Te(G(C[0],Math.cos(It)*.035,Math.sin(It)*.035),G(C[0],Math.cos(It+.4)*C[1],Math.sin(It+.4)*C[1]),.006,.006,5),"metal",g)}return{g:xt,k:ct}},f=_(.37,.06,.25,[-.074,.1],M,su),S=f.g;f.k.add(yi(.092,.018,.16,30,6).translate(.074,0,0),"metal",p),f.k.done();let L=new qe;L.position.copy(fp),L.rotation.x=pp,M.add(L);let T=new qe;L.add(T);let N=_(.38,.046,.288,[.062,.115],T,dp.clone().applyMatrix4(sc));N.k.done();let D=w(T),I=N.g.position;for(let U of[-.098,.098]){D.add(Te(G(U,.06,I.z),G(U,-.4,I.z),.027,.029,14),"metal",p),D.add(Te(G(U,-.4,I.z),G(U,I.y,I.z),.021,.021,12),"metal",u),D.add(En(.045,.09,.06).translate(U,I.y+.01,I.z),"metal",g);let J=Math.sign(U);D.add(Qe([[G(U-J*.03,-.44,I.z+.02),G(U-J*.034,-.6,I.z+.025),G(U-J*.03,I.y+.02,I.z+.02)],[G(U,-.42,I.z+.046),G(U,-.6,I.z+.05),G(U,I.y,I.z+.046)],[G(U+J*.032,-.44,I.z),G(U+J*.036,-.6,I.z),G(U+J*.032,I.y+.02,I.z)]],G(0,0,1),{nu:6,nv:6}),"body")}D.add(Te(G(-.1,I.y,I.z),G(.1,I.y,I.z),.012),"metal",m),D.add(En(.035,.09,.07).translate(.075,I.y+.1,I.z-.075),"metal",g),D.add(tn([G(.1,I.y+.14,I.z-.06),G(.135,-.4,I.z-.02),G(.12,-.05,.05),G(.24,.2,.03)],.005,14,5),"matte",y);for(let U of[.02,-.165])D.add(Se([[-.128,U,.02,.02,.034],[-.09,U,.022,.022,.042],[0,U,.005,.02,.04],[.09,U,.022,.022,.042],[.128,U,.02,.02,.034]],{n:4,seg:12}),"metal",g);D.add(tn([G(-.4,.24,-.03),G(-.22,.225,0),G(-.11,.115,.012),G(.11,.115,.012),G(.22,.225,0),G(.4,.24,-.03)],.0125,30,8,.2),"metal",3356220),D.add(Te(G(-.19,.2,.006),G(.19,.2,.006),.008),"metal",3356220),D.add(Se([[-.1,.2,.008,.024,.024],[.1,.2,.008,.024,.024]],{n:4,seg:12}),"body");for(let U of Hn)D.add(En(.03,.07,.035).translate(U*.05,.08,.012),"metal",g),D.add(Te(G(U*.29,.232,-.013),G(U*.405,.24,-.03),.018,.017,10),"matte",y),D.add(Te(G(U*.283,.232,-.012),G(U*.29,.232,-.012),.027,.027,12),"matte",y),D.add(tn([G(U*.255,.228,.015),G(U*.3,.222,.055),G(U*.39,.225,.045)],.006,8,5),"metal",u),D.add(En(.04,.035,.04).translate(U*.25,.23,.012),"metal",g);D.add(Qe([[-.07,.222,.058,.022],[-.108,.185,.066,.05],[-.12,.09,.07,.07],[-.1,-.01,.07,.062],[-.062,-.095,.07,.036]].map(([U,J,st,C])=>[-1,-.82,-.45,0,.45,.82,1].map(mt=>G(-U*mt,J+(1-mt*mt)*.008,st+C*(1-Math.abs(mt)**2.6)))),G(0,0,1),{rect:[834/1024,.99,1022/1024,.51],nu:20,nv:16}),"decal");let O=(U,J)=>{let st=Qe(U,Cs,{nu:22,nv:10,t:.006});return J?st.applyMatrix4(J):st},V=(U,J)=>{let st=Math.min(U.length-2,J|0),C=J-st,mt=U[st],Nt=U[st+1],xt=st?(Nt-U[st-1])/2:Nt-mt,ct=st<U.length-2?(U[st+2]-mt)/2:Nt-mt;return mt+C*(xt+C*(3*(Nt-mt)-2*xt-ct+C*(2*(mt-Nt)+xt+ct)))},Q=[[.35,.45,.58,.74,.9,1.03,1.12,1.165],[.755,.846,.898,.925,.924,.899,.864,.838],[.06,.078,.096,.11,.11,.096,.068,.03],[.028,.044,.052,.056,.052,.042,.026,.01],[.004,.008,.012,.014,.013,.01,.005,0]],$=(U,J,st=0,C=Q)=>{let[mt,Nt,xt,ct,Vt]=C.map(It=>V(It,U*7)),_t=Math.abs(J);return G(J*xt,Nt+st-ct*(.34*_t*_t+.66*Math.max(0,(_t-.5)/.5)**1.8)+Vt*(1-Math.min(1,Math.max(0,(_t-.14)/.16))),mt)},lt=[-1,-.9,-.78,-.62,-.45,-.3,-.22,-.14,0,.14,.22,.3,.45,.62,.78,.9,1],q=(U,J,st,C,mt=24,Nt=Q)=>st.map(xt=>Array.from({length:mt},(ct,Vt)=>{let _t=Vt/(mt-1);return $(U+(J-U)*_t,typeof xt=="function"?xt(_t):xt,C,Nt)}));D.add(Qe(q(0,1,lt,0,30),Cs,{nu:30,nv:24,t:.007}).applyMatrix4(sc),"body");for(let U of Hn){let J=C=>U*(.36+.1*C),st=C=>.4*Math.sin(Math.PI*Math.min(1,.12+C*.88))**.7;D.add(Qe(q(.32,.86,[J,C=>J(C)+U*st(C)*.5,C=>J(C)+U*st(C)],.0035),Cs,{nu:20,nv:8,t:.002,rect:[850/1024,.97,852/1024,.969]}).applyMatrix4(sc),"decal");for(let C of[.2,.29]){let mt=$(C,U*.5);D.add(Te(mt,mt.clone().add(G(0,.006,0)),.008).applyMatrix4(sc),"metal",m)}}D.done();let z=w(M);for(let U of Hn){z.add(Se([[U*.035,1,.385,.016,.04],[U*.098,.9,.2,.016,.034],[U*.112,.76,.02,.016,.034],[U*.108,.645,-.1,.015,.036]],{n:4,seg:10,steps:16}),"cast",u),z.add(vi([[-.065,.69],[-.13,.69],[-.185,.56],[-.195,.44],[-.165,.33],[-.115,.3],[-.105,.4],[-.1,.52]],Math.min(U*.092,U*.12),Math.max(U*.092,U*.12),.007),"cast",u),z.add(ni(-.145,.455,.026,Math.min(U*.115,U*.13),Math.max(U*.115,U*.13),.004),"metal",m),z.add(ni(-.145,.455,.012,Math.min(U*.12,U*.136),Math.max(U*.12,U*.136),.003),"metal",y),z.add(tn([G(0,.72,.345),G(U*.05,.42,.305),G(U*.075,.285,.22),G(U*.08,.25,.02),G(U*.09,.33,-.14)],.015,24,7),"metal",u),z.add(tn([G(U*.07,.87,-.08),G(U*.075,.905,-.4),G(U*.06,.94,-.68)],.012,8,6),"metal",u),z.add(tn([G(U*.1,.62,-.14),G(U*.085,.8,-.4),G(U*.07,.925,-.62)],.011,8,6),"metal",u),z.add(Se([[U*.085,.465,-.1,.02,.045],[U*.11,.45,-.25,.018,.046],[U*.118,.405,-.52,.015,.034],[U*.116,.37,-.79,.014,.028]],{n:4,seg:10,steps:14}),"metal",u),z.add(Te(G(U*.11,.37,-.72),G(U*.138,.37,-.72),.018,.018,6),"metal",m),z.add(Se([[U*.11,.425,-.09,.012,.012],[U*.15,.43,-.09,.012,.03],[U*.245,.435,-.09,.012,.03]],{n:5,seg:8}),"metal",m),z.add(En(.055,.27,.11).rotateX(-.12).translate(U*.145,.8,.315),"matte",2500910);for(let J=0;J<6;J++)z.add(En(.05,.008,.012).rotateX(.5).translate(U*.145,.7+J*.04,.378-J*.004),"metal",m)}z.add(Te(G(0,1.06,.42),G(0,.9,.495),.034,.034,12),"metal",u),z.add(Te(G(0,.96,.4),G(0,.7,.347),.021),"metal",u);let wt=9203525,Ct=(U,J,st,C=.0065)=>z.add(Te(G(U,J,st),G(U+Math.sign(U)*.006,J,st),C,C,6),"metal",12106946),Yt=(U,J,st,C,mt,Nt=0)=>{for(let xt=0;xt<mt;xt++)Ct(U,J+Math.sin(Nt+xt/mt*6.283)*C,st+Math.cos(Nt+xt/mt*6.283)*C)};z.add(vi([[.235,.4],[.225,.49],[.175,.54],[.04,.55],[-.06,.535],[-.14,.505],[-.16,.43],[-.12,.345],[0,.3],[.12,.285],[.205,.325]],-.066,.066,.012),"cast",g),z.add(vi([[.238,.4],[.228,.494],[.177,.545],[.04,.556],[-.062,.54],[-.144,.508],[-.165,.43],[-.122,.34],[0,.294],[.12,.279],[.209,.322]],-.004,.004,.001),"cast",u),z.add(ni(.125,.405,.092,.06,.092,.01),"cast",g),z.add(ni(.125,.405,.068,.085,.106,.012),"cast",u),z.add(ni(.125,.405,.024,.1,.111,.004),"cast",wt),Yt(.09,.405,.125,.081,7,.3),z.add(vi([[.02,.53],[-.06,.53],[-.125,.5],[-.135,.44],[-.1,.4],[-.03,.41],[.015,.46]],.06,.094,.009),"matte",y),Ct(.093,.505,-.02),Ct(.093,.43,-.09),Ct(.093,.49,-.11),z.add(Te(G(.06,.36,-.045),G(.118,.36,-.045),.008),"metal",m),z.add(tn([G(.114,.36,-.045),G(.124,.362,.02),G(.13,.385,.085)],.0065,8,6),"metal",u),z.add(Te(G(.122,.387,.087),G(.158,.387,.087),.009),"matte",y),z.add(vi([[.225,.4],[.2,.47],[.12,.5],[.02,.53],[-.08,.51],[-.13,.44],[-.11,.36],[-.03,.315],[.1,.3],[.19,.325]],-.092,-.058,.01),"cast",g),z.add(ni(-.025,.425,.088,-.112,-.085,.011),"cast",u),z.add(ni(-.025,.425,.058,-.12,-.108,.006),"cast",wt),Yt(-.112,.425,-.025,.074,6,.5),Yt(-.12,.425,-.025,.04,3),z.add(ni(.09,.36,.034,-.105,-.088,.007),"cast",u),Yt(-.104,.36,.09,.024,2,.8),z.add(ni(.172,.4,.042,-.118,-.085,.012),"cast",u),z.add(ni(.172,.4,.018,-.128,-.112,.006),"cast",m),Yt(-.108,.4,.172,.036,3,1),Ct(-.092,.485,.06),Ct(-.092,.335,.02);let et=(U,J,st,C,mt,Nt,xt=5,ct=0)=>z.add(Se([[0,U,.1+(U-.54)*.12+ct,st-.004,C-.004],[0,U+.005,.1+(U-.535)*.12+ct,st,C],[0,J-.005,.1+(J-.545)*.12+ct,st,C],[0,J,.1+(J-.54)*.12+ct,st-.004,C-.004]],{n:xt,seg:28}),mt,Nt);et(.535,.556,.078,.088,"cast",m),et(.55,.655,.067,.076,"cast",u,3.4),et(.648,.662,.075,.086,"metal",m),et(.66,.75,.071,.083,"cast",11843774,4.5),et(.744,.756,.077,.09,"metal",m),et(.754,.81,.07,.082,"cast",wt,4),et(.806,.824,.05,.055,"cast",wt,4);for(let U of[.572,.592,.612,.632])et(U,U+.007,.07,.079,"cast",u,3.4);z.add(vi([[.13,.55],[.165,.56],[.17,.7],[.16,.8],[.08,.8],[.07,.66],[.085,.55]],.058,.083,.007),"cast",10791086);for(let[U,J]of[[.58,.15],[.78,.15],[.78,.095],[.67,.16]])Ct(.082,U,J,.0055);for(let U of[.08,.175])for(let J of[-.076,.076])Ct(J,.75,U,.006);z.add(Te(G(-.06,.7,.125),G(-.1,.73,.12),.012,.009,10),"matte",y),z.add(tn([G(-.1,.73,.12),G(-.12,.79,.11),G(-.08,.85,.08),G(-.04,.88,.04)],.0045,12,5),"matte",y),z.add(Te(G(0,.715,.06),G(0,.745,-.055),.036,.033,16),"matte",y),z.add(yi(.036,.004,1,18,6).rotateY(Math.PI/2).rotateX(.25).translate(0,.722,.02),"metal",m),z.add(tn([G(-.145,.69,.325),G(-.142,.6,.3),G(-.128,.5,.265),G(-.115,.425,.205)],.0125,18,9),"matte",y),z.add(tn([G(.145,.69,.325),G(.12,.655,.3),G(.05,.66,.3),G(-.06,.655,.3),G(-.14,.67,.31)],.0105,18,8),"matte",y),z.add(tn([G(.05,.73,.15),G(.095,.75,.22),G(.13,.82,.28)],.012,12,8),"matte",y),z.add(yi(.0135,.0025,1.6,12,5).rotateZ(Math.PI/2).translate(-.143,.672,.322),"metal",u),z.add(Se([[0,.355,.29,.04,.008],[0,.29,.225,.066,.008],[0,.262,.1,.072,.008],[0,.262,-.06,.072,.008]],{n:5,seg:12}),"matte",y),z.add(tn([G(-.12,.36,-.1),G(-.145,.35,.02),G(-.145,.37,.09)],.008,6,6),"metal",u),z.add(Se([[0,.83,-.02,.055,.05],[0,.81,-.09,.07,.085],[0,.8,-.3,.085,.11],[0,.85,-.5,.075,.07]],{n:4,seg:14,steps:10}),"matte",y),z.add(Te(G(0,.52,-.24),G(0,.84,-.13),.014),"metal",u);for(let U=0;U<8;U++)z.add(yi(.038,.007,1,14,5).rotateZ(Math.PI/2).rotateX(.33).translate(0,.57+U*.028,-.223+U*.0096),"matte",r.accent);for(let U of[1,-1])z.add(Te(G(.074,.37+U*.096,-.72),G(.074,.455+U*.035,-.12),.007,.007,5),"metal",p);z.add(En(.02,.05,.16).translate(.092,.3,-.6),"matte",y),z.add(En(.03,.06,.09).translate(-.088,.45,-.66),"metal",g);let Mt=[.27,.245,.21],Dt=[[.2,.15,.3],[.1,.13,.34],[.42,.24,.1],[.44,.33,.2],Mt],Ht=(U,J,st,C)=>{let mt=Math.min(.999,C*1.5)*4,Nt=mt|0;return Dt[Nt].map((xt,ct)=>xt+(Dt[Nt+1][ct]-xt)*(mt-Nt))};z.add(vi([[.196,.748],[.21,.75],[.218,.71],[.208,.672],[.194,.674]],-.036,.036,.004,24),"metal",m);for(let U of[-.028,.028])z.add(Te(G(U,.71,.205),G(U,.708,.228),.006,.006,6),"metal",12106946);z.add(tn([G(0,.71,.2),G(-.012,.7,.248),G(-.055,.678,.284),G(-.105,.655,.262),G(-.13,.642,.19),G(-.137,.636,.13)],.0195,36,14),"metal",Ht),z.add(Se([[-.137,.636,.14,.0195,.0195],[-.14,.635,.1,.029,.033],[-.144,.638,.02,.031,.036],[-.149,.65,-.045,.024,.025],[-.15,.66,-.08,.0205,.0205]],{seg:18,steps:20}),"metal",()=>Mt),z.add(tn([G(-.15,.655,-.065),G(-.153,.685,-.16),G(-.156,.728,-.28),G(-.158,.765,-.385)],.0205,18,14),"metal",()=>Mt);let bt=(U,J,st,C,mt,Nt="metal",xt=m)=>z.add(yi(C,.0035,1.7,20,6).rotateY(Math.PI/2).rotateX(mt).translate(U,J,st),Nt,xt);bt(-.137,.636,.135,.0205,0),bt(-.15,.657,-.072,.0215,.28),bt(-.157,.752,-.348,.0225,.33),z.add(Qe([[G(-.168,.69,-.07),G(-.17,.715,-.16),G(-.172,.76,-.28)],[G(-.184,.665,-.065),G(-.187,.69,-.16),G(-.19,.737,-.285)],[G(-.168,.632,-.07),G(-.171,.655,-.17),G(-.174,.705,-.29)]],G(-1,0,0),{nu:12,nv:8,t:.004}),"matte",y),Ct(-.186,.685,-.12,.005),Ct(-.188,.722,-.24,.005);let Xt={n:3,seg:26};z.add(Se([[-.158,.765,-.385,.021,.021],[-.161,.779,-.425,.036,.042],[-.163,.79,-.455,.0425,.051]],{...Xt,steps:8}),"metal",()=>Mt),z.add(Se([[-.163,.789,-.452,.0425,.051],[-.166,.87,-.745,.0445,.054]],{...Xt,steps:6}),"metal",10262413),z.add(Se([[-.163,.789,-.45,.0445,.053],[-.163,.7935,-.467,.0445,.053]],Xt),"metal",m),z.add(Se([[-.166,.8655,-.73,.0465,.056],[-.166,.87,-.747,.0465,.056]],Xt),"metal",m),z.add(Se([[-.166,.87,-.745,.0445,.054],[-.166,.879,-.78,.041,.049],[-.165,.888,-.815,.028,.032]],{...Xt,steps:8}),"matte",2369066),z.add(Te(G(-.165,.884,-.8),G(-.165,.894,-.836),.021,.021,18),"metal",()=>Mt),z.add(Te(G(-.165,.8935,-.834),G(-.165,.895,-.8375),.0165,.0165,18),"matte",328965);for(let U=0;U<5;U++)for(let[J,st]of[[.791,-.459],[.868,-.739]])Ct(-.207-(st<-.6?.002:0),J+(U-2)*.016,st,.003);z.add(vi([[-.6,.87],[-.64,.885],[-.63,.93],[-.6,.925]],-.15,-.085,.004,20),"cast",u),z.add(Qe([[G(-.209,.851,-.56),G(-.2095,.868,-.66)],[G(-.2115,.829,-.565),G(-.2125,.846,-.665)],[G(-.21,.807,-.57),G(-.211,.824,-.67)]],G(-1,0,0),{nu:6,nv:4,t:.002}),"matte",y),z.add(Se([[0,.985,.375,.045,.04],[0,1.005,.32,.085,.062],[0,1.012,.24,.102,.07],[0,1,.11,.1,.066],[0,.96,-.06,.085,.055]],{n:2.5,seg:26,steps:20}),"body"),z.add(Te(G(0,1.075,.275),G(0,1.1,.28),.031,.028,18),"metal",y),z.add(yi(.031,.004,1,18,6).rotateZ(Math.PI/2).translate(0,1.082,.276),"metal",r.accent),z.add(tn([G(0,1.1,.28),G(0,1.14,.3),G(0,1.13,.36),G(0,1.08,.4)],.005,12,6),"matte",y),z.add(Se([[0,1.083,.2,.03,.01],[0,1.066,.15,.058,.026],[0,1.03,.05,.076,.042],[0,.985,-.1,.09,.052],[0,.96,-.28,.104,.055],[0,.962,-.48,.106,.05],[0,.985,-.66,.088,.036],[0,1,-.77,.055,.016]],{n:2.5,seg:26,steps:34}),"matte",2105895);for(let U=0;U<9;U++){let J=-.1-U*.055,st=Math.min(1,(J+.1)/-.18),C=.985-.025*st+(J<-.48?(-.48-J)*.13:0);z.add(tn([-1,-.8,-.4,0,.4,.8,1].map(mt=>G(mt*(.09+.013*st),C+(.053+.001*st)*Math.sqrt(1-mt*mt*.92)+5e-4,J-.012*mt*mt)),.0028,14,5),"matte",3093048)}for(let U of Hn){let J=U>0?Vt=>Vt/1024:Vt=>(832-Vt)/1024,st=U>0?.995:.495,C=U>0?.505:.005,mt=Vt=>Vt.map(([_t,It,R])=>G(U*_t,It,R)),Nt=G(U,0,0),xt=[[[.105,1.045,.405],[.112,1.072,.3],[.104,1.066,.16],[.092,1.034,.02],[.088,.996,-.12],[.088,.97,-.26]],[[.175,1.012,.47],[.178,1.03,.33],[.158,1.024,.17],[.128,1.002,.02],[.108,.974,-.12],[.101,.954,-.26]],[[.226,.952,.52],[.222,.956,.37],[.19,.956,.2],[.148,.95,.04],[.119,.942,-.11],[.107,.932,-.26]],[[.206,.888,.5],[.198,.88,.37],[.168,.89,.22],[.134,.902,.06],[.113,.912,-.1],[.105,.912,-.25]],[[.23,.815,.462],[.226,.79,.36],[.2,.805,.24],[.16,.845,.1],[.124,.879,-.07],[.108,.895,-.24]],[[.182,.75,.42],[.18,.702,.335],[.16,.728,.235],[.135,.795,.11],[.11,.853,-.05],[.1,.879,-.23]]];z.add(Qe(xt.map(mt),Nt,{nu:34,nv:30,t:.007,rect:[J(3),st,J(509),C]}),"decal"),z.add(tn(mt(xt.map(Vt=>Vt[0])),.0055,24,7),"matte",y),z.add(Qe([mt([[.2,.95,.49],[.165,.945,.4],[.145,.94,.36]]),mt([[.186,.87,.47],[.162,.86,.39],[.145,.85,.36]]),mt([[.192,.79,.43],[.165,.775,.37],[.148,.77,.345]])],G(0,0,1),{nu:8,nv:10,t:.004}),"matte",y);for(let[Vt,_t,It]of[[.196,.925,.28],[.114,.922,-.17]])z.add(Te(G(U*(Vt-.012),_t,It),G(U*(Vt+.003),_t,It),.009,.008,12),"metal",m);let ct=Vt=>Vt.map(([_t,It,R])=>[U<0&&R<-.3?Math.min(_t,.113):_t,It,R]);z.add(Qe([[[.1,.955,-.2],[.107,.958,-.36],[.106,.962,-.54],[.094,.97,-.72],[.074,.98,-.88]],[[.127,.924,-.2],[.142,.926,-.36],[.141,.934,-.54],[.124,.948,-.71],[.096,.964,-.87]],[[.133,.862,-.215],[.153,.857,-.37],[.15,.872,-.54],[.129,.902,-.7],[.1,.936,-.84]],[[.122,.792,-.24],[.137,.777,-.38],[.135,.802,-.53],[.117,.852,-.68],[.092,.906,-.81]],[[.094,.737,-.28],[.102,.703,-.39],[.1,.742,-.52],[.09,.812,-.66],[.076,.886,-.78]]].map(Vt=>mt(ct(Vt))),Nt,{nu:26,nv:20,t:.007,rect:[J(515),st,J(829),C]}),"decal")}let De=[[-.46,-.56,-.67,-.79,-.9,-1,-1.08,-1.125],[.94,.96,.983,1.006,1.026,1.04,1.046,1.045],[.108,.12,.126,.122,.11,.09,.062,.028],[.062,.074,.074,.064,.05,.036,.022,.008],[.004,.008,.012,.014,.013,.01,.005,0]];z.add(Qe(q(0,1,lt,0,30,De),Cs,{nu:30,nv:26,t:.007}),"body"),z.add(Se([[0,.955,-.94,.035,.012],[0,.965,-1,.035,.014],[0,.972,-1.05,.024,.008]],{n:4,seg:14}),"matte",y),z.done();let zt=(U,J,st)=>{U.position.copy(J).add(st).multiplyScalar(.5),iu.copy(st).sub(J),U.scale.y=iu.length(),U.quaternion.setFromUnitVectors(Cs,iu.normalize())},te=U=>{let J=new qe,st=w(J);return b.add(J),U(st),st.done(),J},be=te(U=>{U.add(Se([[0,-.56,0,.13,.09],[0,-.3,0,.135,.098],[0,0,.005,.155,.11],[0,.28,.008,.182,.122],[0,.46,0,.175,.105],[0,.56,0,.11,.075],[0,.64,0,.06,.055]],{n:2.4,seg:36,steps:30}),"jersey",(J,st,C)=>Math.abs(J)>.125-st*.06&&st<.4||st<-.3?.06:1),U.add(Qe([.4,.1,-.2].map((J,st)=>[G(.115,J,-[.088,.094,.083][st]),G(0,J,-[.12,.121,.108][st]),G(-.115,J,-[.088,.094,.083][st])]),G(0,0,-1),{nu:8,nv:6,rect:[834/1024,.495,1022/1024,.005],t:.004}),"print"),U.add(Se([[0,.64,0,.064,.058],[0,.56,0,.09,.07],[0,.53,0,.12,.082]],{seg:18}),"suit")}),ee=te(U=>{U.add(La(.15,.118,.118),"suit"),U.add(Se([[0,.075,.02,.138,.1],[0,.105,.035,.136,.1]],{n:2.4,seg:18}),"matte",y)}),Ie=te(U=>{U.add(Te(G(0,-.21,-.03),G(0,-.06,0),.055,.055,12),"matte",y);let J=(H,at,P=0)=>{let j=Math.cos(H),ht=Math.max(0,j),pt=Math.sin(H),gt=at*Math.PI/2,Tt=Math.min(0,at),Gt=ht**1.7*up(-.12,-.52,at)*.082,dt=.006*Math.exp(-(((at-.34+.12*Math.abs(H)/Math.PI)/.07)**2))*up(1,1.5,Math.abs(H)),k=(at>0?Math.cos(gt):1-.16*Tt*Tt*(1-ht*.5))+(dt+P)/.14;return G(pt*.126*k*(1-Gt*1.1),at>0?.147*Math.sin(gt)+P*Math.sin(gt):at*(.128-.026*Math.max(0,-j)**2-.012*ht),j*(j>0?.147:.16)*k+Gt*(1-.1*Tt*Tt))},st=1.12,C=H=>.3-.05*Math.min(1,Math.abs(H)/st)**2,mt=H=>-.36+.14*Math.min(1,Math.abs(H)/st)**2,Nt=18,xt=30,ct=14,Vt=6,_t=12,It=H=>H<=Nt?-st+2*st*H/Nt:st+(2*Math.PI-2*st)*(H-Nt)/xt,R=H=>H>Math.PI?H-2*Math.PI:H,E=(H,at)=>{let P=R(H),j=C(P),ht=mt(P);return at<=ct?.9999+(j-.9999)*at/ct:at<=ct+Vt?j+(ht-j)*(at-ct)/Vt:ht+(-1-ht)*(at-ct-Vt)/_t};U.add(yr((H,at)=>{let P=It(H),j=E(P,at);return{p:J(P,j),uv:[(P+Math.PI)/(2*Math.PI),1-(1-j)*.4]}},Nt+xt,ct+Vt+_t,(H,at,P)=>[H,at,P],{skip:(H,at)=>H<Nt&&at>=ct&&at<ct+Vt,t:.012,uvIn:[.5,.21]}),"helmet");let W=[];for(let H=0;H<=12;H++){let at=-st+2*st*H/12;W.push(J(at,C(at)))}for(let H=1;H<4;H++)W.push(J(st,C(st)+(mt(st)-C(st))*H/4));for(let H=12;H>=0;H--){let at=-st+2*st*H/12;W.push(J(at,mt(at)))}for(let H=3;H>0;H--)W.push(J(-st,C(st)+(mt(st)-C(st))*H/4));let ut=(H,at,P)=>new vs(new Di(H,!0,"centripetal"),P,at,7,!0);U.add(ut(W,.0048,80),"matte",y),U.add(ut(Array.from({length:24},(H,at)=>J(at/24*2*Math.PI,-1)),.006,60),"matte",y),U.add(La(.108,.118,.112,20,14),"matte",789775);let ot=(H,at,P=0)=>G(Math.sin(H)*(.108+P),at*(1-.1*Math.abs(H))+.004,.012+Math.cos(H)*(.119+P)),vt=(H,at)=>(at-.5)*.082-(1-at)*.012*Math.exp(-((H/.16)**2))*-1.6;U.add(yr((H,at)=>({p:ot(-1+2*H/24,vt(-1+2*H/24,at/6),.004*Math.sin(Math.PI*at/6))}),24,6,(H,at,P)=>[H,0,P]),"lens");let St=[];for(let H=0;H<=14;H++)St.push(ot(-1.02+2.04*H/14,vt(-1.02+2.04*H/14,1.04),.002));for(let H=14;H>=0;H--)St.push(ot(-1.02+2.04*H/14,vt(-1.02+2.04*H/14,-.04),.002));U.add(ut(St,.0085,80),"matte",v),U.add(yr((H,at)=>({p:J(st-.06+(2*Math.PI-2*st+.12)*H/36,.17-.25*at/4,.004)}),36,4,(H,at,P)=>[H,0,P]),"matte",y),U.add(yr((H,at)=>({p:J(st-.06+(2*Math.PI-2*st+.12)*H/36,.1-.11*at/2,.0055)}),36,2,(H,at,P)=>[H,0,P]),"matte",v);let it=(H,at,P,j)=>yr((ht,pt)=>{let gt=ht/10,Tt=pt/4,Gt=Math.sin(Math.PI*Math.min(1,Math.max(0,.12+gt*.76)))**.5;return{p:J(H+(at-H)*gt,(P+j)/2+(j-P)*(Tt-.5)*Gt,.0025)}},10,4,(ht,pt,gt)=>[ht,0,gt]);U.add(it(-.27,.27,-.56,-.82),"matte",y);for(let H of[-.03,-.01,.01,.03]){let at=J(H*4,-.69,.004);U.add(En(.004,.03,.006).translate(at.x,at.y,at.z),"metal",m)}for(let H of Hn)U.add(it(H*.5,H*.86,-.5,-.64),"matte",y),U.add(it(H*.52,H*.8,-.7,-.8),"matte",y);let nt=[-1,-.86,-.6,-.3,0,.3,.6,.86,1].map(H=>{let at=H*H,P=Math.abs(H)>.9?.012:0,j=J(H*1.28,.62-.27*at,.006),ht=Math.abs(H)===.3?.003:0;return[j,G(H*.108,.146-.034*at-P+ht,.16-.03*at),G(H*.1,.152-.034*at-P+ht,.225-.025*at),G(H*.082,.138-.026*at-P*.6,.288-.035*at)]});U.add(Qe(nt[0].map((H,at)=>nt.map(P=>P[at])),Cs,{nu:24,nv:14,t:.005,rect:[.25,.195,.75,.005]}),"helmet");for(let H of Hn){let at=J(H*1.32,.33,.008),P=J(H*1.32,.33,.015);U.add(Te(at,P,.011,.009,12),"metal",m)}}),Ee=Hn.map(U=>({k:U,thigh:te(J=>{J.add(Se([[0,-.56,0,.06,.06],[0,-.45,0,.092,.098],[0,-.1,.004,.086,.094],[0,.3,0,.068,.074],[0,.5,0,.062,.07],[0,.57,0,.03,.04]],{seg:24,steps:28}),"suit",(st,C,mt)=>st*U<-.03||mt<-.05&&C>-.25||C>.1&&mt>.02?.055:1),J.add(Qe([.058,.072,.058].map((st,C)=>[.47,.3,.12].map(mt=>G((C-1)*.05,mt,st+(.47-mt)*.03))),G(0,0,1),{nu:8,nv:6}),"matte",y),J.add(Qe([[G(U*.07,.3,.035),G(U*.086,-.05,.045),G(U*.091,-.38,.04)],[G(U*.073,.3,0),G(U*.092,-.05,0),G(U*.097,-.38,0)],[G(U*.07,.3,-.03),G(U*.086,-.05,-.04),G(U*.092,-.38,-.03)]],G(U,0,0),{nu:8,nv:6}),"jersey")}),shin:te(J=>{J.add(Se([[0,-.55,0,.044,.052],[0,-.35,0,.046,.054],[0,-.05,-.012,.06,.068],[0,.2,-.01,.066,.072],[0,.22,-.01,.058,.064]],{n:2.6,seg:14,steps:12}),"matte",y),J.add(Se([[0,.16,-.004,.058,.062],[0,.3,0,.064,.068],[0,.46,.006,.066,.072],[0,.55,0,.045,.05]],{seg:14,steps:8}),"suit"),J.add(Qe([[G(-.05,.5,.058),G(-.052,.3,.055)],[G(0,.52,.078),G(0,.28,.076)],[G(.05,.5,.058),G(.052,.3,.055)]],G(0,0,1),{nu:6,nv:6}),"matte",y),J.add(Qe([[G(-.045,.16,.04),G(-.035,-.1,.035),G(-.025,-.4,.035)],[G(0,.19,.066),G(0,-.1,.061),G(0,-.42,.058)],[G(.045,.16,.04),G(.035,-.1,.035),G(.025,-.4,.035)]],G(0,0,1),{nu:8,nv:6}),"matte",v);for(let st of[-.3,-.12,.06])J.add(En(.02,.035,.07).translate(U*(.052+(st+.3)*.03),st,-.004),"metal",m)}),foot:te(J=>{J.add(Se([[0,.012,-.095,.03,.035],[0,.012,-.075,.04,.052],[0,.018,0,.044,.06],[0,-.004,.08,.046,.042],[0,-.014,.15,.044,.032],[0,-.02,.185,.028,.02]],{n:2.8,seg:14,steps:14}),"matte",y),J.add(Se([[0,-.046,-.1,.034,.01],[0,-.046,0,.044,.011],[0,-.044,.12,.05,.01],[0,-.038,.19,.03,.008]],{n:4,seg:10,steps:10}),"matte",v),J.add(En(.075,.022,.045).translate(0,.045,.06),"metal",m)}),arm:te(J=>{J.add(Se([[0,-.58,0,.035,.035],[0,-.47,0,.068,.068],[0,-.15,0,.062,.062],[0,.3,0,.052,.054],[0,.5,0,.05,.052],[0,.57,0,.025,.025]],{seg:20,steps:20}),"jersey",(st,C,mt)=>st*U<-.02?.06:1),J.add(Se([[0,.02,0,.0605,.0615],[0,.2,0,.0575,.0585]],{seg:12}),"suit")}),fore:te(J=>{J.add(Se([[0,-.57,0,.025,.025],[0,-.46,0,.052,.054],[0,-.1,0,.05,.05],[0,.3,0,.036,.036]],{seg:18,steps:18}),"jersey",(st,C,mt)=>C>-.12?.06:1),J.add(Se([[0,.24,0,.04,.04],[0,.5,0,.034,.034]],{seg:12}),"matte",y)}),hand:te(J=>{J.add(La(.045,.034,.042),"matte",y);for(let st=0;st<4;st++)J.add(La(.011,.026,.02,8,6).translate((st-1.5)*.021,-.012,.034),"matte",y);J.add(En(.06,.008,.04).translate(0,.031,-.004),"matte",v)})})),Je=(U,J,st,C)=>{let mt=U.distanceTo(J),Nt=Math.sqrt(Math.max(0,st*st-mt*mt/4));return U.clone().add(J).multiplyScalar(.5).addScaledVector(C,Nt)},ye=(U,J,st,C)=>{T.rotation.y=-st*.35;let mt=G(C*.12,1.36-J*.2,-.34-U*.2),Nt=G(C*.16,mt.y+.38-Math.abs(U)*.04,mt.z+.42-U*.08);ee.position.copy(mt),zt(be,mt,Nt),ee.rotation.x=.35,Ie.position.set(Nt.x,Nt.y+.2,Nt.z+.1),Ie.rotation.set(.1-U*.15,-st*.35,C*.15);for(let xt of Ee){let ct=G(mt.x+xt.k*.095,mt.y-.03,mt.z),Vt=G(xt.k*.19,.535,-.1),_t=Je(ct,Vt,.47,G(xt.k*.3,.2,.93).normalize());zt(xt.thigh,ct,_t),zt(xt.shin,Vt,_t),xt.foot.position.set(xt.k*.19,.502,-.085),xt.foot.rotation.y=xt.k*.12;let It=G(xt.k*ru.x,ru.y,ru.z).applyAxisAngle(Cs,T.rotation.y).applyMatrix4(mp),R=G(Nt.x+xt.k*.185,Nt.y-.025,Nt.z),E=Je(R,It,.32,G(xt.k*.9,.35,-.2).normalize());zt(xt.arm,R,E),zt(xt.fore,E,It),xt.hand.position.copy(It).y+=.008,xt.hand.rotation.set(-.2,T.rotation.y,0)}};if(ye(0,0,0,0),!t){ye(0,.3,0,0);for(let J of[N.g,S])nc([J],[J],st=>.55+.4*Math.min(1,Math.hypot(st.y-su.y,st.z-(J===S?su.z:dp.z))/.34)**3);let U=[N.g,S].map(J=>[J,J.parent]);for(let[J,st]of U)st.remove(J);nc([M],[M,b],op),nc([b],[M,b],lp);for(let[J,st]of U)st.add(J)}if(!t)for(let U of[...b.children,N.g,S]){let J=mt=>(mt.geometry.computeBoundingSphere(),mt.geometry.boundingSphere.radius),st=U.children.filter(mt=>mt.isMesh),C=Math.max(...st.map(J));for(let mt of st)mt.castShadow=J(mt)===C}return{bike:M,rider:b,pose:ye,dress:U=>{t||(d.body.color.set(U.body.color),o.draw(U.helmet.color,U.accent.color),d.suit.color.set(U.suit.color),d.jersey.color.set(U.suit.extra),a.draw({...r,num:U.num,accent:U.accent.color,body:U.body.color,jersey:U.suit.extra,suit2:U.suit.color}))},relight:(U,J,st)=>{for(let C of Object.values(d))C.envMap=U;c.uDirt.value.set(J).multiplyScalar(.7),c.uLight.value=st},mud(U){c.uMud.value=U},spin(U){N.g.rotation.x+=U,S.rotation.x+=U}}}function gp(i){let t,e,n,s,r,a,o,l,c,h,d=1,u=.2,m=()=>{if(n){n.resume();return}let v=window.AudioContext||window.webkitAudioContext;if(!v)return;n=new v,s=n.createGain(),s.gain.value=i.sfx?.5:0,s.connect(n.destination),r=n.createGain(),r.gain.value=.5,r.connect(n.destination),c=n.createBiquadFilter(),c.type="lowpass",c.Q.value=3,l=n.createGain(),l.gain.value=0,c.connect(l).connect(s),a=n.createOscillator(),a.type="sawtooth",o=n.createOscillator(),o.type="square";let w=n.createGain();w.gain.value=.45,a.connect(c),o.connect(w).connect(c),a.start(),o.start(),h=n.createBuffer(1,n.sampleRate,n.sampleRate);let M=h.getChannelData(0);for(let _=0;_<M.length;_++)M[_]=Math.random()*2-1;let b=n.createBufferSource();b.buffer=h,b.loop=!0,e=n.createBiquadFilter(),e.type="bandpass",t=n.createGain(),t.gain.value=0,b.connect(e).connect(t).connect(s),b.start()},g=(v,w,M)=>{if(!n)return;let b=n.createBufferSource(),_=n.createBiquadFilter(),f=n.createGain(),S=n.currentTime;b.buffer=h,_.type="lowpass",_.frequency.value=v,f.gain.setValueAtTime(M,S),f.gain.exponentialRampToValueAtTime(.001,S+w),b.connect(_).connect(f).connect(s),b.start(S,Math.random()*.4,w)},y=(v,w=.12,M=.25,b=0)=>{if(!n)return;let _=n.createOscillator(),f=n.createGain(),S=n.currentTime+b;_.type="triangle",_.frequency.value=v,f.gain.setValueAtTime(M,S),f.gain.exponentialRampToValueAtTime(.001,S+w),_.connect(f).connect(s),_.start(S),_.stop(S+w)},x=(v,w,M)=>{let b=n.createBufferSource(),_=n.createBiquadFilter(),f=n.createGain(),S=n.currentTime;b.buffer=h,_.type="bandpass",_.frequency.value=v,_.Q.value=1.2,f.gain.setValueAtTime(M,S),f.gain.exponentialRampToValueAtTime(.001,S+w),b.connect(_).connect(f).connect(r),b.start(S,Math.random()*.4,w+.02)},p=(v,w,M,b,_,f=0,S=5e3)=>{let L=n.createOscillator(),T=n.createBiquadFilter(),N=n.createGain(),D=n.currentTime+f;L.type=v,L.frequency.setValueAtTime(w,D),L.frequency.exponentialRampToValueAtTime(M,D+b*.7),T.type="lowpass",T.frequency.value=S,N.gain.setValueAtTime(.001,D),N.gain.exponentialRampToValueAtTime(_,D+.006),N.gain.exponentialRampToValueAtTime(.001,D+b),L.connect(T).connect(N).connect(r),L.start(D),L.stop(D+b+.02)};return{start:m,beep:y,apply(){n&&(s.gain.value=i.sfx?.5:0)},ui(v){if(i.ui&&!(v==="over"&&!n)&&(m(),!!n)){if(v==="over")x(3200,.018,.05);else if(v==="tap")x(2100,.03,.3),p("square",190,120,.045,.16);else if(v==="back")x(1300,.03,.28),p("square",150,80,.06,.16);else if(v==="pick")x(4200,.09,.16),p("triangle",520,780,.07,.16,.015);else if(v==="on")p("triangle",420,420,.05,.2),p("triangle",640,640,.08,.2,.055);else if(v==="off")p("triangle",520,520,.05,.2),p("triangle",330,330,.08,.2,.055);else if(v==="lock")p("square",110,95,.07,.2),p("square",110,90,.1,.2,.1);else if(v==="done")p("triangle",523,523,.09,.2),p("triangle",659,659,.09,.2,.07),p("triangle",988,988,.2,.2,.14);else if(v==="go"){x(900,.05,.4);for(let[w,M,b]of[[0,210,.22],[.17,290,.3]])p("sawtooth",70,M,.15,b,w,1300),p("square",35,M/2,.15,b*.6,w,900)}}},engine(v,w,M){if(!n)return;let b=n.currentTime;if(t.gain.setTargetAtTime(w&&!v.down?Math.min(.35,(v.speed/38)**2*.3):0,b,.1),e.frequency.setTargetAtTime(300+v.speed*30,b,.1),!w||v.down>0){l.gain.setTargetAtTime(w?.03:0,b,.08);return}let _=v.speed;d=_<10?1:_<18?2:_<26?3:4;let f=[0,0,7,14,21][d],S=[0,11,19,27,40][d],L=v.grounded?.35+.6*(_-f)/(S-f):1.02;u+=(L-u)*(1-Math.exp(-9*M));let T=48+u*105+(v.boosting?22:0);a.frequency.setTargetAtTime(T,b,.02),o.frequency.setTargetAtTime(T/2,b,.02),c.frequency.setTargetAtTime(500+u*1500+(v.boosting?1400:0),b,.04),l.gain.setTargetAtTime(v.braking?.06:.13,b,.05)},land(v,w){g(v==="rough"?420:260,.22,Math.min(.9,.25+w*.04)),v==="perfect"&&(y(660,.12,.2),y(990,.2,.2,.07))},crash(){g(900,.6,.9),g(200,.8,.9)}}}function rc(i,{air:t=!0,turbo:e=!1,flip:n=!1}={}){let s=i.track,r=Math.min(s.L,i.s+7+i.speed*.35),a=s.pos(r,s.line(r)),o=Gn(Math.atan2(a.x-i.x,a.z-i.z)-i.yaw),l={steer:i.grounded?Math.max(-1,Math.min(1,-o*5)):0,up:!1,down:!1};if(i.grounded){let c=Math.abs(s.curv(i.s+6));l.down=c>.022&&i.speed>26.5&&Math.abs(l.steer)>.35,l.up=e&&!l.down&&i.turbo>.05&&Math.abs(s.curv(i.s+25))<.005&&!i.off}else if(t&&!i.down){let c=i.predict(),h=Gn(c.pitch-i.pitch-i.pitchVel*.16);n&&c.t+i.airT>1.5&&i.rot<4.6&&(h=1),l.up=h<-.05,l.down=h>.05}return l}var xp="mx-avisos",Qv={drift:1,land:2,turbo:1,flip:1};function _p(i,t,e=!0){let n={on:!0,n:{}};try{n={...n,...JSON.parse(localStorage.getItem(xp))}}catch{}let s=()=>{if(e)try{localStorage.setItem(xp,JSON.stringify(n))}catch{}},r=d=>(n.n[d]||0)>=Qv[d],a=(d,u=1)=>{r(d)||(n.n[d]=(n.n[d]||0)+u,r(d)&&s())},o="",l=0,c=(d,u=[],m="")=>{if(d!==o){o=d,d&&i.replaceChildren(...u.map(g=>{if(g[0]!=="[")return g;let y=document.createElement("kbd");return y.textContent=g.slice(1,-1),y})),i.classList.toggle("on",!!d);for(let g of t.children)g.classList.toggle("tip",g.dataset.k===m)}};function h(d,u){let m=document.body.classList.contains("touch"),g=m?"[DERRAPE]":"[\u2193]",y=m?"[TURBO]":"[\u2191]";if(d.down>0)return null;if(d.off&&d.grounded)return["off",["Rozas la valla: as\xED vas m\xE1s lento"]];if(d.soil&&d.grounded)return[d.soil.kind,[d.soil.hint]];if(!d.grounded){let x=u?d.airT+u.t:0;if(x>.85&&!r("land")){let p=Math.atan2(Math.sin(u.pitch-d.pitch),Math.cos(u.pitch-d.pitch));return Math.abs(p)<.18?["ok",["\xA1As\xED! Aguanta hasta caer"]]:p<0?["fwd",[y," para bajar el morro"],"up"]:["back",[g," para subir el morro"],"down"]}return x>1.5&&r("land")&&r("drift")&&!r("flip")?["flip",["Mant\xE9n ",g," para hacer un mortal"],"down"]:null}if(!r("drift")&&d.speed>14)for(let x=d.s;x<d.s+26;x+=6){let p=d.track.curv(x);if(Math.abs(p)<.02)continue;let v=p<0;return["drift"+v,["Curva: ",m?v?"[\u203A]":"[\u2039]":v?"[\u2192]":"[\u2190]"," y mant\xE9n ",g," para derrapar"],"down"]}return!r("turbo")&&d.turbo>.35&&d.speed>15?["turbo",["Mant\xE9n ",y," para usar el turbo"],"up"]:null}return{get on(){return n.on},toggle(){n={on:!n.on,n:{}},s(),c("")},clear(){l=0,c("")},event(d){d.type==="drift"&&d.t>.5&&a("drift"),d.type==="land"&&(d.q==="perfect"&&a("land"),d.flips&&a("flip"))},update(d,u,m){if(!n.on)return;d.boosting&&a("turbo",m);let g=h(d,u);l-=m,g?(l=.35,c(...g)):l<=0&&c("")}}}var Da=15,ou=i=>[i.x,i.y,i.z,i.yaw+i.whip*.9,i.pitch,i.lean+i.whip*.6,i.s].map(t=>Math.round(t*100)/100),ty=[["Bronce",.86,{air:!1},14715466],["Plata",.88,{},15134450],["Oro",.96,{turbo:!0},16764741]];function vp(i){return ty.map(([t,e,n,s])=>{let r=new vr(i,e),a=[],o=0;for(;r.s<i.finish&&o<200;)r.step(rc(r,n)),r.events.length=0,o+=ns,a.length<=o*Da&&a.push(ou(r));return{name:t,color:s,time:o,ghost:a,crashes:r.crashes}})}var ey={perfect:1.5,good:1,rough:.5};function ny(i){return i.flips>1?i.whip?["Doble mortal con whip",1200]:["Doble mortal",900]:i.flips?i.whip?["Mortal con whip",600]:[i.back?"Mortal atr\xE1s":"Mortal adelante",350]:i.whip2?["Latigazo doble",250]:i.whip?["Whip",100]:null}function yp(){let i={};return{total:0,reset(){i={},this.total=0},land(t){let e=ny(t);if(!e)return null;let[n,s]=e,r=i[n]||0;i[n]=r+1;let a=Math.round(s*ey[t.q]*.5**r/10)*10;return this.total+=a,{name:n,pts:a,repeated:r>0}}}}var iy=["","bronce","plata","oro"],ac=i=>i.map(([t,e,n,s,r])=>({id:t,name:e,color:n,need:s,extra:r})),Na={body:ac([["naranja","Naranja",15750152],["rojo","Rojo",12850716],["amarillo","Amarillo",15906565],["blanco","Blanco",14605266],["turquesa","Turquesa",957587],["azul","Azul",1525448,[1,1]],["negro","Negro",2040360,[1,2]],["verde","Verde",4168732,[2,1]],["rosa","Rosa",14688124,[2,2]],["oro","Dorado",14258703,[3,2]]]),accent:ac([["turquesa","Turquesa",1029028],["amarillo","Amarillo",16761370],["rojo","Rojo",14163494],["blanco","Blanco",15855332],["azul","Azul",2778096],["naranja","Naranja",16734751,[1,1]],["lima","Lima",11853850,[1,2]],["rosa","Rosa",16727450,[1,3]],["morado","Morado",8009174,[2,2]],["oro","Dorado",14721050,[3,1]]]),helmet:ac([["naranja","Naranja",15750152],["rojo","Rojo",12850716],["amarillo","Amarillo",15906565],["azul","Azul",1525448],["gris","Gris",7173248],["blanco","Blanco",14605266,[1,1]],["negro","Negro",2040360,[1,2]],["rosa","Rosa",14688124,[1,3]],["verde","Verde",4168732,[2,1]],["oro","Dorado",14258703,[3,1]]]),suit:ac([["claro","Claro",14605266,null,15750152],["marino","Marino",1846360,null,15906565],["gris","Gris",7173248,null,12850716],["tierra","Tierra",7029032,null,15189134],["turquesa","Turquesa",951164,null,14605266],["bosque","Bosque",2510892,[1,1],11847730],["noche","Negro",2501171,[1,2],1226922],["rosa","Rosa",12852588,[2,1],2501171],["rojo","Rojo",11542323,[2,2],14605266],["campeon","Campe\xF3n",14605266,[3,4],14258703]])},oc=[{id:"moto",label:"Moto",parts:[["body","Pl\xE1sticos"],["accent","Gr\xE1ficos"]]},{id:"piloto",label:"Piloto",parts:[["helmet","Casco"],["suit","Traje"]]},{id:"dorsal",label:"Dorsal",parts:[]}],lc=(i,t)=>!i.need||Object.values(t).filter(e=>e>=i.need[0]).length>=i.need[1];function lu([i,t],e){let n=iy[i];return`${n[0].toUpperCase()+n.slice(1)} en ${t===1?"una pista":t>=e?`las ${e} pistas`:`${t} pistas`}`}var Ua=i=>(i=Math.floor(Number(i)),i>=1&&i<=99?i:7);function Is(i,t=null){let e={num:Ua(i?.num)};for(let[n,s]of Object.entries(Na))e[n]=s.find(r=>r.id===i?.[n]&&(!t||lc(r,t)))||s[0];return e}var Mp=i=>({num:i.num,...Object.fromEntries(Object.keys(Na).map(t=>[t,i[t].id]))}),Sp=()=>Object.entries(Na).flatMap(([i,t])=>t.filter(e=>e.need).map(e=>({key:`${i}-${e.id}`,opt:e})));var Mi=(i,t=null)=>{try{return JSON.parse(localStorage.getItem(i))??t}catch{return t}},Bi=(i,t)=>{try{localStorage.setItem(i,JSON.stringify(t))}catch{}},Ln=i=>`${i.id}-v${i.v}`,cc=i=>"mx-"+Ln(i),sy=()=>{try{return new Intl.Locale(navigator.language).region||"ES"}catch{return"ES"}},Ps=i=>String(i??"").normalize("NFC").replace(/[^\p{L}\p{N} ._-]/gu,"").replace(/\s+/g," ").trim().slice(0,16),ry={sfx:localStorage.getItem("mx-sonido")!=="no",ui:!0,buzz:!0,ghost:!0,quality:"auto"},yt={nick:"",pais:sy(),changed:0,...Mi("mx-piloto",{}),look:Mi("mx-garaje",{}),medals:Mi("mx-medallas",{}),seen:Mi("mx-vistos",[]),set:{...ry,...Mi("mx-ajustes",{})},onchange(){},saveProfile(i=Date.now()){this.changed=i,Bi("mx-piloto",{nick:this.nick,pais:this.pais,changed:i}),Bi("mx-garaje",this.look),Bi("mx-medallas",this.medals),this.onchange()},saveSettings(){Bi("mx-ajustes",this.set)},get fixed(){return Object.fromEntries(_i.map(i=>[i.id,this.medals[i.id]||0]))},best:i=>Mi(cc(i)),setBest:(i,t)=>Bi(cc(i),t),style:i=>Mi(cc(i)+"-estilo",0),setStyle:(i,t)=>Bi(cc(i)+"-estilo",t),wipe(){for(let i of Object.keys(localStorage))/^mx-(.+-v\d+(-estilo)?|piloto|garaje|medallas|vistos|cara)$/.test(i)&&localStorage.removeItem(i);Object.assign(this,{nick:"",changed:0,look:{},medals:{},seen:[]})}};for(let i of Object.keys(localStorage)){let t=i.match(/^mx-semana-(\d+)-/)?.[1];t&&t<Kh(Date.now())-1&&localStorage.removeItem(i)}var bp="AD AE AF AG AI AL AM AO AR AT AU AW AZ BA BB BD BE BF BG BH BI BJ BM BN BO BR BS BT BW BY BZ CA CD CF CG CH CI CL CM CN CO CR CU CV CW CY CZ DE DJ DK DM DO DZ EC EE EG ER ES ET FI FJ FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GT GU GW GY HK HN HR HT HU ID IE IL IM IN IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MG MH MK ML MM MN MO MQ MR MS MT MU MV MW MX MY MZ NA NC NE NG NI NL NO NP NR NZ OM PA PE PF PG PH PK PL PM PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SI SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TG TH TJ TL TM TN TO TR TT TV TW TZ UA UG US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW".split(" ");function Ep(){let i=t=>t;try{let t=new Intl.DisplayNames("es",{type:"region"});i=e=>t.of(e)||e}catch{}return bp.map(t=>[t,i(t)]).sort((t,e)=>t[1].localeCompare(e[1],"es"))}bp.includes(yt.pais)||(yt.pais="ES");var hc=500;function wp(i){let t=new qe;t.position.y=hc,t.visible=!1,i.add(t);let e=(h,d,u)=>{let m=document.createElement("canvas");m.width=h,m.height=d,u(m.getContext("2d"));let g=new Bn(m);return g.colorSpace=He,g.anisotropy=4,g},n=e(1024,1024,h=>{let d=h.createRadialGradient(512,512,40,512,512,512);d.addColorStop(0,"#8a5a3e"),d.addColorStop(.4,"#4c2c1c"),d.addColorStop(.8,"#22130c"),d.addColorStop(1,"#1d100a"),h.fillStyle=d,h.fillRect(0,0,1024,1024),h.fillStyle="#1d100a55";for(let u=0;u<1024;u+=26)for(let m of[-1,1])h.save(),h.translate(512,u),h.scale(m,1),h.beginPath(),h.moveTo(3,0),h.lineTo(24,-9),h.lineTo(24,3),h.lineTo(3,12),h.fill(),h.restore();h.strokeStyle="#ff5a1f",h.lineWidth=7,h.beginPath(),h.arc(512,512,226,0,7),h.stroke(),h.strokeStyle="#fff3df55",h.lineWidth=2,h.beginPath(),h.arc(512,512,240,0,7),h.stroke()}),s=new Re(new ia(6,64).rotateX(-Math.PI/2),new Ui({map:n,fog:!1}));s.receiveShadow=!0,t.add(s);let r=e(1024,256,h=>{let d=h.createLinearGradient(0,0,0,256);d.addColorStop(0,"#1d100a"),d.addColorStop(.55,"#6b2a10"),d.addColorStop(.86,"#3a1a0d"),d.addColorStop(1,"#1d100a"),h.fillStyle=d,h.fillRect(0,0,1024,256),h.fillStyle="#ff5a1f1c";for(let u=0;u<4;u++)for(let m=-2;m<14;m++){let g=u*256+m*13,y=256-m*24;for(let x of[0,46])h.beginPath(),h.moveTo(g+x,y),h.lineTo(g+x+34,y-8),h.lineTo(g+x+40,y+6),h.lineTo(g+x+6,y+14),h.fill()}}),a=new Re(new xn(9,6,9,48,1,!0).translate(0,4.4,0),new nn({map:r,side:Ye,fog:!1,toneMapped:!1}));r.wrapS=js,r.repeat.x=3,t.add(a);let o=new Ki(16773338,3.2),l=new Ki(16742972,2.4),c=new ys(14674431,8013094,1.5);return o.position.set(3,6,4),l.position.set(-4,3,-4),o.castShadow=!0,o.shadow.mapSize.setScalar(1024),o.shadow.bias=-8e-4,o.shadow.normalBias=.02,Object.assign(o.shadow.camera,{left:-2.5,right:2.5,top:2.5,bottom:-2.5,near:1,far:16}),t.add(o,o.target,l,l.target,c),t}var ay={apiKey:"",authDomain:"",projectId:"",appId:""},Tp=globalThis.location,cu=Tp?.hostname==="localhost"&&new URLSearchParams(Tp.search).has("emulador"),hu=cu?{apiKey:"demo",authDomain:"localhost",projectId:"demo-juego",appId:"demo"}:ay;var oy="https://www.gstatic.com/firebasejs/13.5.1/firebase-",is,fe,zi,_n,Ap=null,du=0,uc=!1,Fa=new Map,uu=i=>fe.collection(_n,"marcas",i,"tiempos"),Cp=i=>{for(let t of Fa.keys())t.startsWith(i+"|")&&Fa.delete(t)},Oa=i=>Math.round(i*1e3),ge={on:!!hu.apiKey,user:null,busy:!1,onuser(){},boot(){return Ap||=(async()=>{let[i,t,e]=await Promise.all(["app","auth","firestore-lite"].map(s=>import(`${oy}${s}.js`)));is=t,fe=e;let n=i.initializeApp(hu);zi=is.getAuth(n),zi.languageCode="es",_n=fe.getFirestore(n),cu&&(is.connectAuthEmulator(zi,"http://127.0.0.1:9099",{disableWarnings:!0}),fe.connectFirestoreEmulator(_n,"127.0.0.1",8080)),await zi.authStateReady(),await Rp(zi.currentUser)})().catch(i=>{throw Ap=null,i})},async signIn(){await this.boot();let i=new is.GoogleAuthProvider;i.setCustomParameters({prompt:"select_account"}),await Rp((await is.signInWithPopup(zi,i)).user)},async signOut(){await pu(),await is.signOut(zi),localStorage.removeItem("mx-nube"),this.user=null,this.onuser()},async erase(){let i=this.user.uid,t=await fe.getDoc(fe.doc(_n,"jugadores",i)),e=fe.writeBatch(_n);for(let n of Object.keys(t.data()?.tiempos||{}))e.delete(fe.doc(_n,"marcas",n,"tiempos",i)),e.delete(fe.doc(_n,"marcas",n,"fantasmas",i));e.delete(fe.doc(_n,"jugadores",i)),await e.commit();try{await is.deleteUser(zi.currentUser)}catch{await is.signOut(zi)}localStorage.removeItem("mx-nube"),localStorage.removeItem("mx-cuenta"),Fa.clear(),this.user=null,yt.wipe(),this.onuser()},async best(i,t=""){let e=`${i}|${t}`,n=Fa.get(e);if(n&&Date.now()-n.at<6e4)return n.rows;await this.boot();let s=t?[fe.where("orden",">=",t),fe.where("orden","<",t+":"),fe.orderBy("orden")]:[fe.orderBy("ms")],r=(await fe.getDocs(fe.query(uu(i),...s,fe.limit(50)))).docs.map(a=>({...a.data(),uid:a.id,me:a.id===this.user?.uid}));return Fa.set(e,{at:Date.now(),rows:r}),r},async place(i,t){await this.boot();let[e,n]=await Promise.all([fe.getCount(fe.query(uu(i),fe.where("ms","<",Oa(t)))),fe.getCount(fe.query(uu(i)))]);return{pos:e.data().count+1,total:n.data().count}},async ghost(i,t){return await this.boot(),Ip(i,t)},async send(i,t){if(!this.user)return;let e=Ln(i),n=this.user.uid,s=fe.writeBatch(_n);s.set(fe.doc(_n,"marcas",e,"tiempos",n),Pp(t)),s.set(fe.doc(_n,"marcas",e,"fantasmas",n),{pasos:JSON.stringify(t.ghost)}),await s.commit(),Cp(e)}};async function Ip(i,t){let e=JSON.parse((await fe.getDoc(fe.doc(_n,"marcas",i,"fantasmas",t))).data()?.pasos||"null");return Array.isArray(e)&&e.length>9&&e.every(n=>Array.isArray(n)&&n.length===7&&n.every(Number.isFinite))?e:null}var Pp=i=>{let t=Oa(i.time),e=yt.pais;return{nick:Ps(yt.nick)||"Piloto",pais:e,ms:t,orden:e+(1e6+t),aspecto:Mp(Is(yt.look,yt.fixed)),fecha:fe.serverTimestamp()}},fu=()=>[..._i,_r()],ly=()=>{let i={},t={};for(let e of fu()){let n=yt.best(e),s=yt.style(e);n&&(i[Ln(e)]=Oa(n.time)),s&&(t[Ln(e)]=s)}return{nick:Ps(yt.nick),pais:yt.pais,aspecto:yt.look,medallas:yt.medals,tiempos:i,estilos:t,cambio:yt.changed}};async function pu(){if(clearTimeout(du),!ge.user||uc)return;let i=ge.user.uid;await fe.setDoc(fe.doc(_n,"jugadores",i),ly(),{merge:!0});let t=JSON.stringify([yt.nick,yt.pais,yt.look]);if(localStorage.getItem("mx-cara")!==t){for(let e of fu()){let n=yt.best(e);n&&(await fe.setDoc(fe.doc(_n,"marcas",Ln(e),"tiempos",i),Pp(n)),Cp(Ln(e)))}localStorage.setItem("mx-cara",t)}}async function Rp(i){if(!i){ge.user=null;return}if(ge.user?.uid===i.uid)return;let t=localStorage.getItem("mx-cuenta");t&&t!==i.uid&&yt.wipe(),localStorage.setItem("mx-cuenta",i.uid),localStorage.setItem("mx-nube","1"),ge.user={uid:i.uid,email:i.email},uc=!0;try{let e=(await fe.getDoc(fe.doc(_n,"jugadores",i.uid))).data();if(e){for(let[s,r]of Object.entries(e.medallas||{}))yt.medals[s]=Math.max(yt.medals[s]||0,r);let n=(e.cambio||0)>yt.changed;n&&(yt.nick=Ps(e.nick),yt.pais=e.pais||yt.pais,yt.look=e.aspecto||{}),yt.saveProfile(n?e.cambio:yt.changed)}for(let n of fu()){let s=Ln(n),r=yt.best(n),a=e?.tiempos?.[s];if(a&&(!r||a<Oa(r.time))){let o=await Ip(s,i.uid);o&&yt.setBest(n,{time:a/1e3,ghost:o})}else r&&(!a||Oa(r.time)<a)&&await ge.send(n,r);(e?.estilos?.[s]||0)>yt.style(n)&&yt.setStyle(n,e.estilos[s])}}finally{uc=!1}await pu(),ge.onuser()}yt.onchange=()=>{!ge.user||uc||(clearTimeout(du),du=setTimeout(()=>pu().catch(()=>{}),1500))};var Lp=()=>{ge.on&&localStorage.getItem("mx-nube")&&ge.boot().catch(()=>{})};var jt=i=>document.getElementById(i),ki=i=>`${i/60|0}:${(i%60).toFixed(2).padStart(5,"0")}`,Np=["","Bronce","Plata","Oro"],xu=i=>"#"+i.toString(16).padStart(6,"0");function se(i,t={},...e){let n=document.createElement(i);for(let[s,r]of Object.entries(t))r==null||r===!1||(s==="on"?n.addEventListener("click",r):s in n&&s!=="style"?n[s]=r:n.setAttribute(s,r===!0?"":r));return n.append(...e.filter(s=>s!=null&&s!==!1)),n}var _u=i=>{let t=document.createElement("template");return t.innerHTML=i,t.content.firstChild};function cy(i){let t=ec[i],e=r=>xu(t[r]),n="g-"+i,s=(r,a,o)=>t.tree==="palmera"?`<path d="M${r} ${a}l${2*o}-${16*o}" stroke="${e("trunk")}" stroke-width="${2*o}"/><path fill="${e("leaf")}" d="M${r+2*o} ${a-16*o}l${-9*o} ${3*o}l${7*o}-${6*o}l${2*o} ${1*o}l${8*o}-${2*o}l${3*o} ${6*o}z"/>`:t.tree==="abeto"?`<path fill="${e("leaf")}" d="M${r} ${a}l${6*o}-${13*o}l${6*o} ${13*o}z"/><path fill="${e("leaf2")}" d="M${r+1.5*o} ${a-7*o}l${4.5*o}-${11*o}l${4.5*o} ${11*o}z"/>`:`<path d="M${r+6*o} ${a}v-${10*o}" stroke="${e("trunk")}" stroke-width="${1.6*o}"/><path fill="${e("leaf")}" d="M${r-2*o} ${a-8*o}l${3*o}-${5*o}h${10*o}l${3*o} ${5*o}z"/><path fill="${e("leaf2")}" d="M${r+3*o} ${a-13*o}l${2*o}-${3*o}h${5*o}l${2*o} ${3*o}z"/>`;return _u(`<svg class="scene" viewBox="0 0 120 60" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${n}" x2="0" y2="1"><stop stop-color="${e("top")}"/><stop offset=".45" stop-color="${e("mid")}"/><stop offset=".62" stop-color="${e("haze")}"/></linearGradient></defs>
    <rect width="120" height="60" fill="url(#${n})"/><circle cx="26" cy="13" r="${t.night?5:7}" fill="${t.night?"#e8ecff":"#fff3cf"}"/>
    <path fill="${e("rock2")}" d="M0 36L18 24L34 33L52 20L74 35L92 25L120 37V60H0z"/><path fill="${e("rock")}" d="M52 20L74 35L48 36zM18 24L34 33L10 36z"/>
    ${t.sea?`<path fill="${e("sea")}" d="M0 32H62L40 41L0 45z"/>`:""}<path fill="${e("grass")}" d="M0 ${t.sea?43:37}L46 34L120 36V60H0z"/><path fill="${e("grass2")}" d="M70 35L120 36V46z"/>
    ${s(8,42,1)}${s(94,43,1.15)}${s(78,38,.7)}
    <path fill="${e("dirt")}" d="M30 60L50 47L58 38L66 38L72 47L96 60z"/><path fill="${e("dirtL")}" d="M50 47L56 40L68 40L72 47z"/><path fill="${e("dirtD")}" d="M50 60L58 47h4L60 60z"/></svg>`)}var mu=new Map;function hy(i){if(!mu.has(i.id)){let t=Ia(i),e=[];for(let c=0;c<t.n;c+=9)e.push([-t.X[c],-t.Z[c]]);let n=c=>Math.max(...e.map(h=>h[c]))-Math.min(...e.map(h=>h[c]));n(1)>n(0)&&(e=e.map(([c,h])=>[-h,c]));let s=Math.min(64/n(0),40/n(1)),r=Math.min(...e.map(c=>c[0])),a=Math.min(...e.map(c=>c[1])),o=6+(64-n(0)*s)/2,l=6+(40-n(1)*s)/2;e=e.map(([c,h])=>[(o+(c-r)*s).toFixed(1),(l+(h-a)*s).toFixed(1)]),mu.set(i.id,`<svg class="plan" viewBox="0 0 76 52" aria-hidden="true"><polyline points="${e.map(c=>c.join()).join(" ")}"/><circle cx="${e[0][0]}" cy="${e[0][1]}" r="3.4"/><rect x="${e.at(-1)[0]-3}" y="${e.at(-1)[1]-3}" width="6" height="6"/></svg>`)}return _u(mu.get(i.id))}var gu=new Map,vu=i=>(gu.has(i.id)||gu.set(i.id,vp(Ia(i))),gu.get(i.id)),uy={Oro:{num:1,body:"oro",accent:"blanco",helmet:"oro",suit:"campeon"},Plata:{num:2,body:"blanco",accent:"azul",helmet:"gris",suit:"gris"},Bronce:{num:3,body:"naranja",accent:"amarillo",helmet:"naranja",suit:"tierra"}},Dp=i=>i?se("i",{className:"medal m"+i,title:Np[i]}):null,dy=i=>se("span",{className:"cc"},/^[A-Z]{2}$/.test(i)?i:"\xB7\xB7");function Up(i){let{audio:t}=i,e="",n="moto",s="mundo",r=null,a=null,o=0,l=_=>{if(_!==e){e=_;for(let f of jt("menu").querySelectorAll("section"))f.hidden=f.id!==_;jt("menu").hidden=!_,jt("hud").hidden=!!_&&_!=="paused",i.studio(_==="garage"||_==="ranking"),_!=="garage"&&_!=="ranking"&&i.dress(),_==="home"&&d(),_==="garage"&&u(),_==="ranking"&&(r=i.pista,y()),_==="pilot"&&w()}},c=()=>Sp().filter(_=>lc(_.opt,yt.fixed)&&!yt.seen.includes(_.key));function h(_,f){let S=yt.best(_),L=_.id===i.pista.id,T=S?ki(S.time):"Sin tiempo";return se("button",{className:f?"track big":"track","aria-pressed":String(L),"data-s":"pick",on:()=>i.select(_)},cy(_.theme),se("span",{className:"name"},se("b",{},_.name),se("small",{},Dp(yt.medals[_.id]),T)),hy(_))}function d(){let _=_r();jt("who").querySelector("b").textContent=yt.nick||"Tu nick",jt("who").querySelector("small").textContent=ge.user?"Conectado":yt.pais;for(let I of document.querySelectorAll(".plate"))I.textContent=Ua(yt.look.num);let f=np(_.week)-Date.now(),S=Math.floor(f/864e5),L=Math.floor(f/36e5)%24;jt("until").textContent=S?`Quedan ${S} ${S===1?"d\xEDa":"d\xEDas"} y ${L} h`:`Quedan ${L} h y ${Math.floor(f/6e4)%60} min`,jt("week").replaceChildren(h(_,!0)),jt("tracks").replaceChildren(..._i.map(I=>h(I)));let T=yt.best(i.pista),N=i.next();jt("best").replaceChildren(se("small",{},"Tu tiempo"),se("b",{},T?ki(T.time):"\u2013:\u2013\u2013.\u2013\u2013")),jt("rival").replaceChildren(se("small",{},N.own?"Rival: tu r\xE9cord":`Rival: ${N.name.toLowerCase()}`),se("b",{},ki(N.time)));let D=c().length;jt("fresh").hidden=!D,jt("fresh").textContent=D}function u(){jt("gtabs").replaceChildren(...oc.map(T=>se("button",{"aria-pressed":String(T.id===n),on:()=>{n=T.id,u()}},T.label)));let _=Is(yt.look,yt.fixed),f=new Set(c().map(T=>T.key)),S=T=>{jt("what").textContent=T};i.dress(),S("");let L=()=>{yt.saveProfile(),u()};if(n==="dorsal"){let T=D=>{yt.look.num=Ua(D),L()},N=D=>(_.num-1+D+99)%99+1;jt("parts").replaceChildren(se("div",{id:"num"},se("button",{className:"icon","aria-label":"Menos",on:()=>T(N(-1))},"\u2212"),se("span",{className:"plate"},String(_.num)),se("button",{className:"icon","aria-label":"M\xE1s",on:()=>T(N(1))},"+")),se("div",{id:"nums"},...[1,7,13,21,27,46,69,77,88,99].map(D=>se("button",{"aria-pressed":String(D===_.num),"data-s":"pick",on:()=>T(D)},String(D)))))}else{jt("parts").replaceChildren(...oc.find(D=>D.id===n).parts.map(([D,I])=>se("fieldset",{},se("legend",{},I,se("small",{},_[D].name)),...Na[D].map(O=>{let V=lc(O,yt.fixed),Q=se("button",{className:V?"":"locked","aria-label":V?O.name:`${O.name}, bloqueado: ${lu(O.need,_i.length)}`,"aria-pressed":String(O===_[D]),"data-s":V?"pick":"lock",on:()=>{if(V){yt.look[D]=O.id,L();return}i.dress({..._,[D]:O}),S(`${O.name}: se consigue con ${lu(O.need,_i.length).toLowerCase()}`)}});return Q.style.setProperty("--c",xu(O.color)),O.extra!=null&&Q.style.setProperty("--e",xu(O.extra)),f.has(`${D}-${O.id}`)&&Q.append(se("em",{},"Nuevo")),Q}))));let T=oc.find(D=>D.id===n).parts.map(D=>D[0]),N=[...f].filter(D=>T.some(I=>D.startsWith(I+"-")));N.length&&(yt.seen.push(...N),localStorage.setItem("mx-vistos",JSON.stringify(yt.seen)))}}let m=_=>{let f=yt.best(_),S=vu(_).map(L=>({nick:L.name,time:L.time,ghost:L.ghost,color:L.color,look:uy[L.name],level:Np.indexOf(L.name)}));return f&&S.push({nick:yt.nick||"T\xFA",time:f.time,ghost:f.ghost,look:yt.look,me:!0,pais:yt.pais}),S.sort((L,T)=>L.time-T.time)};function g(_,f){a=_;for(let S of jt("rows").children)S.firstChild.setAttribute("aria-pressed",String(S===f));i.dress(Is(_.look)),jt("chase").hidden=!1,jt("chase").textContent=_.me?"Contra mi r\xE9cord":`Contra ${_.nick}`}async function y(){let _=r,f=++o,S=[_r(),..._i];ge.on||(s="rivales"),jt("rtabs").replaceChildren(...S.map(I=>se("button",{"aria-pressed":String(I.id===_.id),on:()=>{r=I,y()}},I.week?"Semana":I.name.replace(/^(La|El) /,"")))),jt("rscope").hidden=!ge.on,jt("rscope").replaceChildren(...[["mundo","Mundo"],["pais","Mi pa\xEDs"],["rivales","Rivales"]].map(([I,O])=>se("button",{"aria-pressed":String(I===s),on:()=>{s=I,y()}},O))),jt("rows").replaceChildren(),jt("chase").hidden=!0,a=null,jt("rnote").textContent="";let L,T=null;if(s==="rivales")L=m(_),jt("rnote").textContent=ge.on?"":"Compites contra los rivales del juego. El ranking mundial llegar\xE1 pronto.";else{jt("rnote").textContent="Cargando\u2026";try{let I=Ln(_),O=yt.best(_),V=s==="pais"?yt.pais:"";L=(await ge.best(I,V)).map(Q=>({...Q,nick:Ps(Q.nick)||"Piloto",time:Q.ms/1e3,look:Q.aspecto})),O&&!V&&!L.some(Q=>Q.me)&&(T={...await ge.place(I,O.time),time:O.time})}catch{f===o&&(jt("rnote").textContent="No hay conexi\xF3n con el ranking. Puedes seguir jugando.");return}if(f!==o)return;jt("rnote").textContent=L.length?T?ge.user?"":`Con ${ki(T.time)} ir\xEDas el ${T.pos}. Entra con Google en Piloto para aparecer.`:"":"Nadie ha corrido aqu\xED todav\xEDa. \xA1S\xE9 el primero!"}let N=L[0]?.time,D=L.map((I,O)=>{let V=se("li",{className:I.me?"me":""}),Q=se("button",{"data-s":"pick","aria-pressed":"false",on:()=>g(I,V)},se("span",{className:"pos"},String(O+1)),I.level?Dp(I.level):dy(I.pais),se("b",{},I.nick),se("span",{className:"t"},O?`+${(I.time-N).toFixed(2)}`:ki(I.time)));return V.append(Q),V});jt("rows").replaceChildren(...D),jt("rows").scrollTop=0,L.length&&g(L[0],D[0])}async function x(){let _=a,f=r;if(!_)return;let S=_.ghost;if(!S){jt("rnote").textContent="Buscando su carrera\u2026";try{S=await ge.ghost(Ln(f),_.uid)}catch{}if(e!=="ranking")return}if(!S){jt("rnote").textContent="No se ha podido cargar su carrera.",t.ui("lock");return}await i.select(f),i.play({name:_.nick,color:_.color??16764741,time:_.time,ghost:S,own:!!_.me,guest:!0})}let p=[["sfx","Motor y efectos"],["ui","Sonido de los botones"],["buzz","Vibraci\xF3n"],["hints","Avisos en carrera"],["ghost","Fantasma del rival"],["quality","Gr\xE1ficos"]],v={auto:"Autom\xE1ticos",alta:"Altos",baja:"Ligeros"};function w(){jt("nick").value=yt.nick,jt("pais").children.length||jt("pais").append(...Ep().map(([_,f])=>se("option",{value:_},f))),jt("pais").value=yt.pais;for(let _ of document.querySelectorAll(".plate"))_.textContent=Ua(yt.look.num);jt("set").replaceChildren(...p.map(([_,f])=>{if(_==="quality")return se("button",{"data-s":"pick",on:()=>{let L=Object.keys(v);yt.set.quality=L[(L.indexOf(yt.set.quality)+1)%3],yt.saveSettings(),i.quality(),w()}},f,se("b",{},v[yt.set.quality]));let S=_==="hints"?i.hints.on:yt.set[_];return se("button",{role:"switch","aria-checked":String(S),"data-s":"none",on:()=>{_==="hints"?i.hints.toggle():(yt.set[_]=!S,yt.saveSettings()),t.apply(),t.ui(S?"off":"on"),w()}},f,se("i"))})),M()}function M(_=""){let f=jt("account"),S=L=>se("p",{},L);if(!ge.on){f.replaceChildren(S("Tus tiempos se guardan en este dispositivo."));return}if(ge.user)f.replaceChildren(S(`Conectado con ${ge.user.email}. Tus tiempos y tu moto te siguen a cualquier dispositivo. En el ranking solo se ven tu nick, tu pa\xEDs y tu moto.`),se("div",{className:"links"},se("button",{"data-s":"back",on:()=>ge.signOut().catch(()=>M("No se ha podido salir. Prueba otra vez."))},"Cerrar sesi\xF3n"),se("button",{on:L=>{let T=L.currentTarget;if(!T.dataset.sure){T.dataset.sure=1,T.textContent="\xBFSeguro? Se borra todo";return}ge.erase().catch(()=>M("No se han podido borrar. Prueba otra vez."))}},"Borrar mis datos")),..._?[S(_)]:[]);else{ge.boot().catch(()=>{});let L=se("button",{className:"google",on:async()=>{L.disabled=!0;try{await ge.signIn(),t.ui("done")}catch(T){M(/closed|cancelled/.test(T.code)?"":T.code==="auth/popup-blocked"?"El navegador ha bloqueado la ventana de Google. Pulsa otra vez.":"No se ha podido entrar. Revisa la conexi\xF3n y prueba otra vez.")}}},_u('<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.500c3.540 0 6.710 1.220 9.210 3.600l6.850-6.850C35.900 2.380 30.470 0 24 0 14.620 0 6.510 5.380 2.560 13.220l7.980 6.190C12.430 13.720 17.740 9.500 24 9.500z"/><path fill="#4285F4" d="M46.980 24.550c0-1.570-.15-3.090-.38-4.550H24v9.020h12.940c-.58 2.960-2.260 5.480-4.780 7.180l7.730 6c4.510-4.180 7.090-10.360 7.090-17.650z"/><path fill="#FBBC05" d="M10.530 28.590c-.48-1.450-.76-2.990-.76-4.590s.27-3.140.76-4.590l-7.980-6.190C.92 16.460 0 20.120 0 24c0 3.880.92 7.540 2.560 10.780l7.970-6.190z"/><path fill="#34A853" d="M24 48c6.480 0 11.930-2.130 15.890-5.810l-7.730-6c-2.150 1.450-4.920 2.300-8.160 2.300-6.260 0-11.570-4.220-13.470-9.910l-7.980 6.190C6.510 42.620 14.620 48 24 48z"/></svg>'),"Entrar con Google");f.replaceChildren(L,S(_||"Para salir en el ranking mundial y conservar tus tiempos si cambias de m\xF3vil."))}}jt("nick").addEventListener("change",()=>{yt.nick=Ps(jt("nick").value),jt("nick").value=yt.nick,yt.saveProfile(),t.ui("done")}),jt("nick").addEventListener("keydown",_=>{_.key==="Enter"&&jt("nick").blur()}),jt("pais").addEventListener("change",()=>{yt.pais=jt("pais").value,yt.saveProfile(),t.ui("pick")}),ge.onuser=()=>{i.refresh(),e==="home"&&d(),e==="pilot"&&w()},jt("menu").addEventListener("click",_=>{let f=_.target.closest("button");f&&f.dataset.s!=="none"&&t.ui(f.dataset.s||"tap")},!0);let b=null;return jt("menu").addEventListener("pointerover",_=>{let f=_.target.closest("button");f!==b&&(b=f,f&&_.pointerType==="mouse"&&t.ui("over"))}),{go:l,home:d,chase:x,get screen(){return e}}}var xe=i=>document.getElementById(i),Gi=new URLSearchParams(location.search),cs=Gi.has("auto"),rn=gp(yt.set),Tr=_p(xe("hint"),xe("touch"),!cs),os=matchMedia("(prefers-reduced-motion: reduce)").matches,fy=matchMedia("(pointer: coarse)").matches,Ei=new Kl({canvas:xe("cv"),antialias:!0,powerPreference:"high-performance"});Ei.shadowMap.enabled=!0;Ei.shadowMap.type=Ms;Ei.toneMapping=ga;Ei.toneMappingExposure=1.05;var an=new qr,Ce=new un(62,1,.1,1200),wu=Qh(an),Fp=Qh(an,!0),wn=wp(an),bi,Vn,Sc,re,vn,dc=null,ve=null,Nn=null,Ls=0,Dn=au({},!0),Uu=new Set;for(let i of[Dn.bike,Dn.rider])i.rotation.order="YXZ",i.visible=!1,i.traverse(t=>{t.material&&(t.material.opacity=.32,Uu.add(t.material))}),an.add(i);function zp(i){vn?.dispose(),dc?.dispose(),bi=i,Vn=Ia(i),Sc=vu(i),re=new vr(Vn),vn=sp(an,Vn),an.fog=vn.fog,Nn=yt.best(i),Ls=yt.style(i),Nn&&Gp(Nn.time);let t=ve?[ve.bike,ve.rider]:[],e=wn.visible;wn.visible=!1;for(let r of t)r.visible=!1;let n=new fr(Ei);dc=n.fromScene(an,.03,.1,1200,{size:128,position:new F(re.x,re.y+1.5,re.z)}).texture,n.dispose(),wn.visible=e,vn.root.visible=!e;for(let r of t)r.visible=!0;let s=vn.theme.night?2.2:1;if(ve)ve.relight(dc,vn.theme.dirt,s);else{ve=au({},!1,dc,vn.theme.dirt,s);for(let r of[ve.bike,ve.rider])r.rotation.order="YXZ",an.add(r)}Ru="",Cu(),kp(),my()}var Tu=.8,br=0,Au=0;function kp(){let i=yt.set.quality,t=i==="baja",e=Math.min(devicePixelRatio,2);br=t?Math.min(e,1):i==="auto"&&Au?Au:e,vn.detail(t||i==="auto"&&br<=Tu?.5:1),vn.softShadows(!t),Fu()}function py(){yt.set.quality!=="auto"||br<=Tu||(Au=br=Math.max(Tu,br*.8),Fu())}function my(){let i=[];an.traverse(n=>{n===wn||n.parent&&wn.children.includes(n)||(i.push([n,n.visible,n.frustumCulled]),n.visible=!0,n.frustumCulled=!1)});let t=wn.visible;wn.visible=!1;let e=an.fog;an.fog=vn.fog,Ei.render(an,Ce),an.fog=e;for(let[n,s,r]of i)n.visible=s,n.frustumCulled=r;wn.visible=t}function Fu(){Ei.setPixelRatio(br),Ei.setSize(innerWidth,innerHeight,!1),Ce.aspect=innerWidth/innerHeight,Ce.updateProjectionMatrix()}addEventListener("resize",Fu);var za=yp(),gy=i=>Sc.filter(t=>i<=t.time).length;function Gp(i){let t=gy(i);t>(yt.medals[bi.id]||0)&&(yt.medals[bi.id]=t,yt.saveProfile(yt.changed))}var Ru="";function Cu(i=Is(yt.look,yt.fixed)){let t=JSON.stringify(i);t!==Ru&&(Ru=t,ve.dress(i))}var xc=[],Ou=null,bc=()=>Sc.find(i=>!Nn||Nn.time>i.time)||{name:"Tu r\xE9cord",color:12449535,time:Nn.time,ghost:Nn.ghost,own:!0},Si=null,Ga={},Iu={},Ns=new Map,Pu={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"up",KeyW:"up",ShiftLeft:"up",Space:"up",ArrowDown:"down",KeyS:"down"};addEventListener("keydown",i=>{let t=Pu[i.code];ie!=="menu"&&t&&(Ga[i.code]=!0,i.preventDefault()),!i.repeat&&(i.code==="KeyR"&&ie!=="menu"?wr():i.code==="Escape"&&["garage","ranking","pilot"].includes(We.screen)?(rn.ui("back"),vc()):(i.code==="Escape"||i.code==="KeyP")&&ie!=="menu"?ie==="paused"?Nu():Ar():i.code==="Enter"&&!/BUTTON|INPUT|SELECT/.test(document.activeElement?.tagName)&&(We.screen==="cover"?(rn.ui("go"),vc()):ie==="paused"?Nu():(We.screen==="home"||We.screen==="end")&&(rn.ui("go"),wr())))});addEventListener("keyup",i=>{Ga[i.code]=!1});var xy=()=>{for(let i in Ga)Ga[i]=!1;Ns.clear(),Ec()};addEventListener("blur",()=>{xy(),Ar()});document.addEventListener("visibilitychange",()=>{document.hidden&&Ar()});fy&&document.body.classList.add("touch");addEventListener("pointerdown",i=>{i.pointerType==="touch"&&document.body.classList.add("touch")});function Ec(){for(let i of xe("touch").children){let t=i.dataset.k;Iu[t]=[...Ns.values()].includes(t),i.classList.toggle("on",Iu[t])}}var _y=i=>document.elementFromPoint(i.clientX,i.clientY)?.closest("#touch button")?.dataset.k;xe("touch").addEventListener("pointerdown",i=>{i.preventDefault();let t=i.target.closest("button");t&&(t.hasPointerCapture(i.pointerId)&&t.releasePointerCapture(i.pointerId),Ns.set(i.pointerId,t.dataset.k),Ec())});addEventListener("pointermove",i=>{if(Ns.has(i.pointerId)){let t=_y(i);t&&t!==Ns.get(i.pointerId)&&(Ns.set(i.pointerId,t),Ec())}});for(let i of["pointerup","pointercancel"])addEventListener(i,t=>{Ns.delete(t.pointerId)&&Ec()});addEventListener("contextmenu",i=>i.preventDefault());var vy=()=>{if(cs)return rc(re,{turbo:!0,flip:Gi.get("auto")==="flip"});let i=t=>Iu[t]||Object.keys(Pu).some(e=>Pu[e]===t&&Ga[e]);return{steer:(i("right")?1:0)-(i("left")?1:0),up:i("up"),down:i("down")}},ie="menu",fn=0,Hp=0,ka=0,Lu=0,Er=null,hs=0,Du=0,Ds=(i,t="",e="")=>{let n=xe("msg");if(n.className="",n.textContent=i,t){let s=document.createElement("small");s.textContent=t,n.append(s)}n.offsetWidth,n.className="on "+e},_c=i=>i.toLocaleString("es-ES");function Bu(){ie="menu",re.reset(),re.events.length=0,fn=0,Er=null,Tr.clear(),xe("msg").className="",xe("split").className="",wc()}function vc(){ie!=="menu"&&Bu(),Ou=null,We.go("home")}async function Vp(i){i.id!==bi.id&&(document.body.classList.add("loading"),await new Promise(t=>{let e=setTimeout(t,120);requestAnimationFrame(()=>requestAnimationFrame(()=>{clearTimeout(e),t()}))}),zp(i),Bu(),Gi.set("pista",i.slug),history.replaceState(null,"","?"+Gi),document.body.classList.remove("loading"),We.screen==="home"&&We.home())}var We=Up({audio:rn,hints:Tr,select:Vp,dress:Cu,next:()=>bc(),quality:kp,get pista(){return bi},play(i){Ou=i,wr()},refresh(){Nn=yt.best(bi),Ls=yt.style(bi),Cu()},studio(i){wn.visible=i,vn.root.visible=!i,an.fog=i?null:vn.fog,i&&(ue.a=0,ue.h=.13)}});function wr(){rn.start(),re.reset(),re.events.length=0,fn=0,ka=0,Lu=0,xc=[],Er=null,za.reset(),Hp=.9,ie="ready",xe("split").className="",Tr.clear(),We.go(""),wc(),Si=Ou||bc();for(let i of Uu)i.color.set(Si.color);Ds("PREPARADOS",Si.own?"Contra tu r\xE9cord":Si.guest?`Contra ${Si.name}`:`Contra el ${Si.name.toLowerCase()}`.replace("el plata","la plata")),rn.beep(330),rn.beep(330,.12,.25,.45),document.activeElement?.blur()}function Ar(){(ie==="run"||ie==="ready")&&(Ar.from=ie,ie="paused",We.go("paused"))}function Nu(){ie==="paused"&&(ie=Ar.from,rn.start(),We.go(""),document.activeElement?.blur())}function Wp(){ie="end",Tr.clear();let i=Nn?.time,t=!i||fn<i,e=[...Sc].reverse().find(a=>fn<=a.time);t&&!cs&&(Nn={time:fn,ghost:xc},yt.setBest(bi,Nn)),cs||Gp(fn);let n=za.total>Ls;n&&!cs&&(Ls=za.total,yt.setStyle(bi,Ls)),xe("style").textContent=`Estilo: ${_c(za.total)} puntos`+(n?" \xB7 \xA1r\xE9cord de estilo!":Ls?` \xB7 r\xE9cord ${_c(Ls)}`:"");let s=bc();xe("final").textContent=ki(fn),xe("medal").textContent=e?`Medalla de ${e.name.toLowerCase()}`:"Sin medalla",xe("diff").textContent=i?t?`Nuevo r\xE9cord, ${(i-fn).toFixed(2)} s menos`:`A ${(fn-i).toFixed(2)} s de tu r\xE9cord`:"Primer tiempo registrado",xe("diff").className=t?"fast":"slow";let r=(a,o,l)=>`${a} ${a===1?o:l}`;xe("stats").textContent=[r(re.clean,"salto clavado","saltos clavados"),r(re.flips,"mortal","mortales"),r(re.crashes,"ca\xEDda","ca\xEDdas")].join(" \xB7 "),xe("goal").textContent=s.own?"Tienes el oro. Ahora, contra tu r\xE9cord.":`Siguiente rival: ${s.name.toLowerCase()}, ${ki(s.time)}`,We.go("end"),rn.beep(520,.15),rn.beep(780,.3,.25,.14),cs||yy(t)}async function yy(i){let t=xe("place"),e=bi,n=Nn;if(t.textContent="",!!ge.on){if(!ge.user){t.textContent="Entra con Google en Piloto para salir en el ranking mundial";return}try{i&&(await ge.send(e,n),yt.onchange());let{pos:s,total:r}=await ge.place(Ln(e),n.time);ie==="end"&&Nn===n&&(t.textContent=`Puesto ${_c(s)} de ${_c(r)} en el mundo`)}catch{ie==="end"&&(t.textContent="Sin conexi\xF3n con el ranking: tu tiempo queda guardado aqu\xED")}}}var My={play:wr,home:vc,enter:vc,resume:Nu,chase:()=>We.chase(),garage:()=>We.go("garage"),pilot:()=>We.go("pilot"),ranking:()=>{ie!=="menu"&&Bu(),We.go("ranking")}};xe("menu").addEventListener("click",i=>My[i.target.closest("[data-a]")?.dataset.a]?.());xe("pause").addEventListener("click",Ar);var yu=i=>{!cs&&yt.set.buzz&&navigator.vibrate?.(i)};function Sy(){for(let i of re.events.splice(0))if(Tr.event(i),i.type==="land"){rn.land(i.q,i.imp),hs=Math.min(.5,i.imp*.022);for(let n=0;n<8+i.imp;n++)mc(1.4,3.5);let t=za.land(i),e=t?`${t.name} +${t.pts}${t.repeated?" (repetido)":""}`:"";i.q==="perfect"?(Ds("\xA1CLAVADO!",e||(i.airT>1.4?`${i.airT.toFixed(1)} s en el aire`:""),"fast"),yu(25)):i.q==="rough"?Ds("Uf\u2026",e||"Alinea la moto con el suelo","slow"):e&&Ds(e)}else if(i.type==="drift")Ds(["\xA1DERRAPE!","\xA1DERRAPAZO!","\xA1BRUTAL!"][i.tier-1],"+ turbo","fast"),rn.beep(440+i.tier*180,.14,.2),hs=.12*i.tier,yu(15*i.tier);else if(i.type==="tier")rn.beep(380+i.tier*160,.06,.12);else if(i.type==="wall"){rn.land("good",i.v),hs=Math.min(.4,i.v*.03);for(let t=0;t<6;t++)mc(2,3)}else if(i.type==="crash"){rn.crash(),hs=.7,yu([60,40,90]),Ds("\xA1AL SUELO!","","slow");let t=new F(re.x,re.y+.3,re.z);Er={bp:t.clone(),rp:t.clone(),bv:new F(i.vx*.55,4,i.vz*.55),rv:new F(i.vx*.8,7,i.vz*.8),bw:7,rw:10};for(let e=0;e<40;e++)mc(3,6)}else i.type==="respawn"&&(Er=null,wc())}function by(){let i=Si.ghost,t=i.findIndex(s=>s[6]>=re.s),e=xe("split");if(t<1||fn<1){e.className="";return}let n=fn-(t-1+(re.s-i[t-1][6])/(i[t][6]-i[t-1][6]||1))/Da;e.textContent=`${Si.name} ${n<0?"\u2212":"+"}${Math.abs(n).toFixed(2)}`,e.className="on "+(n<0?"fast":"slow")}function mc(i,t){let e=()=>Math.random()-.5,n=Math.random()<.45,s=vn.theme,a=re.soil?.kind==="mud"?s.mud:n?s.clod:s.dust;wu.emit(re.x+e()*1.2-Math.sin(re.yaw)*.7,re.y+.15,re.z+e()*1.2-Math.cos(re.yaw)*.7,re.vx*.25+e()*i*3,Math.random()*t,re.vz*.25+e()*i*3,n?.05+Math.random()*.09:.12+Math.random()*.26,n?.9:.35+Math.random()*.4,n,a)}var fc=0,Mu=0,Op=0,pc=0,Bp=0,Xp=i=>{requestAnimationFrame(Xp);let t=Math.min(.05,(i-fc)/1e3||0);ie==="run"&&i-fc<200&&(Mu+=i-fc,++Op===90&&(Mu/90>21&&py(),Mu=Op=0)),fc=i,qp(t)};function qp(i){if(ie!=="paused"){if(Du+=i,ie==="ready"&&(Hp-=i)<=0&&(ie="run",Ds("\xA1YA!"),rn.beep(660,.3)),ie==="run"||ie==="end"){for(ka+=i;ka>=ns;)ka-=ns,ie==="run"?(re.step(vy()),fn+=ns,xc.length<=fn*Da&&xc.push(ou(re)),(Lu-=ns)<=0&&(Lu=.2,by()),re.s>=Vn.finish&&Wp()):re.s<Vn.L-8&&re.step({steer:0,up:!1,down:re.speed>5});Sy()}Ay(i)}rn.engine(re,ie==="run"||ie==="ready",i),Ei.render(an,Ce)}var Be=new F,Sr=new F,ss=new F,Su=0,ls=0,as=0,bu=0,Eu=.3,Ba=62,rs=null,Yp=70,$p=new Float32Array(Yp*6),Ey=Array.from({length:Yp},()=>({a:Math.random()*7,r:2.2+Math.random()*4,z:-Math.random()*34})),zu=new Fe;zu.setAttribute("position",new en($p,3));var gc=new rr({color:16774111,transparent:!0,opacity:0,fog:!1,depthWrite:!1}),yc=new jr(zu,gc);yc.frustumCulled=!1;Ce.add(yc);an.add(Ce);function wy(i,t){gc.opacity+=(Math.min(.5,Math.max(0,(t-25)/26))-gc.opacity)*(1-Math.exp(-6*i)),yc.visible=gc.opacity>.01,yc.visible&&(Ey.forEach((e,n)=>{e.z+=t*1.6*i,e.z>-1&&(e.z=-34,e.a=Math.random()*7);let s=Math.cos(e.a)*e.r,r=Math.sin(e.a)*e.r;$p.set([s,r,e.z,s,r,e.z-t*.07],n*6)}),zu.attributes.position.needsUpdate=!0)}var ue={a:0,h:.13,va:0,sway:1,id:null,x:0,y:0,t:0},Us=xe("spin");Mi("mx-gira")&&Us.classList.add("known");Us.addEventListener("pointerdown",i=>{ie!=="menu"||ue.id!==null||i.button||(ue.id=i.pointerId,ue.x=i.clientX,ue.y=i.clientY,ue.t=i.timeStamp,ue.va=0,Us.setPointerCapture(i.pointerId))});Us.addEventListener("pointermove",i=>{if(i.pointerId!==ue.id)return;let t=-(i.clientX-ue.x)*.009,e=Math.max(1,i.timeStamp-ue.t)/1e3;ue.a+=t,ue.h=Math.min(1,Math.max(-.1,ue.h+(i.clientY-ue.y)*.006)),ue.va+=(Math.max(-6,Math.min(6,t/e))-ue.va)*.4,ue.x=i.clientX,ue.y=i.clientY,ue.t=i.timeStamp,Us.classList.contains("known")||(Us.classList.add("known"),Bi("mx-gira",1))});for(let i of["pointerup","pointercancel","lostpointercapture"])Us.addEventListener(i,t=>{t.pointerId===ue.id&&(ue.id=null,(os||t.timeStamp-ue.t>80)&&(ue.va=0))});function Ty(i){ue.id===null&&(ue.a+=ue.va*i,ue.va*=Math.exp(-3*i)),ue.sway+=((ue.id===null&&!os?1:0)-ue.sway)*(1-Math.exp(-(ue.id===null?1:8)*i))}function wc(){ls=re.yaw,as=0,Ce.position.set(re.x-Math.sin(ls)*7,re.y+3.2,re.z-Math.cos(ls)*7)}function Ay(i){let t=re,e=ie==="run"||ie==="end",n=e&&!t.down?ka:0,s=p=>1-Math.exp(-p*i);Be.set(t.x+t.vx*n,t.y+t.vy*n,t.z+t.vz*n);let r=!t.grounded&&!t.down;if(Er){let p=Er;for(let[v,w,M]of[[p.bp,p.bv,.3],[p.rp,p.rv,.2]]){w.y-=As*i,v.addScaledVector(w,i);let b=Vn.ground(v.x,v.z,null)+M;v.y<b&&(v.y=b,w.y=Math.abs(w.y)*.35,w.x*=.75,w.z*=.75,p.rw*=.8,p.bw*=.75)}ve.bike.position.copy(p.bp),ve.bike.rotation.x+=p.bw*i,ve.bike.rotation.z+=p.bw*.6*i,ve.rider.position.copy(p.rp),ve.rider.rotation.x+=p.rw*i,ve.rider.rotation.y+=p.rw*.3*i,Be.copy(p.rp)}else if(wn.visible)Be.set(0,hc,0),wn.rotation.y=t.yaw,ve.bike.position.copy(Be),ve.bike.rotation.set(0,t.yaw,0),ve.rider.position.copy(Be),ve.rider.rotation.copy(ve.bike.rotation),ve.pose(0,.3,0,0);else{let p=t.boosting?.13:0;ve.bike.position.copy(Be),ve.bike.rotation.set(-(t.pitch+t.pitchVel*(r?n:0)+p),t.yaw+t.whip*.9-t.slip*(t.dir?.075:.035),t.lean+t.whip*.6),ve.rider.position.copy(ve.bike.position),ve.rider.rotation.copy(ve.bike.rotation);let v=r?Math.max(-1,Math.min(1,t.pitchVel*.28)):t.braking?.8:t.boosting?-.7:0;bu+=(v-bu)*s(10),Eu+=((r?.1:Math.min(1,.3+hs*2+Math.abs(t.lean)*.5))-Eu)*s(11),ve.pose(bu,Eu,t.steer,t.lean),ve.spin(t.speed*i/.375)}if(ve.mud(ie==="menu"?wn.visible?.12:.42:.4+.75*Math.min(1,t.s/Vn.finish)),pc+=i,e&&t.grounded&&!t.down&&t.speed>5){let p=t.braking||Math.abs(t.slip)>2.5||t.boosting?.012:.035;for(;pc>p;)pc-=p,mc(.5,2.2),t.boosting&&wu.emit(t.x-Math.sin(t.yaw),t.y+.8,t.z-Math.cos(t.yaw),t.vx*.6,.5,t.vz*.6,.16,.22,!1,16747050)}else pc=0;if(e&&t.tier&&(Bp+=i)>.012){Bp=0;let p=()=>Math.random()-.5,v=Math.sin(t.yaw),w=Math.cos(t.yaw);for(let M of[-1,1])Fp.emit(t.x-v*.8+w*M*.35,t.y+.25,t.z-w*.8-v*M*.35,t.vx*.85+w*M*4+p()*3,2+Math.random()*3,t.vz*.85-v*M*4+p()*3,.13+t.tier*.03,.3,!0,[3133695,16752640,16723858][t.tier-1])}wu.update(i),Fp.update(i);let a=Si?.ghost,o=fn*Da,l=o|0,c=ie==="run"&&yt.set.ghost&&l<a.length-1,h=!1;if(c){let p=a[l],v=a[l+1],w=o-l,M=f=>p[f]+(v[f]-p[f])*w,b=f=>p[f]+Gn(v[f]-p[f])*w;Dn.bike.position.set(M(0),M(1),M(2)),Dn.bike.rotation.set(-b(4),b(3),b(5)),Dn.rider.position.copy(Dn.bike.position),Dn.rider.rotation.copy(Dn.bike.rotation),h=Dn.bike.position.distanceTo(Be)>1.5;let _=Math.min(1,Math.max(0,(Dn.bike.position.distanceTo(Ce.position)-2.5)/3));for(let f of Uu)f.opacity=.32*_;h&&=_>0}Dn.bike.visible=Dn.rider.visible=h,hs*=Math.exp(-7*i);let d=innerWidth<innerHeight,u=t.speed,m=We.screen==="cover";if(ie==="menu"){Ty(i);let p=t.yaw+.85+ue.a+Math.sin(Du*.25)*.25*ue.sway,v=4.64*Math.cos(ue.h);Ce.position.set(Be.x+Math.sin(p)*v,Be.y+.9+4.64*Math.sin(ue.h),Be.z+Math.cos(p)*v),Ce.position.y=Math.max(Ce.position.y,wn.visible?hc+.3:Vn.ground(Ce.position.x,Ce.position.z,null)+.35),Sr.set(Be.x,Be.y+(d?.1:.9),Be.z),d||(Sr.x+=Math.cos(p)*-1.5,Sr.z+=Math.sin(p)*1.5),Ba=d?80:50,m&&!Gi.has("portada")&&(Sr.set(Be.x,Be.y+1.5,Be.z),Ba=d?80:58)}else{!t.down&&u>2&&(ls+=Gn(Math.atan2(t.vx,t.vz)-ls)*s(r?3:6)),rs=r?t.predict():null,ie==="run"&&Tr.update(t,rs,i);let p=r&&rs&&t.airT+rs.t>1;as+=((p&&!os?.5:0)-as)*s(p?3.2:4);let v=ls+as,w=(d?6.2:4.6)+u*.03+(t.boosting?.7:0)+as*2;ss.set(Be.x-Math.sin(v)*w,Be.y+2.15+as*.6,Be.z-Math.cos(v)*w);let M=Vn.ground(ss.x,ss.z,null)+1.1;ss.y<M&&(ss.y=M),Ce.position.x+=(ss.x-Ce.position.x)*s(16),Ce.position.z+=(ss.z-Ce.position.z)*s(16),Ce.position.y+=(ss.y-Ce.position.y)*s(9),Sr.set(Be.x+Math.sin(ls)*3.5*(1-as),Be.y+1.3,Be.z+Math.cos(ls)*3.5*(1-as)),Ba+=((d?72:57)+u*(os?.2:.55)+(t.boosting&&!os?11:0)-Ba)*s(5)}let g=ie==="menu"&&d&&!m?xe(We.screen):null;g?Ce.setViewOffset(innerWidth,innerHeight,We.screen==="home"?-innerWidth*.11:0,Math.max(0,innerHeight*.37-(Math.max(200,g.offsetTop)+64)/2),innerWidth,innerHeight):Ce.clearViewOffset(),Ce.fov=Ba,Ce.updateProjectionMatrix(),Ce.lookAt(Sr),Su+=((t.grounded&&!t.down&&ie==="run"&&!os?-t.lean*.16:0)-Su)*s(6),Ce.rotateZ(Su),wy(i,ie==="run"&&!t.down&&!os?u:0),os||(Ce.position.y+=(Math.random()-.5)*hs*.5,Ce.rotateZ((Math.random()-.5)*hs*.05)),wn.visible||vn.update(Be,Du,t.yaw,ie==="menu"),xe("time").textContent=ki(fn),xe("spd").firstChild.textContent=Math.round(u*3.6),xe("flow").textContent=t.flow?`RITMO \xD7${t.flow}`:"",xe("turbo").classList.toggle("charge",t.drift>.1),xe("turbo").firstElementChild.style.transform=`scaleX(${t.turbo})`,xe("turbo").classList.toggle("full",t.turbo>.97),xe("prog").firstElementChild.style.transform=`scaleX(${Math.min(1,Math.max(0,(t.s-Vn.start)/(Vn.finish-Vn.start)))})`;let y=xe("gauge"),x=r&&rs&&t.airT>.1&&t.airT+rs.t>.6;if(y.classList.toggle("on",!!x),x){let p=-180/Math.PI;xe("gT").setAttribute("transform",`rotate(${rs.pitch*p})`),xe("gB").setAttribute("transform",`rotate(${t.pitch*p})`),y.classList.toggle("ok",Math.abs(Gn(t.pitch-rs.pitch))<.2)}}zp(ip(Gi.get("pista")));Si=bc();wc();We.go(Gi.has("pista")&&Mi("mx-visto")?"home":"cover");Bi("mx-visto",1);document.fonts?.ready.then(()=>document.body.classList.remove("loading"));var Mc=new URL(import.meta.url).searchParams.get("v");xe("ver").textContent=Mc?`Versi\xF3n ${Mc}`:"Versi\xF3n local";Mc&&fetch("index.html",{cache:"reload"}).then(i=>i.text()).then(i=>{let t=i.match(/main\.js\?v=(\w+)/)?.[1];t&&t!==Mc&&ie==="menu"&&sessionStorage.getItem("mx-version")!==t&&(sessionStorage.setItem("mx-version",t),location.reload())}).catch(()=>{});Gi.has("debug")&&(window.mx={scene:an,rig:ve,ghostRig:Dn,get world(){return vn},get bike(){return re},menu:We,cloud:ge,player:yt,select:Vp,tick:qp,play:wr,finish:Wp,renderer:Ei,get state(){return ie},get time(){return fn}});Gi.has("portada")&&document.body.classList.add("shot");cs&&wr();Lp();requestAnimationFrame(Xp);
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
